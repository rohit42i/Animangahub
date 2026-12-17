import { runSourceConnector } from "../sources.js";
export const jikanConnector = { key:"jikan", defaultEnabled:false, run:config=>runSourceConnector(config) };
