const OWNER = "rohitbaswaraj@gmail.com";
const IMAGE_OK = new Set(["approved"]);
const json = (data, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
const hostOf = value => { try { return new URL(value).hostname.toLowerCase().replace(/^www\./, ""); } catch { return ""; } };
async function context(req, env) {
  const token = req.headers.get("Authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return null;
  const r = await fetch(env.SUPABASE_URL + "/auth/v1/user", { headers: { apikey: env.SUPABASE_ANON_KEY, Authorization: "Bearer " + token } });
  if (!r.ok) return null;
  const user = await r.json(), email = String(user.email || "").toLowerCase(), owner = email === OWNER;
  const allow = String(env.ADMIN_EMAILS || "").split(",").map(x => x.trim().toLowerCase());
  if (!owner && !allow.includes(email)) return { token, owner: false, admin: false };
  const p = await fetch(env.SUPABASE_URL + "/rest/v1/profiles?select=role&user_id=eq." + encodeURIComponent(user.id) + "&limit=1", { headers: { apikey: env.SUPABASE_ANON_KEY, Authorization: "Bearer " + token } });
  const profiles = p.ok ? await p.json() : [];
  return { token, owner, admin: owner || ["admin", "editor", "owner"].includes(profiles[0]?.role || "viewer") };
}
async function db(env, token, path, method = "GET", body) {
  const r = await fetch(env.SUPABASE_URL + "/rest/v1/" + path, {
    method,
    headers: { apikey: env.SUPABASE_ANON_KEY, Authorization: "Bearer " + token, "Content-Type": "application/json", Prefer: "return=representation" },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const raw = await r.text(); let data = null; try { data = raw ? JSON.parse(raw) : null; } catch {}
  if (!r.ok) throw new Error(data?.message || data?.hint || "Shop database operation failed.");
  return data;
}
async function imagePermitted(env, token, id, productId) {
  if (!id) return false;
  const rows = await db(env, token, "images?select=id,product_id,permission_status,permission_reference,license_name,source_url,storage_path&id=eq." + encodeURIComponent(id) + "&limit=1");
  const image = rows[0];
  return !!image && image.product_id === productId && IMAGE_OK.has(String(image.permission_status || "").toLowerCase()) && !!image.permission_reference && !!image.license_name && !!(image.source_url || image.storage_path);
}
async function disclosureConfigured(env, token) {
  const rows = await db(env, token, "site_settings?select=value&key=eq.affiliate_disclosure&is_public=eq.true&limit=1");
  const value = rows[0]?.value;
  return typeof value === "string" ? !!value.trim() : !!String(value?.text || value?.disclosure || "").trim();
}
async function validatePublish(env, token, productId) {
  const p = (await db(env, token, "shop_products?select=id,image_id,age_suitability&id=eq." + encodeURIComponent(productId) + "&limit=1"))[0];
  if (!p) throw new Error("Product not found.");
  const d = (await db(env, token, "shop_product_details?select=age_suitability_confirmed&product_id=eq." + encodeURIComponent(productId) + "&limit=1"))[0];
  if (!d?.age_suitability_confirmed || !["general","teen"].includes(p.age_suitability)) throw new Error("Confirm that this product is suitable for general or teen audiences before publishing.");
  if (!(await imagePermitted(env, token, p.image_id, productId))) throw new Error("A cover image with a valid permission record is required.");
  if (!(await disclosureConfigured(env, token))) throw new Error("Configure the affiliate disclosure before publishing.");
  const links = await db(env, token, "shop_product_links?select=id,program_id,retailer_domain,destination_url,status&product_id=eq." + encodeURIComponent(productId) + "&status=eq.active");
  if (!links.length) throw new Error("At least one active buy link is required.");
  let validCount = 0;
  for (const link of links) {
    const programs = await db(env, token, "verified_affiliate_programs?select=id,retailer_domain,status,tag_configured&id=eq." + encodeURIComponent(link.program_id) + "&limit=1").catch(() => []);
    const program = programs[0];
    const metadata = await db(env, token, "shop_link_metadata?select=product_identifier&link_id=eq." + encodeURIComponent(link.id) + "&limit=1").catch(() => []);
    const verifications = await db(env, token, "verified_retailer_domains?select=retailer_domain&retailer_domain=eq." + encodeURIComponent(link.retailer_domain) + "&limit=1").catch(() => []);
    if (program?.status === "approved" && program.tag_configured && metadata[0]?.product_identifier && hostOf(link.destination_url) === hostOf("https://" + link.retailer_domain) && hostOf(link.retailer_domain) === hostOf("https://" + program.retailer_domain) && verifications.length) validCount++;
  }
  if (!validCount || validCount !== links.length) throw new Error("Every active buy link must match a configured affiliate programme and verified official retailer.");
}
export async function handleShopApiRequest(req, env) {
  const url = new URL(req.url), path = url.pathname;
  if (!path.startsWith("/api/admin/shop/")) return null;
  const ctx = await context(req, env);
  if (!ctx?.admin) return json({ error: ctx ? "Admin access required." : "Please sign in first." }, ctx ? 403 : 401);
  try {
    if (path === "/api/admin/shop/products" && req.method === "GET") {
      const items = await db(env, ctx.token, "shop_products?select=id,slug,title,status,category_id,image_id,age_suitability,manual_price,currency,price_checked_at,created_at,updated_at&order=updated_at.desc&limit=200");
      return json({ items });
    }
    if (path === "/api/admin/shop/products" && req.method === "POST") {
      const b = await req.json(), title = String(b.title || "").trim(), productSlug = String(b.slug || "").trim();
      if (!title || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(productSlug)) return json({ error: "Enter a title and valid URL slug." }, 400);
      if (b.manual_price !== "" && b.manual_price != null && (!b.price_checked_at || !b.currency)) return json({ error: "A manual price requires a currency and price-checked date." }, 400);
      if (b.manual_price !== "" && b.manual_price != null && (!Number.isFinite(Date.parse(b.price_checked_at)) || Date.parse(b.price_checked_at) > Date.now() || Date.now() - Date.parse(b.price_checked_at) > 30*86400000)) return json({ error: "The price-check date must be within the last 30 days." }, 400);
      if (Array.isArray(b.related_work_ids) && b.related_work_ids.length) {
        const related = await db(env, ctx.token, "works?select=id&publication_state=eq.published&is_adult=eq.false&id=in.(" + b.related_work_ids.join(",") + ")");
        if (related.length !== b.related_work_ids.length) return json({ error: "Related titles must be existing published non-adult catalogue works." }, 400);
      }
      const product = (await db(env, ctx.token, "shop_products", "POST", {
        slug: productSlug, title, description: String(b.description || "").slice(0, 5000),
        category_id: b.category_id || null, image_id: b.image_id || null,
        age_suitability: String(b.age_suitability || "unknown"), status: "draft",
        manual_price: b.manual_price === "" || b.manual_price == null ? null : Number(b.manual_price),
        currency: b.currency ? String(b.currency).toUpperCase().slice(0, 3) : null,
        price_checked_at: b.price_checked_at || null
      }))[0];
      await db(env, ctx.token, "shop_product_details", "POST", {
        product_id: product.id, brand: String(b.brand || "").slice(0, 160),
        featured: b.featured === true, age_suitability_confirmed: b.age_suitability_confirmed === true,
        related_work_ids: Array.isArray(b.related_work_ids) ? b.related_work_ids : []
      });
      return json({ ok: true, product }, 201);
    }
    const productGet = path.match(/^\/api\/admin\/shop\/products\/([^/]+)$/);
    if (productGet && req.method === "GET") {
      const id = decodeURIComponent(productGet[1]);
      const product = (await db(env, ctx.token, "shop_products?select=*&id=eq." + encodeURIComponent(id) + "&limit=1"))[0];
      if (!product) return json({ error: "Product not found." }, 404);
      const details = (await db(env, ctx.token, "shop_product_details?select=*&product_id=eq." + encodeURIComponent(id) + "&limit=1"))[0] || {};
      const links = await db(env, ctx.token, "shop_product_links?select=id,program_id,retailer_domain,destination_url,status&product_id=eq." + encodeURIComponent(id));
      return json({ product, details, links });
    }
    const productMatch = path.match(/^\/api\/admin\/shop\/products\/([^/]+)$/);
    if (productMatch && req.method === "PATCH") {
      const id = decodeURIComponent(productMatch[1]), b = await req.json();
      const current = (await db(env, ctx.token, "shop_products?select=id,status&id=eq." + encodeURIComponent(id) + "&limit=1"))[0];
      if (!current) return json({ error: "Product not found." }, 404);
      const update = {};
      for (const key of ["slug","title","description","category_id","image_id","age_suitability","manual_price","currency","price_checked_at"]) if (key in b) update[key] = b[key];
      const nextPrice = "manual_price" in b ? b.manual_price : current.manual_price;
      const nextCurrency = "currency" in b ? b.currency : current.currency;
      const nextChecked = "price_checked_at" in b ? b.price_checked_at : current.price_checked_at;
      if (nextPrice !== "" && nextPrice != null && (!nextCurrency || !nextChecked)) return json({ error: "A manual price requires a currency and price-checked date." }, 400);
      if (nextPrice !== "" && nextPrice != null && (!Number.isFinite(Date.parse(nextChecked)) || Date.parse(nextChecked) > Date.now() || Date.now() - Date.parse(nextChecked) > 30*86400000)) return json({ error: "The price-check date must be within the last 30 days." }, 400);
      if (Array.isArray(b.related_work_ids) && b.related_work_ids.length) {
        const related = await db(env, ctx.token, "works?select=id&publication_state=eq.published&is_adult=eq.false&id=in.(" + b.related_work_ids.join(",") + ")");
        if (related.length !== b.related_work_ids.length) return json({ error: "Related titles must be existing published non-adult catalogue works." }, 400);
      }
      if (b.status === "published") await validatePublish(env, ctx.token, id);
      if (["draft","published","archived"].includes(b.status)) update.status = b.status;
      update.updated_at = new Date().toISOString();
      const product = (await db(env, ctx.token, "shop_products?id=eq." + encodeURIComponent(id), "PATCH", update))[0];
      const details = {};
      for (const key of ["brand","featured","age_suitability_confirmed","related_work_ids"]) if (key in b) details[key] = b[key];
      if (Object.keys(details).length) await db(env, ctx.token, "shop_product_details?product_id=eq." + encodeURIComponent(id), "PATCH", details);
      return json({ ok: true, product });
    }
    const linksMatch = path.match(/^\/api\/admin\/shop\/products\/([^/]+)\/links$/);
    if (linksMatch && req.method === "POST") {
      const productId = decodeURIComponent(linksMatch[1]), b = await req.json();
      const destination = String(b.destination_url || ""), domain = hostOf(destination), retailerDomain = hostOf("https://" + String(b.retailer_domain || ""));
      if (!destination.startsWith("https://") || !domain || domain !== retailerDomain || !b.program_id || !String(b.product_identifier || "").trim()) return json({ error: "Provide an HTTPS official retailer URL, matching retailer domain, programme and product identifier." }, 400);
      const programs = await db(env, ctx.token, "verified_affiliate_programs?select=id,retailer_domain,status,tag_configured&id=eq." + encodeURIComponent(b.program_id) + "&limit=1");
      if (!programs[0] || programs[0].status !== "approved" || !programs[0].tag_configured || hostOf("https://" + programs[0].retailer_domain) !== domain) return json({ error: "Retailer domain does not match an approved, fully configured affiliate programme." }, 400);
      const verified = await db(env, ctx.token, "verified_retailer_domains?select=retailer_domain&retailer_domain=eq." + encodeURIComponent(domain) + "&active=eq.true&limit=1");
      if (!verified.length) return json({ error: "This retailer has no owner-approved official-store verification." }, 400);
      const link = (await db(env, ctx.token, "shop_product_links", "POST", { product_id: productId, program_id: b.program_id, retailer_domain: domain, destination_url: destination, status: b.active === false ? "inactive" : "active" }))[0];
      await db(env, ctx.token, "shop_link_metadata", "POST", { link_id: link.id, product_identifier: String(b.product_identifier).trim().slice(0, 200) });
      return json({ ok: true, link: { id: link.id, status: link.status } }, 201);
    }
    const linkMatch = path.match(/^\/api\/admin\/shop\/links\/([^/]+)$/);
    if (linkMatch && req.method === "PATCH") {
      const id = decodeURIComponent(linkMatch[1]), b = await req.json(), status = b.active === true ? "active" : "inactive";
      if (status === "active") {
        const link = (await db(env, ctx.token, "shop_product_links?select=id,program_id,retailer_domain,destination_url&id=eq." + encodeURIComponent(id) + "&limit=1"))[0];
        if (!link || hostOf(link.destination_url) !== hostOf("https://" + link.retailer_domain)) return json({ error: "Retailer destination does not match its domain." }, 400);
        const programs = await db(env, ctx.token, "verified_affiliate_programs?select=id,retailer_domain,status,tag_configured&id=eq." + encodeURIComponent(link.program_id) + "&limit=1");
        const verified = await db(env, ctx.token, "verified_retailer_domains?select=retailer_domain&retailer_domain=eq." + encodeURIComponent(link.retailer_domain) + "&limit=1");
        if (programs[0]?.status !== "approved" || !programs[0].tag_configured || hostOf("https://" + programs[0].retailer_domain) !== hostOf("https://" + link.retailer_domain) || !verified.length) return json({ error: "Affiliate programme or retailer verification is not active for this domain." }, 400);
      }
      await db(env, ctx.token, "shop_product_links?id=eq." + encodeURIComponent(id), "PATCH", { status });
      return json({ ok: true });
    }
    if (path === "/api/admin/shop/images" && req.method === "GET") {
      const productId = url.searchParams.get("product_id");
      if (!productId) return json({ items: [] });
      const items = await db(env, ctx.token, "images?select=id,product_id,source_url,storage_path,permission_status,permission_reference,license_name&product_id=eq." + encodeURIComponent(productId) + "&permission_status=eq.approved&order=created_at.desc&limit=200");
      return json({ items: items.filter(x => x.product_id === productId && x.permission_reference && x.license_name && x.source_url?.startsWith("https://")) });
    }
    const categoryMatch = path.match(/^\/api\/admin\/shop\/categories\/([^/]+)$/);
    if (categoryMatch && req.method === "PATCH") {
      const id = decodeURIComponent(categoryMatch[1]), b = await req.json(), update = {};
      if ("name" in b) update.name = String(b.name).trim().slice(0,100);
      if ("slug" in b) update.slug = String(b.slug).trim();
      if ("active" in b) update.active = b.active === true;
      const item = (await db(env, ctx.token, "shop_categories?id=eq." + encodeURIComponent(id), "PATCH", update))[0];
      return json({ ok:true, item });
    }
    if (path === "/api/admin/shop/categories" && req.method === "GET") {
      return json({ items: await db(env, ctx.token, "shop_categories?select=id,name,slug,active,sort_order&order=sort_order.asc") });
    }
    if (path === "/api/admin/shop/categories" && req.method === "POST") {
      const b = await req.json(), name = String(b.name || "").trim(), categorySlug = String(b.slug || "").trim();
      if (!name || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(categorySlug)) return json({ error: "Enter a category name and valid slug." }, 400);
      const item = (await db(env, ctx.token, "shop_categories", "POST", { name, slug: categorySlug, active: true }))[0];
      return json({ ok: true, item }, 201);
    }
    const programmeMatch = path.match(/^\/api\/admin\/shop\/affiliate-programmes\/([^/]+)$/);
    if (programmeMatch && req.method === "PATCH") {
      if (!ctx.owner) return json({ error: "Owner access required." }, 403);
      const id = decodeURIComponent(programmeMatch[1]), b = await req.json();
      const current = (await db(env, ctx.token, "affiliate_programs?select=approval_reference,terms_reviewed_at,retailer_domain&id=eq." + encodeURIComponent(id) + "&limit=1"))[0];
      if (!current) return json({ error: "Affiliate programme not found." }, 404);
      if (b.status === "approved") {
        if (!(b.approval_reference || current.approval_reference) || !(b.terms_reviewed_at || current.terms_reviewed_at)) return json({ error: "Record programme approval and terms review before activation." }, 400);
        const retailer = await db(env, ctx.token, "affiliate_retailer_verifications?select=retailer_domain&retailer_domain=eq." + encodeURIComponent(hostOf("https://" + current.retailer_domain)) + "&active=eq.true&limit=1");
        if (!retailer.length) return json({ error: "Verify this official retailer before approving the affiliate programme." }, 400);
      }
      const allowed = {};
      for (const key of ["name","retailer_domain","terms_url","approval_reference","terms_reviewed_at","status"]) if (key in b) allowed[key] = b[key];
      if (allowed.retailer_domain) allowed.retailer_domain = hostOf("https://" + allowed.retailer_domain);
      const item = (await db(env, ctx.token, "affiliate_programs?id=eq." + encodeURIComponent(id), "PATCH", allowed))[0];
      return json({ ok: true, item });
    }
    if (path === "/api/admin/shop/retailer-verifications" && (req.method === "GET" || req.method === "POST")) {
      if (req.method === "GET") return json({ items: await db(env, ctx.token, "verified_retailer_domains?select=retailer_domain&order=retailer_domain.asc") });
      if (!ctx.owner) return json({ error: "Owner access required." }, 403);
      const b = await req.json(), domain = hostOf("https://" + String(b.retailer_domain || ""));
      if (!domain || !String(b.evidence_url || "").startsWith("https://") || !["official_retailer","publisher_store","brand_store"].includes(b.retailer_type)) return json({ error: "Provide a valid retailer domain, HTTPS evidence URL and retailer type." }, 400);
      const item = (await db(env, ctx.token, "affiliate_retailer_verifications", "POST", { retailer_domain: domain, retailer_type: b.retailer_type, evidence_url: b.evidence_url, evidence_note: String(b.evidence_note || "").slice(0,1000), active: b.active === true, verified_at: b.active === true ? new Date().toISOString() : null }))[0];
      return json({ ok: true, item }, 201);
    }
    if (path === "/api/admin/shop/affiliate-programmes" && (req.method === "GET" || req.method === "POST")) {
      if (req.method === "GET") {
        const items = await db(env, ctx.token, ctx.owner ? "affiliate_programs?select=id,name,retailer_domain,status,approval_reference,terms_reviewed_at&order=name.asc" : "verified_affiliate_programs?select=id,name,retailer_domain,status,tag_configured&order=name.asc");
        return json({ items });
      }
      if (!ctx.owner) return json({ error: "Owner access required." }, 403);
      const b = await req.json(), name = String(b.name || "").trim(), domain = hostOf("https://" + String(b.retailer_domain || ""));
      if (!name || !domain || !String(b.terms_url || "").startsWith("https://")) return json({ error: "Provide programme name, domain and HTTPS terms URL." }, 400);
      const item = (await db(env, ctx.token, "affiliate_programs", "POST", { name, retailer_domain: domain, terms_url: b.terms_url, status: "unconfirmed", approval_reference: b.approval_reference || null, terms_reviewed_at: b.terms_reviewed_at || null }))[0];
      return json({ ok: true, item }, 201);
    }
    if (path === "/api/admin/shop/affiliate-secret" && req.method === "POST") {
      if (!ctx.owner) return json({ error: "Owner access required." }, 403);
      const b = await req.json();
      const response = await fetch(env.SUPABASE_URL + "/functions/v1/save-affiliate-secret", {
        method: "POST", headers: { apikey: env.SUPABASE_ANON_KEY, Authorization: req.headers.get("Authorization") || "", "Content-Type": "application/json" },
        body: JSON.stringify(b)
      });
      const result = await response.json().catch(() => ({}));
      return json(response.ok ? { ok: true } : { error: result.error || "Unable to save affiliate secret." }, response.status);
    }
    if (path === "/api/admin/shop/analytics" && req.method === "GET") {
      if (!ctx.admin) return json({ error: "Admin access required." }, 403);
      return json({ items: await db(env, ctx.token, "shop_click_daily_aggregates?select=aggregate_date,product_id,link_id,clicks&order=aggregate_date.desc&limit=365") });
    }
    return json({ error: "Not found." }, 404);
  } catch (error) {
    return json({ error: error.message || "Shop operation failed." }, 400);
  }
}
