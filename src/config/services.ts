/**
 * Active service categories. Edit copy here; components read from this list.
 * Rule: only AC is offered as periodic maintenance. Every other category is
 * repair-on-problem, so keep descriptions framed that way.
 */

export type IconKey = "laptop" | "phone" | "tv" | "home" | "ac" | "office" | "chip";

export interface Service {
  slug: string;
  icon: IconKey;
  periodic: boolean;
  name: { id: string; en: string };
  /** Search-style page heading, e.g. "Servis TV di Depok" (SEO/AEO). */
  keyword: { id: string; en: string };
  metaDescription: { id: string; en: string };
  /** Short noun used in question headings, e.g. "TV", "HP". */
  noun: { id: string; en: string };
  /** Other words people search with; used in copy and llms.txt. */
  searchTerms: string[];
  summary: { id: string; en: string };
  examples: { id: string[]; en: string[] };
}

export const services: Service[] = [
  {
    slug: "laptop-komputer",
    metaDescription: {
      id: "Cari jasa service laptop terdekat di Depok? Cek rute ke workshop Mars di Cilodong, lihat layanan untuk laptop mati total atau layar gelap, dan ajukan servis.",
      en: "Laptop or desktop PC not turning on? Mars Electronics in Cilodong, Depok checks power, screen and mainboard faults before quoting for repairs.",
    },
    icon: "laptop",
    periodic: false,
    name: { id: "Servis Laptop & Komputer", en: "Laptop & Computer Repair" },
    keyword: { id: "Jasa Service Laptop dan Komputer di Depok", en: "Laptop & Computer Repair in Depok" },
    noun: { id: "laptop dan komputer", en: "laptops and computers" },
    searchTerms: ["servis laptop Depok", "service laptop Depok", "servis komputer Depok", "servis PC Depok", "reparasi laptop Cilodong"],
    summary: {
      id: "Perbaikan laptop, PC dan perangkat pendukungnya, mulai dari kerusakan daya, layar, sampai mainboard.",
      en: "Repairs for laptops, desktop PCs and their peripherals, from power faults and displays to mainboard-level issues.",
    },
    examples: {
      id: ["Tidak mau menyala", "Layar bermasalah", "Kerusakan mainboard", "Port dan charger"],
      en: ["Will not power on", "Display faults", "Mainboard damage", "Ports and charging"],
    },
  },
  {
    slug: "smartphone",
    metaDescription: {
      id: "HP mati total, bootloop, atau terus restart? Konsultasikan keluhan dan jadwalkan pemeriksaan di workshop Mars Electronics, Cilodong, Depok.",
      en: "Phone stuck in a boot loop, restarting or unable to turn on? Contact Mars Electronics in Cilodong, Depok to arrange a smartphone inspection.",
    },
    icon: "phone",
    periodic: false,
    name: { id: "Servis Smartphone & Perangkat Komunikasi", en: "Smartphone & Communication Device Repair" },
    keyword: { id: "Servis HP di Depok", en: "Phone Repair in Depok" },
    noun: { id: "HP", en: "phones" },
    searchTerms: ["servis HP Depok", "service HP Depok", "servis HP mati total Depok", "servis smartphone Depok", "tukang servis HP Cilodong"],
    summary: {
      id: "Penanganan smartphone dengan kerusakan berat seperti mati total, bootloop dan restart terus-menerus.",
      en: "Smartphone repairs including demanding cases such as dead units, boot loops and constant restarts.",
    },
    examples: {
      id: ["Mati total", "Bootloop", "Restart sendiri", "Sensor tidak berfungsi"],
      en: ["Completely dead", "Boot loop", "Random restarts", "Faulty sensors"],
    },
  },
  {
    slug: "tv",
    metaDescription: {
      id: "Servis TV & Elektronik Konsumen di Cilodong, Depok. Perbaikan TV LED, LCD dan perangkat audio-video untuk rumah maupun ruang usaha. Bergaransi.",
      en: "TV has sound but no picture? Contact Mars Electronics in Cilodong, Depok for TV repairs or arrange a home visit for a large screen.",
    },
    icon: "tv",
    periodic: false,
    name: { id: "Servis TV & Elektronik Konsumen", en: "TV & Consumer Electronics Repair" },
    keyword: { id: "Servis TV di Depok", en: "TV Repair in Depok" },
    noun: { id: "TV", en: "TVs" },
    searchTerms: ["servis TV Depok", "service TV LED Depok", "servis TV LCD Depok", "tukang servis TV Cilodong", "servis TV terdekat Depok"],
    summary: {
      id: "Perbaikan TV LED, LCD dan perangkat audio-video untuk rumah maupun ruang usaha.",
      en: "Repairs for LED and LCD TVs and audio-visual equipment in homes and business premises.",
    },
    examples: {
      id: ["Gambar hilang", "Tidak ada suara", "Mati total", "Garis pada layar"],
      en: ["No picture", "No sound", "No power", "Lines on screen"],
    },
  },
  {
    slug: "rumah-tangga",
    metaDescription: {
      id: "Servis kulkas, mesin cuci dan peralatan dapur di Depok. Jelaskan keluhan lewat WhatsApp untuk menjadwalkan kunjungan teknisi Mars Electronics.",
      en: "Book a home visit in Depok for a fridge that will not cool or a washing machine that will not spin. Tell Mars Electronics the model and symptoms.",
    },
    icon: "home",
    periodic: false,
    name: { id: "Servis Elektronik Rumah Tangga", en: "Home Electronics Repair" },
    keyword: { id: "Servis Elektronik Rumah Tangga di Depok", en: "Home Appliance Repair in Depok" },
    noun: { id: "elektronik rumah tangga", en: "home appliances" },
    searchTerms: ["servis mesin cuci Depok", "service elektronik rumah tangga Depok", "servis alat dapur listrik Depok"],
    summary: {
      id: "Perbaikan peralatan elektronik rumah tangga seperti mesin cuci dan perangkat dapur listrik saat mengalami gangguan.",
      en: "Repairs for household electronics such as washing machines and electric kitchen appliances when they develop faults.",
    },
    examples: {
      id: ["Mesin cuci", "Peralatan dapur listrik", "Perangkat audio rumah"],
      en: ["Washing machines", "Electric kitchen appliances", "Home audio"],
    },
  },
  {
    slug: "ac",
    metaDescription: {
      id: "Servis AC di Cilodong, Depok. Cuci AC, servis berkala, pemeriksaan, dan perbaikan bila ditemukan kerusakan. Bergaransi.",
      en: "Air Conditioner Service in Cilodong, Depok. AC cleaning, scheduled servicing, inspection, and repair whenever a fault is found. Warranty included.",
    },
    icon: "ac",
    periodic: true,
    name: { id: "Servis AC", en: "Air Conditioner Service" },
    keyword: { id: "Servis & Cuci AC di Depok", en: "AC Service & Cleaning in Depok" },
    noun: { id: "AC", en: "air conditioners" },
    searchTerms: ["servis AC Depok", "cuci AC Depok", "service AC Cilodong", "servis AC tidak dingin Depok", "jasa cuci AC panggilan Depok"],
    summary: {
      id: "Cuci AC, servis berkala, pemeriksaan, dan perbaikan bila ditemukan kerusakan.",
      en: "AC cleaning, scheduled servicing, inspection, and repair whenever a fault is found.",
    },
    examples: {
      id: ["Cuci AC", "Servis berkala", "Pemeriksaan", "Perbaikan"],
      en: ["Cleaning", "Scheduled servicing", "Inspection", "Repair"],
    },
  },
  {
    slug: "perangkat-kantor",
    metaDescription: {
      id: "Servis komputer, monitor dan proyektor kantor di Depok. Kirim jumlah perangkat dan keluhan ke Mars Electronics untuk meminta penawaran tertulis.",
      en: "Arrange computer, monitor and projector repairs for your office in Depok. Send the device count and symptoms to Mars Electronics for a quote.",
    },
    icon: "office",
    periodic: false,
    name: { id: "Servis Perangkat Elektronik Kantor", en: "Office Electronics Repair" },
    keyword: { id: "Servis Elektronik Kantor di Depok", en: "Office Electronics Repair in Depok" },
    noun: { id: "perangkat elektronik kantor", en: "office electronics" },
    searchTerms: ["servis elektronik kantor Depok", "servis komputer kantor Depok", "vendor servis elektronik Depok"],
    summary: {
      id: "Perbaikan perangkat elektronik operasional kantor dan institusi, dengan diagnosis yang jelas sebelum pengerjaan.",
      en: "Repairs for operational office and institutional electronics, with a clear diagnosis before any work begins.",
    },
    examples: {
      id: ["Komputer kantor", "Perangkat presentasi", "Elektronik operasional"],
      en: ["Office computers", "Presentation equipment", "Operational electronics"],
    },
  },
  {
    slug: "lainnya",
    metaDescription: {
      id: "Perbaikan Elektronik Lainnya di Cilodong, Depok. Perangkat Anda tidak ada di daftar? Konsultasikan dulu, kami periksa apakah bisa ditangani. Bergaransi.",
      en: "General Electronics Repair in Cilodong, Depok. Device not listed? Ask us first and we will check whether we can take it on. Warranty included.",
    },
    icon: "chip",
    periodic: false,
    name: { id: "Perbaikan Elektronik Lainnya", en: "General Electronics Repair" },
    keyword: { id: "Servis Elektronik Lainnya di Depok", en: "Other Electronics Repair in Depok" },
    noun: { id: "perangkat elektronik", en: "electronics" },
    searchTerms: ["servis elektronik Depok", "service elektronik terdekat Depok", "bengkel elektronik Depok", "reparasi elektronik Cilodong"],
    summary: {
      id: "Perangkat Anda tidak ada di daftar? Konsultasikan dulu, kami periksa apakah bisa ditangani.",
      en: "Device not listed? Ask us first and we will check whether we can take it on.",
    },
    examples: {
      id: ["Konsultasi terlebih dahulu"],
      en: ["Consult with us first"],
    },
  },
];

export const deviceCategories = services.map((s) => ({ value: s.slug, label: s.name }));
