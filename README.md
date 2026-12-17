# Animangahub

A global discovery and personal-library platform for anime, manga, manhwa and comics.

## Stack
- Cloudflare Worker: frontend, JSON API, admin dashboard and scheduled metadata refresh
- Cloudflare D1: catalogue, profiles, favourites, custom collections, progress, reviews, comments, reports and moderation audit
- Supabase Auth: email/password identity and password recovery
- Tenrai API: anime and manga metadata
- Streaming Availability API by Movie of the Night: country-specific streaming offers

## Deploy
1. Create a Cloudflare D1 database and bind it as `DB`.
2. Set Worker vars `SUPABASE_URL` and `SUPABASE_ANON_KEY` (publishable/anon key only). Optionally set the `TENRAI_SERVER_KEY` Worker secret if the public API route is unreliable from Cloudflare Workers.
3. Set Worker secret `ADMIN_EMAILS` to a comma-separated allowlist of administrator account emails. For Netflix, JioHotstar, Crunchyroll and other provider availability, create a free key at https://developers.movieofthenight.com/ and store it as the Worker secret `STREAMING_AVAILABILITY_API_KEY`.
4. Apply `schema.sql` to D1.
5. Deploy `src/index.js` as a Worker and configure the six-hour cron in `wrangler.toml`.
6. Deploy `supabase/functions/delete-account/index.ts` as the `delete-account` Edge Function with JWT verification enabled. Supabase Edge Functions use their built-in secret-key environment; never copy the secret key into the Worker or repository.
7. Add the deployed origin and `/reset-password` to Supabase Auth's allowed redirect URLs.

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
- `GET /api/discovery-facets` — genres, themes, demographics, studios, origins, seasons, status, age ratings and streaming services
- `GET /api/titles?format=ANIME&genre=Action&theme=Isekai&platform=crunchyroll&country=IN&sort=popular&q=...`
- `GET /api/titles/:id` — includes genres, themes and verified India streaming offers
- `GET/POST /api/titles/:id/reviews`
- `GET/POST /api/titles/:id/comments`
- `POST /api/auth/recover`, `POST /api/auth/update-password`
- `GET/PUT /api/me/profile`
- `GET/POST/DELETE /api/me/favorites`
- `GET/POST /api/me/collections` and collection item routes
- `GET/POST /api/me/library`
- `POST /api/me/delete-account`
- `POST /api/reports`
- Admin-only: `/api/admin/*` (stats, anime/manga sync, streaming availability sync, sync history, reports and private support inbox) and `/admin`

POST/PATCH endpoints requiring an account use `Authorization: Bearer <Supabase access token>`. The Worker validates tokens with Supabase Auth's `/auth/v1/user` endpoint; it never trusts a user ID supplied by the browser. Admin routes additionally check the verified account email against the private `ADMIN_EMAILS` Worker secret.

## Catalogue providers
Tenrai supplies anime and manga metadata through a Jikan-compatible API. It is an unofficial beta service with no uptime commitment, and the underlying data belongs to its respective owners. Public access is rate-limited; the Worker supports an optional private `TENRAI_SERVER_KEY` secret for higher/reliable server-side access. The scheduled job runs every six hours. Discovery categories are seeded independently of catalogue records, then populated with counts and title relationships as metadata syncs. Genre, theme, demographic, studio, origin, season, status, age-rating, popularity and year filters are supported. Comics metadata is intentionally not connected until a provider with suitable commercial-use and storage terms is verified.

Streaming availability uses the Movie of the Night Streaming Availability API and is country-specific. The discovery page defaults to India and offers country selection. The admin dashboard can process the anime catalogue in batches of 30 per country, with exact title matching before offers are stored. The supported-services directory is fetched for each selected country. The API key must remain a private Worker secret. The provider requires visible attribution, included on the About page and footer. Availability is not live playback and must be confirmed with the streaming service. A first successful sync still requires configuring the API key.

## Notes
Animangahub is a discovery platform, not a streaming or scan-hosting service. It stores metadata and links to external information or official destinations. Account deletion uses the protected Supabase Edge Function `delete-account`; it removes personal D1 records and anonymises/hides user comments and reviews. Administrator accounts must transfer admin access before self-deletion. The private support form is implemented; legal review and end-to-end verification remain launch requirements.


## External artwork and image rights
- Image bytes are not uploaded to Cloudflare or R2. D1 stores external HTTPS image URLs plus source, licence, attribution and review records.
- The public catalogue returns only images in `title_images` marked `approved` and `is_primary`. Unreviewed, rejected or revoked artwork is never returned by public title APIs.
- Existing Tenrai / upstream MyAnimeList cover URLs were migrated as `pending` candidates. They are not automatically published because Tenrai's API permission does not grant rights to third-party artwork.
- New image candidates and review actions are managed from `/admin` → **External artwork & rights review**. Approval requires a source page, licence URL, attribution text and an explicit confirmation that the exact image is licensed for commercial display on an ad-supported site. Use the evidence URL field for written permission or a rights-holder licence page.
- Only use HTTPS image URLs. The browser loads artwork directly from its source host; no image proxy, download or R2 storage is used. External hosts may block hotlinking or remove/change their URLs.
- An image URL, API response or public webpage is not proof of permission. Verify the underlying copyright owner's licence and commercial-use conditions before approving an image. Attribution does not replace permission.
