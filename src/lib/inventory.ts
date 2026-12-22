import {inventory} from "./parse-stock";
import {STOCK_CSV_URL} from "astro:env/server";
import local from "../../stok-laptop.csv?raw";
import {site} from "@/config/site";

export async function loadStock(){
  if(!STOCK_CSV_URL)return inventory(local);
  const url=new URL(STOCK_CSV_URL);
  if(url.origin!=="https://docs.google.com"||!/^\/spreadsheets\/d\/e\/[\w-]+\/pub$/.test(url.pathname)||url.searchParams.get("output")!=="csv")throw Error("Stock URL");
  const edge=(globalThis as unknown as {caches?:{default?:Cache}}).caches?.default;
  const key=new Request(site.url+"/api/laptops/?sheet="+encodeURIComponent(url.pathname+url.search));
  const cached=await edge?.match(key).catch(()=>undefined);
  if(cached){try{return inventory(await cached.text())}catch{ /* Refresh an unreadable cache entry. */ }}
  const res=await fetch(url.href,{signal:AbortSignal.timeout(5500)});
  if(!res.ok) throw Error("Stock offline");
  const text=await res.text();
  const items=inventory(text);
  await edge?.put(key,new Response(text,{headers:{"Cache-Control":"public,max-age=60"}})).catch(()=>{});
  return items;
}
