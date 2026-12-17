import { renderAdminPage } from "./admin-layout.js";
import { sourceIsRunnable, SOURCE_STUBS } from "./sources.js";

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
  catalogue: '<p class="muted">Add titles, people, characters, genres, permitted images, ratings and editor-reviewed spoiler content.</p><div id="feature-list">Loading…</div><h3>People</h3><div id="people-list"></div><h3>Characters</h3><div id="characters-list"></div><h3>Genres</h3><div id="genres-list"></div><h3>Studios and publishers</h3><div id="studios-list"></div><h3>Images</h3><div id="images-list"></div><h3>Editions</h3><div id="editions-list"></div><h3>Official availability</h3><div id="availability-list"></div><h3>Ratings awaiting review</h3><div id="rating-list"></div><h3>Spoilers awaiting review</h3><div id="spoiler-list"></div><form class="panel" data-endpoint="/api/admin/catalogue/titles"><h3>Add / edit title</h3><input type="hidden" name="id"><label>Title<input class="field" name="canonical_title" required></label><label>Slug<input class="field" name="slug" required></label><label>Work type<input class="field" name="work_type" required placeholder="anime, manga, novel, comic"></label><label>Format<input class="field" name="format"></label><label>Reviewed spoiler-free blurb<textarea class="field" name="original_blurb" required></textarea></label><label>Description<textarea class="field" name="description"></textarea></label><label>Age rating<input class="field" name="age_rating"></label><label>Publication year<input class="field" name="publication_year" type="number"></label><label><input type="checkbox" name="blurb_reviewed"> Blurb reviewed by editor</label><label><input type="checkbox" name="is_adult"> Adult content (never publish publicly)</label><button class="btn primary">Save title draft</button></form><form class="panel" data-endpoint="/api/admin/catalogue/people"><input type="hidden" name="id"><h3>Add person</h3><label>Name<input class="field" name="name" required></label><label>Slug<input class="field" name="slug" required></label><label>Native name<input class="field" name="native_name"></label><label>Biography<textarea class="field" name="biography"></textarea></label><button class="btn">Add person</button></form><form class="panel" data-endpoint="/api/admin/catalogue/characters"><input type="hidden" name="id"><h3>Add character</h3><label>Name<input class="field" name="name" required></label><label>Slug<input class="field" name="slug" required></label><label>Native name<input class="field" name="native_name"></label><label>Description<textarea class="field" name="description"></textarea></label><button class="btn">Add character</button></form><form class="panel" data-endpoint="/api/admin/catalogue/genres"><input type="hidden" name="id"><h3>Add genre</h3><label>Name<input class="field" name="name" required></label><label>Slug<input class="field" name="slug" required></label><button class="btn">Add genre</button></form><form class="panel" data-endpoint="/api/admin/catalogue/studios_publishers"><input type="hidden" name="id"><h3>Add studio / publisher</h3><label>Name<input class="field" name="name" required></label><label>Slug<input class="field" name="slug" required></label><label>Type<select class="field" name="entity_type"><option value="studio">Studio</option><option value="publisher">Publisher</option><option value="label">Label</option><option value="author_group">Author group</option></select></label><label>Website<input class="field" name="website_url" type="url"></label><label>Country<input class="field" name="country"></label><button class="btn">Add studio / publisher</button></form><form class="panel" data-endpoint="/api/admin/catalogue/relations"><h3>Connect catalogue records</h3><label>Work ID<input class="field" name="work_id" required></label><label>Relationship type<select class="field" name="kind"><option value="person">Staff / person</option><option value="character">Character</option><option value="genre">Genre</option><option value="studio">Studio / publisher</option><option value="related">Related title</option><option value="alt_title">Alternative title</option><option value="trailer">Official YouTube trailer</option></select></label><label>Related record ID<input class="field" name="entity_id"></label><label>Role<input class="field" name="role"></label><label>Character name<input class="field" name="character_name"></label><label>Relation type<input class="field" name="relation_type"></label><label>Alternative title<input class="field" name="title"></label><label>Language<input class="field" name="language"></label><label>Title type<input class="field" name="title_type"></label><label>YouTube video ID<input class="field" name="video_id"></label><label>Thumbnail URL<input class="field" name="thumbnail_url" type="url"></label><label><input type="checkbox" name="official_channel"> I confirm this is an official channel</label><button class="btn">Add relationship</button></form><form class="panel" data-endpoint="/api/admin/catalogue/editions"><input type="hidden" name="id"><h3>Add edition</h3><label>Work ID<input class="field" name="work_id" required></label><label>Edition title<input class="field" name="edition_title"></label><label>Edition type<input class="field" name="edition_type" required></label><label>Language<input class="field" name="language"></label><label>Publisher ID<input class="field" name="publisher_id"></label><label>ISBN-10<input class="field" name="isbn10"></label><label>ISBN-13<input class="field" name="isbn13"></label><label>Publication date<input class="field" name="publication_date" type="date"></label><label>Edition number<input class="field" name="edition_number"></label><button class="btn">Add edition</button></form><form class="panel" data-endpoint="/api/admin/catalogue/availability"><input type="hidden" name="id"><h3>Add official availability</h3><label>Work ID<input class="field" name="work_id" required></label><label>Platform / publisher<input class="field" name="provider_name" required></label><label>Official domain<input class="field" name="provider_domain" required></label><label>Destination URL<input class="field" name="destination_url" type="url" required></label><label>Region code<input class="field" name="country_code" maxlength="2" placeholder="IN" required></label><label>Availability type<input class="field" name="availability_type"></label><label>Last checked<input class="field" name="last_checked_at" type="datetime-local"></label><label><input type="checkbox" name="verified"> I confirm this is an official source</label><button class="btn">Save availability</button></form><form class="panel" data-endpoint="/api/admin/catalogue/images"><input type="hidden" name="id"><h3>Record permitted image</h3><label>Work ID<input class="field" name="work_id"></label><label>Person ID<input class="field" name="person_id"></label><label>Character ID<input class="field" name="character_id"></label><label>Product ID<input class="field" name="product_id"></label><label>Source URL<input class="field" name="source_url" type="url"></label><label>Storage path<input class="field" name="storage_path"></label><label>Licence name<input class="field" name="license_name" required></label><label>Licence URL<input class="field" name="license_url" type="url"></label><label>Attribution<input class="field" name="attribution"></label><label>Permission reference<input class="field" name="permission_reference" required></label><label><input type="checkbox" name="confirm_permission"> I confirm permission is documented</label><button class="btn">Save image record</button></form><form class="panel" data-endpoint="/api/admin/catalogue/ratings"><h3>Add source-labelled rating</h3><label>Work ID<input class="field" name="work_id" required></label><label>Rating<input class="field" name="rating" type="number" step="0.01" required></label><label>Rating scale<input class="field" name="rating_scale" required placeholder="0–10"></label><label>Source label<input class="field" name="source_label" required></label><label>Source URL<input class="field" name="source_url" type="url"></label><label>Checked date<input class="field" name="checked_at" type="datetime-local" required></label><button class="btn">Save rating draft</button></form><form class="panel" data-endpoint="/api/admin/catalogue/spoilers"><h3>Add spoiler content</h3><label>Work ID<input class="field" name="work_id" required></label><label>Spoiler label<input class="field" name="spoiler_label" required></label><label>Content<textarea class="field" name="content" required></textarea></label><button class="btn">Save spoiler draft</button></form>',
  "review-queue": '<p class="muted">Uncertain matches, reported issues and title requests.</p><div id="feature-list">Loading…</div>',
  takedowns: '<p class="muted">Actioning a request removes the affected work or image from public visibility and updates the audit log.</p><div id="feature-list">Loading…</div>',
  sources: '<p class="muted">Every source starts disabled. Enabling requires owner-recorded licence evidence and source-specific checks.</p><div id="feature-list">Loading…</div><h3>Recent sync jobs</h3><div id="sync-jobs">Loading…</div><h3>Source errors</h3><div id="sync-errors">Loading…</div><form class="panel" data-source-form><label>Source<select class="field" name="source_key"><option>open_library</option><option>anilist</option><option>google_books</option><option>wikidata</option><option>jikan</option><option>tmdb</option><option>mangadex</option><option>myanimelist</option></select></label><label>Licence URL<input class="field" name="license_url" type="url"></label><label>Licence evidence reference<input class="field" name="license_evidence_ref" required></label><label>Verified date<input class="field" name="license_verified_at" type="datetime-local" required></label><label><input type="checkbox" name="commercial_allowed"> Commercial permission confirmed</label><label>Owner notes<textarea class="field" name="owner_notes"></textarea></label><label>Open Library User-Agent<input class="field" name="user_agent"></label><label>Open Library contact email<input class="field" name="contact_email" type="email"></label><label><input type="checkbox" name="enabled"> Enable only after evidence is recorded</label><button class="btn primary">Save source settings</button></form>',
  settings: '<p class="muted">Owner-only legal and privacy settings. Secret values are never returned.</p><div id="feature-list">Loading…</div><form class="panel" data-settings-form><label>Setting key<select class="field" name="key"><option>affiliate_disclosure</option><option>privacy_effective_date</option><option>terms_effective_date</option><option>cookie_policy_date</option><option>takedown_contact</option><option>cookie_settings</option><option>feature_flags</option></select></label><label>Value<textarea class="field" name="value" rows="5" required></textarea></label><button class="btn primary">Save setting</button></form>',
  audit: '<p class="muted">Read-only record of administrative changes.</p><div id="feature-list">Loading…</div>'
};
function routeScript(kind) {
  const lines = [
    '(async()=>{',
    'const kind=' + JSON.stringify(kind) + ',root=document.getElementById("feature-list"),status=document.getElementById("feature-status"),token=localStorage.getItem("ah_token")||"";',
    'const say=t=>{if(status)status.textContent=t};',
    'if(!root)return;if(!token){document.getElementById("signIn")?.addEventListener("click",()=>setTimeout(()=>location.reload(),1200));return}',
    'const api=async(path,opt={})=>{const r=await fetch(path,{...opt,headers:{...(opt.headers||{}),Authorization:"Bearer "+token,...(opt.body?{"Content-Type":"application/json"}:{})}});const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.error||"Request failed");return d};',
    'const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};',
    'const action=(parent,label,fn,cls="btn")=>{const b=el("button",cls,label);b.type="button";b.onclick=fn;parent.append(b);return b};',
    'const render=async()=>{const d=await api("/api/admin/features?kind="+kind);root.replaceChildren();for(const x of d.items||[]){const n=el("div","item"),title=el("strong","",x.canonical_title||x.title||x.name||x.source_key||x.action||x.key||x.id);n.append(title);const meta=el("p","muted",[x.status,x.publication_state,x.role,x.entity_type,x.created_at,x.enabled===true?"Enabled":"",x.license_evidence_ref?"Evidence recorded":""].filter(Boolean).join(" · "));n.append(meta);const desc=x.description||x.reason||x.owner_notes||"";if(desc)n.append(el("p","",desc));',
    'if(kind==="takedowns"){const work=el("input","field"),image=el("input","field");work.placeholder="Work ID";image.placeholder="Image ID";work.value=x.work_id||"";image.value=x.image_id||"";n.append(work,image);action(n,"Review / attach",()=>changeTakedown(x.id,"reviewing",work.value,image.value));action(n,"Action",()=>changeTakedown(x.id,"actioned",work.value,image.value),"btn primary");action(n,"Reject",()=>changeTakedown(x.id,"rejected",work.value,image.value))}',
    'if(kind==="review-queue"){action(n,"Review",()=>changeReview(x.id,"reviewing"));action(n,"Accept",()=>changeReview(x.id,"accepted"));action(n,"Reject",()=>changeReview(x.id,"rejected"))}',
    'if(kind==="catalogue"){action(n,"Edit",async()=>{try{const d=await api("/api/admin/catalogue/titles/"+encodeURIComponent(x.id)),form=document.querySelector("form[data-endpoint=\\"/api/admin/catalogue/titles\\"]");for(const [k,v] of Object.entries(d.item||{}))if(form.elements[k]&&form.elements[k].type!=="checkbox")form.elements[k].value=v??"";form.elements.id.value=d.item.id;form.elements.blurb_reviewed.checked=!!d.item.blurb_reviewed;form.elements.is_adult.checked=!!d.item.is_adult;form.scrollIntoView({behavior:"smooth"})}catch(e){say(e.message)}});action(n,"Publish after checks",async()=>{try{await api("/api/admin/catalogue/titles/"+encodeURIComponent(x.id),{method:"PATCH",body:JSON.stringify({publication_state:"published",blurb_reviewed:true})});say("Title published.");await render()}catch(e){say(e.message)} },"btn primary")}',
    'root.append(n)}if(!(d.items||[]).length)root.append(el("p","muted","No records yet."))};',
    'const changeTakedown=async(id,state,work,image)=>{try{await api("/api/admin/features/takedowns/"+encodeURIComponent(id),{method:"PATCH",body:JSON.stringify({status:state,work_id:work||null,image_id:image||null})});say("Takedown updated.");await render()}catch(e){say(e.message)}};',
    'const changeReview=async(id,state)=>{try{await api("/api/admin/features/review-queue/"+encodeURIComponent(id),{method:"PATCH",body:JSON.stringify({status:state})});say("Review queue updated.");await render()}catch(e){say(e.message)}};',
    'try{await render();if(kind==="catalogue"){const [people,characters,genres,studios,images,editions,availability,ratings,spoilers]=await Promise.all(["people","characters","genres","studios","images","editions","availability","ratings","spoilers"].map(k=>api("/api/admin/features?kind="+k)));const specs=[["people",people,"people-list"],["characters",characters,"characters-list"],["genres",genres,"genres-list"],["studios_publishers",studios,"studios-list"],["images",images,"images-list"],["editions",editions,"editions-list"],["availability",availability,"availability-list"]];for(const [table,data,listId] of specs){const list=document.getElementById(listId);for(const x of data.items||[]){const n=el("div","item",x.name||x.edition_title||x.provider_name||x.source_url||x.id);action(n,"Edit",async()=>{try{const d=await api("/api/admin/catalogue/"+table+"/"+encodeURIComponent(x.id)),form=[...document.querySelectorAll("form[data-endpoint]")].find(f=>f.dataset.endpoint==="/api/admin/catalogue/"+table);for(const [k,v] of Object.entries(d.item||{}))if(form.elements[k]&&form.elements[k].type!=="checkbox")form.elements[k].value=v??"";form.elements.id.value=d.item.id;if(form.elements.confirm_permission)form.elements.confirm_permission.checked=d.item.permission_status==="approved";if(form.elements.verified)form.elements.verified.checked=!!d.item.verified;if(form.elements.is_primary)form.elements.is_primary.checked=!!d.item.is_primary;form.scrollIntoView({behavior:"smooth"})}catch(e){say(e.message)}});list?.append(n)}}const r=document.getElementById("rating-list"),s=document.getElementById("spoiler-list");for(const x of ratings.items||[]){const n=el("div","item",x.source_label+" · "+x.rating+" / "+x.rating_scale+" · "+x.status);if(x.status==="draft")action(n,"Review & publish",async()=>{try{await api("/api/admin/catalogue/ratings/"+encodeURIComponent(x.id),{method:"PATCH",body:JSON.stringify({status:"published"})});location.reload()}catch(e){say(e.message)}});r?.append(n)}for(const x of spoilers.items||[]){const n=el("div","item",x.spoiler_label+" · "+x.status);if(x.status==="draft")action(n,"Mark reviewed & publish",async()=>{try{await api("/api/admin/catalogue/spoilers/"+encodeURIComponent(x.id),{method:"PATCH",body:JSON.stringify({status:"published"})});location.reload()}catch(e){say(e.message)}});s?.append(n)}}',
    'if(kind==="sources"){const [jobs,errors]=await Promise.all([api("/api/admin/features?kind=sync-jobs"),api("/api/admin/features?kind=sync-errors")]);const j=document.getElementById("sync-jobs"),er=document.getElementById("sync-errors");for(const x of jobs.items||[])j?.append(el("div","item",x.source_key+" · "+x.job_type+" · "+x.status+" · "+x.items_seen+" seen / "+x.items_changed+" changed · "+x.error_count+" errors"));for(const x of errors.items||[])er?.append(el("div","item",x.source_key+" · "+x.error_code+" · "+x.message))}}catch(e){root.textContent=e.message}',
    'document.querySelectorAll("form[data-endpoint]").forEach(form=>form.onsubmit=async e=>{e.preventDefault();const b=Object.fromEntries(new FormData(form));for(const k of ["blurb_reviewed","confirm_permission","is_adult","official_channel","verified"])b[k]=form.elements[k]?.checked||false;const id=b.id;delete b.id;const path=id?form.dataset.endpoint+"/"+encodeURIComponent(id):form.dataset.endpoint;try{const d=await api(path,{method:id?"PATCH":"POST",body:JSON.stringify(b)});if(form.dataset.endpoint==="/api/admin/catalogue/titles"&&d.item?.id)form.elements.id.value=d.item.id;else form.reset();say("Saved.");await render()}catch(x){say(x.message)}});',
    'const sourceForm=document.querySelector("form[data-source-form]");if(sourceForm)sourceForm.onsubmit=async e=>{e.preventDefault();const b=Object.fromEntries(new FormData(sourceForm));b.enabled=sourceForm.elements.enabled.checked;b.commercial_allowed=sourceForm.elements.commercial_allowed.checked;const key=b.source_key;try{await api("/api/admin/features/sources/"+encodeURIComponent(key),{method:"PATCH",body:JSON.stringify(b)});say("Source settings saved. No sync was run.");await render()}catch(x){say(x.message)}};',
    'const settingsForm=document.querySelector("form[data-settings-form]");if(settingsForm)settingsForm.onsubmit=async e=>{e.preventDefault();const key=settingsForm.elements.key.value,raw=settingsForm.elements.value.value;let value=raw;try{value=JSON.parse(raw)}catch{}try{await api("/api/admin/features/settings/"+encodeURIComponent(key),{method:"PATCH",body:JSON.stringify({value})});say("Setting saved.");await render()}catch(x){say(x.message)}};',
    '})();'
  ];
  return "<script>" + lines.join("\n") + "</script>";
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
      ratings: "work_ratings?select=id,work_id,rating,rating_scale,source_label,checked_at,status&order=created_at.desc&limit=100",
      spoilers: "work_spoiler_content?select=id,work_id,spoiler_label,status,reviewed_by,reviewed_at,created_at&order=created_at.desc&limit=100",
      takedowns: "takedown_requests?select=id,requester_name,requester_email,target_url,work_id,image_id,description,status,created_at&order=created_at.desc&limit=100",
      sources: "source_configs?select=source_key,display_name,status,enabled,license_url,license_evidence_ref,license_verified_at,commercial_allowed,owner_notes,updated_at&order=display_name.asc",
      "sync-jobs": "sync_jobs?select=id,source_key,job_type,status,items_seen,items_changed,error_count,started_at,finished_at&order=created_at.desc&limit=50",
      "sync-errors": "sync_errors?select=id,job_id,source_key,error_code,message,created_at&order=created_at.desc&limit=100",
      settings: "site_settings?select=key,value,is_public,updated_at&order=key.asc",
      audit: "audit_log?select=actor_email,action,entity_type,entity_id,created_at&order=created_at.desc&limit=200",
      people: "people?select=id,slug,name,native_name,created_at&order=created_at.desc&limit=200",
      characters: "characters?select=id,slug,name,native_name,created_at&order=created_at.desc&limit=200",
      genres: "genres?select=id,slug,name&order=name.asc",
      images: "images?select=id,work_id,person_id,character_id,product_id,source_url,permission_status,license_name,permission_reference&order=created_at.desc&limit=200",
      editions: "editions?select=id,work_id,edition_title,edition_type,language,isbn13,publication_date&order=created_at.desc&limit=100",
      availability: "availability?select=id,work_id,provider_name,provider_domain,country_code,verified,last_checked_at,destination_url&order=last_checked_at.desc&limit=100",
      studios: "studios_publishers?select=id,name,slug,entity_type,website_url,country&order=name.asc",
      ratings: "work_ratings?select=id,work_id,rating,rating_scale,source_label,checked_at,status&order=created_at.desc&limit=100",
      spoilers: "work_spoiler_content?select=id,work_id,spoiler_label,status,reviewed_by,reviewed_at,created_at&order=created_at.desc&limit=100"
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
    const workId = body.work_id || current.work_id || null, imageId = body.image_id || current.image_id || null;
    if (workId && !(await db(env, "works?select=id&id=eq." + encodeURIComponent(workId) + "&limit=1", context.token)).length) return json({ error: "Work ID not found." }, 404);
    if (imageId && !(await db(env, "images?select=id&id=eq." + encodeURIComponent(imageId) + "&limit=1", context.token)).length) return json({ error: "Image ID not found." }, 404);
    if (status === "actioned") {
      if (!workId && !imageId) return json({ error: "Attach a work or image record before actioning this request." }, 400);
      if (workId) await db(env, "works?id=eq." + encodeURIComponent(workId), context.token, "PATCH", { publication_state: "removed" });
      if (imageId) await db(env, "images?id=eq." + encodeURIComponent(imageId), context.token, "PATCH", { permission_status: "revoked" });
    }
    await db(env, "takedown_requests?id=eq." + encodeURIComponent(id), context.token, "PATCH", { status, work_id: workId, image_id: imageId, resolved_at: status === "actioned" || status === "rejected" ? new Date().toISOString() : null });
    return json({ ok: true });
  }
  const sourceMatch = path.match(/^\/api\/admin\/features\/sources\/([^/]+)$/);
  if (sourceMatch && req.method === "PATCH") {
    if (!context.owner) return json({ error: "Owner access required." }, 403);
    const key = decodeURIComponent(sourceMatch[1]), b = await req.json();
    let current = (await db(env, "source_configs?select=*&source_key=eq." + encodeURIComponent(key) + "&limit=1", context.token))[0];
    if (!current) {
      const stub = SOURCE_STUBS[key];
      if (!stub) return json({ error: "Source not found." }, 404);
      current = (await db(env, "source_configs", context.token, "POST", { source_key: key, display_name: stub.displayName, status: "off", enabled: false }))[0];
    }
    const next = { ...current };
    for (const field of ["status","enabled","license_url","license_evidence_ref","license_verified_at","commercial_allowed","attribution_text","requests_per_second","max_daily_requests","owner_notes"]) if (field in b) next[field] = b[field];
    if (next.enabled === true) {
      if (!next.license_evidence_ref || !next.license_verified_at) return json({ error: "Record licence evidence and its verification date before enabling." }, 400);
      if (key === "open_library") {
        if (!b.user_agent || b.user_agent.length < 12 || !b.contact_email || !b.contact_email.includes("@")) return json({ error: "Open Library requires a descriptive User-Agent and contact email." }, 400);
        next.owner_notes = [next.owner_notes || "", "User-Agent: " + b.user_agent, "Contact: " + b.contact_email].filter(Boolean).join("\n");
      }
      if (key === "wikidata" && !/attribution requirements confirmed/i.test(next.owner_notes || "")) return json({ error: "Record confirmation of the source attribution requirements." }, 400);
      if (key === "anilist" && next.commercial_allowed !== true && !/revenue.*threshold.*confirmed/i.test(next.owner_notes || "")) return json({ error: "Record commercial permission or the applicable revenue-threshold confirmation." }, 400);
      if (["jikan","tmdb","mangadex","myanimelist","google_books"].includes(key) && !/exact production licence confirmed/i.test(next.owner_notes || "")) return json({ error: "Record confirmation of a valid production licence for this exact use." }, 400);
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
  const titleGet = path.match(/^\/api\/admin\/catalogue\/titles\/([^/]+)$/);
  if (titleGet && req.method === "GET") {
    const item = (await db(env, "works?select=*&id=eq." + encodeURIComponent(titleGet[1]) + "&limit=1", context.token))[0];
    return item ? json({ item }) : json({ error: "Title not found." }, 404);
  }
  const tableMatch = path.match(/^\/api\/admin\/catalogue\/(people|characters|genres|editions|availability|images|studios_publishers)\/([^/]+)$/);
  if (tableMatch && req.method === "GET") {
    const item = (await db(env, tableMatch[1] + "?select=*&id=eq." + encodeURIComponent(tableMatch[2]) + "&limit=1", context.token))[0];
    return item ? json({ item }) : json({ error: "Record not found." }, 404);
  }
  if (tableMatch && req.method === "PATCH") {
    const table = tableMatch[1], id = decodeURIComponent(tableMatch[2]), b = await req.json();
    const allowedFields = {
      people: ["name","native_name","biography","slug","image_id"],
      characters: ["name","native_name","description","slug","image_id"],
      genres: ["name","slug"],
      editions: ["edition_title","edition_type","language","publisher_id","isbn10","isbn13","publication_date","edition_number","metadata"],
      availability: ["provider_name","provider_domain","destination_url","country_code","availability_type","verified","last_checked_at","source_key"],
      images: ["source_url","storage_path","license_name","license_url","attribution","permission_reference","permission_status","is_primary"],
      studios_publishers: ["name","slug","entity_type","website_url","country"]
    };
    const update = {};
    for (const field of allowedFields[table]) if (field in b) update[field] = b[field];
    if (table === "availability" && update.destination_url && !String(update.destination_url).startsWith("https://")) return json({ error: "Official availability links must use HTTPS." }, 400);
    if (table === "images" && b.confirm_permission === true) update.permission_status = "approved";
    if (table === "images" && update.permission_status === "approved" && (!(b.permission_reference || update.permission_reference) || !(b.license_name || update.license_name))) return json({ error: "A permission reference and licence name are required." }, 400);
    if (table === "images" && update.source_url && !String(update.source_url).startsWith("https://")) return json({ error: "Image source URLs must use HTTPS." }, 400);
    const item = (await db(env, table + "?id=eq." + encodeURIComponent(id), context.token, "PATCH", update))[0];
    return json({ ok:true, item });
  }
  if ((path === "/api/admin/catalogue/studios" || path === "/api/admin/catalogue/studios_publishers") && req.method === "POST") {
    const b = await req.json();
    if (!b.name || !b.slug || !["studio","publisher","label","author_group"].includes(b.entity_type)) return json({ error:"Name, slug and valid entity type are required." },400);
    const item = (await db(env,"studios_publishers",context.token,"POST",{name:b.name,slug:b.slug,entity_type:b.entity_type,website_url:b.website_url||null,country:b.country||null}))[0];
    return json({ok:true,item},201);
  }
  if (path === "/api/admin/catalogue/relations" && req.method === "POST") {
    const b = await req.json(), workId = b.work_id;
    if (!workId || !(await db(env,"works?select=id&id=eq."+encodeURIComponent(workId)+"&limit=1",context.token)).length) return json({error:"A valid work ID is required."},400);
    const mapping = {
      person: ["work_people",{work_id:workId,person_id:b.entity_id,role:b.role||null,character_name:b.character_name||null}],
      character: ["work_characters",{work_id:workId,character_id:b.entity_id,role:b.role||null,voice_person_id:b.voice_person_id||null}],
      genre: ["work_genres",{work_id:workId,genre_id:b.entity_id}],
      studio: ["work_studios_publishers",{work_id:workId,entity_id:b.entity_id,role:b.role||null}],
      related: ["work_relations",{from_work_id:workId,to_work_id:b.entity_id,relation_type:b.relation_type||"related"}],
      alt_title: ["alt_titles",{work_id:workId,title:b.title,language:b.language||null,title_type:b.title_type||"alternative",source_key:"manual"}],
      trailer: ["trailers",{work_id:workId,provider:"youtube",video_id:b.video_id,title:b.title||"Official trailer",thumbnail_url:b.thumbnail_url||null,official_channel:b.official_channel===true}]
    };
    const entry = mapping[b.kind];
    if (!entry) return json({error:"Unsupported relationship type."},400);
    if (b.kind === "trailer" && (b.official_channel !== true || !/^[A-Za-z0-9_-]{6,20}$/.test(String(b.video_id||"")))) return json({error:"Only confirmed official YouTube trailers can be added."},400);
    if (b.kind !== "alt_title" && b.kind !== "trailer" && !b.entity_id) return json({error:"Related entity ID is required."},400);
    const item = (await db(env,entry[0],context.token,"POST",entry[1]))[0];
    return json({ok:true,item},201);
  }
  if (path === "/api/admin/catalogue/editions" && req.method === "POST") {
    const b = await req.json();
    if (!b.work_id || !b.edition_type) return json({ error: "Work ID and edition type are required." }, 400);
    const item = (await db(env, "editions", context.token, "POST", { work_id:b.work_id, edition_title:b.edition_title || null, edition_type:b.edition_type, language:b.language || null, publisher_id:b.publisher_id || null, isbn10:b.isbn10 || null, isbn13:b.isbn13 || null, publication_date:b.publication_date || null, edition_number:b.edition_number || null, metadata:b.metadata || {} }))[0];
    return json({ ok:true, item }, 201);
  }
  if (path === "/api/admin/catalogue/availability" && req.method === "POST") {
    const b = await req.json();
    if (!b.work_id || !b.provider_name || !b.provider_domain || !String(b.destination_url || "").startsWith("https://") || !/^[A-Z]{2}$/.test(String(b.country_code || ""))) return json({ error: "Work, provider, HTTPS destination and two-letter region are required." }, 400);
    let destinationHost = ""; try { destinationHost = new URL(b.destination_url).hostname.toLowerCase().replace(/^www\./,""); } catch {}
    const domain = String(b.provider_domain).toLowerCase().replace(/^www\\./,"");
    if (!destinationHost || (destinationHost !== domain && !destinationHost.endsWith("." + domain))) return json({ error: "Availability destination does not match the official provider domain." }, 400);
    const item = (await db(env, "availability", context.token, "POST", { work_id:b.work_id, provider_name:b.provider_name, provider_domain:domain, destination_url:b.destination_url, country_code:b.country_code, availability_type:b.availability_type || "stream", verified:b.verified === true, verified_at:b.verified === true ? new Date().toISOString() : null, last_checked_at:b.last_checked_at || new Date().toISOString(), source_key:"manual" }))[0];
    return json({ ok:true, item }, 201);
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
      const current = (await db(env, "works?select=original_blurb,blurb_reviewed,is_adult&id=eq." + encodeURIComponent(id) + "&limit=1", context.token))[0];
      const reviewed = b.blurb_reviewed === true || current?.blurb_reviewed === true;
      const blurb = String(b.original_blurb || current?.original_blurb || "").trim();
      if (!reviewed || !blurb) return json({ error: "A non-empty spoiler-free blurb must be reviewed by an editor before publishing." }, 400);
      const images = await db(env, "images?select=id,permission_status,permission_reference,license_name&work_id=eq." + encodeURIComponent(id), context.token);
      if (!images.some(x => ["approved"].includes(String(x.permission_status||"").toLowerCase()) && x.permission_reference && x.license_name)) return json({ error: "A permitted image with a permission record is required before publishing." }, 400);
      if (b.is_adult === true || current?.is_adult === true) return json({ error: "Adult works cannot be published in the public catalogue." }, 400);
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
    const item = (await db(env, "work_spoiler_content", context.token, "POST", { work_id:b.work_id, content:b.content, spoiler_label:b.spoiler_label, status:"draft", reviewed_by:null }))[0];
    return json({ ok:true, item }, 201);
  }
  const ratingMatch = path.match(/^\/api\/admin\/catalogue\/ratings\/([^/]+)$/);
  if (ratingMatch && req.method === "PATCH") {
    const id = decodeURIComponent(ratingMatch[1]), b = await req.json();
    if (b.status === "published") {
      const current = (await db(env, "work_ratings?select=rating_scale,source_label,checked_at&id=eq." + encodeURIComponent(id) + "&limit=1", context.token))[0];
      if (!current?.rating_scale || !current?.source_label || !current?.checked_at) return json({ error: "Rating source, scale and checked date are required before publishing." }, 400);
    }
    const item = (await db(env, "work_ratings?id=eq." + encodeURIComponent(id), context.token, "PATCH", { status: b.status === "published" ? "published" : "draft" }))[0];
    return json({ ok:true, item });
  }
  const spoilerMatch = path.match(/^\/api\/admin\/catalogue\/spoilers\/([^/]+)$/);
  if (spoilerMatch && req.method === "PATCH") {
    const id = decodeURIComponent(spoilerMatch[1]), b = await req.json();
    if (b.status !== "published" && b.status !== "draft") return json({ error: "Invalid spoiler status." }, 400);
    const current = (await db(env, "work_spoiler_content?select=content,spoiler_label&id=eq." + encodeURIComponent(id) + "&limit=1", context.token))[0];
    if (!current || !String(current.content||"").trim() || !String(current.spoiler_label||"").trim()) return json({ error: "Spoiler content and label are required." }, 400);
    const update = b.status === "published" ? { status:"published", reviewed_by:context.user.id, reviewed_at:new Date().toISOString() } : { status:"draft", reviewed_by:null, reviewed_at:null };
    const item = (await db(env, "work_spoiler_content?id=eq." + encodeURIComponent(id), context.token, "PATCH", update))[0];
    return json({ ok:true, item });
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
