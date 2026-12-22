import assert from 'node:assert/strict';
import {sendRequestEmail} from '../src/lib/mail.ts';
import {verifyTurnstile} from '../src/lib/turnstile.ts';
const args={apiKey:'mock',from:'qa@example.org',to:'test@example.org',data:{name:'QA',phone:'628123456789',brandModel:'Laptop',lang:'id',problem:'<test> laptop',email:'customer@example.org',method:'workshop'},categoryLabel:'Laptop',whatsappLink:'https://wa.me/628123456789',siteName:'QA',attachment:{filename:'qa.png',bytes:new Uint8Array([1,2,3]),contentType:'image/png'}};
let mail;
globalThis.fetch=async(url,init)=>{
 assert.equal(url,'https://api.resend.com/emails');
 mail=JSON.parse(init.body);
 return Response.json({id:'mock-message'});
};
for(const lang of ['id','en']){
 args.data.lang=lang;
 assert.equal(await sendRequestEmail(args),true);
 assert.equal(mail.reply_to,args.data.email);
 assert.equal(mail.attachments[0].content,'AQID');
 assert.ok(mail.html.includes('&lt;test&gt;'));
}
globalThis.fetch=async()=>Response.json({});
assert.equal(await sendRequestEmail(args),false);
for(const success of [true,false]){
 globalThis.fetch=async(url,init)=>{
  assert.equal(url,'https://challenges.cloudflare.com/turnstile/v0/siteverify');
  assert.equal(init.body.get('response'),'test-token');
  return Response.json({success});
 };
 assert.equal(await verifyTurnstile('mock','test-token'),success);
}
assert.equal(await verifyTurnstile('mock',''),false);
console.log('OK: mocked mail and Turnstile');
