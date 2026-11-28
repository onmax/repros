import { spawn, spawnSync } from "node:child_process"
import { createConnection } from "node:net"
import { chromium } from "playwright"

const PORT = 5392
const URL = `http://127.0.0.1:${PORT}/`
const vite = "node_modules/vite/bin/vite.js"

const portOpen = () =>
  new Promise((resolve) => {
    const socket = createConnection({ port: PORT, host: "127.0.0.1" })
    socket.once("connect", () => (socket.destroy(), resolve(true)))
    socket.once("error", () => resolve(false))
  })

if (await portOpen()) throw new Error(`port ${PORT} is already in use`)
const build = spawnSync(process.execPath, [vite, "build", "--logLevel", "error"], { stdio: "inherit" })
if (build.status !== 0) process.exit(build.status ?? 1)

const server = spawn(process.execPath, [vite, "preview", "--host", "127.0.0.1", "--port", String(PORT), "--strictPort"], { stdio: "ignore" })
let browser
let failed = false
try {
  for (let i = 0; !(await portOpen()); i++) {
    if (i > 100) throw new Error("vite preview did not start")
    await new Promise((r) => setTimeout(r, 100))
  }
  browser = await chromium.launch()
  const page = await browser.newPage()

  // Open the popup, focus its last control, press Tab and record where focus
  // lands, then press Escape and record whether the popup is still open.
  const run = async (trigger) => {
    await page.goto(URL)
    await page.getByRole("button", { name: trigger, exact: true }).click()
    const dialog = page.getByRole("dialog")
    await dialog.waitFor()
    const slot = await dialog.getAttribute("data-slot")
    await page.getByRole("button", { name: "Last" }).focus()
    await page.keyboard.press("Tab")
    const tab = await page.evaluate(() => {
      const el = document.activeElement
      const name = el === document.body ? "<body>" : el.getAttribute("aria-label") || el.textContent.trim()
      return `${name} (${el.closest('[role="dialog"]') ? "in popup" : "outside popup"})`
    })
    await page.getByRole("button", { name: "Last" }).focus()
    // An ancestor of the popup, like a page-level Escape shortcut, records
    // whether the popup already handled the key when it reached the body.
    await page.evaluate(() => {
      document.body.addEventListener("keydown", (event) => {
        if (event.key === "Escape") window.bodySawEscape = event.defaultPrevented ? "handled" : "unhandled"
      })
    })
    await page.keyboard.press("Escape")
    await page.waitForTimeout(500)
    const openAfterEscape = await dialog.isVisible()
    const bodySawEscape = await page.evaluate(() => window.bodySawEscape)
    return { slot, tab, bodySawEscape, openAfterEscape }
  }

  const show = (s) => JSON.stringify(s)
  const cases = [
    ["Open Dialog", "dialog-content", true],
    ["Open Dialog with own data-slot", "sheet-content", false],
    ["Open Drawer", "drawer-content", true],
    ["Open Drawer with own data-slot", "sheet-content", false],
  ]
  for (const [trigger, slot, control] of cases) {
    const expected = { slot, tab: "First (in popup)", bodySawEscape: "handled", openAfterEscape: false }
    const actual = await run(trigger)
    console.log(`${control ? "control" : "repro  "}: ${trigger}`)
    console.log(`  expected ${show(expected)}`)
    console.log(`  actual   ${show(actual)}`)
    if (actual.slot !== slot) (failed = true), console.log(`  FAIL: content has data-slot="${actual.slot}", not "${slot}"`)
    const works = show(actual) === show(expected)
    const broken = actual.tab.endsWith("(outside popup)") && actual.bodySawEscape === "unhandled"
    if (control && !works) (failed = true), console.log("  FAIL: the control does not behave as expected")
    if (!control && !broken) (failed = true), console.log("  FAIL: the bug did not reproduce")
  }
} finally {
  await browser?.close()
  server.kill()
  await new Promise((r) => (server.exitCode !== null ? r() : server.once("exit", r)))
  for (let i = 0; await portOpen(); i++) {
    if (i > 50) throw new Error(`port ${PORT} still open after stopping vite preview`)
    await new Promise((r) => setTimeout(r, 100))
  }
}
console.log(failed ? "NOT VERIFIED" : "VERIFIED: the bug reproduces and the controls pass")
process.exit(failed ? 1 : 0)
