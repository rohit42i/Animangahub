import { runSourceConnector } from "../sources.js";
export const myAnimeListConnector = { key:"myanimelist", defaultEnabled:false, run:config=>runSourceConnector(config) };
