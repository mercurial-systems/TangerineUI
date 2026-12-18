import { defineConfig } from "vite";
import config from "./config.json" with { type: "json" };
import { install, status } from "./assistant.js";
const attach = (server) => {
  status(server);
  install(server, config);
};
export default defineConfig({
  plugins: [
    {
      name: "assistant",
      configureServer: attach,
      configurePreviewServer: attach,
    },
  ],
});
