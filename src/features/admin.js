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
  return '<script>(async()=>{const root=document.getElementById("feature-list"),status=document.getElementById("feature-status"),token=localStorage.getItem("ah_token")||"";if(!root)return;const esc=s=>String(s??"").replace(/[&<>"\\\']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",\'"\':"&quot;", "\\\'":"&#39;"}[c]));const api=async(path,opt={})=>{const r=await fetch(path,{...opt,headers:{...(opt.headers||{}),Authorization:"Bearer "+token,...(opt.body?{"Content-Type":"application/json"}:{})}});const d=await r.json();if(!r.ok)throw Error(d.error||"Request failed");return d};try{const d=await api("/api/admin/features?kind=' + kind + '");const items=d.items||[];root.innerHTML=items.length?items.map(x=>\'<div class="item"><strong>\'+esc(x.title||x.name||x.source_key||x.action||x.id)+\'</strong><p class="muted">\'+esc(x.status||x.role||x.entity_type||x.created_at||"")+\'</p><p>\'+esc(x.description||x.reason||x.owner_notes||"")+\'</p>\'+(' + (kind === "takedowns" ? 'x.id?\'<div class="row"><button class="btn" data-id="\'+esc(x.id)+\'" data-status="reviewing">Review</button><button class="btn primary" data-id="\'+esc(x.id)+\'" data-status="actioned">Action</button><button class="btn" data-id="\'+esc(x.id)+\'" data-status="rejected">Reject</button></div>\':""' : '""') + ')+\'</div>\').join(""):\'<p class="muted">No records yet.</p>\';root.querySelectorAll("button[data-id]").forEach(b=>b.onclick=async()=>{try{await api("/api/admin/features/takedowns/"+encodeURIComponent(b.dataset.id),{method:"PATCH",body:JSON.stringify({status:b.dataset.status})});status.textContent="Request updated.";location.reload()}catch(e){status.textContent=e.message}})}catch(e){root.textContent=e.message}})();</script>';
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
      audit: "audit_log?select=actor_email,action,entity_type,entity_id,created_at&order=created_at.desc&limit=200"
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
  return json({ error: "Not found." }, 404);
}
export async function handleAdminFeatureRequest(req, env, adminPage) {
  const url = new URL(req.url), path = url.pathname;
  if (path.startsWith("/api/")) return apiHandler(req, env);
  const map = { "/admin/catalogue":"catalogue", "/admin/review-queue":"review-queue", "/admin/takedowns":"takedowns", "/admin/sources":"sources", "/admin/settings":"settings", "/admin/audit":"audit" };
  const kind = map[path];
  if (!kind) return null;
  const name = kind.replace(/-/g, " ").replace(/\b\w/g, x => x.toUpperCase());
  const html = adminShell(adminPage, name, panels[kind]).replace("</body>", routeScript(kind) + "</body>");
  return new Response(html, { headers: { "Content-Type": "text/html;charset=utf-8", "X-Frame-Options": "DENY", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin" } });
}
function escID() { return "__id__"; }
