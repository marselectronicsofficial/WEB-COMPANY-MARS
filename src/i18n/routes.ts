import type { Lang } from "@/config/site";

export type PageKey =
  | "fridge"
  | "washer"
  | "visit"
  | "laptops"
  | "home"
  | "about"
  | "services"
  | "corporate"
  | "portfolio"
  | "warranty"
  | "contact"
  | "request"
  | "diagnose"
  | "status"
  | "faq"
  | "articles"
  | "privacy"
  | "terms";

const paths: Record<PageKey, Record<Lang, string>> = {
  fridge: { id: "/layanan/kulkas/", en: "/en/services/refrigerator/" },
  washer: { id: "/layanan/mesin-cuci/", en: "/en/services/washing-machine/" },
  visit: { id: "/home-service/", en: "/en/home-service/" },
  laptops: { id: "/laptop/", en: "/en/laptops/" },
  home: { id: "/", en: "/en/" },
  about: { id: "/tentang/", en: "/en/about/" },
  services: { id: "/layanan/", en: "/en/services/" },
  corporate: { id: "/korporat/", en: "/en/corporate/" },
  portfolio: { id: "/portofolio/", en: "/en/portfolio/" },
  warranty: { id: "/garansi/", en: "/en/warranty/" },
  contact: { id: "/kontak/", en: "/en/contact/" },
  request: { id: "/permintaan-servis/", en: "/en/request-service/" },
  diagnose: { id: "/diagnosa/", en: "/en/quick-check/" },
  status: { id: "/cek-status/", en: "/en/check-status/" },
  faq: { id: "/faq/", en: "/en/faq/" },
  articles: { id: "/artikel/", en: "/en/articles/" },
  privacy: { id: "/privasi/", en: "/en/privacy/" },
  terms: { id: "/syarat/", en: "/en/terms/" },
};

export const pageKeys = Object.keys(paths) as PageKey[];

export function href(page: PageKey, lang: Lang): string {
  return paths[page][lang];
}

export function serviceHref(slug: string, lang: Lang): string {
  return `${paths.services[lang]}${slug}/`;
}

export function articleHref(slug: string, lang: Lang): string {
  return `${paths.articles[lang]}${slug}/`;
}

/** Alternate-language paths for a page; detail pages pass their own. */
export type AltPaths = Record<Lang, string>;

export function altFor(page: PageKey): AltPaths {
  return { id: paths[page].id, en: paths[page].en };
}

export const mainNav: PageKey[] = ["services", "corporate", "portfolio", "about", "articles", "contact"];
export const helpNav: PageKey[] = ["diagnose", "status", "warranty", "faq"];
