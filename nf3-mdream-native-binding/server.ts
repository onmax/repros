import { htmlToMarkdown } from "mdream";

export default {
  fetch() {
    return new Response(htmlToMarkdown("<h1>Hello</h1><p>from mdream</p>"));
  },
};
