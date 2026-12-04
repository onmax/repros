// Builds the app for Node, copies `.output` to a folder with no `node_modules` above it, starts
// the server there and requests one page. Exits 1 when the page is not the Markdown, which is the bug.
import { execFileSync, spawn } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = import.meta.dirname;
const port = process.env.PORT || "47811";

rmSync(join(root, ".output"), { recursive: true, force: true });
execFileSync("pnpm", ["exec", "nitro", "build"], { cwd: root, stdio: "ignore" });

const traced = join(root, ".output/server/node_modules");
console.log(
  "traced into .output/server/node_modules:",
  existsSync(traced) ? readdirSync(traced, { recursive: true }).filter((f) => f.endsWith("package.json")) : "nothing",
);

const dir = mkdtempSync(join(tmpdir(), "nf3-mdream-"));
cpSync(join(root, ".output"), dir, { recursive: true });
const server = spawn(process.execPath, [join(dir, "server/index.mjs")], {
  env: { ...process.env, PORT: port },
});
let log = "";
server.stdout.on("data", (chunk) => (log += chunk));
server.stderr.on("data", (chunk) => (log += chunk));

let exited = false;
server.on("exit", () => (exited = true));

async function request() {
  for (let attempt = 0; attempt < 50 && !exited; attempt++) {
    try {
      return await fetch(`http://127.0.0.1:${port}/`);
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
}

let status, body;
try {
  const res = await request();
  status = res?.status;
  body = await res?.text();
} finally {
  server.kill();
  rmSync(dir, { recursive: true, force: true });
}

console.log(status ? `GET / -> ${status}` : "the server stopped before it answered");
if (status !== 200 || body !== "# Hello\n\nfrom mdream") {
  console.log(log.split("\n").find((line) => line.startsWith("Error:")) ?? body);
  console.log("FAIL: the Node build cannot load mdream's native binding");
  process.exit(1);
}
console.log(JSON.stringify(body));
console.log("PASS: the Node build converts HTML to Markdown");
