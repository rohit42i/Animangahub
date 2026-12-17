# Animangahub — Product Roadmap

Last updated: 17 December 2026

## Product direction

A lightweight, global discovery and personal-library platform for anime, manga, manhwa and comics. Preserve the Animangahub identity and current responsive design. The discovery taxonomy is a first-class part of the catalogue: formats, genres, themes, demographics, studios, origins, seasons, release years, statuses, age ratings, sorting and country-specific streaming providers.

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
- [x] Discovery filter UI and API for genres, themes, demographics, studios, origin, season, status, age rating, year and sort
- [x] Seeded category vocabulary so filters exist before catalogue ingestion
- [x] Streaming provider filter and title-level availability UI
- [x] Movie of the Night API integration with exact title matching, country selector and resumable 30-title batches
- [ ] Configure streaming API key and complete the first India availability sync
- [ ] Improve catalogue pagination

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

1. The last live D1 check showed zero titles and four failed legacy AniList sync runs (HTTP 403). Tenrai still needs a successful sync. If Cloudflare egress is blocked, add a Tenrai Server Key as the private TENRAI_SERVER_KEY Worker secret.
2. Streaming availability code is deployed in the source but needs a free Movie of the Night API key stored as STREAMING_AVAILABILITY_API_KEY, then repeated 30-title batches per selected country until the relevant catalogue cycle is complete. Exact title matching deliberately avoids false provider badges.
3. Account deletion is implemented through a protected Supabase Edge Function but still needs an end-to-end test with a non-admin account.
4. The admin dashboard and private support inbox need deployment and end-to-end verification.
5. The final custom .com domain has not been selected or connected.
6. Comics metadata still needs a suitable provider.
7. Legal review and final accessibility/security checks remain outstanding.

## Verification rule

A feature is marked complete only when its implementation is deployed and the relevant behaviour is verified. Branch-only code, untested integrations and UI placeholders remain incomplete.
