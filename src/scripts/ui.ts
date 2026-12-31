import "./company";
import {analytics} from "./analytics";
const metricsRoot=document.querySelector<HTMLElement>("[data-analytics]");
if(metricsRoot)analytics(metricsRoot);
/**
 * Site-wide progressive enhancements. Everything degrades gracefully:
 * without JS all content is visible and all links work.
 */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Scroll reveal ------------------------------------------------------ */
const revealEls = document.querySelectorAll<HTMLElement>(".reveal");
if ("IntersectionObserver" in window && !reduceMotion) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-in"));
}

// The page remains readable even before observers are ready.
if (!reduceMotion && "IntersectionObserver" in window) {
  const enter = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.classList.add("arrived");
      enter.unobserve(target);
    }
  });
  document.querySelectorAll(".section-heading, .section-marker, .step-track, .year-track, .contact-band h2, .bench-services h2, .bench-services ul, .service-index, .bench-info > div, .case-list").forEach(el => enter.observe(el));
}

const filters = document.querySelector<HTMLElement>(".topic-filter");
if (filters) {
  filters.hidden = false;
  const buttons = filters.querySelectorAll<HTMLButtonElement>("[data-topic]");
  const cards = document.querySelectorAll<HTMLElement>("[data-category]");
  buttons.forEach(button => button.addEventListener("click", () => {
    buttons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    cards.forEach(card => { card.hidden = !!button.dataset.topic && card.dataset.category !== button.dataset.topic; });
    const count=document.querySelector("[data-case-count]");
    if(count)count.textContent=String([...cards].filter(card=>!card.hidden).length)+(document.documentElement.lang.startsWith("id")?" kasus":" cases");
  }));
}

document.querySelectorAll<HTMLElement>(".section-nav").forEach(nav => {
  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
  const updateActive = () => links.forEach(a => {
    if (a.hash === location.hash) a.setAttribute("aria-current","location");
    else a.removeAttribute("aria-current");
  });
  window.addEventListener("hashchange",updateActive);
  updateActive();
});

/* Count-up numbers --------------------------------------------------- */
const counters = document.querySelectorAll<HTMLElement>("[data-count]");
const fmt = (lang: string, v: number, d: number) =>
  v.toLocaleString(lang === "en" ? "en-US" : "id-ID", { minimumFractionDigits: d, maximumFractionDigits: d });
const runCounter = (el: HTMLElement) => {
  const target = Number(el.dataset.count);
  const decimals = Number(el.dataset.decimals ?? 0);
  const lang = document.documentElement.lang;
  if (reduceMotion) {
    el.textContent = fmt(lang, target, decimals);
    return;
  }
  const start = performance.now();
  const dur = 1400;
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(lang, target * eased, decimals);
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
if ("IntersectionObserver" in window) {
  const co = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          runCounter(e.target as HTMLElement);
          co.unobserve(e.target);
        }
      }
    },
    { threshold: 0.6 },
  );
  counters.forEach((c) => co.observe(c));
}

/* Scroll-linked progress lines --------------------------------------- */
const progressWraps = document.querySelectorAll<HTMLElement>("[data-progress]");
if (progressWraps.length) {
  const update = () => {
    const vh = window.innerHeight;
    progressWraps.forEach((wrap) => {
      const r = wrap.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / (r.height + vh * 0.25)));
      wrap.style.setProperty("--progress", reduceMotion ? "1" : p.toFixed(3));
    });
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });
}

