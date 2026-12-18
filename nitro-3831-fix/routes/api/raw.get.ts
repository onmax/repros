import { defineEventHandler, setResponseHeader } from "h3";

// Control: returns binary via defineEventHandler (no caching)
export default defineEventHandler((event) => {
  console.log("[raw] handler called");
  setResponseHeader(event, "content-type", "application/octet-stream");
  return Buffer.from([0, 255, 4, 5, 10, 200, 150, 33, 0, 255]);
});
