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
  const token = authorization.match(/^Bearer\\s+(.+)$/i)?.[1];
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
      !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) ||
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

  const { data: existingInvitation, error: existingInvitationError } = await admin
    .from("business_invitations")
    .select("id")
    .eq("business_id", businessId)
    .eq("invited_email", email)
    .eq("status", "pending")
    .gt("expires_at", new Date().toISOString())
    .maybeSingle();

  if (existingInvitationError) return json(500, { error: "invitation_lookup_failed" }, origin);
  if (existingInvitation) return json(409, { error: "invitation_already_pending" }, origin);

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

  // Existing QR Studio users do not need another Auth account. Link the
  // invitation to that account so their next sign-in can accept the role.
  let invitedUser = null;
  for (let page = 1; page <= 5 && !invitedUser; page += 1) {
    const { data: pageData, error: listError } = await admin.auth.admin.listUsers({ page, perPage: 500 });
    if (listError) {
      await admin.from("business_invitations").delete().eq("id", invitation.id);
      return json(500, { error: "account_lookup_failed" }, origin);
    }
    invitedUser = pageData.users.find(user => String(user.email || "").toLowerCase() === email) || null;
    if (pageData.users.length < 500) break;
  }

  let emailSent = false;
  if (!invitedUser) {
    const redirectTo = new URL("/products/qr-studio/business/", frontendUrl).toString();
    const { data: invited, error: authInviteError } = await admin.auth.admin.inviteUserByEmail(email, {
      redirectTo,
      data: { display_name: email.split("@")[0] }
    });
    if (authInviteError || !invited.user) {
      await admin.from("business_invitations").delete().eq("id", invitation.id);
      return json(409, {
        error: "auth_invitation_failed",
        message: authInviteError?.message || "Could not create the account invitation."
      }, origin);
    }
    invitedUser = invited.user;
    emailSent = true;
  }

  const { error: attachError } = await admin
    .from("business_invitations")
    .update({ invited_user_id: invitedUser.id })
    .eq("id", invitation.id);

  if (attachError) {
    await admin.from("business_invitations").delete().eq("id", invitation.id);
    return json(500, { error: "invitation_link_failed" }, origin);
  }

  return json(200, {
    ok: true,
    emailSent,
    message: emailSent
      ? "Invitation email sent. The invited person must confirm their address and accept the business invitation before receiving access."
      : "This person already has a QR Studio account. Their invitation is linked; ask them to sign in to accept the assigned role."
  }, origin);
});
