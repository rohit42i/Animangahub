# AnimangaHub Shop and Catalogue Additions

These features are added as isolated modules and reuse the existing AnimangaHub Worker HTML/CSS, admin dashboard, Supabase project, role checks and design tokens.

## Database

Apply the new Supabase migrations in timestamp order from `supabase/migrations/`. The feature migration creates only new tables and functions. It enables RLS on every new table and adds audit triggers to new editorial tables.

The public-safe views `verified_retailer_domains` and `verified_affiliate_programs` expose only approved retailer domains and active programme metadata. They never expose affiliate tags or Vault references.

## Worker configuration

The existing AnimangaHub Worker continues to use its current `SUPABASE_URL`, `SUPABASE_ANON_KEY` and `ADMIN_EMAILS` bindings.

The affiliate redirect Worker is separate:

- `SUPABASE_URL`: non-secret project URL, configured in `workers/affiliate-redirect/wrangler.toml`.
- `SUPABASE_ANON_KEY` and `REDIRECT_SHARED_SECRET`: Cloudflare Worker secret only. Set with `wrangler secret put SUPABASE_ANON_KEY --config workers/affiliate-redirect/wrangler.toml` and `wrangler secret put REDIRECT_SHARED_SECRET --config workers/affiliate-redirect/wrangler.toml`.
- `AFFILIATE_REDIRECT_BASE`: optional non-secret variable on the main Worker. Defaults to the redirect Worker `workers.dev` host until a custom domain is connected.

Never add affiliate tracking tags, Supabase service-role keys or API secrets to Git, client JavaScript, HTML or browser-readable settings.

## Supabase Edge Functions

- `submit-takedown`: public submission endpoint; input is validated server-side.
- `save-affiliate-secret`: authenticated owner-only endpoint; stores affiliate tags in Supabase Vault and never returns the saved value.

Set `verify_jwt = false` for `submit-takedown` and `verify_jwt = true` for `save-affiliate-secret` in `supabase/config.toml`.

## Affiliate programme setup

1. Owner records an official retailer verification with an evidence URL and activates it.
2. Owner creates an affiliate programme and records the programme approval reference and terms review date.
3. Owner approves the programme.
4. Owner saves the tracking parameter and affiliate tag. The tag is stored in Vault and cleared from the form.
5. Product editors can use only approved programmes and owner-verified retailer domains.
6. Every active product link must have a matching programme/domain, product identifier and active tag configuration.
7. Product publication also requires an approved product-specific cover image, confirmed general/teen suitability, a configured disclosure and at least one valid active buy link.

The redirect Worker authenticates to its RPC with a Vault-backed shared secret, validates the link server-side, applies the affiliate tag, increments a daily aggregate counter without storing visitor data and responds with a no-referrer 302 redirect.

## Image permissions

Create an image record with the product ID, HTTPS source URL, licence name, permission reference and an explicit permission confirmation. Only `permission_status = approved` images are publicly displayed. A product cover must be linked to that product.

## Data sources

All connector stubs default to disabled. They do not run syncs. Owner approval requires source-specific licence evidence and configuration. Open Library additionally requires a descriptive User-Agent and contact email; AniList requires commercial permission or a recorded revenue-threshold confirmation; Jikan, TMDB, MangaDex, MyAnimeList and Google Books require confirmation of an exact production licence; Wikidata requires attribution confirmation.

## Tests

Run:

`npm run check`
`npm test`

The tests cover disabled-by-default source controls, source-specific licensing gates, affiliate redirect validation and privacy headers.
