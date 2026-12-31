import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import { site } from "@/config/site";
import { googleRating } from "@/lib/google-rating";

export const prerender = false;

export const GET: APIRoute = ({ request }) => googleRating(request, {
  fallback: site.googleReviews,
  origin: site.url,
  apiKey: env.GOOGLE_PLACES_API_KEY,
  placeId: env.GOOGLE_PLACE_ID,
  limiter: env.RATING_LIMIT,
});
