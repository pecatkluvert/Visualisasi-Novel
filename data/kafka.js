window.NOVEL_DATA = {
  meta: {
    title: "Kafka on the Shore",
    author: "Haruki Murakami",
    year: "2002",
    subtitle: "Visualisasi relasi {count} tokoh & dua alur paralel",
    timelineIntro:
      "Novel ini terbagi menjadi dua alur paralel (bab ganjil mengikuti Kafka, bab genap mengikuti Nakata) yang perlahan saling terhubung di Takamatsu. Klik salah satu peristiwa untuk menyorot tokoh-tokoh yang terlibat di peta jaringan.",
    defaultNodeId: "kafka",
    coreFactionId: "jalur-kafka",
    accentColor: "#38bdf8"
  },
  factions: [
    { id: "jalur-kafka", label: "Jalur Kafka Tamura", color: "#38bdf8" },
    { id: "perpustakaan-komura", label: "Perpustakaan Komura", color: "#a78bfa" },
    { id: "jalur-nakata", label: "Jalur Satoru Nakata", color: "#34d399" },
    { id: "alam-metafisik", label: "Manifestasi & Metafisik", color: "#f472b6" },
    { id: "masa-lalu-tokyo", label: "Masa Lalu & Tokyo", color: "#f59e0b" }
  ],
  nodes: [
    {
      id: "kafka",
      name: "Kafka Tamura",
      faction: "jalur-kafka",
      importance: 24,
      role: "Remaja 15 tahun & protagonis alur ganjil",
      status: "Kembali ke Tokyo untuk memulai hidup baru",
      summary: "Remaja pendiam dan terobsesi menjadi 'remaja 15 tahun terkuat di dunia' yang kabur dari rumah di Tokyo untuk menghindari ramalan Oedipus ayahnya.",
      arc: "Perjalanannya ke Takamatsu mempertemukannya dengan Oshima, Miss Saeki, dan Sakura. Setelah memasuki dunia limbo di dalam hutan, ia berdamai dengan masa lalunya dan memilih kembali ke dunia nyata."
    },
    {
      id: "crow",
      name: "Anak Bernama Gagak (Crow)",
      faction: "jalur-kafka",
      importance: 16,
      role: "Alter ego / suara batin Kafka",
      status: "Selalu menyertai kesadaran Kafka",
      summary: "Sosok bayangan yang sering menasihati Kafka agar tetap kuat menghadapi badai pasir metaforis. Kata 'Kafka' sendiri berarti burung gagak dalam bahasa Ceko.",
      arc: "Muncul di momen-momen kritis saat Kafka ragu, termasuk menyerang Johnnie Walker di alam bawah sadar."
    },
    {
      id: "sakura",
      name: "Sakura",
      faction: "jalur-kafka",
      importance: 15,
      role: "Penata rambut muda yang ditemui Kafka di bus",
      status: "Menjadi tempat bersandar Kafka",
      summary: "Perempuan ceria berusia awal 20-an yang ditemui Kafka dalam perjalanan menuju Takamatsu dan diduga secara simbolis mungkin adalah kakak perempuannya.",
      arc: "Menawarkan bantuan, tempat menginap sementara, dan kehangatan manusiawi bagi Kafka saat ia tersesat."
    },
    {
      id: "koichi",
      name: "Koichi Tamura",
      faction: "masa-lalu-tokyo",
      importance: 18,
      role: "Ayah Kafka & pematung terkenal",
      status: "Ditemukan tewas di Tokyo",
      summary: "Pematung dingin dan eksentrik yang melontarkan ramalan bahwa Kafka akan membunuh ayahnya serta berhubungan dengan ibu dan kakaknya.",
      arc: "Ditemukan tewas dibunuh secara misterius di waktu yang bertepatan dengan malam ketika Kafka terbangun bersimbah darah di Takamatsu."
    },
    {
      id: "oshima",
      name: "Oshima",
      faction: "perpustakaan-komura",
      importance: 20,
      role: "Pustakawan di Perpustakaan Komura",
      status: "Mentor & pelindung utama Kafka",
      summary: "Pria transgender penderita hemofilia yang sangat cerdas, tenang, dan gemar berdiskusi tentang sastra serta mitologi Yunani.",
      arc: "Menjadi teman terdekat Kafka, melindunginya dari kejaran polisi dengan menyembunyikannya di kabin pegunungan, serta membimbingnya memahami batas antara realitas dan metafora."
    },
    {
      id: "saeki",
      name: "Miss Saeki",
      faction: "perpustakaan-komura",
      importance: 22,
      role: "Kepala Perpustakaan Komura",
      status: "Meninggal dengan tenang setelah berdamai",
      summary: "Perempuan anggun dan misterius yang di masa muda menyanyikan lagu populer 'Kafka on the Shore'. Ia hidup dengan setengah bayangannya yang hilang.",
      arc: "Menjadi figur yang sangat dekat dengan Kafka sekaligus diduga kuat terkait dengan ibu kandungnya. Ia meminta Nakata membakar catatan pribadi sebelum berpulang."
    },
    {
      id: "saeki-muda",
      name: "Roh Miss Saeki (15 Tahun)",
      faction: "perpustakaan-komura",
      importance: 13,
      role: "Wujud masa lalu Miss Saeki",
      status: "Terikat pada kenangan cinta pertamanya",
      summary: "Manifestasi muda Miss Saeki yang muncul di kamar Kafka setiap malam untuk memandangi lukisan 'Kafka on the Shore'.",
      arc: "Melambangkan trauma dan kenangan Miss Saeki yang membeku di masa remaja."
    },
    {
      id: "nakata",
      name: "Satoru Nakata",
      faction: "jalur-nakata",
      importance: 24,
      role: "Pria tua polos & protagonis alur genap",
      status: "Meninggal dengan tenang di Takamatsu",
      summary: "Pria lansia buta huruf yang kehilangan kecerdasan akademisnya akibat insiden misterius di bukit saat Perang Dunia II, namun mendapat kemampuan berbicara dengan kucing.",
      arc: "Melakukan perjalanan ke barat menuju Takamatsu mengikuti panggilan takdir tanpa benar-benar tahu alasannya. Ia membuka dan membantu menutup 'Batu Pintu Masuk'."
    },
    {
      id: "hoshino",
      name: "Hoshino",
      faction: "jalur-nakata",
      importance: 20,
      role: "Sopir truk yang menjadi pendamping Nakata",
      status: "Menutup Batu Pintu Masuk & melanjutkan hidup",
      summary: "Sopir truk sederhana yang awalnya apatis dan hidup tanpa arah, lalu tergerak membantu Nakata dalam perjalanannya.",
      arc: "Melalui persahabatannya dengan Nakata, Hoshino berubah menjadi sosok yang penuh empati, mencintai musik klasik, dan akhirnya berani menutup Batu Pintu Masuk."
    },
    {
      id: "goma",
      name: "Goma",
      faction: "jalur-nakata",
      importance: 11,
      role: "Kucing hitam-putih yang hilang",
      status: "Ditemukan kembali oleh Nakata",
      summary: "Kucing peliharaan yang diminta dicari oleh pemiliknya di lingkungan Nakata.",
      arc: "Pencarian Goma menjadi pemicu awal perjalanan Nakata menuju rumah Johnnie Walker."
    },
    {
      id: "kawamura",
      name: "Kawamura & Toro",
      faction: "jalur-nakata",
      importance: 11,
      role: "Kucing-kucing informan di Tokyo",
      status: "Membantu Nakata melacak Goma",
      summary: "Kucing-kucing tetangga yang memberi petunjuk kepada Nakata mengenai sosok pria bertopi yang menculik kucing.",
      arc: "Memperlihatkan bagaimana Nakata berinteraksi alami dengan dunia hewan."
    },
    {
      id: "johnnie-walker",
      name: "Johnnie Walker",
      faction: "alam-metafisik",
      importance: 18,
      role: "Penculik kucing & manifestasi Koichi Tamura",
      status: "Tewas ditikam oleh Nakata",
      summary: "Sosok kejam yang berpakaian seperti maskot wiski dan mengumpulkan jiwa kucing untuk membuat seruling magis.",
      arc: "Mendesak Nakata untuk menghentikannya, yang berujung pada kematian Koichi Tamura di dunia nyata pada waktu bersamaan."
    },
    {
      id: "colonel-sanders",
      name: "Colonel Sanders",
      faction: "alam-metafisik",
      importance: 16,
      role: "Konsep metafisik berwujud maskot restoran",
      status: "Membantu Hoshino menemukan Batu Pintu Masuk",
      summary: "Entitas abstrak yang mengambil wujud Colonel Sanders untuk memudahkan komunikasi dengan manusia.",
      arc: "Mengarahkan Hoshino dan Nakata menuju Batu Pintu Masuk di Takamatsu."
    },
    {
      id: "entrance-stone",
      name: "Batu Pintu Masuk",
      faction: "alam-metafisik",
      importance: 14,
      role: "Objek metafisik penghubung dua dunia",
      status: "Kembali ditutup oleh Hoshino",
      summary: "Batu keramat yang berfungsi sebagai gerbang antara dunia nyata dan dunia limbo tempat kenangan berhenti.",
      arc: "Dibuka oleh Nakata dan harus ditutup kembali oleh Hoshino agar keseimbangan dunia pulih."
    },
    {
      id: "setsuko",
      name: "Setsuko Okamochi",
      faction: "masa-lalu-tokyo",
      importance: 13,
      role: "Mantan guru sekolah dasar Nakata",
      status: "Menjelaskan masa lalu insiden Rice Bowl Hill",
      summary: "Guru muda yang memimpin karyawisata sekolah pada tahun 1944 ketika seluruh kelas Nakata mendadak pingsan secara misterius.",
      arc: "Melalui catatan dan suratnya, pembaca memahami asal-usul trauma serta kondisi unik Nakata."
    },
    {
      id: "komura-muda",
      name: "Kekasih Masa Muda Miss Saeki",
      faction: "masa-lalu-tokyo",
      importance: 12,
      role: "Cinta pertama Miss Saeki",
      status: "Tewas di masa lalu",
      summary: "Pria muda dari keluarga pemilik Perpustakaan Komura yang meninggal tragis saat berusia 20 tahun.",
      arc: "Kematiannya membuat Miss Saeki menutup diri dan menciptakan lagu 'Kafka on the Shore'."
    }
  ],
  links: [
    { source: "kafka", target: "crow", type: "Alter Ego", detail: "Crow adalah suara batin yang menguatkan Kafka saat menghadapi ketakutan dan ramalan." },
    { source: "kafka", target: "koichi", type: "Ayah & Anak", detail: "Kafka kabur untuk menghindari kutukan Oedipus yang dilontarkan Koichi." },
    { source: "kafka", target: "oshima", type: "Mentor & Teman", detail: "Oshima memberi tempat berlindung, pekerjaan, dan bimbingan filosofis kepada Kafka." },
    { source: "kafka", target: "saeki", type: "Keterikatan Emosional", detail: "Kafka merasa sangat terhubung dengan Miss Saeki dan menduga ia adalah ibu kandungnya." },
    { source: "kafka", target: "saeki-muda", type: "Pertemuan Malam", detail: "Kafka menyaksikan roh muda Miss Saeki memandangi lukisan di kamarnya." },
    { source: "kafka", target: "sakura", type: "Kenalan & Simbol", detail: "Sakura membantu Kafka di awal pelariannya dan terasa seperti figur kakak." },
    { source: "kafka", target: "nakata", type: "Jalur Paralel", detail: "Keduanya tidak pernah bertemu langsung, tetapi takdir mereka saling terkait melalui pembunuhan Koichi dan Batu Pintu Masuk." },
    { source: "oshima", target: "saeki", type: "Rekan Kerja", detail: "Oshima bekerja bersama Miss Saeki di Perpustakaan Komura dan sangat menghormatinya." },
    { source: "saeki", target: "saeki-muda", type: "Wujud Masa Lalu", detail: "Roh berusia 15 tahun ini adalah bagian dari kenangan Miss Saeki yang tertinggal." },
    { source: "saeki", target: "komura-muda", type: "Cinta Pertama", detail: "Kematian kekasihnya menjadi sumber kesedihan abadi Miss Saeki." },
    { source: "saeki", target: "nakata", type: "Pertemuan Takdir", detail: "Miss Saeki menyerahkan buku catatannya kepada Nakata untuk dibakar sebelum ia meninggal." },
    { source: "nakata", target: "hoshino", type: "Sahabat Perjalanan", detail: "Hoshino menemani Nakata dari jalan tol hingga akhir hayatnya di Takamatsu." },
    { source: "nakata", target: "goma", type: "Pencarian Awal", detail: "Usaha mencari Goma mengantar Nakata ke kediaman Johnnie Walker." },
    { source: "nakata", target: "kawamura", type: "Informan", detail: "Kucing-kucing di lingkungan Nakata membantunya mencari petunjuk." },
    { source: "nakata", target: "johnnie-walker", type: "Konflik Utama", detail: "Nakata menikam Johnnie Walker demi menghentikan kekejamannya terhadap kucing." },
    { source: "nakata", target: "setsuko", type: "Masa Lalu", detail: "Setsuko adalah guru yang mendampingi Nakata saat insiden tahun 1944." },
    { source: "nakata", target: "entrance-stone", type: "Pembuka", detail: "Nakata ditakdirkan untuk membuka Batu Pintu Masuk." },
    { source: "hoshino", target: "colonel-sanders", type: "Panduan", detail: "Colonel Sanders membimbing Hoshino menemukan Batu Pintu Masuk." },
    { source: "hoshino", target: "entrance-stone", type: "Penutup", detail: "Hoshino menutup Batu Pintu Masuk setelah Nakata meninggal." },
    { source: "johnnie-walker", target: "koichi", type: "Manifestasi", detail: "Kematian Johnnie Walker terjadi bersamaan dengan tewasnya Koichi Tamura." }
  ],
  timeline: [
    {
      id: "tl-1",
      part: "Masa Lalu",
      period: "1944 (Perang Dunia II)",
      title: "Insiden Bukit Rice Bowl",
      desc: "Sekelompok anak sekolah dasar, termasuk Nakata, pingsan serentak di hutan. Semuanya pulih kecuali Nakata yang kehilangan kecerdasan akademisnya namun bisa berbicara dengan kucing.",
      characters: ["nakata", "setsuko"]
    },
    {
      id: "tl-2",
      part: "Awal Novel",
      period: "Hari 1–2",
      title: "Pelarian Kafka & Pertemuan dengan Sakura",
      desc: "Tepat di ulang tahun ke-15, Kafka Tamura kabur dari Tokyo untuk menghindari ramalan ayahnya. Di bus menuju Takamatsu, ia bertemu Sakura.",
      characters: ["kafka", "crow", "koichi", "sakura"]
    },
    {
      id: "tl-3",
      part: "Jalur Genap",
      period: "Hari 2–4",
      title: "Pencarian Goma & Johnnie Walker",
      desc: "Di Tokyo, Nakata menerima tugas mencari kucing bernama Goma. Ia mengikuti petunjuk kucing lain dan berhadapan dengan Johnnie Walker, lalu menikamnya.",
      characters: ["nakata", "goma", "kawamura", "johnnie-walker", "koichi"]
    },
    {
      id: "tl-4",
      part: "Jalur Ganjil",
      period: "Hari 3–5",
      title: "Perpustakaan Komura & Terbangun Bersimbah Darah",
      desc: "Kafka mulai mengunjungi Perpustakaan Komura dan bertemu Oshima serta Miss Saeki. Malam itu, ia terbangun dengan pakaian bersimbah darah tanpa mengingat apa yang terjadi.",
      characters: ["kafka", "oshima", "saeki", "sakura"]
    },
    {
      id: "tl-5",
      part: "Jalur Genap",
      period: "Hari 5–8",
      title: "Hujan Ikan & Perjalanan Bersama Hoshino",
      desc: "Setelah hujan ikan dan lintah misterius, Nakata meninggalkan Tokyo dan menumpang truk Hoshino menuju Takamatsu.",
      characters: ["nakata", "hoshino"]
    },
    {
      id: "tl-6",
      part: "Jalur Ganjil",
      period: "Hari 6–10",
      title: "Kabin Pegunungan & Roh Miss Saeki",
      desc: "Oshima menyembunyikan Kafka di kabin hutan setelah polisi mencari Kafka terkait pembunuhan ayahnya. Di perpustakaan, Kafka mulai dekat dengan Miss Saeki dan melihat wujud mudanya.",
      characters: ["kafka", "oshima", "saeki", "saeki-muda", "komura-muda"]
    },
    {
      id: "tl-7",
      part: "Titik Temu",
      period: "Hari 11–12",
      title: "Colonel Sanders & Batu Pintu Masuk",
      desc: "Colonel Sanders muncul untuk memandu Hoshino dan Nakata menemukan Batu Pintu Masuk di sebuah kuil di Takamatsu.",
      characters: ["nakata", "hoshino", "colonel-sanders", "entrance-stone"]
    },
    {
      id: "tl-8",
      part: "Klimaks",
      period: "Hari 13–14",
      title: "Catatan Miss Saeki & Kematian Nakata",
      desc: "Nakata mengunjungi perpustakaan, bertemu Miss Saeki, dan membakar catatan hidupnya sesuai permintaannya. Setelah tugasnya selesai, Nakata dan Miss Saeki meninggal dengan tenang.",
      characters: ["nakata", "saeki", "hoshino", "oshima"]
    },
    {
      id: "tl-9",
      part: "Klimaks",
      period: "Hari 14",
      title: "Dunia Limbo di Dalam Hutan",
      desc: "Kafka masuk ke dalam hutan menuju dunia tanpa waktu tempat kenangan berhenti. Di sana ia bertemu Miss Saeki yang mendorongnya kembali ke dunia nyata.",
      characters: ["kafka", "saeki", "crow"]
    },
    {
      id: "tl-10",
      part: "Akhir Novel",
      period: "Hari 15",
      title: "Penutupan Batu & Awal Baru",
      desc: "Hoshino berhasil menutup kembali Batu Pintu Masuk. Kafka memutuskan kembali ke Tokyo untuk melanjutkan sekolah dan menghadapi masa depannya.",
      characters: ["hoshino", "entrance-stone", "kafka", "oshima"]
    }
  ]
};
```[cite: 5]
