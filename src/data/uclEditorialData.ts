export interface UclArticle {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  publishedAt: string;
  author: string;
  image: string;
  views: string;
  keyStat: string;
  paragraphs: string[];
}

export interface ReaderComment {
  id: string;
  name: string;
  city: string;
  timeAgo: string;
  avatarBg: string;
  content: string;
  likes: number;
  liked?: boolean;
}

export const CONTACT_EMAIL = "trending-global@mail.com";
export const TERMSFEED_PRIVACY_URL =
  "https://www.termsfeed.com/live/4d02b28c-95c2-476d-82f6-a7f73e6bd4e2?utm_source=email&utm_medium=email&utm_campaign=agreement_download";

export const UCL_MEDIA = {
  heroBudapest:
    "https://images.pexels.com/photos/35898730/pexels-photo-35898730.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  nightPitch:
    "https://images.pexels.com/photos/28827841/pexels-photo-28827841.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  stadiumCrowd:
    "https://images.pexels.com/photos/38698665/pexels-photo-38698665.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  aerialLights:
    "https://images.pexels.com/photos/38443770/pexels-photo-38443770.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  celebration:
    "https://images.pexels.com/photos/34691108/pexels-photo-34691108.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
};

export const UCL_TICKER_ITEMS = [
  { label: "LIVE API", text: "Sinkronisasi Otomatis Football-Data.org (Kode Kompetisi: CL)" },
  { label: "KLASEMEN", text: "Real Madrid & PSG Memimpin Papan Atas League Phase 36 Klub" },
  { label: "TOP SKOR", text: "Kylian Mbappé, Luis Suárez & Douvikas Bersaing Ketat di Puncak Gol" },
  { label: "SEJARAH 2026", text: "PSG Pertahankan Gelar Usai Tundukkan Arsenal lewat Adu Penalti di Budapest" },
  { label: "FORMAT BARU", text: "Peringkat 1–8 Lolos Otomatis 16 Besar • Peringkat 9–24 Masuk Play-off Gugur" },
];

