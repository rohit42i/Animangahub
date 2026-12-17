export const newLegalPages = {
  "/affiliate-disclosure": ["Affiliate disclosure", '<div id="affiliate-disclosure-content"><p>Loading the configured disclosure…</p></div><p><strong>TODO — legal review required.</strong> Replace this placeholder with approved legal wording.</p><script>fetch("/api/public/affiliate-disclosure").then(r=>r.json()).then(d=>{document.getElementById("affiliate-disclosure-content").textContent=d.text||"TODO — affiliate disclosure has not been configured."}).catch(()=>{document.getElementById("affiliate-disclosure-content").textContent="Disclosure temporarily unavailable."})</script>'],
  "/accessibility": ["Accessibility statement", '<p><strong>TODO — legal review required.</strong> Replace this placeholder with an approved accessibility statement and contact details.</p>'],
  "/takedown": ["Takedown contact", '<p><strong>TODO — legal review required.</strong> Add the approved legal contact and takedown procedure before launch.</p><form id="takedown-form"><label>Your name<input class="field" name="requester_name" maxlength="120" required></label><label>Email<input class="field" type="email" name="requester_email" maxlength="254" required></label><label>Content URL<input class="field" type="url" name="target_url" maxlength="1000"></label><label>Description<textarea class="field" name="description" rows="5" maxlength="4000" required></textarea></label><input name="company" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px"><button class="btn primary" type="submit">Submit request</button><p id="takedown-status" class="muted" aria-live="polite"></p></form><script>document.getElementById("takedown-form").addEventListener("submit",async e=>{e.preventDefault();const f=e.currentTarget,s=document.getElementById("takedown-status"),b=Object.fromEntries(new FormData(f));try{const r=await fetch("/api/takedown",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)}),d=await r.json();if(!r.ok)throw Error(d.error||"Unable to submit request");f.reset();s.textContent="Your request has been received. Reference: "+d.id}catch(x){s.textContent=x.message}})</script>']
};

export async function handleLegalRequest(req, env) {
  const url = new URL(req.url);
  if (url.pathname === "/api/public/affiliate-disclosure" && req.method === "GET") {
    const response = await fetch(env.SUPABASE_URL + "/rest/v1/site_settings?select=value&key=eq.affiliate_disclosure&is_public=eq.true&limit=1", {
      headers: { apikey: env.SUPABASE_ANON_KEY, Authorization: "Bearer " + env.SUPABASE_ANON_KEY }
    });
    if (!response.ok) return Response.json({ text: "" }, { status: 503 });
    const rows = await response.json();
    const value = rows[0]?.value;
    const text = typeof value === "string" ? value : value?.text || value?.disclosure || "";
    return Response.json({ text: String(text || "") }, { headers: { "Cache-Control": "public, max-age=300" } });
  }
  return null;
}

export function cookieConsentMarkup() {
  return '<aside id="ah-cookie-consent" hidden role="dialog" aria-label="Cookie preferences" style="position:fixed;z-index:20;left:16px;right:16px;bottom:16px;max-width:760px;margin:auto;padding:18px;background:var(--panel);border:1px solid var(--line);border-radius:8px;color:var(--text);box-shadow:0 8px 28px #0008"><strong>Privacy choices</strong><p class="muted">Essential storage keeps Animangahub working. Optional analytics and advertising storage will remain off unless you choose to allow them.</p><div class="row" style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" id="ah-cookie-essential">Essential only</button><button class="btn" id="ah-cookie-all">Allow optional cookies</button><a class="btn" href="/cookies">Cookie policy</a></div></aside><script>(()=>{const key="ah_cookie_consent",el=document.getElementById("ah-cookie-consent");if(!el)return;let saved=null;try{saved=JSON.parse(localStorage.getItem(key)||"null")}catch{}if(!saved)el.hidden=false;const save=optional=>{localStorage.setItem(key,JSON.stringify({essential:true,optional:!!optional,updatedAt:new Date().toISOString()}));el.hidden=true};document.getElementById("ah-cookie-essential")?.addEventListener("click",()=>save(false));document.getElementById("ah-cookie-all")?.addEventListener("click",()=>save(true))})();</script>';
}
