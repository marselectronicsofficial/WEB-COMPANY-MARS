import { homeService } from "@/config/home-service";
import { site, fullAddress } from "./site";
/** General FAQ (shown on /faq/ and partly on the homepage). */
export interface FaqItem {
  q: { id: string; en: string };
  a: { id: string; en: string };
  group: "umum" | "biaya" | "garansi" | "korporat";
}

export const officialContact: FaqItem = {
  group: "umum",
  q: { id: "Apa situs dan nomor WhatsApp resmi Mars Electronics?", en: "What are the official Mars Electronics website and WhatsApp number?" },
  a: {
    id: `Situs resmi ${site.legalName} adalah ${site.domain}. Untuk menanyakan biaya servis atau stok laptop, hubungi WhatsApp ${site.contact.phoneDisplay}. Akun Instagram dan TikTok kami @${new URL(site.social.instagram).pathname.split("/")[1]}.`,
    en: `The official website of ${site.legalName} is ${site.domain}. For repair estimates or laptop availability, message ${site.contact.phoneE164} on WhatsApp. Our Instagram and TikTok accounts are @${new URL(site.social.instagram).pathname.split("/")[1]}.`,
  },
};
export const choosingService: FaqItem = {
  group: "umum",
  q: {
    id: "Bagaimana memilih jasa service terbaik di Depok untuk perangkat saya?",
    en: "How do I choose the best repair service in Depok for my device?",
  },
  a: {
    id: "Cari ulasan pelanggan dengan kerusakan yang mirip. Sebelum menyetujui perbaikan, tanyakan biaya pengecekan, estimasi total, dan bagian yang mendapat garansi. Di Mars Electronics, kami menjelaskan biaya sebelum mulai bekerja dan mencantumkan masa garansi pada tanda terima.",
    en: "Look for reviews from customers with a similar problem. Before approving a repair, ask about inspection fees, the estimated total and what the warranty covers. At Mars Electronics, we explain the cost before starting repairs and record the warranty period on your receipt.",
  },
};

export const faq: FaqItem[] = [
  {
    group: "umum",
    q: { id: "Di mana lokasi service Mars Electronics di Depok?", en: "Where is the Mars Electronics workshop?" },
    a: {
      id: `Bengkel Mars Electronics berada di ${fullAddress()}. Untuk melihat jarak dari lokasi Anda, pilih Petunjuk Arah di halaman Kontak.`,
      en: `Our workshop is at ${fullAddress()}. Use the directions link on the Contact page to check the distance from your location.`,
    },
  },
  {
    group: "umum",
    q: { id: "Jam berapa workshop buka?", en: "What are your opening hours?" },
    a: {
      id: `Workshop buka setiap hari pukul ${site.hours.open.replace(":",".")} sampai ${site.hours.close.replace(":",".")} WIB. Sebaiknya hubungi kami lewat WhatsApp sebelum datang supaya kami bisa bersiap.`,
      en: `The workshop is open every day from ${site.hours.open} to ${site.hours.close} WIB. It's best to message us on WhatsApp before visiting so we can be ready for you.`,
    },
  },
  {
    group: "umum",
    q: { id: "Bagaimana cara menghubungi Mars Electronics?", en: "How can I contact Mars Electronics?" },
    a: {
      id: "Lewat WhatsApp di 0851-7673-0848, email ke mars@marselectronics.co.id, atau gunakan formulir servis untuk menyiapkan pesan WhatsApp. Tekan Kirim di WhatsApp.",
      en: "Message us on WhatsApp at +62 851-7673-0848, email mars@marselectronics.co.id, or use the repair form to draft a WhatsApp message and press Send in WhatsApp.",
    },
  },
  {
    group: "umum",
    q: { id: "Kapan saya dikenakan biaya pengecekan?", en: "When is an inspection fee charged?" },
    a: {
      id: `${homeService.id.workshop} ${homeService.id.cancellation}`,
      en: `${homeService.en.workshop} ${homeService.en.cancellation}`,
    },
  },
  {
    group: "umum",
    q: { id: "Apa bedanya servis di workshop dan Home Service?", en: "How do workshop repairs differ from Home Service?" },
    a: {
      id: "Untuk servis di workshop, Anda membawa sendiri perangkat ke Mars Electronics di Cilodong. Untuk Home Service, teknisi datang ke rumah atau kantor Anda.",
      en: "For workshop repairs, bring your device to Mars Electronics in Cilodong yourself. For Home Service, a technician visits your home or office.",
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
    q: { id: "Bagaimana cara memesan jasa service electronics panggilan di Depok?", en: "How do I request an on-site electronics repair in Depok?" },
    a: {
      id: `Buka Ajukan servis, isi jenis perangkat dan keluhannya, lalu pilih “Servis di lokasi Anda”. Tinjau pesan dan tekan Kirim di WhatsApp. Tim Mars akan mengonfirmasi alamat dan jadwal kunjungan. ${homeService.id.cancellation}`,
      en: `Choose Book a repair, describe the device and issue, then select Repair at your location. Review the message and send it via WhatsApp to confirm your address and schedule. ${homeService.en.cancellation}`,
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
  {
    group: "korporat",
    q: {id:"Bagaimana cara meminta dokumen legalitas CV Mars Electronics untuk pengadaan?",en:"How can our procurement team request CV Mars Electronics registration documents?"},
    a: {id:"Pilih Minta dokumen vendor di halaman Korporat. Lengkapi nama instansi, daftar dokumen, dan email kantor, lalu kirim pesan WhatsApp ke admin. Profil dan tanggal pendaftaran tersedia di halaman Tentang.",en:"Choose Request vendor documents on the corporate page. Add your organisation, required documents and work email, then send the WhatsApp message. See About for registration dates."}
  },
  choosingService,
  officialContact,
];
