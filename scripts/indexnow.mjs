/**
 * Tell Bing (and through it ChatGPT search / Copilot), Yandex, Seznam and Naver
 * that pages changed. Run after each deploy:  npm run indexnow
 * The key file public/1224f47787242f7617e590b869b7d187.txt must be live on the domain first.
 */
const host = "marselectronics.co.id";
const key = "1224f47787242f7617e590b869b7d187";

const res = await fetch(`https://${host}/sitemap.xml`);
if (!res.ok) throw new Error(`Sitemap not reachable: ${res.status}`);
const xml = await res.text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const ping = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(`IndexNow: ${ping.status} ${ping.statusText} for ${urlList.length} URLs`);
