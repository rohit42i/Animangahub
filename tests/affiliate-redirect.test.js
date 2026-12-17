import test from "node:test";
import assert from "node:assert/strict";
import worker from "../workers/affiliate-redirect/src/index.js";

const originalFetch = globalThis.fetch;
const env = { SUPABASE_URL:"https://example.supabase.co", SUPABASE_ANON_KEY:"test-publishable", REDIRECT_SHARED_SECRET:"test-only" };

test("redirect rejects invalid paths", async () => {
  const response = await worker.fetch(new Request("https://redirect.example/nope"), env);
  assert.equal(response.status, 404);
});

test("redirect fails closed when secret is missing", async () => {
  const response = await worker.fetch(new Request("https://redirect.example/go/f47ac10b-58cc-4372-a567-0e02b2c3d479"), { SUPABASE_URL:env.SUPABASE_URL, SUPABASE_ANON_KEY:env.SUPABASE_ANON_KEY });
  assert.equal(response.status, 503);
});

test("redirect applies the server-side tag and stores no browser-visible tag response", async () => {
  globalThis.fetch = async () => new Response(JSON.stringify({ destination_url:"https://retailer.example/item/123", tracking_parameter:"ref", tag_value:"private-tag" }), { status:200, headers:{"Content-Type":"application/json"} });
  try {
    const response = await worker.fetch(new Request("https://redirect.example/go/f47ac10b-58cc-4372-a567-0e02b2c3d479"), env);
    assert.equal(response.status, 302);
    assert.equal(new URL(response.headers.get("Location")).searchParams.get("ref"), "private-tag");
    assert.equal(response.headers.get("Referrer-Policy"), "no-referrer");
    assert.equal(response.headers.get("Cache-Control"), "no-store");
  } finally { globalThis.fetch = originalFetch; }
});
