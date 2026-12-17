import { runSourceConnector } from "../sources.js";
export const aniListConnector = { key:"anilist", defaultEnabled:false, run:config=>runSourceConnector(config) };
