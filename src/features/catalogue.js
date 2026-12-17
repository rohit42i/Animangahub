const JSON_HEADERS = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
const IMAGE_OK = new Set(["approved", "licensed", "permission_granted", "public_domain"]);
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[c]);
const get = async (env, path) => {
  const response = await fetch(env.SUPABASE_URL + "/rest/v1/" + path, { headers: { apikey: env.SUPABASE_ANON_KEY, Authorization: "Bearer " + env.SUPABASE_ANON_KEY } });
  if (!response.ok) throw new Error("Catalogue data is unavailable.");
  return response.json();
};
const imageFor = async (env, id) => {
  if (!id) return null;
  const items = await get(env, "images?select=id,source_url,storage_path,permission_status,permission_reference,license_name,attribution&id=eq." + encodeURIComponent(id) + "&limit=1").catch(() => []);
  const item = items[0];
  return item && IMAGE_OK.has(String(item.permission_status || "").toLowerCase()) && item.permission_reference && item.license_name && item.source_url?.startsWith("https://") ? item : null;
};
const imageMarkup = (image, alt, cls = "cover") => image?.source_url
  ? '<div class="' + cls + '"><img loading="lazy" src="' + esc(image.source_url) + '" alt="' + esc(alt) + '"></div>'
  : '<div class="' + cls + ' empty" role="img" aria-label="Image unavailable">Image unavailable</div>';

function shell(basePage, body, title, schema) {
  const head = basePage.slice(0, basePage.indexOf("</head>") + 7);
  const header = (basePage.match(/<header class="wrap top">[\s\S]*?<\/header>/) || [""])[0]
    .replace(/(<a class="pill-link" href="#discover" data-format="COMIC" data-nav="comic">Comics<\/a>)/, '$1<a class="pill-link" href="/shop">Shop</a>')
    .replace(/(<a href="#discover" data-format="COMIC" data-nav="comic" data-menu-close>Comics<\/a>)/, '$1<a href="/shop" data-menu-close>Shop</a>');
  const footer = (basePage.match(/<footer class="wrap foot">[\s\S]*?<\/footer>/) || [""])[0];
  const jsonLd = schema ? '<script type="application/ld+json">' + JSON.stringify(schema).replace(/</g, "\\u003c") + '</script>' : "";
  return new Response(head.replace("</head>", '<title>' + esc(title) + ' · Animangahub</title>' + jsonLd + "</head>") + "<body>" + header + body + footer + "</body></html>", {
    headers: { "Content-Type": "text/html;charset=utf-8", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "X-Frame-Options": "DENY" }
  });
}
const main = (title, intro, content) => '<main class="wrap"><section class="section"><h1>' + esc(title) + '</h1><p class="muted">' + esc(intro) + '</p>' + content + '</section></main>';

