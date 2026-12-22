import type { APIRoute } from "astro";
import { GOOGLE_PLACES_API_KEY, GOOGLE_PLACE_ID } from "astro:env/server";
import { site } from "@/config/site";

export const prerender = false;

/** Twelve hours: keeps Places API calls to a couple per day. */
const TTL = 60 * 60 * 12;

type Rating = { rating: number; count: number; live: boolean };

const json = (body: Rating, maxAge: number) =>
  new Response(JSON.stringify(body), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": `public, max-age=${maxAge}`,
      "X-Content-Type-Options": "nosniff",
    },
  });

const fallback = (): Response =>
  json({ rating: site.googleReviews.rating, count: site.googleReviews.count, live: false }, 3600);

export const GET: APIRoute = async ({ request }) => {
  if (!GOOGLE_PLACES_API_KEY || !GOOGLE_PLACE_ID) return fallback();

  // Cloudflare edge cache, so most visitors never trigger an API call.
  const cache = (globalThis as unknown as { caches?: { default?: Cache } }).caches?.default;
  const key = new Request(new URL("/api/google-rating/", request.url).href);
  const hit = await cache?.match(key).catch(()=>undefined);
  if (hit) return hit;

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(GOOGLE_PLACE_ID)}`, {
      signal: AbortSignal.timeout(5000),
      headers: { "X-Goog-Api-Key": GOOGLE_PLACES_API_KEY, "X-Goog-FieldMask": "rating,userRatingCount" },
    });
    if (!res.ok) return fallback();
    const data = (await res.json()) as { rating?: number; userRatingCount?: number };
    if (typeof data.rating !== "number" || data.rating<1 || data.rating>5 || typeof data.userRatingCount !== "number" || !Number.isSafeInteger(data.userRatingCount) || data.userRatingCount<1) return fallback();

    const out = json({ rating: data.rating, count: data.userRatingCount, live: true }, TTL);
    await cache?.put(key, out.clone()).catch(()=>undefined);
    return out;
  } catch {
    return fallback();
  }
};
