import test from "node:test";
import assert from "node:assert/strict";
import handler from "../netlify/functions/qr-studio-config.mjs";

const variableNames = [
  "QR_STUDIO_SUPABASE_URL",
  "QR_STUDIO_SUPABASE_PUBLISHABLE_KEY",
  "QR_STUDIO_ALLOW_LEGACY_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY"
];
const originalEnvironment = Object.fromEntries(variableNames.map(name => [name, process.env[name]]));

function setEnvironment(values = {}) {
  for (const name of variableNames) {
    if (Object.hasOwn(values, name)) process.env[name] = values[name];
    else delete process.env[name];
  }
}

function restoreEnvironment() {
  for (const name of variableNames) {
    if (originalEnvironment[name] === undefined) delete process.env[name];
    else process.env[name] = originalEnvironment[name];
  }
}

test("QR Studio config endpoint uses only the dedicated public project fallback when overrides are missing", async () => {
  setEnvironment();
  try {
    const response = await handler(new Request("https://agency.example/.netlify/functions/qr-studio-config"));
    assert.equal(response.status, 200);
    const payload = await response.json();
    assert.equal(payload.configured, true);
    assert.equal(payload.supabaseUrl, "https://cqczgdrcgxwvfxlbrhze.supabase.co");
    assert.match(payload.publishableKey, /^sb_publishable_/);
    assert.equal("serviceRoleKey" in payload, false);
    assert.equal(JSON.stringify(payload).includes("SUPABASE_SERVICE_ROLE_KEY"), false);
  } finally {
    restoreEnvironment();
  }
});

test("QR Studio config endpoint only accepts GET", async () => {
  setEnvironment();
  try {
    const response = await handler(new Request("https://agency.example/.netlify/functions/qr-studio-config", { method: "POST" }));
    assert.equal(response.status, 405);
  } finally {
    restoreEnvironment();
  }
});

test("QR Studio config endpoint returns only the public URL and publishable key", async () => {
  setEnvironment({
    QR_STUDIO_SUPABASE_URL: "https://qr-studio-test.supabase.co",
    QR_STUDIO_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_public-test-key",
    SUPABASE_SERVICE_ROLE_KEY: "service-role-must-never-be-returned"
  });
  try {
    const response = await handler(new Request("https://agency.example/.netlify/functions/qr-studio-config"));
    assert.equal(response.status, 200);
    const payload = await response.json();
    assert.equal(payload.configured, true);
    assert.equal(payload.supabaseUrl, "https://qr-studio-test.supabase.co");
    assert.equal(payload.publishableKey, "sb_publishable_public-test-key");
    assert.equal(JSON.stringify(payload).includes("service-role-must-never-be-returned"), false);
    assert.equal("serviceRoleKey" in payload, false);
  } finally {
    restoreEnvironment();
  }
});

test("QR Studio config endpoint rejects non-Supabase URLs and unapproved legacy keys", async () => {
  setEnvironment({
    QR_STUDIO_SUPABASE_URL: "https://attacker.example",
    QR_STUDIO_SUPABASE_PUBLISHABLE_KEY: "eyJlegacy-anon-test-key"
  });
  try {
    const response = await handler(new Request("https://agency.example/.netlify/functions/qr-studio-config"));
    const payload = await response.json();
    assert.equal(payload.configured, false);
    assert.equal("publishableKey" in payload, false);
  } finally {
    restoreEnvironment();
  }
});
