import { defineConfig } from "vite";
import { install, status } from "./src/studio/assistant.js";
import apps from "./src/studio/apps.json" with { type: "json" };

function studio(server) {
  status(server);
  for (const app of apps) install(server, app, "/api/assistant/" + app.id);
}

export default defineConfig({
  plugins: [
    {
      name: "tangerine-studio",
      configureServer: studio,
      configurePreviewServer: studio,
    },
  ],
});
