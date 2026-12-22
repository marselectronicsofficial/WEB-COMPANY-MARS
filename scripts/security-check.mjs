import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {secureLocation} from '../src/transport.js';
const root='dist/client';
const config=JSON.parse(await readFile('dist/server/wrangler.json','utf8'));
assert.equal(config.assets.run_worker_first,true);
const header=(await readFile(root+'/_headers','utf8')).split('\n').filter(x=>x.trim().startsWith('Content-Security-Policy:'));
assert.equal(header.length,1);
const pages=(await readdir(root,{recursive:true})).filter(x=>x.endsWith('.html'));
assert.ok(pages.includes('index.html'));
for(const page of pages){
 const html=await readFile(root+'/'+page,'utf8');
 const csp=html.match(/<meta http-equiv="content-security-policy" content="([^"]+)"/i)?.[1];
 assert.ok(csp,page);
 assert.equal(header[0].trim(),"Content-Security-Policy: "+csp.replace(/;\s*$/,'')+"; frame-ancestors 'none'",page);
}
for(const host of ['marselectronics.co.id','www.marselectronics.co.id']){
 const path=host+'/layanan/?utm_source=demo&item=1';
 for(const method of ['GET','HEAD','POST']){
  const result=secureLocation(new Request('http://'+path,{method}));
  assert.equal(result.status,method==='POST'?308:301);
  assert.equal(result.headers.get('location'),'https://'+path);
 }
 assert.equal(secureLocation(new Request('https://'+path)),null);
}
assert.equal(secureLocation(new Request('http://localhost/')),null);
console.log('PASS',pages.length,'HTML policies, Worker routing, redirects, HTTPS and local preview.');
