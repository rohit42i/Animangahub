import { runSourceConnector } from "../sources.js";
export const mangaDexConnector = { key:"mangadex", defaultEnabled:false, run:config=>runSourceConnector(config) };
