/**
 * Historical track record. Everything here comes from real Google Maps
 * reviews of Mars Electronics (written 2021 to 2023). Quotes are lightly
 * tidied for spelling only. Do not add entries that cannot be verified.
 */

export interface Review {
  author: string;
  quote: string;
  translation: string;
}

export const reviews: Review[] = [
  {
    author: "Wahyu Pd",
    quote:
      "Pelayanan sangat baik dan ramah, bisa dilihat langsung. Harga jauh lebih murah dari konter lain. Pengerjaan baik dan cepat, dapat garansi juga.",
    translation:
      "Very friendly service, and you can watch the work being done. Prices are far lower than other shops. Good, fast workmanship, with a warranty too.",
  },
  {
    author: "muhamad nurrokhim",
    quote:
      "Sudah dicoba servis di tempat lain tidak bisa, malah tambah parah. Cuma di sini yang bisa membetulkan HP saya dari mati total menjadi normal. Respon juga cepat.",
    translation:
      "Other repair shops could not fix it and only made it worse. This was the only place that brought my phone back from completely dead to working normally. Quick to respond as well.",
  },
  {
    author: "Abdurrohman",
    quote:
      "Servisnya cepat, dapat dipercaya, tidak bertele-tele. Memang benar-benar dicek dan profesional.",
    translation: "Fast, trustworthy service with no runaround. They genuinely check the device and work professionally.",
  },
  {
    author: "Sutan Sahlan",
    quote: "Barang original, pelayanan ramah dan cepat respon. Dikasih garansi juga.",
    translation: "Genuine parts, friendly service and quick replies. They also gave a warranty.",
  },
  {
    author: "Arif Maulana",
    quote:
      "Benerin tiga HP sekaligus. Besoknya sudah dikabari satu selesai. Yang awalnya mati total hidup lagi normal. Jauh-jauh dari Bekasi tapi memuaskan.",
    translation:
      "Had three phones repaired at once. The next day they told me the first one was done. A unit that was completely dead works normally again. Worth the trip from Bekasi.",
  },
  {
    author: "Anneliese Yoer",
    quote: "Tempat servis TV dan handphone. Recommended.",
    translation: "A repair shop for TVs and phones. Recommended.",
  },
];

export const caseTypes = {
  power:{id:"Mati total",en:"No power"},
  startup:{id:"Restart & bootloop",en:"Restart & boot loop"},
  sensors:{id:"Sensor",en:"Sensors"},
};
export const deviceTypes = {
  phone:{id:"Ponsel",en:"Phones"}, laptop:{id:"Laptop",en:"Laptops"},
  appliance:{id:"Rumah tangga",en:"Appliances"}, office:{id:"Perangkat kantor",en:"Office equipment"}
};
export interface RepairCase {
  kind: keyof typeof deviceTypes;
  issue: keyof typeof caseTypes;
  device: string;
  problem: { id: string; en: string };
  outcome: { id: string; en: string };
}

export const repairCases: RepairCase[] = [
  {
    kind: "phone", issue: "power",
    device: "Black Shark 2 / 2 Pro",
    problem: {
      id: "Mati total, sebagian sudah lebih dari satu tahun dan ditolak tempat servis lain.",
      en: "Completely dead, some for over a year after other shops declined them.",
    },
    outcome: {
      id: "Kembali menyala normal. Kasus ini paling sering disebut dalam ulasan pelanggan.",
      en: "Restored to normal operation. The case customers mention most often in reviews.",
    },
  },
  {
    kind: "phone", issue: "startup",
    device: "LG V50S ThinQ",
    problem: {
      id: "Unit baru dibeli, langsung restart setiap kali dinyalakan.",
      en: "Newly purchased unit restarting every time it powered on.",
    },
    outcome: { id: "Kembali normal setelah diperiksa dan diperbaiki.", en: "Back to normal after diagnosis and repair." },
  },
  {
    kind: "phone", issue: "power",
    device: "ASUS ROG Phone 5",
    problem: { id: "Mati total.", en: "Completely dead." },
    outcome: {
      id: "Selesai dan pelanggan dikabari keesokan harinya.",
      en: "Repaired, with the customer notified the following day.",
    },
  },
  {
    kind: "phone", issue: "startup",
    device: "Android",
    problem: { id: "Bootloop dan IMEI hilang.", en: "Boot loop and missing IMEI." },
    outcome: { id: "Tertangani dan bergaransi.", en: "Resolved and covered by warranty." },
  },
  {
    kind: "phone", issue: "sensors",
    device: "LG",
    problem: { id: "Seluruh sensor tidak berfungsi.", en: "All sensors stopped working." },
    outcome: { id: "Semua sensor kembali berfungsi normal.", en: "All sensors working normally again." },
  },
];
