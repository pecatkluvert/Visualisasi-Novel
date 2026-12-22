window.NOVEL_DATA = {
  meta: {
    title: "Moby-Dick; or, The Whale",
    author: "Herman Melville",
    year: "1851",
    subtitle: "Visualisasi relasi {count} tokoh & pelayaran kapal Pequod",
    timelineIntro:
      "Urutan peristiwa utama dalam pelayaran kapal Pequod dan pengejaran Moby Dick. Klik salah satu peristiwa untuk menyorot tokoh-tokoh yang terlibat di peta jaringan.",
    defaultNodeId: "ahab",
    coreFactionId: "pequod-perwira",
    accentColor: "#38bdf8"
  },
  factions: [
    { id: "pequod-perwira", label: "Perwira Pequod", color: "#e07a5f" },
    { id: "pequod-penombak", label: "Penombak (Harpooneers)", color: "#81b29a" },
    { id: "pequod-kru", label: "Awak & Narator", color: "#60a5fa" },
    { id: "darat-nantucket", label: "New Bedford & Nantucket", color: "#f2cc8f" },
    { id: "kapal-lain", label: "Kapal Lain (Gams)", color: "#c084fc" },
    { id: "entitas-laut", label: "Laut & Moby Dick", color: "#38bdf8" }
  ],
  nodes: [
    {
      id: "ahab",
      name: "Kapten Ahab",
      faction: "pequod-perwira",
      importance: 24,
      role: "Kapten kapal pemburu paus Pequod",
      status: "Tewas terseret ke dasar laut",
      summary: "Kapten berkaki gading yang terobsesi membalas dendam pada paus sperma putih, Moby Dick.",
      arc: "Awalnya bersembunyi di kabin, lalu memaku koin emas (doubloon) di tiang kapal untuk memikat awak. Obsesinya mengabaikan akal sehat, keselamatan kru, dan badai hingga akhirnya ia terjerat tali tombaknya sendiri saat menyerang Moby Dick."
    },
    {
      id: "starbuck",
      name: "Starbuck",
      faction: "pequod-perwira",
      importance: 19,
      role: "Mualim Satu (First Mate) Pequod",
      status: "Tewas saat Pequod tenggelam",
      summary: "Perwira rasional, berhati-hati, dan religius yang memandang perburuan paus murni sebagai pekerjaan.",
      arc: "Satu-satunya perwira yang berani menentang kegilaan Ahab. Ia sempat tergoda menembak Ahab yang tidur demi menyelamatkan awak, tetapi akhirnya gagal menghentikan pelayaran menuju kehancuran."
    },
    {
      id: "stubb",
      name: "Stubb",
      faction: "pequod-perwira",
      importance: 16,
      role: "Mualim Dua (Second Mate) Pequod",
      status: "Tewas saat Pequod tenggelam",
      summary: "Pelaut santai, jenaka, dan fatalistik yang selalu mengisap pipa di tengah bahaya.",
      arc: "Menutupi ketakutan terhadap samudra dengan humor gelap dan lelucon, serta kerap mengejek Fleece dan kru lain untuk meredakan ketegangan."
    },
    {
      id: "flask",
      name: "Flask",
      faction: "pequod-perwira",
      importance: 15,
      role: "Mualim Tiga (Third Mate) Pequod",
      status: "Tewas saat Pequod tenggelam",
      summary: "Perwira bertubuh pendek yang agresif dan memandang paus semata-mata sebagai hewan untuk ditaklukkan.",
      arc: "Berperan sebagai kontras terhadap sifat filosofis Starbuck dan humor Stubb; ia tetap patuh dan bersemangat mengikuti perburuan hingga akhir."
    },
    {
      id: "fedallah",
      name: "Fedallah",
      faction: "pequod-perwira",
      importance: 17,
      role: "Pemimpin kelompok penyelundup Parsee",
      status: "Tewas terikat pada tubuh Moby Dick",
      summary: "Sosok misterius yang secara rahasia dibawa Ahab untuk mengawaki perahu pribadinya.",
      arc: "Menyampaikan ramalan samar tentang kematian Ahab (termasuk peti mati dan tali rami). Ia sendiri tewas lebih dulu dan tubuhnya muncul terikat tali tombak di punggung Moby Dick."
    },
    {
      id: "queequeg",
      name: "Queequeg",
      faction: "pequod-penombak",
      importance: 20,
      role: "Penombak ulung & pangeran dari pulau fiktif Kokovoko",
      status: "Tewas saat Pequod tenggelam",
      summary: "Pria bertato dari Laut Selatan yang menjadi sahabat terdekat Ishmael sekaligus penombak Starbuck.",
      arc: "Mematahkan prasangka Ishmael tentang orang asing. Saat jatuh sakit ia memesan peti mati kayu yang diukir penuh tato—peti itulah yang kelak menyelamatkan nyawa Ishmael."
    },
    {
      id: "tashtego",
      name: "Tashtego",
      faction: "pequod-penombak",
      importance: 15,
      role: "Penombak asal Gay Head (Wampanoag)",
      status: "Tewas saat Pequod tenggelam",
      summary: "Pemburu paus tangguh yang menjadi penombak di perahu Stubb.",
      arc: "Dikenal karena keberaniannya dan adegan hampir tenggelam di dalam kepala paus sperma. Pada detik terakhir kapal tenggelam, ia memaku bendera Pequod dan seekor elang laut ke tiang utama."
    },
    {
      id: "daggoo",
      name: "Daggoo",
      faction: "pequod-penombak",
      importance: 15,
      role: "Penombak bertubuh besar asal Afrika",
      status: "Tewas saat Pequod tenggelam",
      summary: "Penombak perkasa di perahu Flask yang memiliki kehadiran fisik paling mencolok di dek.",
      arc: "Menjadi simbol ketangguhan dan kerap menunjukkan martabat tenang saat menghadapi ketegangan rasial maupun bahaya di laut."
    },
    {
      id: "ishmael",
      name: "Ishmael",
      faction: "pequod-kru",
      importance: 22,
      role: "Narator & kelasi Pequod",
      status: "Satu-satunya penyintas Pequod",
      summary: "Pemuda pencari makna yang berlayar untuk mengusir kejenuhan di darat dan menjadi saksi mata tragedi.",
      arc: "Berawal sebagai pengamat yang naif, ia membangun persahabatan erat dengan Queequeg dan menyelami sejarah serta filosofi paus. Ia selamat dengan berpegangan pada peti mati Queequeg sebelum diselamatkan kapal Rachel."
    },
    {
      id: "pip",
      name: "Pip",
      faction: "pequod-kru",
      importance: 16,
      role: "Pemain tamborin muda Pequod",
      status: "Tewas saat Pequod tenggelam",
      summary: "Anak kapal yang ceria hingga sebuah kecelakaan laut mengubah kondisi mentalnya secara drastis.",
      arc: "Setelah melompat dari perahu pemburu dan ditinggalkan berjam-jam sendirian di tengah samudra, ia kehilangan kewarasannya tetapi melontarkan kalimat-kalimat filosofis yang menyentuh hati Ahab."
    },
    {
      id: "fleece",
      name: "Fleece",
      faction: "pequod-kru",
      importance: 11,
      role: "Koki kapal Pequod",
      status: "Tewas saat Pequod tenggelam",
      summary: "Koki lanjut usia yang memasak untuk seluruh kru dan pernah diminta Stubb berkhotbah kepada hiu.",
      arc: "Menghadirkan adegan satir religius ketika ia menasihati hiu-hiu yang kelaparan untuk mengendalikan nafsu makan mereka."
    },
    {
      id: "dough-boy",
      name: "Dough-Boy",
      faction: "pequod-kru",
      importance: 11,
      role: "Pelayan dapur (steward) Pequod",
      status: "Tewas saat Pequod tenggelam",
      summary: "Pemuda pucat yang penakut dan kerap terintimidasi oleh kehadiran para penombak.",
      arc: "Menjadi sasaran lelucon para perwira dan kru sambil menjalankan tugas domestik di atas kapal yang kian tegang."
    },
    {
      id: "perth",
      name: "Perth",
      faction: "pequod-kru",
      importance: 12,
      role: "Pandai besi kapal Pequod",
      status: "Tewas saat Pequod tenggelam",
      summary: "Pandai besi tua yang melarikan diri ke laut setelah kehilangan keluarga dan hartanya karena alkohol.",
      arc: "Menempa tombak khusus untuk Ahab yang konon disepuh dengan darah para penombak sebagai simbol sumpah balas dendam."
    },
    {
      id: "mapple",
      name: "Pastor Mapple",
      faction: "darat-nantucket",
      importance: 13,
      role: "Pendeta di Whaleman's Chapel, New Bedford",
      status: "Tetap di darat",
      summary: "Mantan pemburu paus yang berkhotbah dari mimbar berbentuk haluan kapal.",
      arc: "Khotbahnya tentang kisah Nabi Yunus dan ikan paus menjadi pembuka tematik novel mengenai kepatuhan, pemberontakan, dan takdir manusia."
    },
    {
      id: "coffin",
      name: "Peter Coffin",
      faction: "darat-nantucket",
      importance: 11,
      role: "Pemilik penginapan Spouter-Inn",
      status: "Tetap di darat",
      summary: "Tuan rumah penginapan di New Bedford yang memaksa Ishmael berbagi ranjang dengan Queequeg.",
      arc: "Tanpa sengaja mempertemukan Ishmael dan Queequeg yang kelak menjadi poros emosional cerita."
    },
    {
      id: "bildad",
      name: "Kapten Bildad",
      faction: "darat-nantucket",
      importance: 13,
      role: "Salah satu pemilik utama Pequod",
      status: "Tetap di darat",
      summary: "Pensiunan kapten Quaker yang taat beribadah namun sangat pelit saat menentukan bagian upah (lay) awak.",
      arc: "Bersama Peleg merekrut Ishmael dan memastikan Pequod berlayar meski mengetahui reputasi kelam Ahab."
    },
    {
      id: "peleg",
      name: "Kapten Peleg",
      faction: "darat-nantucket",
      importance: 13,
      role: "Salah satu pemilik utama Pequod",
      status: "Tetap di darat",
      summary: "Mantan kapten yang keras kepala dan sempat menjadi rekan Bildad dalam memimpin pelayaran.",
      arc: "Mewawancarai Ishmael dan menggambarkan Ahab sebagai pria yang 'besar dan tak bertuhan' sekaligus memiliki sisi kemanusiaan yang dalam."
    },
    {
      id: "elijah",
      name: "Elijah",
      faction: "darat-nantucket",
      importance: 12,
      role: "Pelaut tua misterius di dermaga Nantucket",
      status: "Tetap di darat",
      summary: "Sosok yang meramalkan nasib buruk bagi siapa pun yang menandatangani kontrak berlayar bersama Ahab.",
      arc: "Memperingatkan Ishmael dan Queequeg tentang masa lalu gelap Ahab sebelum Pequod mengangkat sauh."
    },
    {
      id: "gardiner",
      name: "Kapten Gardiner",
      faction: "kapal-lain",
      importance: 14,
      role: "Kapten kapal Rachel",
      status: "Selamat di laut",
      summary: "Kapten kapal pemburu paus yang putranya (12 tahun) hilang setelah perahu mereka diserang Moby Dick.",
      arc: "Memohon bantuan Ahab untuk mencari anaknya selama dua hari, tetapi Ahab dengan dingin menolak. Pada akhirnya, kapal Rachel inilah yang menyelamatkan Ishmael."
    },
    {
      id: "boomer",
      name: "Kapten Boomer",
      faction: "kapal-lain",
      importance: 13,
      role: "Kapten kapal Samuel Enderby",
      status: "Selamat di laut",
      summary: "Kapten asal Inggris yang kehilangan lengannya karena Moby Dick namun memilih tidak membalas dendam.",
      arc: "Menjadi cermin berlawanan bagi Ahab: mengalami luka serupa, tetapi menanggapinya dengan kelegaan dan akal sehat alih-alih obsesi."
    },
    {
      id: "bunger",
      name: "Dr. Bunger",
      faction: "kapal-lain",
      importance: 10,
      role: "Dokter kapal Samuel Enderby",
      status: "Selamat di laut",
      summary: "Dokter pragmatis yang menganalisis perilaku Moby Dick secara medis dan rasional.",
      arc: "Berpendapat bahwa paus putih itu tidak jahat, melainkan hanya bertindak karena rasa sakit dan naluri bertahan hidup."
    },
    {
      id: "kapten-albatross",
      name: "Kapten Albatross",
      faction: "kapal-lain",
      importance: 10,
      role: "Kapten kapal Goney (Albatross)",
      status: "Terus berlayar tanpa sempat berbincang",
      summary: "Pertemuan pertama (gam) Pequod di laut yang berakhir tanpa komunikasi karena terompetnya jatuh ke air.",
      arc: "Menjadi pertanda awal bahwa pelayaran Pequod terputus dari nasihat dan dunia luar."
    },
    {
      id: "moby-dick",
      name: "Moby Dick",
      faction: "entitas-laut",
      importance: 25,
      role: "Paus sperma putih legendaris",
      status: "Tetap hidup di samudra",
      summary: "Paus raksasa berkulit putih pucat dengan rahang bengkok yang menjadi pusat obsesi Ahab.",
      arc: "Dipandang berbeda oleh tiap tokoh: sebagai kejahatan murni oleh Ahab, sekadar hewan besar oleh Starbuck dan Dr. Bunger, serta simbol ketakterhinggaan alam bagi Ishmael. Ia menghancurkan Pequod dalam pertarungan tiga hari."
    },
    {
      id: "pequod",
      name: "Kapal Pequod",
      faction: "entitas-laut",
      importance: 17,
      role: "Kapal pemburu paus asal Nantucket",
      status: "Tenggelam ke dasar laut",
      summary: "Kapal tua berwarna gelap yang dihiasi tulang-tulang paus di sepanjang sisinya.",
      arc: "Menjadi mikrokosmos masyarakat dan panggung utama tragedi. Ia akhirnya ditabrak Moby Dick dan tenggelam bersama seluruh awaknya kecuali Ishmael."
    }
  ],
  links: [
    { source: "ahab", target: "moby-dick", type: "Obsesi & Dendam", detail: "Ahab mempertaruhkan seluruh kapal dan nyawa kru demi memburu paus yang merenggut kakinya." },
    { source: "ahab", target: "starbuck", type: "Konflik Prinsip", detail: "Starbuck terus menentang obsesi Ahab namun akhirnya tak mampu menghentikannya." },
    { source: "ahab", target: "stubb", type: "Atasan & Bawahan", detail: "Stubb patuh pada Ahab sambil mencairkan ketegangan dengan humor." },
    { source: "ahab", target: "flask", type: "Atasan & Bawahan", detail: "Flask mendukung semangat perburuan agresif yang dikobarkan Ahab." },
    { source: "ahab", target: "fedallah", type: "Sekutu Misterius", detail: "Fedallah memberi ramalan takdir dan memimpin perahu pribadi Ahab." },
    { source: "ahab", target: "pip", type: "Simpati Aneh", detail: "Ahab merasa terhubung dengan kegilaan puitis Pip dan melindunginya di kabin." },
    { source: "ahab", target: "perth", type: "Pembuat Tombak", detail: "Perth menempa tombak khusus untuk Ahab guna membunuh Moby Dick." },
    { source: "ahab", target: "pequod", type: "Nakhoda", detail: "Ahab mengemudikan Pequod langsung menuju kehancuran di Samudra Pasifik." },
    { source: "ahab", target: "gardiner", type: "Menolak Tolong", detail: "Ahab menolak permintaan Gardiner untuk mencari putranya yang hilang di laut." },
    { source: "ahab", target: "boomer", type: "Kontras Korban", detail: "Keduanya kehilangan anggota tubuh akibat Moby Dick, namun Boomer memilih merelakannya." },
    { source: "ahab", target: "kapten-albatross", type: "Gam Pertama", detail: "Pertemuan singkat yang gagal memberi kabar tentang Moby Dick." },
    { source: "ishmael", target: "queequeg", type: "Sahabat Sejati", detail: "Persahabatan erat mereka dimulai dari berbagi ranjang di Spouter-Inn; peti mati Queequeg menyelamatkan Ishmael." },
    { source: "ishmael", target: "pequod", type: "Narator & Kru", detail: "Ishmael menyaksikan seluruh perjalanan dan tragedi Pequod dari awal hingga tenggelam." },
    { source: "ishmael", target: "coffin", type: "Tuan Rumah", detail: "Peter Coffin memasangkan Ishmael dengan Queequeg di penginapan New Bedford." },
    { source: "ishmael", target: "mapple", type: "Jemaah", detail: "Ishmael mendengarkan khotbah Pastor Mapple tentang Yunus sebelum berangkat ke Nantucket." },
    { source: "ishmael", target: "bildad", type: "Perekrut", detail: "Bildad menawar upah Ishmael dengan sangat pelit sebelum meloloskannya ke Pequod." },
    { source: "ishmael", target: "peleg", type: "Perekrut", detail: "Peleg mewawancarai Ishmael dan menceritakan sosok Ahab kepadanya." },
    { source: "ishmael", target: "elijah", type: "Peringatan", detail: "Elijah memberi peringatan kelam kepada Ishmael dan Queequeg sebelum berlayar." },
    { source: "ishmael", target: "gardiner", type: "Penyelamat", detail: "Kapal Rachel pimpinan Gardiner menemukan dan menyelamatkan Ishmael yang terombang-ambing." },
    { source: "ishmael", target: "moby-dick", type: "Pengamat", detail: "Ishmael mengagumi sekaligus ketakutan pada warna putih dan misteri kosmis Moby Dick." },
    { source: "starbuck", target: "queequeg", type: "Perwira & Penombak", detail: "Queequeg bertugas sebagai penombak utama di perahu pemburu milik Starbuck." },
    { source: "stubb", target: "tashtego", type: "Perwira & Penombak", detail: "Tashtego bertugas sebagai penombak di perahu milik Stubb." },
    { source: "stubb", target: "fleece", type: "Ejekan", detail: "Stubb memaksa koki tua Fleece berkhotbah kepada hiu-hiu yang mengerubungi bangkai paus." },
    { source: "stubb", target: "dough-boy", type: "Atasan", detail: "Stubb kerap memerintah dan menggoda Dough-Boy yang penakut." },
    { source: "flask", target: "daggoo", type: "Perwira & Penombak", detail: "Daggoo bertugas sebagai penombak di perahu milik Flask." },
    { source: "fedallah", target: "moby-dick", type: "Tewas Terjerat", detail: "Fedallah tewas terikat tali tombak pada tubuh Moby Dick sebelum pertarungan terakhir." },
    { source: "bildad", target: "peleg", type: "Rekan Pemilik", detail: "Keduanya mengelola kepemilikan dan perlengkapan awal kapal Pequod." },
    { source: "boomer", target: "bunger", type: "Kapten & Dokter", detail: "Dr. Bunger mendampingi Boomer dan menafsirkan serangan Moby Dick secara medis." },
    { source: "moby-dick", target: "pequod", type: "Menghancurkan", detail: "Moby Dick menabrak lambung Pequod pada hari ketiga perburuan hingga tenggelam." }
  ],
  timeline: [
    {
      id: "tl-1",
      part: "Awal Perjalanan",
      period: "New Bedford & Nantucket",
      title: "Pertemuan Ishmael & Queequeg serta Keberangkatan Pequod",
      desc: "Ishmael bertemu Queequeg di Spouter-Inn, mendengar khotbah Pastor Mapple, mendapat peringatan dari Elijah, lalu menandatangani kontrak bersama Bildad dan Peleg.",
      characters: ["ishmael", "queequeg", "coffin", "mapple", "elijah", "bildad", "peleg", "pequod"]
    },
    {
      id: "tl-2",
      part: "Awal Pelayaran",
      period: "Samudra Atlantik",
      title: "Kemunculan Ahab & Sumpah Memburu Moby Dick",
      desc: "Setelah lama tak terlihat di dek, Ahab muncul dan mengikat para perwira serta kru untuk mengejar Moby Dick, dibantu perahu pribadi dengan Fedallah.",
      characters: ["ahab", "starbuck", "stubb", "flask", "fedallah", "queequeg", "tashtego", "daggoo", "pequod"]
    },
    {
      id: "tl-3",
      part: "Pertengahan Pelayaran",
      period: "Samudra Hindia & Pasifik",
      title: "Pertemuan Kapal (Gams) & Cermin Boomer",
      desc: "Pequod berpapasan dengan kapal lain seperti Albatross dan Samuel Enderby; Kapten Boomer serta Dr. Bunger menunjukkan sikap berdamai dengan luka akibat Moby Dick.",
      characters: ["ahab", "boomer", "bunger", "kapten-albatross", "moby-dick"]
    },
    {
      id: "tl-4",
      part: "Ketegangan di Laut",
      period: "Samudra Pasifik",
      title: "Pip Kehilangan Kewarasan & Peti Mati Queequeg",
      desc: "Pip terkatung-katung sendirian di laut hingga jiwanya terguncang, sementara Queequeg memesan peti mati berukir yang kelak menjadi pelampung darurat.",
      characters: ["pip", "ahab", "queequeg", "ishmael"]
    },
    {
      id: "tl-5",
      part: "Menjelang Klimaks",
      period: "Samudra Pasifik",
      title: "Penolakan terhadap Kapten Gardiner",
      desc: "Kapten Gardiner dari kapal Rachel meminta bantuan mencari putranya yang hilang, tetapi Ahab menolaknya demi terus mengejar Moby Dick.",
      characters: ["ahab", "gardiner", "moby-dick", "ishmael"]
    },
    {
      id: "tl-6",
      part: "Klimaks & Akhir",
      period: "Pertarungan Tiga Hari",
      title: "Serangan Moby Dick & Tenggelamnya Pequod",
      desc: "Moby Dick menghancurkan perahu-perahu pemburu, menabrak kapal Pequod hingga tenggelam bersama Ahab dan hampir seluruh kru; Ishmael selamat berpegangan pada peti mati Queequeg lalu ditolong kapal Rachel.",
      characters: ["moby-dick", "pequod", "ahab", "starbuck", "stubb", "flask", "fedallah", "queequeg", "tashtego", "daggoo", "ishmael", "gardiner"]
    }
  ]
};

