// Only coarse source categories and an allowlist of actions can leave this page.
export function analytics(root:HTMLElement) {
  const dialog=root.querySelector("dialog")!;
  const ga=root.querySelector<HTMLInputElement>('[name="ga"]');
  const cl=root.querySelector<HTMLInputElement>('[name="clarity"]');
  const key="mars:metrics:v1";
  let saved="";
  try {saved=localStorage.getItem(key)||""} catch {return}
  const blocked=navigator.doNotTrack==="1" || (navigator as Navigator & {globalPrivacyControl?:boolean}).globalPrivacyControl;
  if(blocked){root.hidden=true;return}
  const approved=(id:string)=>saved.split(",").includes(id);
  if(ga)ga.checked=approved("ga");
  if(cl)cl.checked=approved("cl");
  root.querySelector("[data-settings]")!.addEventListener("click",()=>dialog.showModal());
  function save(deny:boolean){
    const next=[!deny&&ga?.checked?"ga":"",!deny&&cl?.checked?"cl":""].filter(Boolean).join(",")||"off";
    try {localStorage.setItem(key,next)} catch {dialog.close();return}
    dialog.close();
    if(next!==saved)location.reload();
  }
  root.querySelector("[data-save]")!.addEventListener("click",()=>save(false));
  root.querySelector("[data-deny]")!.addEventListener("click",()=>save(true));
  if(!saved || location.hostname!=="marselectronics.co.id")return;
  const path=location.pathname;
  if(cl?.checked && !location.search && !location.hash && !document.referrer.includes("?") &&
     /^\/(?:tentang|korporat|portofolio|en\/(?:about|corporate|portfolio))\/$/.test(path)){
    const w=window as any;
    w.clarity=function(){(w.clarity.q??=[]).push(arguments)};
    w.clarity("consentv2",{ad_Storage:"denied",analytics_Storage:"granted"});
    const s=document.createElement("script");
    s.src="https://www.clarity.ms/tag/"+root.dataset.clarity;
    document.head.append(s);
  }
  if(!ga?.checked || !/^\/[a-z0-9/-]*$/.test(path) || document.querySelector<HTMLMetaElement>('meta[name=robots]')?.content.includes('noindex'))return;
  // Isolate Google tag from all forms and outbound URLs, including wa.me drafts.
  const frame=document.createElement("iframe");
  frame.hidden=true;
  frame.referrerPolicy="no-referrer";
  frame.srcdoc='<!DOCTYPE html><html><head><meta name="referrer" content="no-referrer"><script src="/metrics.js"></script></head><body></body></html>';
  const channel=new MessageChannel();
  frame.onload=()=>frame.contentWindow?.postMessage("metrics",location.origin,[channel.port2]);
  document.body.append(frame);
  const host=document.referrer?new URL(document.referrer).hostname:"";
  const utm=new URLSearchParams(location.search).get("utm_source")?.toLowerCase();
  const known=["google","instagram","facebook","bing","chatgpt","whatsapp","linkedin"];
  let source=known.find(x=>utm===x || host===x+".com" || host.endsWith("."+x+".com"))||(!host?"direct":"other");
  try {
    const previous=sessionStorage.getItem(key);
    if(host===location.hostname && previous && [...known,"other","direct"].includes(previous))source=previous;
    sessionStorage.setItem(key,source);
  }catch{}
  channel.port1.postMessage({id:root.dataset.ga,path,source,language:document.documentElement.lang});
  document.addEventListener("mars-action",e=>channel.port1.postMessage((e as CustomEvent).detail));
}
