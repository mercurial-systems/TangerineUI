import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: "chrome" });
const page = await b.newPage({
  viewport: { width: 390, height: 844 },
  permissions: ["clipboard-read", "clipboard-write"],
});
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.setDefaultTimeout(3500);
try {
  const root = process.env.SITE || "http://localhost:5180";
  await page.goto(root + "/components/pin-code");
  await page.waitForSelector(".viewport");
  const open = async (id, section = "components") => {
    await page.evaluate(
      (url) => {
        history.pushState(null, "", url);
        window.dispatchEvent(new Event("popstate"));
      },
      "/" + section + "/" + id,
    );
    await page.waitForSelector(".viewport .f-" + id);
  };
  const stage = page.locator(".viewport");
  const capture = async (id) =>
    stage.screenshot({ path: "/tmp/" + id + ".png" });
  await stage.locator("input").fill("012345");
  assert.equal(await stage.locator("span").last().innerText(), "5");
  await capture("filled-pin");
  await open("dropdown-menu");
  await stage.getByText("Actions").click();
  await capture("open-menu");
  await stage.getByText("Duplicate").click();
  await open("error-alert");
  await stage.locator("button").click();
  await capture("dismissed-error");
  await stage.getByText("Show again").click();
  await open("command-palette");
  await stage.locator("button").first().click();
  await stage.locator("input").fill("settings");
  await page.keyboard.press("Enter");
  await open("confirm-dialog");
  await stage.locator("button").first().click();
  await page.screenshot({ path: "/tmp/tandialog.png" });
  await stage.getByText("Confirm", { exact: true }).click();
  await open("model-picker", "ai");
  await stage.getByText("Deep analysis").click();
  await open("voice-note", "ai");
  await stage
    .locator("input")
    .setInputFiles({
      name: "fixture.wav",
      mimeType: "audio/wav",
      buffer: Buffer.alloc(2),
    });
  await open("range-bounds");
  await stage.locator("input").first().press("ArrowRight");
  assert.match(await stage.innerText(), /21/);
  await open("before-after");
  await stage.locator("input").press("ArrowLeft");
  assert.equal(await stage.locator("input").inputValue(), "49");
  await open("hold-to-confirm");
  await stage.locator("button").focus();
  await page.keyboard.down("Space");
  await page.waitForTimeout(1100);
  await page.keyboard.up("Space");
  assert.match(await stage.innerText(), /Confirmed/);
  await open("tip-calculator", "blocks");
  await stage.getByText("15%").click();
  assert.match(await stage.innerText(), /46.00/);
  await open("split-bill", "blocks");
  await stage.locator("button").last().click();
  assert.match(await stage.innerText(), /22.50/);
  await open("world-clock");
  await open("column-chart");
  await stage.locator("svg").hover();
  assert.deepEqual(errors, []);
  console.log("Interaction checks passed");
} finally {
  await b.close();
}
