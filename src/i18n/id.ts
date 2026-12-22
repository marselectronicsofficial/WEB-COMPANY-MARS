import { homeService } from "@/config/home-service";
import {site} from "@/config/site";
/**
 * Indonesian copy (default language). The English file must keep the same shape.
 * Keep claims factual: no invented clients, staff, numbers or coverage.
 */
export const id = {
  langName: "Bahasa Indonesia",
  langShort: "ID",
  skipToContent: "Langsung ke konten",
  menu: "Menu",
  closeMenu: "Tutup menu",
  switchLang: "English",
  switchLangLabel: "Lihat situs dalam bahasa Inggris",

  nav: {
    laptops: "Stok laptop",
    home: "Beranda",
    about: "Tentang",
    services: "Layanan",
    corporate: "Korporat",
    portfolio: "Portofolio",
    warranty: "Garansi",
    contact: "Kontak",
    request: "Permintaan Servis",
  },

  cta: {
    request: "Ajukan Servis",
    whatsapp: "Chat WhatsApp",
    services: "Lihat Layanan",
    profile: "Profil Perusahaan",
    directions: "Petunjuk Arah",
    corporate: "Hubungi untuk Kerja Sama",
  },

  wa: {
    general: "Halo Mars Electronics, saya ingin konsultasi servis elektronik.\n\nPerangkat: \nKeluhan: ",
    corporate:
      "Halo Mars Electronics, saya mewakili instansi/perusahaan dan ingin berdiskusi tentang kebutuhan perbaikan perangkat elektronik.\n\nNama instansi: \nJenis dan jumlah perangkat: ",
    ac: "Halo Mars Electronics, saya ingin menanyakan layanan cuci/servis AC.\n\nJumlah unit: \nLokasi: ",
    warranty: "Halo Mars Electronics, saya ingin mengajukan klaim garansi servis.\n\nNama: \nPerangkat: \nTanggal servis: ",
  },

  common: {
    since: "Sejak",
    hours: "Jam operasional",
    hoursValue: (open: string, close: string) => `Setiap hari, ${open} sampai ${close} WIB`,
    address: "Alamat workshop",
    email: "Email",
    whatsapp: "WhatsApp",
    legalEntity: "Badan usaha",
    warranty: "Garansi servis",
    warrantyValue: "Ada",
    location: "Lokasi",
    priceNote: "Biaya atau estimasi perbaikan diberikan setelah perangkat diperiksa atau didiagnosis.",
    reviewsLabel: (rating: string, count: number) => `${rating} dari 5 berdasarkan ${count} ulasan Google`,
    readMore: "Selengkapnya",
    breadcrumbHome: "Beranda",
    photoPending: "Foto akan ditambahkan",
    openMap: "Buka di Google Maps",
    mapTitle: "Peta lokasi workshop Mars Electronics",
    original: "Ulasan asli",
    periodic: "Bisa berkala",
    onRepair: "Perbaikan saat ada kendala",
  },

  footer: {
    about:
      "Perusahaan jasa perbaikan elektronik di Cilodong, Depok. Dipercaya pelanggan sejak 2011, kini terbuka untuk kerja sama dengan perusahaan dan institusi.",
    company: "Perusahaan",
    services: "Layanan",
    contact: "Kontak",
    rights: "Hak cipta dilindungi.",
    social: "Media sosial",
  },

  home: {
    title: "Mars Electronics | Servis Elektronik di Depok Sejak 2011",
    description:
      "CV Mars Electronics, jasa perbaikan elektronik di Cilodong, Depok sejak 2011. Servis laptop, smartphone, TV, AC dan perangkat kantor untuk perorangan maupun perusahaan. Bergaransi.",
    hero: {
      eyebrow: "Servis elektronik · Depok",
      title: "Servis elektronik yang jujur dan bertanggung jawab, sejak 2011.",
      lead:
        "Mars Electronics menangani perbaikan laptop, smartphone, TV, AC dan perangkat kantor untuk pelanggan perorangan, perusahaan dan institusi. Setiap perangkat diperiksa dulu, estimasinya dijelaskan, baru dikerjakan.",
      audience: "Untuk rumah tangga, kantor dan institusi di Depok dan sekitarnya.",
    },
    factsheet: {
      title: "Data perusahaan",
      rows: {
        entity: "Badan usaha",
        since: "Beroperasi sejak",
        registered: "Terdaftar sebagai CV",
        workshop: "Workshop",
        warranty: "Garansi servis",
        hours: "Jam operasional",
      },
      workshopValue: "Cilodong, Kota Depok",
    },
    trust: [
      { title: "Diperiksa sebelum dikerjakan", text: "Diagnosis dan estimasi biaya dijelaskan lebih dulu. Pengerjaan berjalan setelah Anda setuju." },
      { title: "Bergaransi", text: "Setiap hasil servis dilindungi garansi sesuai ketentuan." },
      { title: "Badan usaha resmi", text: "Beroperasi sejak 2011 dan terdaftar sebagai CV Mars Electronics sejak 2021." },
      { title: "Servis di lokasi Anda", text: "Jadwalkan kunjungan teknisi ke rumah atau kantor di Depok." },
    ],
    about: {
      eyebrow: "01 · Tentang kami",
      title: "Workshop elektronik yang tumbuh dari kerja tangan.",
      body: [
        "Mars Electronics dimulai pada 2011 sebagai bengkel perbaikan elektronik di Depok. Selama bertahun-tahun, pelanggan datang membawa perangkat yang sering kali sudah ditolak tempat lain, dan pulang dengan perangkat yang kembali berfungsi.",
        "Pada 2021 usaha ini terdaftar sebagai CV Mars Electronics. Tahun 2026 menjadi babak baru: kami membangun kembali layanan dengan cara kerja yang lebih rapi, komunikasi yang lebih jelas, dan arah untuk melayani perusahaan serta institusi.",
      ],
    },
    services: {
      eyebrow: "02 · Layanan",
      title: "Apa yang kami tangani",
      lead: "Fokus kami adalah perbaikan. Khusus AC, kami juga melayani cuci dan servis berkala.",
    },
    why: {
      eyebrow: "03 · Mengapa Mars",
      title: "Cara kerja yang bisa Anda pegang.",
      items: [
        { title: "Pengalaman teknis sejak 2011", text: "Perangkat ditangani teknisi yang sudah memperbaiki elektronik sejak usaha ini berdiri." },
        { title: "Jujur soal kondisi perangkat", text: "Kami menjelaskan apa yang rusak dan apa yang perlu diganti. Bila tidak layak diperbaiki, kami sampaikan apa adanya." },
        { title: "Biaya disetujui di depan", text: "Tidak ada pengerjaan tanpa persetujuan Anda atas estimasi biaya." },
        { title: "Diuji sebelum diserahkan", text: "Perangkat dites ulang setelah diperbaiki, lalu diserahkan bersama garansi." },
      ],
    },
    corporate: {
      eyebrow: "04 · Perusahaan & institusi",
      title: "Mitra perbaikan elektronik untuk kantor dan institusi.",
      body:
        "Kami terbuka berdiskusi dengan perusahaan, sekolah, kampus, hotel, fasilitas kesehatan dan organisasi yang membutuhkan perbaikan perangkat elektronik. Penawaran disusun berdasarkan hasil diagnosis.",
      points: ["Diagnosis dan penawaran tertulis", "Kunjungan teknisi", "Cuci dan servis AC berkala", "Surat penawaran atas nama CV"],
    },
    documentation: {
      eyebrow: "05 · Dokumentasi",
      title: "Dari meja workshop.",
      empty:
        "Dokumentasi foto workshop dan proses perbaikan sedang kami siapkan. Kami memilih menampilkan foto asli daripada foto stok, jadi bagian ini akan terisi bertahap.",
    },
    journey: {
      eyebrow: "06 · Perjalanan",
      title: "Perjalanan Mars Electronics",
    },
    reviews: {
      eyebrow: "07 · Kata pelanggan",
      title: "Dipercaya pelanggan, tercatat di Google.",
      note: "Cuplikan ulasan Google Maps yang ditulis pelanggan antara 2021 dan 2023, sebelum fase pembangunan ulang.",
      seeAll: "Lihat semua ulasan di Google Maps",
    },
    ac: {
      eyebrow: "Servis AC",
      title: "Cuci dan servis AC berkala.",
      body: "AC adalah satu-satunya layanan yang kami tawarkan dengan jadwal berkala: pencucian, pemeriksaan rutin, dan perbaikan bila ditemukan kerusakan. Cocok untuk rumah maupun ruang kantor.",
    },
    warranty: {
      eyebrow: "Garansi",
      title: "Setiap servis bergaransi.",
      body: "Jika keluhan yang sama muncul kembali dalam masa garansi, kami periksa dan tangani ulang sesuai ketentuan garansi.",
      link: "Baca ketentuan garansi",
    },
    location: {
      eyebrow: "Lokasi",
      title: "Datang langsung ke workshop.",
      body: "Datang langsung ke workshop kami di Cilodong, atau jadwalkan kunjungan teknisi ke lokasi Anda untuk area Depok dan sekitarnya.",
    },
    final: {
      title: "Ceritakan kendala perangkat Anda.",
      body: "Siapkan pesan lewat formulir atau langsung chat tim kami di WhatsApp.",
    },
  },

  timeline: [
    { year: "2011", title: "Mulai beroperasi", text: "Mars Electronics berdiri sebagai usaha perbaikan elektronik di Depok." },
    { year: "2021", title: "Pendaftaran CV", text: "Usaha terdaftar sebagai CV Mars Electronics." },
    { year: "2026", title: "Layanan untuk institusi", text: "Mars Electronics menata layanan digital dan membuka kerja sama dengan perusahaan serta institusi." },
  ],

  about: {
    title: "Profil dan Legalitas CV Mars Electronics | Cilodong, Depok",
    description:
      "Profil CV Mars Electronics: usaha perbaikan elektronik di Cilodong, Depok sejak 2011, terdaftar sebagai CV sejak 2021. Ditangani teknisi berpengalaman, bergaransi.",
    heading: "Profil CV Mars Electronics",
    lead: "Sejak 2011, bengkel kami di Cilodong, Depok, melayani perbaikan elektronik untuk pelanggan perorangan, kantor, dan institusi.",
    overview: {
      eyebrow: "Gambaran umum",
      body: [
        "CV Mars Electronics adalah perusahaan jasa perbaikan elektronik yang berlokasi di Sukamaju, Cilodong, Kota Depok. Kami menangani laptop dan komputer, smartphone, TV, peralatan elektronik rumah tangga, AC, serta perangkat elektronik kantor.",
        "Kami memeriksa kerusakan dan menyampaikan estimasi biaya sebelum Anda memutuskan. Setelah diperbaiki, perangkat diuji ulang. Ketentuan garansi tercantum pada nota servis.",
      ],
    },
    story: {
      eyebrow: "Cerita kami",
      title: "Dari bengkel di Cilodong ke layanan untuk kantor",
      body: [
        "Sejak 2011, Mars Electronics dikenal dari mulut ke mulut. Banyak pelanggan menemukan kami setelah perangkatnya dinyatakan tidak bisa diperbaiki di tempat lain. Ada yang datang dari Bekasi, Tangerang dan Bogor hanya untuk memastikan perangkatnya mendapat kesempatan kedua.",
        "Rekam jejak itu menjadi modal kami. Pada 2021 usaha ini diresmikan sebagai CV agar bisa bekerja dengan standar administrasi yang lebih baik.",
        "Untuk kantor dan institusi, kami menyediakan penawaran tertulis berdasarkan hasil pemeriksaan. Jadwalkan kunjungan teknisi melalui WhatsApp.",
      ],
    },
    timelineTitle: "Tonggak perjalanan",
    owner: {
      eyebrow: "Yang mengerjakan",
      title: "Ditangani teknisi berpengalaman.",
      bio: [
        "Perangkat Anda dikerjakan langsung di workshop kami oleh teknisi yang sudah menangani perbaikan elektronik sejak 2011, dari pengecekan sampai pengujian akhir.",
        "Kerusakan dan biayanya kami jelaskan dengan bahasa yang mudah dipahami sebelum pengerjaan dimulai.",
      ],
      strengths: ["Berpengalaman sejak 2011", "Biasa menangani kasus berat seperti HP mati total", "Dites ulang sebelum diserahkan"],
    },
    legal: {
      eyebrow: "Informasi perusahaan",
      title: "Legalitas CV Mars Electronics",
      rows: {
        name: "Nama badan usaha",
        form: "Bentuk usaha",
        formValue: "Persekutuan Komanditer (CV)",
        registered: "Pendaftaran CV (AHU)",
        nib: "Nomor Induk Berusaha (OSS)",
        nibValue: "Terbit 18 November 2021",
        npwp: "NPWP badan usaha",
        npwpValue: "Terdaftar 18 November 2021",
        field: "Bidang usaha (KBLI)",
        fieldValue: "95110 Reparasi Komputer dan Peralatan Sejenisnya; 95120 Reparasi Peralatan Komunikasi",
        address: "Alamat workshop",
      },
      note: "Dokumen legalitas lengkap dapat diberikan kepada calon mitra usaha atas permintaan.",
    },
    values: {
      eyebrow: "Nilai kami",
      title: "Aman, transparan, bergaransi.",
      items: [
        { title: "Aman", text: "Perangkat Anda ditangani dengan hati-hati, dan data di dalamnya kami perlakukan sebagai milik Anda." },
        { title: "Transparan", text: "Kerusakan, pilihan perbaikan dan biayanya dijelaskan sebelum pengerjaan dimulai." },
        { title: "Bergaransi", text: "Hasil servis dilindungi garansi sesuai ketentuan." },
      ],
    },
    workshop: {
      eyebrow: "Workshop",
      title: "Tempat semua perbaikan dikerjakan.",
      body: "Perbaikan dikerjakan di workshop kami di Cilodong. Untuk area Depok dan sekitarnya, teknisi juga dapat datang ke lokasi. Anda dipersilakan datang langsung untuk konsultasi.",
    },
  },

  services: {
    title: "Jasa Service Panggilan di Depok dan Workshop | Mars Electronics",
    description:
      "Butuh jasa service elektronik panggilan di Depok? Jadwalkan kunjungan teknisi untuk TV, AC, kulkas, atau mesin cuci. Anda juga bisa ke workshop di Cilodong.",
    heading: "Layanan servis elektronik di Depok",
    lead: "Bawa perangkat ke workshop kami di Cilodong atau gunakan jasa service panggilan di Depok. Untuk AC, tersedia juga layanan cuci dan servis berkala.",
    process: {
      eyebrow: "Proses kerja",
      title: "Dari keluhan sampai serah terima.",
      steps: [
        { title: "Hubungi kami", text: "Isi formulir permintaan servis atau chat WhatsApp, ceritakan perangkat dan kendalanya." },
        { title: "Dua cara servis", text: "Bawa sendiri perangkat ke workshop atau panggil teknisi ke lokasi Anda di Depok." },
        { title: "Pemeriksaan", text: "Perangkat diperiksa dan didiagnosis untuk menemukan sumber masalah." },
        { title: "Estimasi & persetujuan", text: "Kami jelaskan kerusakan dan estimasi biayanya. Pengerjaan dimulai setelah Anda setuju." },
        { title: "Perbaikan & pengujian", text: "Perangkat diperbaiki lalu diuji ulang untuk memastikan berfungsi normal." },
        { title: "Serah terima & garansi", text: "Perangkat diserahkan bersama garansi servis." },
      ],
    },
    acTitle: "Servis AC berkala",
    acBody:
      "Untuk rumah dan ruang kantor, kami melayani cuci AC, servis berkala dan pemeriksaan. Bila ditemukan kerusakan, perbaikan dikerjakan setelah estimasi disetujui. Jadwal dan jumlah unit dapat didiskusikan.",
    acList: ["Cuci AC", "Servis berkala", "Pemeriksaan kondisi unit", "Perbaikan bila diperlukan"],
    pricing: {
      eyebrow: "Biaya",
      title: "Mengapa kami tidak mencantumkan harga?",
      body: "Biaya perbaikan sangat bergantung pada jenis perangkat, model, hasil diagnosis dan tingkat kerusakan. Agar tidak menyesatkan, biaya atau estimasi perbaikan selalu diberikan setelah perangkat diperiksa.",
    },
  },

  corporate: {
    title: "Jasa Service Elektronik Perusahaan di Depok | CV Mars Electronics",
    description:
      "CV Mars Electronics melayani servis laptop, komputer, proyektor dan AC kantor di Depok. Minta penawaran tertulis dan dokumen untuk pendaftaran vendor.",
    heading: "Servis elektronik untuk perusahaan di Depok",
    lead: "CV Mars Electronics menangani laptop, komputer, proyektor, TV dan AC kantor. Kirim daftar perangkat untuk meminta penawaran tertulis.",
    intro: [
      "Mars Electronics sedang memperluas layanan dari pelanggan perorangan ke perusahaan dan institusi. Kami siap mendiskusikan kebutuhan perbaikan perangkat elektronik dan servis AC di lingkungan kerja Anda.",
      "Untuk meminta penawaran, kirim jenis perangkat, jumlah unit, lokasi, dan kendala yang Anda temui. Kami akan mengatur pemeriksaan dan menyiapkan penawaran tertulis atas nama CV Mars Electronics.",
    ],
    who: {
      eyebrow: "Siapa yang bisa kami layani",
      items: ["Perusahaan & kantor", "Sekolah", "Kampus", "Hotel", "Fasilitas kesehatan", "Institusi & organisasi"],
    },
    available: {
      eyebrow: "Layanan yang tersedia",
      title: "Yang bisa kami kerjakan sekarang",
      items: [
        { title: "Perbaikan perangkat elektronik", text: "Laptop, komputer, perangkat presentasi, TV dan elektronik operasional lain." },
        { title: "Diagnosis perangkat", text: "Pemeriksaan untuk mengetahui sumber kerusakan sebelum keputusan perbaikan." },
        { title: "Konsultasi perbaikan", text: "Pertimbangan teknis apakah perangkat layak diperbaiki atau sebaiknya diganti." },
        { title: "Servis di kantor", text: "Jadwalkan pemeriksaan perangkat di kantor Anda di Depok." },
        { title: "Cuci & servis AC berkala", text: "Jadwal pencucian dan pemeriksaan AC untuk ruang kerja." },
      ],
      bulkBadge: "Dalam pengembangan",
      bulkNote:
        "Penanganan perangkat dalam jumlah banyak sedang kami kembangkan. Untuk kebutuhan seperti ini, mari diskusikan kapasitas dan jadwalnya terlebih dahulu.",
    },
    flow: {
      eyebrow: "Alur kerja sama",
      steps: [
        "Diskusi kebutuhan dan jenis perangkat",
        "Pemeriksaan di workshop atau kantor Anda",
        "Diagnosis",
        "Penawaran atau proposal servis tertulis",
        "Persetujuan",
        "Perbaikan dan pengujian",
        "Serah terima",
      ],
    },
    experience: {
      eyebrow: "Pengalaman",
      text: "Pengalaman menangani kebutuhan perbaikan perangkat elektronik pada fasilitas kesehatan di Depok.",
      note: "Nama institusi tidak kami cantumkan untuk menjaga kerahasiaan klien.",
    },
    partnership: {
      eyebrow: "Peluang kerja sama",
      title: "Mari mulai dengan satu percakapan.",
      body: "Kami terbuka mendiskusikan kerja sama perbaikan dan layanan elektronik dengan perusahaan dan institusi. Ceritakan kebutuhan Anda, kami siapkan penawaran yang sesuai.",
    },
  },

  portfolio: {
    title: "Portofolio & Rekam Jejak Perbaikan | Mars Electronics",
    description:
      "Rekam jejak perbaikan Mars Electronics berdasarkan ulasan pelanggan Google: smartphone mati total, bootloop, restart terus-menerus, dan kasus lain sejak 2011.",
    heading: "Portofolio",
    lead: "Rekam jejak perbaikan kami, diambil dari pengalaman pelanggan yang menuliskannya sendiri di Google.",
    cases: {
      eyebrow: "Kasus perbaikan",
      title: "Kasus yang pernah ditangani",
      note: "Disusun dari ulasan Google Maps pelanggan Mars Electronics (2021 hingga 2023). Ini adalah rekam jejak historis, bukan gambaran kapasitas saat ini.",
      problem: "Kendala",
      outcome: "Hasil",
    },
    documentation: {
      eyebrow: "Dokumentasi",
      title: "Foto workshop & sebelum-sesudah",
      empty:
        "Foto dokumentasi asli sedang dikumpulkan dan akan ditampilkan di sini, termasuk foto sebelum dan sesudah perbaikan bila tersedia.",
    },
  },

  warranty: {
    title: "Garansi Servis | Mars Electronics",
    description:
      "Ketentuan garansi servis Mars Electronics: setiap perbaikan dilindungi garansi. Pelajari cara mengajukan klaim garansi.",
    heading: "Garansi servis",
    lead: "Setiap hasil perbaikan Mars Electronics dilindungi garansi.",
    overview: {
      eyebrow: "Ringkasan",
      items: [
        { label: "Masa garansi", value: "Tertulis di tanda terima servis" },
        { label: "Cakupan", value: "Keluhan yang sama dengan yang diperbaiki" },
        { label: "Cara klaim", value: "Hubungi kami dan bawa perangkat ke workshop" },
      ],
    },
    process: {
      eyebrow: "Proses klaim",
      steps: [
        { title: "Hubungi kami", text: "Sampaikan keluhan melalui WhatsApp atau email, sertakan nama dan tanggal servis." },
        { title: "Bawa perangkat", text: "Perangkat dibawa ke workshop untuk diperiksa ulang." },
        { title: "Pemeriksaan", text: "Kami cek apakah keluhan termasuk dalam cakupan garansi." },
        { title: "Penanganan", text: "Bila termasuk garansi, perbaikan ulang dilakukan sesuai ketentuan." },
      ],
    },
    terms: {
      eyebrow: "Ketentuan",
      title: "Ketentuan garansi",
      intro: "Ketentuan berikut berlaku umum. Rincian untuk perangkat tertentu akan disampaikan saat serah terima.",
      items: [
        "Masa garansi tertulis di tanda terima servis dan dihitung sejak tanggal serah terima perangkat.",
        "Garansi mencakup kerusakan atau keluhan yang sama dengan pekerjaan yang telah dilakukan.",
        "Garansi tidak berlaku untuk kerusakan baru akibat terjatuh, terkena cairan, tekanan fisik atau penggunaan yang tidak semestinya.",
        "Garansi tidak berlaku bila perangkat telah dibuka atau diperbaiki pihak lain setelah servis di Mars Electronics.",
        "Mohon simpan bukti servis atau nota sebagai syarat klaim.",
      ],
    },
  },

  contact: {
    title: "Alamat & Jam Buka Mars Electronics di Cilodong, Depok",
    description:
      `Hubungi Mars Electronics melalui WhatsApp 0851-7673-0848 atau mars@marselectronics.co.id. Workshop di Sukamaju, Cilodong, Kota Depok, buka setiap hari ${site.hours.open.replace(":",".")} sampai ${site.hours.close.replace(":",".")} WIB.`,
    heading: "Lokasi dan kontak Mars Electronics",
    lead: "Mencari tempat service elektronik terdekat di Depok? Cek rute ke bengkel kami di Sukamaju, Cilodong, atau tanyakan jadwal kunjungan teknisi.",
    mapTitle: "Lokasi workshop",
    requestTitle: "Lebih suka mengisi formulir?",
    requestBody: "Susun pesan servis di sini, lalu kirim melalui WhatsApp.",
  },

  request: {
    title: "Ajukan Permintaan Servis | Mars Electronics",
    description:
      "Ajukan servis ke Mars Electronics melalui WhatsApp. Pilih perangkat, tulis keluhan dan tentukan metode servis.",
    heading: "Permintaan servis",
    lead: "Isi formulir dan periksa pesan Anda. Tekan Kirim di WhatsApp agar tim Mars bisa membalas di chat yang sama.",
    aside: {
      title: "Yang terjadi setelah ini",
      steps: [
        "Kirim pesan di WhatsApp. Tim kami membalas di chat yang sama pada jam operasional.",
        "Perangkat diperiksa dan didiagnosis.",
        "Estimasi biaya dijelaskan untuk Anda setujui.",
        "Perbaikan, pengujian, lalu serah terima bergaransi.",
      ],
    },
  },

  form: {
    sections: { you: "Data Anda", device: "Perangkat", method: "Pilih Metode Servis" },
    name: "Nama lengkap",
    phone: "Nomor WhatsApp",
    phoneHint: "Contoh: 0812 3456 7890",
    email: "Email (opsional)",
    company: "Instansi / perusahaan (opsional)",
    category: "Kategori perangkat",
    categoryPlaceholder: "Pilih kategori",
    brandModel: "Merek dan model",
    brandModelHint: "Contoh: Samsung UA43, Lenovo IdeaPad 3",
    problem: "Kendala yang dialami",
    problemHint: "Ceritakan gejalanya, sejak kapan, dan apa yang sudah dicoba.",
    method: "Metode servis",
    methods: { home: "Servis di lokasi Anda", workshop: "Bawa sendiri ke workshop" },
    methodDetails: { home: homeService.id.description, workshop: "Kunjungi workshop Mars Electronics di Cilodong, Depok." },
    attachment: "Foto perangkat atau kerusakan (opsional)",
    attachmentHint: "JPG, PNG, WEBP atau PDF, maksimal 5 MB.",
    consent: "Saya setuju data ini digunakan Mars Electronics untuk menindaklanjuti permintaan servis saya.",
    submit: "Kirim permintaan",
    sending: "Mengirim…",
    required: "wajib",
    successTitle: "Permintaan terkirim",
    successBody: "Terima kasih. Kami akan menghubungi Anda melalui WhatsApp pada jam operasional.",
    successWa: "Lanjutkan percakapan di WhatsApp",
    errorTitle: "Permintaan belum terkirim",
    errorGeneric: "Terjadi kendala saat mengirim. Silakan coba lagi atau hubungi kami langsung melalui WhatsApp.",
    errorWa: "Kirim lewat WhatsApp",
    errors: {
      name: "Mohon isi nama Anda.",
      phone: "Mohon isi nomor WhatsApp yang valid.",
      email: "Format email tidak valid.",
      category: "Mohon pilih kategori perangkat.",
      brandModel: "Mohon isi merek dan model perangkat.",
      problem: "Mohon jelaskan kendalanya (minimal 10 karakter).",
      method: "Mohon pilih metode servis.",
      attachment: "Lampiran harus berupa gambar atau PDF, maksimal 5 MB.",
      consent: "Mohon centang persetujuan.",
      turnstile: "Verifikasi keamanan gagal. Muat ulang halaman dan coba lagi.",
    },
    waSummary: "Halo Mars Electronics, saya baru mengisi formulir permintaan servis di website.",
  },

  notFound: {
    title: "Halaman tidak ditemukan | Mars Electronics",
    heading: "Halaman tidak ditemukan",
    body: "Halaman yang Anda cari mungkin sudah dipindahkan atau tidak tersedia.",
    back: "Kembali ke beranda",
  },
};

export type Dict = typeof id;
