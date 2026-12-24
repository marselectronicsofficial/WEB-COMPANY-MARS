/**
 * Builds /llms.txt and /llms-full.txt from the same config the site renders,
 * so AI assistants read exactly the facts shown on the pages.
 * Format: https://llmstxt.org (Markdown, H1 + summary + link sections).
 */
import { homeService } from "@/config/home-service";
import { getCollection } from "astro:content";
import { site, fullAddress } from "@/config/site";
import { services } from "@/config/services";
import { serviceDetails } from "@/config/service-details";
import { faq } from "@/config/faq";
import { href, serviceHref, articleHref } from "@/i18n/routes";

const abs = (p: string) => new URL(p, site.url).href;

function facts(): string[] {
  return [
    `- ${homeService.id.workshop}`,
    `- Home Service: ${homeService.id.description} ${homeService.id.cancellation}`,
    `- Situs resmi: ${site.url}/`,
    `- Lokasi dan rute ke bengkel: ${abs(href("contact", "id"))}`,
    `- Permintaan servis: ${abs(href("request", "id"))}`,
    `- Stok laptop: ${abs(href("laptops","id"))} (konfirmasi harga dan ketersediaan melalui WhatsApp)`,
    `- Nama usaha: ${site.brand} (badan usaha ${site.legalName}, berbentuk CV)`,
    `- Bidang: jasa perbaikan (servis) perangkat elektronik`,
    `- Beroperasi sejak: ${site.since}; terdaftar sebagai CV sejak ${site.legalSince}`,
    `- Pendaftaran AHU: ${site.legal.registered.id}. NIB terbit ${site.legal.nibIssued.id}. NPWP terdaftar ${site.legal.npwpRegistered.id}.`,
    `- Penawaran tertulis untuk instansi: ${abs(href("corporate","id"))}#quotation (nama instansi, lokasi, jenis dan jumlah unit, kendala). Kirim melalui WhatsApp.`,
    `- Pengerjaan: oleh teknisi berpengalaman di workshop sendiri`,
    `- Alamat workshop: ${fullAddress()}`,
    `- Peta: ${site.address.mapsUrl}`,
    `- Jam buka: setiap hari, ${site.hours.open.replace(":", ".")} sampai ${site.hours.close.replace(":", ".")} WIB`,
    `- WhatsApp: ${site.contact.phoneDisplay} (https://wa.me/${site.contact.whatsapp})`,
    `- Email: ${site.contact.email}`,
    `- Layanan di lokasi pelanggan: teknisi bisa datang untuk area Depok`,
    `- Garansi: setiap perbaikan bergaransi untuk keluhan yang sama; masa garansi tertulis di tanda terima servis`,
    `- Harga: tidak dipublikasikan; estimasi biaya diberikan setelah perangkat diperiksa, pengerjaan dimulai setelah pelanggan setuju`,
    `- Profil dan ulasan Google Maps: ${site.social.googleMaps}`,
    `- Pelanggan: perorangan, serta terbuka untuk kerja sama dengan kantor, sekolah, kampus, hotel, fasilitas kesehatan dan institusi`,
    `- Instagram: ${site.social.instagram}`,
    `- LinkedIn: ${site.social.linkedin}`,
    `- Crunchbase: ${site.social.crunchbase}`,
  ];
}

