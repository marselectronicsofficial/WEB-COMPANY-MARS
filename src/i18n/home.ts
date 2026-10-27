import type { Lang } from "@/config/site";

/**
 * Homepage copy (story-driven layout).
 * Every claim maps to a verified fact or a real Google review (2021 to 2023).
 * Review quotes are lightly tidied for spelling only; keep them verbatim otherwise.
 */
const id = {
  meta: {
    title: "Mars Electronics | Bengkel Servis Elektronik di Cilodong, Depok sejak 2011",
    description:
      "Bengkel servis elektronik milik CV Mars Electronics di Cilodong, Depok. Laptop, HP, TV, alat rumah tangga dan AC diperiksa dulu, harga disepakati, baru dikerjakan. Garansi 1 bulan.",
  },
  hero: {
    kicker: "Bengkel elektronik di Cilodong, Depok, sejak 2011",
    title: "Kesempatan kedua untuk perangkat elektronik Anda.",
    lead:
      "Banyak perangkat datang ke bengkel kami setelah ditolak di tempat lain. Laptop, HP, TV, alat rumah tangga, sampai AC kami periksa dulu, biayanya disepakati, baru dikerjakan. Setiap perbaikan bergaransi 1 bulan.",
    primary: "Chat WhatsApp",
    secondary: "Isi formulir servis",
    note: "Buka 09.00 sampai 16.00 WIB. Bisa datang langsung, antar jemput, atau panggil teknisi untuk area Depok.",
    quote: "HP Black Shark 2 saya 1 tahun lebih mati total, sekarang sudah hidup lagi.",
    quoteBy: "Adhe S., ulasan Google",
    photoAlt: "Teknisi Mars Electronics memperbaiki papan sirkuit di workshop Cilodong",
  },
  proof: ["dari 76 ulasan Google", "beroperasi sejak 2011", "CV terdaftar sejak 2021", "garansi setiap perbaikan"],
  proofValues: ["4,9", "15 tahun", "Resmi", "1 bulan"],
  story: {
    marker: "Cerita pelanggan",
    title: "Kenapa orang rela jauh-jauh datang ke Cilodong.",
    lead: "Kebanyakan pelanggan menemukan kami dari rekomendasi. Berikut tiga dari 76 ulasan Google, ditulis sendiri oleh mereka.",
    items: [
      {
        from: "Bekasi",
        device: "ROG Phone 5 dan dua Black Shark 3",
        quote:
          "Benerin 3 HP, ROG 5, BS3, BS3. Besoknya udah dikabarin selesai ROG 5. Yang awalnya mati total alhamdulillah hidup lagi normal.",
        author: "Arif Maulana",
      },
      {
        from: "Tangerang",
        device: "Black Shark 2",
        quote: "Service Black Shark 2 langsung jadi dan harga murah, gak kecewa dari Tangerang ke Depok sambil hujan-hujanan.",
        author: "Ryan Kurnia",
      },
      {
        from: "Jawa Timur, dikirim",
        device: "Black Shark 2",
        quote: "Habis mati suri nyala lagi. Ramah, dikasih tahu apa aja yang problem. Gak sia-sia kirim jauh-jauh dari Jawa Timur.",
        author: "CPB Demon",
      },
    ],
    note: "Ulasan ditulis antara 2021 dan 2023.",
    all: "Baca semua ulasan di Google Maps",
  },
  services: {
    marker: "Yang kami kerjakan",
    title: "Dari HP sampai AC, ditangani di satu workshop.",
    lead: "Kami memperbaiki perangkat yang bermasalah. Khusus AC, kami juga melayani cuci dan servis terjadwal.",
    periodic: "Bisa terjadwal",
    detail: "Detail",
    price: "Harga tidak kami pasang di sini, karena biaya baru bisa dihitung setelah perangkat diperiksa.",
    check: "Belum yakin kerusakannya apa? Coba Cek Gejala",
  },
  process: {
    marker: "Cara kerja",
    title: "Diperiksa dulu, dikerjakan setelah Anda setuju.",
    steps: [
      { title: "Ceritakan keluhannya", text: "Lewat WhatsApp atau formulir. Bawa ke workshop, minta dijemput, atau panggil teknisi untuk area Depok." },
      { title: "Kami periksa", text: "Perangkat didiagnosis untuk menemukan sumber masalahnya, bukan sekadar gejalanya." },
      { title: "Anda yang memutuskan", text: "Kerusakan dan biayanya kami jelaskan. Tidak ada pengerjaan tanpa persetujuan Anda." },
      { title: "Diuji, lalu bergaransi", text: "Perangkat diuji ulang sebelum diserahkan dan dilindungi garansi 1 bulan." },
    ],
  },
  owner: {
    marker: "Yang mengerjakan",
    title: "Dipegang langsung oleh Pak Hartoyo.",
    body: [
      "Pak Hartoyo memimpin Mars Electronics sejak 2011 dan masih turun tangan sendiri di meja servis, dari diagnosis sampai pengujian akhir.",
      "Ia juga berpengalaman melatih teknisi elektronik. Bekal itu yang sekarang dipakai untuk membangun kembali tim Mars Electronics.",
    ],
    role: "Direktur Utama, CV Mars Electronics",
    photoPending: "Foto direktur",
    photoSpec: "Potret Pak Hartoyo setengah badan, di meja servis atau depan toko. Rasio 4:5, minimal 960×1200 px.",
    link: "Profil lengkap perusahaan",
  },
  corporate: {
    marker: "Untuk kantor dan institusi",
    title: "Satu kontak untuk perangkat elektronik kantor Anda.",
    body: "Kami terbuka bekerja sama dengan kantor, sekolah, kampus, hotel, dan fasilitas kesehatan di Depok. Penawaran disusun dari hasil diagnosis, tertulis atas nama CV.",
    points: [
      "Penawaran dan invoice atas nama CV Mars Electronics",
      "Perangkat dijemput dari lokasi Anda",
      "Cuci dan servis AC terjadwal untuk ruang kerja",
      "Pernah menangani perangkat fasilitas kesehatan di Depok",
    ],
    cta: "Diskusikan kebutuhan kantor",
    more: "Lihat layanan korporat",
  },
  visit: {
    marker: "Datang ke workshop",
    title: "Kami di Jl. Tole Iskandar, Cilodong.",
    lead: "Datang langsung membuat pemeriksaan lebih cepat. Kalau tidak sempat, perangkat bisa dijemput atau teknisi datang untuk area Depok.",
    faq: "Pertanyaan yang sering diajukan",
    storeAlt: "Tampak depan workshop Mars Electronics di Cilodong, Depok",
  },
  sample: "Foto contoh dari mockup",
};

