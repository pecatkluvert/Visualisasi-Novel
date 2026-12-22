window.NOVEL_DATA = {
  meta: {
    title: "Kairos",
    author: "Jenny Erpenbeck",
    year: "2021",
    subtitle: "Visualisasi relasi {count} tokoh & keruntuhan GDR",
    timelineIntro:
      "Kisah cinta rahasia yang kian retak antara Katharina dan Hans di Berlin Timur (1986–1990), berjalan seiring runtuhnya Tembok Berlin dan reunifikasi Jerman. Klik salah satu peristiwa untuk menyorot tokoh-tokoh yang terlibat di peta jaringan.",
    defaultNodeId: "katharina",
    coreFactionId: "inti-hubungan",
    accentColor: "#e11d48"
  },
  factions: [
    { id: "inti-hubungan", label: "Inti Hubungan & Konflik", color: "#e11d48" },
    { id: "keluarga-hans", label: "Keluarga Hans", color: "#f59e0b" },
    { id: "keluarga-katharina", label: "Keluarga & Akar Katharina", color: "#38bdf8" },
    { id: "lingkar-seni", label: "Lingkar Seni & Teater", color: "#a78bfa" },
    { id: "arsip-negara", label: "Memori, Negara & Arsip", color: "#34d399" }
  ],
  nodes: [
    {
      id: "katharina",
      name: "Katharina",
      faction: "inti-hubungan",
      importance: 24,
      role: "Mahasiswi desain teater & protagonis",
      status: "Menghadapi arsip masa lalu setelah kematian Hans",
      summary: "Perempuan muda di Berlin Timur yang bertemu Hans di bus pada Juli 1986 dan terseret ke dalam relasi asimetris yang penuh gairah sekaligus kontrol.",
      arc: "Dari kekaguman awal dan magang di Frankfurt hingga terjebak dalam hukuman emosional serta rekaman suara Hans; setelah reunifikasi dan wafatnya Hans, ia menelaah dua kotak arsip dan berkas kolaborator."
    },
    {
      id: "hans",
      name: "Hans",
      faction: "inti-hubungan",
      importance: 24,
      role: "Penulis paruh baya, beristri & mantan kolaborator",
      status: "Wafat sebelum prolog/bingkai masa kini",
      summary: "Penulis berusia lima puluhan yang menikah dengan Ingrid dan memiliki rekam jejak masa lalu yang kompleks, termasuk keterlibatan dengan Stasi.",
      arc: "Memulai perselingkuhan dengan Katharina, lalu merespons perselingkuhan singkat Katharina dengan kecemburuan, kekuasaan, dan rekaman tuduhan yang mengikis batas diri keduanya."
    },
    {
      id: "ingrid",
      name: "Ingrid",
      faction: "keluarga-hans",
      importance: 18,
      role: "Istri Hans",
      status: "Menjaga batas rumah tangga setelah mengetahui perselingkuhan",
      summary: "Pasangan Hans yang menopang stabilitas domestik sehari-hari dan akhirnya mengusir Hans setelah perselingkuhannya terungkap.",
      arc: "Menjadi poros ketegangan rumah tangga yang membatasi rencana perceraian Hans dan menuntut konsekuensi nyata."
    },
    {
      id: "ludwig",
      name: "Ludwig",
      faction: "keluarga-hans",
      importance: 13,
      role: "Putra remaja Hans dan Ingrid",
      status: "Tumbuh di tengah keretakan keluarga",
      summary: "Anak laki-laki Hans dan Ingrid yang kerap jengah terhadap ceramah sejarah-politik ayahnya dan berada di generasi yang jauh lebih dekat dengan usia Katharina.",
      arc: "Menjadi saksi bisu ketimpangan usia dan kepura-puraan di lingkar domestik Hans."
    },
    {
      id: "erika",
      name: "Erika",
      faction: "keluarga-katharina",
      importance: 15,
      role: "Ibu Katharina",
      status: "Tinggal di Berlin Timur bersama suami keduanya",
      summary: "Ibu Katharina yang berbagi apartemen di Berlin Timur bersama Ralph dan sejak awal mengingatkan risiko menjalin hubungan dengan pria beristri.",
      arc: "Menjadi jangkar keluarga yang mengkhawatirkan pilihan hidup Katharina di tengah gejolak sosial."
    },
    {
      id: "ralph",
      name: "Ralph",
      faction: "keluarga-katharina",
      importance: 11,
      role: "Suami kedua Erika & ayah tiri Katharina",
      status: "Bagian dari ruang domestik keluarga di Berlin Timur",
      summary: "Pasangan Erika yang hidup bersama keluarga di apartemen Berlin Timur.",
      arc: "Melengkapi lanskap rumah tangga yang ikut mengiringi masa muda Katharina."
    },
    {
      id: "ayah-katharina",
      name: "Ayah Kandung Katharina",
      faction: "keluarga-katharina",
      importance: 12,
      role: "Pria berpandangan materialis di Leipzig",
      status: "Terpisah dari Erika namun tetap terhubung dengan Katharina",
      summary: "Mantan suami Erika yang tinggal di Leipzig dan memandang seni serta sejarah lewat kacamata materialis yang kaku.",
      arc: "Sesekali mengunjungi Katharina dan mendiskusikan pameran, menawarkan perspektif berbeda dari romantisme Hans."
    },
    {
      id: "emmi",
      name: "Emmi",
      faction: "keluarga-katharina",
      importance: 12,
      role: "Nenek Katharina",
      status: "Pindah ke apartemen bawah tanah di Köln",
      summary: "Ibu Annie yang menata hunian Baratnya agar menyerupai apartemen lamanya di Berlin Timur dan berbicara blak-blakan soal pernikahan masa lalu.",
      arc: "Mewakili nostalgia ruang yang terbelah dan kejujuran pahit lintas generasi."
    },
    {
      id: "annie",
      name: "Annie",
      faction: "keluarga-katharina",
      importance: 12,
      role: "Bibi Katharina di Jerman Barat",
      status: "Terpisah secara permanen sejak pembangunan Tembok (1961)",
      summary: "Putri Emmi yang terputus dari keluarga Berlin Timur saat Tembok Berlin dibangun dan menetap di Jerman Barat.",
      arc: "Menjadi cerminan sejarah perpecahan Jerman yang mendahului kisah cinta Katharina."
    },
    {
      id: "rosa",
      name: "Rosa",
      faction: "lingkar-seni",
      importance: 16,
      role: "Mahasiswi seni & sahabat dekat Katharina",
      status: "Teman dialog yang kritis terhadap relasi posesif",
      summary: "Sahabat peka yang memperhatikan gejolak emosi Katharina dan menilai kesetaraan lebih penting daripada kepemilikan total.",
      arc: "Mendorong Katharina mempertanyakan dinamika kuasa dalam hubungannya dengan Hans."
    },
    {
      id: "vadim",
      name: "Vadim",
      faction: "lingkar-seni",
      importance: 16,
      role: "Asisten perancang panggung di Frankfurt",
      status: "Titik balik retaknya hubungan Katharina & Hans",
      summary: "Rekan muda yang ditemui Katharina saat magang teater di Frankfurt; malam bersamanya memicu krisis besar dengan Hans.",
      arc: "Mewakili versi diri Katharina yang lebih bebas di luar bayang-bayang Berlin Timur."
    },
    {
      id: "robert",
      name: "Robert",
      faction: "lingkar-seni",
      importance: 12,
      role: "Pematung muda & kolega generasi GDR",
      status: "Bagian dari jejaring seniman di masa transisi",
      summary: "Pematung generasi muda yang ikut merasakan pergeseran sikap terhadap negara di akhir era GDR.",
      arc: "Menjadi penopang sosial bagi Katharina dan Rosa di tengah ketidakpastian politik."
    },
    {
      id: "galileo",
      name: "Galileo (Berkas Kolaborator)",
      faction: "arsip-negara",
      importance: 15,
      role: "Nama samaran / jejak arsip kolaborasi informal",
      status: "Ditelaah Katharina di akhir novel",
      summary: "Simbol lapisan tersembunyi dalam sejarah pribadi dan negara yang muncul ketika arsip dibuka setelah reunifikasi.",
      arc: "Memaksa Katharina meninjau ulang dualitas manusia dan ilusi kedekatan mutlak."
    },
    {
      id: "kotak-arsip",
      name: "Dua Kotak Dokumen Hans",
      faction: "arsip-negara",
      importance: 14,
      role: "Warisan surat, catatan & memori pasca-wafat",
      status: "Tiba di rumah Katharina setelah kematian Hans",
      summary: "Kumpulan kertas dan benda kenangan yang mengonfrontasi Katharina dengan masa lalu privat maupun politiknya.",
      arc: "Menjadi jembatan antara bingkai masa kini dan narasi retrospektif novel."
    }
  ],
  links: [
    { source: "katharina", target: "hans", type: "Relasi Asimetris", detail: "Pertemuan di bus pada 1986 memicu romansa rahasia yang berubah menjadi kontrol, rekaman tuduhan, dan perpisahan." },
    { source: "hans", target: "ingrid", type: "Pernikahan", detail: "Ingrid adalah istri sah Hans yang akhirnya mengusirnya setelah perselingkuhan terbongkar." },
    { source: "hans", target: "ludwig", type: "Ayah & Anak", detail: "Ludwig tumbuh di bayang-bayang keluarga yang retak dan kerap menolak ceramah Hans." },
    { source: "ingrid", target: "ludwig", type: "Ibu & Anak", detail: "Ingrid menopang keseharian rumah tangga bersama Ludwig." },
    { source: "katharina", target: "ingrid", type: "Konflik Domestik", detail: "Hubungan rahasia Katharina dengan Hans mengguncang batas rumah tangga Ingrid." },
    { source: "katharina", target: "erika", type: "Ibu & Anak", detail: "Erika berulang kali memperingatkan Katharina mengenai bahaya berelasi dengan pria beristri." },
    { source: "erika", target: "ralph", type: "Pernikahan Kedua", detail: "Erika dan Ralph tinggal bersama di apartemen Berlin Timur." },
    { source: "katharina", target: "ayah-katharina", type: "Ayah & Anak", detail: "Meski terpisah dari Erika, ayahnya di Leipzig tetap berdiskusi soal seni dan sejarah." },
    { source: "erika", target: "emmi", type: "Ibu & Anak", detail: "Emmi memindahkan memori ruang Berlin Timur ke apartemennya di Köln." },
    { source: "emmi", target: "annie", type: "Ibu & Anak", detail: "Pembangunan Tembok Berlin pada 1961 memisahkan Annie dari keluarga di Timur." },
    { source: "katharina", target: "rosa", type: "Sahabat", detail: "Rosa membantu Katharina melihat sisi posesif dan tidak sehat dalam relasinya." },
    { source: "katharina", target: "vadim", type: "Persinggahan & Krisis", detail: "Kedekatan di Frankfurt menjadi retakan yang tidak pernah dimaafkan Hans." },
    { source: "rosa", target: "robert", type: "Lingkar Kolega", detail: "Keduanya berada dalam lingkaran seniman muda yang menavigasi perubahan GDR." },
    { source: "katharina", target: "robert", type: "Teman Sezaman", detail: "Robert menjadi bagian dari ruang sosial Katharina saat situasi politik memanas." },
    { source: "hans", target: "galileo", type: "Jejak Arsip", detail: "Nama samaran/berkas kolaborasi yang memicu refleksi ulang atas kejujuran Hans." },
    { source: "katharina", target: "kotak-arsip", type: "Konfrontasi Memori", detail: "Dokumen peninggalan Hans memaksa Katharina membaca ulang masa lalu mereka." },
    { source: "kotak-arsip", target: "galileo", type: "Pembongkaran Fakta", detail: "Penelusuran arsip menyingkap lapisan ganda sejarah personal dan negara." }
  ],
  timeline: [
    {
      id: "tl-1",
      part: "Latar Sejarah",
      period: "1961",
      title: "Terbelahnya Keluarga oleh Tembok Berlin",
      desc: "Pembangunan Tembok Berlin memisahkan Annie secara permanen dari keluarga di Berlin Timur, menandai pola perpecahan ruang yang kelak menggemakan kisah Katharina.",
      characters: ["annie", "emmi", "erika"]
    },
    {
      id: "tl-2",
      part: "Awal Kisah",
      period: "11 Juli 1986",
      title: "Pertemuan di Bus & Awal Perselingkuhan",
      desc: "Katharina dan Hans bertemu secara kebetulan di bus di Berlin Timur. Ketertarikan pada seni dan musik cepat berubah menjadi hubungan rahasia yang intens.",
      characters: ["katharina", "hans", "ingrid", "ludwig"]
    },
    {
      id: "tl-3",
      part: "Eskalasi",
      period: "Akhir 1980-an",
      title: "Magang di Frankfurt & Malam Bersama Vadim",
      desc: "Saat menjalani magang teater di Frankfurt, Katharina mengalami sisi lain dirinya bersama Vadim. Ketahuan Hans, peristiwa ini memicu retakan permanen.",
      characters: ["katharina", "hans", "vadim", "rosa"]
    },
    {
      id: "tl-4",
      part: "Keretakan",
      period: "Menjelang 1989",
      title: "Hukuman Emosional & Terbongkarnya Rahasia",
      desc: "Hans menekan Katharina lewat kontrol dan rekaman tuduhan, sementara Ingrid akhirnya mengetahui perselingkuhan tersebut dan mengusir Hans.",
      characters: ["katharina", "hans", "ingrid", "erika"]
    },
    {
      id: "tl-5",
      part: "Transisi Negara",
      period: "1989–1990",
      title: "Runtuhnya Tembok Berlin & Reunifikasi",
      desc: "Negara yang menjadi latar identitas Katharina runtuh dan menyatu kembali. Hilangnya kepastian lama ikut mengguncang pijakan emosionalnya.",
      characters: ["katharina", "hans", "rosa", "robert", "ayah-katharina"]
    },
    {
      id: "tl-6",
      part: "Epilog / Bingkai",
      period: "Masa Kini",
      title: "Kematian Hans, Dua Kotak Arsip & Berkas Galileo",
      desc: "Setelah menerima kabar wafatnya Hans, Katharina membuka dua kotak dokumen dan menelaah jejak kolaborasi Galileo sambil berdamai dengan ambiguitas masa lalu.",
      characters: ["katharina", "hans", "kotak-arsip", "galileo"]
    }
  ]
};
