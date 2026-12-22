import sharp from "sharp";
import { readFile, mkdir } from "node:fs/promises";
import {resolve} from "node:path";
const root=resolve("dist/client");
const fontfile=resolve("node_modules/@fontsource-variable/onest/files/onest-latin-wght-normal.woff2");
const escape=s=>s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const typeset=(str,size,color,width=1040)=>sharp({text:{text:'<span foreground="'+color+'">'+escape(str)+'</span>',font:"Onest Bold "+size,fontfile,width,rgba:true,wrap:"word-char",spacing:8}}).png().toBuffer({resolveWithObject:true});
export async function socialCards(){
 const xml=await readFile(root+"/sitemap.xml","utf8");
 await mkdir(root+"/social",{recursive:true});
 const logo=await sharp("public/brand/logo-horizontal-light.png").resize(234).png().toBuffer();
 const image=await sharp("public/images/board.webp").resize(1200,630).modulate({brightness:0.7}).png().toBuffer();
 const shade=Buffer.from('<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g"><stop stop-color="#041a35"/><stop offset=".68" stop-color="#061f3c" stop-opacity=".95"/><stop offset="1" stop-color="#061e3d" stop-opacity=".43"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/><path stroke="#39c6fa" stroke-width="6" d="M68 176H150"/></svg>');
 const base=await sharp(image).composite([{input:shade},{input:logo,top:55,left:68}]).png().toBuffer();
 const address=await typeset("marselectronics.co.id",33,"#70d9ff");
 const city=await typeset("CILODONG  /  DEPOK",23,"#ffffff");
 for(const [,url] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)){
  const path=new URL(url).pathname;
  const html=await readFile(root+path+"index.html","utf8");
  const file=new URL(html.match(/property="og:image" content="([^"]+)"/)[1]).pathname;
  if(!/^\/social\/[a-z0-9-]+\.png$/.test(file))throw Error(file);
  const raw=JSON.parse(html.match(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)[1])["@graph"].find(n=>n["@type"]==="WebPage").name;
  const text=raw.replace(/^Mars Electronics \| /,"").replace(/ \| Mars Electronics.*$/,"");
  let headline;
  for(let size=70;size>=32;size-=3){
   headline=await typeset(text,size,"#ffffff",930);
   if(headline.info.height<=260)break;
  }
  if(!headline || headline.info.height>260)throw Error(text);
  await sharp(base).composite([{input:headline.data,left:68,top:Math.round(340-headline.info.height/2)},{input:address.data,left:68,top:531},{input:city.data,top:537,left:1132-city.info.width}]).png({palette:true,effort:2}).toFile(root+file);
 }
}
