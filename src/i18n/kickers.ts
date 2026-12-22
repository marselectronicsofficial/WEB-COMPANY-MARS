import {site} from "@/config/site";
import type { Lang } from "@/config/site";

/** Short line above each inner-page headline, mirroring the homepage kicker. */
const kickers = {
  about: { id: "Bengkel elektronik di Depok sejak 2011", en: "An electronics workshop in Depok since 2011" },
  services: { id: "Laptop, HP, TV, alat rumah tangga, AC, perangkat kantor", en: "Laptops, phones, TVs, home appliances, AC, office devices" },
  corporate: { id: "Untuk kantor, sekolah, dan institusi", en: "For offices, schools and institutions" },
  portfolio: { id: "Diambil dari ulasan Google pelanggan", en: "Taken from customers' Google reviews" },
  articles: { id: "Catatan dari meja workshop", en: "Notes from the workshop bench" },
  contact: { id: `Cilodong, Depok · Buka setiap hari ${site.hours.open.replace(":",".")} sampai ${site.hours.close.replace(":",".")}`, en: `Cilodong, Depok · Open daily ${site.hours.open} to ${site.hours.close}` },
  faq: { id: "Bantuan", en: "Help" },
  warranty: { id: "Garansi untuk setiap perbaikan", en: "A warranty on every repair" },
  diagnose: { id: "Langkah awal sebelum ke workshop", en: "First steps before visiting the workshop" },
  status: { id: "Pantau perbaikan Anda", en: "Follow your repair" },
  request: { id: "Formulir permintaan servis", en: "Service request form" },
  privacy: { id: "Pelindungan data pribadi pelanggan", en: "How we protect customer data" },
  terms: { id: "Ketentuan layanan Mars Electronics", en: "Mars Electronics service terms" },
} as const;

export type KickerKey = keyof typeof kickers;
export const kicker = (key: KickerKey, lang: Lang) => kickers[key][lang];
