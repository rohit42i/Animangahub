import { handleShopRequest } from "./shop.js";
import { handleCatalogueRequest } from "./catalogue.js";
import { handleAdminFeatureRequest } from "./admin.js";
import { handleSeoRequest } from "./seo.js";
import { cookieConsentMarkup } from "./legal.js";

async function withCookieBanner(response) {
  const type = response.headers.get("Content-Type") || "";
  if (!type.includes("text/html")) return response;
  const html = await response.text();
  const headers = new Headers(response.headers);
  return new Response(html.includes("</body>") ? html.replace("</body>", cookieConsentMarkup() + "</body>") : html, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

export async function dispatchFeatureRoutes(req, env, basePage, adminPage) {
  const handlers = [
    () => handleShopRequest(req, env, basePage, adminPage),
    () => handleCatalogueRequest(req, env, basePage),
    () => handleAdminFeatureRequest(req, env, adminPage),
    () => handleSeoRequest(req, env)
  ];
  for (const handler of handlers) {
    const response = await handler();
    if (response) return withCookieBanner(response);
  }
  return null;
}
