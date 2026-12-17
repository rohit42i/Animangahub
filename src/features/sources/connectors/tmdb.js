import { runSourceConnector } from "../sources.js";
export const tmdbConnector = { key:"tmdb", defaultEnabled:false, run:config=>runSourceConnector(config) };
