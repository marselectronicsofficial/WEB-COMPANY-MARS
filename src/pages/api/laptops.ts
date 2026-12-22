import {loadStock} from "@/lib/inventory";
import type { APIRoute } from "astro";
export const prerender=false;
export const GET:APIRoute=async()=>{
 const headers={"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
 try{return Response.json({items:await loadStock()},{headers})}
 catch{return Response.json({items:[]},{headers,status:503})}
};
