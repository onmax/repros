import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { spawn, type ChildProcess } from "child_process";

const EXPECTED_HEX = "00ff04050ac8962100ff";
const PORT = 3457;
const BASE_URL = `http://localhost:${PORT}`;

let nitroProcess: ChildProcess;

async function waitForServer(url: string, timeout = 30000): Promise<void> {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Server not ready after ${timeout}ms`);
}

beforeAll(async () => {
  const { execSync } = await import("child_process");
  try { execSync("rm -rf .nitro .output", { cwd: process.cwd() }); } catch {}
  
  nitroProcess = spawn("pnpm", ["dev", "--port", String(PORT)], {
    cwd: process.cwd(),
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, FORCE_COLOR: "0" },
  });
  nitroProcess.stdout?.on("data", (d) => process.stdout.write(d));
  nitroProcess.stderr?.on("data", (d) => process.stderr.write(d));
  await waitForServer(`${BASE_URL}/api/raw`);
}, 60000);

afterAll(() => {
  nitroProcess?.kill("SIGTERM");
});

function bufferToHex(buffer: ArrayBuffer): string {
  return Buffer.from(buffer).toString("hex");
}

describe("binary cache", () => {
  it("raw endpoint returns correct binary (control)", async () => {
    const res = await fetch(`${BASE_URL}/api/raw`);
    const buffer = await res.arrayBuffer();
    expect(bufferToHex(buffer)).toBe(EXPECTED_HEX);
  });

  it("cached endpoint returns correct binary (BUG: corrupted due to res.text())", async () => {
    // First request triggers handler
    const res1 = await fetch(`${BASE_URL}/api/binary`);
    const hex1 = bufferToHex(await res1.arrayBuffer());
    
    // Second request should be cached
    const res2 = await fetch(`${BASE_URL}/api/binary`);
    const hex2 = bufferToHex(await res2.arrayBuffer());
    
    // Both should match expected (fails on main: 0xff → efbfbd UTF-8 replacement)
    expect(hex1).toBe(EXPECTED_HEX);
    expect(hex2).toBe(EXPECTED_HEX);
  });
});