async function titlePage(env, basePage, slug) {
  const work = (await get(env, "works?select=*&slug=eq." + encodeURIComponent(slug) + "&publication_state=eq.published&is_adult=eq.false&blurb_reviewed=eq.true&limit=1"))[0];
  if (!work) return new Response("Title not found", { status: 404 });
  const [cover, banners, alt, genres, peopleLinks, charLinks, studiosLinks, relations, availability, trailers, ratings, spoiler, editions, chapters, volumes, episodes] = await Promise.all([
    imageFor(env, (await get(env, "images?select=id&work_id=eq." + work.id + "&is_primary=eq.true&limit=1").catch(() => []))[0]?.id),
    get(env, "images?select=id,source_url,storage_path,permission_status,permission_reference,license_name,attribution&work_id=eq." + work.id + "&is_primary=eq.false&limit=10").catch(() => []),
    get(env, "alt_titles?select=title,language,title_type&work_id=eq." + work.id),
    get(env, "work_genres?select=genres(name,slug)&work_id=eq." + work.id).catch(() => []),
    get(env, "work_people?select=role,character_name,people(id,slug,name)&work_id=eq." + work.id).catch(() => []),
    get(env, "work_characters?select=role,characters(id,slug,name)&work_id=eq." + work.id).catch(() => []),
    get(env, "work_studios_publishers?select=role,studios_publishers(id,slug,name,entity_type)&work_id=eq." + work.id).catch(() => []),
    get(env, "work_relations?select=relation_type,to_work_id&from_work_id=eq." + work.id).catch(() => []),
    get(env, "availability?select=provider_name,provider_domain,destination_url,country_code,availability_type,last_checked_at&work_id=eq." + work.id + "&verified=eq.true").catch(() => []),
    get(env, "trailers?select=provider,video_id,title,thumbnail_url&work_id=eq." + work.id + "&official_channel=eq.true").catch(() => []),
    get(env, "work_ratings?select=rating,rating_scale,source_label,source_url,checked_at&work_id=eq." + work.id + "&status=eq.published").catch(() => []),
    get(env, "work_spoiler_content?select=content,spoiler_label&work_id=eq." + work.id + "&status=eq.published").catch(() => []),
    get(env, "editions?select=edition_title,edition_type,language,isbn13,publication_date&work_id=eq." + work.id).catch(() => []),
    get(env, "chapters?select=id&work_id=eq." + work.id).catch(() => []),
    get(env, "volumes?select=id&work_id=eq." + work.id).catch(() => []),
    get(env, "episodes?select=id&work_id=eq." + work.id).catch(() => [])
  ]);
  const validBanners = banners.filter(x => IMAGE_OK.has(String(x.permission_status || "").toLowerCase()) && x.permission_reference && x.license_name && x.source_url?.startsWith("https://"));
  const relatedIds = relations.map(x => x.to_work_id).filter(Boolean);
  const related = relatedIds.length ? await get(env, "works?select=slug,canonical_title,work_type,publication_year&publication_state=eq.published&is_adult=eq.false&id=in.(" + relatedIds.join(",") + ")").catch(() => []) : [];
  const available = availability.filter(x => {
    if (!x.destination_url || !/^https:\/\//i.test(x.destination_url) || !x.provider_domain) return false;
    try { const host = new URL(x.destination_url).hostname.toLowerCase().replace(/^www\./,""); const domain = String(x.provider_domain).toLowerCase().replace(/^www\./,""); return host === domain || host.endsWith("." + domain); } catch { return false; }
  });
  const genresHtml = genres.map(x => x.genres?.name).filter(Boolean).map(x => '<span class="provider-badge">' + esc(x) + '</span>').join("");
  const peopleHtml = peopleLinks.map(x => x.people ? '<p><a href="/person/' + encodeURIComponent(x.people.slug) + '">' + esc(x.people.name) + '</a> · ' + esc(x.role) + '</p>' : "").join("");
  const charsHtml = charLinks.map(x => x.characters ? '<p><a href="/character/' + encodeURIComponent(x.characters.slug) + '">' + esc(x.characters.name) + '</a> · ' + esc(x.role || "") + '</p>' : "").join("");
  const studiosHtml = studiosLinks.map(x => x.studios_publishers ? '<p>' + esc(x.studios_publishers.name) + ' · ' + esc(x.role) + '</p>' : "").join("");
  const offersHtml = available.length ? available.map(x => '<p><a href="' + esc(x.destination_url) + '" target="_blank" rel="noopener nofollow">' + esc(x.provider_name) + '</a> · ' + esc(x.country_code) + ' · checked ' + esc(x.last_checked_at ? String(x.last_checked_at).slice(0,10) : "date unavailable") + '</p>').join("") : '<p class="muted">No verified official source yet.</p>';
  const ratingHtml = ratings.map(x => '<p>★ ' + esc(x.rating) + ' / ' + esc(x.rating_scale) + ' <span class="muted">Source: ' + esc(x.source_label) + ' · checked ' + esc(String(x.checked_at).slice(0,10)) + '</span></p>').join("");
  const spoilerHtml = spoiler.length ? '<details><summary>Show spoilers</summary>' + spoiler.map(x => '<h3>' + esc(x.spoiler_label) + '</h3><p>' + esc(x.content) + '</p>').join("") + '</details>' : "";
  const trailerHtml = trailers.length ? '<h2>Official trailers</h2><div class="row">' + trailers.map((x,i) => '<button class="btn" type="button" data-trailer="' + i + '" data-provider="' + esc(x.provider) + '" data-video="' + esc(x.video_id) + '">' + esc(x.title || "Load trailer") + '</button>').join("") + '</div><div id="trailer-player"></div><script>document.querySelectorAll("[data-trailer]").forEach(b=>b.addEventListener("click",()=>{const p=document.getElementById("trailer-player");const id=b.dataset.video;if(!id||b.dataset.provider.toLowerCase()!=="youtube"){p.textContent="Trailer provider unavailable.";return}const f=document.createElement("iframe");f.src="https://www.youtube-nocookie.com/embed/"+encodeURIComponent(id);f.title="Official trailer";f.loading="lazy";f.allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";p.replaceChildren(f)}));</script>' : "";
  const content = '<div class="row">' + imageMarkup(cover, work.canonical_title) + '<div style="flex:1;min-width:260px"><h2>' + esc(work.canonical_title) + '</h2><p class="muted">' + esc(work.native_title || "") + '</p><p>' + esc(work.original_blurb || work.description || "") + '</p><p class="muted">' + esc(work.publication_year || work.season_year || "") + ' · ' + esc(work.status || "") + ' · ' + esc(work.age_rating || "") + '</p><div class="provider-badges">' + genresHtml + '</div>' + ratingHtml + '</div></div>' +
    (validBanners.length ? '<div class="row">' + validBanners.map(x => '<img loading="lazy" src="' + esc(x.source_url) + '" alt="" style="max-width:100%;max-height:260px;object-fit:cover;border-radius:7px">').join("") + '</div>' : "") +
    '<h2>Overview</h2><p>' + esc(work.original_blurb || "No reviewed spoiler-free overview is available yet.") + '</p><h2>Detailed spoiler-free overview</h2><p>' + esc(work.description || work.original_blurb || "No detailed spoiler-free overview is available yet.") + '</p>' +
    '<h2>Alternative titles</h2>' + (alt.length ? alt.map(x => '<p>' + esc(x.title) + ' <span class="muted">' + esc(x.language || "") + ' · ' + esc(x.title_type || "") + '</span></p>').join("") : '<p class="muted">No alternative titles recorded.</p>') +
    '<h2>People and staff</h2>' + (peopleHtml || '<p class="muted">No staff credits recorded.</p>') +
    '<h2>Characters</h2>' + (charsHtml || '<p class="muted">No character records available.</p>') +
    '<h2>Studios and publishers</h2>' + (studiosHtml || '<p class="muted">No studio or publisher credits recorded.</p>') +
    '<h2>Counts and editions</h2><p>Episodes: ' + episodes.length + ' · Chapters: ' + chapters.length + ' · Volumes: ' + volumes.length + '</p>' + editions.map(x => '<p>' + esc(x.edition_title || x.edition_type) + ' · ' + esc(x.language || "") + ' · ' + esc(x.isbn13 || "") + '</p>').join("") +
    '<h2>Official availability</h2>' + offersHtml + trailerHtml + '<h2>Related titles</h2>' + (related.length ? related.map(x => '<p><a href="/title/' + encodeURIComponent(x.slug) + '">' + esc(x.canonical_title) + '</a> · ' + esc(x.work_type) + '</p>').join("") : '<p class="muted">No related titles recorded.</p>') + spoilerHtml;
  const schema = { "@context":"https://schema.org", "@type":"CreativeWork", name:work.canonical_title, description:work.original_blurb || work.description || "", datePublished:work.publication_year ? String(work.publication_year) : undefined, genre:genres.map(x => x.genres?.name).filter(Boolean) };
  return shell(basePage, main(work.canonical_title, "Verified catalogue information. Descriptions are spoiler-free by default.", content), work.canonical_title, schema);
}

async function entityPage(env, basePage, kind, slug) {
  const table = kind === "person" ? "people" : "characters";
  const fields = kind === "person" ? "id,slug,name,native_name,biography,image_id" : "id,slug,name,native_name,description,image_id";
  const item = (await get(env, table + "?select=" + fields + "&slug=eq." + encodeURIComponent(slug) + "&limit=1"))[0];
  if (!item) return new Response("Page not found", { status: 404 });
  const image = await imageFor(env, item.image_id);
  const relationTable = kind === "person" ? "work_people" : "work_characters";
  const relationField = kind === "person" ? "person_id" : "character_id";
  const relations = await get(env, relationTable + "?select=work_id,role&" + relationField + "=eq." + item.id);
  const ids = relations.map(x => x.work_id);
  const works = ids.length ? await get(env, "works?select=slug,canonical_title,work_type,publication_year&publication_state=eq.published&is_adult=eq.false&id=in.(" + ids.join(",") + ")").catch(() => []) : [];
  if (!works.length) return new Response("Page not found", { status: 404 });
  const body = '<div class="row">' + imageMarkup(image, item.name) + '<div style="flex:1;min-width:250px"><h2>' + esc(item.name) + '</h2><p class="muted">' + esc(item.native_name || "") + '</p><p>' + esc(item.biography || item.description || "No reviewed biography is available yet.") + '</p></div></div><h2>Related titles</h2>' + works.map(w => '<p><a href="/title/' + encodeURIComponent(w.slug) + '">' + esc(w.canonical_title) + '</a></p>').join("");
  return shell(basePage, main(item.name, kind === "person" ? "Creator and staff profile" : "Character profile", body), item.name);
}

async function listingPage(env, basePage, type) {
  const map = { anime:"eq.anime", manga:"eq.manga", manhwa:"eq.manhwa", comics:"eq.comic", novels:"in.(novel,light_novel,web_novel)" };
  const workType = map[type];
  const items = await get(env, "works?select=id,slug,canonical_title,work_type,publication_year,age_rating&publication_state=eq.published&is_adult=eq.false&work_type=" + workType + "&order=publication_year.desc&limit=100").catch(() => []);
  const cards = [];
  for (const item of items) {
    const primary = (await get(env, "images?select=id&work_id=eq." + item.id + "&is_primary=eq.true&limit=1").catch(() => []))[0];
    const image = await imageFor(env, primary?.id);
    cards.push('<article class="tile"><a href="/title/' + encodeURIComponent(item.slug) + '" style="color:inherit;text-decoration:none">' + imageMarkup(image, item.canonical_title) + '<h3>' + esc(item.canonical_title) + '</h3></a><p class="muted">' + esc(item.publication_year || "") + ' · ' + esc(item.age_rating || "") + '</p></article>');
  }
  const body = '<div class="grid">' + (cards.length ? cards.join("") : '<div class="empty">No reviewed titles are available yet.</div>') + '</div>';
  return shell(basePage, main(type[0].toUpperCase() + type.slice(1), "Browse published titles with reviewed descriptions and permitted artwork.", body), type[0].toUpperCase() + type.slice(1));
}

export async function handleCatalogueRequest(req, env, basePage) {
  const path = new URL(req.url).pathname;
  let match = path.match(/^\/title\/([^/]+)$/);
  if (match) return titlePage(env, basePage, decodeURIComponent(match[1])).catch(() => new Response("Title information is temporarily unavailable.", { status: 503 }));
  match = path.match(/^\/(character|person)\/([^/]+)$/);
  if (match) return entityPage(env, basePage, match[1], decodeURIComponent(match[2])).catch(() => new Response("Profile information is temporarily unavailable.", { status: 503 }));
  match = path.match(/^\/(anime|manga|manhwa|comics|novels)$/);
  if (match) return listingPage(env, basePage, match[1]).catch(() => new Response("Catalogue is temporarily unavailable.", { status: 503 }));
  return null;
}