export const UCL_NEWS_ARTICLES: UclArticle[] = [
  {
    id: "persaingan-top-8-league-phase",
    category: "ANALISIS KLASEMEN",
    title: "Peta Persaingan 8 Besar League Phase Liga Champions 2026: Real Madrid Sempurna, PSG Paling Produktif",
    excerpt:
      "Rekor lima kemenangan beruntun membawa Real Madrid memuncaki klasemen sementara, dibayangi ketajaman lini serang Paris Saint-Germain dan kejutan Como 1907.",
    readTime: "5 mnt baca",
    publishedAt: "Diperbarui Otomatis • WIB",
    author: "Rizky Darmawan",
    image: UCL_MEDIA.stadiumCrowd,
    views: "84,6 rb dibaca",
    keyStat: "15 Poin sempurna Real Madrid & 22 Gol produktivitas PSG dalam 5 laga awal",
    paragraphs: [
      "Format League Phase Liga Champions UEFA yang mempertemukan 36 klub dalam satu tabel klasemen tunggal kembali menghadirkan drama berintensitas tinggi sepanjang paruh kedua tahun 2026.",
      "Berdasarkan data langsung dari Football-Data.org, Real Madrid tampil tanpa celah dengan menyapu bersih 15 poin dari lima pertandingan pembuka (selisih gol +10). Ketajaman Kylian Mbappé di lini depan menjadi pembeda utama bagi skuad raksasa Spanyol tersebut.",
      "Tepat di posisi kedua, sang juara bertahan Paris Saint-Germain mengoleksi 13 poin dengan rekor produktivitas gol tertinggi di Eropa sejauh ini (22 gol memasukkan dan hanya 7 kemasukan, selisih gol +15).",
      "Persaingan memperebutkan delapan tiket otomatis menuju babak 16 besar kian sengit karena Barcelona, Liverpool, Arsenal, dan Manchester City hanya terpaut satu hingga tiga angka di batas zona aman, sementara peringkat 9 hingga 24 harus melewati jalur play-off dua leg yang berisiko tinggi.",
    ],
  },
  {
    id: "kilas-balik-final-budapest-2026",
    category: "KILAS BALIK FINAL 2026",
    title: "Malam Magis Puskás Aréna Budapest: Ketika PSG Menaklukkan Arsenal lewat Drama Adu Penalti 4-3",
    excerpt:
      "Sempat tertinggal gol cepat Kai Havertz di menit ke-6, pasukan Luis Enrique bangkit lewat penalti Ousmane Dembélé sebelum memastikan trofi kedua beruntun.",
    readTime: "6 mnt baca",
    publishedAt: "Arsip Istimewa 2026",
    author: "Dimas Prasetyo",
    image: UCL_MEDIA.heroBudapest,
    views: "112,3 rb dibaca",
    keyStat: "Skor 1-1 (120 menit) • PSG menang adu penalti 4-3 di hadapan 61.035 penonton",
    paragraphs: [
      "Puskás Aréna di Budapest, Hungaria mencatatkan sejarah pada 30 Mei 2026 sebagai panggung final Liga Champions pertama di tanah Hungaria yang berakhir hingga titik putih adu penalti.",
      "Arsenal yang kembali ke partai puncak setelah penantian dua dekade unggul cepat pada menit ke-6 melalui penyelesaian dingin Kai Havertz. Pertahanan rapat The Gunners asuhan Mikel Arteta bertahan hingga turun minum.",
      "Kebangkitan Paris Saint-Germain tiba pada menit ke-65 saat Ousmane Dembélé mengeksekusi penalti dengan tenang untuk mengubah kedudukan menjadi 1-1. Skor imbang bertahan melewati babak perpanjangan waktu.",
      "Pada babak tos-tosan, empat algojo PSG sukses menunaikan tugasnya sementara Arsenal hanya mampu mengonversi tiga tendangan. Kemenangan 4-3 menjadikan PSG klub kedua sepanjang era modern Liga Champions yang sanggup mempertahankan gelar juara secara beruntun setelah Real Madrid.",
    ],
  },
  {
    id: "panduan-format-36-klub-ucl",
    category: "PANDUAN KOMPETISI",
    title: "Memahami Aturan Klasemen 36 Klub Liga Champions: Mengapa Selisih Gol Sangat Menentukan?",
    excerpt:
      "Tanpa fase grup tradisional A–H, setiap gol pada pekan ke-7 dan ke-8 dapat mengubah nasib klub dari tiket otomatis 16 besar ke jurang eliminasi.",
    readTime: "4 mnt baca",
    publishedAt: "Panduan Regulasi UEFA",
    author: "Nadia Kusumawardhani",
    image: UCL_MEDIA.nightPitch,
    views: "53,1 rb dibaca",
    keyStat: "36 Klub • 8 Laga League Phase • Top 8 Lolos Langsung • Posisi 9–24 Play-off",
    paragraphs: [
      "Dalam format sistem Swiss (League Phase) Liga Champions UEFA, seluruh 36 klub peserta ditempatkan ke dalam satu klasemen besar. Setiap tim memainkan delapan pertandingan melawan delapan lawan berbeda—empat laga kandang dan empat laga tandang.",
      "Peringkat 1 hingga 8 berhak melaju langsung ke Babak 16 Besar sebagai tim unggulan. Sementara itu, tim yang finis di peringkat 9 hingga 24 harus saling berhadapan dalam babak Play-off Fase Gugur dua leg untuk memperebutkan delapan kursi tersisa.",
      "Klub yang menempati urutan ke-25 hingga ke-36 langsung tersingkir dari seluruh kompetisi antarklub Eropa musim tersebut—tidak ada lagi jalur turun kasta menuju Liga Europa.",
      "Dengan rapatnya perolehan poin antarklub di papan tengah, kriteria penentu peringkat berurutan mulai dari selisih gol, jumlah gol memasukkan, hingga jumlah kemenangan tandang kerap menjadi penentu lolos atau tidaknya sebuah tim pada matchday pamungkas.",
    ],
  },
  {
    id: "perburuan-sepatu-emas-ucl-2026",
    category: "STATISTIK PEMAIN",
    title: "Perburuan Top Skor Liga Champions 2026: Dominasi Mbappé dan Ancaman Para Penyerang Kuda Hitam",
    excerpt:
      "Usai mengemas 15 gol musim lalu, Kylian Mbappé kembali memimpin daftar pencetak gol terbanyak berbekal rasio lebih dari satu gol per pertandingan.",
    readTime: "4 mnt baca",
    publishedAt: "Laporan Statistik",
    author: "Arief Budiman",
    image: UCL_MEDIA.aerialLights,
    views: "67,8 rb dibaca",
    keyStat: "Rasio >1,2 kontribusi gol per laga di lima pekan pembuka League Phase",
    paragraphs: [
      "Data pencetak gol resmi dari endpoint Scorers Football-Data.org memperlihatkan betapa tajamnya persaingan sepatu emas Liga Champions sepanjang tahun kalender 2026.",
      "Kylian Mbappé yang pada edisi 2025/26 menyabet gelar pencetak gol terbanyak dengan torehan 15 gol untuk Real Madrid, kembali membuka kampanye musim baru dengan enam gol dan dua assist hanya dari lima penampilan.",
      "Namun panggung tahun ini tidak hanya milik nama-nama mapan seperti Erling Haaland, Raphinha, atau Ousmane Dembélé. Penyerang Sporting CP Luis Suárez serta ujung tombak Como 1907 Anastasios Douvikas turut meramaikan puncak daftar top skor dengan koleksi enam gol.",
    ],
  },
];

