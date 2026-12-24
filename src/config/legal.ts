import { homeService } from "@/config/home-service";
import { site, fullAddress, type Lang } from "@/config/site";

/**
 * Privacy policy and terms of service (ID/EN).
 *
 * Written to follow UU No. 27 Tahun 2022 (Pelindungan Data Pribadi) and the way the
 * WhatsApp assistant and request form actually handle data. Business decisions that are
 * not settled yet (retention period, unclaimed devices, product warranty,
 * returns) use neutral wording that stays true until the owner fills in the exact policy.
 * Update `effectiveDate` whenever the text changes.
 */

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  items?: string[];
};

export type LegalDoc = {
  title: string;
  description: string;
  heading: string;
  lead: string;
  effectiveLabel: string;
  sections: LegalSection[];
};

export const effectiveDate = { id: "23 Desember 2026", en: "23 December 2026" } as const;
export const termsUpdated = { id: "22 Desember 2026", en: "22 December 2026" } as const;

const contactLine = {
  id: `email ${site.contact.email} atau WhatsApp ${site.contact.phoneDisplay}`,
  en: `email ${site.contact.email} or WhatsApp ${site.contact.phoneDisplay}`,
};

const privacy: Record<Lang, LegalDoc> = {
  id: {
    title: "Kebijakan Privasi",
    description: `Cara ${site.legalName} mengumpulkan, memakai, menyimpan, dan melindungi data pribadi pelanggan, sesuai UU Pelindungan Data Pribadi.`,
    heading: "Kebijakan Privasi",
    lead: "Data apa yang kami kumpulkan saat Anda memakai layanan kami, termasuk lewat website dan WhatsApp resmi, untuk apa data itu dipakai, dan apa saja hak Anda.",
    effectiveLabel: "Berlaku sejak",
    sections: [
      {
        title: "Analitik dan pilihan Anda",
        paragraphs: [
          "Di halaman informasi, Google Tag Manager dapat dimuat sebelum Anda memilih. Google dapat menerima sinyal tanpa cookie analitik, seperti alamat halaman, waktu kunjungan, jenis peramban, dan status persetujuan. Koneksi ke Google juga memperlihatkan alamat IP Anda kepada Google. Penyimpanan cookie iklan, penggunaan data untuk iklan, dan personalisasi iklan tetap dinonaktifkan.",
          "Jika Anda mengizinkan Google Analytics, kami menggunakan cookie analitik untuk mengukur kunjungan, sumber kunjungan, dan klik. Klik WhatsApp tidak membuktikan pesan terkirim. Di halaman permintaan servis, status servis, katalog laptop, dan layanan korporat, pengukuran Google hanya berjalan setelah Anda menyetujuinya, terpisah dari isian formulir dan pesan WhatsApp.",
          "Pilihan Anda tersimpan di peramban. Gunakan Pilihan analitik di bagian bawah halaman untuk mengubahnya kapan saja. Jika Anda menolak atau mencabut izin, kami berhenti memuat Google Analytics. Kami juga menghormati sinyal Do Not Track dan Global Privacy Control. Jika tersedia, Microsoft Clarity hanya merekam interaksi di halaman Tentang dan Portofolio dengan izin terpisah."
        ]
      },
      {
        title: "Siapa kami",
        paragraphs: [
          `${site.legalName} adalah usaha jasa servis elektronik serta penjualan laptop dan mesin, beralamat di ${fullAddress()}. Dalam istilah UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi, kami adalah pengendali data pribadi untuk data yang Anda berikan kepada kami. Hubungi kami lewat ${contactLine.id}.`,
        ],
      },
      {
        title: "Data yang kami kumpulkan",
        paragraphs: ["Formulir servis menyusun draf di perangkat Anda. Saat Anda membuka WhatsApp, teks draf diteruskan ke WhatsApp. Tim Mars menerima pesan setelah Anda menekan Kirim. Data yang dapat kami terima dan simpan meliputi:"],
        items: [
          "Identitas kontak: nama, nomor WhatsApp, nama profil WhatsApp, dan email jika Anda memberikannya.",
          "Data permintaan servis: jenis, merk dan model perangkat, keluhan, riwayat kerusakan, serta foto, video, atau dokumen yang Anda kirim.",
          "Data kunjungan teknisi dan pengiriman barang berupa alamat dan jadwal yang Anda bagikan.",
          "Data pesanan dan pembayaran: produk yang dipesan, nominal tagihan, status pembayaran, dan foto bukti transfer. Kami tidak meminta dan tidak menyimpan PIN, kata sandi, kode OTP, atau nomor kartu Anda.",
          "Data layanan korporat: nama instansi, nama dan jabatan penanggung jawab, serta daftar perangkat.",
          "Isi percakapan yang diperlukan untuk melayani Anda, termasuk pesan yang diteruskan ke admin kami.",
        ],
      },
      {
        title: "Untuk apa data dipakai",
        items: [
          "Membuat dan memproses permintaan servis, klaim garansi, pesanan, dan permintaan penawaran.",
          "Menghubungi Anda soal jadwal, estimasi biaya, status pengerjaan, tagihan, dan konfirmasi pembayaran.",
          "Mengatur kunjungan teknisi atau pengiriman barang.",
          "Memeriksa klaim garansi berdasarkan riwayat servis.",
          "Memenuhi kewajiban hukum, misalnya pencatatan transaksi.",
        ],
        paragraphs: ["Kami tidak menjual data Anda, dan tidak mengirim promosi kecuali Anda sendiri yang memintanya."],
      },
      {
        title: "Dasar pemrosesan",
        paragraphs: [
          "Kami memproses data karena Anda memberikannya secara sukarela untuk meminta layanan, karena data itu diperlukan untuk menjalankan layanan atau transaksi yang Anda minta, dan untuk memenuhi kewajiban hukum kami.",
        ],
      },
      {
        title: "Pihak lain yang terlibat",
        paragraphs: ["Untuk menjalankan layanan, data Anda diproses dengan bantuan penyedia layanan berikut:"],
        items: [
          "Meta Platforms (WhatsApp Business Platform), untuk mengirim dan menerima pesan WhatsApp.",
          "Penyedia layanan otomasi dan penyimpanan data, untuk menjalankan asisten otomatis dan mencatat tiket.",
          "Cloudflare, untuk menjalankan website.",
          "Instagram (Meta) menerima informasi koneksi seperti alamat IP ketika Anda membuka pratinjau profil atau postingan. Instagram dapat meminta Anda masuk.",
          "Penyedia email, bila Anda menghubungi kami langsung melalui email.",
          "Jasa kurir atau ekspedisi, hanya nama, nomor telepon, dan alamat, jika Anda meminta pengiriman.",
        ],
      },
      {
        title: "Penyimpanan dan transfer data",
        paragraphs: [
          "Sebagian penyedia di atas dapat menyimpan data di server di luar Indonesia. Kami hanya memakai penyedia yang menerapkan standar keamanan data yang memadai. Selain itu, kami tidak membagikan data Anda kepada pihak lain, kecuali diwajibkan oleh hukum.",
          "Data tiket servis, pesanan, dan pembayaran kami simpan selama masih diperlukan untuk garansi, layanan purna jual, dan kewajiban pencatatan. Setelah itu data dihapus atau dianonimkan, kecuali hukum mewajibkan kami menyimpannya lebih lama.",
        ],
      },
      {
        title: "Keamanan data",
        paragraphs: [
          "Akses ke data pelanggan dibatasi hanya untuk admin dan teknisi yang memerlukannya. Jika terjadi kegagalan pelindungan data pribadi, kami akan memberi tahu Anda dan otoritas terkait secara tertulis paling lambat 3 x 24 jam, sesuai UU Pelindungan Data Pribadi.",
        ],
      },
      {
        title: "Hak Anda",
        paragraphs: ["Sesuai UU No. 27 Tahun 2022, Anda berhak untuk:"],
        items: [
          "Mendapat informasi tentang data Anda dan cara kami memprosesnya.",
          "Meminta salinan data pribadi Anda.",
          "Memperbaiki data yang keliru atau tidak lengkap.",
          "Meminta penghapusan data, sepanjang tidak bertentangan dengan kewajiban hukum kami.",
          "Menarik persetujuan atau meminta kami berhenti memproses data Anda.",
        ],
      },
      {
        title: "Cara mengajukan permintaan",
        paragraphs: [`Ajukan permintaan lewat ${contactLine.id}. Kami akan menindaklanjutinya paling lambat 3 x 24 jam setelah identitas Anda terverifikasi.`],
      },
      {
        title: "Data anak",
        paragraphs: ["Layanan kami ditujukan untuk orang dewasa. Pelanggan di bawah 18 tahun sebaiknya menghubungi kami bersama orang tua atau wali."],
      },
      {
        title: "Perubahan kebijakan",
        paragraphs: ["Kebijakan ini dapat kami perbarui sewaktu-waktu. Versi terbaru selalu tersedia di halaman ini, dengan tanggal berlaku di bagian atas."],
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    description: `How ${site.legalName} collects, uses, stores and protects customers' personal data, in line with Indonesia's Personal Data Protection Law.`,
    heading: "Privacy Policy",
    lead: "What data we collect when you use our services, including through our website and official WhatsApp, what we use it for, and what your rights are.",
    effectiveLabel: "Effective from",
    sections: [
      {
        title: "Analytics and your choices",
        paragraphs: [
          "On public information pages, Google Tag Manager may load before you choose. Google may receive signals without analytics cookies, such as the page URL, visit time, browser type and consent status. Connecting to Google also exposes your IP address to Google. Advertising storage, use of data for advertising and ad personalization remain disabled.",
          "If you allow Google Analytics, we use analytics cookies to measure visits, referrals and clicks. A WhatsApp click does not confirm message delivery. On service request, service status laptop catalog and corporate quote pages, Google measurement only runs with your permission, isolated from form entries and WhatsApp messages.",
          "Your browser saves your choices. Change them at any time in Analytics settings in the footer. If you decline or withdraw permission, we stop loading Google Analytics. We also honor Do Not Track and Global Privacy Control signals. Where available, Microsoft Clarity records interactions only on About and Portfolio pages with separate permission."
        ]
      },
      {
        title: "Who we are",
        paragraphs: [
          `${site.legalName} is an electronics repair business that also sells laptops and machines, located at ${fullAddress()}. Under Law No. 27 of 2022 on Personal Data Protection, we are the data controller for the data you give us. Contact us via ${contactLine.en}.`,
        ],
      },
      {
        title: "Data we collect",
        paragraphs: ["The repair form prepares a draft on your device. Opening WhatsApp passes the draft to WhatsApp. Mars receives it when you press Send. We may receive and store:"],
        items: [
          "Contact details: name, WhatsApp number, WhatsApp profile name, and email if you provide it.",
          "Service request details: device type, brand and model, the problem, damage history, and any photos, videos or documents you send.",
          "Technician visit and delivery details include the address and schedule you share.",
          "Order and payment details: the product ordered, the invoice amount, payment status and a photo of your transfer receipt. We never ask for or store your PIN, password, OTP code or card number.",
          "Corporate service details: organisation name, the contact person's name and role, and the list of devices.",
          "Conversation content needed to serve you, including messages forwarded to our admin.",
        ],
      },
      {
        title: "How we use it",
        items: [
          "To create and process service requests, warranty claims, orders and quotation requests.",
          "To contact you about schedules, cost estimates, repair status, invoices and payment confirmation.",
          "To arrange technician visits or deliveries.",
          "To check warranty claims against your service history.",
          "To meet legal obligations, such as keeping transaction records.",
        ],
        paragraphs: ["We do not sell your data, and we do not send promotions unless you ask for them."],
      },
      {
        title: "Legal basis",
        paragraphs: [
          "We process data because you provide it voluntarily to request a service, because it is needed to deliver the service or transaction you asked for, and to meet our legal obligations.",
        ],
      },
      {
        title: "Service providers",
        paragraphs: ["To run our services, your data is processed with the help of these providers:"],
        items: [
          "Meta Platforms (WhatsApp Business Platform), to send and receive WhatsApp messages.",
          "Automation and data storage providers, to run the automated assistant and record tickets.",
          "Cloudflare, to run the website.",
          "Instagram (Meta) receives connection details such as your IP address when you open a profile or post preview. Instagram may ask you to sign in.",
          "An email provider if you contact us directly by email.",
          "Couriers, only your name, phone number and address, if you ask for delivery.",
        ],
      },
      {
        title: "Storage and transfers",
        paragraphs: [
          "Some of these providers may store data on servers outside Indonesia. We only use providers that apply adequate data security standards. Otherwise, we do not share your data with anyone unless the law requires it.",
          "We keep service, order and payment records for as long as they are needed for warranty, after-sales service and record-keeping obligations. After that, the data is deleted or anonymised unless the law requires us to keep it longer.",
        ],
      },
      {
        title: "Data security",
        paragraphs: [
          "Access to customer data is limited to the admins and technicians who need it. If a personal data protection failure occurs, we will notify you and the relevant authority in writing within 3 x 24 hours, as required by the Personal Data Protection Law.",
        ],
      },
      {
        title: "Your rights",
        paragraphs: ["Under Law No. 27 of 2022, you have the right to:"],
        items: [
          "Be informed about your data and how we process it.",
          "Request a copy of your personal data.",
          "Correct data that is wrong or incomplete.",
          "Request deletion of your data, as long as it does not conflict with our legal obligations.",
          "Withdraw consent or ask us to stop processing your data.",
        ],
      },
      {
        title: "How to make a request",
        paragraphs: [`Send your request via ${contactLine.en}. We will act on it within 3 x 24 hours after verifying your identity.`],
      },
      {
        title: "Children's data",
        paragraphs: ["Our services are intended for adults. Customers under 18 should contact us together with a parent or guardian."],
      },
      {
        title: "Changes to this policy",
        paragraphs: ["We may update this policy from time to time. The latest version is always on this page, with the effective date at the top."],
      },
    ],
  },
};

const terms: Record<Lang, LegalDoc> = {
  id: {
    title: "Syarat Layanan",
    description: `Syarat penggunaan layanan servis, pembelian, pembayaran, dan WhatsApp resmi ${site.legalName}.`,
    heading: "Syarat Layanan",
    lead: "Ketentuan yang berlaku untuk semua layanan kami, baik di workshop, lewat website, maupun lewat WhatsApp resmi dan asisten otomatisnya.",
    effectiveLabel: "Terakhir diperbarui",
    sections: [
      {
        title: "Asisten otomatis WhatsApp",
        items: [
          "WhatsApp resmi kami dilayani oleh asisten otomatis yang dibantu admin. Ketik admin kapan saja untuk dilayani langsung oleh tim kami.",
          `Jam operasional admin: setiap hari, ${site.hours.open.replace(":", ".")} sampai ${site.hours.close.replace(":", ".")} WIB. Pesan di luar jam itu dibalas pada jam operasional berikutnya.`,
          "Kode tiket atau pesanan dari asisten otomatis (contoh: SRV-..., ORD-...) adalah tanda permintaan sudah tercatat, belum merupakan kesepakatan harga.",
        ],
      },
      {
        title: "Layanan servis",
        items: [
          "Setiap perangkat kami periksa terlebih dahulu. Kerusakan, pilihan perbaikan, dan estimasi biaya kami jelaskan sebelum pengerjaan.",
          "Perbaikan baru dikerjakan setelah Anda menyetujui biayanya. Untuk Home Service, kami menjelaskan ketentuan biaya pengecekan sebelum pemeriksaan.",
          "Estimasi harga yang kami sampaikan lewat WhatsApp bersifat awal. Biaya final ditentukan setelah pengecekan.",
          "Anda bertanggung jawab mencadangkan data penting sebelum menyerahkan perangkat. Kami menjaga perangkat dengan hati-hati, tetapi tidak bertanggung jawab atas kehilangan data yang tidak dicadangkan.",
          "Untuk Home Service di Depok, konfirmasikan lokasi dan jadwal dengan admin melalui WhatsApp.",
          homeService.id.workshop,
          homeService.id.cancellation,
          "Untuk perangkat yang dikirim lewat ekspedisi, risiko kerusakan selama pengiriman menuju workshop menjadi tanggung jawab pengirim dan pihak ekspedisi.",
          "Kami akan menghubungi Anda saat perangkat selesai. Ketentuan untuk perangkat yang lama tidak diambil kami sampaikan saat serah terima.",
        ],
      },
      {
        title: "Garansi servis",
        items: [
          "Setiap perbaikan bergaransi untuk keluhan yang sama dengan yang diperbaiki.",
          "Masa garansi tertulis di nota servis dan dihitung sejak perangkat diterima kembali oleh pelanggan.",
          "Garansi tidak berlaku untuk kerusakan baru akibat jatuh, terkena cairan, tekanan fisik, atau salah pemakaian, maupun jika perangkat sudah dibongkar pihak lain.",
          "Klaim garansi wajib menyertakan nota servis atau bukti servis.",
        ],
      },
      {
        title: "Pembelian laptop dan mesin",
        items: [
          "Harga dan stok dapat berubah sewaktu-waktu. Pesanan baru dianggap pasti setelah admin mengonfirmasi stok dan mengirim tagihan.",
          "Ongkos kirim, jika ada, ditambahkan ke tagihan dan dikonfirmasi sebelum pembayaran.",
          "Ketentuan garansi produk, pengembalian, dan penukaran mengikuti keterangan pada tagihan atau nota masing-masing produk.",
        ],
      },
      {
        title: "Pembayaran",
        items: [
          "Pembayaran bisa dilakukan secara tunai langsung di workshop kami, atau lewat transfer dan QRIS.",
          `Pembayaran non-tunai hanya ke rekening atau QRIS atas nama ${site.legalName}, sesuai yang dikirim lewat WhatsApp resmi kami. Kami tidak pernah meminta transfer ke rekening pribadi.`,
          "Untuk pembayaran tunai, Anda menerima nota atau bukti pembayaran dari kami. Untuk transfer atau QRIS, kirim foto bukti transfer di chat WhatsApp. Pembayaran dinyatakan lunas setelah dana kami terima dan Anda menerima pesan konfirmasi dari kami.",
          "Kami tidak pernah meminta PIN, kata sandi, atau kode OTP. Abaikan dan laporkan kepada kami jika ada pihak yang memintanya atas nama Mars Electronics.",
        ],
      },
      {
        title: "Batas tanggung jawab",
        paragraphs: [
          "Kami bertanggung jawab atas pekerjaan yang kami lakukan sesuai syarat ini. Kami tidak bertanggung jawab atas kerusakan yang sudah ada sebelum perangkat diterima, kehilangan data yang tidak dicadangkan, atau keterlambatan karena ketersediaan sparepart dari pemasok.",
        ],
      },
      {
        title: "Perubahan syarat",
        paragraphs: ["Syarat ini dapat kami perbarui sewaktu-waktu. Versi terbaru selalu tersedia di halaman ini."],
      },
      {
        title: "Kontak",
        paragraphs: [`Pertanyaan atau keluhan tentang layanan kami bisa disampaikan lewat ${contactLine.id}, atau langsung di workshop kami, ${fullAddress()}.`],
      },
    ],
  },
  en: {
    title: "Terms of Service",
    description: `Terms for ${site.legalName}'s repair services, purchases, payments and official WhatsApp.`,
    heading: "Terms of Service",
    lead: "The terms that apply to all our services, whether at the workshop, through the website, or through our official WhatsApp and its automated assistant.",
    effectiveLabel: "Last updated",
    sections: [
      {
        title: "WhatsApp automated assistant",
        items: [
          "Our official WhatsApp is handled by an automated assistant supported by our admin. Type admin at any time to talk to our team directly.",
          `Admin hours: daily, ${site.hours.open} to ${site.hours.close} WIB. Messages outside these hours are answered during the next opening hours.`,
          "A ticket or order code from the assistant (for example SRV-... or ORD-...) confirms that your request is recorded. It is not yet an agreed price.",
        ],
      },
      {
        title: "Repair services",
        items: [
          "Every device is inspected first. We explain the fault, the repair options and the cost estimate before any work starts.",
          "Repairs only start after you approve the cost. For Home Service, we explain the inspection fee policy before checking your device.",
          "Price estimates we share on WhatsApp are preliminary. The final cost is set after inspection.",
          "You are responsible for backing up important data before handing over a device. We handle devices with care but are not liable for loss of data that was not backed up.",
          "For Home Service in Depok, confirm your location and schedule with our team via WhatsApp.",
          homeService.en.workshop,
          homeService.en.cancellation,
          "For devices sent by courier, the risk of damage in transit to the workshop rests with the sender and the courier.",
          "We will contact you when the device is ready. Terms for devices left uncollected for a long time are explained at handover.",
        ],
      },
      {
        title: "Repair warranty",
        items: [
          "Every repair is covered for the same complaint that was fixed.",
          "The warranty period is written on the service receipt and runs from the day the device is returned to you.",
          "The warranty does not cover new damage from drops, liquid, physical pressure or misuse, or devices that have been opened by another party.",
          "Warranty claims require the service receipt or other proof of service.",
        ],
      },
      {
        title: "Buying laptops and machines",
        items: [
          "Prices and stock may change at any time. An order is confirmed only after our admin confirms stock and sends an invoice.",
          "Shipping costs, if any, are added to the invoice and confirmed before payment.",
          "Product warranty, return and exchange terms follow what is stated on each product's invoice or receipt.",
        ],
      },
      {
        title: "Payment",
        items: [
          "You can pay in cash at our workshop, or by bank transfer or QRIS.",
          `Non-cash payments are only made to a bank account or QRIS in the name of ${site.legalName}, as sent through our official WhatsApp. We never ask for transfers to personal accounts.`,
          "For cash payments, you receive a receipt from us. For transfer or QRIS, send a photo of the transfer receipt in the WhatsApp chat. Payment is complete once we receive the funds and you get our confirmation message.",
          "We never ask for your PIN, password or OTP code. Ignore and report anyone who asks for them in the name of Mars Electronics.",
        ],
      },
      {
        title: "Limitation of liability",
        paragraphs: [
          "We are responsible for the work we carry out under these terms. We are not liable for damage that existed before we received the device, loss of data that was not backed up, or delays caused by parts availability from suppliers.",
        ],
      },
      {
        title: "Changes to these terms",
        paragraphs: ["We may update these terms from time to time. The latest version is always on this page."],
      },
      {
        title: "Contact",
        paragraphs: [`Questions or complaints about our services can be sent via ${contactLine.en}, or in person at our workshop, ${fullAddress()}.`],
      },
    ],
  },
};

export const legalDocs = { privacy, terms } as const;
export type LegalKind = keyof typeof legalDocs;
