import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome" });
const base = process.env.SITE || "http://localhost:5180";
const dir = process.env.REPORT || "/tmp/tangerine-hosted";
fs.mkdirSync(dir, { recursive: true });
const results = [];
try {
  for (const id of process.argv.length > 2
    ? process.argv.slice(2)
    : ["orbit", "forge", "canvas", "atlas", "prism", "trace"]) {
    const p = await b.newPage({ viewport: { width: 1440, height: 1120 } });
    const r = p.locator(".studio"),
      btn = (n) =>
        r
          .getByRole("button", { name: n, exact: true })
          .or(r.getByRole("tab", { name: n, exact: true }))
          .first()
          .click(),
      fill = (name, t) => r.getByLabel(name, { exact: true }).fill(t);
    const requests = [],
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (resp) => {
      if (resp.url().includes("/api/assistant")) requests.push(resp);
    });
    p.setDefaultTimeout(10000);
    const submit = async (name, count = 1) => {
      const start = requests.length;
      await btn(name);
      for (let i = 0; i < count; i++) {
        const end = Date.now() + 70000;
        while (requests.length <= start + i && Date.now() < end) {
          if (await r.locator("[role=alert]").count())
            throw Error(await r.locator("[role=alert]").innerText());
          await p.waitForTimeout(80);
        }
        const resp = requests[start + i];
        if (!resp?.ok())
          throw Error(
            resp ? resp.status() + " " + (await resp.text()) : "No request",
          );
        assert.equal(
          resp.headers()["x-tangerine-model"],
          "openai/gpt-oss-120b",
        );
        const text = await resp.text();
        console.log(id, resp.status(), text.length, text.slice(0, 105));
        assert.ok(text.trim());
      }
      await r.locator("fieldset:not([disabled])").waitFor({ timeout: 60000 });
      assert.equal(
        await r.locator("[role=alert]").count(),
        0,
        await r.innerText(),
      );
    };
    try {
      await p.goto(base + (process.env.STANDALONE ? "/" : "/apps/" + id));
      await r.locator("fieldset:not([disabled])").waitFor();
      assert.equal(await r.locator("select").inputValue(), "model");
      if (id === "orbit") {
        await fill(
          "Message",
          "Our orchard has 13 rows with 7 trees each. How many trees? Give one sentence.",
        );
        await submit("Send");
        assert.match(await r.locator(".assistant").last().innerText(), /91/);
        await fill(
          "Message",
          "We plant 6 more. Give the new total in one sentence.",
        );
        await submit("Send");
        assert.match(await r.locator(".assistant").last().innerText(), /97/);
      } else if (id === "forge") {
        await btn("Editor");
        await fill(
          "Edit source",
          "export function double(n) { return n * 2; }",
        );
        await r
          .locator(".agentPane textarea")
          .fill(
            "Keep double unchanged and add an exported function triple(n) that returns n * 3.",
          );
        await submit("Generate patch");
        await btn("Apply");
        await btn("Editor");
        const source = await r.locator(".codeInput").inputValue();
        assert.match(source, /double/);
        assert.match(source, /triple/);
        assert.match(source, /n\s*\*\s*3/);
        await btn("Source");
      } else if (id === "canvas") {
        await fill(
          "Design prompt",
          "Replace this with a minimal dark festival poster. Use a large h1 reading Lunar Picnic, gold accents, and a date of June 14. Keep HTML under 250 words.",
        );
        await submit("Generate");
        const frame = p.frameLocator("iframe");
        assert.match(await frame.locator("h1").innerText(), /Lunar Picnic/i);
        assert.match(await frame.locator("body").innerText(), /14/);
        await btn("HTML");
        assert.match(await r.locator(".codeInput").inputValue(), /<style/i);
        await btn("Preview");
      } else if (id === "atlas") {
        await btn("Source");
        await r.locator("[name=title]").fill("Project Citrine");
        await r
          .locator("[name=body]")
          .fill("Citrine has 37 pilot partners in Helsinki.");
        await btn("Save source");
        await fill(
          "Question",
          "How many pilot partners does Citrine have and in what city? Include the source citation.",
        );
        await submit("Ask");
        assert.match(await r.locator(".result").innerText(), /37/);
        await btn("[4]");
        assert.match(await r.locator(".quote").innerText(), /Helsinki/);
      } else if (id === "prism") {
        await fill(
          "Shared prompt",
          "Launch a bicycle light called Firefly. Include the product name.",
        );
        await fill("Instructions A", "Write a slogan of at most eight words.");
        await fill(
          "Instructions B",
          "Write a short three sentence story about a rider at dusk.",
        );
        await submit("Run both", 2);
        const outputs = await r.locator(".variants p").allInnerTexts();
        assert.equal(outputs.length, 2);
        outputs.forEach((x) => assert.match(x, /firefly/i));
        assert.notEqual(...outputs);
        await btn("Choose");
        await r.locator("summary").click();
        assert.ok((await r.locator(".saved").innerText()).includes(outputs[0]));
      } else {
        await btn("Edit");
        await fill(
          "Review source",
          "function total(price, quantity) {\n  return price + quantitty;\n}",
        );
        await submit("Review code");
        assert.match(
          await r.locator(".issues").innerText(),
          /quantitt?y|undefined|typo/i,
        );
        await r.getByTitle("Inspect line 2").click();
        await btn("Resolve");
        await btn("Resolved");
        assert.ok(await r.locator(".finding").count());
      }
      assert.deepEqual(errors, []);
      await r.screenshot({
        path: dir + "/" + id + ".png",
        style: "header{visibility:hidden!important}",
      });
      results.push({ id, requests: requests.length, ok: true });
    } catch (e) {
      console.error(id, e.message.slice(0, 500));
      results.push({ id, ok: false });
      process.exitCode = 1;
    } finally {
      await p.close();
    }
  }
} finally {
  await b.close();
  console.log(results);
  fs.writeFileSync(dir + "/results.json", JSON.stringify(results));
}
