const xml = value => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
const get = async (env, path) => {
  const r = await fetch(env.SUPABASE_URL + "/rest/v1/" + path, { headers: { apikey: env.SUPABASE_ANON_KEY, Authorization: "Bearer " + env.SUPABASE_ANON_KEY } });
  if (!r.ok) throw new Error("Sitemap source unavailable");
  return r.json();
};
const imageAllowed = image => image && ["approved","licensed","permission_granted","public_domain"].includes(String(image.permission_status || "").toLowerCase()) && image.permission_reference && image.license_name && String(image.source_url || "").startsWith("https://");
const host = value => { try { return new URL(value).hostname.toLowerCase().replace(/^www\./,""); } catch { return ""; } };

export async function handleSeoRequest(req, env) {
  const url = new URL(req.url);
  if (url.pathname === "/robots.txt") {
    return new Response("User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nDisallow: /reset-password\nSitemap: " + url.origin + "/sitemap.xml\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
  if (url.pathname !== "/sitemap.xml") return null;
  try {
    const [works, categories] = await Promise.all([
      get(env, "works?select=id,slug&publication_state=eq.published&is_adult=eq.false&blurb_reviewed=eq.true&limit=5000"),
      get(env, "shop_categories?select=slug&active=eq.true&limit=200")
    ]);
    const workIds = works.map(x => x.id).filter(Boolean);
    const inFilter = workIds.length ? "in.(" + workIds.join(",") + ")" : "in.(00000000-0000-0000-0000-000000000000)";
    const [personLinks, characterLinks] = workIds.length ? await Promise.all([
      get(env, "work_people?select=person_id&work_id=" + inFilter),
      get(env, "work_characters?select=character_id&work_id=" + inFilter)
    ]) : [[], []];
    const personIds = [...new Set(personLinks.map(x => x.person_id).filter(Boolean))];
    const characterIds = [...new Set(characterLinks.map(x => x.character_id).filter(Boolean))];
    const [people, characters] = await Promise.all([
      personIds.length ? get(env, "people?select=slug&id=in.(" + personIds.join(",") + ")") : [],
      characterIds.length ? get(env, "characters?select=slug&id=in.(" + characterIds.join(",") + ")") : []
    ]);
    const products = await get(env, "shop_products?select=id,slug,image_id,age_suitability&status=eq.published&age_suitability=neq.adult&limit=2000");
    const disclosureRows = await get(env, "site_settings?select=value&key=eq.affiliate_disclosure&is_public=eq.true&limit=1").catch(() => []);
    const disclosureValue = disclosureRows[0]?.value;
    const disclosureReady = typeof disclosureValue === "string" ? !!disclosureValue.trim() : !!String(disclosureValue?.text || disclosureValue?.disclosure || "").trim();
    const productUrls = [];
    for (const p of (disclosureReady ? products : [])) {
      if (!p.image_id) continue;
      const [images, details, links] = await Promise.all([
        get(env, "images?select=id,permission_status,permission_reference,license_name,source_url&id=eq." + p.image_id + "&limit=1").catch(() => []),
        get(env, "shop_product_details?select=age_suitability_confirmed&product_id=eq." + p.id + "&limit=1").catch(() => []),
        get(env, "shop_product_links?select=id,program_id,retailer_domain,destination_url&product_id=eq." + p.id + "&status=eq.active").catch(() => [])
      ]);
      if (!imageAllowed(images[0]) || !details[0]?.age_suitability_confirmed || !links.length) continue;
      let verified = false;
      for (const link of links) {
        const [programs, retailers] = await Promise.all([
          get(env, "verified_affiliate_programs?select=id,status,retailer_domain,tag_configured&id=eq." + link.program_id + "&limit=1").catch(() => []),
          get(env, "verified_retailer_domains?select=retailer_domain&retailer_domain=eq." + encodeURIComponent(link.retailer_domain) + "&limit=1").catch(() => [])
        ]);
        if (programs[0]?.status === "approved" && programs[0]?.tag_configured && host(link.destination_url) === host("https://" + link.retailer_domain) && host(link.destination_url) === host("https://" + programs[0].retailer_domain) && retailers.length) verified = true;
      }
      if (verified) productUrls.push("/shop/" + encodeURIComponent(p.slug));
    }
    const paths = [
      "/", "/about", "/faq", "/contact", "/support", "/guidelines", "/copyright", "/terms", "/privacy", "/cookies",
      "/shop", "/anime", "/manga", "/manhwa", "/comics", "/novels", "/affiliate-disclosure", "/accessibility", "/takedown",
      ...categories.map(x => "/shop/category/" + encodeURIComponent(x.slug)),
      ...works.map(x => x.slug ? "/title/" + encodeURIComponent(x.slug) : null).filter(Boolean),
      ...people.map(x => x.slug ? "/person/" + encodeURIComponent(x.slug) : null).filter(Boolean),
      ...characters.map(x => x.slug ? "/character/" + encodeURIComponent(x.slug) : null).filter(Boolean),
      ...productUrls
    ];
    const unique = [...new Set(paths)];
    const body = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + unique.map(path => '<url><loc>' + xml(url.origin + path) + '</loc></url>').join("") + "</urlset>";
    return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=1800" } });
  } catch {
    return new Response("Sitemap temporarily unavailable.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
}
