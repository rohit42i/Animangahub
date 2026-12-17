import { handleShopApiRequest } from "./shop-api.js";
import { handleShopAdminRequest } from "./shop-admin.js";
const JSON_HEADERS = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
const IMAGE_OK = new Set(["approved"]);
const OWNER_EMAIL = "rohitbaswaraj@gmail.com";

const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[c]);
const slug = value => String(value || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90);
const hostOf = value => { try { return new URL(value).hostname.toLowerCase().replace(/^www\./, ""); } catch { return ""; } };
const allowedImage = image => !!image && IMAGE_OK.has(String(image.permission_status || "").toLowerCase()) && !!image.permission_reference && !!image.license_name && !!(image.source_url && image.source_url.startsWith("https://"));

function shell(basePage, body, title, schema) {
  const head = basePage.slice(0, basePage.indexOf("</head>") + 7).replace(/<title>[\s\S]*?<\/title>/i, "");
  const header = (basePage.match(/<header class="wrap top">[\s\S]*?<\/header>/) || [""])[0]
    .replace(/(<a class="pill-link" href="#discover" data-format="COMIC" data-nav="comic">Comics<\/a>)/, '$1<a class="pill-link" href="/shop">Shop</a>')
    .replace(/(<a href="#discover" data-format="COMIC" data-nav="comic" data-menu-close>Comics<\/a>)/, '$1<a href="/shop" data-menu-close>Shop</a>');
  const footer = (basePage.match(/<footer class="wrap foot">[\s\S]*?<\/footer>/) || [""])[0]
    .replace(/(<a href="\/#discover" data-format="COMIC" data-nav="comic">Comics<\/a>)/, '$1<a href="/shop">Shop</a>');
  const seo = schema ? '<script type="application/ld+json">' + JSON.stringify(schema).replace(/</g, "\\u003c") + '</script>' : "";
  return new Response(head.replace("</head>", '<title>' + esc(title) + ' · Animangahub</title>' + seo + "</head>") + "<body>" + header + body + footer + "</body></html>", {
    headers: { "Content-Type": "text/html;charset=utf-8", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "X-Frame-Options": "DENY" }
  });
}

