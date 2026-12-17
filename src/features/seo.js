const xml = value => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
const get = async (env, path) => {
  const r = await fetch(env.SUPABASE_URL + "/rest/v1/" + path, { headers: { apikey: env.SUPABASE_ANON_KEY, Authorization: "Bearer " + env.SUPABASE_ANON_KEY } });
  if (!r.ok) throw new Error("Sitemap source unavailable");
  return r.json();
};
export async function handleSeoRequest(req, env) {
  const url = new URL(req.url);
  if (url.pathname === "/robots.txt") {
    return new Response("User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nDisallow: /reset-password\nSitemap: " + url.origin + "/sitemap.xml\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
  if (url.pathname !== "/sitemap.xml") return null;
  try {
    const [works, products, people, characters] = await Promise.all([
      get(env, "works?select=slug,updated_at&publication_state=eq.published&is_adult=eq.false&blurb_reviewed=eq.true&limit=5000"),
      get(env, "shop_products?select=slug,image_id,updated_at&status=eq.published&age_suitability=neq.adult&limit=2000"),
      get(env, "people?select=slug,updated_at&limit=5000"),
      get(env, "characters?select=slug&limit=5000")
    ]);
    const urls = [
      "/", "/about", "/faq", "/contact", "/support", "/guidelines", "/copyright", "/terms", "/privacy", "/cookies",
      "/shop", "/anime", "/manga", "/manhwa", "/comics", "/novels", "/affiliate-disclosure", "/accessibility", "/takedown",
      ...works.map(x => "/title/" + encodeURIComponent(x.slug)),
      ...people.map(x => "/person/" + encodeURIComponent(x.slug)),
      ...characters.map(x => "/character/" + encodeURIComponent(x.slug)),
      ...products.filter(x => x.image_id).map(x => "/shop/" + encodeURIComponent(x.slug))
    ];
    const unique = [...new Set(urls)];
    const body = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + unique.map(path => '<url><loc>' + xml(url.origin + path) + '</loc></url>').join("") + "</urlset>";
    return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=1800" } });
  } catch {
    return new Response("Sitemap temporarily unavailable.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
}
