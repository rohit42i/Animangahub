export function renderAdminPage(adminPage, featureName, featureBody, extraScript = "") {
  const links = '<nav class="row" aria-label="Admin sections"><a class="btn" href="/admin">Overview</a><a class="btn" href="/admin/shop">Shop</a><a class="btn" href="/admin/catalogue">Catalogue</a><a class="btn" href="/admin/review-queue">Review queue</a><a class="btn" href="/admin/takedowns">Takedowns</a><a class="btn" href="/admin/sources">Sources</a><a class="btn" href="/admin/settings">Settings</a><a class="btn" href="/admin/audit">Audit log</a></nav>';
  let html = adminPage.replace('<h1>Admin dashboard</h1>', '<h1>Admin dashboard</h1>' + links);
  html = html.replace('<div id="dashboard" hidden>', '<div id="dashboard" hidden><section class="panel"><h2>' + featureName + '</h2>' + featureBody + '<p id="feature-status" class="muted" aria-live="polite"></p></section>');
  if (extraScript) html = html.replace("</body>", extraScript + "</body>");
  return new Response(html, {
    headers: {
      "Content-Type": "text/html;charset=utf-8",
      "X-Frame-Options": "DENY",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin"
    }
  });
}
