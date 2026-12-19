export const INSTAGRAM_URL = "https://www.instagram.com/chessfourteenclub_/";
export const INSTAGRAM_HANDLE = "@chessfourteenclub_";

export type Program = {
  id: string;
  number: string;
  title: string;
  short: string;
  description: string;
  tag: string;
  icon: "spar" | "analysis" | "tournament" | "learn";
  points: string[];
  takeaway: string;
};

export const programs: Program[] = [
  {
    id: "latihan",
    number: "01",
    title: "Latihan Rutin & Sparring",
    short: "Asah insting bermain lewat praktik langsung, bukan hanya teori.",
    description:
      "Sesi bermain antaranggota untuk menguji pembukaan, membaca ancaman, dan belajar mengambil keputusan dengan tenang. Pemula dapat mulai dari posisi dasar, sementara pemain berpengalaman dapat langsung sparring.",
    tag: "Semua level",
    icon: "spar",
    points: ["Sparring antaranggota", "Evaluasi setelah partai", "Suasana kompetitif yang sehat"],
    takeaway: "Berani melangkah, siap mengevaluasi.",
  },
  {
    id: "analisis",
    number: "02",
    title: "Analisis Pertandingan",
    short: "Bedah ulang partai untuk menemukan keputusan yang mengubah permainan.",
    description:
      "Kita membuka kembali posisi penting dari sebuah partai, membandingkan alternatif langkah, lalu mencatat alasan di balik pilihan terbaik. Fokusnya bukan menyalahkan langkah buruk, tetapi memahami proses berpikirnya.",
    tag: "Review partai",
    icon: "analysis",
    points: ["Mencari turning point", "Membandingkan kandidat langkah", "Mengenali pola taktik"],
    takeaway: "Setiap kesalahan menjadi bahan belajar.",
  },
  {
    id: "turnamen",
    number: "03",
    title: "Persiapan Turnamen & Classmeet",
    short: "Simulasi pertandingan untuk melatih tempo, fokus, dan sportivitas.",
    description:
      "Persiapan menghadapi classmeet atau turnamen dengan simulasi kondisi bertanding: mengatur waktu, menjaga konsentrasi, mencatat langkah bila diperlukan, dan memahami etika sebelum serta sesudah pertandingan.",
    tag: "Match mode",
    icon: "tournament",
    points: ["Simulasi kondisi lomba", "Manajemen waktu", "Etika dan sportivitas"],
    takeaway: "Siap bertanding, tetap menghormati lawan.",
  },
  {
    id: "dasar",
    number: "04",
    title: "Kelas Dasar & Taktik",
    short: "Belum bisa bermain? Mulai dari nol tanpa perlu merasa canggung.",
    description:
      "Pengenalan aturan, fungsi setiap bidak, notasi sederhana, hingga pola taktik dan skakmat dasar. Materi disampaikan bertahap agar pemain baru punya fondasi sebelum masuk ke partai yang lebih kompleks.",
    tag: "Pemula friendly",
    icon: "learn",
    points: ["Aturan dan gerak bidak", "Pola skakmat dasar", "Puzzle taktik bertahap"],
    takeaway: "Tidak harus jago untuk mulai.",
  },
];

export const stats = [
  { value: "64", label: "petak untuk bereksperimen", note: "Satu papan, kemungkinan tanpa batas." },
  { value: "02", label: "ruang untuk berkembang", note: "Pemula dan pemain berpengalaman." },
  { value: "03", label: "bekal utama klub", note: "Strategi, fokus, dan sportivitas." },
  { value: "01", label: "komunitas untuk semua", note: "Terbuka bagi siswa SMKN 4 Banjarmasin." },
];

export const routine = [
  {
    time: "01",
    title: "Pemanasan taktis",
    text: "Puzzle singkat untuk mengaktifkan cara berpikir dan mengenali pola.",
  },
  {
    time: "02",
    title: "Main & sparring",
    text: "Praktik langsung dengan lawan yang berganti agar pengalaman makin beragam.",
  },
  {
    time: "03",
    title: "Bedah posisi",
    text: "Memilih momen penting dari partai dan mendiskusikan alternatif langkahnya.",
  },
  {
    time: "04",
    title: "Catatan langkah",
    text: "Menyimpan satu pelajaran utama untuk dibawa ke sesi berikutnya.",
  },
];

export type GalleryItem = {
  id: number;
  title: string;
  category: "Latihan" | "Strategi" | "Komunitas";
  image: string;
  alt: string;
  credit: string;
  creditUrl: string;
  size: "wide" | "tall" | "standard";
};

