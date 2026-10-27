import { site, type Lang } from "@/config/site";

/**
 * Copy for the redesigned sections and new pages.
 * The English object must keep the same shape as Indonesian.
 */
const id = {
  nav: {
    diagnose: "Cek Gejala",
    contactUs: "Hubungi Kami",
    status: "Cek Status Servis",
    faq: "FAQ",
    articles: "Artikel",
    help: "Bantuan",
    allServices: "Semua layanan",
    helpLead: "Alat bantu sebelum dan sesudah servis",
    diagnoseDesc: "Cek gejala dan langkah aman pertama",
    statusDesc: "Tanyakan progres perangkat Anda",
    warrantyDesc: "Ketentuan dan cara klaim",
    faqDesc: "Jawaban untuk pertanyaan umum",
  },

  hero: {
    badge: "Relaunch 2026 · Cilodong, Depok",
    titleA: "Servis elektronik yang",
    titleHighlight: "jujur dan bertanggung jawab",
    titleB: "sejak 2011.",
    lead:
      "Laptop, smartphone, TV, AC sampai perangkat kantor. Setiap perangkat didiagnosis dulu, estimasinya dijelaskan, dan dikerjakan setelah Anda setuju. Untuk rumah tangga, kantor, dan institusi.",
    chips: ["Diagnosis dulu", "Garansi 1 bulan", "Antar jemput"],
    cardSince: "Beroperasi sejak",
    cardRating: "Rating Google",
    cardWarranty: "Garansi servis",
    cardWarrantyValue: "1 bulan",
    figureLabel: "Ilustrasi papan sirkuit elektronik",
    scroll: "Gulir",
  },

  hero2: {
    badge: "Sejak 2011 di Depok",
    titleA: "Solusi Perbaikan",
    titleB: "Elektronik Terpercaya",
    lead: "Mars Electronics melayani perbaikan berbagai perangkat elektronik untuk kebutuhan pribadi maupun perusahaan. Aman, transparan, bergaransi, dan dikerjakan oleh teknisi berpengalaman.",
    trust: [
      { title: "Aman", text: "Proses jelas dan transparan" },
      { title: "Bergaransi", text: "1 bulan garansi setiap perbaikan" },
      { title: "Berpengalaman", text: "Sejak 2011 melayani Depok" },
    ],
    ctaWa: "Konsultasi via WhatsApp",
    ctaQuote: "Ajukan Penawaran",
    onsiteTitle: "Layanan Panggilan Area Depok",
    onsiteText: "Teknisi dapat datang langsung ke lokasi untuk area Depok dan sekitarnya.",
    onsiteLink: "Jadwalkan kunjungan",
    warrantyTitle: "Garansi 1 Bulan",
    warrantyText: "Setiap perbaikan dilindungi garansi sesuai ketentuan.",
    photoAlt: "Teknisi Mars Electronics memperbaiki perangkat di workshop",
    photoPending: "Foto workshop akan ditampilkan di sini",
  },

  strip: {
    label: "Kategori layanan",
    items: {
      "laptop-komputer": { name: "Laptop & Komputer", text: "Perbaikan hardware dan software" },
      smartphone: { name: "Smartphone", text: "Berbagai merek dan tipe" },
      tv: { name: "TV & Elektronik", text: "LED, LCD, dan audio-video" },
      "rumah-tangga": { name: "Peralatan Rumah Tangga", text: "Mesin cuci dan perangkat dapur" },
      ac: { name: "Servis AC", text: "Cuci, servis berkala, perbaikan" },
      "perangkat-kantor": { name: "Elektronik Kantor", text: "Perangkat operasional kantor" },
      lainnya: { name: "Perangkat Lainnya", text: "Konsultasikan dulu dengan kami" },
    } as Record<string, { name: string; text: string }>,
  },

  about2: {
    pill: "Tentang Kami",
    title: "Mars Electronics",
    body: [
      "Mars Electronics adalah usaha yang bergerak di bidang perbaikan berbagai perangkat elektronik. Kami melayani pelanggan sejak 2011 dan berlokasi di Cilodong, Depok, Jawa Barat, dengan nama badan usaha CV MARS ELECTRONICS.",
      "Dengan pengalaman lebih dari satu dekade, kami terus berkomitmen memberikan layanan perbaikan yang aman, transparan, dan bergaransi untuk pelanggan perorangan maupun perusahaan.",
    ],
    cta: "Lebih Mengenal Kami",
    sinceTitle: "Sejak 2011",
    sinceText: "Melayani perbaikan elektronik di Depok dan sekitarnya",
    photoAlt: "Workshop Mars Electronics di Cilodong, Depok",
    highlights: [
      { title: "Sejak 2011", text: "Berpengalaman menangani berbagai perangkat elektronik" },
      { title: "Pelanggan Perorangan & Perusahaan", text: "Dari rumah tangga hingga institusi" },
      { title: "Berbasis di Depok", text: "Melayani area Depok dan sekitarnya, termasuk kunjungan ke lokasi" },
      { title: "Garansi 1 Bulan", text: "Setiap perbaikan kami berikan garansi" },
      { title: "Badan Usaha Resmi", text: "Terdaftar sebagai CV sejak November 2021" },
    ],
  },

  servicesGrid: {
    pill: "Layanan Kami",
    title: "Perbaikan Berbagai Perangkat Elektronik",
    lead: "Kami melayani perbaikan berbagai jenis perangkat elektronik, baik untuk kebutuhan pribadi maupun perusahaan, dengan standar kerja yang aman, transparan, dan bergaransi.",
    all: "Lihat Semua Layanan",
    askTitle: "Perangkat Anda tidak ada di daftar?",
    askText: "Ceritakan perangkat dan kendalanya, kami cek apakah bisa ditangani.",
    askCta: "Tanya via WhatsApp",
    askWa: "Halo Mars Electronics, saya ingin menanyakan perbaikan perangkat berikut:\n\nPerangkat: \nKendala: ",
  },

  stats: {
    eyebrow: "Dalam angka",
    items: [
      { value: 15, suffix: "+", label: "Tahun pengalaman", note: "Sejak 2011" },
      { value: site.googleReviews.rating, suffix: "", label: "Rating Google", note: `Dari ${site.googleReviews.count} ulasan`, decimals: 1 },
      { value: 7, suffix: "", label: "Kategori layanan", note: "Dari HP sampai AC" },
      { value: 1, suffix: " bln", label: "Garansi servis", note: "Untuk keluhan yang sama" },
    ],
  },

  bento: {
    eyebrow: "Layanan",
    title: "Satu workshop untuk hampir semua perangkat elektronik.",
    lead: "Fokus kami perbaikan saat perangkat bermasalah. Khusus AC, tersedia cuci dan servis berkala.",
    detail: "Lihat detail",
    consult: "Konsultasi",
  },

  quick: {
    eyebrow: "Cek gejala",
    title: "Perangkat bermasalah? Cek gejalanya dulu.",
    lead: "Pilih perangkat dan gejala yang dialami. Anda akan mendapat langkah aman pertama dan saran apakah perlu segera dibawa ke workshop.",
    step1: "Pilih perangkat",
    step2: "Pilih gejala",
    step3: "Saran awal",
    pickDevice: "Pilih jenis perangkat terlebih dahulu.",
    pickSymptom: "Pilih gejala yang paling mirip.",
    urgency: { low: "Bisa dijadwalkan", medium: "Sebaiknya segera diperiksa", high: "Hentikan pemakaian, segera bawa" },
    disclaimer: "Saran ini bersifat umum dan bukan pengganti pemeriksaan. Jangan membongkar bagian dalam atau kelistrikan perangkat sendiri.",
    toWa: "Konsultasikan via WhatsApp",
    toForm: "Ajukan servis untuk gejala ini",
    reset: "Mulai ulang",
    waIntro: "Halo Mars Electronics, saya sudah mencoba Cek Gejala di website.",
    waDevice: "Perangkat",
    waSymptom: "Gejala",
    openFull: "Buka halaman Cek Gejala",
  },

  process: {
    eyebrow: "Alur servis",
    title: "Enam langkah, tanpa kejutan biaya.",
  },

  why: {
    eyebrow: "Mengapa Mars",
    quote: "Kalau tidak layak diperbaiki, kami bilang apa adanya.",
    quoteBy: "Prinsip kerja Mars Electronics",
  },

  testimonials: {
    eyebrow: "Kata pelanggan",
    title: "Kepercayaan yang tumbuh dari mulut ke mulut.",
  },

  support: { eyebrow: "Layanan pendukung", title: "Dari antar jemput sampai garansi, semuanya jelas." },
  faqTeaser: {
    eyebrow: "Pertanyaan umum",
    title: "Yang sering ditanyakan",
    all: "Lihat semua FAQ",
  },

  articlesTeaser: {
    eyebrow: "Tips & panduan",
    title: "Panduan singkat dari meja workshop",
    all: "Semua artikel",
    read: "Baca",
    minutes: (n: number) => `${n} menit baca`,
  },

  serviceDetail: {
    titleSuffix: "di Depok | Mars Electronics",
    symptomsEyebrow: "Gejala umum",
    symptomsTitle: "Kendala yang sering kami tangani",
    checksEyebrow: "Yang kami periksa",
    checksTitle: "Pemeriksaan sebelum perbaikan",
    tipsEyebrow: "Tips perawatan",
    faqEyebrow: "Tanya jawab",
    related: "Layanan lainnya",
    relatedArticle: "Artikel terkait",
    periodicBadge: "Tersedia servis berkala",
    repairBadge: "Perbaikan saat ada kendala",
    cta: "Ajukan servis",
  },

  diagnosePage: {
    title: "Cek Gejala Kerusakan Elektronik | Mars Electronics",
    description:
      "Cek gejala kerusakan laptop, HP, TV, AC, dan elektronik lain secara cepat. Dapatkan langkah aman pertama dan saran kapan perlu dibawa ke teknisi.",
    heading: "Cek gejala",
    lead: "Kenali gejalanya, lakukan langkah aman pertama, lalu putuskan langkah berikutnya bersama teknisi kami.",
  },

  statusPage: {
    title: "Cek Status Servis | Mars Electronics",
    description: "Tanyakan progres perbaikan perangkat Anda di Mars Electronics dengan nomor nota dan nama pemilik.",
    heading: "Cek status servis",
    lead: "Masukkan data nota servis Anda. Halaman ini tidak menampilkan status otomatis: pertanyaan Anda dikirim ke Mars Electronics lewat WhatsApp dan dijawab pada jam operasional.",
    receipt: "Nomor nota servis",
    receiptHint: "Tertera pada nota saat perangkat diserahkan. Kosongkan bila tidak ada.",
    name: "Nama pemilik",
    device: "Perangkat yang diservis",
    devicePlaceholder: "Contoh: TV Samsung 43 inci",
    date: "Tanggal penyerahan (opsional)",
    submit: "Tanyakan status via WhatsApp",
    note: "Status servis dikonfirmasi langsung oleh Mars Electronics melalui WhatsApp.",
    waIntro: "Halo Mars Electronics, saya ingin menanyakan status servis.",
    errName: "Mohon isi nama pemilik.",
    errDevice: "Mohon isi perangkat yang diservis.",
    sideTitle: "Kapan sebaiknya bertanya?",
    side: [
      "Setelah estimasi disetujui, perkiraan waktu pengerjaan sudah disampaikan bersama hasil diagnosis.",
      "Waktu pengerjaan bergantung pada kerusakan dan ketersediaan suku cadang.",
      "Pesan di luar jam operasional akan kami balas pada jam operasional berikutnya.",
    ],
  },

  faqPage: {
    title: "FAQ Servis Elektronik | Mars Electronics",
    description: "Jawaban atas pertanyaan umum seputar servis, biaya, garansi, dan kerja sama perusahaan di Mars Electronics Depok.",
    heading: "Pertanyaan yang sering diajukan",
    lead: "Belum menemukan jawabannya? Hubungi kami lewat WhatsApp, kami bantu jelaskan.",
    groups: { umum: "Umum", biaya: "Biaya", garansi: "Garansi", korporat: "Perusahaan & institusi" },
  },

  articlesPage: {
    title: "Artikel & Tips Perawatan Elektronik | Mars Electronics",
    description: "Tips merawat dan menangani kerusakan laptop, HP, TV, dan AC dari Mars Electronics, Depok.",
    heading: "Tips & panduan",
    lead: "Panduan praktis seputar perawatan dan kerusakan perangkat elektronik, ditulis dari pengalaman di workshop.",
    back: "Semua artikel",
    published: "Terbit",
    ctaTitle: "Butuh pemeriksaan langsung?",
    ctaBody: "Bawa perangkat ke workshop kami di Cilodong, jadwalkan kunjungan teknisi, atau ajukan servis secara online.",
    otherLang: "Read in English",
  },

  footerCta: {
    title: "Perangkat Anda layak dapat kesempatan kedua.",
    body: "Ceritakan kendalanya, kami bantu periksa.",
  },
};

