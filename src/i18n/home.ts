import type { Lang } from "@/config/site";

/**
 * Homepage copy (story-driven layout).
 * Every claim maps to a verified fact or a real Google review (2021 to 2023).
 * Review quotes are lightly tidied for spelling only; keep them verbatim otherwise.
 */
const id = {
  meta: {
    title: "Servis Elektronik Depok: TV, Laptop, HP & AC | Mars Electronics",
    description:
      "Bengkel servis elektronik milik CV Mars Electronics di Cilodong, Depok. Laptop, HP, TV, alat rumah tangga dan AC diperiksa dulu, harga disepakati, baru dikerjakan. Garansi 1 bulan.",
  },
  hero: {
    kicker: "Bengkel elektronik di Cilodong, Depok, sejak 2011",
    title: "Jasa servis elektronik di Depok, bergaransi 1 bulan.",
    lead:
      "Kami memperbaiki laptop, HP, TV, alat rumah tangga, dan AC. Perangkat dicek dulu, biayanya kami jelaskan, lalu dikerjakan setelah Anda setuju.",
    primary: "Chat WhatsApp",
    secondary: "Isi formulir servis",
    note: "Buka 09.00 sampai 16.00 WIB. Bisa datang langsung, antar jemput, atau panggil teknisi untuk area Depok.",
    quote: "HP Black Shark 2 saya 1 tahun lebih mati total, sekarang sudah hidup lagi.",
    quoteBy: "Adhe S., ulasan Google",
    photoAlt: "Teknisi Mars Electronics memperbaiki papan sirkuit di workshop Cilodong",
  },
  proof: ["ulasan Google", "beroperasi sejak 2011", "CV terdaftar sejak 2021", "garansi setiap perbaikan"],
  proofValues: ["4,9", "15 tahun", "Resmi", "1 bulan"],
  story: {
    marker: "Cerita pelanggan",
    title: "Kata pelanggan kami.",
    lead: "Ulasan asli dari pelanggan kami di Google.",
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
    title: "Perangkat yang kami perbaiki.",
    lead: "Pilih jenis perangkat untuk melihat kerusakan yang biasa kami tangani. Khusus AC, ada juga cuci dan servis rutin.",
    periodic: "Bisa terjadwal",
    detail: "Detail",
    price: "Harga tidak kami cantumkan, karena biaya baru bisa dihitung setelah perangkat dicek.",
    check: "Belum yakin kerusakannya apa? Coba Cek Gejala",
  },
  process: {
    marker: "Cara kerja",
    title: "Cara servis di Mars Electronics.",
    steps: [
      { title: "Hubungi kami", text: "Chat lewat WhatsApp. Perangkat bisa dibawa ke workshop, dijemput, atau teknisi datang (area Depok)." },
      { title: "Kami cek", text: "Teknisi mencari penyebab kerusakannya." },
      { title: "Anda setujui biayanya", text: "Kerusakan dan biayanya kami jelaskan. Dikerjakan hanya setelah Anda setuju." },
      { title: "Selesai, bergaransi", text: "Perangkat dites dulu sebelum diserahkan. Garansi 1 bulan." },
    ],
  },
  team: {
    marker: "Alasan memilih kami",
    title: "Kenapa memilih Mars Electronics?",
    body: "Bengkel servis elektronik di Depok yang sudah dipercaya pelanggan sejak 2011.",
    points: [
      { title: "Teknisi berpengalaman", text: "Menangani perbaikan elektronik sejak 2011, termasuk kasus berat seperti HP mati total." },
      { title: "Biaya jelas di depan", text: "Kerusakan dan biayanya dijelaskan dulu. Dikerjakan setelah Anda setuju." },
      { title: "Dites sebelum diserahkan", text: "Setiap perangkat dicek ulang sebelum dikembalikan ke Anda." },
      { title: "Garansi 1 bulan", text: "Kalau keluhan yang sama muncul lagi, kami tangani sesuai ketentuan garansi." },
    ],
    link: "Tentang Mars Electronics",
  },
  corporate: {
    marker: "Untuk kantor dan institusi",
    title: "Servis elektronik untuk kantor dan institusi.",
    body: "Kami melayani kantor, sekolah, kampus, hotel, dan fasilitas kesehatan di Depok. Setelah perangkat dicek, penawaran dibuat tertulis atas nama CV Mars Electronics.",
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
    title: "Lokasi workshop kami.",
    lead: "Jl. Tole Iskandar, Cilodong, Depok. Tidak sempat datang? Perangkat bisa dijemput, atau teknisi datang untuk area Depok.",
    faq: "Pertanyaan yang sering diajukan",
    storeAlt: "Tampak depan workshop Mars Electronics di Cilodong, Depok",
  },
  sample: "Foto contoh dari mockup",
};

