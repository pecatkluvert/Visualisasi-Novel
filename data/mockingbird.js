window.NOVEL_DATA = {
  meta: {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    year: "1960",
    subtitle: "Visualisasi relasi {count} tokoh & alur peristiwa di Maycomb, Alabama",
    timelineIntro:
      "Urutan peristiwa utama di Maycomb, Alabama (1933–1935). Klik salah satu peristiwa untuk menyorot tokoh-tokoh yang terlibat langsung di peta jaringan.",
    defaultNodeId: "scout",
    coreFactionId: "keluarga-finch",
    accentColor: "#d97706"
  },
  factions: [
    { id: "keluarga-finch", label: "Keluarga Finch & Rumah", color: "#e07a5f" },
    { id: "keluarga-radley", label: "Keluarga Radley", color: "#c084fc" },
    { id: "hukum-sidang", label: "Hukum & Persidangan", color: "#60a5fa" },
    { id: "komunitas-kulit-hitam", label: "Komunitas Tom Robinson", color: "#81b29a" },
    { id: "keluarga-ewells", label: "Keluarga Ewell", color: "#ef4444" },
    { id: "warga-maycomb", label: "Warga & Sekolah Maycomb", color: "#f2cc8f" }
  ],
  nodes: [
    {
      id: "scout",
      name: "Jean Louise 'Scout' Finch",
      faction: "keluarga-finch",
      importance: 24,
      role: "Narator & putri bungsu Atticus (6–9 tahun)",
      status: "Tumbuh menjadi lebih empatik & dewasa",
      summary: "Gadis tomboi yang cerdas, kritis, dan menjadi mata kita dalam melihat prasangka sosial di kota kecil Maycomb, Alabama.",
      arc: "Berawal dari anak yang mudah terpancing berkelahi dan takut pada Boo Radley, Scout belajar memahami sudut pandang orang lain ('masuk ke dalam kulit mereka') hingga mampu berdiri tenang di depan Boo di akhir cerita."
    },
    {
      id: "atticus",
      name: "Atticus Finch",
      faction: "keluarga-finch",
      importance: 23,
      role: "Pengacara & ayah Scout dan Jem",
      status: "Tetap berpegang pada prinsip keadilan",
      summary: "Sosok ayah yang tenang, rasional, dan bermoral tinggi; ditunjuk pengadilan untuk membela Tom Robinson di tengah tekanan rasis kota.",
      arc: "Meski kalah di ruang sidang karena prasangka juri, integritas Atticus mengguncang kesadaran banyak warga Maycomb dan menjadi kompas moral utama bagi anak-anaknya."
    },
    {
      id: "jem",
      name: "Jeremy 'Jem' Finch",
      faction: "keluarga-finch",
      importance: 19,
      role: "Kakak laki-laki Scout (10–13 tahun)",
      status: "Patah lengan akibat serangan Bob Ewell",
      summary: "Anak yang sangat mengagumi ayahnya dan awalnya percaya bahwa sistem hukum di Maycomb selalu adil.",
      arc: "Vonis bersalah terhadap Tom Robinson menghancurkan idealisme masa kecilnya. Melalui rasa sakit dan kekecewaan, ia beranjak dewasa dan melindungi Scout pada malam Halloween."
    },
    {
      id: "calpurnia",
      name: "Calpurnia",
      faction: "keluarga-finch",
      importance: 16,
      role: "Pengurus rumah tangga keluarga Finch",
      status: "Tetap menjadi figur ibu di rumah Finch",
      summary: "Perempuan kulit hitam yang tegas, cerdas, dan mengasuh Scout serta Jem sejak ibu mereka meninggal.",
      arc: "Menjadi jembatan antara dunia keluarga Finch dan komunitas kulit hitam Maycomb ketika membawa anak-anak ke Gereja First Purchase."
    },
    {
      id: "alexandra",
      name: "Bibi Alexandra",
      faction: "keluarga-finch",
      importance: 14,
      role: "Adik perempuan Atticus",
      status: "Tinggal di rumah Finch",
      summary: "Sangat menjunjung tradisi, nama baik keluarga Finch, dan peran sosial tradisional perempuan Selatan.",
      arc: "Awalnya kaku dan mengkritik pola asuh Atticus, tetapi perlahan menunjukkan empati dan kepedulian mendalam terhadap keselamatan keluarga saat krisis memuncak."
    },
    {
      id: "dill",
      name: "Charles Baker 'Dill' Harris",
      faction: "keluarga-finch",
      importance: 15,
      role: "Sahabat musim panas Scout & Jem",
      status: "Kembali ke Meridian setelah liburan",
      summary: "Anak penuh imajinasi yang terobsesi memancing Boo Radley keluar rumah.",
      arc: "Di ruang sidang, Dill menangis melihat cara jaksa memperlakukan Tom Robinson secara merendahkan, memperlihatkan kepekaan moral seorang anak."
    },
    {
      id: "boo",
      name: "Arthur 'Boo' Radley",
      faction: "keluarga-radley",
      importance: 18,
      role: "Tetangga penyendiri yang disalahpahami",
      status: "Menyelamatkan Scout dan Jem",
      summary: "Pria yang hidup terisolasi di rumah Radley dan menjadi bahan cerita menyeramkan anak-anak Maycomb.",
      arc: "Diam-diam meninggalkan hadiah di lubang pohon, menyelimuti Scout saat kebakaran, dan akhirnya keluar rumah untuk menyelamatkan nyawa Scout dan Jem dari Bob Ewell."
    },
    {
      id: "nathan",
      name: "Nathan Radley",
      faction: "keluarga-radley",
      importance: 12,
      role: "Kakak Boo Radley",
      status: "Mengisolasi Boo di rumah",
      summary: "Pria keras yang mengambil alih kontrol atas rumah Radley setelah ayah mereka meninggal.",
      arc: "Menyemen lubang pohon tempat Boo biasa meninggalkan hadiah kecil untuk Scout dan Jem dengan alasan pohon itu sekarat."
    },
    {
      id: "tom",
      name: "Tom Robinson",
      faction: "komunitas-kulit-hitam",
      importance: 20,
      role: "Terdakwa kasus penyerangan Mayella",
      status: "Tewas ditembak saat mencoba kabur dari penjara",
      summary: "Pekerja keras kulit hitam berhati baik yang dituduh secara palsu menyerang Mayella Ewell; simbol 'burung mockingbird'.",
      arc: "Meski bukti kuat menunjukkan ia tidak bersalah, juri tetap memvonisnya bersalah. Kehilangan harapan pada banding, ia ditembak mati saat berusaha melarikan diri."
    },
    {
      id: "helen",
      name: "Helen Robinson",
      faction: "komunitas-kulit-hitam",
      importance: 13,
      role: "Istri Tom Robinson",
      status: "Hidup tertekan setelah kematian Tom",
      summary: "Istri setia yang harus menanggung beban ekonomi dan pelecehan dari Bob Ewell setelah suaminya ditahan.",
      arc: "Dibantu oleh Pendeta Sykes dan diberi pekerjaan oleh Link Deas di tengah keterpurukan keluarganya."
    },
    {
      id: "sykes",
      name: "Pendeta Sykes",
      faction: "komunitas-kulit-hitam",
      importance: 13,
      role: "Pemimpin Gereja First Purchase",
      status: "Aktif menggalang solidaritas jemaat",
      summary: "Pemimpin komunitas kulit hitam yang tenang, bijaksana, dan dihormati.",
      arc: "Mengumpulkan donasi bagi Helen Robinson dan memberi tempat bagi Scout, Jem, dan Dill di balkon ruang sidang."
    },
    {
      id: "link",
      name: "Link Deas",
      faction: "komunitas-kulit-hitam",
      importance: 12,
      role: "Majikan Tom Robinson",
      status: "Membela keluarga Robinson",
      summary: "Warga kulit putih yang berani menyuarakan kebenaran tentang karakter Tom di ruang sidang.",
      arc: "Mempekerjakan Helen setelah penahanan Tom dan dengan tegas mengusir Bob Ewell yang mengganggu Helen."
    },
    {
      id: "bob",
      name: "Bob Ewell",
      faction: "keluarga-ewells",
      importance: 19,
      role: "Ayah Mayella & antagonis utama",
      status: "Tewas dalam perkelahian di hutan",
      summary: "Pria pemarah, pemabuk, dan penuh prasangka yang menuduh Tom Robinson untuk menutupi kekerasan terhadap putrinya.",
      arc: "Meski menang di sidang, harga dirinya hancur karena kebohongannya terbongkar oleh Atticus. Ia membalas dendam dengan menyerang Scout dan Jem pada malam Halloween."
    },
    {
      id: "mayella",
      name: "Mayella Ewell",
      faction: "keluarga-ewells",
      importance: 16,
      role: "Putri sulung Bob Ewell (19 tahun)",
      status: "Korban isolasi & kekerasan ayahnya",
      summary: "Perempuan muda kesepian yang merawat adik-adiknya sendiri di tengah kemiskinan ekstrem.",
      arc: "Merayu Tom karena kesepian, lalu berbohong di pengadilan demi takut akan amarah ayahnya sendiri."
    },
    {
      id: "burris",
      name: "Burris Ewell",
      faction: "keluarga-ewells",
      importance: 10,
      role: "Anak Bob Ewell",
      status: "Hanya masuk sekolah sehari setahun",
      summary: "Adik Mayella yang mencerminkan pola ketidakdisiplinan dan sikap kasar keluarga Ewell.",
      arc: "Membuat Miss Caroline menangis pada hari pertama sekolah karena menolak aturan kebersihan."
    },
    {
      id: "judge-taylor",
      name: "Hakim John Taylor",
      faction: "hukum-sidang",
      importance: 14,
      role: "Hakim ketua persidangan Tom",
      status: "Menunjuk Atticus sebagai pembela",
      summary: "Hakim tua yang tampak santai tetapi sebenarnya sangat cermat dan berpikiran adil.",
      arc: "Sengaja menunjuk Atticus agar Tom mendapatkan pembelaan terbaik yang mungkin dilakukan di Maycomb."
    },
    {
      id: "heck-tate",
      name: "Sheriff Heck Tate",
      faction: "hukum-sidang",
      importance: 15,
      role: "Kepala polisi Maycomb County",
      status: "Menyembunyikan peran Boo demi melindunginya",
      summary: "Penegak hukum yang realistis dan menghormati integritas Atticus.",
      arc: "Di akhir cerita, ia memutuskan melaporkan kematian Bob Ewell sebagai kecelakaan jatuh ke pisau sendiri agar Boo Radley tidak diseret ke sorotan publik."
    },
    {
      id: "gilmer",
      name: "Horace Gilmer",
      faction: "hukum-sidang",
      importance: 12,
      role: "Jaksa penuntut umum",
      status: "Berhasil meyakinkan juri lewat prasangka",
      summary: "Jaksa dari Abbottsville yang memanfaatkan bias rasial juri untuk menekan Tom Robinson.",
      arc: "Pertanyaannya yang merendahkan Tom di kursi saksi membuat Dill menangis dan harus keluar ruangan."
    },
    {
      id: "underwood",
      name: "Braxton Underwood",
      faction: "hukum-sidang",
      importance: 12,
      role: "Pemilik koran The Maycomb Tribune",
      status: "Menulis kecaman atas kematian Tom",
      summary: "Pria sinis yang awalnya tampak menjaga jarak, tetapi diam-diam melindungi Atticus.",
      arc: "Berjaga di jendela dengan senapan saat gerombolan mendatangi penjara, lalu menulis editorial yang menyamakan kematian Tom dengan pembunuhan burung penyanyi."
    },
    {
      id: "dolphus",
      name: "Dolphus Raymond",
      faction: "warga-maycomb",
      importance: 12,
      role: "Warga kaya yang hidup di luar norma",
      status: "Hidup bersama pasangan kulit hitam",
      summary: "Berpura-pura mabuk dengan botol berisi minuman soda agar warga Maycomb lebih mudah memaklumi gaya hidupnya.",
      arc: "Mengajak Dill dan Scout berbincang di luar gedung pengadilan tentang betapa kejamnya dunia orang dewasa."
    },
    {
      id: "maudie",
      name: "Miss Maudie Atkinson",
      faction: "warga-maycomb",
      importance: 15,
      role: "Tetangga ramah & sahabat Scout",
      status: "Rumahnya terbakar lalu dibangun lagi",
      summary: "Perempuan berpikiran terbuka yang mencintai kebunnya dan menjadi teladan bagi Scout.",
      arc: "Menjelaskan filosofi 'dosa membunuh mockingbird' serta menyadarkan Jem bahwa tidak semua warga Maycomb tinggal diam saat sidang Tom."
    },
    {
      id: "dubose",
      name: "Mrs. Henry Lafayette Dubose",
      faction: "warga-maycomb",
      importance: 13,
      role: "Tetangga tua yang galak",
      status: "Wafat dengan bebas dari morfin",
      summary: "Perempuan tua pemarah yang sering menghina Atticus dan anak-anaknya.",
      arc: "Atticus menggunakannya untuk mengajarkan Jem arti keberanian sejati: tetap berjuang meski tahu kemungkinan kalah, karena ia berhenti dari morfin sebelum meninggal."
    },
    {
      id: "caroline",
      name: "Miss Caroline Fisher",
      faction: "warga-maycomb",
      importance: 11,
      role: "Guru kelas 1 Scout",
      status: "Kesulitan memahami adat Maycomb",
      summary: "Guru muda yang kaku pada teori pendidikan modern dan asing dengan kehidupan kota kecil.",
      arc: "Memarahi Scout karena sudah bisa membaca dan berselisih dengan Walter Cunningham serta Burris Ewell."
    },
    {
      id: "walter",
      name: "Walter Cunningham Sr. & Jr.",
      faction: "warga-maycomb",
      importance: 13,
      role: "Keluarga petani miskin namun terhormat",
      status: "Mengurungkan niat mengeroyok Atticus",
      summary: "Mewakili warga miskin Maycomb yang menolak menerima sesuatu tanpa bisa membalas.",
      arc: "Walter Sr. ikut dalam gerombolan yang mengepung penjara, tetapi tersadar dan bubar setelah Scout menyapanya dengan tulus di depan umum."
    }
  ],
  links: [
    { source: "scout", target: "atticus", type: "Ayah & Anak", detail: "Atticus menjadi pembimbing moral utama Scout sepanjang novel." },
    { source: "scout", target: "jem", type: "Kakak-Adik", detail: "Hubungan erat yang selalu saling menjaga dari awal hingga malam Halloween." },
    { source: "scout", target: "calpurnia", type: "Pengasuh", detail: "Calpurnia mendidik Scout soal sopan santun dan dunia di luar rumahnya." },
    { source: "scout", target: "dill", type: "Sahabat", detail: "Bermain bersama setiap musim panas dan sama-sama penasaran pada Boo Radley." },
    { source: "scout", target: "boo", type: "Penyelamat", detail: "Boo menyelamatkan Scout dan Jem dari serangan Bob Ewell." },
    { source: "scout", target: "maudie", type: "Mentor", detail: "Miss Maudie menjadi panutan perempuan yang jujur dan berani bagi Scout." },
    { source: "scout", target: "alexandra", type: "Bibi", detail: "Sering berselisih soal sikap 'keperempuanan', namun akhirnya saling menghargai." },
    { source: "scout", target: "caroline", type: "Murid & Guru", detail: "Bersitegang pada hari pertama sekolah karena metode membaca." },
    { source: "scout", target: "walter", type: "Teman & Tetangga", detail: "Sapaan polos Scout kepada Walter Sr. berhasil membubarkan gerombolan di penjara." },
    { source: "atticus", target: "jem", type: "Ayah & Anak", detail: "Atticus membimbing Jem menghadapi kekecewaan atas vonis tidak adil." },
    { source: "atticus", target: "tom", type: "Pengacara & Klien", detail: "Atticus membela Tom sepenuh hati meski sadar peluang menangnya sangat kecil." },
    { source: "atticus", target: "bob", type: "Lawan Utama", detail: "Atticus membongkar kebohongan Bob di sidang, memicu dendam Bob." },
    { source: "atticus", target: "judge-taylor", type: "Penunjukan", detail: "Hakim Taylor menunjuk Atticus untuk membela Tom Robinson." },
    { source: "atticus", target: "heck-tate", type: "Rekan", detail: "Berdebat soal bagaimana melaporkan kematian Bob Ewell demi melindungi Boo." },
    { source: "atticus", target: "underwood", type: "Pendukung", detail: "Underwood diam-diam menjaga Atticus dari jendela saat pengepungan penjara." },
    { source: "atticus", target: "alexandra", type: "Kakak-Adik", detail: "Berbeda pandangan soal citra keluarga namun tetap bersatu menghadapi ancaman." },
    { source: "atticus", target: "dubose", type: "Tetangga", detail: "Atticus menghormati keberanian Mrs. Dubose lepas dari kecanduan morfin." },
    { source: "jem", target: "boo", type: "Misteri & Penyelamat", detail: "Jem menemukan hadiah-hadiah kecil dari Boo sebelum akhirnya diselamatkan olehnya." },
    { source: "jem", target: "dubose", type: "Pelajaran Hidup", detail: "Dihukum membacakan buku untuk Mrs. Dubose setelah merusak bunganya." },
    { source: "jem", target: "dill", type: "Sahabat", detail: "Rekan petualangan musim panas menyelidiki rumah Radley." },
    { source: "calpurnia", target: "sykes", type: "Komunitas", detail: "Sama-sama bagian dari Gereja First Purchase." },
    { source: "boo", target: "nathan", type: "Kakak-Adik", detail: "Nathan mengurung Boo dan menyemen lubang pohon hadiahnya." },
    { source: "tom", target: "helen", type: "Pasangan", detail: "Suami-istri yang terpisah oleh tuduhan palsu dan kematian Tom." },
    { source: "tom", target: "mayella", type: "Terdakwa & Pelapor", detail: "Tom menolong Mayella tanpa pamrih, namun justru dituduh menyerangnya." },
    { source: "tom", target: "link", type: "Karyawan", detail: "Link Deas menjadi majikan sekaligus pembela karakter Tom." },
    { source: "tom", target: "gilmer", type: "Terdakwa & Jaksa", detail: "Gilmer menekan Tom di kursi saksi menggunakan prasangka rasial." },
    { source: "helen", target: "sykes", type: "Dukungan", detail: "Pendeta Sykes menggalang dana untuk membantu Helen dan anak-anaknya." },
    { source: "helen", target: "link", type: "Karyawan", detail: "Link mempekerjakan Helen dan melindunginya dari teror Bob Ewell." },
    { source: "bob", target: "mayella", type: "Ayah & Anak", detail: "Bob diduga melakukan kekerasan pada Mayella dan memaksanya berbohong di sidang." },
    { source: "bob", target: "burris", type: "Ayah & Anak", detail: "Burris mencerminkan pola hidup keras keluarga Ewell." },
    { source: "bob", target: "jem", type: "Pelaku & Korban", detail: "Bob menyerang Jem dan Scout dalam kegelapan malam Halloween." },
    { source: "bob", target: "boo", type: "Konflik Akhir", detail: "Bob tewas saat berusaha menyerang anak-anak dan dihadang Boo." },
    { source: "dill", target: "dolphus", type: "Pertemuan", detail: "Dolphus menghibur Dill yang menangis akibat jalannya persidangan." }
  ],
  timeline: [
    {
      id: "tl-1",
      part: "Bagian 1",
      period: "Musim Panas 1933",
      title: "Pertemuan dengan Dill & Misteri Boo Radley",
      desc: "Dill datang ke Maycomb dan bersama Scout serta Jem mulai mengintip rumah Radley karena penasaran pada legenda Boo Radley.",
      characters: ["scout", "jem", "dill", "boo"]
    },
    {
      id: "tl-2",
      part: "Bagian 1",
      period: "Musim Gugur 1933",
      title: "Hari Pertama Sekolah Scout",
      desc: "Scout berselisih dengan guru baru Miss Caroline soal kemampuan membacanya, sementara Walter Cunningham dan Burris Ewell menunjukkan kelas sosial Maycomb.",
      characters: ["scout", "caroline", "walter", "burris"]
    },
    {
      id: "tl-3",
      part: "Bagian 1",
      period: "1933–1934",
      title: "Hadiah di Lubang Pohon & Kebakaran Rumah",
      desc: "Scout dan Jem menemukan hadiah misterius di pohon depan rumah Radley sebelum Nathan menyemennya. Saat rumah Miss Maudie terbakar, Boo diam-diam menyelimuti Scout.",
      characters: ["scout", "jem", "boo", "nathan", "maudie"]
    },
    {
      id: "tl-4",
      part: "Bagian 1",
      period: "Musim Dingin 1934",
      title: "Atticus Membela Tom & Anjing Gila",
      desc: "Atticus ditunjuk membela Tom Robinson dan mulai diejek warga. Ia juga menembak anjing gila (Tim Johnson) dengan satu tembakan, menunjukkan sisi tak terduganya.",
      characters: ["atticus", "tom", "judge-taylor", "scout", "jem", "heck-tate"]
    },
    {
      id: "tl-5",
      part: "Bagian 1",
      period: "Musim Semi 1935",
      title: "Pelajaran Keberanian dari Mrs. Dubose",
      desc: "Jem merusak bunga kamelia Mrs. Dubose karena marah mendengar hinaan terhadap Atticus. Ia dihukum membacakan buku, hingga tahu Mrs. Dubose berjuang lepas dari morfin.",
      characters: ["jem", "dubose", "atticus", "scout"]
    },
    {
      id: "tl-6",
      part: "Bagian 2",
      period: "Musim Panas 1935",
      title: "Gereja First Purchase & Kedatangan Bibi Alexandra",
      desc: "Calpurnia mengajak Scout dan Jem ke gereja komunitas kulit hitam saat Atticus pergi. Bibi Alexandra lalu pindah untuk mengawasi 'nama baik' keluarga Finch.",
      characters: ["calpurnia", "sykes", "helen", "alexandra", "scout", "atticus"]
    },
    {
      id: "tl-7",
      part: "Bagian 2",
      period: "Musim Panas 1935",
      title: "Pengepungan di Depan Penjara",
      desc: "Gerombolan bersenjata mendatangi penjara tempat Tom ditahan. Ketegangan reda setelah Scout mengenali dan menyapa Walter Cunningham Sr. dengan tulus.",
      characters: ["atticus", "scout", "jem", "dill", "walter", "underwood", "tom"]
    },
    {
      id: "tl-8",
      part: "Bagian 2",
      period: "Musim Panas 1935",
      title: "Persidangan Tom Robinson",
      desc: "Atticus membuktikan bahwa luka Mayella berasal dari tangan kiri (ciri Bob Ewell), sementara lengan kiri Tom cacat. Meski begitu, juri tetap memvonis Tom bersalah.",
      characters: ["atticus", "tom", "bob", "mayella", "gilmer", "judge-taylor", "link", "dolphus"]
    },
    {
      id: "tl-9",
      part: "Bagian 2",
      period: "Akhir Musim Panas 1935",
      title: "Kematian Tom Robinson",
      desc: "Kehilangan harapan akan keadilan, Tom ditembak mati saat berusaha kabur dari penjara. Braxton Underwood mengecamnya dalam editorial koran.",
      characters: ["tom", "helen", "atticus", "underwood", "link"]
    },
    {
      id: "tl-10",
      part: "Bagian 2",
      period: "Halloween 1935",
      title: "Serangan Bob Ewell & Penyelamatan Boo",
      desc: "Bob menyerang Scout dan Jem sepulang pesta Halloween. Boo keluar dari rumahnya untuk menyelamatkan mereka; Bob tewas, dan Sheriff Tate melindunginya dari sorotan hukum.",
      characters: ["scout", "jem", "bob", "boo", "heck-tate", "atticus"]
    }
  ]
};
```[cite: 6]
