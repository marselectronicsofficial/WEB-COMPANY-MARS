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
 const google=html.match(/data-ga="([^"]+)"/)?.[1];
 if(google && !html.includes('content="noindex, follow"')){
  const head=html.split("</head>")[0];
  assert.equal(head.match(/<script[^>]*>/)?.[0].includes('src="/google-consent.js"'),true,page);
  assert.equal(html.split('src="/google-consent.js"').length,2,page);
  assert.ok(head.includes('data-google="'+google+'"'),page);
  assert.ok(!head.includes('src="https://www.googletagmanager.com/'),page);
  if(/^(?:permintaan-servis|cek-status|laptop|korporat|en\/(?:request-service|check-status|laptops|corporate))\//.test(page))
    assert.ok(head.includes('data-isolate="yes"'),page);
 }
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

const {measurementFrame}=await import('../src/metrics-frame.js');
const frame=measurementFrame();
assert.equal(frame.headers.get('X-Frame-Options'),'SAMEORIGIN');
assert.equal(frame.headers.get('X-Robots-Tag'),'noindex, nofollow');
assert.equal(frame.headers.get('Referrer-Policy'),'no-referrer');
assert.equal(frame.headers.get('Cache-Control'),'no-store, no-transform');
assert.doesNotMatch(frame.headers.get('Content-Security-Policy'), /cloudflareinsights/);
const policy=frame.headers.get('Content-Security-Policy');
assert.match(policy,/frame-ancestors 'self'/);
assert.doesNotMatch(policy,/unsafe-inline|unsafe-eval/);
assert.match(header[0],/frame-ancestors 'none'/);
assert.doesNotMatch(await frame.text(),/googletagmanager|wa\.me|<form/);
console.log("PASS analytics frame isolation policy");

const {isTagPreview,previewPolicy}=await import('../src/transport.js');
const home='https://marselectronics.co.id/';
const preview='?gtm_debug=1234567890123';
const testPreview=(path,referer='https://tagassistant.google.com/')=>
  isTagPreview(new Request(home+path,{headers:{referer}}));
assert.ok(testPreview(preview) && testPreview('en/'+preview) && testPreview(preview,home+preview));
assert.ok(!testPreview(preview,'https://tagassistant.google.com.example.org/'));
for(const path of ['',preview+'&q=test','?gtm_debug=x','permintaan-servis/'+preview,'metrics-frame/'+preview])
  assert.equal(testPreview(path),false);
const debugPolicy=previewPolicy(header[0]);
assert.match(debugPolicy,/script-src 'self' https:\/\/tagmanager\.google\.com/);
assert.match(debugPolicy,/frame-ancestors 'none'/);
assert.doesNotMatch(debugPolicy,/unsafe-inline|unsafe-eval/);
console.log('PASS Tag Assistant preview scope and CSP');

// Exercise the production bootstrap without contacting Google.
const {runInNewContext}=await import('node:vm');
const bootstrap=await readFile(root+'/google-consent.js','utf8');
function simulate({saved=null,isolated=false,search='',navigator={}}={}) {
  const scripts=[];
  const context={
    navigator,location:new URL(home+search),addEventListener(){},
    localStorage:{getItem:()=>saved},
    document:{
      currentScript:{dataset:{google:'GTM-TEST'},hasAttribute:()=>isolated},
      referrer:'',addEventListener(){},createElement:()=>({}),
      head:{appendChild:tag=>scripts.push(tag.src)}
    }
  };
  context.window=context;
  runInNewContext(bootstrap,context);
  const layer=context.dataLayer;
  assert.equal(layer[0][1],'default');
  for(const key of ['analytics_storage','ad_storage','ad_user_data','ad_personalization'])
    assert.equal(layer[0][2][key],'denied');
  return {scripts,layer};
}
for(const options of [{},{search:preview},{saved:'ga'}]){
  const {scripts,layer}=simulate(options);
  assert.deepEqual(scripts,['https://www.googletagmanager.com/gtm.js?id=GTM-TEST']);
  const updates=layer.filter(item=>item[1]==='update');
  assert.equal(updates.length,options.saved?1:0);
  if(options.saved){
    assert.equal(updates[0][2].analytics_storage,'granted');
    for(const key of ['ad_storage','ad_user_data','ad_personalization']) assert.equal(updates[0][2][key],'denied');
  }
}
for(const options of [{saved:'off'},{saved:'clarity'},{isolated:true},{search:'?item=private'},
    {navigator:{doNotTrack:'1'}},{navigator:{globalPrivacyControl:true},saved:'ga'}])
  assert.equal(simulate(options).scripts.length,0);
console.log('PASS consent defaults, single GTM load, opt-outs and isolated pages');

for(const path of ['korporat','en/corporate']){
 const html=await readFile(root+'/'+path+'/index.html','utf8');
 const quote=html.match(/<form[^>]*data-quotation[\s\S]*?<\/form>/)?.[0];
 assert.ok(quote && quote.includes('data-quote-review') && quote.includes('data-quote-link'));
 assert.doesNotMatch(quote,/<(?:input|textarea)\b[^>]*\sname=/i);
 assert.match(html,/data-quote-fallback[^>]+href="https:\/\/wa\.me\//);
 assert.match(html,/id="quotation"/);
}
console.log("PASS corporate quote, local drafts and WhatsApp fallback");
