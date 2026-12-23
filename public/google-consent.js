// First script in <head>. Advanced Consent Mode on public pages. Respect explicit opt-outs.
(() => {
  const script = document.currentScript;
  const id = script.dataset.google;
  if (!id || window.marsConsent) return;
  const layer = window.dataLayer = window.dataLayer || [];
  const gtag = window.gtag = function () { layer.push(arguments); };
  const defaults = {
    analytics_storage: "denied", ad_storage: "denied",
    ad_user_data: "denied", ad_personalization: "denied"
  };
  gtag("consent", "default", defaults);
  const blocked = navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true;
  // Tag Assistant appends a numeric preview timestamp. Other queries stay isolated.
  const preview = /^\?gtm_debug=\d+$/.test(location.search);
  const isolated = script.hasAttribute("data-isolate") || (!!location.search && !preview) ||
    !!location.hash || (document.referrer.includes("?") && !(preview && document.referrer === location.href)) || !/^\/[a-z0-9/-]*$/.test(location.pathname);
  let permitted = false;
  window.marsConsent = {
    isolated,
    remember(value) { saved = value; },
    update(enabled) {
      const granted = !blocked && enabled === true;
      if (granted === permitted) return;
      permitted = granted;
      gtag("consent","update",{...defaults, analytics_storage: granted ? "granted" : "denied"});
    }
  };
  if (blocked || location.hostname !== "marselectronics.co.id") return;
  const key = "mars:metrics:v1";
  let saved;
  try {
    saved = localStorage.getItem(key);
    window.marsConsent.update((saved || "").split(",").includes("ga"));
  } catch { return; }
  // Sync withdrawals across open tabs and back/forward cache restores.
  function sync() {
    try {
      const current = localStorage.getItem(key);
      if (current !== saved) {
        if (permitted && !(current || "").split(",").includes("ga")) window.marsConsent.update(false);
        location.reload();
      }
    } catch { window.marsConsent.update(false); }
  }
  window.addEventListener("storage", e => {
    if (e.key === key || e.key === null) sync();
  });
  window.addEventListener("pageshow", e => { if (e.persisted) sync(); });
  if (isolated || (saved !== null && !permitted)) return;

  // Keep the original WhatsApp navigation, but do not expose its query to
  // automatic outbound click listeners. Only the named action is recorded.
  document.addEventListener("click", e => {
    const a = e.target instanceof Element && e.target.closest("a");
    if (!a || a.hostname !== "wa.me") return;
    e.stopImmediatePropagation();
    if (permitted) window.dispatchEvent(new CustomEvent("mars-wa", {detail:a.hasAttribute("data-vendor")?"mars_vendor":"mars_whatsapp"}));
  }, true);
  gtag("set","ads_data_redaction",true);
  gtag("set",{allow_google_signals:false,allow_ad_personalization_signals:false});
  gtag("js",new Date());
  const container = id.startsWith("GTM-");
  if (container) layer.push({"gtm.start":Date.now(),event:"gtm.js"});
  else gtag("config",id);
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/" + (container ? "gtm.js" : "gtag/js") + "?id=" + id;
  document.head.appendChild(tag);
})();
