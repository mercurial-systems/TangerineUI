import { readFileSync, writeFileSync } from "node:fs";
import { zipSync } from "fflate";
import { packageApps } from "./package-apps.js";
import catalog from "./src/catalog.json" with { type: "json" };

const files = {
  LICENSE: readFileSync("LICENSE"),
  "README.md": readFileSync("README.md"),
};
for (const { name } of catalog) {
  files[name + ".jsx"] = readFileSync("src/kit/" + name + ".jsx");
}
packageApps(files);
writeFileSync("public/LICENSE.txt", files.LICENSE);
writeFileSync("public/tangerine.zip", zipSync(files));
