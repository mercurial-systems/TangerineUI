import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: 1390, height: 970 } }),
  errors = [];
p.on("pageerror", (e) => {
  errors.push(e.message);
  console.log(e.message);
});
p.setDefaultTimeout(4000);
const base = process.env.SITE || "http://localhost:5180";
try {
  for (let route of ["ai", "apps", "apps/orbit"]) {
    await p.goto(base + "/" + route, { waitUntil: "networkidle" });
    await p.screenshot({ path: "/tmp/" + route.replace("/", "-") + ".png" });
  }
  for (let width of [390, 1320]) {
    await p.setViewportSize({ width, height: 850 });
    for (let { id } of JSON.parse(fs.readFileSync("src/studio/apps.json"))) {
      await p.goto(base + "/apps/" + id);
      await p.waitForSelector(".studio");
      await p.selectOption(".studioBar select", "sample");
      assert.equal(await p.evaluate(() => document.body.scrollWidth), width);
      const click = (s) =>
        p
          .locator(".studio")
          .getByRole("button", { name: s, exact: true })
          .click();
      if (id === "orbit") {
        await p.fill(".studio form textarea", "Plan beta");
        await click("Send");
      } else if (id === "forge") {
        await click("Apply");
        await click("Undo edit");
      } else if (id === "canvas") {
        await p.fill(".builder textarea", "Quiet studio");
        await click("Generate");
      } else if (id === "trace") {
        await click("Review code");
      } else if (id === "prism") {
        await click("Run A");
      } else await click("Ask");
      await p.waitForSelector(".studio fieldset:not([disabled])");
      await p.locator(".appTabs").getByText("Source", { exact: true }).click();
      await p.waitForSelector(".snippet");
      await p.getByText("Setup", { exact: true }).click();
      await p.waitForSelector("text=Run locally");
    }
  }
  assert.deepEqual(errors, []);
  console.log("Apps and source panels passed");
} finally {
  await b.close();
}
