import { defineCachedEventHandler } from "nitro/runtime";
import { setResponseHeader } from "h3";

// Bug: defineCachedEventHandler corrupts binary responses
export default defineCachedEventHandler((event) => {
  console.log("[binary] handler called (should only log once due to cache)");
  setResponseHeader(event, "content-type", "application/octet-stream");
  return Buffer.from([0, 255, 4, 5, 10, 200, 150, 33, 0, 255]);
}, { maxAge: 60 });
