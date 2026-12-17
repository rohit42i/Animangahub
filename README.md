# Animangahub

A global discovery guide for anime, manga, manhwa, comics and novels, with a shop limited to approved retailers.

## Stack
- Frontend: React, Vite, TypeScript, Tailwind CSS
- Hosting target: Cloudflare Pages
- Auth/database: Supabase Auth + Postgres with RLS
- Edge: Cloudflare Workers, Cron and Queues
- Media: Cloudflare R2 for permission-cleared images only
- Search: Postgres full-text + pg_trgm

The legacy Cloudflare Worker and D1 database are temporarily retained for rollback. They are not the new catalogue source of truth.

## Local development
1. Use Node.js 22+.
2. Run npm install.
3. Copy .env.example to .env.local and add the Supabase URL and publishable key.
4. Run npm run dev.
5. Run npm run check before committing.

Never put a Supabase service-role/secret key in a browser bundle.

## Owner and contact
Sole owner: rohitbaswaraj@gmail.com. New profiles default to viewer. Temporary contact: atmarekhasupport@gmail.com.

## Compliance
No pirate or unlicensed destinations, no copyrighted chapter/video hosting, no unapproved source sync, no unpermitted images, and no unapproved affiliate products. AniList remains off; Open Library is limited to low-volume user-initiated lookup. Adult titles are excluded from public discovery by default.

See docs/ARCHITECTURE.md and docs/SOURCE-REGISTER.md.
