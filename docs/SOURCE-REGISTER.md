# Source register

| Source | State | Allowed scope | Gate |
|---|---|---|---|
| Open Library | Manual lookup only | User-initiated low-volume bibliographic lookup | Register use case; descriptive User-Agent; respect 1 req/s anonymous / 3 req/s identified; no bulk/high-traffic backend |
| AniList | OFF | No production use | Competing-service restriction; written authorization |
| Google Books | OFF | Stub only | Quota, commercial terms and attribution review |
| Wikidata | OFF | Stub only | CC0 structured data; review media separately |
| TMDB | OFF | Stub only | Written commercial agreement |
| MangaDex | BLOCKED | No catalog/image use | Written permission for exact use |
| MyAnimeList | OFF | Stub only | Commercial permission |
| Jikan | BLOCKED in production | Dev/test only, disabled | Never production |
| Kitsu | OFF | Stub only | Current terms review |

A public endpoint response does not authorize ingestion. Owner evidence and feature flags are required.


## Open Library application registration
The application uses only user-initiated, low-volume search requests with the descriptive User-Agent `Animangahub/1.0 (atmarekhasupport@gmail.com)` and matching `email` header. Register the use case with Open Library before increasing request volume: https://openlibrary.org/developers/api. No bulk ingestion, background refresh or persistent source snapshotting is enabled for this connector.
