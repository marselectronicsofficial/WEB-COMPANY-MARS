window.addEventListener("message",e=>{
  if(e.origin!==window.origin||e.source!==parent||e.data!=="metrics"||!e.ports[0])return;
  let ready=false;
  window.dataLayer=[];
  function tag(){dataLayer.push(arguments)}
  e.ports[0].onmessage=({data})=>{
    if(!ready){
      if(!/^G-[A-Z0-9]+$/.test(data.id))return;
      tag("js",new Date());
      tag("config",data.id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,
        page_location:window.origin+data.path,page_referrer:"",page_title:data.path,traffic_group:data.source,language:data.language});
      tag("event","page_view");
      const s=document.createElement("script");
      s.src="https://www.googletagmanager.com/gtag/js?id="+data.id;
      document.head.append(s);
      ready=true;
    }else if(/^mars_(service_whatsapp|whatsapp|vendor|laptop_inquiry|directions|instagram)$/.test(data))tag("event",data);
  };
},{once:true});
