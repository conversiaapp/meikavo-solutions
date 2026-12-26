import type { Entry } from "./content";

/**
 * Indonesian versions of the content, laid over the English at render time
 * (see lib/localize.ts). Keyed by slug, register id, service area, and so on.
 *
 * English is the source of truth and lives in the database, editable in the
 * admin. Translations live here, in code — so after editing a text in the
 * admin, update its Indonesian counterpart here too. Anything missing here
 * simply shows in English.
 */

type EntryId = Partial<Pick<Entry, "line" | "body" | "sections" | "highlights" | "services" | "sector" | "client" | "year" | "role" | "status" | "facts">> & {
  name?: string;
};

export const registerId: Record<string, { title: string; blurb: string }> = {
  clients: {
    title: "Proyek klien",
    blurb:
      "Sistem dan situs yang kami rancang, bangun, dan kelola untuk klien — pelabuhan perikanan, grup F&B, klinik, studio wellness, dan terminal trading.",
  },
  products: {
    title: "Produk kami",
    blurb: "Software milik Meikavo yang kami kelola sendiri: avatar AI, peta 3D indoor, ERP berbasis cloud, dan platform event.",
  },
  "marco-platforms": { title: "Platform", blurb: "Produk yang dibangun dan dijalankan dari awal sampai akhir." },
  "marco-websites": { title: "Website", blurb: "Situs untuk peritel, operator, dan organisasi nirlaba, plus beberapa eksperimen." },
  "marco-ai": { title: "AI", blurb: "Model AI yang dibedah dan dibuat bisa dijalankan — didokumentasikan sampai kebutuhan memorinya." },
  "marco-systems": {
    title: "Sistem organisasi",
    blurb: "Platform untuk kompetisi, rekrutmen, dan korespondensi sebuah organisasi mahasiswa beranggotakan ratusan orang.",
  },
  "marco-prototypes": { title: "Hackathon", blurb: "Apa yang dibangun di bawah tenggat waktu, dan hasil yang diraih." },
  "reza-projects": { title: "Proyek", blurb: "Hal-hal yang dibangun Reza, lengkap dengan studi kasusnya." },
  "bryan-data": {
    title: "Data dan business intelligence",
    blurb: "Analisis dan dashboard di Snowflake, SQL Server, dan Power BI, serta satu model machine learning.",
  },
  "bryan-web": { title: "Aplikasi web", blurb: "Platform dan aplikasi kecil dengan Laravel dan React." },
  "kenneth-research": { title: "Riset", blurb: "Karya ilmiah yang telah melalui peer review — pertanyaan, metode, dan hasilnya." },
};

/** Keyed by the English service area. */
export const skillId: Record<string, { area: string; detail: string }> = {
  "Custom software and platforms": {
    area: "Software dan platform custom",
    detail:
      "Aplikasi web dan mobile yang dibangun sesuai cara bisnis Anda benar-benar berjalan — dashboard, portal, sistem booking dan pemesanan, tools trading, hingga aplikasi internal. Dirancang lebih dulu, lalu dibangun agar tetap mudah dirawat setelah serah terima.",
  },
  "AI integration": {
    area: "Integrasi AI",
    detail:
      "Asisten yang menjawab dari dokumen Anda sendiri, avatar AI, input dan output suara, ekstraksi dokumen, klasifikasi, dan pencarian. Model kami jalankan secara lokal atau di cloud, tergantung ke mana data Anda boleh dikirim, dan kami jelaskan biaya operasional setiap pilihannya.",
  },
  "ERP, POS and business systems": {
    area: "ERP, POS, dan sistem bisnis",
    detail:
      "Kasir (POS), inventaris, akuntansi, CRM, dan HR — lewat Bantoo, ERP milik kami, atau sebagai modul custom yang terhubung dengan sistem yang sudah Anda pakai.",
  },
  "Company websites": {
    area: "Website perusahaan",
    detail:
      "Company profile, katalog, dan situs brand — dua bahasa bila perlu, cepat dibuka di HP Android kelas menengah, dan tersusun agar staf Anda sendiri bisa memperbaruinya.",
  },
  "Data and analytics": {
    area: "Data dan analitik",
    detail:
      "Dashboard dan laporan yang mengubah data dari sistem Anda menjadi keputusan — desain database, SQL, business intelligence, dan model prediktif.",
  },
  "Support and iteration": {
    area: "Support dan pengembangan lanjutan",
    detail:
      "Kami tetap mendampingi setelah peluncuran — hosting, monitoring, perbaikan, dan fitur berikutnya — agar sistem terus mengikuti perkembangan bisnis, bukan tertinggal.",
  },
};

/** Marco's career, keyed by "role|org" in English. */
export const careerId: Record<string, { role?: string; detail: string; year?: string }> = {
  "Strategic Information Technology|BCA Group": {
    detail:
      "Mengerjakan Emoji, platform internal yang memindai dokumen dengan OCR dan mengubahnya menjadi data terstruktur, sehingga proses yang tadinya serba kertas tidak lagi bergantung pada kertas. Membangun fitur frontend baru dan memperbarui library yang sudah usang.",
  },
  "Lead, Core Competition Team|UREEKA BINUS": {
    role: "Ketua, Core Competition Team",
    detail:
      "Memimpin 261 anggota: mengadakan pelatihan Laravel, membimbing tim ke kompetisi nasional dan internasional, serta mencatat setiap prestasi yang diraih.",
  },
  "Staff of Information Technology|BNEC": {
    role: "Staf Information Technology",
    detail:
      "Membangun dan mengelola platform untuk National English Olympics dan rekrutmen anggota — situs kompetisi untuk 56 mahasiswa terpilih, dan sistem pendaftaran untuk lebih dari 600 pelamar.",
  },
  "iOS Foundation Program|BINUS University": {
    detail:
      "Membangun Binus Xplore dengan Swift: navigasi kampus indoor yang dirancang sejak awal untuk pengunjung disabilitas, bukan ditambahkan belakangan.",
  },
};

