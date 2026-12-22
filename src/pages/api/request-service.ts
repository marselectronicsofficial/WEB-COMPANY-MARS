import type { APIRoute } from "astro";
import {href} from "@/i18n/routes";
export const prerender=false;
// Old clients must never receive a success response or silently send an email.
export const POST:APIRoute=({request})=>{
  const headers=new Headers({"Cache-Control":"no-store"});
  if(request.headers.get("accept")?.includes("application/json")){
    return Response.json({ok:false,message:"Gunakan WhatsApp untuk mengajukan servis. / Please request service via WhatsApp."},{status:410,headers});
  }
  headers.set("Location",href("request","id"));
  return new Response(null,{status:303,headers});
};
