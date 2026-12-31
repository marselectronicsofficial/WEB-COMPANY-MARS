import {readFile} from "node:fs/promises";
import assert from "node:assert/strict";
import sharp from "sharp";
const live=process.argv.includes("--live");
const origin="https://marselectronics.co.id";
async function load(path,binary=false){
  assert.ok(path.startsWith("/")&&!path.includes("..")&&!path.startsWith("//"));
  if(!live)return readFile("dist/client"+path+(path.endsWith("/")?"index.html":""),binary?undefined:"utf8");
  const res=await fetch(origin+path,{redirect:"error",signal:AbortSignal.timeout(15000)});
  assert.equal(res.status,200,path);
  assert.doesNotMatch(res.headers.get("x-robots-tag")??"",/noindex/i,path);
  return binary?Buffer.from(await res.arrayBuffer()):res.text();
}
const urls=[...(await load("/sitemap.xml")).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.ok(urls.includes(origin+"/"));
assert.equal(new Set(urls).size,urls.length);
const robots=await load("/robots.txt");
for(const agent of ["Googlebot","OAI-SearchBot","PerplexityBot","Bingbot","Claude-SearchBot"])assert.ok(robots.includes("User-agent: "+agent),agent);
assert.ok(robots.includes("Sitemap: "+origin+"/sitemap.xml"));
for(const path of ["/llms.txt","/llms-full.txt"])assert.ok((await load(path)).includes(origin+"/kontak/"));
let imageCount=0;
const titles=new Set(),descs=new Set(),images=new Set(),pairs=new Map(),linked=new Set();
for(const url of urls){
 const u=new URL(url);
 assert.equal(u.origin,origin);
 const html=await load(u.pathname);
 assert.doesNotMatch(html,/marselectonics\.official|17:00:00|17:00 WIB|17\.00 WIB/,url);
 for(const snippet of ['rel="canonical" href="'+url+'"','property="og:url" content="'+url+'"','name="robots" content="index, follow','hreflang="x-default"','hreflang="en"','hreflang="id-ID"'])assert.ok(html.includes(snippet),url+" "+snippet);
 assert.equal((html.match(/<h1\b/g)??[]).length,1,url);
 for(const [tag] of html.matchAll(/<img\b[^>]*>/gi)){
  const alt=tag.match(/\salt\s*=\s*(["'])(.*?)\1/is)?.[2];
  assert.ok(alt?.trim(),url+" missing or blank alt on "+tag.slice(0,120));
  imageCount++;
 }
 const graph=JSON.parse(html.match(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)[1])["@graph"];
 assert.equal(graph.filter(x=>x["@id"]===origin+"/#organization").length,1,url);
 assert.ok(graph.some(x=>x["@type"]==="WebPage"&&x.url===url),url);
 const title=html.match(/<title>(.+?)<\/title>/s)?.[1],desc=html.match(/name="description" content="([^"]+)"/)?.[1];
 assert.ok(title&&desc,url);
 assert.equal((html.match(/<meta name="description"/g)??[]).length,1,url);
 const decoded=desc.replace(/&(?:amp|quot|apos|lt|gt|#\d+|#x[0-9a-f]+);/gi,"_").trim();
 const length=Array.from(decoded).length;
 assert.ok(length>=25 && length<=160, url+" description length "+length+" (expected 25–160)");
 assert.ok(!decoded.endsWith("…"),url+" truncated description");
 for(const attr of ['property="og:description"','name="twitter:description"']){
   assert.ok(html.includes(attr+' content="'+desc+'"'),url+" "+attr);
 }
 if(/^\/(?:artikel|en\/articles)\/.+/.test(u.pathname)){
  const shown=title.replace(/&(?:amp|quot|apos|lt|gt|#\d+|#x[0-9a-f]+);/gi,"_");
  assert.ok(Array.from(shown).length<=60,url+" title longer than 60");
 }
 for(const profile of ["https://www.instagram.com/marselectronics.official/","https://www.tiktok.com/@marselectronics.official","https://www.linkedin.com/company/mars-electronics-official/"])
  assert.ok(graph.filter(x=>x["@id"]===origin+"/#organization").every(x=>x.sameAs.includes(profile)),url+" sameAs "+profile);
 titles.add(title);descs.add(desc);
 const img=html.match(/property="og:image" content="([^"]+)"/)[1];
 assert.ok(img.startsWith(origin+"/social/")&&html.includes('name="twitter:image" content="'+img+'"'),url);
 const meta=await sharp(await load(new URL(img).pathname,true)).metadata();
 assert.deepEqual([meta.width,meta.height],[1200,630]);images.add(img);
 const pair=[...html.matchAll(/rel="alternate" hreflang="(?:id-ID|en)" href="([^"]+)"/g)].map(m=>m[1]);
 assert.ok(pair.includes(url)&&pair.length===2,url);pairs.set(url,pair);
 for(const [,href] of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)){
  const target=new URL(href,url);
  if(target.origin===origin&&target.pathname.endsWith("/")){
   assert.ok(urls.includes(origin+target.pathname),url+" -> "+href);
   if(target.pathname!==u.pathname)linked.add(origin+target.pathname);
  }
 }
}
for(const [url,pair] of pairs)for(const other of pair)assert.ok(pairs.get(other)?.includes(url),other);
for(const set of [titles,descs,images,linked])assert.equal(set.size,urls.length);
console.log(JSON.stringify({mode:live?"live":"local",pages:urls.length,imagesWithAlt:imageCount,titles:titles.size,descriptions:descs.size,images:images.size,linked:linked.size,alternates:pairs.size}));
for(const path of ["/laptop/","/en/laptops/"])assert.ok(urls.includes(origin+path));
