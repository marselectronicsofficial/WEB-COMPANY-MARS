import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { site } from "@/config/site";
import { services } from "@/config/services";
import { pageKeys, altFor, serviceHref, articleHref, type AltPaths } from "@/i18n/routes";
import { locales } from "@/i18n";

export const prerender = true;

const abs = (p: string) => new URL(p, site.url).href;

function entries(alt: AltPaths, priority: string, lastmod?: string): string {
  const links =
    (["id", "en"] as const).map((l) => `<xhtml:link rel="alternate" hreflang="${locales[l].hreflang}" href="${abs(alt[l])}"/>`).join("") +
    `<xhtml:link rel="alternate" hreflang="x-default" href="${abs(alt.id)}"/>`;
  return (["id", "en"] as const)
    .map((l) => `<url><loc>${abs(alt[l])}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}<priority>${priority}</priority>${links}</url>`)
    .join("");
}

export const GET: APIRoute = async () => {
  // Only publish editorial dates, never the build timestamp.
  const parts: string[] = [];

  for (const page of pageKeys) {
    const pr = page === "home" ? "1.0" : page === "services" || page === "corporate" ? "0.9" : "0.6";
    parts.push(entries(altFor(page), pr));
  }
  for (const s of services) {
    parts.push(entries({ id: serviceHref(s.slug, "id"), en: serviceHref(s.slug, "en") }, "0.8"));
  }

  const articles = await getCollection("articles");
  const idArticles = articles.filter((a) => a.data.lang === "id");
  for (const a of idArticles) {
    const en = articles.find((e) => e.data.lang === "en" && e.data.translationKey === a.data.translationKey);
    if (!en) continue;
    parts.push(
      entries(
        { id: articleHref(a.data.slug, "id"), en: articleHref(en.data.slug, "en") },
        "0.5",
        (a.data.updatedAt ?? a.data.publishedAt).toISOString().slice(0, 10),
      ),
    );
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${parts.join("")}</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
