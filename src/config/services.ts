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
  summary: { id: string; en: string };
  examples: { id: string[]; en: string[] };
}

export const services: Service[] = [
  {
    slug: "laptop-komputer",
    icon: "laptop",
    periodic: false,
    name: { id: "Servis Laptop & Komputer", en: "Laptop & Computer Repair" },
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
    icon: "phone",
    periodic: false,
    name: { id: "Servis Smartphone & Perangkat Komunikasi", en: "Smartphone & Communication Device Repair" },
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
    icon: "tv",
    periodic: false,
    name: { id: "Servis TV & Elektronik Konsumen", en: "TV & Consumer Electronics Repair" },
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
    icon: "home",
    periodic: false,
    name: { id: "Servis Elektronik Rumah Tangga", en: "Home Electronics Repair" },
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
    icon: "ac",
    periodic: true,
    name: { id: "Servis AC", en: "Air Conditioner Service" },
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
    icon: "office",
    periodic: false,
    name: { id: "Servis Perangkat Elektronik Kantor", en: "Office Electronics Repair" },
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
    icon: "chip",
    periodic: false,
    name: { id: "Perbaikan Elektronik Lainnya", en: "General Electronics Repair" },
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
