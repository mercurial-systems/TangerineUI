import fs from "node:fs";
import { strToU8, zipSync } from "fflate";
export function packageApps(files) {
  const dir = "src/studio/";
  const text = (f) => fs.readFileSync(dir + f, "utf8");
  const apps = JSON.parse(text("apps.json"));
  fs.mkdirSync("public/apps", { recursive: true });
  for (const app of apps) {
    const project = {
      "config.json": JSON.stringify(app, null, 2),
      "Workspace.jsx": text("Workspace.jsx").replace(
        "../icons.jsx",
        "./icons.jsx",
      ),
      "assistant.js": text("assistant.js"),
      "Page.jsx": text("pages/" + app.id + ".jsx")
        .replace("../shared", "./shared")
        .replace("../../icons.jsx", "./icons.jsx"),
      "icons.jsx": fs.readFileSync("src/icons.jsx", "utf8"),
      "system.jsx": text("system.jsx"),
      "shared.jsx": text("shared.jsx").replace("../icons.jsx", "./icons.jsx"),
      "workspace.css": text("workspace.css"),
      "vite.config.js": text("server.js"),
      LICENSE: fs.readFileSync("LICENSE", "utf8"),
      "index.html": `<!doctype html><html lang="en"><head><meta charset="utf-8"/><title>${app.title}</title><meta name="viewport" content="width=device-width, initial-scale=1"/></head><body style="background:#080809;margin:1.5vw auto;max-width:1440px;padding:12px"><div id="root"></div><script type="module" src="/main.jsx"></script></body></html>`,
      "main.jsx": `import React from "react"
import {createRoot} from "react-dom/client"
import Workspace from "./Workspace"
import Page from "./Page"
import app from "./config.json"
createRoot(document.getElementById("root")).render(<Workspace app={app} Page={Page} standalone />)`,
      "package.json": JSON.stringify(
        {
          private: true,
          type: "module",
          name: "tangerine-" + app.id,
          scripts: {
            dev: "vite",
            build: "vite build",
            preview: "vite preview",
          },
          dependencies: {
            react: "^19.0.0",
            "react-dom": "^19.0.0",
            vite: "^8.0.0",
          },
        },
        null,
        2,
      ),
      "README.md": `# ${app.title}

${app.summary}

Use Node 22.12+ and run npm install then npm run dev. Set GROQ_API_KEY in the server shell before starting to use Groq-hosted GPT-OSS 120B. You can obtain a key at https://console.groq.com/keys. Never put keys in the client bundle. With no credentials the app offers sample mode. Live requests send input to the configured provider. Data persists in this browser's local storage. Clear site data to remove it.

## Optional live model

Set MODEL_URL to a trusted full chat completions endpoint, MODEL_ID to your chosen model and MODEL_KEY to its API key in the server shell environment before running npm run dev. Never prefix these secrets with VITE_. Select Live model to send your inputs to that provider. Model use can incur charges. The server accepts OpenAI-compatible streaming text responses and ordinary JSON completions.

Run npm run build then npm run preview for local production bundle testing. Both Vite commands mount the server handler in vite.config.js. Static assets alone do not include the API. This single-user starter is for local use. Add authentication, quotas, secure storage and a production API server before hosting it publicly. No approvals send external messages.
`,
      ".gitignore": "node_modules\ndist\n.env*",
    };
    const zip = {};
    for (const [key, value] of Object.entries(project)) {
      zip[key] = strToU8(value);
      files["apps/" + app.id + "/" + key] = zip[key];
    }
    fs.writeFileSync("public/apps/" + app.id + ".zip", zipSync(zip));
  }
  fs.writeFileSync(
    "tangerine-ai-apps.zip",
    zipSync(
      Object.fromEntries(
        Object.entries(files).filter(([path]) => path.startsWith("apps/")),
      ),
    ),
  );
}