const en: typeof id = {
  meta: {
    title: "Mars Electronics | Electronics Repair Workshop in Cilodong, Depok since 2011",
    description:
      "The electronics repair workshop of CV Mars Electronics in Cilodong, Depok. Laptops, phones, TVs, home appliances and air conditioners are inspected first, the cost is agreed, then the work begins. One-month warranty.",
  },
  hero: {
    kicker: "Electronics workshop in Cilodong, Depok, since 2011",
    title: "A second chance for your electronics.",
    lead:
      "Many devices reach our workshop after other shops have turned them away. Laptops, phones, TVs, home appliances and air conditioners are inspected first, the cost is agreed, and only then do we start. Every repair carries a one-month warranty.",
    primary: "Chat on WhatsApp",
    secondary: "Fill in the service form",
    note: "Open 09:00 to 16:00 WIB. Drop by, use pickup and delivery, or book a technician visit within Depok.",
    quote: "My Black Shark 2 had been completely dead for over a year. Now it works again.",
    quoteBy: "Adhe S., Google review",
    photoAlt: "A Mars Electronics technician repairing a circuit board at the Cilodong workshop",
  },
  proof: ["from 76 Google reviews", "operating since 2011", "registered company since 2021", "warranty on every repair"],
  proofValues: ["4.9", "15 years", "CV", "1 month"],
  story: {
    marker: "Customer stories",
    title: "Why people travel all the way to Cilodong.",
    lead: "Most customers find us through recommendations. Here are three of our 76 Google reviews, in their own words.",
    items: [
      {
        from: "Bekasi",
        device: "ROG Phone 5 and two Black Shark 3s",
        quote:
          "Had three phones fixed: a ROG 5 and two BS3s. The next day they told me the ROG 5 was done. It had been completely dead and now works normally again.",
        author: "Arif Maulana",
      },
      {
        from: "Tangerang",
        device: "Black Shark 2",
        quote: "My Black Shark 2 was fixed on the spot and the price was low. Worth riding from Tangerang to Depok in the rain.",
        author: "Ryan Kurnia",
      },
      {
        from: "East Java, by courier",
        device: "Black Shark 2",
        quote: "It was as good as dead and now it turns on again. Friendly, and they explained every problem. Worth sending it all the way from East Java.",
        author: "CPB Demon",
      },
    ],
    note: "Reviews written between 2021 and 2023, translated from Indonesian.",
    all: "Read all reviews on Google Maps",
  },
  services: {
    marker: "What we repair",
    title: "From phones to air conditioners, under one roof.",
    lead: "We repair devices that develop problems. For air conditioners we also offer cleaning and scheduled servicing.",
    periodic: "Can be scheduled",
    detail: "Details",
    price: "We don't publish prices here, because the cost can only be worked out once the device has been inspected.",
    check: "Not sure what's wrong? Try the Symptom Check",
  },
  process: {
    marker: "How it works",
    title: "Inspected first, repaired once you agree.",
    steps: [
      { title: "Tell us the problem", text: "On WhatsApp or through the form. Bring it in, have it collected, or book a technician visit within Depok." },
      { title: "We inspect it", text: "The device is diagnosed to find the cause of the fault, not just the symptom." },
      { title: "You decide", text: "We explain the fault and the cost. Nothing is repaired without your approval." },
      { title: "Tested, then guaranteed", text: "Your device is re-tested before handover and covered by a one-month warranty." },
    ],
  },
  owner: {
    marker: "Who does the work",
    title: "Handled personally by Mr Hartoyo.",
    body: [
      "Hartoyo has led Mars Electronics since 2011 and still works at the repair bench himself, from diagnosis to final testing.",
      "He also has experience training electronics technicians, which is what the company is now drawing on to rebuild its team.",
    ],
    role: "Managing Director, CV Mars Electronics",
    photoPending: "Director photo",
    photoSpec: "Half-length portrait of Mr Hartoyo at the repair bench or shopfront. 4:5 ratio, at least 960×1200 px.",
    link: "Full company profile",
  },
  corporate: {
    marker: "For offices and institutions",
    title: "One point of contact for your office electronics.",
    body: "We are open to working with offices, schools, universities, hotels and healthcare facilities in Depok. Quotations are based on the diagnosis and issued in writing by the registered CV.",
    points: [
      "Quotations and invoices issued by CV Mars Electronics",
      "Devices collected from your premises",
      "Scheduled AC cleaning and servicing for workspaces",
      "Experience with equipment for a healthcare facility in Depok",
    ],
    cta: "Discuss your office's needs",
    more: "See corporate services",
  },
  visit: {
    marker: "Visit the workshop",
    title: "Find us on Jl. Tole Iskandar, Cilodong.",
    lead: "Coming in person makes the inspection quicker. If you can't, we can collect the device or send a technician within Depok.",
    faq: "Frequently asked questions",
    storeAlt: "Front of the Mars Electronics workshop in Cilodong, Depok",
  },
  sample: "Sample photo from mockup",
};

export function useHome(lang: Lang) {
  return lang === "en" ? en : id;
}
