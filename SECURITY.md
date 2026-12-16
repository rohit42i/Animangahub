# Security notes

- Never commit Supabase service-role keys, Cloudflare API tokens, or other secrets.
- The browser may use only the Supabase publishable/legacy anon key.
- Write endpoints derive the user ID from a validated Supabase access token, never from request JSON.
- Keep public catalogue reads separate from authenticated writes.
- Add moderation, rate limiting, abuse reporting review and account controls before opening community features broadly.
- Report security issues privately to the repository owner rather than publishing exploit details.