/** Marco's placings, keyed by the English title. */
export const recognitionId: Record<string, { title?: string; note?: string }> = {
  "Top 10, Hedera Hello Future Hackathon": { title: "10 besar, Hedera Hello Future Hackathon", note: "StreamVerse, tingkat dunia" },
  "Top 100, INC Competitive Programming": { title: "100 besar, INC Competitive Programming" },
  "WebIFest Web Design Competition": { title: "Kompetisi Desain Web WebIFest" },
  "Techfest UX Competition": { title: "Kompetisi UX Techfest" },
  "Gematik VI UX Competition": { title: "Kompetisi UX Gematik VI" },
  "Published at ICITISEE 2024": { title: "Dipublikasikan di ICITISEE 2024", note: "Konferensi internasional ke-8" },
  "B-Startion Finalist": { title: "Finalis B-Startion", note: "Kompetisi startup" },
  "Compfest Traveloka Finalist": { title: "Finalis Compfest Traveloka" },
};

export const modelId: Record<string, { title: string; tagline: string }> = {
  "chat-llm": { title: "Model Bahasa untuk Chat", tagline: "Menulis jawaban token demi token, cukup di CPU laptop." },
  "semantic-search": { title: "Pencarian Semantik", tagline: "Mencari berdasarkan makna, bukan kata kunci." },
  "sentiment-analysis": { title: "Analisis Sentimen", tagline: "Menilai kalimat positif atau negatif, lengkap dengan tingkat keyakinan." },
  summarization: { title: "Peringkasan", tagline: "Meringkas artikel dengan panjang yang bisa Anda atur." },
  translation: { title: "Terjemahan", tagline: "Menerjemahkan 200 bahasa dengan satu model." },
  "speech-to-text": { title: "Suara ke Teks", tagline: "Mentranskripsi rekaman, lengkap dengan timestamp." },
  "text-to-speech": { title: "Teks ke Suara", tagline: "Mengucapkan kalimat, bisa offline setelah unduhan pertama." },
  "image-classification": { title: "Klasifikasi Gambar", tagline: "Memberi label foto dan menampilkan lima tebakan teratas." },
  "object-detection": { title: "Deteksi Objek", tagline: "Menandai 91 kelas COCO tanpa anchor dan tanpa NMS." },
  "image-captioning": { title: "Deskripsi Gambar", tagline: "Mendeskripsikan foto, atau menjawab pertanyaan tentangnya." },
  "image-generation": { title: "Pembuatan Gambar", tagline: "Teks menjadi gambar dalam satu sampai empat langkah difusi." },
};

const DESIGN_DEV = "Klien · desain dan pengembangan";

