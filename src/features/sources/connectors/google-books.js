import { runSourceConnector } from "../sources.js";
export const googleBooksConnector = { key:"google_books", defaultEnabled:false, run:config=>runSourceConnector(config) };
