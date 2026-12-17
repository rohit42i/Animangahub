# Animangahub

A global anime, manga and manhwa discovery catalogue with optional Supabase Auth and Cloudflare D1-powered community features.

## Stack
- Cloudflare Worker: frontend, JSON API, scheduled metadata refresh
- Cloudflare D1: catalogue, reviews, comments, collections and progress
- Supabase Auth: email/password identity only
- Jikan API: public anime and manga metadata and artwork

## Deploy
1. Create a Cloudflare D1 database and bind it as `DB`.
2. Set Worker vars `SUPABASE_URL` and `SUPABASE_ANON_KEY` (publishable/anon key only).
3. Apply `schema.sql` to D1.
4. Deploy `src/index.js` as a Worker and configure the six-hour cron in `wrangler.toml`.
5. Add the deployed origin to Supabase Auth URL configuration and allowed redirect URLs.

## Local development
```sh
npm install
npx wrangler dev
```

## Public information pages
- `/about`, `/contact`, `/support`, `/faq`
- `/guidelines`, `/copyright`, `/terms`, `/privacy`, `/cookies`
- `/robots.txt` and `/sitemap.xml`

The contact page currently routes public bug reports and suggestions to GitHub Issues. A private channel for account-data and copyright requests is still required before broad public launch.

## API
- `GET /api/health`
- `GET /api/titles?format=ANIME&q=...`
- `GET /api/titles/:id`
- `GET/POST /api/titles/:id/reviews`
- `GET/POST /api/titles/:id/comments`
- `GET/POST /api/me/library`

POST endpoints require `Authorization: Bearer <Supabase access token>`. The Worker validates tokens with Supabase Auth's `/auth/v1/user` endpoint; it never trusts a user ID supplied by the browser.

## Notes
Only metadata and official outbound links are indexed. The platform does not host or link to unauthorized scans or streams. Metadata availability depends on upstream catalogue coverage and provider policies. Comics currently has a navigation and catalogue filter entry, but a dedicated comics data provider is not connected yet.
