import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { googleRating } from "../src/lib/google-rating.ts";

const origin = "https://marselectronics.co.id";
const headers = { "Sec-Fetch-Site": "same-origin", "X-Mars-Rating": "1" };
const path = "/api/google-rating/";
const req = new Request(origin + path, { headers });
const fallback = { rating: 4.6, count: 61 };
const settings = {
  fallback, origin, placeId: "sample", apiKey: "test-only",
  limiter: { limit: async () => ({ success: true }) }
};
const check = async (response, expected = { ...fallback, live: false }) => {
  assert.match(response.headers.get("Cache-Control"), /no-store/);
  assert.deepEqual(await response.json(), expected);
};
let calls = 0;
const ok = async (url, init) => {
  calls++;
  assert.equal(url, "https://places.googleapis.com/v1/places/sample");
  assert.deepEqual(init.headers, { "X-Goog-Api-Key": "test-only", "X-Goog-FieldMask": "rating,userRatingCount" });
  return Response.json({rating: 4.8, userRatingCount: 101, other: "omit"});
};
for (const overrides of [
  { apiKey: "" }, { placeId: "" }, { limiter: undefined },
  { limiter: { limit: async () => ({success: false}) } },
  { limiter: { limit: async () => { throw Error(); } } }
]) await check(await googleRating(req, { ...settings, ...overrides }, ok));
for (const request of [
  new Request(origin + path), new Request("https://preview.example" + path, {headers}),
  new Request(origin + path, {headers: {...headers, "Sec-Fetch-Site": "cross-site"}})
]) await check(await googleRating(request, settings, ok));
assert.equal(calls, 0);
for (const lookup of [
  async () => { throw Error("timeout"); },
  async () => new Response(null, { status: 429 }),
  async () => new Response("not JSON"),
  async () => Response.json({ rating: 6, userRatingCount: 123 }),
  async () => Response.json({ rating: 4, userRatingCount: -1 })
]) await check(await googleRating(req, settings, lookup));
await check(await googleRating(req, settings, ok), { rating: 4.8, count: 101, live: true });
assert.equal(calls, 1);
const config = JSON.parse(await readFile("dist/server/wrangler.json","utf8"));
assert.ok(config.ratelimits.some(binding => binding.name === "RATING_LIMIT"));
assert.equal(config.vars.GOOGLE_PLACE_ID, "ChIJE-pwgy3raS4R2MFSypkugvM");
for (const page of ["", "en/", "portofolio/", "en/portfolio/"]) {
  const html = await readFile("dist/client/" + page + "index.html","utf8");
  assert.equal(html.split('href="https://g.page/r/CdjBUsqZLoLzEAI/review"').length, 2, page);
  assert.match(html, /href="https:\/\/maps\.app\.goo\.gl\//);
  assert.match(html, /data-gr-note/);
  assert.match(html, /translate="no"[^>]*>Google Maps/);
  assert.doesNotMatch(html, /GOOGLE_PLACES_API_KEY/);
}
console.log("PASS Google ratings, no-store, fallbacks, quota guard and ID/EN review links");
