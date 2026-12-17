export const SOURCE_STUBS = Object.freeze({
  open_library: { displayName: "Open Library", defaultEnabled: false, requires: ["descriptive_user_agent", "contact_details", "licence_evidence"] },
  anilist: { displayName: "AniList", defaultEnabled: false, requires: ["owner_commercial_permission_or_threshold_confirmation", "licence_evidence"] },
  google_books: { displayName: "Google Books", defaultEnabled: false, requires: ["exact_production_licence"] },
  wikidata: { displayName: "Wikidata", defaultEnabled: false, requires: ["licence_evidence", "attribution_requirements"] },
  jikan: { displayName: "Jikan", defaultEnabled: false, requires: ["exact_production_licence"] },
  tmdb: { displayName: "TMDB", defaultEnabled: false, requires: ["exact_production_licence"] },
  mangadex: { displayName: "MangaDex", defaultEnabled: false, requires: ["exact_production_licence"] },
  myanimelist: { displayName: "MyAnimeList", defaultEnabled: false, requires: ["exact_production_licence"] }
});

export function sourceIsRunnable(config, metadata = {}) {
  if (!config || config.enabled !== true || config.status !== "active") return false;
  if (!config.license_evidence_ref || !config.license_verified_at) return false;
  if (config.source_key === "open_library") {
    return !!(metadata.userAgent && metadata.userAgent.length >= 12 && metadata.contactDetails && metadata.contactDetails.includes("@"));
  }
  if (config.source_key === "anilist") {
    return config.commercial_allowed === true || /revenue.*threshold.*confirmed/i.test(config.owner_notes || "");
  }
  if (["jikan","tmdb","mangadex","myanimelist","google_books"].includes(config.source_key)) {
    return /exact production licence confirmed/i.test(config.owner_notes || "");
  }
  if (config.source_key === "wikidata") return /attribution requirements confirmed/i.test(config.owner_notes || "");
  return true;
}

export async function runSourceConnector(config, metadata = {}) {
  if (!sourceIsRunnable(config, metadata)) {
    return { ok: false, status: "disabled", reason: "Source is disabled or owner-recorded licence evidence is incomplete." };
  }
  return { ok: false, status: "stub", reason: "Connector implementation is intentionally inactive until its licence is reviewed." };
}