export const gallery: GalleryItem[] = [
  {
    id: 1,
    title: "Membaca posisi",
    category: "Strategi",
    image: "/images/eskul3.jpg",
    alt: "Bidak catur kayu di atas papan saat permainan berlangsung",
    credit: "Thio Saputra",
    creditUrl: "https://thio.cc.cd",
    size: "wide",
  },
  {
    id: 2,
    title: "Belajar lewat permainan",
    category: "Latihan",
    image: "/images/eskul5.jpg",
    alt: "Suasana belajar catur bersama di dalam ruang kelas",
    credit: "Thio Saputra",
    creditUrl: "https://thio.cc.cd",
    size: "tall",
  },
  {
    id: 3,
    title: "Satu langkah, banyak kemungkinan",
    category: "Strategi",
    image: "/images/eskul1.jpg",
    alt: "Tangan pemain menggerakkan bidak dalam foto",
    credit: "Thio Saputra",
    creditUrl: "https://thio.cc.cd",
    size: "standard",
  },
  {
    id: 4,
    title: "Sparring dan evaluasi",
    category: "Komunitas",
    image: "/images/eskul6.jpg",
    alt: "Dua orang duduk dan bermain catur di sebuah klub",
    credit: "Thio Saputra",
    creditUrl: "https://thio.cc.cd",
    size: "wide",
  },
  {
    id: 5,
    title: "Fokus di setiap giliran",
    category: "Latihan",
    image: "/images/eskul4.jpg",
    alt: "Pemain berkonsentrasi pada jalannya permainan catur",
    credit: "Thio Saputra",
    creditUrl: "https://thio.cc.cd",
    size: "tall",
  },
  {
    id: 6,
    title: "Ketenangan sebelum melangkah",
    category: "Strategi",
    image: "/images/eskul2.jpg",
    alt: "Suasana pertandingan catur dalam foto",
    credit: "Thio Saputra",
    creditUrl: "https://thio.cc.cd",
    size: "standard",
  },
];

export const faqs = [
  {
    question: "Saya benar-benar pemula. Boleh ikut?",
    answer:
      "Tentu. FOURTEEN CHESS CLUB terbuka untuk siswa SMKN 4 Banjarmasin dari semua tingkat. Kamu bisa mulai dari mengenal bidak dan aturan dasar, lalu berkembang lewat latihan serta sparring.",
  },
  {
    question: "Bagaimana cara mendaftar?",
    answer:
      `Kirim DM ke Instagram ${INSTAGRAM_HANDLE}, perkenalkan nama dan kelasmu, lalu sampaikan bahwa kamu ingin bergabung. Pengurus akan memberi informasi langkah berikutnya.`,
  },
  {
    question: "Kapan dan di mana latihannya?",
    answer:
      "Tiap hari selasa, Sepulang sekolah dikelas XI Perhotelan 2, jikalau ada perubahan jadwal nanti diinformasikan langsung digrup WhatsApp.",
  },
  {
    question: "Harus sudah punya papan atau jam catur?",
    answer:
      "Tidak perlu menunggu punya perlengkapan untuk menghubungi kami. Tanyakan ketersediaan alat dan barang yang perlu dibawa saat DM, karena kebutuhan tiap sesi dapat berbeda.",
  },
  {
    question: "Apakah harus ikut turnamen?",
    answer:
      "Tidak harus. Kamu bisa belajar santai, mengikuti sparring, atau mempersiapkan diri untuk classmeet dan turnamen sesuai kesiapanmu. Yang penting adalah kemauan belajar dan menjaga sportivitas.",
  },
];

export const puzzles = [
  {
    title: "Koridor Terakhir",
    label: "Skakmat dalam 1 langkah",
    fen: "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
    hint: "Raja hitam terhalang pionnya sendiri. Buka serangan sepanjang baris belakang.",
    solution: "Rd8#",
    idea: "Benteng menutup seluruh baris belakang dan raja tidak memiliki petak pelarian.",
  },
  {
    title: "Jebakan di Sayap Raja",
    label: "Skakmat dalam 1 langkah",
    fen: "7k/5Qpp/8/8/8/8/6PP/6K1 w - - 0 1",
    hint: "Menteri dapat menyerang dari baris kedelapan. Pastikan petak g8 juga terkawal.",
    solution: "Qf8#",
    idea: "Menteri mengontrol g8 dan h8, sementara pion hitam menutup pelarian lainnya.",
  },
  {
    title: "Smothered Mate",
    label: "Skakmat dalam 1 langkah",
    fen: "6rk/6pp/8/6N1/8/8/6PP/6K1 w - - 0 1",
    hint: "Kuda tidak perlu bergerak jauh. Cari petak yang menyerang h8.",
    solution: "Nf7#",
    idea: "Lompatan kuda memberi skakmat karena raja dikepung bidaknya sendiri.",
  },
];
