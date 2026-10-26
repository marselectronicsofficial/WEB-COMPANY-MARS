import type { Lang } from "@/config/site";

export type PageKey =
  | "home"
  | "about"
  | "services"
  | "corporate"
  | "portfolio"
  | "warranty"
  | "contact"
  | "request";

const paths: Record<PageKey, Record<Lang, string>> = {
  home: { id: "/", en: "/en/" },
  about: { id: "/tentang/", en: "/en/about/" },
  services: { id: "/layanan/", en: "/en/services/" },
  corporate: { id: "/korporat/", en: "/en/corporate/" },
  portfolio: { id: "/portofolio/", en: "/en/portfolio/" },
  warranty: { id: "/garansi/", en: "/en/warranty/" },
  contact: { id: "/kontak/", en: "/en/contact/" },
  request: { id: "/permintaan-servis/", en: "/en/request-service/" },
};

export const pageKeys = Object.keys(paths) as PageKey[];

export function href(page: PageKey, lang: Lang): string {
  return paths[page][lang];
}

export const navOrder: PageKey[] = [
  "home",
  "about",
  "services",
  "corporate",
  "portfolio",
  "warranty",
  "contact",
];
