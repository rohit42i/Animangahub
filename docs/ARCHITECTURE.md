# Animangahub architecture

## Confirmed decisions
- Affiliate commissions only; no advertising in this release.
- Sole owner: rohitbaswaraj@gmail.com. New accounts default to viewer.
- Temporary contact: atmarekhasupport@gmail.com.
- AniList OFF pending written authorization for this competing discovery use case.
- Open Library limited to low-volume user-initiated lookup; no bulk ingestion or high-traffic commercial backend.
- No affiliate programs approved yet; shop products and links remain unpublished.
- Keep current Worker domain for development; connect custom domain once before launch.
- Shop taxonomy: Manga, Light Novels, Comics, Merchandise.

## Architecture
Browser -> Cloudflare Pages (React/Vite/TypeScript/Tailwind) -> Supabase Auth + Postgres/RLS -> Cloudflare Workers (Cron/Queues, redirects, link checks, sitemap) -> R2 (permission-cleared images only).

Legacy Worker/D1 is rollback-only, not the new source of truth. Existing Tenrai/Jikan-compatible and Movie of the Night ingestion must not enter production.

## Routes
Public: /, /browse, /search, /anime, /manga, /manhwa, /comics, /novels, /title/:slug, /character/:slug, /person/:slug, /shop, /shop/category/:slug, /shop/:slug, /about, /sources, /contact, /privacy, /terms, /cookies, /affiliate-disclosure, /accessibility, /copyright.
Admin: /admin, /admin/titles, /admin/people, /admin/characters, /admin/images, /admin/review, /admin/duplicates, /admin/takedowns, /admin/sources, /admin/sync, /admin/link-health, /admin/shop, /admin/affiliate-programs, /admin/settings, /admin/users, /admin/audit.
Edge: /go/:linkId, /sitemap.xml, /robots.txt.

## Delivery phases
1. Foundation: app, database schema, RLS, owner roles, source register, CI.
2. Connectors: Open Library user lookup, AniList disabled adapter, other source stubs, normalizer, matching, provenance, review queue.
3. Public catalogue: browse/search/title/person/character, verified official availability, SEO and sitemap.
4. Shop: approved programs, retailer-domain validation, disclosures, redirects, minimal click analytics.
5. Admin: catalogue editor, review, duplicates, takedowns, images, source controls, shop, audit, roles and settings.
6. Operations: Cron/Queues, retries, rate limits, alerts, retention, backups, CDN purge and link health.
7. Launch: RLS/unit/Playwright/axe/Lighthouse, legal review, custom domain and sign-off.

## Compliance gates
- Every source needs current terms, license URL, verification date, commercial permission, attribution and limits before activation.
- No pirate, scanlation, torrent, unauthorized download or unlicensed streaming destinations.
- No hosting copyrighted chapters, scans, novels or video.
- Images require permission evidence and attribution; unknown permission means hidden.
- Shop links require approved program, retailer domain, reviewed terms, visible disclosure and validated destination.
- Adult works excluded from public pages, search and sitemap by default.
- Legal pages remain drafts until qualified review.
- Click events retain link ID, rounded hour, referrer path and coarse country only; no IP or fingerprint; 90-day default.
- Secrets remain in Cloudflare/Supabase secret storage and never in the browser or Git.
