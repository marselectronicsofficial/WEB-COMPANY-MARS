import {readFile,writeFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";

export const origin="https://marselectronics.co.id";
export function checkedPath(url){
  const path=new URL(url).pathname;
  assert.ok(url===origin+path && /^\/(?:[a-z0-9-]+\/)*$/.test(path),url);
  return path;
}
export async function manifest(){
  const dir="dist/client";
  const xml=await readFile(dir+"/sitemap.xml","utf8");
  const map={};
  for(const [,url] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)){
    const html=await readFile(dir+checkedPath(url)+"index.html","utf8");
    const body=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
    assert.ok(body,url);
    const text=body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,"").replace(/<[^>]*>/g," ").replace(/\s+/g," ");
    const meta=html.match(/<title>.*?<\/title>|<meta name="description"[^>]*>/g);
    map[url]=createHash("sha256").update(JSON.stringify([meta,text])).digest("hex");
  }
  assert.ok(Object.keys(map).length);
  await writeFile(dir+"/search-manifest.json",JSON.stringify(map));
}
export function changes(previous,current){
  const urls=[...new Set([...Object.keys(previous),...Object.keys(current)])];
  urls.forEach(checkedPath);
  return urls.filter(u=>previous[u]!==current[u]);
}
