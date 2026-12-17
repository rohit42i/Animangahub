Deno.serve(async (request) => {
  if (request.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405 });
  const url = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const authorization = request.headers.get("Authorization") || "";
  if (!url || !anonKey || !serviceKey || !authorization.startsWith("Bearer ")) {
    return Response.json({ error: "Not configured or not authenticated." }, { status: 401 });
  }
  const userResponse = await fetch(url.replace(/\/$/, "") + "/auth/v1/user", {
    headers: { apikey: anonKey, Authorization: authorization }
  });
  if (!userResponse.ok) return Response.json({ error: "Authentication required." }, { status: 401 });
  const user = await userResponse.json();
  if (String(user.email || "").toLowerCase() !== "rohitbaswaraj@gmail.com") {
    return Response.json({ error: "Owner access required." }, { status: 403 });
  }
  try {
    const body = await request.json();
    const programId = String(body.program_id || "");
    const tagValue = String(body.tag_value || "");
    const trackingParameter = String(body.tracking_parameter || "");
    if (!/^[0-9a-f-]{36}$/i.test(programId) || !tagValue || tagValue.length > 500 || !/^[A-Za-z0-9_-]{1,64}$/.test(trackingParameter)) {
      return Response.json({ error: "Invalid affiliate tag settings." }, { status: 400 });
    }
    const result = await fetch(url.replace(/\/$/, "") + "/rest/v1/rpc/store_affiliate_secret", {
      method: "POST",
      headers: {
        apikey: serviceKey,
        Authorization: "Bearer " + serviceKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        p_program_id: programId,
        p_tag_value: tagValue,
        p_tracking_parameter: trackingParameter
      })
    });
    if (!result.ok) return Response.json({ error: "The affiliate secret could not be saved." }, { status: 400 });
    return Response.json({ ok: true, message: "Affiliate tag saved securely. The value will not be returned." });
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
});
