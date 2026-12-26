import type { Member } from "./team";

/**
 * Indonesian versions of the team profiles, laid over lib/team.ts. Project
 * entries are translated in content-id.ts with everything else.
 */
type MemberId = Partial<
  Pick<Member, "role" | "line" | "bio" | "focus" | "skills" | "education" | "schooling" | "experience" | "organisations" | "links">
>;

export const teamId: Record<string, MemberId> = {
  marco: {
    role: "Product & full-stack engineer",
    line: "Bekerja di sisi produk dan engineering — riset, antarmuka, API di baliknya, hingga diskusi dengan pihak yang membiayainya.",
    bio: [
      "Marco bergabung di Meikavo setelah bertahun-tahun membangun sistem yang harus berjalan tepat di hari-H — platform kompetisi dan sistem pendaftaran untuk ratusan orang, tanpa kesempatan kedua. Dari situ lahir proyek-proyek klien, lalu produk milik perusahaan sendiri, Conversia dan Bantoo.",
      "Sebelum Meikavo, ia bekerja di Strategic Information Technology BCA Group pada platform OCR yang mengubah proses berbasis kertas menjadi data terstruktur, serta memimpin tim kompetisi beranggotakan 261 orang di UREEKA BINUS.",
      "Benang merahnya adalah wayfinding. Hampir semua yang ia bangun bertujuan mengantar seseorang dari tempatnya sekarang ke hal yang sebenarnya ia cari.",
    ],
    focus: [
      {
        area: "Produk dan desain",
        detail: "Merancang sebelum membangun — riset, wireframe, lalu antarmuka yang bisa dipakai pengguna baru tanpa perlu diajari.",
      },
      {
        area: "Frontend",
        detail: "React dan Next.js, TypeScript, Tailwind. Antarmuka yang tetap cepat dan mudah dibaca di HP Android kelas menengah.",
      },
      {
        area: "Backend",
        detail: "Node dan Express untuk kebutuhan real-time, Laravel untuk domain yang butuh struktur. PostgreSQL dan MySQL, data vektor di Qdrant.",
      },
      {
        area: "Machine learning",
        detail: "Transformers dan PyTorch, dijalankan sendiri, bukan disewa. Retrieval-augmented generation, suara, visi — dan hitungan berapa biaya menjalankan sebuah model.",
      },
    ],
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/marcodavincent/" },
      { label: "GitHub", url: "https://github.com/Marcodave03" },
      { label: "Unduh CV", url: "/marco-davincent-dermawan-cv.pdf", download: true },
    ],
  },
  reza: {
    role: "Full-stack & AI engineer",
    line: "Membangun aplikasi full-stack yang tetap andal saat sudah diandalkan banyak orang — beserta fitur RAG dan LLM di atasnya.",
    bio: [
      "Reza menempuh studi Ilmu Komputer di BINUS University, dengan minat besar pada AI engineering dan sistem cerdas. Ia membangun dan merawat aplikasi web dengan fokus pada keandalan, performa, dan menyelesaikan masalah yang benar-benar ada di depannya.",
      "Di Nutrifood — perusahaan di balik Tropicana Slim dan NutriSari — ia memperbarui versi aplikasi, menyiapkan CI/CD dengan Docker, dan membawa chatbot RAG internal dari eksperimen riset menjadi tools yang kini dipakai tim support.",
      "Sebelumnya ia menjabat Manager of Corporate Relations di BINUS English Club, memimpin delapan orang dan melipatgandakan jumlah kemitraan klub, termasuk dengan brand nasional seperti Blibli dan HokBen.",
    ],
    focus: [
      {
        area: "Pengembangan full-stack",
        detail: "REST API, desain database, dan aplikasi web di atasnya, dengan Ruby on Rails, Node.js, Next.js, dan React.",
      },
      {
        area: "AI terapan",
        detail: "Retrieval-augmented generation dengan LangChain, LLM lokal maupun berbasis API, pencarian hybrid, dan prompt dengan guardrail agar jawaban tetap berpijak pada data.",
      },
      {
        area: "Pencarian vektor",
        detail: "Qdrant dan Weaviate, dengan model embedding yang diuji terhadap pertanyaan sungguhan, bukan dipilih karena reputasi.",
      },
      {
        area: "Keandalan dan delivery",
        detail: "Pipeline CI/CD dan Docker, pembaruan versi, dan perbaikan keamanan — agar yang berjalan di development tetap berjalan di production.",
      },
    ],
    education: "BINUS University — Ilmu Komputer",
    schooling: [
      { school: "BINUS University", degree: "S1 Ilmu Komputer — IPK 3,68/4,00", year: "2022 — 2026" },
      { school: "SMAN 10 Tangerang", degree: "IPA", year: "2019 — 2022" },
    ],
    experience: [
      {
        year: "2025 — 2026",
        role: "Application Developer Intern",
        org: "Nutrifood · Jakarta",
        detail:
          "Meningkatkan keandalan sistem dengan memperbarui versi aplikasi dan membangun pipeline CI/CD dengan Docker. Mengembangkan chatbot AI internal berbasis retrieval-augmented generation, dari tahap riset hingga deployment. Menjaga stabilitas aplikasi web — menyelesaikan masalah teknis, memperkuat keamanan, dan menghadirkan fitur praktis untuk operasional harian.",
      },
    ],
    organisations: [
      {
        year: "2024 — 2025",
        role: "Manager of Corporate Relations",
        org: "BINUS English Club (BNEC)",
        detail:
          "Memimpin tim beranggotakan 8 orang yang mengelola kemitraan BNEC. Menjalin kerja sama dengan brand nasional seperti Blibli dan HokBen, sehingga jumlah kemitraan naik dua kali lipat dari tahun sebelumnya; melipatgandakan pemakaian merchant oleh anggota dan memindahkan promosi ke LINE Official Account.",
      },
    ],
  },
  bryan: {
    role: "Data & full-stack engineer",
    line: "Bekerja di titik temu data dan produk — desain database, analitik, dashboard business intelligence, serta aplikasi web di sekitarnya.",
    bio: [
      "Bryan menempuh studi Ilmu Komputer di BINUS University dengan spesialisasi teknologi database. Ia bekerja di bidang pengembangan web full-stack, desain database, analisis data, dan business intelligence.",
      "Ia memakai SQL untuk mengolah data, Power BI dan Snowflake untuk dashboard, serta Python untuk model prediktif — dengan tujuan mengubah data yang sudah dimiliki bisnis menjadi keputusan yang bisa dijalankan.",
      "Di BINUS English Club ia menangani sisi bisnis: perjanjian kemitraan, negosiasi dengan merchant dan media partner, serta materi promosi yang menyertainya.",
    ],
    focus: [
      {
        area: "Data dan business intelligence",
        detail: "Arsitektur database, pemodelan data, dan query SQL yang kompleks, dengan dashboard interaktif di Power BI dan Snowflake.",
      },
      {
        area: "Desain database",
        detail: "Desain relasional mulai dari ERD, di PostgreSQL dan SQL Server — disusun untuk pertanyaan yang akan diajukan bisnis.",
      },
      {
        area: "Web full-stack",
        detail: "Laravel di backend, Tailwind dan Bootstrap di frontend, serta React dan Three.js untuk tampilan interaktif.",
      },
      {
        area: "Machine learning",
        detail: "Model klasifikasi dengan Python — logistic regression, random forest, dan XGBoost, dibandingkan pada data yang sama.",
      },
    ],
    education: "BINUS University — Ilmu Komputer",
    schooling: [
      {
        school: "BINUS University, Alam Sutera",
        degree: "S1 Ilmu Komputer",
        year: "2022 — 2026",
        note: "Proyek Moderasi Beragama, kolaborasi Character Building Development Center BINUS dengan Kementerian Riset, Teknologi, dan Pendidikan Tinggi.",
      },
      { school: "SMA Negeri 2 KS Cilegon", degree: "IPA", year: "2019 — 2022" },
    ],
    organisations: [
      {
        year: "2023 — sekarang",
        role: "Staf Divisi Corporate",
        org: "BINUS English Club (BNEC)",
        detail:
          "Menyusun 3 memorandum of agreement untuk kemitraan. Menghubungi lebih dari 30 calon mitra dan mendapatkan 3 mitra baru; menegosiasikan diskon 10–30% untuk anggota dengan merchant. Merancang lebih dari 8 reels dan poster promosi yang menaikkan engagement mitra sebesar 20%.",
      },
      {
        year: "2024",
        role: "Staf Marketing & Media Relations Coordinator",
        org: "Company Visit BNEC × RocketIndo",
        detail:
          "Bernegosiasi dengan 8 media partner dan mendapatkan lebih dari 5 kemitraan; menyusun dan memfinalisasi lebih dari 5 perjanjian serta menjadi narahubung utama media partner. Mendampingi peserta di hari acara sebagai PIC.",
      },
      {
        year: "2024",
        role: "Staf Marketing",
        org: "New Member Recruitment BNEC",
        detail:
          "Merancang kartu nama dan kartu stempel, reels Instagram, serta 10 pesan promosi, dan mendampingi calon anggota hingga bergabung.",
      },
    ],
  },
  kenneth: {
    role: "AI research engineer",
    line: "Meneliti agen reinforcement learning — penulis pertama paper di Procedia Computer Science tentang AI pengejar di lingkungan 3D yang dinamis dan penuh batasan.",
    bio: [
      "Kenneth menangani sisi riset AI di Meikavo: bagaimana agen berbasis pembelajaran berperilaku ketika dunia di sekitarnya bergerak dan hukum fisikanya membatasi apa yang bisa dilakukan.",
      "Ia adalah penulis pertama “Learning-based AI pursuit in dynamic environments with environmental constraints”, yang terbit di Procedia Computer Science pada 2025 bersama rekan penulis dari BINUS University. Penelitian ini melatih agen reinforcement learning dengan curriculum learning dan membandingkannya dengan agen NavMesh tradisional.",
      "Keahlian praktis di baliknya: tahu kapan model yang dilatih mengalahkan solusi buatan tangan — dan kapan tidak.",
    ],
    focus: [
      {
        area: "Reinforcement learning",
        detail: "Melatih agen yang belajar dari lingkungannya, dengan curriculum learning untuk membangun kemampuan secara bertahap.",
      },
      {
        area: "AI untuk game dan simulasi",
        detail: "Pengejaran dan navigasi di lingkungan 3D — rintangan, permukaan licin, dan fisika yang bisa dimanfaatkan agen.",
      },
      {
        area: "Benchmarking",
        detail: "Mengukur agen hasil pembelajaran terhadap metode tradisional seperti NavMesh dari sisi kecepatan, keamanan, dan tabrakan.",
      },
      {
        area: "Penulisan ilmiah",
        detail: "Membawa sebuah eksperimen hingga terbit sebagai publikasi yang telah melalui peer review.",
      },
    ],
    skills: ["Reinforcement learning", "Curriculum learning", "Machine learning", "AI game", "NavMesh", "Simulasi 3D", "Riset"],
  },
  mexs: {},
};
