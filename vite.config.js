import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { profile } from "./src/data/profile.js";

// Pages listed in the sitemap.
const ROUTES = ["/", "/quick", "/about", "/work", "/gallery"];

// Fills in the site's address for the share card, and writes robots.txt and sitemap.xml.
// The address comes from profile.siteUrl, or from Vercel's own production address when that is empty.
function siteMeta() {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const site = (profile.siteUrl || (vercelHost ? `https://${vercelHost}` : "")).replace(/\/$/, "");

  return {
    name: "site-meta",
    transformIndexHtml: (html) => html.replaceAll("__SITE_URL__", site),
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ""}`,
      });
      if (!site) return; // a sitemap needs full addresses
      const today = new Date().toISOString().slice(0, 10);
      const urls = ROUTES.map((r) => `  <url><loc>${site}${r}</loc><lastmod>${today}</lastmod></url>`).join("\n");
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), siteMeta()],
});
