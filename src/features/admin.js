import { renderAdminPage } from "./admin-layout.js";
import { sourceIsRunnable } from "./sources.js";

const OWNER = "rohitbaswaraj@gmail.com";
const json = (data, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
async function authContext(req, env) {
  const token = req.headers.get("Authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return null;
  const userResponse = await fetch(env.SUPABASE_URL + "/auth/v1/user", { headers: { apikey: env.SUPABASE_ANON_KEY, Authorization: "Bearer " + token } });
  if (!userResponse.ok) return null;
  const user = await userResponse.json();
  const email = String(user.email || "").toLowerCase();
  const owner = email === OWNER;
  const allow = String(env.ADMIN_EMAILS || "").split(",").map(x => x.trim().toLowerCase());
  if (!owner && !allow.includes(email)) return { user, token, owner: false, admin: false };
  const profileResponse = await fetch(env.SUPABASE_URL + "/rest/v1/profiles?select=role&user_id=eq." + encodeURIComponent(user.id) + "&limit=1", { headers: { apikey: env.SUPABASE_ANON_KEY, Authorization: "Bearer " + token } });
  const profiles = profileResponse.ok ? await profileResponse.json() : [];
  const role = profiles[0]?.role || (owner ? "owner" : "viewer");
  return { user, token, owner, admin: owner || ["admin", "editor", "owner"].includes(role) };
}
async function db(env, path, token, method = "GET", body) {
  const response = await fetch(env.SUPABASE_URL + "/rest/v1/" + path, {
    method,
    headers: { apikey: env.SUPABASE_ANON_KEY, Authorization: "Bearer " + token, "Content-Type": "application/json", Prefer: "return=representation" },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const text = await response.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch {}
  if (!response.ok) throw new Error(data?.message || data?.hint || "Database operation failed.");
  return data;
}
function adminShell(adminPage, featureName, featureBody) {
  const links = '<nav class="row" aria-label="Admin sections"><a class="btn" href="/admin">Overview</a><a class="btn" href="/admin/shop">Shop</a><a class="btn" href="/admin/catalogue">Catalogue</a><a class="btn" href="/admin/review-queue">Review queue</a><a class="btn" href="/admin/takedowns">Takedowns</a><a class="btn" href="/admin/sources">Sources</a><a class="btn" href="/admin/settings">Settings</a><a class="btn" href="/admin/audit">Audit log</a></nav>';
  let html = adminPage.replace('<h1>Admin dashboard</h1>', '<h1>Admin dashboard</h1>' + links)
    .replace('<div id="dashboard" hidden>', '<div id="dashboard" hidden><section class="panel"><h2>' + featureName + '</h2>' + featureBody + '<p id="feature-status" class="muted" aria-live="polite"></p></section>');
  return html;
}
const panels = {
  catalogue: '<p class="muted">Manage reviewed titles, people, characters, genres and permitted images. Draft content is not public.</p><div id="feature-list">Loading…</div>',
  "review-queue": '<p class="muted">Uncertain matches, reports and title requests.</p><div id="feature-list">Loading…</div>',
  takedowns: '<p class="muted">Actioning a request removes the affected work or image from public visibility.</p><div id="feature-list">Loading…</div>',
  sources: '<p class="muted">All connectors are disabled until the owner records licence evidence. A connector cannot run while disabled.</p><div id="feature-list">Loading…</div>',
  settings: '<p class="muted">Owner-only legal and privacy settings. Secret values are never returned.</p><div id="feature-list">Loading…</div>',
  audit: '<p class="muted">Read-only record of administrative changes.</p><div id="feature-list">Loading…</div>'
};
function routeScript(kind) {
  const actions = kind === "takedowns" ? '<div class="row"><button class="btn" data-id="'+escID()+'" data-status="reviewing">Review</button><button class="btn primary" data-id="'+escID()+'" data-status="actioned">Action</button><button class="btn" data-id="'+escID()+'" data-status="rejected">Reject</button></div>' : "";
  return '<script>(async()=>{const root=document.getElementById("feature-list"),status=document.getElementById("feature-status"),token=localStorage.getItem("ah_token")||"";if(!root)return;if(!token){document.getElementById("signIn")?.addEventListener("click",()=>setTimeout(()=>location.reload(),1200));return}const esc=s=>String(s??"").replace(/[&<>"\\\']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",\'"\':"&quot;", "\\\'":"&#39;"}[c]));const api=async(path,opt={})=>{const r=await fetch(path,{...opt,headers:{...(opt.headers||{}),Authorization:"Bearer "+token,...(opt.body?{"Content-Type":"application/json"}:{})}});const d=await r.json();if(!r.ok)throw Error(d.error||"Request failed");return d};try{const d=await api("/api/admin/features?kind=' + kind + '");const items=d.items||[];root.innerHTML=items.length?items.map(x=>\'<div class="item"><strong>\'+esc(x.title||x.name||x.source_key||x.action||x.id)+\'</strong><p class="muted">\'+esc(x.status||x.role||x.entity_type||x.created_at||"")+\'</p><p>\'+esc(x.description||x.reason||x.owner_notes||"")+\'</p>\'+(' + (kind === "takedowns" ? 'x.id?\'<div class="row"><button class="btn" data-id="\'+esc(x.id)+\'" data-status="reviewing">Review</button><button class="btn primary" data-id="\'+esc(x.id)+\'" data-status="actioned">Action</button><button class="btn" data-id="\'+esc(x.id)+\'" data-status="rejected">Reject</button></div>\':""' : '""') + ')+\'</div>\').join(""):\'<p class="muted">No records yet.</p>\';root.querySelectorAll("button[data-id]").forEach(b=>b.onclick=async()=>{try{await api("/api/admin/features/takedowns/"+encodeURIComponent(b.dataset.id),{method:"PATCH",body:JSON.stringify({status:b.dataset.status})});status.textContent="Request updated.";location.reload()}catch(e){status.textContent=e.message}})}catch(e){root.textContent=e.message}})();</script>';
}
async function apiHandler(req, env) {
  const url = new URL(req.url), path = url.pathname;
  if (path === "/api/takedown" && req.method === "POST") {
    const body = await req.json().catch(() => ({}));
    const response = await fetch(env.SUPABASE_URL + "/functions/v1/submit-takedown", { method: "POST", headers: { apikey: env.SUPABASE_ANON_KEY, "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await response.json().catch(() => ({}));
    return json(response.ok ? data : { error: data.error || "Unable to submit takedown request." }, response.status);
  }
  if (!path.startsWith("/api/admin/features")) return null;
  const context = await authContext(req, env);
  if (!context?.admin) return json({ error: context ? "Admin access required." : "Please sign in first." }, context ? 403 : 401);
  const kind = url.searchParams.get("kind");
  if (path === "/api/admin/features" && req.method === "GET") {
    if (["sources", "settings"].includes(kind) && !context.owner) return json({ error: "Owner access required." }, 403);
    const queries = {
      catalogue: "works?select=id,slug,canonical_title,work_type,publication_state,blurb_reviewed,created_at&order=updated_at.desc&limit=100",
      "review-queue": "review_queue?select=id,item_type,candidate_payload,reason,status,confidence,created_at&order=created_at.desc&limit=100",
      takedowns: "takedown_requests?select=id,requester_name,requester_email,target_url,work_id,image_id,description,status,created_at&order=created_at.desc&limit=100",
      sources: "source_configs?select=source_key,display_name,status,enabled,license_url,license_evidence_ref,license_verified_at,commercial_allowed,owner_notes,updated_at&order=display_name.asc",
      settings: "site_settings?select=key,value,is_public,updated_at&order=key.asc",
      audit: "audit_log?select=actor_email,action,entity_type,entity_id,created_at&order=created_at.desc&limit=200",
      people: "people?select=id,slug,name,native_name,created_at&order=created_at.desc&limit=200",
      characters: "characters?select=id,slug,name,native_name,created_at&order=created_at.desc&limit=200",
      genres: "genres?select=id,slug,name&order=name.asc",
      images: "images?select=id,work_id,person_id,character_id,product_id,source_url,permission_status,license_name,permission_reference&order=created_at.desc&limit=200"
    };
    if (!queries[kind]) return json({ error: "Unknown admin section." }, 400);
    const items = await db(env, queries[kind], context.token);
    if (kind === "settings") for (const item of items) if (/secret|token|key|password/i.test(item.key)) item.value = "[hidden]";
    return json({ items });
  }
  const takedown = path.match(/^\/api\/admin\/features\/takedowns\/([^/]+)$/);
  if (takedown && req.method === "PATCH") {
    const id = decodeURIComponent(takedown[1]), body = await req.json().catch(() => ({})), status = String(body.status || "");
    if (!["reviewing", "actioned", "rejected"].includes(status)) return json({ error: "Invalid takedown status." }, 400);
    const current = (await db(env, "takedown_requests?select=id,work_id,image_id&id=eq." + encodeURIComponent(id), context.token))[0];
    if (!current) return json({ error: "Takedown request not found." }, 404);
    if (status === "actioned") {
      if (current.work_id) await db(env, "works?id=eq." + encodeURIComponent(current.work_id), context.token, "PATCH", { publication_state: "removed" });
      if (current.image_id) await db(env, "images?id=eq." + encodeURIComponent(current.image_id), context.token, "PATCH", { permission_status: "revoked" });
    }
    await db(env, "takedown_requests?id=eq." + encodeURIComponent(id), context.token, "PATCH", { status, resolved_at: status === "actioned" || status === "rejected" ? new Date().toISOString() : null });
    return json({ ok: true });
  }
  const sourceMatch = path.match(/^\/api\/admin\/features\/sources\/([^/]+)$/);
  if (sourceMatch && req.method === "PATCH") {
    if (!context.owner) return json({ error: "Owner access required." }, 403);
    const key = decodeURIComponent(sourceMatch[1]), b = await req.json();
    const current = (await db(env, "source_configs?select=*&source_key=eq." + encodeURIComponent(key) + "&limit=1", context.token))[0];
    if (!current) return json({ error: "Source not found." }, 404);
    const next = { ...current };
    for (const field of ["status","enabled","license_url","license_evidence_ref","license_verified_at","commercial_allowed","attribution_text","requests_per_second","max_daily_requests","owner_notes"]) if (field in b) next[field] = b[field];
    if (next.enabled === true) {
      if (!next.license_evidence_ref || !next.license_verified_at) return json({ error: "Record licence evidence and its verification date before enabling." }, 400);
      if (key === "open_library") {
        if (!b.user_agent || b.user_agent.length < 12 || !b.contact_email || !b.contact_email.includes("@")) return json({ error: "Open Library requires a descriptive User-Agent and contact email." }, 400);
        next.owner_notes = [next.owner_notes || "", "User-Agent: " + b.user_agent, "Contact: " + b.contact_email].filter(Boolean).join("\n");
      }
      if (key === "anilist" && next.commercial_allowed !== true && !/revenue.*threshold.*confirmed/i.test(next.owner_notes || "")) return json({ error: "Record commercial permission or the applicable revenue-threshold confirmation." }, 400);
      if (["jikan","tmdb","mangadex","myanimelist"].includes(key) && !/exact production licence confirmed/i.test(next.owner_notes || "")) return json({ error: "Record confirmation of a valid production licence for this exact use." }, 400);
      next.status = "active";
    } else {
      next.enabled = false;
      next.status = "off";
    }
    const update = {};
    for (const field of ["status","enabled","license_url","license_evidence_ref","license_verified_at","commercial_allowed","attribution_text","requests_per_second","max_daily_requests","owner_notes"]) update[field] = next[field];
    await db(env, "source_configs?source_key=eq." + encodeURIComponent(key), context.token, "PATCH", update);
    return json({ ok: true, enabled: next.enabled, status: next.status });
  }
  const sourceRun = path.match(/^\/api\/admin\/features\/sources\/([^/]+)\/run$/);
  if (sourceRun && req.method === "POST") {
    if (!context.owner) return json({ error: "Owner access required." }, 403);
    const key = decodeURIComponent(sourceRun[1]);
    const current = (await db(env, "source_configs?select=*&source_key=eq." + encodeURIComponent(key) + "&limit=1", context.token))[0];
    if (!sourceIsRunnable(current, { userAgent: current?.owner_notes, contactDetails: current?.owner_notes })) return json({ error: "Source is disabled or its licence evidence and required configuration are incomplete." }, 409);
    return json({ ok: false, status: "stub", message: "This connector is a stub. No source sync has been run." }, 501);
  }
  const settingMatch = path.match(/^\/api\/admin\/features\/settings\/([^/]+)$/);
  if (settingMatch && req.method === "PATCH") {
    if (!context.owner) return json({ error: "Owner access required." }, 403);
    const key = decodeURIComponent(settingMatch[1]);
    const allowed = ["affiliate_disclosure","privacy_effective_date","terms_effective_date","cookie_policy_date","takedown_contact","cookie_settings","feature_flags"];
    if (!allowed.includes(key)) return json({ error: "Setting is not editable through this endpoint." }, 400);
    const b = await req.json();
    const value = b.value;
    if (value === undefined) return json({ error: "A setting value is required." }, 400);
    const existing = await db(env, "site_settings?select=key&key=eq." + encodeURIComponent(key) + "&limit=1", context.token);
    if (existing.length) await db(env, "site_settings?key=eq." + encodeURIComponent(key), context.token, "PATCH", { value, is_public: key === "affiliate_disclosure" });
    else await db(env, "site_settings", context.token, "POST", { key, value, is_public: key === "affiliate_disclosure" });
    return json({ ok: true });
  }
  if (path === "/api/admin/catalogue/titles" && req.method === "POST") {
    const b = await req.json(), title = String(b.canonical_title || "").trim(), titleSlug = String(b.slug || "").trim();
    if (!title || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(titleSlug)) return json({ error: "A title and valid slug are required." }, 400);
    const item = (await db(env, "works", context.token, "POST", {
      slug: titleSlug, canonical_title: title, native_title: b.native_title || null,
      description: String(b.description || "").slice(0,8000), original_blurb: String(b.original_blurb || "").slice(0,2000),
      blurb_reviewed: b.blurb_reviewed === true, blurb_ai_generated: b.blurb_ai_generated === true,
      spoiler_risk: b.spoiler_risk || "none", work_type: b.work_type || "other", format: b.format || null,
      status: b.status || "unknown", publication_year: b.publication_year || null,
      age_rating: b.age_rating || null, is_adult: b.is_adult === true, publication_state: "draft"
    }))[0];
    return json({ ok: true, item }, 201);
  }
  const titleMatch = path.match(/^\/api\/admin\/catalogue\/titles\/([^/]+)$/);
  if (titleMatch && req.method === "PATCH") {
    const id = decodeURIComponent(titleMatch[1]), b = await req.json();
    if (b.publication_state === "published") {
      if (b.blurb_reviewed !== true) return json({ error: "A reviewed spoiler-free blurb is required before publishing." }, 400);
      const images = await db(env, "images?select=id,permission_status,permission_reference,license_name&work_id=eq." + encodeURIComponent(id), context.token);
      if (!images.some(x => ["approved","licensed","permission_granted","public_domain"].includes(String(x.permission_status||"").toLowerCase()) && x.permission_reference && x.license_name)) return json({ error: "A permitted image with a permission record is required before publishing." }, 400);
      if (b.is_adult === true) return json({ error: "Adult works cannot be published in the public catalogue." }, 400);
    }
    const allowed = ["canonical_title","native_title","description","original_blurb","blurb_reviewed","blurb_ai_generated","spoiler_risk","work_type","format","status","publication_year","season","season_year","origin_language","age_rating","is_adult","publication_state","featured"];
    const update = {};
    for (const key of allowed) if (key in b) update[key] = b[key];
    const item = (await db(env, "works?id=eq." + encodeURIComponent(id), context.token, "PATCH", update))[0];
    return json({ ok: true, item });
  }
  const catalogueKinds = { people: ["people", ["name","native_name","biography","slug"]], characters: ["characters", ["name","native_name","description","slug"]], genres: ["genres", ["name","slug"]] };
  const catalogueMatch = path.match(/^\/api\/admin\/catalogue\/(people|characters|genres)$/);
  if (catalogueMatch && req.method === "POST") {
    const [table, fields] = catalogueKinds[catalogueMatch[1]], b = await req.json(), data = {};
    for (const field of fields) if (field in b) data[field] = b[field];
    if (!data.name || !data.slug) return json({ error: "Name and slug are required." }, 400);
    const item = (await db(env, table, context.token, "POST", data))[0];
    return json({ ok: true, item }, 201);
  }
  if (path === "/api/admin/catalogue/images" && req.method === "POST") {
    const b = await req.json();
    if (!b.permission_reference || !b.license_name || (!b.source_url && !b.storage_path)) return json({ error: "A source or storage path, licence and permission reference are required." }, 400);
    if (b.source_url && !String(b.source_url).startsWith("https://")) return json({ error: "Image source URLs must use HTTPS." }, 400);
    const approved = b.confirm_permission === true;
    const item = (await db(env, "images", context.token, "POST", {
      work_id: b.work_id || null, person_id: b.person_id || null, character_id: b.character_id || null, product_id: b.product_id || null,
      source_url: b.source_url || null, storage_path: b.storage_path || null, source_key: b.source_key || "manual",
      license_name: b.license_name, license_url: b.license_url || null, attribution: b.attribution || null,
      permission_reference: b.permission_reference, permission_status: approved ? "approved" : "unknown",
      is_primary: b.is_primary === true
    }))[0];
    return json({ ok: true, item }, 201);
  }
  if (path === "/api/admin/catalogue/ratings" && req.method === "POST") {
    const b = await req.json();
    if (!b.work_id || !b.rating_scale || !b.source_label || !b.checked_at) return json({ error: "Rating source, scale, date and title are required." }, 400);
    const item = (await db(env, "work_ratings", context.token, "POST", { work_id:b.work_id, rating:Number(b.rating), rating_scale:b.rating_scale, source_label:b.source_label, source_url:b.source_url || null, checked_at:b.checked_at, status:"draft" }))[0];
    return json({ ok:true, item }, 201);
  }
  if (path === "/api/admin/catalogue/spoilers" && req.method === "POST") {
    const b = await req.json();
    if (!b.work_id || !String(b.content || "").trim() || !String(b.spoiler_label || "").trim()) return json({ error: "Title, spoiler label and content are required." }, 400);
    const item = (await db(env, "work_spoiler_content", context.token, "POST", { work_id:b.work_id, content:b.content, spoiler_label:b.spoiler_label, status:"draft", reviewed_by:context.user.id }))[0];
    return json({ ok:true, item }, 201);
  }
  const reviewMatch = path.match(/^\/api\/admin\/features\/review-queue\/([^/]+)$/);
  if (reviewMatch && req.method === "PATCH") {
    const id = decodeURIComponent(reviewMatch[1]), b = await req.json();
    if (!["pending","reviewing","accepted","rejected","merged"].includes(b.status)) return json({ error: "Invalid review status." }, 400);
    await db(env, "review_queue?id=eq." + encodeURIComponent(id), context.token, "PATCH", { status:b.status, reviewed_by:context.user.id, reviewed_at:new Date().toISOString() });
    return json({ ok:true });
  }
  return json({ error: "Not found." }, 404);
}
export async function handleAdminFeatureRequest(req, env, adminPage) {
  const url = new URL(req.url), path = url.pathname;
  if (path.startsWith("/api/")) return apiHandler(req, env);
  const map = { "/admin/catalogue":"catalogue", "/admin/review-queue":"review-queue", "/admin/takedowns":"takedowns", "/admin/sources":"sources", "/admin/settings":"settings", "/admin/audit":"audit" };
  const kind = map[path];
  if (!kind) return null;
  const name = kind.replace(/-/g, " ").replace(/\b\w/g, x => x.toUpperCase());
  return renderAdminPage(adminPage, name, panels[kind], routeScript(kind));
}
function escID() { return "__id__"; }
