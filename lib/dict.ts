/**
 * Every piece of interface text on the public site, in English and
 * Indonesian. Content (case studies, profiles) is translated separately in
 * content-id.ts and team-id.ts; this file is the chrome around it.
 *
 * `id` is typed as `Dict`, so a key added to English and forgotten in
 * Indonesian is a type error rather than a blank on the page.
 */
export type Lang = "en" | "id";
export const LANGS: Lang[] = ["en", "id"];

const en = {
  langName: "English",
  common: {
    startProject: "Start a project",
    seeWork: "See our work",
    skip: "Skip to content",
    homeAria: "Meikavo Solutions — home",
    sectionsAria: "Sections",
    language: "Language",
    menu: "Menu",
    close: "Close",
    tagline: "Software & AI consultancy",
    basedIn: "Jakarta, Indonesia — GMT+7",
    swipe: "Swipe for more",
    contactLine: "Have a project in mind?",
  },
  nav: {
    home: "Home",
    services: "Services",
    portfolio: "Portfolio",
    team: "Team",
    about: "About",
    contact: "Contact",
    process: "Process",
    clientWork: "Client work",
  },
  theme: {
    light: "Light",
    dark: "Dark",
    aria: (now: string, next: string) => `Theme: ${now}. Switch to ${next.toLowerCase()}.`,
  },
  /** What the page-transition cover says for each top-level route. */
  cover: { services: "SERVICES", portfolio: "PORTFOLIO", team: "TEAM", about: "ABOUT", contact: "CONTACT" } as Record<string, string>,
  footer: {
    ask: "Have a system that needs building?",
    askBody: "Tell us what it is and who it is for. That is usually enough for us to say how we would approach it.",
    work: "Work",
    company: "Company",
    products: "Our products",
  },
  meta: {
    title: "Meikavo Solutions — Software & AI consultancy",
    description:
      "Meikavo Solutions designs, builds and runs software for Indonesian businesses: custom platforms, AI integration, ERP and POS, and company websites. Makers of Conversia and Bantoo.",
    ogDescription:
      "Custom software, AI integration, ERP and company websites from Jakarta. Makers of Conversia and Bantoo; builders for Sasco Group, Eden Clinic, Nuat Time and more.",
  },
  hero: {
    badge: "Software & AI consultancy — Jakarta, Indonesia",
    lines: ["We build the software", "your business", "runs on"],
    body: "Meikavo designs, builds and runs custom software, AI and company websites for Indonesian businesses — from a fishing port in Batam to a clinic in Gading Serpong — and makes two products of its own, Conversia and Bantoo.",
    statClients: "Client projects live",
    statProducts: "Products of our own",
    statServices: "Service areas",
  },
  home: {
    builtFor: "Built and running for",
    clientsAria: "Clients and products",
    whatEyebrow: "What we do",
    whatTitle: "One team, from the first idea to the system in production.",
    whatBlurb:
      "We are a small consultancy that designs, engineers and runs software for businesses — and builds products of our own, so we know what it takes to keep a system alive after launch.",
    whatAction: "All services and how we work",
    workEyebrow: "Selected work",
    workTitle: "Real systems, for real businesses.",
    workBlurb:
      "Every project here is live and in use — client sites and platforms we built and still look after, and the products we run ourselves.",
    seeAll: (n: number) => `See all ${n} projects`,
    viewPortfolio: "View the full portfolio",
    processEyebrow: "How we work",
    processTitle: "Four steps, no surprises.",
    processBlurb: "You see working software every week, and you always know what the next one holds.",
    processAction: "More on our process",
    ctaEyebrow: "Next project",
    ctaTitle: "Tell us what your business needs to run better.",
    ctaBody:
      "A short call is usually enough to tell you whether to build, buy or wait — and what it would take. No cost, no commitment.",
  },
  steps: {
    label: (n: number, time: string) => `Step ${n} · ${time}`,
    items: [
      {
        name: "Discover",
        time: "1–2 weeks",
        detail:
          "We learn how the business runs today, who will use the system, and what success looks like. You get a written scope, a timeline and a fixed estimate.",
      },
      {
        name: "Design",
        time: "1–3 weeks",
        detail:
          "Flows and interfaces in Figma, tested with the people who will use them, with the architecture decided before a line of production code is written.",
      },
      {
        name: "Build",
        time: "Weekly releases",
        detail:
          "Working software every week on a staging link you can click through, so feedback lands while it is still cheap to act on.",
      },
      {
        name: "Run",
        time: "Ongoing",
        detail:
          "Launch, hosting, monitoring and handover. Then we stay on for fixes and the next round of features, or train your team to take it over.",
      },
    ],
  },
  services: {
    metaDescription:
      "Custom software, AI integration, ERP and POS, company websites, data and analytics, and support — and the four-step process every Meikavo engagement follows.",
    eyebrow: "Services",
    title: "What we do, and how we do it.",
    blurb:
      "From a first conversation about what to build to the system running in production — design, engineering, AI and support, under one roof.",
    proofEyebrow: "In practice",
    proofTitle: "Each service, shipped.",
    proofBlurb: "The same services, as they look in projects that are live today.",
    processEyebrow: "Process",
    processTitle: "Four steps, every engagement.",
    processBlurb: "You see working software early, and you always know what the next week holds.",
    modelsEyebrow: "Ways to work with us",
    modelsTitle: "Pick the shape that fits.",
    goodFor: "Good for:",
    models: [
      {
        name: "Fixed-scope project",
        detail:
          "A defined system, a fixed price and a delivery date — agreed after the discovery step, so the estimate rests on facts rather than guesses.",
        fit: "Company websites, a new module, an MVP",
      },
      {
        name: "Product partnership",
        detail:
          "A dedicated team working with you sprint by sprint on a product that keeps evolving, with a weekly release and a shared roadmap.",
        fit: "Platforms, SaaS, internal systems that grow",
      },
      {
        name: "Run and support",
        detail:
          "Hosting, monitoring, fixes and small improvements on a monthly retainer — for systems we built, or ones we take over.",
        fit: "Anything already live",
      },
    ],
    stackEyebrow: "Technology",
    stackTitle: "What we build with.",
    closing: "Not sure which of these you need? That is what the first call is for.",
  },
  portfolio: {
    metaDescription:
      "Case studies from Meikavo Solutions: Sasco Group, Selera Tata Sentosa, Eden Clinic, Nuat Time and LuxQuant, and our own products Conversia, Conversia Map, Bantoo and Bantoo Hub.",
    eyebrow: (n: number) => `Portfolio — ${n} projects`,
    title: "Work we are proud to put our name on.",
    blurb: "Every project below is live or launching — what the client needed, what we built, and how it turned out.",
    closing: "Your project could be the next one here.",
  },
  caseStudy: {
    metaTitle: (name: string) => `${name} — case study`,
    breadcrumb: "Breadcrumb",
    visit: (label: string) => `Visit ${label}`,
    owner: "Owner",
    client: "Client",
    sector: "Sector",
    year: "Year",
    status: "Status",
    coverAlt: (name: string) => `${name} — the live site`,
    highlights: "Highlights",
    overview: "Overview",
    whatWeDid: "What we did",
    builtWith: "Built with",
    screens: "Screens",
    screenAlt: (name: string, n: number) => `${name} — screen ${n}`,
    next: "Next case study",
    nextAria: "Next project",
  },
  card: {
    ourProduct: "Our product",
    client: "Client",
    viewCase: "View case study",
    personal: "Personal",
    paper: "Paper",
    viewProject: "View project",
    readStudy: "Read the study",
    workshop: "Still in the workshop",
  },
  team: {
    metaDescription:
      "The people behind Meikavo Solutions — product, full-stack, data and AI research. Each profile carries its own portfolio.",
    eyebrow: (n: number) => `Team — ${n} people`,
    title: "Small team, whole stack.",
    blurb:
      "Product and engineering, full-stack, data and AI research. The people you talk to are the people who write the code — open any profile to see their own portfolio.",
    cta: "Want this team on your project? Tell us what you are building.",
    workWithUs: "Work with us",
    portraitAlt: (name: string) => `Portrait of ${name}`,
    comingSoon: "Profile coming soon",
  },
  member: {
    metaDescription: (name: string, role: string, line: string) => `${name}, ${role} at Meikavo Solutions. ${line}`,
    metaPending: (name: string) => `${name} at Meikavo Solutions.`,
    back: "← The team",
    role: "Role",
    education: "Education",
    based: "Based in",
    basedValue: "Jakarta, Indonesia",
    projects: "Personal projects",
    publications: "Publications",
    placings: "Placings",
    pending: (short: string) => `${short} is part of the Meikavo team. A full profile is on its way.`,
    focusEyebrow: "Focus",
    focusTitle: (short: string) => `What ${short} does`,
    researchEyebrow: "Research",
    portfolioEyebrow: "Personal portfolio",
    portfolioTitle: (short: string) => `${short}'s own work`,
    portfolioBlurb: (short: string) => `Projects ${short} built personally — separate from Meikavo's client work.`,
    count: (n: number, kind: "project" | "paper" | "model") =>
      `${n} ${kind}${n === 1 ? "" : "s"}`,
    careerEyebrow: "Career",
    careerTitle: "Experience",
    orgEyebrow: "Beyond work",
    orgTitle: "Organisations",
    eduEyebrow: "Education",
    eduTitle: (short: string) => `Where ${short} studied`,
    recognitionEyebrow: "Recognition",
    recognitionTitle: "Placings and certifications",
    alsoAt: "Also at Meikavo",
    soon: "Soon",
    teamAria: "Team",
  },
  detail: {
    year: "Year",
    role: "Role",
    area: "Area",
    context: "Context",
    status: "Status",
    builtWith: "Built with",
    screens: "Screens",
    nextIn: (title: string) => `Next in ${title.toLowerCase()}`,
    nextAria: "Next project",
    mockupAlt: (name: string) => `${name} — project mockup`,
    screenAlt: (name: string, n: number) => `${name} — screen ${n}`,
    back: (short: string, title: string) => `${short}'s portfolio · ${title}`,
  },
  models: {
    model: "Model",
    does: "What it does",
    weights: "Weights",
    kind: "Kind",
    size: "Size",
    note: "Every model runs locally. Sizes are parameter counts.",
    category: { Language: "Language", Audio: "Audio", Vision: "Vision", Multimodal: "Multimodal", Generative: "Generative" } as Record<string, string>,
  },
  about: {
    metaDescription:
      "Meikavo Solutions is a software and AI consultancy in Jakarta. We build our own products — Conversia and Bantoo — and the systems our clients run on.",
    eyebrow: "About Meikavo",
    title: "A software company that also builds its own products.",
    lead: "Meikavo is a software and AI consultancy. We build the whole thing — the research, the interface, the system behind it, and the support after launch.",
    clientsBefore: "We work with a small number of clients at a time — ",
    and: " and ",
    clientsAfter:
      " among them — and alongside that we build and run products of our own: Conversia, an AI avatar platform, and Bantoo, a cloud ERP for Indonesian businesses.",
    running:
      "Running our own products means we know what it costs to keep a system alive after the launch party, and we design for that from the first week.",
    based: "Based in",
    clientProjects: "Client projects",
    ownProducts: "Own products",
    team: "Team",
    people: (n: number) => `${n} people`,
    principlesEyebrow: "Principles",
    principlesTitle: "How we work.",
    principles: [
      {
        title: "We build what we sell",
        detail:
          "Conversia and Bantoo are ours, in production, with real customers. Every recommendation we make to a client has been tested on a product we have to keep running ourselves.",
      },
      {
        title: "Designed before it is built",
        detail:
          "Every engagement starts with the people who will use the system. Flows and interfaces are settled in design, where a change costs an afternoon rather than a sprint.",
      },
      {
        title: "Fast on the phone your customer holds",
        detail:
          "Most Indonesian users are on a mid-range Android phone over a patchy connection. That is the device we test on, and the budget every page has to fit.",
      },
      {
        title: "AI where it earns its place",
        detail:
          "We use models where they measurably save time or money, run them locally when the data cannot leave, and tell you plainly when a simpler tool would do.",
      },
    ],
    teamEyebrow: "People",
    teamTitle: "The team.",
    allProfiles: "All profiles",
  },
  contact: {
    metaDescription:
      "Start a project with Meikavo Solutions — custom software, AI integration, ERP and company websites from Jakarta.",
    title: "Start a project",
    lead: "Tell us what the business needs and who it is for. A short call is usually enough to say whether to build, buy or wait — at no cost.",
    emailUs: "Email us",
    subject: "New project — Meikavo",
    briefHeading: "What helps in a first message",
    brief: [
      "What the business does, and what is not working today",
      "Who will use the system — staff, customers, or both",
      "Any deadline that cannot move",
      "A budget range, if you have one",
    ],
    briefNote: "If you do not know some of these yet, say so — working it out together is part of the job.",
    emailNote: "The fastest way to reach us. We reply within one working day.",
    conversiaNote: "Our AI avatar platform, if that is what brought you here.",
    bantooNote: "Our cloud ERP and point of sale for Indonesian businesses.",
    based: "Based in",
    basedNote: "Working with clients across Indonesia, on site or remote.",
  },
  notFound: {
    title: "No page here",
    body: "This page does not exist — or it moved when the site was rebuilt. One of these will get you where you were going.",
  },
  error: {
    eyebrow: "Something broke",
    title: "This page tripped over itself",
    body: "An error stopped this page from loading. It is on our side, not yours — try again, and if it keeps happening, let us know.",
    retry: "Try again",
    home: "Back to home",
    code: "Error reference",
  },
};

