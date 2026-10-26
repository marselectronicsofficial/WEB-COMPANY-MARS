import type { Lang } from "@/config/site";
import { id, type Dict } from "./id";
import { en } from "./en";

const dictionaries: Record<Lang, Dict> = { id, en };

export function useT(lang: Lang): Dict {
  return dictionaries[lang];
}

export const locales: Record<Lang, { htmlLang: string; ogLocale: string; hreflang: string }> = {
  id: { htmlLang: "id", ogLocale: "id_ID", hreflang: "id-ID" },
  en: { htmlLang: "en", ogLocale: "en_US", hreflang: "en" },
};

export type { Dict };