/* Header state on scroll --------------------------------------------- */
const header = document.querySelector<HTMLElement>("[data-header]");
if (header) {
  const onScroll = () => header.toggleAttribute("data-scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* Desktop dropdowns -------------------------------------------------- */
const dropdowns = document.querySelectorAll<HTMLElement>("[data-dropdown]");
const closeAll = (except?: HTMLElement) =>
  dropdowns.forEach((dd) => {
    if (dd === except) return;
    dd.querySelector("[data-dropdown-btn]")?.setAttribute("aria-expanded", "false");
    dd.querySelector("[data-dropdown-panel]")?.classList.add("hidden");
  });
dropdowns.forEach((dd) => {
  const btn = dd.querySelector<HTMLButtonElement>("[data-dropdown-btn]");
  const panel = dd.querySelector<HTMLElement>("[data-dropdown-panel]");
  if (!btn || !panel) return;
  const open = (v: boolean) => {
    if (v) closeAll(dd);
    btn.setAttribute("aria-expanded", String(v));
    panel.classList.toggle("hidden", !v);
  };
  btn.addEventListener("click", () => open(btn.getAttribute("aria-expanded") !== "true"));
  dd.addEventListener("focusout", (e) => {
    if (!dd.contains(e.relatedTarget as Node)) open(false);
  });
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelector<HTMLButtonElement>('[data-dropdown-btn][aria-expanded="true"]')?.focus();
    closeAll();
  }
});
document.addEventListener("click", (e) => {
  if (![...dropdowns].some((dd) => dd.contains(e.target as Node))) closeAll();
});

/* Mobile navigation -------------------------------------------------- */
const toggle = document.querySelector<HTMLButtonElement>("[data-nav-toggle]");
const panel = document.querySelector<HTMLElement>("[data-nav-panel]");
if (toggle && panel) {
  const background=document.querySelectorAll<HTMLElement>("body > main,body > footer,body > .workshop-info,[data-float-wa]");
  const setOpen = (open: boolean) => {
    background.forEach(el => {el.inert=open || (el.hasAttribute("data-float-wa") && !el.classList.contains("is-shown"));});
    if(open) panel.scrollTop=0;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", (open ? toggle.dataset.labelClose : toggle.dataset.labelOpen) ?? "");
    toggle.querySelector("[data-icon-open]")?.classList.toggle("hidden", open);
    toggle.querySelector("[data-icon-close]")?.classList.toggle("hidden", !open);
    panel.classList.toggle("hidden", !open);
    document.documentElement.classList.toggle("overflow-hidden", open);
  };
  document.addEventListener("keydown", e=>{
    if(e.key!=="Tab" || toggle.getAttribute("aria-expanded")!=="true")return;
    const links=panel.querySelectorAll<HTMLAnchorElement>("a[href]");
    const last=links[links.length-1];
    if(!last)return;
    if(e.shiftKey && document.activeElement===toggle){e.preventDefault();last.focus();}
    else if(!e.shiftKey && document.activeElement===last){e.preventDefault();toggle.focus();}
  });
  window.addEventListener("pageshow",()=>setOpen(false));
  panel.addEventListener("click", e => { if (e.target instanceof Element && e.target.closest("a")) setOpen(false); });
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (e) => e.matches && setOpen(false));
}

// Floating WhatsApp button (phones): hidden while the hero's own button is on screen.
const floatWa = document.querySelector<HTMLElement>("[data-float-wa]");
if (floatWa) {
  const ig=document.getElementById("instagram");
  let inStock=false;
  const update = () => {
    const show=!document.querySelector("[data-laptop-page],[data-request-form],[data-status-form],[data-quotation]") && !inStock && window.scrollY > window.innerHeight * 0.8;
    floatWa.classList.toggle("is-shown",show);
    floatWa.inert=!show || toggle?.getAttribute("aria-expanded")==="true";
  };
  if(ig) new IntersectionObserver(([entry])=>{inStock=entry.isIntersecting;update()}).observe(ig);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

// Fetch only once when the visitor actually sees the rating. No tracking or client storage.
const ratingPanel = document.querySelector<HTMLElement>("[data-gr-panel]");
if (ratingPanel && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    const ratingEls = ratingPanel.querySelectorAll<HTMLElement>("[data-gr-rating]");
    const countEls = ratingPanel.querySelectorAll<HTMLElement>("[data-gr-count]");
    fetch("/api/google-rating/", {
      headers: { Accept: "application/json", "X-Mars-Rating": "1" },
      credentials: "omit", cache: "no-store"
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { rating: number; count: number; live: boolean } | null) => {
        if (!d || !d.live) return;
        const locale = document.documentElement.lang === "en" ? "en-US" : "id-ID";
        const rating = d.rating.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
        ratingPanel.querySelectorAll("[data-gr-note]").forEach(el=>el.remove());
        ratingEls.forEach((el) => (el.textContent = rating));
        countEls.forEach((el) => (el.textContent = d.count.toLocaleString(locale)));
      })
      .catch(() => {});
  });
  observer.observe(ratingPanel);
}

// Never include the message, ticket, query string or URL.
function marsEvent(event:string){
  document.dispatchEvent(new CustomEvent("mars-action",{detail:event}));
}

document.addEventListener("click",e=>{
  const link=e.target instanceof Element?e.target.closest("a"):null;
  if(!link)return;
  if(link.hostname==="wa.me")marsEvent(link.hasAttribute("data-quote-link")?"mars_quote_whatsapp":link.hasAttribute("data-vendor")?"mars_vendor":link.hasAttribute("data-open-wa")?"mars_service_whatsapp":/^\/(laptop|en\/laptops)\//.test(location.pathname)?"mars_laptop_inquiry":"mars_whatsapp");
  if(link.hostname==="www.instagram.com")marsEvent("mars_instagram");
  if(link.hostname==="maps.app.goo.gl")marsEvent("mars_directions");
});
