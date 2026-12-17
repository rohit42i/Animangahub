import { runSourceConnector } from "../sources.js";
export const wikidataConnector = { key:"wikidata", defaultEnabled:false, run:config=>runSourceConnector(config) };
