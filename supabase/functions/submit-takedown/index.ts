const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
};

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (request.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405, headers: cors });
  const env = Deno.env;
  const url = env.get("SUPABASE_URL");
  const serviceKey = env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !serviceKey) return Response.json({ error: "Takedown intake is not configured." }, { status: 503, headers: cors });
  try {
    const body = await request.json();
    if (String(body.company || "").trim()) return Response.json({ ok: true }, { headers: cors });
    const name = String(body.requester_name || "").trim().slice(0, 120);
    const email = String(body.requester_email || "").trim().toLowerCase().slice(0, 254);
    const targetUrl = String(body.target_url || "").trim().slice(0, 1000);
    const description = String(body.description || "").trim().slice(0, 4000);
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || description.length < 20) {
      return Response.json({ error: "Please provide a name, valid email and a description of at least 20 characters." }, { status: 400, headers: cors });
    }
    if (targetUrl && !/^https:\/\//i.test(targetUrl)) {
      return Response.json({ error: "The content URL must use HTTPS." }, { status: 400, headers: cors });
    }
    const response = await fetch(url.replace(/\/$/, "") + "/rest/v1/takedown_requests", {
      method: "POST",
      headers: {
        apikey: serviceKey,
        Authorization: "Bearer " + serviceKey,
        "Content-Type": "application/json",
        Prefer: "return=representation"
      },
      body: JSON.stringify({
        requester_name: name,
        requester_email: email,
        target_url: targetUrl || null,
        description,
        status: "received",
        legal_agent_placeholder: true
      })
    });
    if (!response.ok) return Response.json({ error: "Unable to record the request. Please try again later." }, { status: 503, headers: cors });
    const rows = await response.json();
    return Response.json({ ok: true, id: rows?.[0]?.id || null }, { headers: cors });
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400, headers: cors });
  }
});