export const entryId: Record<string, EntryId> = {
  /* ---------------- Client work ---------------- */
  "sasco-group": {
    sector: "Perikanan dan jasa pelabuhan",
    line: "Situs perusahaan untuk pengelola Pelabuhan Perikanan Telaga Punggur di Batam — jasa pelabuhan, pengolahan ikan, dan katalog hasil laut dalam satu tempat.",
    sections: [
      {
        heading: "Kebutuhan",
        body: "PT Sarana Yeoman Sembada mengelola Pelabuhan Perikanan Telaga Punggur di Batam beserta tiga lini bisnis di sekitarnya: jasa pelabuhan untuk operator kapal, pengolahan dan perdagangan ikan, serta operasional pelabuhan. Masing-masing punya audiens berbeda — nakhoda kapal, pedagang grosir lokal, pembeli ekspor — dan perusahaan belum punya satu tempat yang berbicara kepada semuanya, apalagi yang menampilkan sejarahnya sejak 1981.",
      },
      {
        heading: "Yang kami bangun",
        body: "Situs yang disusun berdasarkan tiga lini bisnis, masing-masing dengan halaman layanannya sendiri, serta katalog produk yang bisa difilter pembeli berdasarkan ikan, cumi, gurita, dan lobster — setiap spesies dicantumkan dengan nama lokal, nama ilmiah, dan ukuran yang tersedia. Halaman tentang kami memuat visi, misi, struktur organisasi, dan perjalanan dari 1981 hingga pelabuhan ditetapkan secara resmi pada 2010. Dibangun dengan Next.js dan di-deploy di Vercel.",
      },
      {
        heading: "Hasilnya",
        body: "Kini pembeli bisa melihat apa yang diperdagangkan pelabuhan dan dalam ukuran apa, sebelum mengangkat telepon — dan operator kapal bisa menemukan jasa pelabuhan tanpa harus melewati katalog hasil laut. Situsnya sudah live di sascogroup.id.",
      },
    ],
    highlights: [
      { value: "3", label: "Lini bisnis dalam satu situs" },
      { value: "4", label: "Kategori produk di katalog" },
      { value: "1981", label: "Sejarah yang diceritakan di halaman tentang kami" },
    ],
    services: ["Desain web", "Pengembangan", "Katalog produk", "Hosting"],
    role: DESIGN_DEV,
  },
  "selera-tata-sentosa": {
    sector: "Makanan dan minuman",
    line: "Situs korporat dua bahasa untuk grup F&B asal Jakarta dan dua brand-nya, Tian Lala dan Gadang Barubah.",
    sections: [
      {
        heading: "Kebutuhan",
        body: "PT Selera Tata Sentosa berdiri di Jakarta Utara pada 2021 dan menaungi dua brand yang sangat berbeda: Tian Lala untuk teh, es krim, dan dessert, serta Gadang Barubah, rumah makan Padang. Grup ini butuh kehadiran korporat yang bisa menampung keduanya — cukup kredibel di mata mitra dan pemilik lokasi, dan cukup hangat sehingga pengunjung mengenali brand tempat mereka makan.",
      },
      {
        heading: "Yang kami bangun",
        body: "Situs korporat dengan profil perusahaan, visi dan misi, lini usaha, dan legalitas, serta bagian brand tempat setiap unit punya halamannya sendiri — Gadang Barubah lengkap dengan menunya. Semua konten tersedia dalam bahasa Indonesia dan Inggris, dengan foto-foto restoran sebagai wajah halaman utama. Dibangun dengan Next.js.",
      },
      {
        heading: "Hasilnya",
        body: "Satu alamat yang bisa diberikan grup kepada mitra, investor, maupun pelanggan, dan setiap brand bisa mengembangkan bagiannya sendiri tanpa harus mendesain ulang keseluruhan situs. Situsnya sudah live di seleratatasentosa.com.",
      },
    ],
    highlights: [
      { value: "2", label: "Brand dalam satu situs grup" },
      { value: "2", label: "Bahasa, Indonesia dan Inggris" },
      { value: "2021", label: "Berdiri di Jakarta Utara" },
    ],
    services: ["Desain web", "Pengembangan", "Konten dua bahasa", "Halaman menu"],
    role: DESIGN_DEV,
  },
  "eden-clinic": {
    sector: "Kesehatan dan estetika",
    line: "Situs dua bahasa untuk klinik estetika dan wellness di Gading Serpong, disusun di sekitar pertanyaan yang menentukan apakah pasien jadi booking.",
    sections: [
      {
        heading: "Kebutuhan",
        body: "EDEN Aesthetics & Wellness Clinic di Gading Serpong melayani pasien yang membaca bahasa Indonesia maupun Inggris, dan butuh satu situs yang melayani keduanya tanpa terasa seperti terjemahan. Perawatan estetika adalah keputusan yang dipikirkan matang: orang ingin tahu apa prosedurnya, berapa lama, dan siapa yang menanganinya sebelum booking.",
      },
      {
        heading: "Yang kami bangun",
        body: "Setiap halaman tersedia dalam bahasa Indonesia dan Inggris, dengan bahasa yang tercantum di URL, sehingga pasien bisa mengirim link ke temannya dalam bahasa yang mereka baca. Sebelas perawatan — facial, laser, injeksi, dan rambut — masing-masing punya penjelasannya sendiri. Di sekitarnya ada profil dua dokter pendiri, lini skincare klinik, ulasan pasien, FAQ, dan halaman kunjungan, dan setiap booking langsung diarahkan ke WhatsApp, tempat pasien memang sudah berada.",
      },
      {
        heading: "Hasilnya",
        body: "Situs yang menggantikan sepuluh menit pertama konsultasi, sebelum pasien datang. Situsnya sudah live di edenclinic.co.id.",
      },
    ],
    highlights: [
      { value: "11", label: "Perawatan dijelaskan" },
      { value: "2", label: "Bahasa, tercantum di URL" },
      { value: "1 klik", label: "Dari halaman mana pun ke booking via WhatsApp" },
    ],
    services: ["Desain web", "Pengembangan", "Konten dua bahasa", "Alur booking"],
    role: DESIGN_DEV,
  },
  nuattime: {
    sector: "Wellness",
    line: "Situs untuk studio refleksi Thailand di Pantai Indah Kapuk, dengan tempo yang terasa seperti ruangan yang digambarkannya.",
    sections: [
      {
        heading: "Kebutuhan",
        body: "Nuat Time adalah studio refleksi dan pijat minyak di Ruko Golf Island, PIK, buka setiap hari mulai pukul sembilan pagi. Situsnya punya satu tugas: meyakinkan orang yang belum pernah refleksi bahwa ini tempat yang nyaman untuk didatangi.",
      },
      {
        heading: "Yang kami bangun",
        body: "Situs yang sengaja bergerak pelan — gerbang yang terbuka ke dalam ruangan, lalu daftar perawatan, tarif per jam tanpa perlu membership, suasana ruangan, ulasan tamu, dan cara berkunjung, dengan foto sebagai penutur utamanya. Pertama dibangun pada 2023, lalu dibangun ulang pada 2025 dengan Next.js 15.",
      },
      {
        heading: "Hasilnya",
        body: "Harga, jam buka, dan kebijakan walk-in semuanya tercantum di halaman, sehingga tamu pertama bisa memutuskan sebelum mengirim pesan sekalipun.",
      },
    ],
    highlights: [
      { value: "2023", label: "Pertama dibangun, dibangun ulang pada 2025" },
      { value: "7", label: "Hari seminggu, jam buka tercantum di halaman" },
    ],
    services: ["Desain web", "Pengembangan", "Arahan fotografi"],
    year: "2023, dibangun ulang 2025",
    role: DESIGN_DEV,
  },
  luxquant: {
    sector: "Fintech dan trading",
    line: "Terminal kuantitatif yang membaca kripto, saham tokenisasi, dan arus on-chain sebagai satu pasar.",
    sections: [
      {
        heading: "Kebutuhan",
        body: "Trader memantau kripto di satu jendela, saham di jendela lain, dan aktivitas on-chain di jendela ketiga, lalu mencoba mengingat korelasinya di kepala. LuxQuant ingin satu terminal untuk semuanya — cukup cepat untuk pasar yang bergerak live, dan nyaman dibaca dalam berbagai bahasa yang dipakai para trader-nya.",
      },
      {
        heading: "Yang kami bangun",
        body: "Terminal yang mengalirkan data pasar secara live lewat backend FastAPI, dengan Redis di depan PostgreSQL sehingga menggambar ulang grafik tidak pernah berubah menjadi query database. Frontend React dan Recharts menampilkan kripto, TradFi yang ditokenisasi, pergerakan on-chain, dan riset AI dalam satu layar. Login lewat Telegram, Google, atau Discord, bukan password, karena di situlah audiens trading berada — dan sesi terbawa ke bot trading pendampingnya lewat pertukaran token yang ditandatangani dan berumur pendek, sehingga trader bisa langsung bertindak atas sinyal tanpa login dua kali.",
      },
      {
        heading: "Hasilnya",
        body: "Satu layar menggantikan tiga, tanpa password yang perlu diingat. Terminalnya sudah live di luxquant.tw, dikemas dengan Docker untuk deployment.",
      },
    ],
    highlights: [
      { value: "4", label: "Tampilan dalam satu layar — kripto, TradFi, on-chain, riset AI" },
      { value: "0", label: "Password — cukup Telegram, Google, atau Discord" },
    ],
    services: ["Desain produk", "Full-stack engineering", "Data real-time", "DevOps"],
    year: "2025 — sekarang",
    role: "Klien · desain produk dan engineering",
  },

  /* ---------------- Our products ---------------- */
  conversia: {
    client: "Produk Meikavo",
    sector: "AI · ritel dan mal",
    line: "Avatar AI yang melayani pengunjung di mal dan tempat usaha — karakter 3D yang memahami informasi milik klien dan menjawab dengan suara.",
    sections: [
      {
        heading: "Masalahnya",
        body: "Kebanyakan chatbot bisnis hanyalah kotak teks yang ditempel di website, dan orang tidak memercayainya. Sementara itu, staf front desk menghabiskan hari menjawab pertanyaan yang sama soal jam buka, arah, dan promo.",
      },
      {
        heading: "Yang kami bangun",
        body: "Avatar dengan wajah, suara, dan tubuh, yang menjalankan pipeline real-time: suara masuk, pencarian di dokumen milik klien, model bahasa, lalu suara dan gerak bibir keluar. Wajahnya digerakkan rig viseme — sembilan bentuk mulut yang dipadukan dengan morph target kelopak mata, alis, dan rahang — sehingga bergerak mengikuti audio, bukan animasi berulang. Conversia hadir sebagai avatar bisnis untuk kiosk dan layar, Conversia Map untuk navigasi indoor, dan Conversia Assistant, pendamping desktop gratis untuk Windows.",
      },
      {
        heading: "Tempatnya berjalan",
        body: "Conversia sudah dipasang di Grand Metropolitan Mall, Bekasi, dan melayani pengunjung sepanjang waktu. Conversia juga menjadi contoh paling jelas dari pekerjaan AI yang kami lakukan untuk klien: retrieval-augmented generation, suara, dan antarmuka yang benar-benar ingin diajak bicara.",
      },
    ],
    highlights: [
      { value: "40,000+", label: "Karakter pengetahuan bisnis diproses" },
      { value: "16,000+", label: "Pertanyaan pengunjung dianalisis" },
      { value: "24/7", label: "Layanan pengunjung" },
    ],
    services: ["Strategi produk", "Desain 3D dan UI", "AI engineering", "Integrasi hardware"],
    year: "2024 — sekarang",
    role: "Produk kami · strategi, desain, engineering, dan AI",
  },
  "conversia-map": {
    client: "Produk Meikavo",
    sector: "Navigasi · mal dan venue",
    line: "Mengubah denah gedung menjadi peta 3D interaktif, lengkap dengan rute jalan kaki antarlantai lewat eskalator — tanpa perlu instal aplikasi.",
    sections: [
      {
        heading: "Masalahnya",
        body: "Mal dan venue sebenarnya sudah punya denah; hanya saja bentuknya gambar. Mengubahnya menjadi peta yang bisa dicari pengunjung biasanya berarti membayar orang untuk menggambar ulang seluruh gedung.",
      },
      {
        heading: "Yang kami bangun",
        body: "Pengelola cukup mengunggah denah dalam format PDF, PNG, atau JPG dan langsung mendapat peta 3D interaktif. Di editor, mereka memberi nama dan warna tiap tenant, menambahkan jam buka, kontak, dan menu, menaruh titik penting, serta menghubungkan eskalator antarlantai. Pengunjung mendapat direktori yang bisa dicari dan difilter, fitur cari terdekat untuk toilet dan ATM, serta rute langkah demi langkah dari satu lantai ke lantai lain — langsung di browser, tanpa instalasi.",
      },
      {
        heading: "Posisinya",
        body: "Conversia Map berjalan mandiri di map.conversia.digital, dan juga di dalam Conversia, tempat avatar bisa menjawab “di mana letaknya?” dengan menggambar rutenya.",
      },
    ],
    highlights: [
      { value: "3D", label: "Peta dari file PDF, PNG, atau JPG" },
      { value: "0", label: "Aplikasi yang perlu diinstal pengunjung" },
    ],
    services: ["Desain produk", "Engineering", "Rendering 3D"],
    year: "2025 — sekarang",
    role: "Produk kami · desain dan engineering",
  },
  bantoo: {
    client: "Produk Meikavo",
    sector: "ERP · ritel, distribusi, F&B",
    line: "ERP berbasis cloud untuk bisnis Indonesia: kasir (POS), inventaris, akuntansi, CRM, HR, dan asisten AI dalam satu sistem.",
    sections: [
      {
        heading: "Masalahnya",
        body: "Bisnis di Indonesia sudah kewalahan dengan laci kas dan spreadsheet jauh sebelum sanggup membeli ERP kelas enterprise. Di antara keduanya, mereka memakai lima aplikasi yang tidak saling terhubung.",
      },
      {
        heading: "Yang kami bangun",
        body: "Satu sistem untuk penjualan, stok, akuntansi, pelanggan, dan karyawan — di mesin kasir desktop, tablet, maupun HP. Tersedia setelan untuk ritel, distribusi, serta makanan dan minuman, lebih dari tujuh modul terintegrasi — POS, inventaris, akuntansi, CRM, HR, dan payroll — dan asisten AI yang menjawab pertanyaan seputar bisnis kapan saja. Backend-nya aplikasi Laravel yang modular, sehingga vertikal baru tinggal ditambahkan, bukan digabung paksa; Permata Laundry adalah yang pertama.",
      },
      {
        heading: "Cara penjualannya",
        body: "Paket tahunan yang transparan — Starter Rp1.000.000 dan Growth Rp2.500.000 — serta setelan Enterprise custom, termasuk agen AI di dalam ERP, untuk perusahaan yang lebih besar. Setup hanya butuh hitungan menit.",
      },
    ],
    highlights: [
      { value: "7+", label: "Modul terintegrasi" },
      { value: "24/7", label: "Asisten AI" },
      { value: "3", label: "Platform: desktop, Android, iOS" },
    ],
    services: ["Strategi produk", "Desain", "Full-stack engineering", "Paket hardware"],
    year: "2024 — sekarang",
    role: "Produk kami · strategi, desain, dan engineering",
  },
  "bantoo-hub": {
    client: "Produk Meikavo",
    sector: "Event, kompetisi, dan edukasi",
    line: "Satu platform untuk menjalankan event, kompetisi, dan kursus — pendaftaran, pembayaran, membership, sertifikat, dan laporan.",
    sections: [
      {
        heading: "Masalahnya",
        body: "Penyelenggara event, kompetisi, dan kursus menyambung-nyambungkan formulir, spreadsheet, rekening bank, dan grup chat, lalu menghabiskan seminggu setelahnya untuk mencocokkan transfer dan mengetik nama di sertifikat.",
      },
      {
        heading: "Yang sedang kami bangun",
        body: "Bantoo Hub menyatukan tiga lini — event, kompetisi, dan edukasi — dalam satu API dan satu database, dengan layanan bersama yang dibutuhkan semuanya: pembayaran via transfer bank dengan verifikasi, membership, sertifikat, bot LINE, FAQ, dan laporan. Peserta mendapat situs publik untuk event, kompetisi, kursus, dan kuis; penyelenggara mendapat dashboard. Akunnya terhubung dengan Bantoo, sehingga bisnis yang sudah memakai Bantoo bisa membuka Hub tanpa akun kedua.",
      },
      { heading: "Status", body: "Bantoo Hub sedang dibangun dan segera diluncurkan." },
    ],
    services: ["Strategi produk", "Desain", "Full-stack engineering"],
    year: "2025 — sekarang",
    role: "Produk kami · strategi, desain, dan engineering",
    status: "Segera hadir",
  },

  /* ---------------- Marco's personal work ---------------- */
  cryptobot: {
    line: "Panel konfigurasi untuk bot trading otomatis, terhubung ke Binance, Bybit, dan Bitget.",
    body: [
      "Bot sinyal biasanya menyembunyikan pengaturan risikonya di balik perintah Telegram yang tidak ada yang hafal. CryptoBot menampilkan seluruh konfigurasi di layar: hubungkan exchange, pilih spot atau futures, tentukan strategi, dan lihat persis apa yang akan dilakukan bot sebelum ia melakukannya.",
      "Ada dua strategi. SL Plus hanya menjalankan trailing stop, dengan ukuran sebagai porsi dari portofolio. TP Levels memakai satu take-profit, baik dari preset berlabel maupun dari persentase take-profit dan stop-loss yang Anda ketik sendiri — tidak ada angka tersembunyi di dalam kode.",
      "Ukuran posisi dinyatakan secara eksplisit, sebagai persentase portofolio atau nominal dolar tetap, karena perbedaan keduanya adalah perbedaan antara minggu yang buruk dan akun yang habis.",
    ],
    year: "2024 — sekarang",
    role: "Full-stack developer",
    facts: [
      { term: "Exchange", detail: "Binance, Bybit, dan Bitget — spot dan futures" },
      { term: "Strategi", detail: "Trailing stop SL Plus; TP Levels dengan persentase preset atau custom" },
      { term: "Ukuran posisi", detail: "Persentase portofolio, atau nominal dolar tetap" },
    ],
  },
  watchgoods: {
    line: "Katalog dan company profile untuk toko jam tangan dengan dua counter, di-prerender sehingga setiap halaman terbuka seketika.",
    body: [
      "Toko jam tangan berjualan lewat detail — nomor referensi, mesin, ukuran case, kondisi. Katalognya memuat semua detail itu tanpa menenggelamkannya, dan setiap halaman di-prerender secara statis, sehingga pelanggan yang membandingkan listing di HP sambil berdiri di depan counter tidak pernah menunggu server.",
    ],
    role: "Desainer dan developer",
  },
  "nusa-travel": {
    line: "Panduan wisata Nusa Tenggara Timur — Komodo, Flores, Sumba, dan Timor — dengan pulau-pulau yang ditampilkan dalam 3D.",
    body: [
      "Kebanyakan situs wisata Indonesia timur menjual paket. Situs ini menjelaskan tempatnya lebih dulu: pulau yang mana, musim apa, apa yang benar-benar akan Anda lihat, dan bagaimana cara ke sana.",
      "Pulau-pulaunya ditampilkan dalam tiga dimensi dengan react-three-fiber, sehingga geografi kepulauan — seberapa jauh sebenarnya Sumba dari Flores — langsung terbaca, bukan sekadar daftar nama.",
      "Ini adalah versi baru dari karya kompetisi WebIFest 2023, dibangun ulang dengan Next.js 15 dan React 19.",
    ],
    role: "Desainer dan developer",
  },
  oceaneed: {
    line: "Situs penggalangan dana untuk aksi bersih-bersih pantai di Indonesia yang menunjukkan ke donatur ke mana persisnya uang mereka mengalir.",
    body: [
      "OceanNeed menggalang dana untuk aksi bersih-bersih pantai dan pesisir di seluruh Indonesia. Tantangan desainnya adalah kepercayaan: donatur ingin tahu pantai yang mana, tanggal berapa, dan apa yang benar-benar diangkat dari air.",
      "Karena itu, kampanye dibuka dengan lokasi dan hasilnya, bukan tombol donasi, dan alur donasi ditempatkan di akhir cerita, bukan memotongnya.",
    ],
    role: "Desainer dan developer",
  },
  geovest: {
    line: "Peta yang menjawab apakah sebuah properti di Jakarta layak dibeli, dengan melapiskan data demografi dan risiko banjir di atasnya.",
    body: [
      "Listing properti memberi tahu luas dan harga. Listing tidak memberi tahu bahwa jalannya sering banjir, atau bahwa penduduk sekitarnya semakin menua dan keluar dari pasar yang sedang Anda pertaruhkan.",
      "GeoVest menaruh lapisan-lapisan itu di satu peta interaktif Jakarta — populasi berdasarkan usia, pendapatan, dan agama, infrastruktur, serta visibilitas banjir, masing-masing bisa dinyalakan dengan tingkat transparansi sendiri. Klik sebuah wilayah atau properti dan angka di baliknya muncul: statistik penduduk, luas, spesifikasi, dan harga.",
    ],
    role: "Full-stack developer",
    status: "Dalam pengembangan",
  },
  "marble-hall": {
    line: "Museum marmer putih yang bisa Anda jelajahi di browser, berisi tiga pameran interaktif.",
    body: [
      "Eksperimen untuk menjawab apakah sebuah galeri bisa berupa website, bukan sekadar deretan gambar. Anda berjalan menyusuri aula marmer dari sudut pandang orang pertama, dan setiap ruangan berisi pameran three.js yang berbeda — sekawanan ikan, planet yang mengorbit, dan satu karya lagi — yang didekati seperti mendekati patung.",
    ],
    role: "Desainer dan developer",
    status: "Eksperimen",
  },
  "ai-library": {
    line: "Sebelas model AI, masing-masing didokumentasikan sampai kebutuhan memorinya — dan masing-masing dengan demo yang benar-benar bisa dijalankan.",
    body: [
      "Membaca tentang sebuah model mengajarkan lebih sedikit daripada menjalankannya. AI Library adalah satu folder yang sekaligus mendokumentasikan dan menjalankan sebelas model di bidang bahasa, audio, visi, multimodal, dan generatif.",
      "Setiap entri mencatat arsitekturnya secara spesifik — dua puluh empat blok decoder, grouped-query attention, posisi RoPE, feed-forward SwiGLU — beserta hal-hal yang menentukan apakah model itu bisa dipakai: ukuran unduhan, kebutuhan memori, apakah GPU membantu, dan token per detik di CPU dibanding GPU.",
      "Satu perintah menyajikan seluruh katalog. Klik sebuah model untuk membuka lembar datanya dan tombol Run demo yang menjalankan aplikasi Gradio proyek tersebut. Tidak ada panggilan API dan tidak perlu key — model diunduh sekali dari Hugging Face lalu berjalan secara lokal.",
    ],
    role: "Penulis",
    status: "Sebelas model",
    facts: [
      { term: "Cakupan", detail: "Bahasa, audio, visi, multimodal, generatif" },
      { term: "Terkecil", detail: "MMS-TTS, 36 juta parameter" },
      { term: "Terbesar", detail: "SD-Turbo, 865 juta parameter UNet" },
      { term: "Berjalan", detail: "Sepenuhnya lokal — tanpa API key, tanpa cloud" },
    ],
  },
  "mybnec-neo-2023": {
    line: "Platform kompetisi National English Olympics, untuk 56 mahasiswa terpilih dari universitas di seluruh Indonesia.",
    body: [
      "National English Olympics berjalan dengan tenggat yang tidak bisa digeser. Platform ini menangani pendaftaran, jadwal kompetisi, dan data peserta untuk 56 mahasiswa terpilih dari berbagai universitas di Indonesia, dengan sisi administrasi yang dioperasikan sendiri oleh panitia selama acara.",
    ],
    role: "Staf Information Technology, BNEC",
  },
  "mybnec-rec-2023": {
    name: "Rekrutmen 2023",
    line: "Sistem penerimaan anggota BNEC, menangani pendaftaran dan korespondensi untuk lebih dari 600 pelamar.",
    body: [
      "Setiap periode rekrutmen, BNEC menerima ratusan pendaftaran dan harus memproses masing-masing lewat pendaftaran, seleksi, dan pemberitahuan tanpa ada yang terlewat. Frontend-nya memberi pelamar satu alur yang jelas; backend-nya memberi panitia antrean yang bisa dikerjakan satu per satu, sekaligus mengirim korespondensinya — lebih dari 600 email di periode 2023.",
    ],
    role: "Staf Information Technology, BNEC",
  },
  "mybnec-neo-2022": {
    line: "Platform National English Olympics yang pertama, sekaligus sistem yang menjadi pelajaran bagi versi 2023.",
    role: "Staf Information Technology, BNEC",
  },
  "bnec-line-chatbot": {
    line: "Bot LINE yang menjawab pertanyaan anggota seputar acara dan jadwal tanpa perlu panitia yang membalas.",
  },
  "bnec-certificates": {
    name: "Sertifikat NEO",
    line: "Membuat dan menerbitkan sertifikat partisipasi untuk setiap peserta, sehingga tidak ada lagi yang menyusun nama satu per satu.",
  },
  "mybnec-se-als-2023": {
    line: "Platform Special Event dan ALS untuk program BNEC tahun 2023.",
    role: "Staf Information Technology, BNEC",
  },
  streamverse: {
    line: "Platform kreator di jaringan Hedera, tempat kreator tetap memegang kepemilikan karyanya dan dibayar langsung.",
    body: [
      "Kreator kehilangan sebagian dari setiap karya yang mereka buat untuk platform yang menampungnya, dan mereka tidak memiliki audiens yang sudah mereka bangun. StreamVerse adalah jawaban kami di hackathon Hedera Hello Future: konten di-mint on-chain, di-stream dari platform, dan dibayar langsung oleh penonton tanpa perantara yang memotong bagian.",
      "Saya membangun frontend-nya — tampilan streaming, alur minting, dan analitik yang dipakai kreator untuk melihat apa yang menghasilkan.",
      "Proyek ini masuk sepuluh besar dunia.",
    ],
    role: "Frontend developer",
    status: "10 besar dunia",
    facts: [
      { term: "Kompetisi", detail: "Hedera Hello Future Hackathon, 2024" },
      { term: "Hasil", detail: "10 besar pemenang" },
    ],
  },
  preform: {
    line: "Simulasi wawancara kerja dengan AI yang menjawab secara real-time, agar wawancara pertama Anda bukan wawancara yang sesungguhnya.",
    body: [
      "Kecemasan saat wawancara muncul karena belum terbiasa, dan satu-satunya obat adalah latihan berulang yang jarang bisa didapat kandidat. PreForm memberi mereka pewawancara yang selalu siap: bertanya, mendengarkan, merespons secara real-time, lalu memberi tahu bagian mana yang masih lemah.",
      "Dibuat untuk Microsoft Imagine Cup sebagai aplikasi Flutter yang berjalan di iOS dan Android, dengan percakapan yang digerakkan OpenAI API. Kandidat memilih skenario, mendapat masukan untuk setiap jawaban, dan melihat perkembangan performa mereka dari sesi ke sesi.",
    ],
    role: "UI/UX designer, app developer",
    facts: [{ term: "Kompetisi", detail: "Microsoft Imagine Cup AI Hackathon, 2023" }],
  },
  bxplore: {
    line: "Navigasi indoor untuk kampus BINUS Alam Sutera, dirancang agar pengunjung disabilitas bisa menemukan jalannya sendiri.",
    body: [
      "Kampus mudah dijelajahi kalau sudah hafal, dan membingungkan sebelum itu — dan bagi pengunjung berkursi roda, rute terpendek dan rute yang bisa dilalui jarang sama.",
      "Binus Xplore memetakan bagian dalam kampus Alam Sutera dan memandu pengunjung secara mandiri, dengan aksesibilitas sebagai prioritas utama, bukan opsi yang tersembunyi di pengaturan. Dibangun dengan Swift lewat iOS Foundation Program.",
      "Inilah versi paling awal dari masalah yang kini diselesaikan Conversia Map untuk pusat perbelanjaan.",
    ],
    role: "UI/UX designer, app developer",
    facts: [{ term: "Program", detail: "iOS Foundation Program, 2023" }],
  },
  careerspots: {
    line: "Platform lowongan kerja yang mencocokkan lowongan dengan kemampuan kandidat, bukan dengan kata kunci di CV.",
    body: [
      "Job board menguntungkan siapa pun yang paling pandai mengakali filter kata kunci. CareerSpots mencocokkan berdasarkan keahlian dan tujuan yang dinyatakan, sehingga orang yang berganti karier dengan kemampuan yang tepat tidak tersaring hanya karena jabatan terakhirnya berbeda.",
      "Dibangun full-stack: pencarian, pembuat CV, dan notifikasi lowongan yang disesuaikan dengan profil setiap kandidat.",
    ],
  },
  "nusatravel-2023": {
    line: "Karya kompetisi WebIFest yang kemudian menjadi situs Nusa Travel — panduan wisata Nusa Tenggara Timur.",
    body: [
      "Dibuat untuk kompetisi desain web WebIFest: panduan wisata Nusa Tenggara Timur yang mencakup Flores, komodo, tempat menginap, dan persiapan perjalanan.",
      "Idenya bertahan lebih lama dari kompetisinya. Pada 2025 situs ini dibangun ulang dengan Next.js dan React 19, dan kini berjalan sebagai situs tersendiri.",
    ],
    role: "UI/UX designer, frontend developer",
  },
  healthygoods: {
    line: "Aplikasi pemesanan makanan bergizi, lengkap dengan resep untuk memasaknya.",
    body: [
      "Pola makan sehat lebih sering gagal karena urusan logistik daripada kemauan — bahannya merepotkan dan resepnya ada di tempat lain. HealthyGoods menyatukan pesanan dan resep di satu tempat, dengan daftar belanja yang terisi otomatis dari menu yang Anda pilih, dan informasi gizi di setiap item.",
    ],
  },

  /* ---------------- Team members' projects ---------------- */
  "internal-chatbot": {
    line: "Chatbot berbasis RAG yang memungkinkan tim support bertanya dengan bahasa sehari-hari dan mendapatkan solusi tiket sebelumnya, lengkap dengan sumbernya.",
    role: "Full-stack developer",
    status: "Terbatas — proyek internal",
    sector: "AI · Technical support",
    client: "Tools internal, Nutrifood",
    highlights: [
      { value: "Hybrid", label: "Pencarian embedding dan kata kunci, setelah membandingkan beberapa model embedding" },
      { value: "Bersumber", label: "Setiap jawaban mencantumkan tiket asalnya" },
      { value: "Live", label: "Berjalan di staging internal, dipakai tim support" },
    ],
    sections: [
      {
        heading: "Masalahnya",
        body: "Divisi support menangani pertanyaan dalam jumlah besar lewat sistem tiket. Staf baru maupun lama harus mencari manual di antara banyak tiket yang sudah selesai untuk menemukan bagaimana sebuah masalah pernah diselesaikan — lambat, dan bergantung pada tahu kata kunci yang tepat.",
      },
      {
        heading: "Yang dibangun Reza",
        body: "Chatbot internal untuk mencari pengetahuan. Reza merancang dan membangun pipeline retrieval-augmented generation secara utuh, mengintegrasikan vector database untuk pencarian semantik di tiket-tiket lama dan metadata aplikasi, serta mengolah data mentah agar hanya informasi yang berguna yang masuk ke knowledge base. Routing berbasis intent menentukan apakah sebuah pertanyaan membutuhkan solusi tiket sebelumnya atau informasi aplikasi, dan setiap jawaban mencantumkan sumbernya agar tetap berpijak pada data.",
      },
      {
        heading: "Tantangannya",
        body: "LLM kesulitan memahami data tabel mentah dari Excel, jadi ia menulis parser yang mengubah tabel menjadi narasi terstruktur, seperti cara seorang ahli membacanya. Hasil pencarian untuk pertanyaan teknis tidak konsisten sampai ia menggabungkan embedding dengan pencarian kata kunci dan membandingkan beberapa model embedding. Modelnya juga harus mengikuti aturan ketat tanpa mengarang jawaban — diselesaikan dengan menguji beberapa LLM dan menulis system prompt dengan guardrail.",
      },
      {
        heading: "Hasilnya",
        body: "Proyek ini berawal sebagai eksperimen riset, disetujui untuk dikembangkan penuh setelah dipresentasikan di rapat internal, dan kini berjalan di lingkungan staging internal, tempat tim support memakainya untuk menemukan solusi yang relevan lebih cepat dengan lebih sedikit pencarian manual.",
      },
    ],
  },
  "mineral-commodities-bia": {
    line: "Harga emas, perak, dan tembaga dari waktu ke waktu, dengan tren tahunan untuk analisis business intelligence di sektor tambang.",
    role: "Data analyst",
    sector: "Business intelligence",
    body: [
      "Analisis harga komoditas mineral — emas, perak, dan tembaga — dari waktu ke waktu, yang menghitung tren tahunan sebagai insight business intelligence untuk sektor tambang dan komoditas, dengan bisnis mineral Freeport sebagai acuan.",
      "Bryan memimpin analisisnya dari awal sampai akhir di Snowflake: melakukan query pada dataset dan membangun dashboard interaktif yang memvisualisasikan tren untuk pengambilan keputusan.",
    ],
  },
  "ecommerce-bi-analysis": {
    line: "Dashboard e-commerce yang dibangun dari nol — ERD, database, analisis SQL, hingga Power BI.",
    role: "Data analyst",
    body: [
      "Dashboard business intelligence untuk data e-commerce. Dimulai dari ERD untuk menyusun struktur database, dibangun dan di-query di SQL Server, dengan analisis lanjutan menggunakan SQL dan R.",
      "Data yang sudah diolah divisualisasikan di Power BI: tren penjualan, perilaku pelanggan, dan manajemen inventaris dalam satu layar.",
    ],
  },
  "covid19-data-analysis": {
    name: "Analisis Data COVID-19",
    line: "Dampak pandemi di Asia Tenggara — kasus, tingkat kematian, mobilitas, dan tingkat kesembuhan — diolah dan divisualisasikan di Snowflake.",
    role: "Data analyst",
    sector: "Analisis data",
    body: [
      "Analisis dampak COVID-19 di negara-negara Asia Tenggara, dengan pengolahan dan visualisasi data dilakukan langsung di Snowflake.",
      "Cakupannya meliputi jumlah kasus, tingkat kematian, perubahan mobilitas, dan tingkat kesembuhan, untuk gambaran menyeluruh tentang dampak pandemi di kawasan ini.",
    ],
  },
  "bank-loan-prediction": {
    name: "Prediksi Pinjaman Bank",
    line: "Model machine learning yang memprediksi apakah pengajuan pinjaman disetujui atau ditolak.",
    body: [
      "Proyek prediksi pinjaman bank: berdasarkan data yang tersedia tentang pemohon, prediksi apakah pengajuannya akan disetujui atau ditolak.",
      "Bryan membandingkan beberapa teknik klasifikasi — logistic regression, random forest, dan XGBoost — pada data yang sama.",
    ],
  },
  bergambar: {
    line: "Platform komisi yang mempertemukan seniman digital dengan klien yang menginginkan karya custom.",
    sector: "Platform web",
    body: [
      "Bergambar adalah platform komisi seni digital. Seniman memamerkan karya dan menawarkan komisi custom; klien menemukan seniman yang tepat untuk mewujudkan idenya.",
      "Dibangun dengan Laravel dan Bootstrap, dengan Pusher untuk fitur real-time.",
    ],
  },
  "portfolio-website": {
    name: "Website Portofolio",
    line: "Portofolio pribadi dengan React dan Three.js, dilengkapi elemen 3D interaktif.",
    body: [
      "Situs portofolio milik Bryan: responsif, dengan elemen 3D interaktif dari Three.js serta detail proyek dan link ke demo live.",
      "React membuat kontennya dinamis; EmailJS menangani formulir kontak tanpa backend.",
    ],
  },
  "astronomy-picture": {
    line: "Astronomy Picture of the Day dari NASA, diambil setiap hari dan ditampilkan bersama deskripsinya.",
    sector: "Aplikasi web",
    body: [
      "Aplikasi React yang mengambil Astronomy Picture of the Day dari API terbuka NASA dan menampilkannya bersama deskripsinya — dosis harian keindahan kosmos, responsif di semua perangkat.",
    ],
  },
  "weather-app": {
    name: "Aplikasi Cuaca",
    line: "Kondisi cuaca terkini dan prakiraan untuk lokasi mana pun, dari WeatherAPI.",
    sector: "Aplikasi web",
    body: [
      "Aplikasi React yang memakai WeatherAPI untuk menampilkan cuaca real-time di lokasi mana pun: kondisi terkini, prakiraan, dan detail terkait, dalam tata letak yang responsif.",
    ],
  },
  "rl-pursuit-agent": {
    name: "Agen pengejar berbasis RL",
    line: "Agen reinforcement learning yang mengejar target di lingkungan 3D dengan permukaan licin dan rintangan — dibandingkan dengan agen NavMesh.",
    role: "Penulis pertama",
    status: "Terpublikasi",
    sector: "Reinforcement learning · AI game",
    client: "Procedia Computer Science, vol. 269",
    highlights: [
      { value: "4.63s", label: "Agen NavMesh, rata-rata waktu mencapai target" },
      { value: "4.71–5.02s", label: "Agen RL, di berbagai setelan lingkungan" },
      { value: "1", label: "Rintangan dihapus — dan tabrakan agen RL turun drastis" },
    ],
    sections: [
      {
        heading: "Pertanyaannya",
        body: "Seberapa efektif reinforcement learning untuk AI pengejar — agen yang harus mencapai target yang bergerak — ketika lingkungannya tidak bersahabat? Penelitian ini memakai lingkungan game 3D yang dinamis dengan permukaan licin dan rintangan, kondisi yang biasanya sulit ditangani navigasi buatan tangan.",
      },
      {
        heading: "Pendekatannya",
        body: "Kenneth dan rekan penulisnya melatih agen RL dengan curriculum learning, sehingga agen belajar bertahap: pertama menghindari rintangan, lalu memanfaatkan fisika lingkungan — meluncur di permukaan licin — untuk keuntungannya. Performanya dibandingkan dengan agen NavMesh tradisional di lingkungan yang sama.",
      },
      {
        heading: "Hasilnya",
        body: "Agen NavMesh umumnya lebih cepat dan lebih aman, hampir selalu mencapai target dalam 4,63 detik. Agen RL lebih lambat, antara 4,71 dan 5,02 detik, tetapi menunjukkan kemampuan adaptasi yang nyata — terutama di permukaan licin. Performanya sangat bergantung pada setelan lingkungan: menghapus satu rintangan di awal saja sudah meningkatkan performanya secara signifikan dan mengurangi tabrakan.",
      },
      {
        heading: "Artinya",
        body: "RL mampu menangani interaksi fisik yang kompleks yang tidak dimodelkan oleh navigation mesh, tetapi belum tentu bisa konsisten mengalahkan metode tradisional. Jawaban yang berguna adalah kapan memakai yang mana — dan seberapa besar desain lingkungan menentukan hasilnya.",
      },
    ],
  },
};
