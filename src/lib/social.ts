import { site } from "@/config/site";
export function socialImage(canonical:string) {
  const path=new URL(canonical).pathname;
  const key=path === "/" ? "home" : path.split("/").filter(Boolean).join("--");
  return new URL("/social/"+key+".png",site.url).href;
}
