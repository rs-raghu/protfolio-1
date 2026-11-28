import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";
import { cpSync } from "node:fs";

export default defineConfig({
  base: "./",
  plugins: [
    tailwind(),
    {
      name: "legacy-portfolio-assets",
      closeBundle() {
        for (const path of [
          "raghuos.html",
          "assets",
          "JS/app.js",
          "CSS/style.css",
        ]) {
          cpSync(path, "dist/" + path, { recursive: true });
        }
      },
    },
  ],
});
