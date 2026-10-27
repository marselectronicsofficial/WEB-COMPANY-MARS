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
    pickup: "Antar Jemput",
    corporate: "Hubungi untuk Kerja Sama",
  },

  wa: {
    general: "Halo Mars Electronics, saya ingin konsultasi servis elektronik.\n\nPerangkat: \nKeluhan: ",
    corporate:
      "Halo Mars Electronics, saya mewakili instansi/perusahaan dan ingin berdiskusi tentang kebutuhan perbaikan perangkat elektronik.\n\nNama instansi: \nJenis dan jumlah perangkat: ",
    ac: "Halo Mars Electronics, saya ingin menanyakan layanan cuci/servis AC.\n\nJumlah unit: \nLokasi: ",
    pickup: "Halo Mars Electronics, saya ingin menggunakan layanan antar jemput untuk servis.\n\nPerangkat: \nAlamat penjemputan: ",
    warranty: "Halo Mars Electronics, saya ingin mengajukan klaim garansi servis.\n\nNama: \nPerangkat: \nTanggal servis: ",
  },

  common: {
    since: "Sejak",
    hours: "Jam operasional",
    hoursValue: (open: string, close: string) => `${open} sampai ${close} WIB`,
    address: "Alamat workshop",
    email: "Email",
    whatsapp: "WhatsApp",
    legalEntity: "Badan usaha",
    warranty: "Garansi servis",
    warrantyValue: "1 bulan",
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
      "CV Mars Electronics, jasa perbaikan elektronik di Cilodong, Depok sejak 2011. Servis laptop, smartphone, TV, AC dan perangkat kantor untuk perorangan maupun perusahaan. Garansi 1 bulan.",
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
        registered: "Berbadan hukum",
        workshop: "Workshop",
        warranty: "Garansi servis",
        hours: "Jam operasional",
      },
      workshopValue: "Cilodong, Kota Depok",
    },
    trust: [
      { title: "Diperiksa sebelum dikerjakan", text: "Diagnosis dan estimasi biaya dijelaskan lebih dulu. Pengerjaan berjalan setelah Anda setuju." },
      { title: "Garansi 1 bulan", text: "Setiap hasil servis dilindungi garansi selama satu bulan sesuai ketentuan." },
      { title: "Badan usaha resmi", text: "Beroperasi sejak 2011 dan terdaftar sebagai CV Mars Electronics sejak 2021." },
      { title: "Antar jemput tersedia", text: "Perangkat bisa diantar ke workshop atau dijemput untuk wilayah Depok dan sekitarnya." },
    ],
    about: {
      eyebrow: "01 · Tentang kami",
      title: "Workshop elektronik yang tumbuh dari kerja tangan.",
      body: [
        "Mars Electronics dimulai pada 2011 sebagai bengkel perbaikan elektronik di Depok. Selama bertahun-tahun, pelanggan datang membawa perangkat yang sering kali sudah ditolak tempat lain, dan pulang dengan perangkat yang kembali berfungsi.",
        "Pada 2021 usaha ini resmi berbadan hukum sebagai CV Mars Electronics. Tahun 2026 menjadi babak baru: kami membangun kembali layanan dengan cara kerja yang lebih rapi, komunikasi yang lebih jelas, dan arah untuk melayani perusahaan serta institusi.",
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
        { title: "Pengalaman teknis sejak 2011", text: "Dipimpin langsung oleh Hartoyo, teknisi yang menangani perbaikan elektronik sejak awal usaha berdiri dan pernah melatih teknisi lain." },
        { title: "Jujur soal kondisi perangkat", text: "Kami menjelaskan apa yang rusak dan apa yang perlu diganti. Bila tidak layak diperbaiki, kami sampaikan apa adanya." },
        { title: "Biaya disetujui di depan", text: "Tidak ada pengerjaan tanpa persetujuan Anda atas estimasi biaya." },
        { title: "Diuji sebelum diserahkan", text: "Perangkat dites ulang setelah diperbaiki, lalu diserahkan bersama garansi 1 bulan." },
      ],
    },
    corporate: {
      eyebrow: "04 · Perusahaan & institusi",
      title: "Mitra perbaikan elektronik untuk kantor dan institusi.",
      body:
        "Kami terbuka berdiskusi dengan perusahaan, sekolah, kampus, hotel, fasilitas kesehatan dan organisasi yang membutuhkan perbaikan perangkat elektronik. Penawaran disusun berdasarkan hasil diagnosis, dan perangkat bisa dijemput dari lokasi Anda.",
      points: ["Diagnosis dan penawaran tertulis", "Antar jemput perangkat", "Cuci dan servis AC berkala", "Surat penawaran atas nama CV"],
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
    pickup: {
      eyebrow: "Antar jemput",
      title: "Tidak sempat datang? Perangkat bisa kami jemput.",
      body: "Untuk wilayah Depok dan sekitarnya, perangkat dapat dijemput dan diantar kembali setelah selesai. Ketersediaan dan biayanya dikonfirmasi saat Anda menghubungi kami.",
    },
    ac: {
      eyebrow: "Servis AC",
      title: "Cuci dan servis AC berkala.",
      body: "AC adalah satu-satunya layanan yang kami tawarkan dengan jadwal berkala: pencucian, pemeriksaan rutin, dan perbaikan bila ditemukan kerusakan. Cocok untuk rumah maupun ruang kantor.",
    },
    warranty: {
      eyebrow: "Garansi",
      title: "Setiap servis bergaransi 1 bulan.",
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
      body: "Isi formulir singkat atau langsung chat WhatsApp. Kami akan menghubungi Anda untuk menjadwalkan pemeriksaan.",
    },
  },

  timeline: [
    { year: "2011", title: "Mulai beroperasi", text: "Mars Electronics berdiri sebagai usaha perbaikan elektronik di Depok." },
    { year: "2021", title: "Resmi berbadan hukum", text: "Usaha terdaftar sebagai CV Mars Electronics." },
    { year: "2026", title: "Membangun kembali", text: "Fase relaunch: layanan ditata ulang, kehadiran digital diperkuat, dan arah kerja sama dengan perusahaan serta institusi mulai dibuka." },
  ],

  about: {
    title: "Tentang Mars Electronics | CV Mars Electronics Depok",
    description:
      "Profil CV Mars Electronics: usaha perbaikan elektronik di Cilodong, Depok sejak 2011, berbadan hukum sejak 2021, dipimpin oleh Hartoyo selaku Direktur Utama.",
    heading: "Tentang Mars Electronics",
    lead: "Usaha perbaikan elektronik dari Depok yang sedang membangun kembali dirinya menjadi mitra servis yang lebih profesional.",
    overview: {
      eyebrow: "Gambaran umum",
      body: [
        "CV Mars Electronics adalah perusahaan jasa perbaikan elektronik yang berlokasi di Sukamaju, Cilodong, Kota Depok. Kami menangani laptop dan komputer, smartphone, TV, peralatan elektronik rumah tangga, AC, serta perangkat elektronik kantor.",
        "Saat ini operasional servis dipimpin langsung oleh Hartoyo. Rekrutmen teknisi baru direncanakan seiring pertumbuhan layanan.",
      ],
    },
    story: {
      eyebrow: "Cerita kami",
      title: "Berawal dari bengkel, bertahan karena kepercayaan.",
      body: [
        "Sejak 2011, Mars Electronics dikenal dari mulut ke mulut. Banyak pelanggan menemukan kami setelah perangkatnya dinyatakan tidak bisa diperbaiki di tempat lain. Ada yang datang dari Bekasi, Tangerang dan Bogor hanya untuk memastikan perangkatnya mendapat kesempatan kedua.",
        "Rekam jejak itu menjadi modal kami. Pada 2021 usaha ini diresmikan sebagai CV agar bisa bekerja dengan standar administrasi yang lebih baik.",
        "Kini kami sedang membangun kembali: menata proses kerja, memperbaiki cara berkomunikasi dengan pelanggan, dan bersiap melayani kebutuhan perusahaan serta institusi.",
      ],
    },
    timelineTitle: "Tonggak perjalanan",
    owner: {
      eyebrow: "Pimpinan",
      bio: [
        "Hartoyo memimpin Mars Electronics sejak usaha ini berdiri pada 2011. Ia menangani langsung pekerjaan perbaikan di workshop, dari diagnosis hingga pengujian akhir.",
        "Selain mengerjakan servis, Hartoyo berpengalaman melatih teknisi elektronik. Pengalaman ini menjadi dasar rencana Mars Electronics untuk membangun kembali tim teknisi.",
      ],
      strengths: ["Perbaikan elektronik langsung sejak 2011", "Keahlian teknis elektronika", "Pengalaman melatih teknisi"],
    },
    legal: {
      eyebrow: "Informasi perusahaan",
      title: "Legalitas",
      rows: {
        name: "Nama badan usaha",
        form: "Bentuk usaha",
        formValue: "Persekutuan Komanditer (CV)",
        registered: "Pengesahan Kemenkumham (AHU)",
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
        { title: "Bergaransi", text: "Hasil servis dilindungi garansi 1 bulan sesuai ketentuan." },
      ],
    },
    workshop: {
      eyebrow: "Workshop",
      title: "Tempat semua perbaikan dikerjakan.",
      body: "Perbaikan dikerjakan di workshop kami di Cilodong. Untuk area Depok dan sekitarnya, teknisi juga dapat datang ke lokasi. Anda dipersilakan datang langsung untuk konsultasi.",
    },
  },

  services: {
    title: "Layanan Servis Elektronik di Depok | Mars Electronics",
    description:
      "Servis laptop, komputer, smartphone, TV, elektronik rumah tangga, AC dan perangkat kantor di Cilodong, Depok. Diagnosis dulu, estimasi jelas, garansi 1 bulan.",
    heading: "Layanan",
    lead: "Kami memperbaiki perangkat yang bermasalah. Untuk AC, tersedia juga pencucian dan servis berkala.",
    process: {
      eyebrow: "Proses kerja",
      title: "Dari keluhan sampai serah terima.",
      steps: [
        { title: "Hubungi kami", text: "Isi formulir permintaan servis atau chat WhatsApp, ceritakan perangkat dan kendalanya." },
        { title: "Antar, jemput, atau panggil", text: "Bawa perangkat ke workshop, gunakan antar jemput, atau jadwalkan kunjungan teknisi untuk area Depok." },
        { title: "Pemeriksaan", text: "Perangkat diperiksa dan didiagnosis untuk menemukan sumber masalah." },
        { title: "Estimasi & persetujuan", text: "Kami jelaskan kerusakan dan estimasi biayanya. Pengerjaan dimulai setelah Anda setuju." },
        { title: "Perbaikan & pengujian", text: "Perangkat diperbaiki lalu diuji ulang untuk memastikan berfungsi normal." },
        { title: "Serah terima & garansi", text: "Perangkat diserahkan bersama garansi servis 1 bulan." },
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
    title: "Servis Elektronik untuk Perusahaan & Institusi di Depok | Mars Electronics",
    description:
      "Mars Electronics membuka kerja sama perbaikan perangkat elektronik dan servis AC berkala untuk kantor, sekolah, kampus, hotel, fasilitas kesehatan dan institusi di Depok.",
    heading: "Untuk perusahaan & institusi",
    lead: "Perbaikan perangkat elektronik dengan diagnosis jelas, penawaran tertulis, dan komunikasi yang bisa dipertanggungjawabkan.",
    intro: [
      "Mars Electronics sedang memperluas layanan dari pelanggan perorangan ke perusahaan dan institusi. Kami siap mendiskusikan kebutuhan perbaikan perangkat elektronik dan servis AC di lingkungan kerja Anda.",
      "Kami belum memiliki kontrak perawatan jangka panjang dengan perusahaan, dan kami lebih memilih mengatakannya terus terang. Yang kami tawarkan adalah pengalaman teknis sejak 2011, proses kerja yang jelas, dan keseriusan untuk membangun kerja sama yang baik.",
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
        { title: "Antar jemput perangkat", text: "Perangkat dijemput dari lokasi Anda dan diantar kembali setelah selesai." },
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
        "Pengantaran atau penjemputan perangkat",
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
    title: "Garansi Servis 1 Bulan | Mars Electronics",
    description:
      "Ketentuan garansi servis Mars Electronics: setiap perbaikan dilindungi garansi 1 bulan. Pelajari cara mengajukan klaim garansi.",
    heading: "Garansi servis",
    lead: "Setiap hasil perbaikan Mars Electronics dilindungi garansi selama 1 bulan.",
    overview: {
      eyebrow: "Ringkasan",
      items: [
        { label: "Masa garansi", value: "1 bulan sejak serah terima" },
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
        "Garansi berlaku 1 bulan sejak tanggal serah terima perangkat.",
        "Garansi mencakup kerusakan atau keluhan yang sama dengan pekerjaan yang telah dilakukan.",
        "Garansi tidak berlaku untuk kerusakan baru akibat terjatuh, terkena cairan, tekanan fisik atau penggunaan yang tidak semestinya.",
        "Garansi tidak berlaku bila perangkat telah dibuka atau diperbaiki pihak lain setelah servis di Mars Electronics.",
        "Mohon simpan bukti servis atau nota sebagai syarat klaim.",
      ],
    },
  },

  contact: {
    title: "Kontak & Lokasi Workshop | Mars Electronics Depok",
    description:
      "Hubungi Mars Electronics melalui WhatsApp 0851-7673-0848 atau mars@marselectronics.co.id. Workshop di Sukamaju, Cilodong, Kota Depok, buka 09.00 sampai 16.00 WIB.",
    heading: "Kontak",
    lead: "Konsultasikan kendala perangkat Anda, atau datang langsung ke workshop kami di Cilodong.",
    mapTitle: "Lokasi workshop",
    requestTitle: "Lebih suka mengisi formulir?",
    requestBody: "Ajukan permintaan servis secara online dan kami akan menghubungi Anda.",
  },

  request: {
    title: "Ajukan Permintaan Servis | Mars Electronics",
    description:
      "Formulir permintaan servis Mars Electronics. Ceritakan perangkat dan kendalanya, pilih datang ke workshop atau antar jemput, dan kami akan menghubungi Anda.",
    heading: "Permintaan servis",
    lead: "Isi data berikut. Kami akan menghubungi Anda melalui WhatsApp untuk menjadwalkan pemeriksaan.",
    aside: {
      title: "Yang terjadi setelah ini",
      steps: [
        "Kami menghubungi Anda pada jam operasional.",
        "Perangkat diperiksa dan didiagnosis.",
        "Estimasi biaya dijelaskan untuk Anda setujui.",
        "Perbaikan, pengujian, lalu serah terima bergaransi 1 bulan.",
      ],
    },
  },

  form: {
    sections: { you: "Data Anda", device: "Perangkat", method: "Metode servis" },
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
    methods: { workshop: "Datang ke workshop", pickup: "Antar jemput" },
    pickupAddress: "Alamat penjemputan",
    pickupHint: "Ketersediaan dan biaya antar jemput kami konfirmasi lewat WhatsApp.",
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
    turnstileNote: "Formulir ini dilindungi Cloudflare Turnstile.",
    errors: {
      name: "Mohon isi nama Anda.",
      phone: "Mohon isi nomor WhatsApp yang valid.",
      email: "Format email tidak valid.",
      category: "Mohon pilih kategori perangkat.",
      brandModel: "Mohon isi merek dan model perangkat.",
      problem: "Mohon jelaskan kendalanya (minimal 10 karakter).",
      method: "Mohon pilih metode servis.",
      pickupAddress: "Mohon isi alamat penjemputan.",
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
