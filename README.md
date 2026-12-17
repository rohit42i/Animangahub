# Animangahub

A global discovery and personal-library platform for anime, manga, manhwa and comics.

## Stack
- Cloudflare Worker: frontend, JSON API, admin dashboard and scheduled metadata refresh
- Cloudflare D1: catalogue, profiles, favourites, custom collections, progress, reviews, comments, reports and moderation audit
- Supabase Auth: email/password identity and password recovery
- Jikan API: anime and manga metadata
- Google Books API: comics and graphic-novel metadata

## Deploy
1. Create a Cloudflare D1 database and bind it as `DB`.
2. Set Worker vars `SUPABASE_URL` and `SUPABASE_ANON_KEY` (publishable/anon key only).
3. Set Worker secret `ADMIN_EMAILS` to a comma-separated allowlist of administrator account emails.
4. Apply `schema.sql` to D1.
5. Deploy `src/index.js` as a Worker and configure the six-hour cron in `wrangler.toml`.
6. Add the deployed origin and `/reset-password` to Supabase Auth's allowed redirect URLs.

## Local development
```sh
npm install
npx wrangler dev
npm run check
```

## Public information pages
- `/about`, `/contact`, `/support`, `/faq`
- `/guidelines`, `/copyright`, `/terms`, `/privacy`, `/cookies`
- `/robots.txt` and `/sitemap.xml`

The contact page includes a private request form for account, privacy, copyright and general support messages. Requests are stored in D1 and reviewed in the admin inbox. Public bug reports and feature suggestions can still use GitHub Issues.

## API
- `GET /api/health`
- `GET /api/titles?format=ANIME&q=...`
- `GET /api/titles/:id`
- `GET/POST /api/titles/:id/reviews`
- `GET/POST /api/titles/:id/comments`
- `POST /api/auth/recover`, `POST /api/auth/update-password`
- `GET/PUT /api/me/profile`
- `GET/POST/DELETE /api/me/favorites`
- `GET/POST /api/me/collections` and collection item routes
- `GET/POST /api/me/library`
- `POST /api/me/delete-request`
- `POST /api/reports`
- Admin-only: `/api/admin/*` and `/admin`

POST/PATCH endpoints requiring an account use `Authorization: Bearer <Supabase access token>`. The Worker validates tokens with Supabase Auth's `/auth/v1/user` endpoint; it never trusts a user ID supplied by the browser. Admin routes additionally check the verified account email against the private `ADMIN_EMAILS` Worker secret.

## Catalogue providers
Jikan supplies anime and manga records. Google Books supplies comics and graphic-novel metadata; it does not provide comic scans or reading files. Both integrations depend on upstream availability, quotas and coverage. The scheduled job runs every six hours. The first successful run after the current provider changes must be verified before claiming the catalogue is populated.

## Notes
Animangahub is a discovery platform, not a streaming or scan-hosting service. It stores metadata and links to external information or official destinations. Account deletion is currently a recorded request, not an automatic Supabase Auth deletion; completing that securely requires a server-side Supabase admin credential. The private support form is implemented; legal review and end-to-end verification remain launch requirements.
