# Mars Electronics V23

## Sebelum rilis

- Cocokkan nama CV, tanggal AHU, tanggal NIB, data NPWP dan KBLI pada /tentang/#registration dengan dokumen yang berlaku. Informasi berasal dari V22. Tidak ada pemeriksaan langsung ke registri pemerintah. Jaga nomor dokumen dan salinan berkas tetap privat.
- Pastikan admin dapat menerima pesan uji dari tombol Minta dokumen vendor di /korporat/ dan /tentang/. Pengunjung perlu mengirim pesan di WhatsApp. Konfirmasikan identitas pemohon dan kebutuhan pengadaan sebelum membagikan dokumen.
- Gunakan konfigurasi Cloudflare dan rahasia yang sudah ada. Jalankan npm ci, npm run check, npm run build, npm run search:check, node scripts/security-check.mjs dan npm run release:check. Gunakan npm run deploy untuk deploy Worker setelah pemeriksaan. Jangan hanya mengunggah folder dist/client.

## Setelah rilis

- Jalankan npm run search:live. Periksa /korporat/, /tentang/, /home-service/ dan /artikel/kulkas-tidak-dingin/ di Search Console dan kirim https://marselectronics.co.id/sitemap.xml.
- Di Google Business Profile cocokkan nama dengan papan usaha, alamat workshop, jam setiap hari 09.00–16.00 WIB, nomor WhatsApp dan situs resmi. Gunakan hanya wilayah layanan yang sudah dikonfirmasi. Tautkan halaman korporat dari profil perusahaan yang dikelola tim.
- Contoh deskripsi profil untuk ditinjau pemilik

Mars Electronics melayani perbaikan elektronik di Sukamaju, Cilodong, Depok sejak 2011. Pelanggan dapat membawa perangkat ke workshop atau meminta teknisi datang ke rumah dan kantor. Kami menangani laptop, komputer, TV, kulkas, mesin cuci, proyektor dan AC. Untuk kebutuhan pengadaan, CV Mars Electronics menerima permintaan penawaran tertulis dan dokumen vendor melalui WhatsApp.

- Bandingkan tayangan, klik dan halaman tujuan untuk kueri perusahaan, vendor, kulkas dan servis panggilan setelah data tersedia. Catat pertanyaan masuk ke WhatsApp secara terpisah. Tambahkan studi kasus hanya dengan data nyata dan izin publikasi.
