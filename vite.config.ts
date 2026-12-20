import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync } from "node:fs";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "site-title",
      transformIndexHtml(html) {
        const content: unknown = JSON.parse(
          readFileSync(new URL("./src/data/content/website-text.json", import.meta.url), "utf8")
        );
        if (
          !content || typeof content !== "object" || !("header" in content) ||
          !content.header || typeof content.header !== "object" ||
          !("browserTitle" in content.header) || typeof content.header.browserTitle !== "string"
        ) {
          throw new Error("The website browser title must be a string in website-text.json.");
        }
        const title = content.header.browserTitle.replace(/[&<>"']/g, (character) => ({
          "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
        })[character] ?? character);
        return html.replace("%SITE_TITLE%", title);
      },
    },
  ],
});