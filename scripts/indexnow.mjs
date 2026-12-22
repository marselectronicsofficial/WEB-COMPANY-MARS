// Explicit notification after deployment. Never triggered by build.
import assert from 'node:assert/strict';
const host="marselectronics.co.id",origin="https://"+host;
const key="1224f47787242f7617e590b869b7d187";
const keyLocation=origin+"/"+key+".txt";
async function read(url) {
 const res=await fetch(url,{redirect:"error",signal:AbortSignal.timeout(15000)});
 assert.ok(res.ok,"HTTP "+res.status+" "+url);
 return res.text();
}
assert.equal((await read(keyLocation)).trim(),key,"Check public IndexNow key");
const home=await read(origin+"/");
assert.ok(home.includes(origin+"/social/home.png") && home.includes("instagram.com/marselectronics.official/"),"Deploy V7 before notifying search engines");
const xml=await read(origin+"/sitemap.xml");
const urlList=[...new Set(Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g),m=>m[1]))];
assert.ok(urlList.length && urlList.length<=10000 && urlList.every(u=>u.startsWith(origin+"/")&&new URL(u).origin===origin));
const ping=await fetch("https://api.indexnow.org/indexnow",{
 method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({host,key,keyLocation,urlList}),signal:AbortSignal.timeout(20000)
});
assert.ok(ping.ok,"IndexNow HTTP "+ping.status);
console.log("IndexNow HTTP "+ping.status+" for "+urlList.length+" URLs. Indexing is not guaranteed.");
