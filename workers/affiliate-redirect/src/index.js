const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const match = url.pathname.match(/^\/go\/([^/]+)$/);
    if (request.method !== "GET" || !match || !UUID.test(match[1])) {
      return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
    }
    if (!env.SUPABASE_URL || !env.SUPABASE_ANON_KEY || !env.REDIRECT_SHARED_SECRET) {
      return new Response("Redirect service is not configured.", { status: 503, headers: { "Cache-Control": "no-store" } });
    }
    try {
      const response = await fetch(env.SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/rpc/resolve_affiliate_redirect", {
        method: "POST",
        headers: {
          apikey: env.SUPABASE_ANON_KEY,
          Authorization: "Bearer " + env.SUPABASE_ANON_KEY,
          "X-Redirect-Secret": env.REDIRECT_SHARED_SECRET,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ p_link_id: match[1] })
      });
      if (!response.ok) {
        return new Response("This retailer link is unavailable.", { status: 404, headers: { "Cache-Control": "no-store" } });
      }
      const data = await response.json();
      const destination = new URL(data.destination_url);
      if (destination.protocol !== "https:" || !data.tracking_parameter || typeof data.tag_value !== "string" || !data.tag_value) {
        return new Response("This retailer link is unavailable.", { status: 404, headers: { "Cache-Control": "no-store" } });
      }
      destination.searchParams.set(String(data.tracking_parameter), data.tag_value);
      return new Response(null, { status: 302, headers: { Location: destination.toString(), "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } });
    } catch {
      return new Response("This retailer link is temporarily unavailable.", { status: 503, headers: { "Cache-Control": "no-store" } });
    }
  }
};
