# Animangahub — Product Roadmap

Last updated: 17 December 2026

## Product direction

A lightweight, global discovery platform for anime, manga, manhwa and comics. Keep the existing Animangahub identity and use the approved Dark Tech reference as inspiration: deep navy/slate surfaces, restrained sky-blue accents, Space Grotesk headings and a responsive, uncluttered interface.

The platform is a discovery and personal-library product, not a streaming or scan-hosting site.

## Phase 1 — Public information and navigation

- [x] About page
- [x] Contact and support pages
- [x] FAQ
- [x] Community guidelines
- [x] Copyright information page
- [x] Terms, privacy and cookie/storage notices
- [x] Footer grouped into Explore, Information and Policies
- [x] Information pages use a shared responsive layout
- [x] Include public information URLs in sitemap
- [ ] Publish a private support contact for account, privacy and copyright requests

## Phase 2 — Discovery catalogue

- [x] Main discovery page and format navigation
- [x] D1 title format constraint expanded to support COMIC records
- [x] Search and title detail interface
- [x] Anime and manga catalogue sync implementation using Jikan
- [ ] Verify successful scheduled sync and populate catalogue (current D1 count: 0 at last inspection)
- [ ] Add dedicated comics data source and ingestion
- [ ] Improve genre, status, year and popularity filters
- [ ] Verify Manhwa coverage and classification
- [ ] Add pagination or progressive loading

## Phase 3 — Accounts and library

- [x] Supabase email/password authentication integration
- [x] D1 schema for profiles, collections and progress
- [x] Guest saved-title storage
- [x] Account-backed progress/list API
- [ ] Finish profile creation and editable public profile
- [ ] Separate favourites from watch/read status and custom lists
- [ ] Add password recovery and account deletion workflow
- [ ] Verify auth settings, email confirmation and redirect URLs

## Phase 4 — Community

- [x] Reviews and comments API/UI foundation
- [x] Reports table in D1 schema
- [ ] Complete report submission and moderation workflow
- [ ] Add rate limits, spam controls and abuse protection
- [ ] Add spoiler controls and clear moderation rules
- [ ] Add admin moderation tools before opening community broadly

## Phase 5 — SEO and launch readiness

- [x] Page titles and homepage description
- [x] Dynamic homepage canonical URL and WebSite structured data
- [x] Open Graph and Twitter summary metadata
- [x] robots.txt
- [x] Sitemap includes public information pages
- [x] Canonical URL on information pages (uses current request host)
- [ ] Add verified canonical and social preview image after final domain is connected
- [ ] Choose and connect the agreed new 6–9 letter .com domain
- [ ] Verify every sitemap URL and search-engine access on the final domain
- [ ] Add structured data and per-title metadata
- [ ] Complete private contact channel and legal review
- [ ] Run mobile, accessibility, security and end-to-end checks

## Current blockers

1. Catalogue sync must be observed succeeding; the live D1 database had zero title records during the last check.
2. Comics need a real catalogue provider; the current format selector is only a UI entry.
3. A private support/contact channel is needed for privacy and copyright requests.
4. The final custom .com domain has not been selected or connected.
5. Moderation and account lifecycle features need completion before broad public launch.

## Verification rule

A checkbox is marked complete only when implementation exists in the repository and the relevant deployed behaviour has been verified. UI placeholders and unconnected integrations remain unchecked.