const en: typeof id = {
  meta: {
    title: "Electronics Repair in Depok: TV, Laptop, Phone & AC | Mars Electronics",
    description:
      "The electronics repair workshop of CV Mars Electronics in Cilodong, Depok. Laptops, phones, TVs, home appliances and air conditioners are inspected first, the cost is agreed, then the work begins. One-month warranty.",
  },
  hero: {
    kicker: "Electronics workshop in Cilodong, Depok, since 2011",
    title: "Electronics repair in Depok, with a 1-month warranty.",
    lead:
      "We repair laptops, phones, TVs, home appliances and air conditioners. We check the device first, explain the cost, and start once you agree.",
    primary: "Chat on WhatsApp",
    secondary: "Fill in the service form",
    note: "Open 09:00 to 16:00 WIB. Drop by, use pickup and delivery, or book a technician visit within Depok.",
    quote: "My Black Shark 2 had been completely dead for over a year. Now it works again.",
    quoteBy: "Adhe S., Google review",
    photoAlt: "A Mars Electronics technician repairing a circuit board at the Cilodong workshop",
  },
  proof: ["Google reviews", "operating since 2011", "registered company since 2021", "warranty on every repair"],
  proofValues: ["4.9", "15 years", "CV", "1 month"],
  story: {
    marker: "Customer stories",
    title: "What our customers say.",
    lead: "Real reviews from our customers on Google.",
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
    title: "Devices we repair.",
    lead: "Pick a device to see the faults we usually handle. For air conditioners we also offer cleaning and regular servicing.",
    periodic: "Can be scheduled",
    detail: "Details",
    price: "We don't list prices, because the cost can only be worked out after the device is checked.",
    check: "Not sure what's wrong? Try the Symptom Check",
  },
  process: {
    marker: "How it works",
    title: "How a repair works.",
    steps: [
      { title: "Contact us", text: "Message us on WhatsApp. Bring the device in, have it collected, or book a technician visit (Depok)." },
      { title: "We check it", text: "A technician finds the cause of the fault." },
      { title: "You approve the cost", text: "We explain the fault and the cost. Work starts only after you agree." },
      { title: "Done, with warranty", text: "The device is tested before handover. One-month warranty." },
    ],
  },
  team: {
    marker: "Why choose us",
    title: "Why choose Mars Electronics?",
    body: "An electronics repair workshop in Depok, trusted by customers since 2011.",
    points: [
      { title: "Experienced technicians", text: "Repairing electronics since 2011, including tough cases such as completely dead phones." },
      { title: "Clear costs up front", text: "We explain the fault and the cost first. Work starts once you agree." },
      { title: "Tested before handover", text: "Every device is checked again before it goes back to you." },
      { title: "One-month warranty", text: "If the same problem returns, we handle it under the warranty terms." },
    ],
    link: "About Mars Electronics",
  },
  corporate: {
    marker: "For offices and institutions",
    title: "Electronics repair for offices and institutions.",
    body: "We serve offices, schools, universities, hotels and healthcare facilities in Depok. Once the devices are checked, we send a written quotation from CV Mars Electronics.",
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
    title: "Our workshop.",
    lead: "Jl. Tole Iskandar, Cilodong, Depok. Can't come in? We can collect the device, or send a technician within Depok.",
    faq: "Frequently asked questions",
    storeAlt: "Front of the Mars Electronics workshop in Cilodong, Depok",
  },
  sample: "Sample photo from mockup",
};

export function useHome(lang: Lang) {
  return lang === "en" ? en : id;
}
