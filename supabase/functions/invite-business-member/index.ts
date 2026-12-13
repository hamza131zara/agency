import { createClient } from "npm:@supabase/supabase-js@2.120.0";

const allowedRoles = new Set(["manager", "waiter", "kitchen", "counter"]);
const defaultOrigins = [
  "https://softwaredamagecontrol.com",
  "https://www.softwaredamagecontrol.com",
  "https://deploy-preview-68--software-damage-control.netlify.app"
];

function json(status, payload, origin) {
  const headers = new Headers({
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
    "vary": "Origin"
  });
  if (origin) {
    headers.set("access-control-allow-origin", origin);
    headers.set("access-control-allow-headers", "authorization, apikey, content-type");
    headers.set("access-control-allow-methods", "POST, OPTIONS");
  }
  return new Response(status === 204 ? null : JSON.stringify(payload), { status, headers });
}

function getPublishableKey() {
  const keyMap = Deno.env.get("SUPABASE_PUBLISHABLE_KEYS");
  if (keyMap) {
    try {
      const parsed = JSON.parse(keyMap);
      if (typeof parsed.default === "string" && parsed.default) return parsed.default;
    } catch {
      // Fall back to the platform's legacy anon key below.
    }
  }
  return Deno.env.get("SUPABASE_PUBLISHABLE_KEY") ||
    Deno.env.get("SUPABASE_ANON_KEY") || "";
}

