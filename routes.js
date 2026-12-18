import { chromium } from "playwright";
import fs from "node:fs";
const data = JSON.parse(fs.readFileSync("src/catalog.json"));
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
let errors = [];
p.on("pageerror", (e) => errors.push(e.message));
try {
  await p.goto((process.env.SITE || "http://localhost:5180") + "/components");
  await p.waitForSelector(".tile");
  for (const item of data) {
    const result = await p.evaluate(async ({ id, cat, title }) => {
      history.pushState(
        null,
        "",
        "/" +
          (cat === "AI" ? "ai" : cat === "Blocks" ? "blocks" : "components") +
          "/" +
          id,
      );
      window.dispatchEvent(new Event("popstate"));
      await new Promise((r) =>
        requestAnimationFrame(() => requestAnimationFrame(r)),
      );
      const el = document.querySelector(".viewport .stage > div");
      return [
        document.querySelector("h1")?.textContent === title,
        el?.classList.contains("f-" + id),
        document.body.scrollWidth <= innerWidth,
        Array.from(document.querySelectorAll(".snippet pre")).some((el) =>
          el.textContent.includes("export default function Example"),
        ),
      ];
    }, item);
    if (result.includes(false)) errors.push([item.title, result]);
  }
  console.log(data.length, "pages", errors);
  if (errors.length) process.exitCode = 1;
} finally {
  await b.close();
}
