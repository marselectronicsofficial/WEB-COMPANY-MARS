import {readFile,writeFile} from 'node:fs/promises';
import {isDeepStrictEqual} from 'node:util';
import {changes} from './search-manifest.mjs';
import assert from 'node:assert/strict';
const host="marselectronics.co.id",origin="https://"+host;
const key="1224f47787242f7617e590b869b7d187";
const keyLocation=origin+"/"+key+".txt";
async function read(url) {
 const res=await fetch(url,{redirect:"error",signal:AbortSignal.timeout(15000)});
 assert.ok(res.ok,"HTTP "+res.status+" "+url);
 return res.text();
}
const published=origin+"/search-manifest.json";
const snapshot="dist/indexnow-before.json";
if(process.argv.includes("--before")){
  let before=null;
  try {
    const res=await fetch(published,{redirect:"error",signal:AbortSignal.timeout(12000)});
    if(res.ok)before=await res.json();
    else if(res.status===404)before={};
  }catch {console.warn("No baseline. Skipping automatic submission for this release.");}
  await writeFile(snapshot,JSON.stringify(before));
  process.exit(0);
}
assert.equal((await read(keyLocation)).trim(),key,"Check public IndexNow key");
const home=await read(origin+"/");
assert.ok(home.includes(origin+"/social/home.png") && home.includes("instagram.com/marselectronics.official/"),"Deploy V7 before notifying search engines");
const xml=await read(origin+"/sitemap.xml");
let urlList=[...new Set(Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g),m=>m[1]))];
assert.ok(urlList.length && urlList.length<=10000 && urlList.every(u=>u.startsWith(origin+"/")&&new URL(u).origin===origin));
if(process.argv.includes("--changed")){
  const before=JSON.parse(await readFile(snapshot,"utf8"));
  if(!before)process.exit(0);
  const local=JSON.parse(await readFile("dist/client/search-manifest.json","utf8"));
  const live=JSON.parse(await read(published));
  assert.ok(isDeepStrictEqual(local,live),"Release not yet visible. Retry npm run indexnow:changed later.");
  assert.deepEqual(Object.keys(live).sort(),urlList.slice().sort());
  urlList=changes(before,live);
  if(!urlList.length){console.log("No content changes.");process.exit(0);}
}
assert.ok(urlList.length<=10000);
const ping=await fetch("https://api.indexnow.org/indexnow",{
 method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({host,key,keyLocation,urlList}),signal:AbortSignal.timeout(20000)
});
assert.ok(ping.ok,"IndexNow HTTP "+ping.status);
console.log("IndexNow HTTP "+ping.status+" for "+urlList.length+" URLs. Indexing is not guaranteed.");
