import { runSourceConnector } from "../sources.js";
export const openLibraryConnector = { key:"open_library", defaultEnabled:false, run:(config,metadata)=>runSourceConnector(config,{userAgent:metadata?.userAgent,contactDetails:metadata?.contactDetails}) };
