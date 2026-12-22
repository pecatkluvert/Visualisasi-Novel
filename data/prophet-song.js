window.NOVEL_DATA = {
  meta: {
    title: "Prophet Song",
    author: "Paul Lynch",
    year: "2023",
    subtitle: "Visualisasi relasi {count} tokoh & eskalasi krisis di Irlandia",
    timelineIntro:
      "Urutan peristiwa utama dalam novel Prophet Song karya Paul Lynch. Klik salah satu peristiwa untuk menyorot tokoh-tokoh yang terlibat di peta jaringan.",
    defaultNodeId: "eilish",
    coreFactionId: "keluarga-stack",
    accentColor: "#f97316"
  },
  factions: [
    { id: "keluarga-stack", label: "Keluarga Stack", color: "#f97316" },
    { id: "negara-keamanan", label: "Aparat & Rezim", color: "#ef4444" },
    { id: "serikat-hukum-kerja", label: "Serikat, Hukum & Kerja", color: "#38bdf8" },
    { id: "keluarga-besar-pelarian", label: "Keluarga Besar & Jalur Pelarian", color: "#a78bfa" }
  ],
  nodes: [
    {
      id: "eilish",
      name: "Eilish Stack",
      faction: "keluarga-stack",
      importance: 24,
      role: "Ibu empat anak & ahli mikrobiologi",
      status: "Membawa Molly dan Ben meninggalkan Irlandia",
      summary: "Tokoh sentral yang berjuang menjaga keutuhan keluarga di tengah memburuknya situasi politik dan darurat negara di Dublin.",
      arc: "Dari upaya mencari kepastian hukum bagi Larry hingga akhirnya memutuskan mengungsi bersama anak-anak yang masih tinggal."
    },
    {
      id: "larry",
      name: "Larry Stack",
      faction: "keluarga-stack",
      importance: 20,
      role: "Suami Eilish & aktivis serikat guru",
      status: "Ditangkap dan dihilangkan paksa",
      summary: "Sosok kepala keluarga yang vokal menyuarakan penolakan terhadap kebijakan darurat pemerintah.",
      arc: "Diinterogasi aparat sejak awal krisis lalu menghilang setelah aksi protes serikat guru."
    },
    {
      id: "mark",
      name: "Mark Stack",
      faction: "keluarga-stack",
      importance: 17,
      role: "Anak sulung Eilish dan Larry",
      status: "Pergi meninggalkan rumah menghadapi wajib militer",
      summary: "Remaja yang menjadi sasaran potensial kebijakan wajib militer seiring meluasnya konflik.",
      arc: "Sempat disembunyikan di paviliun belakang rumah Carole sebelum memutuskan bergabung dengan pemberontak."
    },
    {
      id: "bailey",
      name: "Bailey Stack",
      faction: "keluarga-stack",
      importance: 16,
      role: "Anak laki-laki keluarga Stack",
      status: "Tewas dalam tahanan negara",
      summary: "Anak keluarga Stack yang terdampak langsung eskalasi konflik bersenjata di kota.",
      arc: "Terluka akibat serpihan ledakan dan meninggal saat berada dalam tahanan."
    },
    {
      id: "molly",
      name: "Molly Stack",
      faction: "keluarga-stack",
      importance: 14,
      role: "Anak perempuan keluarga Stack",
      status: "Mengungsi bersama Eilish dan Ben",
      summary: "Salah satu anak Eilish yang tumbuh di tengah tekanan krisis keluarga dan negara.",
      arc: "Turut dibawa Eilish keluar dari Irlandia melalui jalur penyelundupan di akhir cerita."
    },
    {
      id: "ben",
      name: "Ben Stack",
      faction: "keluarga-stack",
      importance: 14,
      role: "Anak bungsu keluarga Stack",
      status: "Mengungsi bersama Eilish dan Molly",
      summary: "Anak termuda yang bergantung pada perlindungan ibunya sepanjang situasi darurat.",
      arc: "Menjalani pelarian lintas batas bersama Eilish dan Molly."
    },
    {
      id: "stamp",
      name: "Detective Inspector John Stamp",
      faction: "negara-keamanan",
      importance: 18,
      role: "Pejabat keamanan / aparat GNSB",
      status: "Menjalankan operasi negara",
      summary: "Aparat yang mendatangi keluarga Stack sejak awal dan menjadi wajah represi negara.",
      arc: "Terlibat dalam pengawasan terhadap Larry hingga fase konflik terbuka."
    },
    {
      id: "burke",
      name: "Burke",
      faction: "negara-keamanan",
      importance: 12,
      role: "Aparat keamanan / GNSB",
      status: "Mendampingi operasi pengawasan",
      summary: "Bagian dari aparat yang melakukan pemeriksaan dan pengawasan terhadap keluarga Stack.",
      arc: "Muncul sejak malam interogasi awal terhadap Larry."
    },
    {
      id: "jim",
      name: "Jim Sexton",
      faction: "serikat-hukum-kerja",
      importance: 15,
      role: "Rekan perjuangan di serikat guru",
      status: "Ditangkap dan dihilangkan bersama Larry",
      summary: "Aktivis serikat yang berdiri bersama Larry menolak undang-undang darurat pemerintah.",
      arc: "Turut ditangkap dalam gelombang protes dan tidak mendapat kejelasan hukum."
    },
    {
      id: "anne",
      name: "Anne Devlin",
      faction: "serikat-hukum-kerja",
      importance: 14,
      role: "Pengacara pro bono",
      status: "Mendampingi upaya hukum keluarga",
      summary: "Pengacara yang dimintai bantuan oleh Eilish untuk menelusuri nasib Larry.",
      arc: "Menjadi penghubung jalur hukum di tengah menyempitnya ruang keadilan."
    },
    {
      id: "felsner",
      name: "Paul Felsner",
      faction: "serikat-hukum-kerja",
      importance: 13,
      role: "Atasan Eilish di laboratorium",
      status: "Memberikan tekanan politis di tempat kerja",
      summary: "Pimpinan tempat Eilish bekerja yang membawa nuansa tekanan politik ke lingkungan profesional.",
      arc: "Mempersulit posisi Eilish saat ketegangan sosial memuncak."
    },
    {
      id: "rohit",
      name: "Rohit",
      faction: "serikat-hukum-kerja",
      importance: 11,
      role: "Rekan kerja di laboratorium",
      status: "Terlibat dalam dinamika tempat kerja",
      summary: "Kolega yang berada di lingkungan kerja yang sama dengan Eilish.",
      arc: "Bagian dari lingkaran profesional Eilish saat tekanan di tempat kerja meningkat."
    },
    {
      id: "alice",
      name: "Alice",
      faction: "serikat-hukum-kerja",
      importance: 11,
      role: "Rekan / kenalan di jalur kerja & komunitas",
      status: "Berada di sekitar lingkaran Eilish",
      summary: "Sosok yang beririsan dengan dinamika kerja dan dukungan di sekitar Eilish.",
      arc: "Muncul dalam fase meningkatnya tekanan sosial dan profesional."
    },
    {
      id: "colm",
      name: "Colm",
      faction: "serikat-hukum-kerja",
      importance: 11,
      role: "Tokoh di sekitar jalur kerja / dukungan",
      status: "Berada di sekitar lingkaran Eilish",
      summary: "Bagian dari relasi sosial dan profesional di sekitar Eilish.",
      arc: "Tercatat dalam fase tekanan yang semakin meluas."
    },
    {
      id: "ruth",
      name: "Ruth",
      faction: "serikat-hukum-kerja",
      importance: 11,
      role: "Tokoh di sekitar jalur kerja / dukungan",
      status: "Berada di sekitar lingkaran Eilish",
      summary: "Bagian dari jejaring sekitar Eilish saat situasi memburuk.",
      arc: "Muncul pada fase meningkatnya tekanan di sekitar Eilish."
    },
    {
      id: "carole",
      name: "Carole",
      faction: "keluarga-besar-pelarian",
      importance: 15,
      role: "Anggota keluarga / pelindung sementara",
      status: "Membantu menyembunyikan Mark",
      summary: "Figur keluarga yang memberi perlindungan sementara bagi Mark di paviliun belakang rumahnya.",
      arc: "Membantu menyembunyikan Mark dari ancaman wajib militer sebelum Mark pergi."
    },
    {
      id: "michael",
      name: "Michael",
      faction: "keluarga-besar-pelarian",
      importance: 12,
      role: "Anggota keluarga / kerabat",
      status: "Terdampak gelombang krisis",
      summary: "Kerabat yang berada dalam lingkaran keluarga saat protes dan penangkapan terjadi.",
      arc: "Muncul pada fase awal meluasnya krisis dan penangkapan."
    },
    {
      id: "rory",
      name: "Rory",
      faction: "keluarga-besar-pelarian",
      importance: 12,
      role: "Anggota keluarga / kerabat",
      status: "Terdampak gelombang krisis",
      summary: "Bagian dari lingkaran keluarga yang mengikuti perkembangan krisis.",
      arc: "Tercatat pada fase awal protes dan hilangnya kepastian hukum."
    },
    {
      id: "samantha",
      name: "Samantha",
      faction: "keluarga-besar-pelarian",
      importance: 12,
      role: "Tokoh di sekitar jalur keluarga / persembunyian",
      status: "Terkait fase persembunyian Mark",
      summary: "Sosok yang berada dalam fase persembunyian dan perubahan arah hidup Mark.",
      arc: "Muncul saat ancaman wajib militer memuncak."
    },
    {
      id: "aine",
      name: "Áine",
      faction: "keluarga-besar-pelarian",
      importance: 16,
      role: "Saudara Eilish yang tinggal di Kanada",
      status: "Mendesak evakuasi dan membantu biaya pelarian",
      summary: "Kakak/adik Eilish di luar negeri yang berulang kali memperingatkan bahaya bertahan di Irlandia.",
      arc: "Menerima evakuasi Simon lalu membantu membiayai pelarian Eilish, Molly, dan Ben."
    },
    {
      id: "simon",
      name: "Simon",
      faction: "keluarga-besar-pelarian",
      importance: 14,
      role: "Ayah Eilish & Áine (mengidap demensia)",
      status: "Dievakuasi ke Kanada",
      summary: "Orang tua lanjut usia dengan kondisi demensia yang membutuhkan perawatan dan keselamatan.",
      arc: "Diberangkatkan ke Kanada di tengah memburuknya situasi keluarga dan negara."
    },
    {
      id: "maeve",
      name: "Maeve",
      faction: "keluarga-besar-pelarian",
      importance: 13,
      role: "Penghubung jalur penyelundupan",
      status: "Membantu jalur keluar dari Irlandia",
      summary: "Bagian dari jaringan yang mengatur jalan keluar bagi keluarga yang mengungsi.",
      arc: "Berperan dalam pelarian Eilish bersama Molly dan Ben di akhir novel."
    },
    {
      id: "issam",
      name: "Issam",
      faction: "keluarga-besar-pelarian",
      importance: 13,
      role: "Penghubung jalur penyelundupan",
      status: "Membantu jalur keluar dari Irlandia",
      summary: "Bagian dari jaringan penyelundupan yang membantu proses keberangkatan.",
      arc: "Mendukung pelarian Eilish, Molly, dan Ben meninggalkan Irlandia."
    }
  ],
  links: [
    { source: "eilish", target: "larry", type: "Pasangan", detail: "Eilish berupaya mencari kejelasan hukum setelah Larry ditangkap dan dihilangkan." },
    { source: "eilish", target: "mark", type: "Ibu & Anak", detail: "Eilish menghadapi kecemasan saat Mark terancam wajib militer dan memilih pergi." },
    { source: "eilish", target: "bailey", type: "Ibu & Anak", detail: "Kematian Bailey dalam tahanan mematahkan harapan Eilish untuk bertahan." },
    { source: "eilish", target: "molly", type: "Ibu & Anak", detail: "Eilish membawa Molly mengungsi meninggalkan Irlandia di akhir novel." },
    { source: "eilish", target: "ben", type: "Ibu & Anak", detail: "Eilish membawa Ben mengungsi bersama Molly keluar dari Irlandia." },
    { source: "eilish", target: "aine", type: "Saudara", detail: "Áine mendesak Eilish mengungsi dari Kanada dan membantu biaya pelarian." },
    { source: "eilish", target: "simon", type: "Anak & Ayah", detail: "Eilish mengatur keberangkatan Simon yang mengidap demensia ke Kanada." },
    { source: "eilish", target: "anne", type: "Klien & Pengacara", detail: "Eilish meminta bantuan hukum pro bono untuk menelusuri nasib Larry." },
    { source: "eilish", target: "felsner", type: "Bawahan & Atasan", detail: "Eilish menghadapi tekanan politis dari Felsner di laboratorium." },
    { source: "eilish", target: "maeve", type: "Jalur Pelarian", detail: "Maeve membantu jalur penyelundupan Eilish bersama anak-anaknya." },
    { source: "eilish", target: "issam", type: "Jalur Pelarian", detail: "Issam turut mendukung proses pelarian keluar dari Irlandia." },
    { source: "larry", target: "jim", type: "Rekan Serikat", detail: "Bersama-sama memprotes undang-undang darurat hingga ditangkap dan dihilangkan." },
    { source: "larry", target: "stamp", type: "Pengawasan Negara", detail: "Diinterogasi oleh Stamp dan aparat sejak awal krisis." },
    { source: "stamp", target: "burke", type: "Rekan Aparat", detail: "Bersama-sama melakukan interogasi dan pengawasan terhadap Larry." },
    { source: "mark", target: "carole", type: "Perlindungan", detail: "Carole menyembunyikan Mark di paviliun belakang rumahnya dari wajib militer." },
    { source: "felsner", target: "rohit", type: "Lingkungan Kerja", detail: "Sama-sama berada dalam dinamika laboratorium tempat Eilish bekerja." },
    { source: "aine", target: "simon", type: "Anak & Ayah", detail: "Simon diberangkatkan ke Kanada tempat Áine berada." },
    { source: "bailey", target: "stamp", type: "Konflik Negara", detail: "Terjadi dalam konteks eskalasi konflik terbuka dan tahanan negara." }
  ],
  timeline: [
    {
      id: "tl-1",
      part: "Awal Krisis",
      period: "Malam Penangkapan",
      title: "Interogasi & Pengawasan terhadap Larry",
      desc: "Detective Inspector John Stamp dan aparat GNSB mendatangi rumah keluarga Stack untuk menginterogasi Larry terkait aktivitasnya di serikat guru.",
      characters: ["eilish", "larry", "stamp", "burke"]
    },
    {
      id: "tl-2",
      part: "Awal Krisis",
      period: "Gelombang Protes",
      title: "Aksi Serikat Guru & Penghilangan Paksa",
      desc: "Larry bersama Jim Sexton tetap turun memprotes undang-undang darurat pemerintah hingga keduanya ditangkap dan dihilangkan tanpa kejelasan hukum.",
      characters: ["larry", "jim", "carole", "michael", "rory", "eilish"]
    },
    {
      id: "tl-3",
      part: "Tekanan Meningkat",
      period: "Jalur Hukum & Kerja",
      title: "Upaya Hukum & Politisasi Tempat Kerja",
      desc: "Eilish mencari kejelasan nasib Larry lewat pengacara pro bono Anne Devlin sambil menghadapi tekanan dari atasannya, Paul Felsner, di laboratorium.",
      characters: ["eilish", "anne", "felsner", "rohit", "alice", "colm", "ruth"]
    },
    {
      id: "tl-4",
      part: "Persembunyian",
      period: "Ancaman Wajib Militer",
      title: "Mark Disembunyikan lalu Bergabung Pemberontak",
      desc: "Untuk menghindari wajib militer rezim, Mark sempat disembunyikan Carole di paviliun belakang rumahnya sebelum akhirnya pergi meninggalkan rumah.",
      characters: ["mark", "carole", "samantha", "eilish", "molly"]
    },
    {
      id: "tl-5",
      part: "Keretakan Keluarga",
      period: "Desakan Mengungsi",
      title: "Evakuasi Simon & Peringatan Áine",
      desc: "Áine dari Kanada terus mendesak Eilish segera pergi. Ayah mereka, Simon, yang mengidap demensia akhirnya diberangkatkan ke Kanada.",
      characters: ["aine", "simon", "eilish", "ben", "molly"]
    },
    {
      id: "tl-6",
      part: "Titik Balik",
      period: "Konflik Terbuka",
      title: "Luka Bailey & Kematian dalam Tahanan",
      desc: "Saat situasi Dublin makin tak terkendali, Bailey terluka akibat serpihan ledakan dan berakhir tewas dalam tahanan negara, mematahkan sisa harapan Eilish untuk bertahan.",
      characters: ["eilish", "bailey", "molly", "ben", "stamp"]
    },
    {
      id: "tl-7",
      part: "Akhir Novel",
      period: "Jalur Penyelundupan",
      title: "Pelarian Bersama Molly dan Ben",
      desc: "Dengan bantuan biaya dari Áine serta jaringan penyelundupan Maeve dan Issam, Eilish akhirnya membawa Molly dan Ben meninggalkan Irlandia.",
      characters: ["eilish", "molly", "ben", "aine", "maeve", "issam"]
    }
  ]
};

