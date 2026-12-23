import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
import { unzipSync } from "fflate";
const data = JSON.parse(fs.readFileSync("src/catalog.json"));
const zip = unzipSync(fs.readFileSync("public/tangerine.zip"));
for (const file of fs.readdirSync("src/kit"))
  assert.equal(
    Buffer.from(zip[file]).toString(),
    fs.readFileSync("src/kit/" + file, "utf8"),
  );
const b = await chromium.launch({ channel: "chrome" });
try {
  let p = await b.newPage({
    viewport: { width: 1360, height: 970 },
    permissions: ["clipboard-write", "clipboard-read"],
  });
  let errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(5000);
  const base = process.env.SITE || "http://localhost:5180";
  await p.goto(base, { waitUntil: "networkidle" });
  await p.locator('.player [aria-label="Pause"]').click();
  await p.locator('.player [aria-label="Next segment"]').click();
  await p.locator('.player [aria-label="Play"]').click();
  await p.locator(".caption button").first().click();
  await p.reload();
  await p.locator('a[href="/saved"]').first().click();
  await p.waitForSelector(".tile");
  assert.equal(await p.locator(".tile").count(), 1);
  await p.locator(".expand").first().click();
  await p.waitForURL("**/components/silk-waves");
  await p.reload();
  await p.locator(".controls input[type=number]").fill("2");
  await p.waitForSelector("text=speed={2}");
  await p.locator(".toolbar").getByText("Code", { exact: true }).click();
  await p.getByText("Copy JSX", { exact: true }).click();
  await p.waitForSelector("text=Copied");
  assert.equal(
    await p.evaluate(() => navigator.clipboard.readText()),
    fs.readFileSync("src/kit/SilkWaves.jsx", "utf8"),
  );
  await p.locator(".toolbar").getByText("Preview").click();
  await p.locator("[title=Fullscreen]").click();
  console.log("Fullscreen", await p.locator(".full").boundingBox());
  await p.keyboard.press("Escape");
  await p.locator('aside a[href="/components/solar-flux"]').click();
  await p.waitForURL("**/solar-flux");
  await p.setViewportSize({ width: 390, height: 844 });
  await p.locator('[aria-label="Toggle sidebar"]').click();
  await p.locator("aside input").fill("ember button");
  await p.locator('aside a[href="/components/ember-button"]').click();
  await p.waitForURL("**/ember-button");
  await p.locator(".search").click();
  await p.locator(".finder input").fill("tip calculator");
  await p.keyboard.press("Enter");
  await p.waitForURL("**/blocks/tip-calculator");
  for (const page of ["components", "blocks"]) {
    await p.goto(base + "/" + page);
    await p.waitForSelector(".tile");
    while (await p.locator(".more").count()) await p.locator(".more").click();
    assert.equal(
      await p.locator(".tile").count(),
      data.filter((i) => (i.cat === "Blocks") === (page === "blocks")).length,
    );
    assert.equal(await p.evaluate(() => document.body.scrollWidth), 390);
    assert.equal(await p.locator("text=Invalid preview value").count(), 0);
  }
  assert.deepEqual(errors, []);
  console.log(
    "Catalog, ZIP, routes, mobile nav, playground, bookmarks, copy, search and mobile width passed",
  );
} finally {
  await b.close();
}
