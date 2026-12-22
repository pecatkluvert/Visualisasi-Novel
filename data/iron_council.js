window.NOVEL_DATA = {
  meta: {
    title: "Iron Council",
    author: "China Miéville",
    year: "2004",
    subtitle: "Visualisasi relasi {count} tokoh & kereta revolusioner Bas-Lag",
    timelineIntro:
      "Perjalanan epik Iron Council—kereta lintas-benua yang dicuri para pekerja dan revolusioner New Crobuzon—berjalan paralel dengan intrik politik di kota, pemberontakan para remade, dan perburuan sang Baron. Klik salah satu peristiwa untuk menyorot tokoh-tokoh yang terlibat di peta jaringan.",
    defaultNodeId: "judah",
    coreFactionId: "iron-council",
    accentColor: "#f97316"
  },
  factions: [
    { id: "iron-council", label: "Iron Council & Kru Kereta", color: "#f97316" },
    { id: "rebellion-crobuzon", label: "Pemberontakan & Remade", color: "#a78bfa" },
    { id: "negara-otoritas", label: "Pemerintah New Crobuzon", color: "#ef4444" },
    { id: "dunia-luar", label: "Rute, Magi & Dunia Luar", color: "#38bdf8" },
    { id: "masa-lalu-rel", label: "Pembangunan Jalur & Memori", color: "#34d399" }
  ],
  nodes: [
    {
      id: "judah",
      name: "Judah Low",
      faction: "iron-council",
      importance: 24,
      role: "Golemancer & pemburu di padang tandus",
      status: "Menyusup ke Iron Council untuk membunuh Cutter",
      summary: "Mantisan/golemancer berbakat yang melintasi gurun dan rawa demi membalas dendam pada mantan kekasihnya, Cutter, sekaligus membawa jejak masa lalu pembangunan rel.",
      arc: "Bergabung dengan kafilah dan akhirnya tiba di Iron Council; di tengah bentrokan akhir, ia menanamkan golem waktu/memori yang membekukan kereta dalam satu momen abadi."
    },
    {
      id: "cutter",
      name: "Cutter",
      faction: "iron-council",
      importance: 22,
      role: "Pemimpin karismatik Iron Council",
      status: "Tewas dalam konflik di kereta",
      summary: "Tokoh pendiri dan penggerak utama Iron Council yang memadukan idealisme revolusioner dengan manipulasi dan kekerasan personal.",
      arc: "Memimpin para pemberontak melintasi benua namun memicu pengkhianatan emosional yang berujung pada konfrontasi langsung dengan Judah."
    },
    {
      id: "ann-k",
      name: "Ann-Hari Ogada (Ann-K)",
      faction: "rebellion-crobuzon",
      importance: 21,
      role: "Aktivis & pemimpin perlawanan di New Crobuzon",
      status: "Memimpin aksi bawah tanah melawan rezim",
      summary: "Perempuan revolusioner yang mengorganisasi pemogokan, sabotase, dan aliansi lintas-kelas di dalam kota.",
      arc: "Menjadi penghubung strategis antara jaringan kota, para remade, dan legenda kepulangan Iron Council."
    },
    {
      id: "ori",
      name: "Ori",
      faction: "rebellion-crobuzon",
      importance: 19,
      role: "Kurir pemberontak & pengamat jalanan",
      status: "Bertahan di tengah pengepungan & represi",
      summary: "Pemuda gesit yang melintasi distrik-distrik New Crobuzon membawa pesan rahasia serta memotret realitas politik dari bawah.",
      arc: "Menyaksikan radikalisasi gerakan bawah tanah dan menjadi mata pembacanya terhadap kekerasan negara."
    },
    {
      id: "spiral-jena",
      name: "Spiral Jena",
      faction: "rebellion-crobuzon",
      importance: 16,
      role: "Pemimpin milisi & sekutu perlawanan",
      status: "Berjuang di garis depan pemberontakan",
      summary: "Figur militan yang berdedikasi pada pembebasan kaum tertindas dan siap mengambil risiko ekstrem.",
      arc: "Mempertegas perdebatan etis antara taktik teror, solidaritas, dan keberlangsungan gerakan."
    },
    {
      id: "uzman",
      name: "Uzman",
      faction: "rebellion-crobuzon",
      importance: 14,
      role: "Kader & rekan seperjuangan di kota",
      status: "Terlibat dalam jaringan agitasi",
      summary: "Anggota sel perlawanan yang membantu menjaga komunikasi dan logistik bawah tanah.",
      arc: "Mewakili kolektivitas pekerja dan aktivis anonim yang menggerakkan kota."
    },
    {
      id: "torque",
      name: "Torque",
      faction: "rebellion-crobuzon",
      importance: 15,
      role: "Pemberontak remade",
      status: "Melawan perbudakan & stigmatisasi negara",
      summary: "Individu yang tubuhnya dimodifikasi secara paksa oleh hukuman negara, kini berdiri sebagai kekuatan perlawanan.",
      arc: "Menunjukkan bagaimana korban mesin industri negara berbalik menjadi subjek politik."
    },
    {
      id: "trupp",
      name: "Mayor Trupp",
      faction: "negara-otoritas",
      importance: 18,
      role: "Komandan militer & aparat penindas",
      status: "Memburu jaringan pemberontak",
      summary: "Perwira keras yang memimpin operasi keamanan, interogasi, dan penumpasan demonstrasi di New Crobuzon.",
      arc: "Menjadi wajah represif negara yang terus menekan sel Ann-K dan Ori."
    },
    {
      id: "pocket",
      name: "Pocket",
      faction: "negara-otoritas",
      importance: 15,
      role: "Agen rahasia / informan ganda",
      status: "Memainkan loyalitas di bayang-bayang",
      summary: "Operatif licin yang bergerak di antara aparat dan kelompok oposisi dengan agenda terselubung.",
      arc: "Menciptakan ketidakpercayaan internal yang menguji ketahanan jaringan bawah tanah."
    },
    {
      id: "nina-allan",
      name: "Wali Kota / Elit Parlemen",
      faction: "negara-otoritas",
      importance: 14,
      role: "Representasi kekuasaan institusional kota",
      status: "Mempertahankan hegemoni kelas penguasa",
      summary: "Struktur pemerintahan yang mengandalkan milisi, propaganda, dan represi ekonomi untuk meredam gejolak.",
      arc: "Menjadi sasaran utama tuntutan struktural para buruh dan revolusioner."
    },
    {
      id: "quarabin",
      name: "Quarabin",
      faction: "dunia-luar",
      importance: 15,
      role: "Pemandu / pengembara di wilayah perbatasan",
      status: "Menyusuri jalur berbahaya di luar kota",
      summary: "Sosok yang memahami medan liar, bahaya alam, dan dinamika kafilah di luar kendali langsung New Crobuzon.",
      arc: "Menghubungkan narasi geografis perjalanan Judah dengan lanskap politik Bas-Lag."
    },
    {
      id: "tecton",
      name: "Tecton",
      faction: "masa-lalu-rel",
      importance: 16,
      role: "Golem raksasa pembangun jalur kereta",
      status: "Tersisa sebagai monumen kerja & memori",
      summary: "Konstruksi magis-industri raksasa dari masa pembangunan jalur kereta yang melambangkan skala pengorbanan buruh.",
      arc: "Menjadi pengingat fisik bahwa rel dan kemajuan selalu berdiri di atas tenaga yang dieksploitasi."
    },
    {
      id: "iron-council-train",
      name: "Kereta Iron Council",
      faction: "iron-council",
      importance: 21,
      role: "Komune berjalan & simbol utopia bergerak",
      status: "Terbekukan dalam waktu di ambang kepulangan",
      summary: "Lokomotif dan gerbong curian yang terus membongkar serta memasang relnya sendiri sambil melintasi benua.",
      arc: "Dari alat mogok dan pelarian menjadi mitos politik sekaligus arena perpecahan internal."
    }
  ],
  links: [
    { source: "judah", target: "cutter", type: "Masa Lalu & Balas Dendam", detail: "Hubungan cinta masa lalu yang berubah menjadi misi pembunuhan lintas benua." },
    { source: "judah", target: "iron-council-train", type: "Penyusupan & Klimaks", detail: "Judah menaiki kereta dan akhirnya memanipulasi waktu di sekitarnya." },
    { source: "cutter", target: "iron-council-train", type: "Pendiri & Pemimpin", detail: "Cutter mengarahkan arah politik dan survival komune di atas rel." },
    { source: "judah", target: "quarabin", type: "Lintas Medan", detail: "Interaksi di jalur berbahaya di luar batas kota." },
    { source: "judah", target: "tecton", type: "Warisan Golem", detail: "Keahlian golemancy Judah beresonansi dengan sejarah pembangunan jalur." },
    { source: "ann-k", target: "ori", type: "Jaringan Bawah Tanah", detail: "Ann-K mengandalkan Ori sebagai kurir dan pengamat di berbagai distrik." },
    { source: "ann-k", target: "spiral-jena", type: "Aliansi Perlawanan", detail: "Kolaborasi taktis antara agitasi politik dan aksi milisi." },
    { source: "ann-k", target: "uzman", type: "Koordinasi Sel", detail: "Menjaga keberlangsungan sel perlawanan di tengah razia." },
    { source: "ann-k", target: "torque", type: "Solidaritas Remade", detail: "Menyatukan tuntutan buruh kota dengan pembebasan para remade." },
    { source: "ann-k", target: "iron-council-train", type: "Harapan & Simbol", detail: "Mitos kepulangan Iron Council mengobarkan semangat perlawanan di kota." },
    { source: "ori", target: "spiral-jena", type: "Kontak Lapangan", detail: "Pertukaran informasi di tengah eskalasi konflik jalanan." },
    { source: "trupp", target: "ann-k", type: "Konfrontasi Negara", detail: "Operasi militer Trupp secara langsung memburu jaringan Ann-K." },
    { source: "trupp", target: "ori", type: "Pengawasan & Represi", detail: "Aparat menekan ruang gerak kurir dan warga di distrik rawan." },
    { source: "trupp", target: "pocket", type: "Komando & Intelijen", detail: "Pemanfaatan informan untuk memecah belah oposisi." },
    { source: "pocket", target: "ann-k", type: "Infiltrasi", detail: "Ancaman pengkhianatan dan disinformasi di dalam gerakan." },
    { source: "nina-allan", target: "trupp", type: "Legitimasi Kekuasaan", detail: "Rezim kota menopang ketertiban lewat komando militer." },
    { source: "torque", target: "iron-council-train", type: "Akar Kolektif", detail: "Semangat pembebasan kaum terpinggirkan yang berakar pada pemberontakan rel." }
  ],
  timeline: [
    {
      id: "tl-1",
      part: "Latar Sejarah",
      period: "Masa Pembangunan Rel",
      title: "Pembantaian Pekerja & Lahirnya Iron Council",
      desc: "Pemberontakan para pembangun jalur kereta berujung pada pembajakan lokomotif dan lahirnya komune berjalan yang terus membangun relnya sendiri.",
      characters: ["cutter", "iron-council-train", "tecton"]
    },
    {
      id: "tl-2",
      part: "Awal Novel",
      period: "Perjalanan Lintas Benua",
      title: "Pengejaran Judah & Intrik di New Crobuzon",
      desc: "Judah menyusuri wilayah liar menuju Iron Council, sementara di kota Ann-K, Ori, dan para remade menghadapi represi rezim.",
      characters: ["judah", "quarabin", "ann-k", "ori", "trupp"]
    },
    {
      id: "tl-3",
      part: "Eskalasi",
      period: "Ketegangan Kota",
      title: "Radikalisasi, Spionase & Bentrokan Distrik",
      desc: "Tekanan militer Trupp dan manuver Pocket memicu perdebatan taktik di kalangan Spiral Jena, Uzman, Torque, dan Ann-K.",
      characters: ["ann-k", "ori", "spiral-jena", "uzman", "torque", "pocket", "nina-allan"]
    },
    {
      id: "tl-4",
      part: "Klimaks",
      period: "Pertemuan di Kereta",
      title: "Konfrontasi Judah & Cutter",
      desc: "Judah tiba di Iron Council dan menghadapi Cutter dalam bentrokan yang memadukan dendam pribadi dengan nasib kolektif kereta.",
      characters: ["judah", "cutter", "iron-council-train"]
    },
    {
      id: "tl-5",
      part: "Akhir Novel",
      period: "Ambang Kepulangan",
      title: "Pembekuan Waktu Iron Council",
      desc: "Dengan sihir golemancy-nya, Judah menghentikan kereta dalam satu momen abadi—menjadikannya monumen harapan sekaligus kebuntuan sejarah.",
      characters: ["judah", "iron-council-train", "tecton", "ann-k"]
    }
  ]
};
