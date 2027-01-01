// Run with Node, playwright-core and an installed Chrome. No live network or OS clipboard.
const assert = require("node:assert/strict")
const { readFileSync } = require("node:fs")
const { createServer } = require("node:http")
const { resolve } = require("node:path")
const { pathToFileURL } = require("node:url")
const { test } = require("node:test")
const { chromium } = require("playwright-core")

test("the brief and logo preview work offline", async t => {
  const browser = await chromium.launch({ channel: "chrome" })
  t.after(() => browser.close())
  const page = await browser.newPage({ locale: "en-US", offline: true, reducedMotion: "reduce" })
  const errors = []
  page.on("pageerror", error => errors.push(error))
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: {
      writeText: async text => { window.copied = text }
    } })
  })
  await page.goto(pathToFileURL(resolve(__dirname, "../index.html")).href)
  assert(await page.evaluate(() => [...document.images].every(image => image.naturalWidth > 0)))
  for (const [width, height] of [[320, 568], [390, 844], [844, 390], [1280, 720]]) {
    await page.setViewportSize({ width, height })
    for (const lang of ["en", "zh-CN"]) {
      assert.equal(await page.locator("html").getAttribute("lang"), lang)
      for (const mode of ["glass", "mono", "sizes"]) {
        await page.locator("label:has([value=" + mode + "])").click()
        assert(await page.locator("." + mode).isVisible())
        assert.equal(await page.locator(".art > :visible").count(), 1)
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
      }
      assert.deepEqual(await page.locator(".sizes img").evaluateAll(icons =>
        icons.map(icon => icon.getBoundingClientRect().width)), [16, 32, 64])
      await page.keyboard.press("ArrowLeft")
      assert(await page.locator(".mono").isVisible())
      await page.click("#copy")
      assert.match(await page.evaluate(() => window.copied), lang === "en" ? /silhouette/ : /剪影/)
      await page.click("#language")
    }
  }
  const guide = resolve(__dirname, "../DESIGN.md")
  assert.equal(await page.locator(".actions a").evaluate(a => a.href), pathToFileURL(guide).href)
  await page.click("#copy")
  const expected = await page.evaluate(() => window.copied)
  await page.evaluate(() => navigator.clipboard.writeText = () => Promise.reject(new Error("denied")))
  await page.click("#copy")
  assert(await page.locator("dialog").isVisible())
  assert.equal(await page.inputValue("#brief"), expected)
  await page.keyboard.press("Escape")
  assert(!(await page.locator("dialog").isVisible()))
  await page.emulateMedia({ contrast: "more" })
  assert.equal(await page.locator("fieldset").evaluate(el => getComputedStyle(el).backdropFilter), "none")
  // Serve the same files on loopback to exercise the download path.
  const types = {
    "index.html": "text/html", "style.css": "text/css", "demo.js": "text/javascript",
    "assets/mark.svg": "image/svg+xml", "assets/glass.webp": "image/webp", "DESIGN.md": "text/markdown"
  }
  const server = createServer((req, res) => {
    const name = req.url.slice(1)
    if (!Object.hasOwn(types, name)) return res.writeHead(404).end()
    res.setHeader("Content-Type", types[name])
    res.end(readFileSync(resolve(__dirname, "..", name)))
  })
  await new Promise(done => server.listen(0, "127.0.0.1", done))
  t.after(() => server.close())
  await page.context().setOffline(false)
  await page.goto("http://127.0.0.1:" + server.address().port + "/index.html")
  const download = page.waitForEvent("download", { timeout: 5000 })
  await page.click("a[download]")
  assert.deepEqual(readFileSync(await (await download).path()), readFileSync(guide))
  assert.deepEqual(errors, [])
})