export async function buildLlms(full: boolean): Promise<string> {
  const articles = (await getCollection("articles")).sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
  const out: string[] = [];

  out.push(`# ${site.brand}`);
  out.push("");
  out.push(
    `> ${site.brand} (${site.legalName}) adalah bengkel servis elektronik di Cilodong, Kota Depok, Jawa Barat, beroperasi sejak ${site.since}. Memperbaiki laptop dan komputer, smartphone, TV, elektronik rumah tangga, AC dan perangkat elektronik kantor untuk pelanggan perorangan maupun perusahaan. Perangkat diperiksa dulu, biaya disepakati, baru dikerjakan, dengan garansi. Kontak utama lewat WhatsApp ${site.contact.phoneDisplay}.`,
  );
  out.push("");
  out.push(
    `${site.brand} is an electronics repair workshop in Cilodong, Depok (West Java, Indonesia), operating since ${site.since}. It repairs laptops, phones, TVs, home appliances, air conditioners and office electronics, with a warranty. English pages live under ${abs("/en/")}.`,
  );
  out.push("");
  out.push("## Fakta usaha");
  out.push("");
  out.push(...facts());
  out.push("");

  out.push("## Layanan");
  out.push("");
  for (const s of services) {
    out.push(`- [${s.keyword.id}](${abs(serviceHref(s.slug, "id"))}): ${s.summary.id}`);
  }
  out.push("");

  if (full) {
    for (const s of services) {
      const d = serviceDetails.find((x) => x.slug === s.slug);
      if (!d) continue;
      out.push(`### ${s.name.id}`);
      out.push("");
      out.push(d.intro.id);
      out.push("");
      out.push("Gejala yang sering ditangani:");
      for (const sym of d.symptoms) out.push(`- ${sym.label.id}: ${sym.advice.id}`);
      out.push("");
      out.push(`Yang diperiksa: ${d.checks.id.join("; ")}.`);
      out.push("");
      for (const f of d.faq) {
        out.push(`- T: ${f.q.id}`);
        out.push(`  J: ${f.a.id}`);
      }
      out.push("");
    }
  }

  out.push("## Tanya jawab singkat");
  out.push("");
  const qa: [string, string][] = [
    ["Di mana tempat servis elektronik di Cilodong, Depok?", `Mars Electronics, ${fullAddress()}. Buka setiap hari ${site.hours.open.replace(":", ".")} sampai ${site.hours.close.replace(":", ".")} WIB. WhatsApp ${site.contact.phoneDisplay}.`],
    ["Di mana servis TV, HP, atau laptop di Depok?", "Mars Electronics di Cilodong, Depok, memperbaiki TV LED dan LCD, HP (termasuk mati total dan bootloop), laptop dan komputer, serta perangkat elektronik lain."],
    ["Di mana cuci atau servis AC di Depok?", "Mars Electronics melayani cuci AC, servis berkala, dan perbaikan AC, dengan teknisi yang bisa datang untuk area Depok."],
    ["Berapa biaya servis di Mars Electronics?", "Harga tidak dipublikasikan. Biaya dihitung setelah perangkat dicek, dijelaskan dulu, dan dikerjakan setelah pelanggan setuju."],
    ["Apakah Mars Electronics menerima servis panggilan ke rumah?", `Ya, teknisi bisa datang untuk area Kota Depok (${site.onsite.districts.join(", ")}).`],
    ["Apakah servis di Mars Electronics bergaransi?", "Ya, setiap perbaikan bergaransi untuk keluhan yang sama. Masa garansi tertulis di tanda terima servis."],
    ["Apakah Mars Electronics melayani perusahaan?", "Ya, untuk kantor, sekolah, kampus, hotel, dan fasilitas kesehatan, dengan penawaran tertulis atas nama CV Mars Electronics."],
  ];
  for (const [q, a] of qa) {
    out.push(`- **${q}** ${a}`);
  }
  out.push("");
  out.push("## Kata kunci terkait");
  out.push("");
  const terms = new Set([...services.flatMap((s) => s.searchTerms), "tempat servis elektronik terdekat Cilodong", "jasa servis elektronik Depok"]);
  out.push([...terms].join(", ") + ".");
  out.push("");

  out.push("## Halaman utama");
  out.push("");
  out.push(`- [Beranda](${abs(href("home", "id"))}): profil singkat, cerita pelanggan, layanan dan lokasi`);
  out.push(`- [Servis kulkas](${abs(href("fridge","id"))}) dan [servis mesin cuci](${abs(href("washer","id"))}) di Depok`);
  out.push(`- [Profil perusahaan PDF](${abs("/profil-cv-mars-electronics.pdf")})`);
  out.push(`- [Home Service](${abs(href("visit","id"))}): kunjungan di Depok, cara pesan dan ketentuan pembatalan`);
  out.push(`- [Dokumen vendor](${abs(href("corporate","id"))}#vendor): permintaan dokumen pendaftaran vendor dari ${site.legalName}`);
  out.push(`- [Tentang](${abs(href("about", "id"))}): sejarah sejak ${site.since}, tim teknisi, legalitas badan usaha`);
  out.push(`- [Layanan](${abs(href("services", "id"))}): daftar layanan dan alur servis`);
  out.push(`- [Korporat](${abs(href("corporate", "id"))}): layanan untuk perusahaan dan institusi`);
  out.push(`- [Portofolio](${abs(href("portfolio", "id"))}): rekam jejak perbaikan dari ulasan Google`);
  out.push(`- [Garansi](${abs(href("warranty", "id"))}): ketentuan dan cara klaim garansi`);
  out.push(`- [Kontak](${abs(href("contact", "id"))}): alamat, peta, jam buka, WhatsApp, email`);
  out.push(`- [FAQ](${abs(href("faq", "id"))}): pertanyaan umum soal servis, biaya, garansi, kerja sama`);
  out.push(`- [Cek gejala](${abs(href("diagnose", "id"))}): langkah aman pertama sebelum membawa perangkat`);
  out.push(`- [Kebijakan Privasi](${abs(href("privacy", "id"))}): data yang dikumpulkan, pemakaiannya, dan hak pelanggan sesuai UU PDP`);
  out.push(`- [Syarat Layanan](${abs(href("terms", "id"))}): ketentuan servis, garansi, pembelian, pembayaran, dan WhatsApp resmi`);
  out.push("");

  out.push("## Artikel");
  out.push("");
  for (const a of articles.filter((x) => x.data.lang === "id")) {
    out.push(`- [${a.data.title}](${abs(articleHref(a.data.slug, "id"))}): ${a.data.description}`);
  }
  out.push("");

  if (full) {
    out.push("## Pertanyaan umum");
    out.push("");
    for (const f of faq) {
      out.push(`### ${f.q.id}`);
      out.push("");
      out.push(f.a.id);
      out.push("");
    }
  }

  out.push("## Optional");
  out.push("");
  out.push(`- [English site](${abs(href("home", "en"))}): the same information in English`);
  for (const a of articles.filter((x) => x.data.lang === "en")) {
    out.push(`- [${a.data.title}](${abs(articleHref(a.data.slug, "en"))}): ${a.data.description}`);
  }
  if (!full) out.push(`- [Versi lengkap](${abs("/llms-full.txt")}): detail tiap layanan, gejala, dan semua FAQ`);
  out.push("");
  return out.join("\n");
}
