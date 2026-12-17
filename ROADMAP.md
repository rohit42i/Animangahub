# Animangahub — Product Roadmap

Last updated: 17 December 2026

## Product direction

A lightweight, global discovery and personal-library platform for anime, manga, manhwa and comics. Preserve the Animangahub identity and current responsive design. Categories and expanded discovery taxonomy are intentionally deferred until the platform foundations are stable.

The platform is a discovery product, not a streaming or scan-hosting site.

## Phase 1 — Public information and navigation

- [x] About, FAQ, Contact, Support, Guidelines, Copyright, Terms, Privacy and Cookies pages
- [x] Grouped footer and public information navigation
- [x] Information pages and sitemap routes
- [x] Private contact form and D1-backed support inbox implementation
- [ ] Deploy and verify private support submission and admin-only visibility
- [ ] Legal review before broad public launch

## Phase 2 — Discovery catalogue

- [x] Main discovery page and format navigation
- [x] D1 title format constraint supports COMIC records
- [x] Tenrai anime/manga ingestion code with paging, retry handling, strict SFW filtering and distinct provider IDs
- [ ] Deploy Tenrai integration and verify successful scheduled runs
- [ ] Select a comics metadata provider with compatible commercial-use and storage terms
- [ ] Populate and inspect real catalogue records
- [ ] Confirm Manhwa/Manhua classification quality
- [ ] Improve catalogue pagination and discovery filters
- [ ] Categories and expanded taxonomy (intentionally deferred)

## Phase 3 — Accounts and personal library

- [x] Supabase email/password authentication
- [x] Password recovery and reset flow implementation
- [x] D1 profile editor and custom-list API/UI implementation
- [x] Separate favourites from reading/watching progress
- [x] Protected Supabase Edge Function for Auth-user deletion
- [x] D1 personal-data cleanup and contribution anonymisation on deletion
- [ ] Test account deletion end to end with a non-admin test account
- [ ] Configure Supabase allowed redirect URLs for password recovery

## Phase 4 — Community and moderation

- [x] Reviews and comments API/UI foundation
- [x] Report submission for titles and comments
- [x] Moderation queue and admin dashboard implementation
- [x] Admin audit log and per-user action rate-limit schema
- [x] Private ADMIN_EMAILS Worker secret configured for the project owner account
- [ ] Deploy and verify admin-only access and moderation actions
- [ ] Verify content hiding/removal and abuse controls
- [ ] Add review reporting UI and spoiler controls
- [ ] Confirm rate limits under real traffic before opening community broadly

## Phase 5 — SEO and launch readiness

- [x] Homepage title, description, Open Graph and Twitter metadata
- [x] Dynamic canonical URL and WebSite structured data
- [x] robots.txt and sitemap.xml
- [ ] Add final-domain canonical URLs and social preview image
- [ ] Choose and connect the new 6–9 letter .com domain
- [ ] Verify every sitemap URL and search-engine access on final domain
- [ ] Add per-title metadata and structured data
- [ ] Complete legal review
- [ ] Run mobile, accessibility, security and end-to-end checks

## Current blockers

1. The last live D1 check showed zero titles and four failed legacy AniList sync runs (HTTP 403). Tenrai is deployed but still needs a successful sync. If Cloudflare's egress is blocked, obtain a Tenrai Server Key and add it as the private TENRAI_SERVER_KEY Worker secret. Jikan's public API has been discontinued; Google Books was rejected because its terms restrict permanent metadata copies.
2. Account deletion is implemented through a protected Supabase Edge Function but still needs an end-to-end test with a non-admin account.
3. The new admin dashboard and private support inbox need deployment and end-to-end verification.
4. The final custom .com domain has not been selected or connected.
5. Legal review and final accessibility/security checks remain outstanding.

## Verification rule

A feature is marked complete only when its implementation is deployed and the relevant behaviour is verified. Branch-only code, untested integrations and UI placeholders remain incomplete.
