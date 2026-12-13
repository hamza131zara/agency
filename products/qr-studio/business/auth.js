(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const state = { client: null, mode: "signup", installPrompt: null, config: null, busy: false, businessCreationPromise: null };
  const pendingKey = "sdc-qr-pending-business-v1";

  function setStatus(message, kind = "") {
    const node = $("#auth-status");
    if (!node) return;
    node.textContent = message;
    node.classList.toggle("is-error", kind === "error");
    node.classList.toggle("is-success", kind === "success");
  }
  function setBusy(value) {
    state.busy = value;
    const button = $("#auth-submit");
    if (button) {
      button.disabled = value || !state.client;
      button.textContent = value ? "Please wait…" : state.mode === "signup" ? "Create business account →" : "Sign in to workspace →";
    }
  }
  function setMode(mode) {
    state.mode = mode === "signin" ? "signin" : "signup";
    const signup = state.mode === "signup";
    $("#signup-fields").hidden = !signup;
    $("#confirm-password-field").hidden = !signup;
    $("#terms-wrap").hidden = !signup;
    $("#signup-tab").classList.toggle("is-active", signup);
    $("#signin-tab").classList.toggle("is-active", !signup);
    $("#signup-tab").setAttribute("aria-selected", String(signup));
    $("#signin-tab").setAttribute("aria-selected", String(!signup));
    $("#auth-eyebrow").textContent = signup ? "BUSINESS REGISTRATION" : "WELCOME BACK";
    $("#auth-card-title").textContent = signup ? "Create your workspace" : "Sign in to your workspace";
    $("#auth-card-copy").textContent = signup ? "Start with your business details. You can update everything later." : "Use your business owner or staff account to continue.";
    setStatus(state.client ? (signup ? "Seven-day trial · No payment is taken during this preview." : "Your business workspace is waiting.") : "Live registration is not connected yet.");
    setBusy(false);
  }
  function slugify(value) {
    return String(value || "").normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "business";
  }
  function pendingBusiness() {
    try { return JSON.parse(localStorage.getItem(pendingKey) || "null"); }
    catch { return null; }
  }
  async function createPendingBusiness() {
    if (!state.client) return false;
    if (state.businessCreationPromise) return state.businessCreationPromise;

    state.businessCreationPromise = (async () => {
      const { data: sessionData, error: sessionError } = await state.client.auth.getSession();
      if (sessionError) throw sessionError;
      const user = sessionData.session?.user;
      if (!user) return false;

      // An invite must take precedence over an existing workspace. This matters
      // when an account is already a member of another business.
      const { data: invitations, error: invitationError } = await state.client
        .from("business_invitations")
        .select("id,business_id")
        .eq("invited_user_id", user.id)
        .eq("status", "pending")
        .gt("expires_at", new Date().toISOString())
        .order("created_at", { ascending: true })
        .limit(1);
      if (invitationError) throw invitationError;

      if (invitations?.length) {
        const invitation = invitations[0];
        const { error } = await state.client.rpc("accept_business_invitation", {
          p_invitation_id: invitation.id
        });
        if (error) throw error;
        localStorage.removeItem(pendingKey);
        try {
          await state.client.auth.updateUser({
            data: {
              pending_business_name: null,
              pending_business_type: null,
              pending_billing_interval: null
            }
          });
        } catch (metadataError) {
          console.warn("Could not clear pending owner-signup metadata:", metadataError);
        }
        window.location.href = "./dashboard/?business=" + encodeURIComponent(invitation.business_id);
        return true;
      }

      const { data: memberships, error: memberError } = await state.client
        .from("business_memberships")
        .select("business_id,created_at")
        .eq("user_id", user.id)
        .eq("membership_status", "active")
        .order("created_at", { ascending: true })
        .limit(1);
      if (memberError) throw memberError;

      if (memberships?.length) {
        localStorage.removeItem(pendingKey);
        window.location.href = "./dashboard/?business=" + encodeURIComponent(memberships[0].business_id);
        return true;
      }

      const storedPending = pendingBusiness();
      const metadata = user.user_metadata || {};
      const pending = storedPending || (
        metadata.pending_business_name && metadata.pending_business_type
          ? {
              businessName: metadata.pending_business_name,
              businessType: metadata.pending_business_type,
              billingInterval: metadata.pending_billing_interval || "monthly"
            }
          : null
      );

      if (pending) {
        const slug = slugify(pending.businessName) + "-" + crypto.randomUUID().slice(0, 6);
        const { error } = await state.client.from("businesses").insert({
          owner_user_id: user.id,
          created_by: user.id,
          name: pending.businessName,
          business_type: pending.businessType,
          slug,
          contact_email: user.email,
          preferred_billing_interval: pending.billingInterval || "monthly"
        });

        if (error) {
          // Concurrent confirmation tabs can race. The unique owner index lets
          // only one transaction create the workspace; the loser joins it.
          if (error.code === "23505") {
            const { data: existing, error: lookupError } = await state.client
              .from("business_memberships")
              .select("business_id,created_at")
              .eq("user_id", user.id)
              .eq("membership_status", "active")
              .order("created_at", { ascending: true })
              .limit(1);
            if (lookupError) throw lookupError;
            if (existing?.length) {
              localStorage.removeItem(pendingKey);
              try {
                await state.client.auth.updateUser({
                  data: {
                    pending_business_name: null,
                    pending_business_type: null,
                    pending_billing_interval: null
                  }
                });
              } catch (metadataError) {
                console.warn("Could not clear duplicate signup metadata:", metadataError);
              }
              window.location.href = "./dashboard/?business=" + encodeURIComponent(existing[0].business_id);
              return true;
            }
          }
          throw error;
        }

        localStorage.removeItem(pendingKey);
        await state.client.auth.updateUser({
          data: {
            pending_business_name: null,
            pending_business_type: null,
            pending_billing_interval: null
          }
        });

        const { data: createdMemberships, error: createdMembershipError } = await state.client
          .from("business_memberships")
          .select("business_id")
          .eq("user_id", user.id)
          .eq("membership_status", "active")
          .order("created_at", { ascending: true })
          .limit(1);
        if (createdMembershipError) throw createdMembershipError;
        const createdBusinessId = createdMemberships?.[0]?.business_id;
        window.location.href = createdBusinessId
          ? "./dashboard/?business=" + encodeURIComponent(createdBusinessId)
          : "./dashboard/";
        return true;
      }

      setStatus("Your account is confirmed, but there is no business workspace or pending staff invitation linked to it. Contact the business owner or create a workspace.", "error");
      return false;
    })();

    try {
      return await state.businessCreationPromise;
    } finally {
      state.businessCreationPromise = null;
    }
  }

    async function loadConfiguration() {
    try {
      const response = await fetch("/.netlify/functions/qr-studio-config", { headers: { Accept: "application/json" }, cache: "no-store" });
      if (!response.ok) throw new Error("Business configuration endpoint is unavailable.");
      const config = await response.json();
      state.config = config;
      if (!config.configured) {
        $("#config-notice").hidden = false;
        setStatus("Secure account setup is not connected. Use the dashboard demo to preview the owner experience.");
        setBusy(false);
        return;
      }
      if (!window.supabase?.createClient) throw new Error("The secure account client did not load.");
      state.client = window.supabase.createClient(config.supabaseUrl, config.publishableKey, {
        auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true }
      });
      $("#config-notice").hidden = true;
      setStatus("Secure account service connected.");
      setBusy(false);
      const { data, error } = await state.client.auth.getSession();
      if (error) throw error;
      if (data.session) {
        await createPendingBusiness();
      }
      state.client.auth.onAuthStateChange((event, session) => {
        if (event === "SIGNED_IN" && session) {
          // Do not await Supabase calls inside the Auth event callback. Defer
          // business bootstrap until after the Auth internal lock is released.
          window.setTimeout(() => {
            createPendingBusiness().catch(error => {
              setStatus(error.message || "Could not finish business setup. Please contact support.", "error");
            });
          }, 0);
        }
      });
    } catch (error) {
      state.client = null;
      $("#config-notice").hidden = false;
      setStatus(error.message || "Secure account configuration is not available.", "error");
      setBusy(false);
    }
  }

  async function submitAuth(event) {
    event.preventDefault();
    if (state.busy) return;
    if (!state.client) {
      setStatus("Live registration is unavailable until the dedicated SDC QR Studio backend is connected.", "error");
      return;
    }
    const email = $("#account-email").value.trim().toLowerCase();
    const password = $("#account-password").value;
    if (!email || !password) return;
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("Enter a valid business owner email address.", "error");
      return;
    }
    if (password.length < 8) {
      setStatus("Use a password with at least 8 characters.", "error");
      return;
    }
    setBusy(true);
    setStatus(state.mode === "signup" ? "Creating your secure account…" : "Signing in…");
    try {
      if (state.mode === "signup") {
        const ownerName = $("#owner-name").value.trim();
        const businessName = $("#business-name").value.trim();
        const businessType = $("#business-type").value;
        const billingInterval = document.querySelector('input[name="billing_interval"]:checked')?.value || "monthly";
        if (!ownerName || businessName.length < 2 || !businessType) throw new Error("Enter your name, a business name with at least 2 characters, and a business type.");
        if (password !== $("#confirm-password").value) throw new Error("Your passwords do not match.");
        if (!$("#accept-terms").checked) throw new Error("Please accept the Terms and Privacy Policy.");
        localStorage.setItem(pendingKey, JSON.stringify({ ownerName, businessName, businessType, billingInterval }));
        const { data, error } = await state.client.auth.signUp({
          email,
          password,
          options: {
            data: {
              display_name: ownerName,
              pending_business_name: businessName,
              pending_business_type: businessType,
              pending_billing_interval: billingInterval
            },
            emailRedirectTo: window.location.origin + "/products/qr-studio/business/"
          }
        });
        if (error) throw error;
        if (data.session) {
          await createPendingBusiness();
        } else {
          setStatus("Account created. Check your email to confirm the address, then return here to finish your business setup.", "success");
          setBusy(false);
        }
      } else {
        const { error } = await state.client.auth.signInWithPassword({ email, password });
        if (error) throw error;
        await createPendingBusiness();
      }
    } catch (error) {
      setStatus(error.message || "Your request could not be completed. Please try again.", "error");
      setBusy(false);
    }
  }

  function registerPwa() {
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {});
    window.addEventListener("beforeinstallprompt", event => {
      event.preventDefault();
      state.installPrompt = event;
      $("#install-app").hidden = false;
    });
    $("#install-app")?.addEventListener("click", async () => {
      if (!state.installPrompt) {
        setStatus("On iPhone or iPad, open Share and choose Add to Home Screen.");
        return;
      }
      state.installPrompt.prompt();
      await state.installPrompt.userChoice;
      state.installPrompt = null;
      $("#install-app").hidden = true;
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("#signup-tab")?.addEventListener("click", () => setMode("signup"));
    $("#signin-tab")?.addEventListener("click", () => setMode("signin"));
    $("#business-auth-form")?.addEventListener("submit", submitAuth);
    registerPwa();
    setMode("signup");
    loadConfiguration();
  });
})();