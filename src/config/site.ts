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
    street: "Jl. Tole Iskandar Gg. H. Agus Salim No. 58, RT.001/RW.021",
    village: "Sukamaju",
    district: "Cilodong",
    city: "Kota Depok",
    province: "Jawa Barat",
    postalCode: "16415",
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
    /** Open every day (confirmed by the client, Oct 2026). Schema.org day names. */
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as string[],
  },

  googleReviews: {
    /**
     * Fallback numbers, shown when the live lookup is not configured or fails.
     * Live numbers come from /api/google-rating/ (Google Places API), see README.
     * Update these by hand now and then so the static pages stay close.
     */
    rating: 4.9,
    count: 81, // Public listing, 20 December 2026
    /** Reviews are 3 to 5 years old at the time of the 2026 relaunch. */
    periodLabel: { id: "2021 hingga 2023", en: "2021 to 2023" },
  },

  /** Warranty length is not published; it is written on each service receipt. */

  /**
   * Internal only. At the client's request (Oct 2026) the owner's name and
   * photo are NOT shown anywhere on the site or in structured data.
   */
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
    /** Horizontal lockup composed from the official artwork (public/brand/). */
    src: "/brand/logo-horizontal-dark.webp" as string | null,
    srcLight: "/brand/logo-horizontal-light.webp",
    fallbackPng: "/brand/logo-horizontal-dark.png",
    width: 1320,
    height: 452,
  },

  /**
   * Real photos. Drop files in public/images/ and set the paths.
   * Workshop photographs appear in the visit section. The interactive diagram stays in the hero.
   */
  photos: {
    // Sample images remain hidden on the homepage.
    // Replace with real photos and set `sample` to false before going live.
    hero: "/images/sample/hero-teknisi-contoh.webp" as string | null, // real: portrait 6:7, at least 1200x1400
    storefront: "/images/sample/toko-contoh.webp" as string | null, // real: landscape 16:9, at least 1600x900
    sample: true,
  },

  onsite: {
    enabled: true,
    area: { id: "Depok dan sekitarnya", en: "Depok and the surrounding area" },
    /** Districts (kecamatan) of Kota Depok, for the service-area section and schema. */
    districts: ["Beji", "Bojongsari", "Cilodong", "Cimanggis", "Cinere", "Cipayung", "Limo", "Pancoran Mas", "Sawangan", "Sukmajaya", "Tapos"],
    /** Places customers have come from, as written in real Google reviews. */
    reviewOrigins: ["Bekasi", "Tangerang", "Bogor", "Jawa Timur"],
  },

  legal: {
    // Taken from the AHU, NIB and NPWP documents (Nov 2021). Numbers are intentionally not published.
    registered: { id: "11 November 2021", en: "11 November 2021" },
    nibIssued: { id: "18 November 2021", en: "18 November 2021" },
    npwpRegistered: { id: "18 November 2021", en: "18 November 2021" },
    kbli: ["95110", "95120"],
    registry: { id: "Terdaftar di Kemenkumham (AHU) dan OSS (NIB)", en: "Registered with the Ministry of Law (AHU) and OSS (NIB)" },
  },

  social: {
    instagram: "https://www.instagram.com/marselectronics.official/",
    googleMaps: "https://maps.app.goo.gl/vZREQs9bU5Zfy6Ny6",
    linkedin: "https://www.linkedin.com/company/mars-electronics-official/",
    crunchbase: "https://www.crunchbase.com/organization/mars-electronics-a482",
  },

  /**
   * Real workshop or repair photos. Add entries as files arrive in
   * public/images/work/. Leave empty to hide the gallery.
   */
  // Only approved photographs. An optional matched before photo enables comparison.
  gallery: [] as { src: string; width: number; height: number; alt: { id: string; en: string };
    before?: { src: string; alt: { id: string; en: string } }
  }[],
} as const;

export type Lang = "id" | "en";

export function waLink(message: string): string {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function fullAddress(): string {
  const a = site.address;
  return `${a.street}, ${a.village}, Kec. ${a.district}, ${a.city}, ${a.province} ${a.postalCode}`;
}