function supabase(env, path, token, options = {}) {
  const url = env.SUPABASE_URL + "/rest/v1/" + path;
  return fetch(url, {
    ...options,
    headers: {
      apikey: env.SUPABASE_ANON_KEY,
      Authorization: token ? "Bearer " + token : "Bearer " + env.SUPABASE_ANON_KEY,
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
}
async function rows(env, path, token) {
  const response = await supabase(env, path, token);
  if (!response.ok) throw new Error("Catalogue data is temporarily unavailable.");
  return response.json();
}
async function userContext(req, env) {
  const token = req.headers.get("Authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return null;
  const response = await fetch(env.SUPABASE_URL + "/auth/v1/user", { headers: { apikey: env.SUPABASE_ANON_KEY, Authorization: "Bearer " + token } });
  if (!response.ok) return null;
  const user = await response.json();
  const email = String(user.email || "").toLowerCase();
  const allow = String(env.ADMIN_EMAILS || "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);
  if (email === OWNER_EMAIL) return { user, token, owner: true, admin: true };
  if (!allow.includes(email)) return { user, token, owner: false, admin: false };
  const profiles = await rows(env, "profiles?select=role&user_id=eq." + encodeURIComponent(user.id) + "&limit=1", token).catch(() => []);
  const role = profiles[0]?.role || "viewer";
  return { user, token, owner: false, admin: ["admin", "editor", "owner"].includes(role) };
}
async function disclosure(env) {
  const settings = await rows(env, "site_settings?select=value&key=eq.affiliate_disclosure&is_public=eq.true&limit=1").catch(() => []);
  const value = settings[0]?.value;
  if (typeof value === "string") return value.trim();
  return String(value?.text || value?.disclosure || "").trim();
}
async function productImage(env, imageId, productId) {
  if (!imageId) return null;
  const found = await rows(env, "images?select=id,product_id,source_url,storage_path,permission_status,permission_reference,attribution,license_name&id=eq." + encodeURIComponent(imageId) + "&limit=1").catch(() => []);
  const image = found[0];
  return allowedImage(image) && image.product_id === productId ? image : null;
}
async function productLinks(env, productId) {
  const links = await rows(env, "shop_product_links?select=id,program_id,retailer_domain,status&product_id=eq." + encodeURIComponent(productId) + "&status=eq.active");
  const valid = [];
  for (const link of links) {
    const metadata = await rows(env, "shop_link_metadata?select=product_identifier&link_id=eq." + encodeURIComponent(link.id) + "&limit=1").catch(() => []);
    if (metadata[0]?.product_identifier) valid.push(link);
  }
  return valid;
}
async function publicProducts(env, categoryId) {
  const filter = "select=id,slug,title,description,category_id,image_id,age_suitability,manual_price,currency,price_checked_at,created_at&status=eq.published&order=created_at.desc&limit=100";
  const products = await rows(env, "shop_products?" + filter);
  const visible = [];
  for (const product of products) {
    if (categoryId && product.category_id !== categoryId) continue;
    const image = await productImage(env, product.image_id, product.id);
    if (!image) continue;
    const details = (await rows(env, "shop_product_details?select=brand,featured,age_suitability_confirmed,related_work_ids&product_id=eq." + encodeURIComponent(product.id) + "&limit=1").catch(() => []))[0] || {};
    const links = await productLinks(env, product.id).catch(() => []);
    const programmes = links.length ? await rows(env, "verified_affiliate_programs?select=id,status,retailer_domain,tag_configured&status=eq.approved&id=in.(" + links.map(x => x.program_id).join(",") + ")").catch(() => []) : [];
    const verifiedDomains = await rows(env, "verified_retailer_domains?select=retailer_domain").catch(() => []);
    const validLinks = links.filter(link => programmes.some(program => program.id === link.program_id && program.tag_configured && hostOf("https://" + link.retailer_domain) === hostOf("https://" + program.retailer_domain)) && verifiedDomains.some(x => x.retailer_domain === link.retailer_domain));
    if (!validLinks.length || !details.age_suitability_confirmed) continue;
    visible.push({ ...product, image, details, linkCount: validLinks.length });
  }
  return visible;
}
function disclosureMarkup(text) {
  return '<p class="muted affiliate-disclosure">' + esc(text) + '</p>';
}
function productCard(product, disclosureText) {
  const imageUrl = product.image.source_url || "";
  const price = product.manual_price !== null && product.manual_price !== undefined && product.manual_price !== "" ?
    '<p><strong>' + esc(product.currency || "") + ' ' + esc(product.manual_price) + '</strong> <span class="muted">Price checked ' + esc(product.price_checked_at ? String(product.price_checked_at).slice(0, 10) : "date not recorded") + '</span></p>' : "";
  return '<article class="tile"><a href="/shop/' + encodeURIComponent(product.slug) + '" style="color:inherit;text-decoration:none"><div class="cover">' + (imageUrl ? '<img loading="lazy" src="' + esc(imageUrl) + '" alt="' + esc(product.title) + '">' : "") + '</div><h3>' + esc(product.title) + '</h3></a><div class="muted">' + esc(product.details.brand || "") + '</div>' + price + disclosureMarkup(disclosureText) + '<a class="btn primary" href="/shop/' + encodeURIComponent(product.slug) + '">View product</a></article>';
}
function layout(title, intro, content) {
  return '<main class="wrap"><section class="section"><h1>' + esc(title) + '</h1><p class="muted">' + esc(intro) + '</p>' + content + '</section></main>';
}

async function shopPage(req, env, basePage, pathname) {
  const cats = await rows(env, "shop_categories?select=id,name,slug&active=eq.true&order=sort_order.asc");
  const disclosureText = await disclosure(env);
  if (!disclosureText) return new Response("Shop is temporarily unavailable while its affiliate disclosure is configured.", { status: 503 });
  const categoryMatch = pathname.match(/^\/shop\/category\/([^/]+)$/);
  const productMatch = pathname.match(/^\/shop\/([^/]+)$/);
  if (productMatch && productMatch[1] !== "category") {
    const products = await rows(env, "shop_products?select=id,slug,title,description,category_id,image_id,age_suitability,manual_price,currency,price_checked_at&slug=eq." + encodeURIComponent(productMatch[1]) + "&status=eq.published&limit=1");
    const product = products[0];
    if (!product) return new Response("Product not found", { status: 404 });
    const image = await productImage(env, product.image_id);
    if (!image) return new Response("Product image permission could not be verified.", { status: 404 });
    const details = (await rows(env, "shop_product_details?select=brand,featured,age_suitability_confirmed,related_work_ids&product_id=eq." + encodeURIComponent(product.id) + "&limit=1").catch(() => []))[0] || {};
    if (!details.age_suitability_confirmed) return new Response("Product is not available for public display.", { status: 404 });
    const links = await productLinks(env, product.id);
    const programmes = links.length ? await rows(env, "verified_affiliate_programs?select=id,status,retailer_domain,tag_configured&status=eq.approved&id=in.(" + links.map(x => x.program_id).join(",") + ")").catch(() => []) : [];
    const verifiedDomains = await rows(env, "verified_retailer_domains?select=retailer_domain").catch(() => []);
    const validLinks = links.filter(link => programmes.some(program => program.id === link.program_id && program.tag_configured && hostOf("https://" + link.retailer_domain) === hostOf("https://" + program.retailer_domain)) && verifiedDomains.some(x => x.retailer_domain === link.retailer_domain));
    const buy = validLinks.map(link => '<div class="row"><a class="btn primary" href="' + esc(env.AFFILIATE_REDIRECT_BASE || "https://animangahub-affiliate-redirect.rohitbaswaraj.workers.dev") + '/go/' + esc(link.id) + '" target="_blank" rel="sponsored nofollow noopener">Buy</a>' + disclosureMarkup(disclosureText) + '</div>').join("");
    const price = product.manual_price !== null && product.manual_price !== undefined && product.manual_price !== "" ? '<p><strong>' + esc(product.currency || "") + ' ' + esc(product.manual_price) + '</strong> <span class="muted">Price checked ' + esc(product.price_checked_at ? String(product.price_checked_at).slice(0, 10) : "date not recorded") + '</span></p>' : "";
    const body = layout(product.title, details.brand || "Shop", '<div class="row"><div class="cover" style="width:min(280px,100%)"><img src="' + esc(image.source_url || "") + '" alt="' + esc(product.title) + '"></div><div style="flex:1;min-width:260px"><p>' + esc(product.description || "") + '</p>' + price + '<p class="muted">Age suitability: ' + esc(product.age_suitability) + '</p>' + disclosureMarkup(disclosureText) + (buy || '<p class="muted">No verified active retailer link is available yet.</p>') + '</div></div>');
    const schema = { "@context":"https://schema.org", "@type":"Product", name:product.title, description:product.description || "", image:image.source_url ? [image.source_url] : undefined, brand:details.brand ? { "@type":"Brand", name:details.brand } : undefined, offers:undefined };
    return shell(basePage, body, product.title, schema);
  }
  const selectedCategory = categoryMatch ? cats.find(c => c.slug === decodeURIComponent(categoryMatch[1])) : null;
  if (categoryMatch && !selectedCategory) return new Response("Category not found", { status: 404 });
  const products = await publicProducts(env, selectedCategory?.id);
  const content = '<nav class="tabs" aria-label="Shop categories"><a class="tab ' + (!selectedCategory ? "active" : "") + '" href="/shop">All</a>' + cats.map(c => '<a class="tab ' + (selectedCategory?.id === c.id ? "active" : "") + '" href="/shop/category/' + encodeURIComponent(c.slug) + '">' + esc(c.name) + '</a>').join("") + '</nav><div class="grid">' + (products.length ? products.map(p => productCard(p, disclosureText)).join("") : '<div class="empty">No verified products are available yet.</div>') + '</div>';
  return shell(basePage, layout(selectedCategory?.name || "Shop", "Official retailer and publisher-store links. Product prices are entered manually and may change.", content), "Shop");
}

async function adminShop(req, env, basePage, pathname) {
  const context = await userContext(req, env);
  if (!context?.admin) return new Response("Admin access required", { status: context ? 403 : 401 });
  const ownerOnly = pathname.includes("affiliate-programmes") || pathname.includes("legal-settings");
  if (ownerOnly && !context.owner) return new Response("Owner access required", { status: 403 });
  const categories = await rows(env, "shop_categories?select=id,name,slug,active&order=sort_order.asc", context.token).catch(() => []);
  const products = await rows(env, "shop_products?select=id,slug,title,status,manual_price,currency,category_id,age_suitability,created_at&order=updated_at.desc&limit=100", context.token).catch(() => []);
  const disclosureText = await disclosure(env);
  const nav = '<nav class="tabs"><a class="tab active" href="/admin/shop">Products</a><a class="tab" href="/admin/shop/categories">Categories</a><a class="tab" href="/admin/shop/affiliate-programmes">Affiliate programmes</a><a class="tab" href="/admin/shop/analytics">Click analytics</a></nav>';
  let content = "";
  if (pathname.endsWith("/categories")) {
    content = '<h2>Categories</h2><div class="panel">' + categories.map(c => '<p>' + esc(c.name) + ' <span class="muted">/' + esc(c.slug) + '</span> · ' + (c.active ? "Active" : "Inactive") + '</p>').join("") + '<form method="post" action="/api/admin/shop/categories"><label>Category name<input class="field" name="name" required></label><button class="btn primary" type="submit">Add category</button></form></div>';
  } else if (pathname.endsWith("/affiliate-programmes")) {
    const programmes = await rows(env, "affiliate_programs?select=id,name,retailer_domain,status,approval_reference,terms_reviewed_at&order=name.asc", context.token).catch(() => []);
    content = '<h2>Affiliate programmes</h2><p class="muted">Tags are never displayed after saving. Only the owner can manage programme approvals and secret references.</p><div class="panel">' + programmes.map(p => '<p><strong>' + esc(p.name) + '</strong> · ' + esc(p.retailer_domain) + ' · ' + esc(p.status) + '</p>').join("") + '<p class="muted">Secure tag entry requires the owner-only secret vault endpoint to be configured.</p></div>';
  } else if (pathname.endsWith("/analytics")) {
    const counts = await rows(env, "shop_click_daily_aggregates?select=aggregate_date,product_id,link_id,clicks&order=aggregate_date.desc&limit=180", context.token).catch(() => []);
    const totals = new Map();
    for (const row of counts) totals.set(row.product_id, (totals.get(row.product_id) || 0) + Number(row.clicks || 0));
    content = '<h2>Aggregated clicks</h2><div class="panel">' + [...totals.entries()].map(([id, count]) => '<p>' + esc(id) + ' · ' + count + ' clicks</p>').join("") + (counts.length ? "" : '<p class="muted">No aggregate click data yet.</p>') + '</div>';
  } else {
    content = '<div class="row"><a class="btn primary" href="/admin/shop/products/new">Add product</a></div><div class="panel">' + products.map(p => '<p><a href="/admin/shop/products/' + esc(p.id) + '">' + esc(p.title) + '</a> · ' + esc(p.status) + ' · ' + esc(p.manual_price ?? "No price") + ' ' + esc(p.currency || "") + '</p>').join("") + (products.length ? "" : '<p class="muted">No products yet.</p>') + '</div>';
  }
  return shell(basePage, layout("Shop administration", "Manage products, categories, retailer programmes and aggregate clicks.", nav + content), "Admin · Shop");
}

export async function handleShopRequest(req, env, basePage, adminPage) {
  const apiResponse = await handleShopApiRequest(req, env);
  if (apiResponse) return apiResponse;
  const adminResponse = await handleShopAdminRequest(req, env, adminPage);
  if (adminResponse) return adminResponse;
  const url = new URL(req.url);
  if (url.pathname === "/shop" || url.pathname.startsWith("/shop/")) {
    try { return await shopPage(req, env, basePage, url.pathname); }
    catch (error) { return new Response("Shop temporarily unavailable. " + esc(error.message), { status: 503 }); }
  }
  return null;
}
