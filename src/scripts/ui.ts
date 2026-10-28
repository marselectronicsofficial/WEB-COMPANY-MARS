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

/* Pointer spotlight on cards ----------------------------------------- */
document.querySelectorAll<HTMLElement>(".spot").forEach((el) => {
  el.addEventListener("pointermove", (ev) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${ev.clientX - r.left}px`);
    el.style.setProperty("--my", `${ev.clientY - r.top}px`);
  });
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
  dd.addEventListener("mouseenter", () => window.matchMedia("(hover: hover)").matches && open(true));
  dd.addEventListener("mouseleave", () => window.matchMedia("(hover: hover)").matches && open(false));
  dd.addEventListener("focusout", (e) => {
    if (!dd.contains(e.relatedTarget as Node)) open(false);
  });
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAll();
});
document.addEventListener("click", (e) => {
  if (![...dropdowns].some((dd) => dd.contains(e.target as Node))) closeAll();
});

/* Mobile navigation -------------------------------------------------- */
const toggle = document.querySelector<HTMLButtonElement>("[data-nav-toggle]");
const panel = document.querySelector<HTMLElement>("[data-nav-panel]");
if (toggle && panel) {
  const setOpen = (open: boolean) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", (open ? toggle.dataset.labelClose : toggle.dataset.labelOpen) ?? "");
    toggle.querySelector("[data-icon-open]")?.classList.toggle("hidden", open);
    toggle.querySelector("[data-icon-close]")?.classList.toggle("hidden", !open);
    panel.classList.toggle("hidden", !open);
    document.documentElement.classList.toggle("overflow-hidden", open);
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 1280px)").addEventListener("change", (e) => e.matches && setOpen(false));
}

// Floating WhatsApp button (phones): hidden while the hero's own button is on screen.
const floatWa = document.querySelector<HTMLElement>("[data-float-wa]");
if (floatWa) {
  const update = () => floatWa.classList.toggle("is-shown", window.scrollY > window.innerHeight * 0.8);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

// Live Google rating: pages ship with the numbers from site.ts, then refresh
// from /api/google-rating/ when the Places API is configured.
const ratingEls = document.querySelectorAll<HTMLElement>("[data-gr-rating]");
const countEls = document.querySelectorAll<HTMLElement>("[data-gr-count]");
if (ratingEls.length || countEls.length) {
  fetch("/api/google-rating/", { headers: { Accept: "application/json" } })
    .then((r) => (r.ok ? r.json() : null))
    .then((d: { rating: number; count: number; live: boolean } | null) => {
      if (!d || !d.live) return;
      const locale = document.documentElement.lang === "en" ? "en-US" : "id-ID";
      const rating = d.rating.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
      ratingEls.forEach((el) => (el.textContent = rating));
      countEls.forEach((el) => (el.textContent = d.count.toLocaleString(locale)));
    })
    .catch(() => {});
}
