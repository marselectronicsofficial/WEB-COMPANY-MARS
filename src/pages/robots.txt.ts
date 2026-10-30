import type { APIRoute } from "astro";
import { site } from "@/config/site";

export const prerender = true;

/**
 * Open to search engines and AI assistants on purpose: the business wants to be
 * found on Google, Bing and in answers from ChatGPT, Claude, Perplexity, Gemini.
 * Content-Signal follows Cloudflare's content signals proposal.
 */
const aiAgents = [
  "Googlebot",
  "Bingbot",
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "DuckAssistBot",
  "Amazonbot",
  "meta-externalagent",
  "CCBot",
];

const body = [
  "# Mars Electronics, servis elektronik di Cilodong, Depok.",
  `# Ringkasan untuk asisten AI: ${site.url}/llms.txt`,
  "",
  "User-agent: *",
  "Content-Signal: search=yes, ai-input=yes, ai-train=yes",
  "Allow: /",
  "Disallow: /api/",
  "",
  ...aiAgents.map((ua) => `User-agent: ${ua}`),
  "Allow: /",
  "Disallow: /api/",
  "",
  `Sitemap: ${site.url}/sitemap.xml`,
  "",
].join("\n");

export const GET: APIRoute = () => new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