export const UCL_KEY_CALENDAR = [
  {
    stage: "League Phase (Pekan 1 – 6)",
    dateInfo: "September – Desember 2026",
    detail: "36 klub memainkan 6 dari 8 laga fase liga sistem Swiss",
  },
  {
    stage: "League Phase (Pekan 7 & 8)",
    dateInfo: "20 – 28 Januari 2027 WIB",
    detail: "Penentuan akhir Top 8 otomatis & 16 kursi Play-off",
  },
  {
    stage: "Play-off Fase Gugur",
    dateInfo: "Februari 2027 (2 Leg)",
    detail: "Duel peringkat 9–16 menghadapi peringkat 17–24",
  },
  {
    stage: "16 Besar, Perempat Final & Semifinal",
    dateInfo: "Maret – Mei 2027",
    detail: "Bagan gugur penuh hingga dua finalis terbaik Eropa",
  },
  {
    stage: "Arsip Juara Edisi 2025/26",
    dateInfo: "30 Mei 2026 • Puskás Aréna, Budapest",
    detail: "Paris Saint-Germain 1–1 Arsenal (PSG menang penalti 4–3)",
  },
];

export const INITIAL_UCL_POLL = [
  { id: "rma", label: "⚪ Real Madrid (15x Juara & Pemuncak Klasemen)", votes: 542 },
  { id: "psg", label: "🔵🔴 Paris Saint-Germain (Juara Bertahan Budapest)", votes: 468 },
  { id: "bar", label: "🔵🔴 FC Barcelona", votes: 419 },
  { id: "eng", label: "🏴󠁧󠁢󠁥󠁮󠁧󠁿 Wakil Inggris (Liverpool, Arsenal, Man City)", votes: 487 },
  { id: "dark", label: "⚡ Kuda Hitam Eropa (Bayern, Inter, Dortmund, Como)", votes: 234 },
];

export const INITIAL_UCL_COMMENTS: ReaderComment[] = [
  {
    id: "ucl-c1",
    name: "Rangga Saputra",
    city: "Jakarta Barat",
    timeAgo: "14 menit lalu",
    avatarBg: "bg-blue-700",
    content:
      "Mantap banget klasemen 36 tim dan jadwalnya sudah langsung konversi ke jam WIB plus update otomatis dari API. Nggak bingung lagi cek batas poin peringkat 8 sama zona play-off 24 besar!",
    likes: 41,
  },
  {
    id: "ucl-c2",
    name: "Fajar Nugroho",
    city: "Semarang",
    timeAgo: "38 menit lalu",
    avatarBg: "bg-indigo-700",
    content:
      "PSG lini depannya ngeri betul produktivitas golnya, tapi Real Madrid di Liga Champions tetap punya mentalitas beda, 5 main sapu bersih 15 poin.",
    likes: 29,
  },
  {
    id: "ucl-c3",
    name: "Kevin Pratama",
    city: "Bandung",
    timeAgo: "1 jam lalu",
    avatarBg: "bg-emerald-700",
    content:
      "Suka fitur bisa ganti musim ke edisi 2025/26 juga buat lihat rekap babak gugur sampai Final Budapest kemarin. Desain tabelnya bersih dan enak dibaca di HP.",
    likes: 36,
  },
];

export interface PrivacySection {
  id: string;
  title: string;
  content: string[];
  bullets?: string[];
}

