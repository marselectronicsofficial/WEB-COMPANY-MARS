/**
 * Per-service detail content. Powers /layanan/<slug>/ pages and the
 * Diagnosa Cepat (quick check) tool. Slugs must match src/config/services.ts.
 */

export type Urgency = "low" | "medium" | "high";
type L = { id: string; en: string };

export interface Symptom {
  key: string;
  label: L;
  /** What the customer can safely check or do first. Never risky DIY. */
  advice: L;
  urgency: Urgency;
}

export interface ServiceDetail {
  slug: string;
  intro: L;
  symptoms: Symptom[];
  checks: { id: string[]; en: string[] };
  tips: { id: string[]; en: string[] };
  faq: { q: L; a: L }[];
}

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "laptop-komputer",
    intro: {
      id: "Kami menangani laptop dan PC yang bermasalah, dari yang tidak mau menyala sampai kerusakan di level mainboard. Setiap unit diperiksa dulu, lalu kami jelaskan kerusakan dan estimasi biayanya. Pengerjaan baru dimulai setelah Anda setuju, dan perangkat diuji ulang sebelum diserahkan dengan garansi.",
      en: "We repair laptops and desktop PCs with faults ranging from no power to mainboard-level damage. Every unit is diagnosed first, and we explain the fault and estimated cost before any work starts. Repairs go ahead only with your approval, and each device is re-tested before handover with a warranty.",
    },
    symptoms: [
      {
        key: "mati-total",
        label: { id: "Mati total", en: "Won't power on" },
        advice: {
          id: "Coba charger dan stopkontak lain, lalu cabut charger dan tahan tombol power sekitar 15 detik. Kalau tetap tidak ada tanda kehidupan, bawa ke workshop.",
          en: "Try a different charger and wall socket, then unplug and hold the power button for about 15 seconds. If there is still no sign of life, bring it to the workshop.",
        },
        urgency: "medium",
      },
      {
        key: "layar-bermasalah",
        label: { id: "Layar bergaris atau gelap", en: "Lines or dark screen" },
        advice: {
          id: "Sambungkan ke monitor atau TV lewat HDMI. Kalau tampilan di monitor normal, kemungkinan masalahnya di panel atau kabel layar.",
          en: "Connect it to an external monitor or TV via HDMI. If the external display looks fine, the issue is likely the panel or the display cable.",
        },
        urgency: "low",
      },
      {
        key: "lambat-panas",
        label: { id: "Lemot dan cepat panas", en: "Slow and overheating" },
        advice: {
          id: "Pakai di permukaan keras dan jangan tutup lubang udaranya. Kalau sering mati sendiri karena panas, sebaiknya segera diperiksa agar komponen tidak ikut rusak.",
          en: "Use it on a hard, flat surface and keep the vents clear. If it shuts down from heat regularly, have it checked soon before other components are affected.",
        },
        urgency: "medium",
      },
      {
        key: "tidak-mengisi",
        label: { id: "Tidak mau mengisi daya", en: "Not charging" },
        advice: {
          id: "Cek kabel charger dari bagian yang tertekuk atau terkelupas dan coba stopkontak lain. Jangan paksa colokan yang terasa longgar.",
          en: "Check the charger cable for kinks or exposed wire and try another socket. Don't force a plug that feels loose in the port.",
        },
        urgency: "medium",
      },
      {
        key: "terkena-cairan",
        label: { id: "Terkena air atau cairan", en: "Liquid spill" },
        advice: {
          id: "Matikan segera, cabut charger, dan jangan dinyalakan lagi meski terlihat sudah kering. Bawa secepatnya, makin cepat ditangani makin besar peluang selamat.",
          en: "Shut it down immediately, unplug the charger and don't turn it on again even if it seems dry. Bring it in as soon as possible, as quick handling improves the odds.",
        },
        urgency: "high",
      },
      {
        key: "baterai-menggembung",
        label: { id: "Baterai menggembung", en: "Swollen battery" },
        advice: {
          id: "Hentikan pemakaian dan jangan dicas. Jangan menekan atau melepas baterainya sendiri, simpan jauh dari benda mudah terbakar lalu bawa ke workshop.",
          en: "Stop using it and don't charge it. Don't press on or remove the battery yourself, keep it away from flammable items and bring it to the workshop.",
        },
        urgency: "high",
      },
    ],
    checks: {
      id: [
        "Jalur daya, port charger, dan adaptor",
        "Kondisi mainboard dan komponen di sekitarnya",
        "Layar, kabel layar, dan engsel",
        "Sistem pendingin, kipas, dan suhu kerja",
        "Kesehatan baterai dan media penyimpanan",
      ],
      en: [
        "Power circuitry, charging port and adapter",
        "Mainboard condition and surrounding components",
        "Display panel, display cable and hinges",
        "Cooling system, fan and operating temperature",
        "Battery health and storage drive",
      ],
    },
    tips: {
      id: [
        "Biasakan backup data penting secara berkala ke penyimpanan lain atau cloud.",
        "Pakai charger yang sesuai spesifikasi dan hindari stopkontak yang longgar.",
        "Jangan pakai laptop di atas kasur atau bantal yang menutup lubang udara.",
      ],
      en: [
        "Back up important data regularly to another drive or the cloud.",
        "Use a charger that matches the specifications and avoid loose sockets.",
        "Avoid using a laptop on beds or cushions that block the air vents.",
      ],
    },
    faq: [
      {
        q: { id: "Saat mencari jasa service laptop murah, apa yang perlu dibandingkan?", en: "What should I compare in laptop repair quotes?" },
        a: { id: "Untuk laptop yang tidak mengisi daya, tanyakan apakah masalahnya ada pada adaptor, konektor, atau baterai. Minta rincian harga komponen dan ongkos pasang sebelum menyetujui perbaikan.", en: "For charging issues, ask whether the adapter, port or battery is faulty. Compare the cost of parts and labour before approving a repair." },
      },
      {
        q: { id: "Bagaimana memilih jasa service laptop terbaik untuk kebutuhan saya?", en: "How do I choose the right laptop repair service?" },
        a: {
          id: "Tanyakan apakah teknisi pernah menangani masalah serupa pada model laptop Anda. Jika layar gelap, misalnya, minta penjelasan hasil pemeriksaan sebelum menyetujui penggantian layar. Bandingkan biaya suku cadang, ongkos perbaikan, dan cakupan garansi.",
          en: "Ask about similar repairs on your laptop model. For a blank screen, ask what the inspection found before approving a new panel. Compare parts, labour and warranty coverage.",
        },
      },
      {
        q: { id: "Apakah data saya aman selama servis?", en: "Is my data safe during the repair?" },
        a: {
          id: "Kami memperlakukan data di perangkat sebagai milik Anda dan tidak membukanya di luar keperluan pengecekan. Meski begitu, kami tetap menyarankan backup sebelum perangkat diserahkan bila masih memungkinkan.",
          en: "We treat the data on your device as yours and only access what the diagnosis requires. We still recommend backing up before handing it over whenever possible.",
        },
      },
      {
        q: { id: "Berapa lama perbaikan laptop?", en: "How long does a laptop repair take?" },
        a: {
          id: "Bergantung pada kerusakan dan ketersediaan suku cadang. Perkiraan waktunya kami sampaikan bersama hasil diagnosis.",
          en: "It depends on the fault and parts availability. We give you a time estimate together with the diagnosis.",
        },
      },
      {
        q: { id: "Bisa menangani PC rakitan?", en: "Do you handle custom-built PCs?" },
        a: {
          id: "Bisa. Bawa unit CPU-nya, dan bila perlu sertakan monitor atau perangkat lain yang ikut bermasalah agar pengecekan lebih lengkap.",
          en: "Yes. Bring the system unit, plus the monitor or other peripherals if they are part of the problem, so we can check everything together.",
        },
      },
    ],
  },
  {
    slug: "smartphone",
    intro: {
      id: "Smartphone mati total, bootloop, atau restart terus-menerus termasuk pekerjaan yang sering kami tangani. Ponsel diperiksa dan didiagnosis dulu, kemudian kami jelaskan kerusakan dan estimasi biayanya sebelum dikerjakan. Setelah diperbaiki, ponsel diuji ulang dan diserahkan dengan garansi.",
      en: "Dead phones, boot loops and constant restarts are jobs we handle regularly. Each phone is diagnosed first, and we explain the fault and estimated cost before starting. After the repair, the phone is re-tested and returned with a warranty.",
    },
    symptoms: [
      {
        key: "mati-total",
        label: { id: "Mati total", en: "Completely dead" },
        advice: {
          id: "Cas dengan charger dan kabel lain selama 30 menit, lalu coba tahan tombol power lebih lama. Kalau tetap mati, bawa beserta charger-nya.",
          en: "Charge it for 30 minutes with a different charger and cable, then hold the power button longer. If it stays dead, bring it in with its charger.",
        },
        urgency: "medium",
      },
      {
        key: "bootloop",
        label: { id: "Bootloop atau restart sendiri", en: "Boot loop or random restarts" },
        advice: {
          id: "Kalau ponsel masih sempat menyala, backup data sebisanya. Hindari flashing sendiri karena bisa menghapus data atau memperparah kondisi.",
          en: "If the phone still starts briefly, back up what you can. Avoid flashing it yourself, as it can wipe data or make things worse.",
        },
        urgency: "medium",
      },
      {
        key: "terkena-air",
        label: { id: "Terkena air", en: "Water damage" },
        advice: {
          id: "Matikan ponsel, jangan dicas, dan jangan dikeringkan dengan hair dryer. Segera bawa ke workshop karena korosi bisa terus berjalan.",
          en: "Turn the phone off, don't charge it and don't use a hair dryer on it. Bring it in quickly, as corrosion keeps spreading.",
        },
        urgency: "high",
      },
      {
        key: "baterai-menggembung",
        label: { id: "Baterai menggembung", en: "Swollen battery" },
        advice: {
          id: "Berhenti memakai dan jangan dicas. Jangan menekan bodi atau membuka casing sendiri, lalu bawa ke workshop secepatnya.",
          en: "Stop using it and don't charge it. Don't press on the body or open the case yourself, and bring it in as soon as you can.",
        },
        urgency: "high",
      },
      {
        key: "tidak-mengisi",
        label: { id: "Tidak mau mengisi daya", en: "Not charging" },
        advice: {
          id: "Coba kabel dan kepala charger lain, dan lihat apakah port tertutup kotoran. Jangan mencongkel port dengan benda logam.",
          en: "Try another cable and charger, and check whether the port is blocked by lint. Don't dig into the port with anything metal.",
        },
        urgency: "low",
      },
      {
        key: "sensor-sinyal",
        label: { id: "Sensor atau sinyal bermasalah", en: "Sensor or signal issues" },
        advice: {
          id: "Coba restart dan aktifkan mode pesawat lalu matikan lagi. Catat kapan masalah muncul agar diagnosis lebih cepat.",
          en: "Restart the phone and toggle airplane mode on and off. Note when the problem shows up so diagnosis is quicker.",
        },
        urgency: "low",
      },
    ],
    checks: {
      id: [
        "Jalur daya dan IC pengisian",
        "Kondisi baterai",
        "Mainboard dan tanda korosi",
        "Port, tombol, dan konektor",
        "Sensor, sinyal, kamera, dan audio",
      ],
      en: [
        "Power circuitry and charging IC",
        "Battery condition",
        "Mainboard and signs of corrosion",
        "Port, buttons and connectors",
        "Sensors, signal, camera and audio",
      ],
    },
    tips: {
      id: [
        "Aktifkan backup otomatis foto dan kontak supaya data aman kalau ponsel tiba-tiba mati.",
        "Hindari mengecas sambil bermain game berat dalam waktu lama.",
        "Pakai kabel dan charger yang layak, bukan yang sudah sobek atau longgar.",
      ],
      en: [
        "Turn on automatic backup for photos and contacts so your data survives a sudden failure.",
        "Avoid long gaming sessions while the phone is charging.",
        "Use a cable and charger in good condition, not frayed or loose ones.",
      ],
    },
    faq: [
      {
        q: { id: "Apa yang perlu ditanyakan saat memilih jasa service HP murah?", en: "How can I compare phone screen repair costs?" },
        a: { id: "Jika layar HP pecah, tanyakan bagian mana yang perlu diganti, jenis layar pengganti, dan garansinya. Dua penawaran dengan harga berbeda bisa memakai komponen yang berbeda.", en: "Ask which part needs replacing, what type of screen is quoted and what warranty it carries. Quotes may use different parts." },
      },
      {
        q: { id: "Apakah data di ponsel akan hilang?", en: "Will I lose the data on my phone?" },
        a: {
          id: "Tidak semua perbaikan menghapus data, tapi ada kerusakan yang memang berisiko. Kalau ada risiko itu, kami sampaikan sebelum pengerjaan dimulai.",
          en: "Not every repair wipes data, but some faults do carry that risk. If yours does, we will tell you before any work starts.",
        },
      },
      {
        q: { id: "Merek apa saja yang bisa ditangani?", en: "Which brands do you work on?" },
        a: {
          id: "Kami menangani berbagai merek Android. Sampaikan merek dan tipe ponsel Anda lewat WhatsApp, nanti kami pastikan apakah bisa dikerjakan.",
          en: "We work on a wide range of Android brands. Send us the make and model on WhatsApp and we'll confirm whether we can take it on.",
        },
      },
      {
        q: { id: "Bisa kirim ponsel dari luar kota?", en: "Can I send my phone from out of town?" },
        a: {
          id: "Hubungi kami dulu lewat WhatsApp sebelum mengirim, supaya cara pengemasan dan pengirimannya bisa disepakati.",
          en: "Please contact us on WhatsApp before sending anything, so we can agree on packaging and shipping arrangements.",
        },
      },
    ],
  },
  {
    slug: "tv",
    intro: {
      id: "Kami memperbaiki TV LED, LCD, dan perangkat audio-video yang bermasalah, baik untuk rumah maupun ruang usaha. Unit diperiksa dulu untuk mencari sumber kerusakan, lalu estimasi biayanya kami jelaskan sebelum dikerjakan. Setelah diuji, TV diserahkan dengan garansi.",
      en: "We repair LED and LCD TVs and audio-visual equipment for homes and businesses. Each unit is inspected to find the cause, and we explain the estimated cost before any work begins. Once tested, the TV is returned with a warranty.",
    },
    symptoms: [
      {
        key: "mati-total",
        label: { id: "Mati total", en: "No power" },
        advice: {
          id: "Pastikan stopkontak berfungsi dengan mencoba alat lain, dan cek kabel power. Jangan membuka casing TV karena ada bagian bertegangan tinggi di dalamnya.",
          en: "Make sure the socket works by testing another appliance, and check the power cable. Don't open the TV casing, as parts inside carry high voltage.",
        },
        urgency: "medium",
      },
      {
        key: "suara-ada-gambar-tidak",
        label: { id: "Ada suara, gambar hilang", en: "Sound but no picture" },
        advice: {
          id: "Coba senter layar dari dekat. Kalau gambar samar terlihat, biasanya masalah ada di lampu latar. Catat gejala ini saat menghubungi kami.",
          en: "Shine a torch close to the screen. If you can faintly see the picture, the backlight is usually the culprit. Mention this when you contact us.",
        },
        urgency: "low",
      },
      {
        key: "garis-layar",
        label: { id: "Garis di layar", en: "Lines on screen" },
        advice: {
          id: "Foto atau rekam tampilan garisnya untuk dikirim lewat WhatsApp. Hindari menekan atau mengetuk layar.",
          en: "Take a photo or video of the lines and send it on WhatsApp. Avoid pressing or tapping the screen.",
        },
        urgency: "low",
      },
      {
        key: "suara-hilang",
        label: { id: "Tidak ada suara", en: "No sound" },
        advice: {
          id: "Cek pengaturan audio, mode bisu, dan perangkat yang tersambung seperti soundbar atau set top box.",
          en: "Check the audio settings, mute and any connected devices such as a soundbar or set-top box.",
        },
        urgency: "low",
      },
      {
        key: "bau-terbakar",
        label: { id: "Bau terbakar atau percikan", en: "Burning smell or sparks" },
        advice: {
          id: "Matikan dan cabut kabel power segera, lalu jangan dinyalakan lagi. Bawa atau hubungi kami untuk pengecekan.",
          en: "Switch off and unplug it immediately, and don't turn it on again. Bring it in or contact us for an inspection.",
        },
        urgency: "high",
      },
      {
        key: "nyala-mati",
        label: { id: "Nyala lalu mati sendiri", en: "Turns on, then off" },
        advice: {
          id: "Cabut kabel power beberapa menit lalu coba lagi. Kalau kejadiannya berulang, hentikan pemakaian agar kerusakan tidak menjalar.",
          en: "Unplug it for a few minutes and try again. If it keeps happening, stop using it so the damage doesn't spread.",
        },
        urgency: "medium",
      },
    ],
    checks: {
      id: [
        "Power supply dan jalur tegangan",
        "Lampu latar (backlight) dan panel",
        "Mainboard dan jalur sinyal",
        "Sistem audio",
        "Port input dan remote",
      ],
      en: [
        "Power supply and voltage lines",
        "Backlight and panel",
        "Mainboard and signal path",
        "Audio system",
        "Input ports and remote control",
      ],
    },
    tips: {
      id: [
        "Pasang TV di tempat yang sirkulasi udaranya baik, jangan terlalu rapat ke dinding atau lemari.",
        "Gunakan stabilizer atau stopkontak dengan pengaman bila listrik sering naik turun.",
        "Cabut kabel power saat hujan petir atau saat TV lama tidak dipakai.",
      ],
      en: [
        "Install the TV where air can circulate, not pressed tight against a wall or cabinet.",
        "Use a stabiliser or surge-protected socket if your power supply fluctuates.",
        "Unplug the TV during thunderstorms or when it won't be used for a long time.",
      ],
    },
    faq: [
      {
        q: { id: "Bagaimana membandingkan biaya jasa service TV murah?", en: "How can I compare TV repair quotes?" },
        a: { id: "Sebutkan model dan ukuran TV serta apakah suara masih terdengar. Setelah pemeriksaan, tanyakan apakah harga mencakup perbaikan komponen atau penggantian satu modul.", en: "Share the model, screen size and whether the sound still works. Ask whether the estimate covers a component repair or a whole replacement module." },
      },
      {
        q: { id: "Apakah TV besar bisa diperiksa di lokasi saya?", en: "Can a technician inspect a large TV on site?" },
        a: {
          id: "Anda bisa meminta kunjungan teknisi untuk area Depok. Sampaikan jenis perangkat dan keluhan melalui WhatsApp untuk mengatur jadwal.",
          en: "You can request a technician visit within Depok. Send the device type and symptoms via WhatsApp to arrange a visit.",
        },
      },
      {
        q: { id: "Layar pecah bisa diperbaiki?", en: "Can a cracked screen be repaired?" },
        a: {
          id: "Layar pecah biasanya perlu ganti panel. Kami cek dulu ketersediaan panel dan pertimbangkan apakah perbaikannya masih sepadan dengan nilai TV-nya.",
          en: "A cracked screen usually means replacing the panel. We check panel availability first and tell you honestly whether the repair is worth it for that TV.",
        },
      },
      {
        q: { id: "Berapa lama perbaikan TV?", en: "How long does a TV repair take?" },
        a: {
          id: "Bergantung pada kerusakan dan ketersediaan suku cadang. Perkiraannya kami sampaikan setelah pemeriksaan.",
          en: "It depends on the fault and parts availability. We give you an estimate after the inspection.",
        },
      },
    ],
  },
  {
    slug: "rumah-tangga",
    intro: {
      id: "Peralatan elektronik rumah tangga seperti mesin cuci dan perangkat dapur listrik kami perbaiki saat mengalami gangguan. Kerusakan diperiksa dulu, estimasi biayanya dijelaskan, dan pengerjaan baru berjalan setelah Anda setuju. Hasil perbaikan diuji ulang dan bergaransi.",
      en: "We repair household electronics such as washing machines and electric kitchen appliances when they develop faults. The problem is diagnosed first, the estimated cost is explained, and work starts only once you approve. Every repair is re-tested and covered by a warranty.",
    },
    symptoms: [
      {
        key: "tidak-menyala",
        label: { id: "Tidak menyala", en: "Won't switch on" },
        advice: {
          id: "Cek stopkontak dengan alat lain dan pastikan MCB atau sekring rumah tidak turun. Jangan membongkar bagian kelistrikan sendiri.",
          en: "Test the socket with another appliance and make sure the home circuit breaker hasn't tripped. Don't take apart any electrical parts yourself.",
        },
        urgency: "medium",
      },
      {
        key: "mesin-cuci-tidak-berputar",
        label: { id: "Mesin cuci tidak berputar", en: "Washer drum won't spin" },
        advice: {
          id: "Pastikan cucian tidak terlalu penuh dan pintu atau tutup tertutup rapat. Kalau tetap diam, hentikan dan hubungi kami.",
          en: "Check the drum isn't overloaded and the door or lid is fully closed. If it still won't move, stop and contact us.",
        },
        urgency: "low",
      },
      {
        key: "bocor-air",
        label: { id: "Bocor air", en: "Leaking water" },
        advice: {
          id: "Putuskan listrik dulu (turunkan MCB bila stopkontak ikut basah) sebelum mengelap air yang menggenang, lalu tutup keran air. Jangan dipakai sampai diperiksa.",
          en: "Cut the power first (switch off at the breaker if the socket is wet too) before wiping up any pooled water, then turn off the water tap. Don't use it until it has been checked.",
        },
        urgency: "high",
      },
      {
        key: "bunyi-kasar",
        label: { id: "Bunyi keras atau bergetar", en: "Loud noise or shaking" },
        advice: {
          id: "Pastikan alat berdiri rata dan tidak ada benda yang terselip. Kalau bunyinya berlanjut, hentikan pemakaian.",
          en: "Make sure it stands level and nothing is caught inside. If the noise continues, stop using it.",
        },
        urgency: "medium",
      },
      {
        key: "bau-terbakar",
        label: { id: "Bau terbakar", en: "Burning smell" },
        advice: {
          id: "Matikan dan cabut kabel power segera, jauhkan dari benda mudah terbakar, lalu hubungi kami.",
          en: "Switch off and unplug it right away, keep it away from anything flammable, then contact us.",
        },
        urgency: "high",
      },
      {
        key: "tidak-panas-dingin",
        label: { id: "Tidak panas atau tidak dingin", en: "Not heating or cooling" },
        advice: {
          id: "Cek pengaturan suhu dan mode yang dipilih. Kalau pengaturan sudah benar tapi tetap tidak berfungsi, catat gejalanya untuk diagnosis.",
          en: "Check the temperature and mode settings. If they are correct and it still doesn't work, note the symptoms for diagnosis.",
        },
        urgency: "low",
      },
    ],
    checks: {
      id: [
        "Kabel power, saklar, dan jalur kelistrikan",
        "Modul kontrol atau panel elektronik",
        "Motor, pompa, dan komponen penggerak",
        "Sensor dan elemen pemanas",
        "Keamanan kelistrikan dan grounding",
      ],
      en: [
        "Power cable, switches and wiring",
        "Control module or electronic panel",
        "Motor, pump and drive components",
        "Sensors and heating elements",
        "Electrical safety and earthing",
      ],
    },
    tips: {
      id: [
        "Jangan isi mesin cuci melebihi kapasitas yang disarankan pabrik.",
        "Pastikan stopkontak dan kabel tidak terkena cipratan air.",
        "Bersihkan filter atau saluran pembuangan secara rutin sesuai buku panduan.",
      ],
      en: [
        "Don't load a washing machine beyond the manufacturer's recommended capacity.",
        "Keep sockets and cables away from splashing water.",
        "Clean filters and drain outlets regularly as the manual recommends.",
      ],
    },
    faq: [
      {
        q: { id: "Mencari jasa service kulkas murah, apa saja yang perlu ditanyakan?", en: "What should I ask about refrigerator repair costs?" },
        a: { id: "Jelaskan apakah seluruh kulkas tidak dingin atau hanya satu ruang. Jika memilih Home Service, tanyakan biaya pengecekan bila Anda membatalkan setelah teknisi memeriksa kulkas. Minta estimasi perbaikan secara terpisah.", en: "Explain which compartments are not cooling. For Home Service, ask about the inspection fee if you cancel after inspection, separately from the repair estimate." },
      },
      {
        q: { id: "Mesin cuci harus dibawa ke workshop?", en: "Do I need to bring my washing machine in?" },
        a: {
          id: "Anda bisa meminta kunjungan teknisi untuk area Depok. Sampaikan jenis perangkat dan keluhan melalui WhatsApp untuk mengatur jadwal.",
          en: "You can request a technician visit within Depok. Send the device type and symptoms via WhatsApp to arrange a visit.",
        },
      },
      {
        q: { id: "Alat apa saja yang termasuk rumah tangga?", en: "Which appliances count as household electronics?" },
        a: {
          id: "Misalnya mesin cuci, peralatan dapur listrik, dan perangkat audio rumah. Kalau alat Anda tidak disebut, tanyakan dulu lewat WhatsApp.",
          en: "For example washing machines, electric kitchen appliances and home audio. If yours isn't listed, just ask us on WhatsApp.",
        },
      },
      {
        q: { id: "Apakah ada perawatan rutin untuk mesin cuci?", en: "Do you offer routine servicing for washing machines?" },
        a: {
          id: "Untuk peralatan rumah tangga, kami fokus pada perbaikan saat ada kendala. Layanan berkala saat ini khusus untuk AC.",
          en: "For household appliances we focus on repairs when a problem occurs. Scheduled servicing is currently offered for air conditioners only.",
        },
      },
    ],
  },
  {
    slug: "ac",
    intro: {
      id: "Untuk AC, kami melayani cuci AC, servis berkala, pemeriksaan kondisi unit, dan perbaikan bila ditemukan kerusakan. Jadwal dan jumlah unit bisa disesuaikan dengan kebutuhan rumah maupun kantor. Setiap perbaikan dijelaskan estimasinya lebih dulu dan bergaransi.",
      en: "For air conditioners we offer cleaning, scheduled servicing, condition checks and repairs whenever a fault is found. Schedules and unit numbers can be arranged for homes and offices alike. Every repair comes with an estimate up front and a warranty.",
    },
    symptoms: [
      {
        key: "kurang-dingin",
        label: { id: "Kurang dingin", en: "Not cooling enough" },
        advice: {
          id: "Bersihkan filter udara di unit dalam sesuai buku panduan dan pastikan pintu serta jendela tertutup. Kalau tetap tidak dingin, jadwalkan pengecekan.",
          en: "Clean the indoor unit's air filter as the manual describes and keep doors and windows closed. If it still won't cool, book an inspection.",
        },
        urgency: "low",
      },
      {
        key: "air-menetes",
        label: { id: "Air menetes dari unit dalam", en: "Water dripping indoors" },
        advice: {
          id: "Matikan AC dan jauhkan barang elektronik di bawahnya. Biasanya ini tanda saluran pembuangan tersumbat dan AC perlu dicuci.",
          en: "Turn the AC off and move any electronics underneath it. It usually means a blocked drain line and the unit needs cleaning.",
        },
        urgency: "medium",
      },
      {
        key: "bau-tidak-sedap",
        label: { id: "Bau tidak sedap", en: "Unpleasant smell" },
        advice: {
          id: "Bau apek umumnya karena kotoran dan jamur di dalam unit. Jadwalkan cuci AC.",
          en: "A musty smell usually comes from dirt and mould inside the unit. Book an AC cleaning.",
        },
        urgency: "low",
      },
      {
        key: "bunyi-berisik",
        label: { id: "Bunyi berisik", en: "Noisy operation" },
        advice: {
          id: "Perhatikan apakah bunyinya dari unit dalam atau unit luar, lalu sampaikan saat menghubungi kami. Hentikan pemakaian kalau bunyinya makin keras.",
          en: "Note whether the noise comes from the indoor or outdoor unit and tell us when you get in touch. Stop using it if the noise gets louder.",
        },
        urgency: "medium",
      },
      {
        key: "tidak-menyala",
        label: { id: "Tidak menyala", en: "Won't turn on" },
        advice: {
          id: "Ganti baterai remote dan cek MCB atau sekring. Jangan membuka panel kelistrikan AC sendiri.",
          en: "Replace the remote batteries and check the circuit breaker. Don't open the AC's electrical panel yourself.",
        },
        urgency: "medium",
      },
      {
        key: "bau-terbakar",
        label: { id: "Bau terbakar atau MCB sering turun", en: "Burning smell or breaker tripping" },
        advice: {
          id: "Matikan AC dari MCB dan jangan dinyalakan lagi sampai diperiksa teknisi.",
          en: "Switch the AC off at the breaker and don't turn it back on until a technician has checked it.",
        },
        urgency: "high",
      },
    ],
    checks: {
      id: [
        "Filter, evaporator, dan kebersihan unit dalam",
        "Saluran pembuangan air",
        "Kinerja kompresor dan unit luar",
        "Kelistrikan, kabel, dan modul kontrol",
        "Suhu udara keluar dan tekanan kerja",
      ],
      en: [
        "Filter, evaporator and indoor unit cleanliness",
        "Condensate drain line",
        "Compressor and outdoor unit performance",
        "Wiring, electrical connections and control module",
        "Outlet air temperature and operating pressure",
      ],
    },
    tips: {
      id: [
        "Bersihkan filter udara secara rutin sesuai buku panduan unit.",
        "Pastikan unit luar tidak tertutup barang dan sirkulasi udaranya lancar.",
        "Jadwalkan cuci AC secara berkala, terutama untuk unit yang menyala hampir setiap hari.",
      ],
      en: [
        "Clean the air filter regularly as the unit's manual recommends.",
        "Keep the outdoor unit clear of clutter so air can flow freely.",
        "Schedule regular cleaning, especially for units running almost every day.",
      ],
    },
    faq: [
      {
        q: { id: "Apakah harga jasa service AC murah sudah termasuk cuci AC?", en: "Does an AC service quote include cleaning?" },
        a: { id: "Cek dulu cakupan penawarannya. Tanyakan apakah harga berlaku per unit, bagian mana yang dibersihkan, dan berapa biaya tambahan jika teknisi menemukan komponen yang perlu diperbaiki.", en: "Ask whether the price is per unit, which parts will be cleaned and whether additional repairs are quoted separately." },
      },
      {
        q: { id: "Seberapa sering AC perlu dicuci?", en: "How often should an AC be cleaned?" },
        a: {
          id: "Bergantung pada pemakaian dan kondisi ruangan. AC yang menyala setiap hari atau berada di ruangan berdebu perlu dicuci lebih sering. Kami bisa bantu menentukan jadwalnya.",
          en: "It depends on usage and the room. Units that run daily or sit in dusty rooms need cleaning more often, and we can help you set a schedule.",
        },
      },
      {
        q: { id: "Bisa servis AC untuk banyak unit di kantor?", en: "Can you service multiple office AC units?" },
        a: {
          id: "Bisa didiskusikan. Sampaikan jumlah unit dan lokasinya, lalu kami atur jadwal dan penawarannya.",
          en: "Yes, let's discuss it. Tell us the number of units and the location, and we'll arrange a schedule and quotation.",
        },
      },
      {
        q: { id: "AC kurang dingin pasti perlu isi freon?", en: "Does a weak AC always need a refrigerant top-up?" },
        a: {
          id: "Belum tentu. Penyebabnya bisa filter kotor, unit luar tersumbat, atau masalah lain. Kami periksa dulu sebelum menyarankan tindakan.",
          en: "Not necessarily. It could be a dirty filter, a blocked outdoor unit or something else. We inspect first before recommending anything.",
        },
      },
    ],
  },
  {
    slug: "perangkat-kantor",
    intro: {
      id: "Kami memperbaiki perangkat elektronik operasional kantor dan institusi, seperti komputer kantor, perangkat presentasi, dan elektronik pendukung lain. Setiap unit didiagnosis lebih dulu, lalu kami siapkan estimasi atau penawaran tertulis sebelum dikerjakan. Hasil perbaikan diuji dan bergaransi.",
      en: "We repair operational electronics for offices and institutions, such as office computers, presentation equipment and other supporting devices. Each unit is diagnosed first, and we prepare an estimate or written quotation before work begins. Repairs are tested and carry a warranty.",
    },
    symptoms: [
      {
        key: "komputer-tidak-menyala",
        label: { id: "Komputer kantor tidak menyala", en: "Office PC won't start" },
        advice: {
          id: "Cek kabel power, UPS, dan stopkontak. Catat apakah ada bunyi beep atau lampu indikator yang menyala.",
          en: "Check the power cable, UPS and socket. Note any beeps or indicator lights.",
        },
        urgency: "medium",
      },
      {
        key: "proyektor-redup",
        label: { id: "Proyektor redup atau mati", en: "Projector dim or dead" },
        advice: {
          id: "Biarkan proyektor dingin sebelum dinyalakan ulang dan pastikan lubang udaranya tidak tertutup.",
          en: "Let the projector cool down before restarting it and make sure its vents aren't blocked.",
        },
        urgency: "low",
      },
      {
        key: "monitor-bermasalah",
        label: { id: "Monitor tidak tampil", en: "Monitor shows nothing" },
        advice: {
          id: "Coba kabel video dan port lain, atau sambungkan ke komputer lain untuk memastikan sumber masalahnya.",
          en: "Try another video cable and port, or connect it to a different computer to pin down the cause.",
        },
        urgency: "low",
      },
      {
        key: "sering-restart",
        label: { id: "Sering restart atau hang", en: "Frequent restarts or freezes" },
        advice: {
          id: "Simpan pekerjaan dan backup data penting secepatnya. Catat kapan masalah biasanya muncul.",
          en: "Save your work and back up important data as soon as possible. Note when the problem tends to happen.",
        },
        urgency: "medium",
      },
      {
        key: "bau-terbakar",
        label: { id: "Bau terbakar dari perangkat", en: "Burning smell from a device" },
        advice: {
          id: "Matikan dan cabut perangkat dari listrik segera, lalu jangan dipakai sampai diperiksa.",
          en: "Switch the device off and unplug it immediately, and keep it out of use until it has been checked.",
        },
        urgency: "high",
      },
      {
        key: "banyak-unit",
        label: { id: "Beberapa unit bermasalah", en: "Several units faulty" },
        advice: {
          id: "Buat daftar sederhana berisi jenis perangkat, jumlah, dan keluhannya, lalu kirim ke kami supaya pengecekan bisa diatur.",
          en: "Make a simple list of device types, quantities and issues, then send it to us so we can plan the inspection.",
        },
        urgency: "low",
      },
    ],
    checks: {
      id: [
        "Catu daya dan perangkat pendukung seperti UPS",
        "Mainboard dan komponen utama",
        "Port, kabel, dan konektivitas",
        "Suhu kerja dan sistem pendingin",
        "Kelayakan perbaikan dibanding penggantian",
      ],
      en: [
        "Power supply and supporting equipment such as UPS",
        "Mainboard and core components",
        "Ports, cables and connectivity",
        "Operating temperature and cooling",
        "Whether repair or replacement makes more sense",
      ],
    },
    tips: {
      id: [
        "Pakai UPS atau stabilizer untuk perangkat penting di kantor.",
        "Catat riwayat kerusakan tiap perangkat agar pola masalah mudah dikenali.",
        "Simpan data kerja di server atau cloud, bukan hanya di satu komputer.",
      ],
      en: [
        "Use a UPS or stabiliser for business-critical equipment.",
        "Keep a fault log for each device so recurring problems are easier to spot.",
        "Store work files on a server or in the cloud, not just on one computer.",
      ],
    },
    faq: [
      {
        q: { id: "Bagaimana meminta estimasi saat mencari jasa service printer murah?", en: "Can I request a printer repair estimate?" },
        a: { id: "Kirim merek, model printer, dan keterangan seperti kertas macet atau hasil cetak bergaris melalui WhatsApp. Konfirmasikan dahulu apakah tim Mars menangani model tersebut sebelum membawa printer ke workshop.", en: "Send the printer brand, model and symptoms via WhatsApp. Confirm that the team handles your model before bringing it to the workshop." },
      },
      {
        q: { id: "Bisa minta surat penawaran resmi?", en: "Can you provide a formal quotation?" },
        a: {
          id: "Bisa. Penawaran tertulis disusun atas nama CV Mars Electronics berdasarkan hasil diagnosis.",
          en: "Yes. Written quotations are issued by CV Mars Electronics based on the diagnosis.",
        },
      },
      {
        q: { id: "Apakah perangkat kantor bisa diperiksa di lokasi saya?", en: "Can a technician inspect office equipment on site?" },
        a: {
          id: "Anda bisa meminta kunjungan teknisi untuk area Depok. Sampaikan jenis perangkat dan keluhan melalui WhatsApp untuk mengatur jadwal.",
          en: "You can request a technician visit within Depok. Send the device type and symptoms via WhatsApp to arrange a visit.",
        },
      },
      {
        q: { id: "Bisa menangani banyak perangkat sekaligus?", en: "Can you handle many devices at once?" },
        a: {
          id: "Penanganan dalam jumlah banyak masih kami kembangkan. Mari diskusikan jumlah dan jadwalnya dulu supaya hasilnya terjaga.",
          en: "Handling larger volumes is still something we are developing. Let's agree on quantities and timing first so quality stays consistent.",
        },
      },
    ],
  },
  {
    slug: "lainnya",
    intro: {
      id: "Tidak semua perangkat masuk ke daftar layanan kami, tapi bukan berarti tidak bisa ditangani. Ceritakan perangkat dan kendalanya lewat WhatsApp atau formulir, kami cek apakah bisa dikerjakan. Kalau bisa, prosesnya sama: diagnosis dulu, estimasi disetujui, lalu diperbaiki dan bergaransi.",
      en: "Not every device appears in our service list, but that doesn't mean we can't help. Tell us about the device and the problem on WhatsApp or via the form, and we'll check whether we can take it on. If so, the process is the same: diagnosis first, an approved estimate, then repair with a warranty.",
    },
    symptoms: [
      {
        key: "tidak-menyala",
        label: { id: "Tidak menyala", en: "Won't power on" },
        advice: {
          id: "Cek stopkontak, adaptor, atau baterainya lebih dulu. Kalau tetap mati, kirim foto perangkat beserta mereknya lewat WhatsApp.",
          en: "Check the socket, adapter or batteries first. If it's still dead, send us a photo of the device and its make on WhatsApp.",
        },
        urgency: "medium",
      },
      {
        key: "fungsi-tidak-normal",
        label: { id: "Fungsi tidak normal", en: "Not working properly" },
        advice: {
          id: "Catat gejala yang muncul dan sejak kapan. Informasi ini membantu kami menilai apakah perangkat bisa ditangani.",
          en: "Note the symptoms and when they started. It helps us judge whether we can handle the device.",
        },
        urgency: "low",
      },
      {
        key: "terkena-cairan",
        label: { id: "Terkena cairan", en: "Liquid exposure" },
        advice: {
          id: "Matikan dan cabut dari listrik, lalu jangan dinyalakan lagi sampai diperiksa.",
          en: "Switch it off and unplug it, and don't turn it on again until it has been checked.",
        },
        urgency: "high",
      },
      {
        key: "bau-terbakar",
        label: { id: "Bau terbakar atau percikan", en: "Burning smell or sparks" },
        advice: {
          id: "Hentikan pemakaian dan cabut dari listrik segera, jauhkan dari benda mudah terbakar.",
          en: "Stop using it and unplug it straight away, keeping it clear of anything flammable.",
        },
        urgency: "high",
      },
    ],
    checks: {
      id: [
        "Identifikasi jenis dan model perangkat",
        "Jalur daya dan kelistrikan",
        "Komponen utama yang berkaitan dengan keluhan",
        "Ketersediaan suku cadang",
        "Kelayakan perbaikan",
      ],
      en: [
        "Identifying the device type and model",
        "Power and electrical path",
        "Main components related to the fault",
        "Parts availability",
        "Whether the repair is worthwhile",
      ],
    },
    tips: {
      id: [
        "Simpan buku panduan dan nota pembelian perangkat elektronik Anda.",
        "Gunakan adaptor yang sesuai spesifikasi perangkat.",
        "Hentikan pemakaian begitu muncul gejala aneh seperti bau terbakar atau panas berlebih.",
      ],
      en: [
        "Keep the manuals and receipts for your electronics.",
        "Use an adapter that matches the device's specifications.",
        "Stop using a device as soon as it shows odd signs like a burning smell or excessive heat.",
      ],
    },
    faq: [
      {
        q: { id: "Bagaimana tahu perangkat saya bisa ditangani?", en: "How do I know if you can handle my device?" },
        a: {
          id: "Kirim foto, merek, tipe, dan keluhannya lewat WhatsApp. Kami beri jawaban apakah bisa dikerjakan atau perlu dibawa untuk dicek langsung.",
          en: "Send a photo, the make, model and the problem on WhatsApp. We'll tell you whether we can take it on or need to see it in person.",
        },
      },
      {
        q: { id: "Kalau ternyata tidak bisa diperbaiki?", en: "What if it can't be repaired?" },
        a: {
          id: "Kami sampaikan apa adanya, termasuk alasannya, supaya Anda bisa memutuskan langkah berikutnya.",
          en: "We'll tell you honestly and explain why, so you can decide what to do next.",
        },
      },
      {
        q: { id: "Apakah tetap bergaransi?", en: "Is the repair still under warranty?" },
        a: {
          id: "Ya. Setiap perbaikan yang kami kerjakan bergaransi untuk keluhan yang sama, sesuai ketentuan garansi.",
          en: "Yes. Every repair we carry out has a warranty for the same issue, subject to our warranty terms.",
        },
      },
    ],
  },
];
