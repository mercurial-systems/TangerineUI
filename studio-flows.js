import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({
  permissions: ["clipboard-read", "clipboard-write"],
  viewport: { width: 1390, height: 1000 },
});
const base = process.env.SITE || "http://localhost:5180";
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.setDefaultTimeout(5500);
const r = p.locator(".studio"),
  l = (s) => r.locator(s),
  btn = (n) =>
    r
      .getByRole("button", { name: n, exact: true })
      .or(r.getByRole("tab", { name: n, exact: true }))
      .first(),
  click = (n) => btn(n).click(),
  title = (n) => r.getByTitle(n, { exact: true }).first().click(),
  finish = () => l("fieldset:not([disabled])").waitFor(),
  load = async (id) => {
    await p.goto(base + "/apps/" + id);
    await finish();
    await l("select").selectOption("sample");
    console.log(id);
  },
  upload = async (name, text) =>
    l("input[type=file]").setInputFiles({
      name,
      mimeType: "text/plain",
      buffer: Buffer.from(text),
    }),
  copy = async () => {
    await title("Copy");
    assert.ok(await p.evaluate(() => navigator.clipboard.readText()));
  };
async function download(file) {
  const [item] = await Promise.all([
    p.waitForEvent("download"),
    title("Download " + file),
  ]);
  assert.equal(item.suggestedFilename(), file);
  assert.ok(fs.statSync(await item.path()).size);
}
const path = "/tmp/ai-flows";
fs.mkdirSync(path, { recursive: true });
async function shot(id) {
  await p.waitForTimeout(360);
  await r.screenshot({
    style: "header{display:none!important}",
    path: path + "/" + id + ".png",
  });
}
try {
  await load("orbit");
  await click("Write");
  await click("Brainstorm");
  await click("Code");
  await upload("notes.txt", "Use TypeScript");
  await l("[aria-label=Context]").waitFor();
  await l("[aria-label=Message]").press("Enter");
  await finish();
  await title("Rename conversation");
  await l("[name=title]").fill("Hooks");
  await title("Save title");
  await copy();
  await download("conversation.md");
  await click("New chat");
  await l('[placeholder="Search chats"]').fill("hooks");
  await click("Hooks");
  await title("Edit context");
  assert.equal(await l("[aria-label=Context]").inputValue(), "Use TypeScript");
  await title("Chat history");
  await shot("chat");
  await title("Chat history");
  await title("Delete chat");
  await click("Undo");
  await title("Regenerate");
  await finish();
  await p.reload();
  await finish();
  assert.match(await r.innerText(), /Hooks/);
  await load("forge");
  await click("Discard");
  await click("Changes");
  await shot("empty");
  await click("View source");
  await upload("test.js", "var x = 1  ");
  await l("textarea.codeInput").waitFor();
  await click("Block scope");
  await click("Generate patch");
  await finish();
  await click("Apply");
  await copy();
  assert.ok(
    (await p.evaluate(() => navigator.clipboard.readText())).startsWith("let"),
  );
  await download("test.js");
  await click("Undo edit");
  await click("Discard");
  await click("Trim whitespace");
  await click("Generate patch");
  await finish();
  await click("Apply");
  await click("Editor");
  await l(".codeInput").fill("let a = 42");
  await l(".agentPane textarea").fill("unsupported request");
  await click("Generate patch");
  await shot("unsupported");
  await click("Dismiss");
  await title("Restore sample");
  await click("Add reset");
  await click("Generate patch");
  await finish();
  await load("canvas");
  await click("Editorial");
  await click("#8abefe");
  await shot("editorial");
  await click("Vinyl");
  await click("#bbd570");
  await shot("vinyl");
  await click("HTML");
  await l(".codeInput").fill("<h1>Working</h1>");
  await click("Preview");
  await p.frameLocator("iframe").getByText("Working").waitFor();
  await title("Undo");
  await title("Redo");
  await p.frameLocator("iframe").getByText("Working").waitFor();
  await title("Desktop");
  await copy();
  await download("index.html");
  await click("Eclipse");
  await l("form textarea").fill("Motion");
  await click("Generate");
  await click("Stop");
  await finish();
  await p.frameLocator("iframe").getByText("After light.").waitFor();
  await load("atlas");
  await click("[3]");
  await shot("citation");
  await title("Edit source");
  await l("[name=body]").fill("The best launch window is October.");
  await click("Save source");
  await click("Source");
  await upload("research.md", "A September launch is risky.");
  await l("input[name=title]").waitFor();
  await click("Save source");
  await l("[aria-label=Question]").fill("launch");
  await click("Ask");
  await finish();
  assert.match(await l(".result").innerText(), /September/);
  await copy();
  await download("answer.md");
  await p.reload();
  await finish();
  await click("[4]");
  await title("Remove source");
  assert.equal(await l(".result").count(), 0);
  await click("Undo source change");
  await l('[placeholder="Find a source"]').fill("research");
  await shot("search");
  await click("Source");
  await click("Cancel");
  await load("prism");
  await l('[aria-label="Shared prompt"]').fill("Introduce a new pen.");
  await l('[aria-label="Instructions A"]').fill("Bullet list");
  await click("Run both");
  await finish();
  await l(".variants>div:nth-child(2) p").waitFor();
  assert.match(await l(".variants").innerText(), /pen/);
  await click("Choose");
  await copy();
  await l("summary").click();
  await download("result.md");
  await shot("saved");
  await title("Reset example");
  await title("Restore comparison");
  assert.match(await l(".variants").innerText(), /pen/);
  await p.reload();
  await finish();
  await l("summary").click();
  await title("Remove saved result");
  await click("Run B");
  await finish();
  await load("trace");
  await title("Inspect line 2");
  await title("Show source line");
  await click("Resolve");
  await click("Resolved");
  await shot("filtered");
  await click("Reopen");
  await click("Open");
  await click("All");
  await click("Edit");
  await l(".codeInput").fill("const x = 4");
  await click("View");
  await click("Review code");
  await finish();
  await shot("clean");
  await click("Undo");
  await upload("index.js", "console.log(123)");
  await click("Review code");
  await finish();
  await download("review.json");
  await download("index.js");
  await copy();
  for (const id of ["orbit", "forge", "canvas", "atlas", "prism", "trace"]) {
    await load(id);
    const tab = (n) =>
      p.locator(".appTabs").getByText(n, { exact: true }).click();
    await tab("Fullscreen");
    await p.keyboard.press("Escape");
    if (await l("option[value=setup]").count())
      await l("select").selectOption("setup");
    else await tab("Setup");
    await p.getByText("Run locally", { exact: true }).waitFor();
    await tab("Source");
    for (const button of await p.locator(".files button").all()) {
      await button.click();
      assert.equal(
        await p.locator(".snippet .row span").first().textContent(),
        await button.textContent(),
      );
    }
    await tab("Preview");
    for (const width of [320, 390, 768, 1024, 1440]) {
      await p.setViewportSize({ width, height: 850 });
      const bad = await r.evaluate((el) =>
        [
          ...el.querySelectorAll(
            "fieldset,.topLine,.studioBar,.agentPane,.srow,.lab,.research,.composer,.variants,.codePane",
          ),
        ]
          .filter((e) => e.scrollWidth > e.clientWidth + 2)
          .map((e) => [e.className, e.scrollWidth, e.clientWidth]),
      );
      assert.deepEqual(
        bad,
        [],
        id + " at " + width + "px " + JSON.stringify(bad),
      );
      assert.equal(await p.evaluate(() => document.body.scrollWidth), width);
    }
  }
  assert.deepEqual(errors, []);
  console.log("All workflows passed");
} finally {
  await b.close();
}
