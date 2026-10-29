import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * Tips & guides. One markdown file per language per article:
 *   src/content/articles/id/<slug>.md
 *   src/content/articles/en/<slug>.md
 * `translationKey` links the two language versions together.
 */
const articles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    lang: z.enum(["id", "en"]),
    slug: z.string(),
    translationKey: z.string(),
    category: z.string(),
    service: z.string().optional(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    /** Optional Q&A shown under the article and emitted as FAQPage (AEO). */
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    readingMinutes: z.number().int().positive(),
  }),
});

export const collections = { articles };
