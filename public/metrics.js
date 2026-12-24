// Runs in the consent-gated measurement frame, away from wa.me links and forms.
window.addEventListener("message", e => {
  if (window === parent || e.origin !== window.origin || e.source !== parent || e.data !== "metrics" || !e.ports[0]) return;
  const layer = window.dataLayer = window.dataLayer || [];
  const gtag = window.gtag = function () { layer.push(arguments); };
  let ready = false;
  let source;
  e.ports[0].onmessage = ({data}) => {
    if (ready) {
      if (typeof data === "string" && /^mars_(service_whatsapp|quote_whatsapp|whatsapp|vendor|laptop_inquiry|directions|instagram)$/.test(data)) {
        gtag("event", data, {traffic_group:source});
      }
      return;
    }
    if (!data || !/^G(TM)?-[A-Z0-9]+$/.test(data.id) || !/^\/[a-z0-9/-]*$/.test(data.path)) return;
    ready = true;
    history.replaceState(null, "", data.path);
    source = data.source;
    document.title = data.title || data.path;
    const container = data.id.startsWith("GTM-");
    gtag("consent", "default", {analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
    gtag("consent","update",{analytics_storage:"granted"});
    gtag("js", new Date());
    gtag("set", {
      page_location: window.origin + data.path, page_referrer: "", page_title: document.title,
      traffic_group: data.source, language: data.language,
      allow_google_signals: false, allow_ad_personalization_signals: false
    });
    // The Google tag in the container handles the initial page view.
    if (container) layer.push({"gtm.start":Date.now(), event:"gtm.js"});
    else gtag("config", data.id);
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/" + (container ? "gtm.js" : "gtag/js") + "?id=" + data.id;
    document.head.append(script);
  };
}, {once:true});