export type Dict = typeof en;

const id: Dict = {
  langName: "Bahasa Indonesia",
  common: {
    startProject: "Mulai proyek",
    seeWork: "Lihat karya kami",
    skip: "Langsung ke konten",
    homeAria: "Meikavo Solutions — beranda",
    sectionsAria: "Navigasi",
    language: "Bahasa",
    menu: "Menu",
    close: "Tutup",
    tagline: "Konsultan software & AI",
    basedIn: "Jakarta, Indonesia — WIB",
    swipe: "Geser untuk lihat lainnya",
    contactLine: "Punya proyek yang mau dibangun?",
  },
  nav: {
    home: "Beranda",
    services: "Layanan",
    portfolio: "Portofolio",
    team: "Tim",
    about: "Tentang",
    contact: "Kontak",
    process: "Proses",
    clientWork: "Proyek klien",
  },
  theme: {
    light: "Terang",
    dark: "Gelap",
    aria: (now: string, next: string) => `Tema: ${now}. Ganti ke ${next.toLowerCase()}.`,
  },
  cover: { services: "LAYANAN", portfolio: "PORTOFOLIO", team: "TIM", about: "TENTANG", contact: "KONTAK" },
  footer: {
    ask: "Punya sistem yang perlu dibangun?",
    askBody: "Ceritakan sistemnya dan untuk siapa. Biasanya itu sudah cukup bagi kami untuk menjelaskan bagaimana kami akan menggarapnya.",
    work: "Karya",
    company: "Perusahaan",
    products: "Produk kami",
  },
  meta: {
    title: "Meikavo Solutions — Konsultan software & AI",
    description:
      "Meikavo Solutions merancang, membangun, dan mengelola software untuk bisnis di Indonesia: platform custom, integrasi AI, ERP dan POS, serta website perusahaan. Pembuat Conversia dan Bantoo.",
    ogDescription:
      "Software custom, integrasi AI, ERP, dan website perusahaan dari Jakarta. Pembuat Conversia dan Bantoo; dipercaya Sasco Group, Eden Clinic, Nuat Time, dan lainnya.",
  },
  hero: {
    badge: "Konsultan software & AI — Jakarta, Indonesia",
    lines: ["Software yang", "menggerakkan", "bisnis Anda"],
    body: "Meikavo merancang, membangun, dan mengelola software custom, solusi AI, dan website perusahaan untuk bisnis di Indonesia — dari pelabuhan perikanan di Batam hingga klinik di Gading Serpong — serta mengembangkan dua produk sendiri, Conversia dan Bantoo.",
    statClients: "Proyek klien berjalan",
    statProducts: "Produk milik sendiri",
    statServices: "Bidang layanan",
  },
  home: {
    builtFor: "Dibangun dan berjalan untuk",
    clientsAria: "Klien dan produk",
    whatEyebrow: "Yang kami kerjakan",
    whatTitle: "Satu tim, dari ide pertama hingga sistem siap dipakai.",
    whatBlurb:
      "Kami konsultan kecil yang merancang, membangun, dan mengelola software untuk bisnis — sekaligus mengembangkan produk sendiri, jadi kami paham apa yang dibutuhkan agar sistem tetap hidup setelah diluncurkan.",
    whatAction: "Semua layanan dan cara kerja kami",
    workEyebrow: "Karya pilihan",
    workTitle: "Sistem nyata untuk bisnis nyata.",
    workBlurb:
      "Semua proyek di sini sudah live dan dipakai — situs dan platform klien yang kami bangun dan masih kami rawat, serta produk yang kami jalankan sendiri.",
    seeAll: (n: number) => `Lihat semua ${n} proyek`,
    viewPortfolio: "Lihat portofolio lengkap",
    processEyebrow: "Cara kami bekerja",
    processTitle: "Empat langkah, tanpa kejutan.",
    processBlurb: "Setiap minggu Anda melihat software yang sudah bisa dicoba, dan selalu tahu apa yang dikerjakan berikutnya.",
    processAction: "Selengkapnya tentang proses kami",
    ctaEyebrow: "Proyek berikutnya",
    ctaTitle: "Ceritakan apa yang dibutuhkan bisnis Anda.",
    ctaBody:
      "Satu panggilan singkat biasanya cukup untuk menentukan apakah sebaiknya membangun, membeli, atau menunggu — dan apa saja yang diperlukan. Gratis, tanpa komitmen.",
  },
  steps: {
    label: (n: number, time: string) => `Langkah ${n} · ${time}`,
    items: [
      {
        name: "Riset",
        time: "1–2 minggu",
        detail:
          "Kami mempelajari cara bisnis Anda berjalan saat ini, siapa yang akan memakai sistemnya, dan seperti apa hasil yang dianggap berhasil. Anda menerima scope tertulis, timeline, dan estimasi biaya yang pasti.",
      },
      {
        name: "Desain",
        time: "1–3 minggu",
        detail:
          "Alur dan antarmuka dirancang di Figma dan diuji bersama calon penggunanya. Arsitektur diputuskan sebelum satu baris kode produksi ditulis.",
      },
      {
        name: "Bangun",
        time: "Rilis mingguan",
        detail:
          "Setiap minggu ada software yang bisa Anda coba lewat link staging, jadi masukan datang selagi perubahan masih murah untuk dilakukan.",
      },
      {
        name: "Jalankan",
        time: "Berkelanjutan",
        detail:
          "Peluncuran, hosting, monitoring, dan serah terima. Setelah itu kami tetap mendampingi untuk perbaikan dan fitur berikutnya, atau melatih tim Anda untuk mengambil alih.",
      },
    ],
  },
  services: {
    metaDescription:
      "Software custom, integrasi AI, ERP dan POS, website perusahaan, data dan analitik, serta support — dan empat langkah yang kami jalankan di setiap proyek.",
    eyebrow: "Layanan",
    title: "Apa yang kami kerjakan, dan bagaimana caranya.",
    blurb:
      "Dari obrolan pertama tentang apa yang perlu dibangun hingga sistemnya berjalan — desain, engineering, AI, dan support dalam satu atap.",
    proofEyebrow: "Dalam praktik",
    proofTitle: "Setiap layanan, sudah terbukti.",
    proofBlurb: "Layanan yang sama, seperti yang terlihat di proyek-proyek yang sudah live saat ini.",
    processEyebrow: "Proses",
    processTitle: "Empat langkah di setiap proyek.",
    processBlurb: "Anda melihat software yang berjalan sejak awal, dan selalu tahu rencana minggu berikutnya.",
    modelsEyebrow: "Cara bekerja sama",
    modelsTitle: "Pilih model yang paling cocok.",
    goodFor: "Cocok untuk:",
    models: [
      {
        name: "Proyek dengan scope tetap",
        detail:
          "Sistem yang jelas, harga tetap, dan tanggal serah terima — disepakati setelah tahap riset, sehingga estimasinya berdasarkan fakta, bukan tebakan.",
        fit: "Website perusahaan, modul baru, MVP",
      },
      {
        name: "Kemitraan produk",
        detail:
          "Tim khusus yang bekerja bersama Anda sprint demi sprint untuk produk yang terus berkembang, dengan rilis mingguan dan roadmap bersama.",
        fit: "Platform, SaaS, sistem internal yang terus tumbuh",
      },
      {
        name: "Pengelolaan dan support",
        detail:
          "Hosting, monitoring, perbaikan, dan pengembangan kecil dengan biaya bulanan — untuk sistem yang kami bangun maupun yang kami ambil alih.",
        fit: "Sistem apa pun yang sudah live",
      },
    ],
    stackEyebrow: "Teknologi",
    stackTitle: "Teknologi yang kami pakai.",
    closing: "Belum yakin mana yang Anda butuhkan? Justru itu gunanya panggilan pertama.",
  },
  portfolio: {
    metaDescription:
      "Studi kasus Meikavo Solutions: Sasco Group, Selera Tata Sentosa, Eden Clinic, Nuat Time, dan LuxQuant, serta produk kami sendiri: Conversia, Conversia Map, Bantoo, dan Bantoo Hub.",
    eyebrow: (n: number) => `Portofolio — ${n} proyek`,
    title: "Karya yang kami banggakan.",
    blurb: "Semua proyek di bawah ini sudah live atau segera diluncurkan — apa yang dibutuhkan klien, apa yang kami bangun, dan bagaimana hasilnya.",
    closing: "Proyek Anda bisa jadi yang berikutnya di sini.",
  },
  caseStudy: {
    metaTitle: (name: string) => `${name} — studi kasus`,
    breadcrumb: "Navigasi halaman",
    visit: (label: string) => `Kunjungi ${label}`,
    owner: "Pemilik",
    client: "Klien",
    sector: "Sektor",
    year: "Tahun",
    status: "Status",
    coverAlt: (name: string) => `${name} — tampilan situsnya`,
    highlights: "Sorotan",
    overview: "Ringkasan",
    whatWeDid: "Yang kami kerjakan",
    builtWith: "Teknologi",
    screens: "Tampilan",
    screenAlt: (name: string, n: number) => `${name} — tampilan ${n}`,
    next: "Studi kasus berikutnya",
    nextAria: "Proyek berikutnya",
  },
  card: {
    ourProduct: "Produk kami",
    client: "Klien",
    viewCase: "Lihat studi kasus",
    personal: "Pribadi",
    paper: "Paper",
    viewProject: "Lihat proyek",
    readStudy: "Baca penelitiannya",
    workshop: "Masih dalam pengerjaan",
  },
  team: {
    metaDescription:
      "Orang-orang di balik Meikavo Solutions — produk, full-stack, data, dan riset AI. Setiap profil punya portofolionya sendiri.",
    eyebrow: (n: number) => `Tim — ${n} orang`,
    title: "Tim kecil, kemampuan lengkap.",
    blurb:
      "Produk dan engineering, full-stack, data, dan riset AI. Orang yang Anda ajak bicara adalah orang yang menulis kodenya — buka profil mana pun untuk melihat portofolio masing-masing.",
    cta: "Ingin tim ini menggarap proyek Anda? Ceritakan apa yang sedang Anda bangun.",
    workWithUs: "Bekerja sama dengan kami",
    portraitAlt: (name: string) => `Foto ${name}`,
    comingSoon: "Profil segera hadir",
  },
  member: {
    metaDescription: (name: string, role: string, line: string) => `${name}, ${role} di Meikavo Solutions. ${line}`,
    metaPending: (name: string) => `${name} di Meikavo Solutions.`,
    back: "← Tim",
    role: "Peran",
    education: "Pendidikan",
    based: "Domisili",
    basedValue: "Jakarta, Indonesia",
    projects: "Proyek pribadi",
    publications: "Publikasi",
    placings: "Prestasi",
    pending: (short: string) => `${short} adalah bagian dari tim Meikavo. Profil lengkapnya segera hadir.`,
    focusEyebrow: "Fokus",
    focusTitle: (short: string) => `Keahlian ${short}`,
    researchEyebrow: "Riset",
    portfolioEyebrow: "Portofolio pribadi",
    portfolioTitle: (short: string) => `Karya ${short}`,
    portfolioBlurb: (short: string) => `Proyek yang dibangun ${short} secara pribadi — terpisah dari proyek klien Meikavo.`,
    count: (n: number, kind: "project" | "paper" | "model") =>
      `${n} ${kind === "project" ? "proyek" : kind === "paper" ? "paper" : "model"}`,
    careerEyebrow: "Karier",
    careerTitle: "Pengalaman",
    orgEyebrow: "Di luar pekerjaan",
    orgTitle: "Organisasi",
    eduEyebrow: "Pendidikan",
    eduTitle: (short: string) => `Riwayat pendidikan ${short}`,
    recognitionEyebrow: "Penghargaan",
    recognitionTitle: "Prestasi dan sertifikasi",
    alsoAt: "Juga di Meikavo",
    soon: "Segera",
    teamAria: "Tim",
  },
  detail: {
    year: "Tahun",
    role: "Peran",
    area: "Bidang",
    context: "Konteks",
    status: "Status",
    builtWith: "Teknologi",
    screens: "Tampilan",
    nextIn: (title: string) => `Berikutnya di ${title.toLowerCase()}`,
    nextAria: "Proyek berikutnya",
    mockupAlt: (name: string) => `${name} — tampilan proyek`,
    screenAlt: (name: string, n: number) => `${name} — tampilan ${n}`,
    back: (short: string, title: string) => `Portofolio ${short} · ${title}`,
  },
  models: {
    model: "Model",
    does: "Fungsinya",
    weights: "Bobot",
    kind: "Jenis",
    size: "Ukuran",
    note: "Semua model berjalan secara lokal. Ukuran adalah jumlah parameter.",
    category: { Language: "Bahasa", Audio: "Audio", Vision: "Visi", Multimodal: "Multimodal", Generative: "Generatif" },
  },
  about: {
    metaDescription:
      "Meikavo Solutions adalah konsultan software dan AI di Jakarta. Kami membangun produk sendiri — Conversia dan Bantoo — serta sistem yang menjalankan bisnis klien kami.",
    eyebrow: "Tentang Meikavo",
    title: "Perusahaan software yang juga membangun produknya sendiri.",
    lead: "Meikavo adalah konsultan software dan AI. Kami mengerjakan semuanya — riset, antarmuka, sistem di baliknya, hingga support setelah peluncuran.",
    clientsBefore: "Kami hanya menangani sedikit klien dalam satu waktu — di antaranya ",
    and: " dan ",
    clientsAfter:
      " — dan di samping itu kami membangun serta mengelola produk sendiri: Conversia, platform avatar AI, dan Bantoo, ERP berbasis cloud untuk bisnis Indonesia.",
    running:
      "Karena menjalankan produk sendiri, kami tahu berapa biaya menjaga sebuah sistem tetap hidup setelah euforia peluncuran usai — dan kami merancangnya dengan memperhitungkan hal itu sejak minggu pertama.",
    based: "Lokasi",
    clientProjects: "Proyek klien",
    ownProducts: "Produk sendiri",
    team: "Tim",
    people: (n: number) => `${n} orang`,
    principlesEyebrow: "Prinsip",
    principlesTitle: "Cara kami bekerja.",
    principles: [
      {
        title: "Kami membangun produk sendiri",
        detail:
          "Conversia dan Bantoo adalah milik kami, berjalan di produksi dengan pelanggan sungguhan. Setiap rekomendasi yang kami berikan ke klien sudah teruji di produk yang harus kami rawat sendiri.",
      },
      {
        title: "Dirancang sebelum dibangun",
        detail:
          "Setiap proyek dimulai dari orang yang akan memakai sistemnya. Alur dan antarmuka dimatangkan di tahap desain, saat sebuah perubahan cukup memakan satu sore, bukan satu sprint.",
      },
      {
        title: "Cepat di HP pelanggan Anda",
        detail:
          "Sebagian besar pengguna di Indonesia memakai HP Android kelas menengah dengan koneksi yang tidak selalu stabil. Itulah perangkat yang kami pakai untuk menguji, dan batas performa yang harus dipenuhi setiap halaman.",
      },
      {
        title: "AI hanya di tempat yang tepat",
        detail:
          "Kami memakai AI di tempat yang terbukti menghemat waktu atau biaya, menjalankannya secara lokal bila data tidak boleh keluar, dan berterus terang kalau alat yang lebih sederhana sudah cukup.",
      },
    ],
    teamEyebrow: "Tim",
    teamTitle: "Orang-orang di balik Meikavo.",
    allProfiles: "Semua profil",
  },
  contact: {
    metaDescription:
      "Mulai proyek bersama Meikavo Solutions — software custom, integrasi AI, ERP, dan website perusahaan dari Jakarta.",
    title: "Mulai proyek",
    lead: "Ceritakan apa yang dibutuhkan bisnis Anda dan untuk siapa. Satu panggilan singkat biasanya cukup untuk menentukan apakah sebaiknya membangun, membeli, atau menunggu — tanpa biaya.",
    emailUs: "Kirim email",
    subject: "Proyek baru — Meikavo",
    briefHeading: "Yang membantu di pesan pertama",
    brief: [
      "Apa bisnis Anda, dan apa yang belum berjalan baik saat ini",
      "Siapa yang akan memakai sistemnya — staf, pelanggan, atau keduanya",
      "Tenggat waktu yang tidak bisa digeser",
      "Kisaran anggaran, jika sudah ada",
    ],
    briefNote: "Kalau sebagian belum Anda ketahui, sampaikan saja — mencari jawabannya bersama adalah bagian dari pekerjaan kami.",
    emailNote: "Cara tercepat menghubungi kami. Kami membalas dalam satu hari kerja.",
    conversiaNote: "Platform avatar AI kami, kalau itu yang membawa Anda ke sini.",
    bantooNote: "ERP dan kasir (POS) berbasis cloud kami untuk bisnis Indonesia.",
    based: "Lokasi",
    basedNote: "Melayani klien di seluruh Indonesia, baik tatap muka maupun jarak jauh.",
  },
  notFound: {
    title: "Halaman tidak ditemukan",
    body: "Halaman ini tidak ada — atau sudah pindah saat situs dibangun ulang. Salah satu tautan ini akan membawa Anda ke tujuan.",
  },
  error: {
    eyebrow: "Terjadi kendala",
    title: "Halaman ini gagal dimuat",
    body: "Ada galat yang membuat halaman ini tidak bisa tampil. Masalahnya ada di sisi kami, bukan Anda — coba lagi, dan kabari kami kalau terus terjadi.",
    retry: "Coba lagi",
    home: "Kembali ke beranda",
    code: "Kode galat",
  },
};

export const dict: Record<Lang, Dict> = { en, id };
