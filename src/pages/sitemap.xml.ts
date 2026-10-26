import type { APIRoute } from "astro";
import { site } from "@/config/site";
import { href, pageKeys } from "@/i18n/routes";
import { locales } from "@/i18n";

export const prerender = true;

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = pageKeys.flatMap((page) =>
    (["id", "en"] as const).map((lang) => {
      const loc = new URL(href(page, lang), site.url).href;
      const alts = (["id", "en"] as const)
        .map((l) => `<xhtml:link rel="alternate" hreflang="${locales[l].hreflang}" href="${new URL(href(page, l), site.url).href}"/>`)
        .join("");
      const xDefault = `<xhtml:link rel="alternate" hreflang="x-default" href="${new URL(href(page, "id"), site.url).href}"/>`;
      const priority = page === "home" ? "1.0" : page === "services" || page === "corporate" ? "0.8" : "0.6";
      return `<url><loc>${loc}</loc><lastmod>${lastmod}</lastmod><priority>${priority}</priority>${alts}${xDefault}</url>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join("")}</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
