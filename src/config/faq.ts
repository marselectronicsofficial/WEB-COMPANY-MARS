/** General FAQ (shown on /faq/ and partly on the homepage). */
export interface FaqItem {
  q: { id: string; en: string };
  a: { id: string; en: string };
  group: "umum" | "biaya" | "garansi" | "korporat";
}

export const faq: FaqItem[] = [
  {
    group: "umum",
    q: { id: "Di mana lokasi workshop Mars Electronics?", en: "Where is the Mars Electronics workshop?" },
    a: {
      id: "Workshop kami ada di Sukamaju, Cilodong, Kota Depok. Alamat lengkap dan petunjuk arah bisa dilihat di halaman Kontak.",
      en: "Our workshop is in Sukamaju, Cilodong, Depok. The full address and directions are on the Contact page.",
    },
  },
  {
    group: "umum",
    q: { id: "Jam berapa workshop buka?", en: "What are your opening hours?" },
    a: {
      id: "Workshop buka setiap hari pukul 09.00 sampai 17.00 WIB. Sebaiknya hubungi kami lewat WhatsApp sebelum datang supaya kami bisa bersiap.",
      en: "The workshop is open every day from 09:00 to 17:00 WIB. It's best to message us on WhatsApp before visiting so we can be ready for you.",
    },
  },
  {
    group: "umum",
    q: { id: "Bagaimana cara menghubungi Mars Electronics?", en: "How can I contact Mars Electronics?" },
    a: {
      id: "Lewat WhatsApp di 0851-7673-0848, email ke mars@marselectronics.co.id, atau isi formulir permintaan servis di website ini.",
      en: "Message us on WhatsApp at +62 851-7673-0848, email mars@marselectronics.co.id, or fill in the service request form on this website.",
    },
  },
  {
    group: "umum",
    q: { id: "Apakah perangkat bisa dijemput?", en: "Can you collect my device?" },
    a: {
      id: "Bisa, untuk wilayah Depok dan sekitarnya. Ketersediaan dan biayanya kami konfirmasi saat Anda menghubungi kami. Sebelum diserahkan, kami sarankan backup data penting di perangkat.",
      en: "Yes, within Depok and nearby areas. We confirm availability and charges when you get in touch. Before handing it over, we recommend backing up any important data.",
    },
  },
  {
    group: "umum",
    q: { id: "Perangkat apa saja yang bisa diperbaiki di Mars Electronics?", en: "Which devices does Mars Electronics repair?" },
    a: {
      id: "Laptop dan komputer, smartphone dan perangkat komunikasi, TV LED dan LCD serta perangkat audio-video, elektronik rumah tangga, AC (termasuk cuci dan servis berkala), dan perangkat elektronik kantor. Untuk perangkat lain, tanyakan dulu lewat WhatsApp.",
      en: "Laptops and computers, smartphones and communication devices, LED and LCD TVs and audio-visual equipment, home appliances, air conditioners (including cleaning and periodic servicing) and office electronics. For anything else, ask us on WhatsApp first.",
    },
  },
  {
    group: "umum",
    q: { id: "Apakah teknisi bisa datang ke rumah atau kantor?", en: "Can a technician come to my home or office?" },
    a: {
      id: "Bisa, untuk area Depok. Jadwal dan biaya kunjungan kami konfirmasi lebih dulu lewat WhatsApp.",
      en: "Yes, within Depok. We confirm the visit schedule and charges with you on WhatsApp first.",
    },
  },
  {
    group: "umum",
    q: { id: "Apakah pelanggan dari luar Depok bisa servis di sini?", en: "Can customers from outside Depok use your service?" },
    a: {
      id: "Bisa. Pelanggan dari Bekasi, Tangerang, dan Bogor pernah datang langsung ke workshop, dan ada pelanggan dari Jawa Timur yang mengirimkan perangkatnya. Hubungi kami lewat WhatsApp dulu untuk membicarakan pengiriman.",
      en: "Yes. Customers from Bekasi, Tangerang and Bogor have come to the workshop in person, and one customer sent their device from East Java. Message us on WhatsApp first to arrange shipping.",
    },
  },
  {
    group: "biaya",
    q: { id: "Berapa biaya servisnya?", en: "How much does a repair cost?" },
    a: {
      id: "Biaya bergantung pada jenis perangkat, model, dan tingkat kerusakan. Karena itu estimasi biaya baru kami berikan setelah perangkat diperiksa.",
      en: "The cost depends on the device type, model and extent of the damage, so we only give an estimate after inspecting the device.",
    },
  },
  {
    group: "biaya",
    q: { id: "Apakah perbaikan langsung dikerjakan tanpa persetujuan?", en: "Will you start repairs without my approval?" },
    a: {
      id: "Tidak. Kami jelaskan dulu kerusakan dan estimasi biayanya, dan pengerjaan baru dimulai setelah Anda setuju.",
      en: "No. We explain the fault and the estimated cost first, and work only starts once you approve.",
    },
  },
  {
    group: "garansi",
    q: { id: "Berapa lama garansi servisnya?", en: "How long is the service warranty?" },
    a: {
      id: "Setiap hasil perbaikan bergaransi untuk keluhan yang sama dengan yang diperbaiki. Masa garansinya tertulis di tanda terima servis.",
      en: "Every repair carries a warranty covering the same issue that was repaired. The warranty period is written on your service receipt.",
    },
  },
  {
    group: "garansi",
    q: { id: "Bagaimana cara klaim garansi?", en: "How do I make a warranty claim?" },
    a: {
      id: "Hubungi kami lewat WhatsApp atau email dengan menyebut nama dan tanggal servis, lalu bawa perangkat ke workshop beserta nota servisnya.",
      en: "Contact us on WhatsApp or by email with your name and service date, then bring the device and your service receipt to the workshop.",
    },
  },
  {
    group: "korporat",
    q: { id: "Apakah melayani perusahaan dan institusi?", en: "Do you work with companies and institutions?" },
    a: {
      id: "Ya. CV Mars Electronics bisa menerbitkan penawaran tertulis berdasarkan hasil diagnosis. Kami belum memiliki kontrak jangka panjang dengan perusahaan, tapi terbuka untuk mendiskusikan kerja sama.",
      en: "Yes. CV Mars Electronics can issue written quotations based on the diagnosis. We don't yet hold long-term corporate contracts, but we're open to discussing a working arrangement.",
    },
  },
  {
    group: "korporat",
    q: { id: "Bisa menangani banyak perangkat sekaligus?", en: "Can you handle many devices at once?" },
    a: {
      id: "Penanganan perangkat dalam jumlah banyak masih kami kembangkan. Sampaikan jenis dan jumlah perangkatnya, lalu kita sepakati kapasitas dan jadwalnya bersama.",
      en: "Handling larger volumes is a capability we're still developing. Tell us the device types and quantities, and we'll agree on capacity and scheduling together.",
    },
  },
];
