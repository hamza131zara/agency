function json(statusCode, payload) {
  return new Response(JSON.stringify(payload), {
    status: statusCode,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store, max-age=0",
      "x-content-type-options": "nosniff",
      "referrer-policy": "no-referrer"
    }
  });
}

export default async function handler(request) {
  if (request.method !== "GET") {
    return json(405, { configured: false, message: "Method not allowed." });
  }

  const supabaseUrl = process.env.QR_STUDIO_SUPABASE_URL || "";
  const publishableKey = process.env.QR_STUDIO_SUPABASE_PUBLISHABLE_KEY || "";
  const validUrl = /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(supabaseUrl);
  const validPublishableKey = publishableKey.startsWith("sb_publishable_") ||
    (publishableKey.startsWith("eyJ") && process.env.QR_STUDIO_ALLOW_LEGACY_ANON_KEY === "true");

  if (!validUrl || !validPublishableKey) {
    return json(200, {
      configured: false,
      message: "The dedicated SDC QR Studio account backend is not configured."
    });
  }

  // Only the Supabase publishable key is returned. Never expose service-role or secret keys.
  return json(200, {
    configured: true,
    supabaseUrl,
    publishableKey
  });
}

export const config = {
  path: "/.netlify/functions/qr-studio-config"
};