export const PRIVACY_POLICY_SECTIONS: PrivacySection[] = [
  {
    id: "interpretation-and-definitions",
    title: "1. Interpretation and Definitions",
    content: [
      "The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.",
    ],
    bullets: [
      'Account: means a unique account created for You to access Our Service or parts of Our Service.',
      'Affiliate: means an entity that controls, is controlled by, or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote.',
      'Company (referred to as either "the Company", "We", "Us" or "Our" in this Privacy Policy): refers to trending-global.space.',
      'Cookies: are small files that are placed on Your computer, mobile device or any other device by a website, containing the details of Your browsing history on that website, among its many uses.',
      'Country/State: refers to Indonesia.',
      'Device: means any device that can access the Service, such as a computer, a cell phone or a digital tablet.',
      'Do Not Track (DNT): is a concept promoted by U.S. regulatory authorities allowing Internet users to control the tracking of their online activities across websites.',
      'Personal Data (or "Personal Information"): is any information that relates to an identified or identifiable individual.',
      'Service: refers to the Website.',
      'Service Provider: means any natural or legal person who processes the data on behalf of the Company.',
      'Usage Data: refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself (for example, the duration of a page visit).',
      'Website: refers to trending-global.space, accessible from https://www.trending-global.space.',
      'You: means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service.',
    ],
  },
  {
    id: "collecting-and-using",
    title: "2. Collecting and Using Your Personal Information",
    content: [
      "2.1 Types of Data Collected — While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You, including approximate location (such as city or region, inferred from Your IP address).",
      "Usage Data is collected automatically when using the Service and may include Your Device's Internet Protocol address (IP address), browser type, browser version, the pages of Our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.",
      "2.1.3 Tracking Technologies and Cookies — We use Cookies or Browser Cookies and Web Beacons to track activity and improve Our Service. We use Necessary / Essential Session Cookies, Cookies Policy / Notice Acceptance Persistent Cookies, and Functionality Persistent Cookies. Third-party advertising partners such as Google AdSense may also use cookies to serve relevant advertisements.",
      "2.2 Use of Your Personal Data — The Company may use Personal Data to provide and maintain Our Service, manage Your Account, perform contracts, contact You, provide news and general information, manage Your requests, evaluate business transfers, and analyze usage trends to improve Our Service.",
      "2.2.1 Artificial Intelligence — We use artificial intelligence (AI) tools provided by Service Providers to provide AI features of Our Service. Our AI Service Providers process this information on Our behalf and do not use it to train their models.",
    ],
    bullets: [
      "Retention of Personal Data: User Accounts, Website analytics data (cookies, IP addresses, device identifiers), Server logs, and AI Interaction Data are retained for up to 24 months unless required longer for security or legal compliance.",
      "Transfer of Personal Data: Your information is processed at the Company's operating offices and protected with appropriate safeguards in accordance with this Privacy Policy.",
      "Delete Your Personal Data: You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You by contacting Us.",
      "Disclosure & Security: We may disclose Personal Data for Business Transactions, Law Enforcement, or Legal Requirements, and strive to use commercially reasonable security measures to protect Your Personal Data.",
    ],
  },
  {
    id: "processing-and-ai",
    title: "3. Detailed Information on the Processing of Your Personal Data",
    content: [
      "The Service Providers We use may have access to Your Personal Data. These third-party vendors collect, store, use, process and transfer information about Your activity on Our Service in accordance with their Privacy Policies.",
      "3.1 Artificial Intelligence Providers: We use third-party Service Providers to provide artificial intelligence features on Our behalf, including Anthropic (https://www.anthropic.com/legal/privacy).",
    ],
  },
  {
    id: "caloppa-dnt",
    title: '4. "Do Not Track" Policy as Required by CalOPPA',
    content: [
      "Our Service does not respond to Do Not Track (DNT) signals. However, some third-party websites do keep track of Your browsing activities. You can enable or disable DNT by visiting the preferences or settings page of Your web browser.",
    ],
  },
  {
    id: "childrens-privacy",
    title: "5. Children's and Minors' Privacy",
    content: [
      "The Service is not directed to, and We do not knowingly collect Personal Information from, anyone under the age of 16. If You are a parent or guardian and You believe Your child has provided Us with Personal Information, please contact Us so We can remove that information from Our servers.",
    ],
  },
  {
    id: "links-to-other-websites",
    title: "6. Links to Other Websites",
    content: [
      "Our Service may contain links to other websites that are not operated by Us. If You click on a third-party link, You will be directed to that third party's site. We strongly advise You to review the Privacy Policy of every site You visit. We have no control over and assume no responsibility for the content, privacy policies or practices of any third-party sites or services.",
    ],
  },
  {
    id: "changes-to-policy",
    title: "7. Changes to this Privacy Policy",
    content: [
      'We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date (November 27, 2026) at the top of this Privacy Policy.',
    ],
  },
  {
    id: "contact-us-policy",
    title: "8. Contact Us",
    content: [
      `If You have any questions about this Privacy Policy or data protection inquiries on trending-global.space, You can contact Us directly by email at: ${CONTACT_EMAIL}.`,
    ],
  },
];
