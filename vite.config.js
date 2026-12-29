
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { copyFileSync } from "node:fs";
import { fileURLToPath, URL } from "node:url";

// GitHub Pages serves 404.html for unknown paths. Making it a copy of the app
// means refreshing or sharing a /projects/... link still works.
const githubPagesFallback = {
  name: "github-pages-fallback",
  apply: "build",
  closeBundle() {
    copyFileSync("dist/index.html", "dist/404.html");
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss(), githubPagesFallback],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
