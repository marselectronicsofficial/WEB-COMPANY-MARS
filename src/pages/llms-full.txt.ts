import type { APIRoute } from "astro";
import { buildLlms } from "@/lib/llms";

export const prerender = true;

export const GET: APIRoute = async () =>
  new Response(await buildLlms(true), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
