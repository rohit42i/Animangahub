import "jsr:@supabase/functions-js/edge-runtime.d.ts";

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  const authorization = req.headers.get("Authorization") || "";
  const token = authorization.replace(/^Bearer\s+/i, "");
  if (!token) {
    return Response.json({ error: "Authentication required" }, { status: 401 });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const publishableKeys = JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") || "{}");
  const publishableKey = publishableKeys.default || Deno.env.get("SUPABASE_ANON_KEY");
  const secretKeys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
  const secretKey = secretKeys.default || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!supabaseUrl || !publishableKey || !secretKey) {
    return Response.json({ error: "Secure account deletion is not configured" }, { status: 503 });
  }

  const userResponse = await fetch(supabaseUrl + "/auth/v1/user", {
    headers: {
      apikey: publishableKey,
      Authorization: "Bearer " + token,
    },
  });

  if (!userResponse.ok) {
    return Response.json({ error: "Your session is invalid or expired" }, { status: 401 });
  }

  const user = await userResponse.json();
  if (!user || typeof user.id !== "string") {
    return Response.json({ error: "Unable to verify account" }, { status: 401 });
  }

  // Revoke refresh sessions before deleting the account. Existing access JWTs
  // may remain valid until expiry, so callers must continue validating users.
  await fetch(supabaseUrl + "/auth/v1/logout?scope=global", {
    method: "POST",
    headers: {
      apikey: publishableKey,
      Authorization: "Bearer " + token,
    },
  });

  const deletion = await fetch(
    supabaseUrl + "/auth/v1/admin/users/" + encodeURIComponent(user.id),
    {
      method: "DELETE",
      headers: { apikey: secretKey },
    },
  );

  if (!deletion.ok) {
    const details = await deletion.json().catch(() => ({}));
    return Response.json(
      { error: details.msg || details.message || "Supabase could not delete this account" },
      { status: deletion.status },
    );
  }

  return Response.json({ ok: true });
});