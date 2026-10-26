/**
 * Single source of truth for business facts.
 * Edit this file to update contact details, hours, owner profile or assets.
 * Every value here is shown publicly, so only put verified information in it.
 */

export const site = {
  brand: "Mars Electronics",
  legalName: "CV MARS ELECTRONICS",
  tagline: "born to think, repairing, competing",
  values: ["Aman", "Transparan", "Bergaransi"] as const,
  url: "https://marselectronics.co.id",
  domain: "marselectronics.co.id",

  since: 2011,
  legalSince: 2021,
  relaunchYear: 2026,

  contact: {
    email: "mars@marselectronics.co.id",
    /** Local display format */
    phoneDisplay: "0851-7673-0848",
    /** E.164 without the plus sign, used for wa.me links */
    whatsapp: "6285176730848",
    phoneE164: "+6285176730848",
  },

  address: {
    street: "Jl. Tole Iskandar, Jl. Agus Salim Yukawi No. 58, RT.01/RW.21",
    village: "Sukamaju",
    district: "Cilodong",
    city: "Kota Depok",
    province: "Jawa Barat",
    postalCode: "16475",
    country: "ID",
    plusCode: "HVV4+Q3 Sukamaju, Kota Depok",
    geo: { lat: -6.4055625, lng: 106.8551875 },
    mapsUrl: "https://maps.app.goo.gl/vZREQs9bU5Zfy6Ny6",
    embedQuery: "Mars Electronics (Official), Sukamaju, Cilodong, Depok",
  },

  hours: {
    open: "09:00",
    close: "16:00",
    timezone: "Asia/Jakarta",
    /**
     * Operating days are not confirmed yet. When confirmed, list them using
     * schema.org day names, e.g. ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"].
     * Leaving this empty hides day names on the site and in structured data.
     */
    days: [] as string[],
  },

  googleReviews: {
    rating: 4.9,
    count: 76,
    /** Reviews are 3 to 5 years old at the time of the 2026 relaunch. */
    periodLabel: { id: "2021 hingga 2023", en: "2021 to 2023" },
  },

  warrantyDays: 30,

  owner: {
    name: "Hartoyo",
    role: { id: "Direktur Utama", en: "Managing Director" },
    /**
     * Drop the real photo at public/images/owner/hartoyo.webp (portrait, 4:5,
     * at least 960x1200) and set photo to "/images/owner/hartoyo.webp".
     */
    photo: null as string | null,
  },

  /**
   * Official logo. Place the supplied file at public/brand/ and set src.
   * Until then the header shows the company name as text, never a redrawn logo.
   */
  logo: {
    src: null as string | null,
    width: 180,
    height: 48,
  },

  social: {
    instagram: "https://www.instagram.com/marselectonics.official/",
    googleMaps: "https://maps.app.goo.gl/vZREQs9bU5Zfy6Ny6",
  },

  /**
   * Real workshop or repair photos. Add entries as files arrive in
   * public/images/work/. Leave empty to show the "documentation in progress" state.
   */
  gallery: [] as { src: string; width: number; height: number; alt: { id: string; en: string } }[],
} as const;

export type Lang = "id" | "en";

export function waLink(message: string): string {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function fullAddress(): string {
  const a = site.address;
  return `${a.street}, ${a.village}, Kec. ${a.district}, ${a.city}, ${a.province} ${a.postalCode}`;
}
