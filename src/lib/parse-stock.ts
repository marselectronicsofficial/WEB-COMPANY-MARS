import {parse} from "csv-parse/browser/esm/sync";
export function inventory(csv:string){
  if(csv.length>250000) throw Error("CSV too large");
  const [head,...rows]=parse(csv,{bom:true,trim:true,skip_empty_lines:true,max_record_size:1400}) as string[][];
  if(head?.join(",")!=="sku,merek,model,prosesor,ram_gb,penyimpanan,kondisi,harga_rp,status,foto,instagram" || rows.length>300) throw Error("Inventory format");
  const seen=new Set<string>();
  return rows.map(([sku,brand,model,cpu,ram,disk,condition,price,status,photo,ig])=>{
    if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(sku)||sku.length>60||seen.has(sku))throw Error("SKU");
    seen.add(sku);
    if([brand,model,cpu,disk].some(s=>!s||s.length>70||/[<>\r\n]/.test(s))||!/^[1-9]\d{0,3}$/.test(ram)||!/^[1-9]\d{0,10}$/.test(price)
      ||!["baru","bekas"].includes(condition)||!["tersedia","terjual"].includes(status)) throw Error("Data");
    if(photo&&!/^\/images\/stok\/[a-zA-Z0-9_-]+\.(?:jpg|jpeg|webp|png)$/.test(photo))throw Error("Photo");
    if(ig&&!/^https:\/\/www\.instagram\.com\/(?:marselectronics\.official\/)?(?:p|reel)\/[A-Za-z0-9_-]+\/?$/.test(ig))throw Error("Post");
    return {sku,brand,model,cpu,ram,disk,condition,price:Number(price),available:status==="tersedia",photo,ig};
  });
}
