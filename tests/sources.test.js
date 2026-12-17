import test from "node:test";
import assert from "node:assert/strict";
import { SOURCE_STUBS, sourceIsRunnable, runSourceConnector } from "../src/features/sources.js";

test("all source connector stubs default to OFF", () => {
  for (const source of Object.values(SOURCE_STUBS)) assert.equal(source.defaultEnabled, false);
});

test("no source runs without owner-recorded licence evidence", () => {
  assert.equal(sourceIsRunnable({ source_key:"open_library", enabled:true, status:"active" }, { userAgent:"Animangahub/1.0 contact x@y.com", contactDetails:"x@y.com" }), false);
});

test("Open Library requires descriptive User-Agent and contact details", () => {
  const config = { source_key:"open_library", enabled:true, status:"active", license_evidence_ref:"owner-record-1", license_verified_at:"2026-12-17" };
  assert.equal(sourceIsRunnable(config, { userAgent:"Animangahub/1.0 contact x@y.com", contactDetails:"x@y.com" }), true);
  assert.equal(sourceIsRunnable(config, { userAgent:"short", contactDetails:"x@y.com" }), false);
});

test("AniList requires commercial permission or threshold confirmation", () => {
  const base = { source_key:"anilist", enabled:true, status:"active", license_evidence_ref:"owner-record-2", license_verified_at:"2026-12-17" };
  assert.equal(sourceIsRunnable(base), false);
  assert.equal(sourceIsRunnable({ ...base, commercial_allowed:true }), true);
  assert.equal(sourceIsRunnable({ ...base, owner_notes:"Revenue threshold confirmed by owner" }), true);
});

test("Jikan and other restricted sources require exact production licence confirmation", () => {
  const base = { source_key:"jikan", enabled:true, status:"active", license_evidence_ref:"owner-record-3", license_verified_at:"2026-12-17" };
  assert.equal(sourceIsRunnable(base), false);
  assert.equal(sourceIsRunnable({ ...base, owner_notes:"Exact production licence confirmed" }), true);
});

test("approved connector remains a stub and does not run a sync", async () => {
  const result = await runSourceConnector({ source_key:"anilist", enabled:true, status:"active", license_evidence_ref:"owner-record-2", license_verified_at:"2026-12-17", commercial_allowed:true });
  assert.equal(result.status, "stub");
  assert.equal(result.ok, false);
});