Deno.serve(async (request) => {
  const origin = request.headers.get("origin");
  const configuredOrigins = (Deno.env.get("QR_STUDIO_ALLOWED_ORIGINS") || "")
    .split(",").map(value => value.trim()).filter(Boolean);
  const allowedOrigins = configuredOrigins.length ? configuredOrigins : defaultOrigins;

  if (request.method === "OPTIONS") {
    if (!origin || !allowedOrigins.includes(origin)) return json(403, { error: "origin_not_allowed" }, null);
    return json(204, {}, origin);
  }
  if (request.method !== "POST") return json(405, { error: "method_not_allowed" }, null);
  if (!origin || !allowedOrigins.includes(origin)) return json(403, { error: "origin_not_allowed" }, null);

  const authorization = request.headers.get("authorization") || "";
  const token = authorization.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) return json(401, { error: "missing_access_token" }, origin);

  const supabaseUrl = Deno.env.get("SUPABASE_URL") || "https://cqczgdrcgxwvfxlbrhze.supabase.co";
  const publishableKey = getPublishableKey();
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  const frontendUrl = origin;
  if (!supabaseUrl || !publishableKey || !serviceRoleKey) {
    return json(503, { error: "invitation_service_not_configured" }, origin);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json(400, { error: "invalid_json" }, origin);
  }

  const businessId = String(body.business_id || "");
  const email = String(body.email || "").trim().toLowerCase();
  const role = String(body.role || "");
  if (!/^[0-9a-f-]{36}$/i.test(businessId) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !allowedRoles.has(role)) {
    return json(400, { error: "invalid_invitation_details" }, origin);
  }

  const userClient = createClient(supabaseUrl, publishableKey, {
    global: { headers: { Authorization: "Bearer " + token } },
    auth: { autoRefreshToken: false, persistSession: false }
  });
  const { data: userData, error: userError } = await userClient.auth.getUser(token);
  if (userError || !userData.user) return json(401, { error: "invalid_session" }, origin);

  const admin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false }
  });
  const { data: membership, error: membershipError } = await admin
    .from("business_memberships")
    .select("role,membership_status")
    .eq("business_id", businessId)
    .eq("user_id", userData.user.id)
    .eq("membership_status", "active")
    .maybeSingle();

  if (membershipError) return json(500, { error: "membership_check_failed" }, origin);
  if (!membership || !["owner", "manager"].includes(membership.role)) {
    return json(403, { error: "business_manager_required" }, origin);
  }
  if (role === "manager" && membership.role !== "owner") {
    return json(403, { error: "only_owner_can_invite_manager" }, origin);
  }

  const { data: business, error: businessError } = await admin
    .from("businesses")
    .select("name")
    .eq("id", businessId)
    .single();
  if (businessError || !business) return json(404, { error: "business_not_found" }, origin);

  const { data: existingInvitation, error: existingInvitationError } = await admin
    .from("business_invitations")
    .select("id,role,invited_user_id")
    .eq("business_id", businessId)
    .eq("invited_email", email)
    .eq("status", "pending")
    .gt("expires_at", new Date().toISOString())
    .maybeSingle();

  if (existingInvitationError) return json(500, { error: "invitation_lookup_failed" }, origin);
  if (existingInvitation && existingInvitation.role !== role) {
    return json(409, {
      error: "invitation_role_conflict",
      message: "This address already has a pending invitation with a different role. Revoke that invitation before assigning another role."
    }, origin);
  }

  let invitationId = existingInvitation?.id || null;
  if (!invitationId) {
    const { data: invitation, error: invitationError } = await admin
      .from("business_invitations")
      .insert({
        business_id: businessId,
        invited_email: email,
        role,
        invited_by: userData.user.id,
        status: "pending"
      })
      .select("id")
      .single();

    if (invitationError) return json(500, { error: "invitation_record_failed" }, origin);
    invitationId = invitation.id;
  }

  let invitedUser = null;
  if (existingInvitation?.invited_user_id) {
    const { data: userResult, error: getUserError } = await admin.auth.admin.getUserById(existingInvitation.invited_user_id);
    if (getUserError) return json(500, { error: "account_lookup_failed" }, origin);
    invitedUser = userResult.user || null;
  }

  if (!invitedUser) {
    for (let page = 1; page <= 5 && !invitedUser; page += 1) {
      const { data: pageData, error: listError } = await admin.auth.admin.listUsers({ page, perPage: 500 });
      if (listError) return json(500, { error: "account_lookup_failed" }, origin);
      invitedUser = pageData.users.find(user => String(user.email || "").toLowerCase() === email) || null;
      if (pageData.users.length < 500) break;
    }
  }

  const redirectTo = new URL("/products/qr-studio/business/", origin).toString();
  let emailSent = false;
  let emailMethod = "";

  if (!invitedUser) {
    const { data: invited, error: authInviteError } = await admin.auth.admin.inviteUserByEmail(email, {
      redirectTo,
      data: {
        display_name: email.split("@")[0],
        business_name: business.name,
        invitation_role: role,
        product: "SDC QR Studio"
      }
    });

    if (authInviteError || !invited.user) {
      return json(502, {
        error: "auth_invitation_failed",
        invitationPending: true,
        invitationId,
        emailSent: false,
        message: authInviteError?.message || "The invitation was saved, but Supabase could not send the Auth invitation email. Check the project's SMTP configuration and retry."
      }, origin);
    }
    invitedUser = invited.user;
    emailSent = true;
    emailMethod = "auth_invite";
  } else {
    // Existing accounts get a one-time sign-in link. The auth page checks
    // pending business invitations before routing to any existing workspace.
    const notificationClient = createClient(supabaseUrl, publishableKey, {
      auth: { autoRefreshToken: false, persistSession: false }
    });
    const { error: magicLinkError } = await notificationClient.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: false,
        emailRedirectTo: redirectTo
      }
    });

    if (magicLinkError) {
      return json(502, {
        error: "existing_user_notification_failed",
        invitationPending: true,
        invitationId,
        emailSent: false,
        message: "The account is linked to this invitation, but its sign-in email could not be delivered. Check custom SMTP and retry the same email and role."
      }, origin);
    }
    emailSent = true;
    emailMethod = "existing_account_magic_link";
  }

  const { error: attachError } = await admin
    .from("business_invitations")
    .update({ invited_user_id: invitedUser.id })
    .eq("id", invitationId);

  if (attachError) {
    return json(500, {
      error: "invitation_link_failed",
      emailSent,
      message: "The email was sent but the account link could not be saved. Contact support before retrying."
    }, origin);
  }

  return json(200, {
    ok: true,
    emailSent,
    emailMethod,
    invitationId,
    message: emailMethod === "auth_invite"
      ? "Invitation email sent. The new staff member must confirm their email and sign in to accept the assigned business role."
      : "A secure sign-in link was emailed to the existing QR Studio account. After sign-in, the invitation will be accepted and the invited business will open."
  }, origin);
});
