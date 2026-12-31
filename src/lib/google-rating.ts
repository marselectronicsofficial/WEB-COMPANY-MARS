type Rating = { rating: number; count: number };
type Settings = {
  fallback: Rating;
  origin: string;
  placeId?: string;
  apiKey?: string;
  limiter?: { limit(options: { key: string }): Promise<{ success: boolean }> };
};

export async function googleRating(request: Request, settings: Settings, lookup = fetch) {
  const { fallback, origin, placeId, apiKey, limiter } = settings;
  const result = (value: Rating, live: boolean) => Response.json({
    rating: value.rating, count: value.count, live
  }, { headers: {
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
    "X-Robots-Tag": "noindex"
  } });

  // Previews, cross-site traffic and direct navigations never spend Places quota.
  if (!apiKey || !placeId || !limiter || request.method !== "GET" ||
      new URL(request.url).origin !== origin ||
      request.headers.get("Sec-Fetch-Site") !== "same-origin" ||
      request.headers.get("X-Mars-Rating") !== "1") return result(fallback, false);

  try {
    // One shared bucket per Cloudflare location. Never store the Places response.
    if (!(await limiter.limit({ key: "google-rating" })).success) return result(fallback, false);
    const res = await lookup("https://places.googleapis.com/v1/places/" + encodeURIComponent(placeId), {
      signal: AbortSignal.timeout(5000),
      redirect: "error",
      headers: { "X-Goog-Api-Key": apiKey, "X-Goog-FieldMask": "rating,userRatingCount" }
    });
    if (!res.ok) return result(fallback, false);
    const { rating, userRatingCount: count } = await res.json() as { rating: number; userRatingCount: number };
    if (Number.isFinite(rating) && rating >= 1 && rating <= 5 && Number.isSafeInteger(count) && count > 0)
      return result({ rating, count }, true);
  } catch {
    // A timeout, binding failure or invalid payload leaves the dated manual figures intact.
  }
  return result(fallback, false);
}
