import {readFileSync, existsSync} from 'node:fs';
import {parseEnv} from 'node:util';
import {inventory} from '../src/lib/parse-stock.ts';
const vars={};
for(const filename of ['.env','.dev.vars','.env.production']){
 if(existsSync(filename)) Object.assign(vars,parseEnv(readFileSync(filename,'utf8')));
}
Object.assign(vars,process.env);
const has=k=>Boolean(vars[k]?.trim());
const units=inventory(readFileSync('stok-laptop.csv','utf8'));
const issues=[];
const site=readFileSync("src/config/site.ts","utf8");
const number=site.match(/whatsapp:\s*"(\d+)"/)?.[1];
const display=site.match(/phoneDisplay:\s*"([^"]+)"/)?.[1]?.replace(/\D/g,"").replace(/^0/,"62");
if(!number || !/^62[1-9]\d{7,12}$/.test(number) || number!==display)issues.push("WhatsApp");
const status=(name,ok)=>console.log(name,ok?'terdeteksi':'belum terdeteksi');
console.log('Pemeriksaan lokal. Nilai rahasia dan konfigurasi Worker jarak jauh tidak dibaca dari akun.');
console.log(issues.length?'Periksa nomor WhatsApp':'Nomor WhatsApp konsisten. Uji penerimaan pesan tetap diperlukan.');
status('Ulasan langsung',has('GOOGLE_PLACE_ID')&&has('GOOGLE_PLACES_API_KEY'));
status('Verifikasi Google via meta',has('PUBLIC_GOOGLE_SITE_VERIFICATION'));
status('Verifikasi Bing via meta',has('PUBLIC_BING_SITE_VERIFICATION'));
if(has('STOCK_CSV_URL')){
 const url=URL.parse(vars.STOCK_CSV_URL);
 if(url?.origin!=='https://docs.google.com'||!/^\/spreadsheets\/d\/e\/[\w-]+\/pub$/.test(url.pathname)||url.searchParams.get('output')!=='csv'){
  console.error('Periksa format STOCK_CSV_URL');process.exitCode=1;
 }else console.log('URL lembar stok terdeteksi. Periksa API setelah rilis.');
}else console.log('Unit CSV lokal',units.length);
if(issues.length)process.exitCode=1;
