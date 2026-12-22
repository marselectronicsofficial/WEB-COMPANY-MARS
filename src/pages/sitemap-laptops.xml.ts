import type { APIRoute } from "astro";
import { href } from "@/i18n/routes";
import { site } from "@/config/site";
import { loadStock } from "@/lib/inventory";
export const prerender=false;
export const GET:APIRoute=async()=>{
  try{
    const stock=await loadStock();
    const suffixes=["",...stock.filter(item=>item.available).map(item=>item.sku+"/")];
    const urls=suffixes.flatMap(suffix=>(["id","en"] as const).map(lang=>
      "<url><loc>"+site.url+href("laptops",lang)+suffix+"</loc></url>"));
    return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.join("")+'</urlset>',{
      headers:{"Content-Type":"application/xml; charset=utf-8","Cache-Control":"no-store"}});
  }catch{
    return new Response("Inventory temporarily unavailable",{status:503,headers:{"Retry-After":"120","Cache-Control":"no-store"}});
  }
};
