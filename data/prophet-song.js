window.NOVEL_DATA = {
  meta: {
    title: "Prophet Song",
    author: "Paul Lynch",
    year: "2023",
    subtitle: "Visualisasi relasi {count} karakter, lokasi, objek kunci & eskalasi krisis di Irlandia",
    timelineIntro:
      "Kronologi eskalasi krisis dalam novel Prophet Song karya Paul Lynch (Pemenang Booker Prize 2023). Klik salah satu peristiwa untuk menyorot tokoh, tempat, dan objek yang terlibat di peta jaringan.",
    defaultNodeId: "eilish",
    coreFactionId: "keluarga-inti",
    accentColor: "#f97316"
  },
  factions: [
    { id: "keluarga-inti", label: "Keluarga Inti Stack", color: "#f97316" },
    { id: "keluarga-besar", label: "Keluarga Besar & Kerabat", color: "#f43f5e" },
    { id: "rezim-keamanan", label: "Aparat GNSB, Polisi & Militer Negara", color: "#ef4444" },
    { id: "serikat-hukum", label: "Serikat Guru (TUI) & Jalur Hukum", color: "#0284c7" },
    { id: "pemberontak-fianna", label: "Pemberontak & Milisi Perlawanan", color: "#10b981" },
    { id: "kerja-komunitas", label: "Lingkungan Kerja & Tetangga", color: "#84cc16" },
    { id: "lokasi-kunci", label: "Lokasi & Tempat Strategis", color: "#8b5cf6" },
    { id: "jalur-pelarian", label: "Jaringan Penyelundupan & Pelarian", color: "#a855f7" },
    { id: "objek-simbolis", label: "Objek, Dokumen & Simbol Kunci", color: "#eab308" }
  ],
  nodes: [
    // === KELUARGA INTI STACK ===
    {
      id: "eilish",
      name: "Eilish Stack",
      faction: "keluarga-inti",
      importance: 26,
      role: "Ibu empat anak & ahli mikrobiologi",
      status: "Mengungsi di akhir kisah bersama Molly dan Ben",
      summary: "Tokoh utama yang menanggung beban hancurnya tatanan hidup keluarganya di Dublin di bawah represi rezim otoriter.",
      arc: "Berusaha keras mempertahankan rumah dan menanti kepulangan Larry, hingga akhirnya dipaksa melarikan diri melintasi perbatasan."
    },
    {
      id: "larry",
      name: "Larry Stack",
      faction: "keluarga-inti",
      importance: 22,
      role: "Suami Eilish & Wakil Sekjen Serikat Guru (TUI)",
      status: "Ditangkap dan dihilangkan paksa oleh negara",
      summary: "Aktivis serikat guru yang vokal menolak UU Darurat Sipil (Emergency Powers Act).",
      arc: "Didatangi GNSB di malam pembuka, ditangkap dalam aksi protes di Parnell Square, dan tidak pernah kembali."
    },
    {
      id: "mark",
      name: "Mark Stack",
      faction: "keluarga-inti",
      importance: 18,
      role: "Anak sulung (16–17 tahun)",
      status: "Bergabung dengan pasukan pemberontak (Fianna)",
      summary: "Remaja yang menolak panggilan wajib militer paksa rezim otoriter.",
      arc: "Sempat disembunyikan di paviliun Carole sebelum kabur untuk bergabung dengan perlawanan bersenjata."
    },
    {
      id: "bailey",
      name: "Bailey Stack",
      faction: "keluarga-inti",
      importance: 17,
      role: "Anak laki-laki kedua (14 tahun)",
      status: "Tewas akibat luka dan penahanan",
      summary: "Remaja malang yang terluka akibat serpihan mortir di jalanan Dublin yang terkepung.",
      arc: "Dilarikan ke rumah sakit darurat, ditahan tanpa izin keluarga, dan meninggal secara tragis di dalam tahanan medis."
    },
    {
      id: "molly",
      name: "Molly Stack",
      faction: "keluarga-inti",
      importance: 15,
      role: "Anak perempuan ketiga",
      status: "Mengungsi bersama Eilish dan Ben",
      summary: "Anak perempuan yang mengalami trauma berat dan kehilangan masa mudanya akibat perang saudara.",
      arc: "Membantu Eilish merawat Ben sebelum dibawa melarikan diri lewat jalur laut/perbatasan."
    },
    {
      id: "ben",
      name: "Ben Stack",
      faction: "keluarga-inti",
      importance: 15,
      role: "Anak bungsu (balita)",
      status: "Selamat dalam pelarian bersama Eilish",
      summary: "Balita yang bergantung sepenuhnya pada perlindungan Eilish di tengah kehancuran Dublin.",
      arc: "Menghabiskan masa kecilnya dalam bunker rumah, kepungan mortir, hingga pelarian malam hari."
    },

    // === KELUARGA BESAR & KERABAT ===
    {
      id: "simon",
      name: "Simon",
      faction: "keluarga-besar",
      importance: 16,
      role: "Ayah Eilish (pensiunan, mengidap demensia)",
      status: "Dievakuasi ke Kanada melalui bantuan Áine",
      summary: "Orang tua yang kondisi mentalnya semakin memburuk seiring runtuhnya kota Dublin.",
      arc: "Sering tersesat di tengah jam malam sebelum akhirnya dievakuasi keluar dari Irlandia."
    },
    {
      id: "aine",
      name: "Áine",
      faction: "keluarga-besar",
      importance: 16,
      role: "Kakak perempuan Eilish di Toronto, Kanada",
      status: "Membantu dari luar negeri",
      summary: "Suara rasional dari luar Irlandia yang terus mendesak Eilish untuk segera mengungsi.",
      arc: "Mengatur evakuasi Simon dan membiayai operasi pelarian Eilish serta anak-anak."
    },
    {
      id: "carole",
      name: "Carole",
      faction: "keluarga-besar",
      importance: 14,
      role: "Kerabat / tetangga dekat keluarga Stack",
      status: "Membantu menyembunyikan Mark",
      summary: "Sosok yang memberikan perlindungan krusial bagi Mark saat menghindari wajib militer.",
      arc: "Menyediakan paviliun belakang rumahnya untuk tempat persembunyian rahasia Mark."
    },
    {
      id: "michael",
      name: "Michael",
      faction: "keluarga-besar",
      importance: 11,
      role: "Kerabat keluarga Stack",
      status: "Terdampak krisis",
      summary: "Anggota keluarga besar yang berupaya menjaga komunikasi di awal-awal situasi darurat."
    },
    {
      id: "rory",
      name: "Rory",
      faction: "keluarga-besar",
      importance: 11,
      role: "Kerabat keluarga Stack",
      status: "Berusaha bertahan di zona konflik",
      summary: "Relasi keluarga yang menghadapi pembatasan mobilitas dan pemutusan komunikasi oleh rezim."
    },

    // === APARAT GNSB, POLISI & MILITER REZIM ===
    {
      id: "stamp",
      name: "Detective Inspector John Stamp",
      faction: "rezim-keamanan",
      importance: 18,
      role: "Perwira senior GNSB (Garda National Surveillance Bureau)",
      status: "Aktif menjalankan represi negara",
      summary: "Wajah nyata dari represi kepolisian politik rezim Partai Aliansi Nasional.",
      arc: "Mendatangi rumah Stack di malam pertama, menginterogasi Larry, dan mengawasi gerak-gerik Eilish."
    },
    {
      id: "burke",
      name: "Detective Burke",
      faction: "rezim-keamanan",
      importance: 13,
      role: "Detektif GNSB",
      status: "Mitra operasi Stamp",
      summary: "Aparat pendamping Stamp yang bertugas melakukan intimidasi fisik dan administratif."
    },
    {
      id: "militer_rezim",
      name: "Tentara & Polisi Militer Rezim",
      faction: "rezim-keamanan",
      importance: 15,
      role: "Pasukan Keamanan Negara (Garda/Militer)",
      status: "Mengepung dan menembaki zona sipil",
      summary: "Pasukan yang menerapkan jam malam, barikade, wajib militer paksa, dan penahanan sewenang-wenang."
    },

    // === SERIKAT GURU (TUI) & JALUR HUKUM ===
    {
      id: "jim",
      name: "Jim Sexton",
      faction: "serikat-hukum",
      importance: 15,
      role: "Aktivis TUI & rekan kerja Larry",
      status: "Ditangkap dan dihilangkan bersama Larry",
      summary: "Rekan seperjuangan Larry di serikat guru yang menolak keras intervensi UU Darurat.",
      arc: "Turut ditangkap dalam aksi unjuk rasa serikat guru di pusat kota Dublin."
    },
    {
      id: "anne",
      name: "Anne Devlin",
      faction: "serikat-hukum",
      importance: 15,
      role: "Pengacara / advokat pro bono",
      status: "Berusaha melacak tahanan politik",
      summary: "Pengacara berani yang membantu Eilish mengajukan petisi habeas corpus untuk Larry.",
      arc: "Menghadapi intimidasi pengadilan hingga akhirnya ruang hukum sipil ditutup total oleh rezim."
    },
    {
      id: "bryan",
      name: "Bryan",
      faction: "serikat-hukum",
      importance: 12,
      role: "Pengurus Serikat Guru TUI",
      status: "Bertahan di bawah tekanan",
      summary: "Kontak serikat yang memberi informasi situasi penangkapan pengurus serikat kepada Eilish."
    },

    // === PEMBERONTAK & MILISI PERLAWANAN ===
    {
      id: "pemberontak_fianna",
      name: "Milisi / Pemberontak Fianna",
      faction: "pemberontak-fianna",
      importance: 16,
      role: "Gerakan Perlawanan Bersenjata",
      status: "Terlibat perang kota melawan rezim",
      summary: "Kelompok oposisi bersenjata yang merebut sebagian distrik Dublin dan bertempur di jalanan.",
      arc: "Menjadi kubu tempat Mark Stack akhirnya bergabung setelah melarikan diri dari wajib militer."
    },
    {
      id: "samantha",
      name: "Samantha",
      faction: "pemberontak-fianna",
      importance: 12,
      role: "Penghubung perlawanan bawah tanah",
      status: "Membantu jejaring pemuda pelarian",
      summary: "Kontak rahasia yang terhubung dengan gerakan pembangkangan wajib militer."
    },

    // === LINGKUNGAN KERJA & TETANGGA ===
    {
      id: "felsner",
      name: "Paul Felsner",
      faction: "kerja-komunitas",
      importance: 13,
      role: "Direktur Laboratorium Bioteknologi",
      status: "Mendesak kepatuhan politik",
      summary: "Atasan Eilish yang ketakutan akan investigasi negara terhadap karyawannya.",
      arc: "Menekan Eilish agar tidak membawa masalah pribadinya ke laboratorium."
    },
    {
      id: "rohit",
      name: "Rohit",
      faction: "kerja-komunitas",
      importance: 11,
      role: "Rekan kerja Eilish di laboratorium",
      status: "Mengkhawatirkan kondisi tempat kerja",
      summary: "Ilmuwan kolega Eilish yang menyaksikan ketegangan profesional di bawah pengawasan rezim."
    },
    {
      id: "alice",
      name: "Alice",
      faction: "kerja-komunitas",
      importance: 11,
      role: "Kolega laboratorium",
      status: "Berusaha bersikap netral",
      summary: "Rekan kerja yang mencerminkan ketakutan warga sipil untuk bersolidaritas."
    },
    {
      id: "mrs_coughlan",
      name: "Mrs. Coughlan",
      faction: "kerja-komunitas",
      importance: 12,
      role: "Tetangga dekat keluarga Stack",
      status: "Menjauh karena ketakutan",
      summary: "Tetangga yang menggambarkan runtuhnya rasa saling percaya di tengah iklim saling lapor (denunciation)."
    },

    // === LOKASI & TEMPAT STRATEGIS ===
    {
      id: "rumah_stack",
      name: "Rumah Keluarga Stack",
      faction: "lokasi-kunci",
      importance: 19,
      role: "Pusat kehidupan keluarga (Dublin)",
      status: "Rusak berat akibat pertempuran kota",
      summary: "Tempat tinggal di mana Eilish mati-matian bertahan demi menjaga keutuhan anak-anaknya.",
      arc: "Dari rumah hangat di awal cerita hingga menjadi bangunan hancur yang terjebak dalam baku tembak artileri."
    },
    {
      id: "kantor_tui_parnell",
      name: "Kantor TUI & Parnell Square",
      faction: "lokasi-kunci",
      importance: 14,
      role: "Pusat gerakan serikat guru",
      status: "Dikuasai aparat setelah aksi unjuk rasa",
      summary: "Lokasi demonstrasi damai tempat Larry Stack dan puluhan guru ditangkap oleh polisi anti-huru-hara."
    },
    {
      id: "markas_gnsb",
      name: "Markas GNSB & Penjara Mountjoy",
      faction: "lokasi-kunci",
      importance: 14,
      role: "Pusat penahanan dan interogasi rezim",
      status: "Operasional dan tertutup bagi publik",
      summary: "Tempat Larry diduga ditahan tanpa akses hukum, dikelilingi pagar kawat dan pengamanan ketat."
    },
    {
      id: "paviliun_carole",
      name: "Paviliun Belakang Carole",
      faction: "lokasi-kunci",
      importance: 13,
      role: "Tempat persembunyian rahasia",
      status: "Digunakan sementara oleh Mark",
      summary: "Paviliun kecil yang menjadi tempat pelarian Mark dari kejaran wajib militer."
    },
    {
      id: "rumah_sakit_james",
      name: "Rumah Sakit St. James & Kamar Jenazah",
      faction: "lokasi-kunci",
      importance: 16,
      role: "Pusat perawatan & kamar mayat darurat",
      status: "Kacau dan dijaga militer",
      summary: "Tempat Bailey dirawat secara rahasia dan akhirnya ditemukan tewas oleh Eilish di tumpukan mayat."
    },
    {
      id: "perbatasan_laut_pelarian",
      name: "Jalur Perbatasan & Pantai Pelarian",
      faction: "lokasi-kunci",
      importance: 15,
      role: "Gerbang keluar dari Irlandia",
      status: "Zona militer berbahaya di bawah kegelapan",
      summary: "Titik rahasia di mana para pengungsi naik ke kapal kecil melintasi perairan dingin menuju keselamatan."
    },

    // === JARINGAN PENYELUNDUPAN & PELARIAN ===
    {
      id: "maeve",
      name: "Maeve",
      faction: "jalur-pelarian",
      importance: 14,
      role: "Penghubung jaringan bawah tanah",
      status: "Membantu evakuasi sipil",
      summary: "Kontak yang diperkenalkan untuk membantu keluarga yang terancam melarikan diri dari Dublin."
    },
    {
      id: "issam",
      name: "Issam",
      faction: "jalur-pelarian",
      importance: 14,
      role: "Penyelundup & fasilitator pelarian",
      status: "Mengatur transportasi lintas perbatasan",
      summary: "Pria yang memandu Eilish, Molly, dan Ben melewati pos pemeriksaan menuju kapal penyelamat."
    },

    // === OBJEK, DOKUMEN & SIMBOL KUNCI ===
    {
      id: "uu_darurat",
      name: "Emergency Powers Act (Part 2)",
      faction: "objek-simbolis",
      importance: 15,
      role: "Undang-Undang Darurat Otoriter",
      status: "Instrumen hukum represi negara",
      summary: "Undang-undang yang memberi kekuasaan mutlak bagi GNSB untuk menangkap siapa pun tanpa pengadilan."
    },
    {
      id: "surat_wajib_militer",
      name: "Surat Wajib Militer Mark",
      faction: "objek-simbolis",
      importance: 14,
      role: "Panggilan dinas militer paksa",
      status: "Pemicu pelarian Mark Stack",
      summary: "Dokumen resmi yang mewajibkan Mark (usia 17) maju ke medan perang demi rezim."
    },
    {
      id: "paspor_simon",
      name: "Paspor & Dokumen Evakuasi Simon",
      faction: "objek-simbolis",
      importance: 12,
      role: "Dokumen perjalanan evakuasi",
      status: "Digunakan untuk menyeberang ke Kanada",
      summary: "Berkas darurat yang diurus Áine untuk mengeluarkan Simon dari kekacauan Dublin."
    },
    {
      id: "pecahan_mortir",
      name: "Serpihan Mortir & Luka Bailey",
      faction: "objek-simbolis",
      importance: 14,
      role: "Tragedi fisik perang kota",
      status: "Penyebab kematian Bailey",
      summary: "Serpihan ledakan yang merobek tubuh Bailey saat mencari makanan di jalanan Dublin."
    },
    {
      id: "uang_suap_pelarian",
      name: "Dana & Tas Pelarian",
      faction: "objek-simbolis",
      importance: 13,
      role: "Biaya penyelundupan",
      status: "Ditransfer oleh Áine",
      summary: "Uang tunai darurat yang digunakan untuk membayar jasa penyelundupan Maeve dan Issam."
    }
  ],
  links: [
    // Hubungan Keluarga Inti
    { source: "eilish", target: "larry", type: "Pasangan", detail: "Ikatan utama; Eilish menolak pergi demi menunggu kejelasan nasib Larry." },
    { source: "eilish", target: "mark", type: "Ibu & Anak Sulung", detail: "Eilish berusaha melindungi Mark dari wajib militer hingga Mark memilih kabur." },
    { source: "eilish", target: "bailey", type: "Ibu & Anak Kedua", detail: "Eilish merawat luka Bailey dan mencari jenazahnya di kamar mayat St. James." },
    { source: "eilish", target: "molly", type: "Ibu & Anak Perempuan", detail: "Molly mendampingi Eilish merawat Ben dan melarikan diri bersama." },
    { source: "eilish", target: "ben", type: "Ibu & Anak Bungsu", detail: "Ben kecil yang selalu digendong dan dilindungi Eilish dari dentuman mortir." },

    // Keluarga Besar & Relasi Dekat
    { source: "eilish", target: "simon", type: "Anak & Ayah", detail: "Eilish merawat Simon yang demensia sebelum mengirimnya ke Kanada." },
    { source: "eilish", target: "aine", type: "Saudara Kandung", detail: "Áine dari Kanada terus mendesak Eilish mengungsi dan mengirim dana pelarian." },
    { source: "aine", target: "simon", type: "Evakuasi Keluarga", detail: "Áine menerima dan mengurus Simon setibanya di Kanada." },
    { source: "mark", target: "carole", type: "Perlindungan", detail: "Carole menyembunyikan Mark di paviliun belakang rumahnya dari kejaran wajib militer." },
    { source: "carole", target: "rumah_stack", type: "Tetangga Dekat", detail: "Carole tinggal berdekatan dan sering memeriksa keadaan keluarga Stack." },

    // Konflik Negara vs Larry / Serikat
    { source: "larry", target: "stamp", type: "Interogasi & Pengawasan", detail: "Stamp mendatangi Larry di rumahnya untuk mengintimidasi aktivitas serikat." },
    { source: "stamp", target: "burke", type: "Rekan GNSB", detail: "Bekerja sama mengeksekusi operasi penangkapan dan pengawasan politik." },
    { source: "larry", target: "jim", type: "Rekan Serikat", detail: "Bersama-sama memimpin penolakan UU Darurat hingga ditangkap di Parnell Square." },
    { source: "larry", target: "kantor_tui_parnell", type: "Basis Gerakan", detail: "Larry bekerja sebagai Wakil Sekjen di serikat guru TUI." },
    { source: "larry", target: "uu_darurat", type: "Penentangan Hukum", detail: "Larry vokal menentang pengesahan Emergency Powers Act." },
    { source: "jim", target: "kantor_tui_parnell", type: "Aktivitas Serikat", detail: "Memimpin protes bersama Larry di alun-alun sebelum ditangkap." },
    { source: "bryan", target: "kantor_tui_parnell", type: "Staf Serikat", detail: "Memberikan kabar penangkapan massal pengurus serikat kepada Eilish." },

    // Upaya Hukum & Tempat Kerja
    { source: "eilish", target: "anne", type: "Klien & Pengacara", detail: "Anne mengupayakan habeas corpus untuk melacak keberadaan Larry." },
    { source: "anne", target: "markas_gnsb", type: "Upaya Hukum", detail: "Anne mendatangi birokrasi penahanan untuk menuntut pembebasan Larry." },
    { source: "eilish", target: "felsner", type: "Karyawan & Atasan", detail: "Felsner menekan Eilish agar patuh dan tidak membahayakan laboratorium." },
    { source: "felsner", target: "rohit", type: "Rekan Kerja", detail: "Mengawasi ketat iklim kerja di laboratorium bioteknologi." },
    { source: "eilish", target: "rohit", type: "Rekan Kerja", detail: "Kolega yang bersimpati namun terhimpit suasana ketakutan." },

    // Eskalasi Perang & Kepergian Mark
    { source: "mark", target: "surat_wajib_militer", type: "Target Pemanggilan", detail: "Mark dipanggil wajib militer paksa, memicu krisis keluarga." },
    { source: "mark", target: "paviliun_carole", type: "Persembunyian", detail: "Mark bersembunyi di paviliun belakang rumah Carole untuk menghindari wajib militer." },
    { source: "mark", target: "samantha", type: "Kontak Bawah Tanah", detail: "Samantha membantu menghubungkan Mark dengan jaringan oposisi." },
    { source: "mark", target: "pemberontak_fianna", type: "Bergabung", detail: "Mark meninggalkan rumah untuk bertempur bersama milisi perlawanan." },

    // Tragedi Bailey & Rumah Sakit James
    { source: "bailey", target: "pecahan_mortir", type: "Korban Ledakan", detail: "Bailey terkena serpihan mortir di jalanan Dublin yang terkepung." },
    { source: "bailey", target: "rumah_sakit_james", type: "Perawatan & Penahanan", detail: "Dilarikan ke St. James, berakhir tewas di dalam tahanan medis." },
    { source: "eilish", target: "rumah_sakit_james", type: "Pencarian Anak", detail: "Eilish menembus pertempuran ke kamar mayat St. James untuk mencari Bailey." },
    { source: "militer_rezim", target: "rumah_sakit_james", type: "Kontrol Militer", detail: "Tentara menguasai dan menyegel fasilitas medis dari publik." },

    // Penghancuran Rumah & Pelarian
    { source: "militer_rezim", target: "rumah_stack", type: "Pengepungan & Serangan", detail: "Pasukan rezim menembaki distrik perumahan Stack dengan artileri." },
    { source: "rumah_stack", target: "pemberontak_fianna", type: "Medan Pertempuran", detail: "Rumah Stack terjebak di garis depan pertempuran kota." },
    { source: "eilish", target: "uang_suap_pelarian", type: "Logistik Pelarian", detail: "Menggunakan dana dari Áine untuk membayar penyelundupan." },
    { source: "eilish", target: "maeve", type: "Kontak Pelarian", detail: "Maeve memfasilitasi hubungan dengan penyelundup perbatasan." },
    { source: "eilish", target: "issam", type: "Penyelundup", detail: "Issam memandu Eilish, Molly, dan Ben menembus pos militer." },
    { source: "issam", target: "perbatasan_laut_pelarian", type: "Rute Pelarian", detail: "Mengantar keluarga Stack ke perahu penyelundup di garis perbatasan laut." }
  ],
  timeline: [
    {
      id: "tl-1",
      part: "Fase 1: Senja Pembuka",
      period: "Chapter 1 — Musim Gugur",
      title: "Kunjungan GNSB & Intimidasi Awal",
      desc: "Detektif Stamp dan Burke dari GNSB mendatangi kediaman keluarga Stack di malam hari untuk menginterogasi Larry terkait posisinya di Serikat Guru (TUI) dan pengesahan Emergency Powers Act.",
      characters: ["eilish", "larry", "stamp", "burke", "rumah_stack", "uu_darurat"]
    },
    {
      id: "tl-2",
      part: "Fase 2: Pemogokan & Penangkapan",
      period: "Chapter 2 — Aksi Parnell Square",
      title: "Demonstrasi Serikat & Hilangnya Larry Stack",
      desc: "Larry bersama Jim Sexton memimpin unjuk rasa guru di Parnell Square. Polisi anti-huru-hara membubarkan massa dengan keras; Larry ditangkap dan dihilangkan tanpa status hukum.",
      characters: ["larry", "jim", "kantor_tui_parnell", "stamp", "militer_rezim", "bryan"]
    },
    {
      id: "tl-3",
      part: "Fase 3: Upaya Hukum yang Buntu",
      period: "Chapter 3 — Musim Dingin",
      title: "Pencarian Hukum & Petisi Habeas Corpus",
      desc: "Eilish mencari bantuan pengacara Anne Devlin untuk melacak keberadaan Larry melalui jalur pengadilan, namun sistem hukum telah dilumpuhkan oleh UU Darurat.",
      characters: ["eilish", "anne", "markas_gnsb", "uu_darurat"]
    },
    {
      id: "tl-4",
      part: "Fase 4: Tekanan Sosial & Kerja",
      period: "Chapter 3 — Pengucilan Sipil",
      title: "Tekanan Politik di Laboratorium",
      desc: "Paul Felsner menekan Eilish di laboratorium bioteknologi agar tidak memicu kecurigaan aparat, mencerminkan ketakutan meluas di antara rekan kerja dan tetangga.",
      characters: ["eilish", "felsner", "rohit", "alice", "mrs_coughlan"]
    },
    {
      id: "tl-5",
      part: "Fase 5: Wajib Militer Paksa",
      period: "Chapter 4 — Krisis Pemuda",
      title: "Surat Wajib Militer Mark Stack",
      desc: "Rezim mengumumkan UU Wajib Militer Darurat. Mark (16 tahun menuju 17) menerima panggilan resmi untuk bertempur membela rezim, membuat Eilish panik.",
      characters: ["mark", "eilish", "surat_wajib_militer", "militer_rezim"]
    },
    {
      id: "tl-6",
      part: "Fase 6: Mark Bersembunyi & Kabur",
      period: "Chapter 4-5 — Persembunyian",
      title: "Paviliun Carole & Pelarian ke Milisi Fianna",
      desc: "Mark disembunyikan secara rahasia di paviliun belakang rumah Carole. Merasa terkurung, Mark akhirnya melarikan diri untuk bergabung dengan pemberontak bersenjata Fianna.",
      characters: ["mark", "carole", "paviliun_carole", "samantha", "pemberontak_fianna", "eilish"]
    },
    {
      id: "tl-7",
      part: "Fase 7: Desakan Keluarga & Evakuasi",
      period: "Chapter 5 — Kontak Luar Negeri",
      title: "Evakuasi Simon ke Kanada & Peringatan Áine",
      desc: "Áine mendesak Eilish keluar dari Irlandia. Simon yang mengidap demensia parah akhirnya berhasil dievakuasi ke Kanada dengan dokumen darurat, meninggalkan Eilish bertahan bersama anak-anak.",
      characters: ["simon", "aine", "paspor_simon", "eilish", "molly", "ben"]
    },
    {
      id: "tl-8",
      part: "Fase 8: Dublin Terkepung",
      period: "Chapter 6 — Perang Kota",
      title: "Baku Tembak & Runtuhnya Infrastruktur",
      desc: "Perang saudara pecah di jalanan Dublin. Listrik, air, dan pasokan makanan terputus; jam malam diperketat dan rumah Stack berada dekat dengan zona pertempuran.",
      characters: ["rumah_stack", "militer_rezim", "pemberontak_fianna", "eilish", "molly", "ben"]
    },
    {
      id: "tl-9",
      part: "Fase 9: Tragedi di Jalanan",
      period: "Chapter 6-7 — Serangan Mortir",
      title: "Bailey Terluka akibat Serpihan Mortir",
      desc: "Bailey terkena pecahan mortir saat situasi di luar rumah kacau. Dia dilarikan ke fasilitas medis darurat di tengah desingan peluru, namun kemudian ditahan oleh aparat.",
      characters: ["bailey", "pecahan_mortir", "eilish", "rumah_sakit_james", "militer_rezim"]
    },
    {
      id: "tl-10",
      part: "Fase 10: Puncak Tragedi",
      period: "Chapter 7 — Kamar Mayat St. James",
      title: "Kematian Bailey dalam Tahanan Medis",
      desc: "Eilish menembus bahaya pertempuran menuju Kamar Jenazah Rumah Sakit St. James dan menemukan Bailey telah tewas dengan tubuh bernomor tahanan, menghancurkan sisa harapannya.",
      characters: ["eilish", "bailey", "rumah_sakit_james", "militer_rezim"]
    },
    {
      id: "tl-11",
      part: "Fase 11: Kehancuran Rumah",
      period: "Chapter 8 — Rumah dalam Kepungan",
      title: "Baku Tembak di Cherrywood & Keputusan Pergi",
      desc: "Garis depan pertempuran bergeser tepat ke lingkungan Cherrywood. Rumah Stack rusak parah terkena tembakan artileri. Eilish akhirnya sadar tidak ada lagi yang bisa dipertahankan.",
      characters: ["rumah_stack", "eilish", "molly", "ben", "militer_rezim", "pemberontak_fianna"]
    },
    {
      id: "tl-12",
      part: "Fase 12: Eksodus Malam Hari",
      period: "Chapter 9 — Pelarian Terakhir",
      title: "Menembus Perbatasan ke Kegelapan Laut",
      desc: "Berbekal dana dari Áine, Eilish membawa Molly dan Ben melarikan diri melalui jaringan penyelundupan Maeve dan Issam, naik ke kapal kecil di perbatasan laut menuju ketidakpastian.",
      characters: ["eilish", "molly", "ben", "maeve", "issam", "uang_suap_pelarian", "perbatasan_laut_pelarian"]
    }
  ]
};