type Extra = typeof id;

const en: Extra = {
  nav: {
    diagnose: "Symptom Check",
    contactUs: "Contact Us",
    status: "Check Repair Status",
    faq: "FAQ",
    articles: "Articles",
    help: "Help",
    allServices: "All services",
    helpLead: "Tools for before and after your repair",
    diagnoseDesc: "Check symptoms and safe first steps",
    statusDesc: "Ask about your device's progress",
    warrantyDesc: "Terms and how to claim",
    faqDesc: "Answers to common questions",
  },

  hero: {
    badge: "Relaunch 2026 · Cilodong, Depok",
    titleA: "Electronics repair that is",
    titleHighlight: "honest and accountable",
    titleB: "since 2011.",
    lead:
      "Laptops, smartphones, TVs, air conditioners and office equipment. Every device is diagnosed first, the estimate is explained, and work begins only once you approve. For households, offices and institutions.",
    chips: ["Diagnosis first", "One-month warranty", "Pickup & delivery"],
    cardSince: "Operating since",
    cardRating: "Google rating",
    cardWarranty: "Service warranty",
    cardWarrantyValue: "1 month",
    figureLabel: "Illustration of an electronic circuit board",
    scroll: "Scroll",
  },

  hero2: {
    badge: "Since 2011 in Depok",
    titleA: "Trusted Electronics",
    titleB: "Repair Solutions",
    lead: "Mars Electronics repairs a wide range of electronic devices for households and businesses. Safe, transparent, guaranteed, and handled by experienced technicians.",
    trust: [
      { title: "Safe", text: "A clear, transparent process" },
      { title: "Guaranteed", text: "1-month warranty on every repair" },
      { title: "Experienced", text: "Serving Depok since 2011" },
    ],
    ctaWa: "Consult on WhatsApp",
    ctaQuote: "Request a Quote",
    onsiteTitle: "On-site Service in Depok",
    onsiteText: "A technician can come to your location within Depok and the surrounding area.",
    onsiteLink: "Book a visit",
    warrantyTitle: "1-Month Warranty",
    warrantyText: "Every repair is covered by a warranty, subject to our terms.",
    photoAlt: "A Mars Electronics technician repairing a device in the workshop",
    photoPending: "Workshop photo will appear here",
  },

  strip: {
    label: "Service categories",
    items: {
      "laptop-komputer": { name: "Laptops & Computers", text: "Hardware and software repair" },
      smartphone: { name: "Smartphones", text: "Many brands and models" },
      tv: { name: "TV & Electronics", text: "LED, LCD and audio-visual" },
      "rumah-tangga": { name: "Home Appliances", text: "Washing machines and kitchen devices" },
      ac: { name: "AC Service", text: "Cleaning, scheduled service, repair" },
      "perangkat-kantor": { name: "Office Electronics", text: "Operational office equipment" },
      lainnya: { name: "Other Devices", text: "Ask us first" },
    } as Record<string, { name: string; text: string }>,
  },

  about2: {
    pill: "About Us",
    title: "Mars Electronics",
    body: [
      "Mars Electronics is a business dedicated to repairing a wide range of electronic devices. We have served customers since 2011 from Cilodong, Depok, West Java, under the registered company CV MARS ELECTRONICS.",
      "With more than a decade of experience, we remain committed to repairs that are safe, transparent and guaranteed, for individuals and businesses alike.",
    ],
    cta: "Get to Know Us",
    sinceTitle: "Since 2011",
    sinceText: "Repairing electronics in Depok and the surrounding area",
    photoAlt: "The Mars Electronics workshop in Cilodong, Depok",
    highlights: [
      { title: "Since 2011", text: "Experienced with a wide range of electronic devices" },
      { title: "Individuals & Businesses", text: "From households to institutions" },
      { title: "Based in Depok", text: "Serving Depok and nearby areas, including on-site visits" },
      { title: "1-Month Warranty", text: "Every repair comes with a warranty" },
      { title: "Registered Company", text: "Incorporated as a CV in November 2021" },
    ],
  },

  servicesGrid: {
    pill: "Our Services",
    title: "Repairs for All Kinds of Electronics",
    lead: "We repair many types of electronic devices for personal and business needs, working to safe, transparent and guaranteed standards.",
    all: "View All Services",
    askTitle: "Don't see your device?",
    askText: "Tell us about the device and the problem, and we'll check whether we can take it on.",
    askCta: "Ask on WhatsApp",
    askWa: "Hello Mars Electronics, I would like to ask about repairing this device:\n\nDevice: \nIssue: ",
  },

  stats: {
    eyebrow: "By the numbers",
    items: [
      { value: 15, suffix: "+", label: "Years of experience", note: "Since 2011" },
      { value: site.googleReviews.rating, suffix: "", label: "Google rating", note: `From ${site.googleReviews.count} reviews`, decimals: 1 },
      { value: 7, suffix: "", label: "Service categories", note: "From phones to AC" },
      { value: 1, suffix: " mo", label: "Service warranty", note: "On the same issue" },
    ],
  },

  bento: {
    eyebrow: "Services",
    title: "One workshop for almost every electronic device.",
    lead: "We focus on repairs when something goes wrong. For air conditioners, we also offer cleaning and scheduled servicing.",
    detail: "View details",
    consult: "Ask us",
  },

  quick: {
    eyebrow: "Symptom check",
    title: "Device acting up? Check the symptoms first.",
    lead: "Choose your device and the symptom you are seeing. You'll get safe first steps and advice on whether it should come into the workshop soon.",
    step1: "Choose device",
    step2: "Choose symptom",
    step3: "First advice",
    pickDevice: "Choose a device type first.",
    pickSymptom: "Choose the closest symptom.",
    urgency: { low: "Can be scheduled", medium: "Have it checked soon", high: "Stop using it, bring it in now" },
    disclaimer: "This advice is general and does not replace an inspection. Please don't open up the device's internals or electrics yourself.",
    toWa: "Ask us on WhatsApp",
    toForm: "Request service for this issue",
    reset: "Start over",
    waIntro: "Hello Mars Electronics, I have just used the Symptom Check on your website.",
    waDevice: "Device",
    waSymptom: "Symptom",
    openFull: "Open the Symptom Check page",
  },

  process: {
    eyebrow: "How it works",
    title: "Six steps, no surprise charges.",
  },

  why: {
    eyebrow: "Why Mars",
    quote: "If it isn't worth repairing, we'll tell you straight.",
    quoteBy: "The Mars Electronics working principle",
  },

  testimonials: {
    eyebrow: "Customer feedback",
    title: "Trust built by word of mouth.",
  },

  support: { eyebrow: "Support services", title: "From pickup to warranty, everything is clear." },
  faqTeaser: {
    eyebrow: "Common questions",
    title: "Frequently asked",
    all: "See all FAQs",
  },

  articlesTeaser: {
    eyebrow: "Tips & guides",
    title: "Short guides from the workshop bench",
    all: "All articles",
    read: "Read",
    minutes: (n: number) => `${n} min read`,
  },

  serviceDetail: {
    titleSuffix: "in Depok | Mars Electronics",
    symptomsEyebrow: "Common symptoms",
    symptomsTitle: "Issues we regularly handle",
    checksEyebrow: "What we check",
    checksTitle: "Inspection before repair",
    tipsEyebrow: "Care tips",
    faqEyebrow: "Q&A",
    related: "Other services",
    relatedArticle: "Related article",
    periodicBadge: "Scheduled service available",
    repairBadge: "Repaired when issues arise",
    cta: "Request service",
  },

  diagnosePage: {
    title: "Electronics Symptom Check | Mars Electronics",
    description:
      "Quickly check symptoms for laptops, phones, TVs, air conditioners and other electronics. Get safe first steps and advice on when to see a technician.",
    heading: "Symptom check",
    lead: "Recognise the symptom, take a safe first step, then decide what comes next with our technician.",
  },

  statusPage: {
    title: "Check Repair Status | Mars Electronics",
    description: "Ask about the progress of your repair at Mars Electronics using your receipt number and name.",
    heading: "Check repair status",
    lead: "Enter your service receipt details. This page does not show an automatic status: your question goes to Mars Electronics on WhatsApp and is answered during opening hours.",
    receipt: "Service receipt number",
    receiptHint: "Printed on the receipt you received at drop-off. Leave blank if you don't have one.",
    name: "Owner's name",
    device: "Device being repaired",
    devicePlaceholder: "Example: Samsung 43-inch TV",
    date: "Drop-off date (optional)",
    submit: "Ask for status on WhatsApp",
    note: "Repair status is confirmed directly by Mars Electronics on WhatsApp.",
    waIntro: "Hello Mars Electronics, I would like to check my repair status.",
    errName: "Please enter the owner's name.",
    errDevice: "Please enter the device being repaired.",
    sideTitle: "When is a good time to ask?",
    side: [
      "Once you approve the estimate, the expected repair time is shared together with the diagnosis.",
      "Repair time depends on the fault and parts availability.",
      "Messages sent outside opening hours are answered during the next opening hours.",
    ],
  },

  faqPage: {
    title: "Electronics Repair FAQ | Mars Electronics",
    description: "Answers to common questions about repairs, pricing, warranty and business partnerships at Mars Electronics, Depok.",
    heading: "Frequently asked questions",
    lead: "Can't find your answer? Message us on WhatsApp and we'll help.",
    groups: { umum: "General", biaya: "Pricing", garansi: "Warranty", korporat: "Companies & institutions" },
  },

  articlesPage: {
    title: "Electronics Care Tips & Guides | Mars Electronics",
    description: "Tips for caring for and dealing with faults in laptops, phones, TVs and air conditioners from the Mars Electronics team in Depok.",
    heading: "Tips & guides",
    lead: "Practical guides on caring for electronics and handling common faults, written from experience at the workshop.",
    back: "All articles",
    published: "Published",
    ctaTitle: "Need a hands-on inspection?",
    ctaBody: "Bring your device to our workshop in Cilodong, book a technician visit, or request a service online.",
    otherLang: "Baca dalam Bahasa Indonesia",
  },

  footerCta: {
    title: "Your device deserves a second chance.",
    body: "Tell us what's wrong and we'll take a look.",
  },
};

const extras: Record<Lang, Extra> = { id, en };

export function useX(lang: Lang): Extra {
  return extras[lang];
}
