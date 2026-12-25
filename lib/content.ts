import { REGISTERS } from "./registers";
import {
  models,
  marcoPlatforms,
  marcoWebsites,
  marcoAi,
  marcoSystems,
  marcoPrototypes,
  recognition,
  career,
} from "./content-marco";

export { models, recognition, career };
export type { Model } from "./content-marco";

export type Link = { label: string; url: string };

export type Entry = {
  slug: string;
  name: string;
  /** One plain sentence: what it is, and for whom. */
  line: string;
  /** Longer body copy, used on the detail page. */
  body?: string[];
  year: string;
  role: string;
  status?: string;
  stack: string[];
  links: Link[];
  /** Path under /public, when a real preview exists. */
  image?: string;
  gallery?: string[];
  facts?: { term: string; detail: string }[];

  /* Case-study fields, stored together in the `casestudy` JSON column. */
  client?: string;
  sector?: string;
  services?: string[];
  /** The case study proper: "The brief", "What we built", "The result". */
  sections?: { heading: string; body: string }[];
  /** Two to four numbers worth putting in large type. */
  highlights?: { value: string; label: string }[];
};

export type Register = {
  id: string;
  title: string;
  blurb: string;
  owner?: string;
  entries: Entry[];
};

/*
 * Company work only. Marco's personal portfolio lives in content-marco.ts and
 * appears only on his team page. The pre-company version of this file is
 * kept at draft/personal/content.original.ts.
 */

/* ------------------------------------------------------------------ */
/* Client work                                                          */
/* ------------------------------------------------------------------ */

const clients: Entry[] = [
  {
    slug: "sasco-group",
    name: "Sasco Group",
    client: "PT Sarana Yeoman Sembada",
    sector: "Fisheries and port services",
    line: "The company site for the operator of the Telaga Punggur fishing port in Batam — port services, fish processing and a seafood catalogue in one place.",
    sections: [
      {
        heading: "The brief",
        body: "PT Sarana Yeoman Sembada runs the Telaga Punggur fishing port in Batam and three lines of business around it: port services for ship operators, fish processing and commerce, and port operations. Each has a different audience — a vessel captain, a domestic wholesaler, an export buyer — and the company had no single place that spoke to all of them, or that showed a history going back to 1981.",
      },
      {
        heading: "What we built",
        body: "A site organised around the three businesses, each with its own service page, and a product catalogue buyers can filter by fish, squid, octopus and lobster, with every species listed by its local and scientific name and its available sizes. The about page carries the vision, mission, organisation structure and the timeline from 1981 to the port's official designation in 2010. It runs on Next.js, deployed on Vercel.",
      },
      {
        heading: "The result",
        body: "A buyer can now see what the port trades, in what sizes, before they pick up the phone — and a ship operator can find the port services without wading through the seafood. The site is live at sascogroup.id.",
      },
    ],
    highlights: [
      { value: "3", label: "Lines of business, one site" },
      { value: "4", label: "Product categories in the catalogue" },
      { value: "1981", label: "History told on the about page" },
    ],
    services: ["Web design", "Development", "Product catalogue", "Hosting"],
    year: "2025",
    role: "Client · design and development",
    status: "Live",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "/work/sasco-site.png",
    gallery: ["/work/sasco-site.png", "/work/sasco-products.png"],
    links: [{ label: "sascogroup.id", url: "https://www.sascogroup.id/id" }],
  },
  {
    slug: "selera-tata-sentosa",
    name: "Selera Tata Sentosa",
    client: "PT Selera Tata Sentosa",
    sector: "Food and beverage",
    line: "A bilingual corporate site for a Jakarta food and beverage group and its two brands, Tian Lala and Gadang Barubah.",
    sections: [
      {
        heading: "The brief",
        body: "PT Selera Tata Sentosa was founded in North Jakarta in 2021 and runs two very different brands: Tian Lala, for tea, ice cream and desserts, and Gadang Barubah, a Padang restaurant. The group needed a corporate presence that holds both — credible enough for partners and landlords, and warm enough that a diner recognises the brand they ate at.",
      },
      {
        heading: "What we built",
        body: "A corporate site with a company profile, vision and mission, lines of business and legal standing, and a brand section where each unit has its own page — Gadang Barubah with its full menu. Everything is available in Indonesian and English, with photography of the restaurants carrying the home page. Built on Next.js.",
      },
      {
        heading: "The result",
        body: "One address the group can hand to a partner, an investor or a customer, with each brand able to grow its own section without redesigning the whole. The site is live at seleratatasentosa.com.",
      },
    ],
    highlights: [
      { value: "2", label: "Brands under one group site" },
      { value: "2", label: "Languages, Indonesian and English" },
      { value: "2021", label: "Founded in North Jakarta" },
    ],
    services: ["Web design", "Development", "Bilingual content", "Menu pages"],
    year: "2025",
    role: "Client · design and development",
    status: "Live",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/work/selerata-site.png",
    gallery: ["/work/selerata-site.png", "/work/selerata-about.png"],
    links: [{ label: "seleratatasentosa.com", url: "https://seleratatasentosa.com/" }],
  },
  {
    slug: "eden-clinic",
    name: "Eden Clinic",
    client: "EDEN Aesthetics & Wellness Clinic",
    sector: "Healthcare and aesthetics",
    line: "A bilingual site for an aesthetic and wellness clinic in Gading Serpong, built around the questions that decide whether a patient books.",
    sections: [
      {
        heading: "The brief",
        body: "EDEN Aesthetics & Wellness Clinic in Gading Serpong serves patients who read Indonesian and patients who read English, and needed one site that serves both without either feeling like a translation. Aesthetic treatments are a considered purchase: people want to know what a procedure is, how long it takes and who performs it before they book.",
      },
      {
        heading: "What we built",
        body: "Every route exists in Indonesian and English, with the language carried in the URL, so a patient can send a friend a link in the language they read. Eleven treatments — facial, laser, injectables and hair — each get their own explanation. Around them sit the two founding doctors, the clinic's skincare line, patient reviews, an FAQ and a visit page, and every booking goes straight to WhatsApp, which is where patients already are.",
      },
      {
        heading: "The result",
        body: "A site that does the consultation's first ten minutes before the patient arrives. It is live at edenclinic.co.id.",
      },
    ],
    highlights: [
      { value: "11", label: "Treatments explained" },
      { value: "2", label: "Languages, carried in the URL" },
      { value: "1 tap", label: "From any page to WhatsApp booking" },
    ],
    services: ["Web design", "Development", "Bilingual content", "Booking flow"],
    year: "2025",
    role: "Client · design and development",
    status: "Live",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/work/edenclinic-site.png",
    gallery: ["/work/edenclinic-site.png", "/work/edenclinic-en.png"],
    links: [{ label: "edenclinic.co.id", url: "https://www.edenclinic.co.id/id" }],
  },
  {
    slug: "nuattime",
    name: "Nuat Time",
    client: "Nuat Time Thai Reflexology",
    sector: "Wellness",
    line: "A site for a Thai reflexology studio in Pantai Indah Kapuk, paced to feel like the room it describes.",
    sections: [
      {
        heading: "The brief",
        body: "Nuat Time is a reflexology and oil massage studio at Ruko Golf Island, PIK, open daily from nine in the morning. Its site has one job: convince someone who has never had reflexology that this is a place they would be comfortable walking into.",
      },
      {
        heading: "What we built",
        body: "A site that moves slowly on purpose — a gate that opens into the space, then treatments, hourly rates with no membership required, the room itself, guest reviews and how to visit, with photography carrying most of the argument. First built in 2023, and rebuilt in 2025 on Next.js 15.",
      },
      {
        heading: "The result",
        body: "Prices, opening hours and the walk-in policy all sit on the page, so a first-time guest can decide before they ever send a message.",
      },
    ],
    highlights: [
      { value: "2023", label: "First built, rebuilt in 2025" },
      { value: "7", label: "Days a week, hours on the page" },
    ],
    services: ["Web design", "Development", "Photography direction"],
    year: "2023, rebuilt 2025",
    role: "Client · design and development",
    status: "Live",
    stack: ["Next.js 15", "TypeScript", "App Router"],
    image: "/work/nuattime-hero.png",
    gallery: [
      "/work/nuattime-hero.png",
      "/work/nuattime-site.png",
      "/work/nuattime-site-2.png",
      "/work/nuattime-site-3.png",
      "/work/nuattime-site-4.png",
    ],
    links: [{ label: "nuattime.vercel.app", url: "https://nuattime.vercel.app/" }],
  },
  {
    slug: "luxquant",
    name: "LuxQuant",
    client: "LuxQuant",
    sector: "Fintech and trading",
    line: "A quantitative terminal that reads crypto, tokenized equities and on-chain flow as one market.",
    sections: [
      {
        heading: "The brief",
        body: "Traders watch crypto in one window, equities in another and on-chain activity in a third, then try to hold the correlation in their head. LuxQuant wanted a single terminal for all of it, fast enough for live markets and readable in the several languages its traders use.",
      },
      {
        heading: "What we built",
        body: "A terminal that streams live market data through a FastAPI backend, with Redis in front of PostgreSQL so a chart redraw never becomes a database query. The React and Recharts frontend puts crypto, tokenized TradFi, on-chain movement and AI research on one screen. Sign-in runs through Telegram, Google or Discord rather than a password, because that is where the trading audience already is — and the session carries over to the companion trading bot through a signed, short-lived token exchange, so a trader goes from reading a signal to acting on it without logging in twice.",
      },
      {
        heading: "The result",
        body: "One screen instead of three, and no passwords to manage. The terminal is live at luxquant.tw, containerised with Docker for deployment.",
      },
    ],
    highlights: [
      { value: "4", label: "Views on one screen — crypto, TradFi, on-chain, AI research" },
      { value: "0", label: "Passwords — Telegram, Google or Discord" },
    ],
    services: ["Product design", "Full-stack engineering", "Real-time data", "DevOps"],
    year: "2025 — now",
    role: "Client · product design and engineering",
    status: "Live",
    stack: ["React", "Vite", "Tailwind CSS", "FastAPI", "PostgreSQL", "Redis", "Docker"],
    image: "/work/luxquant-home.png",
    gallery: ["/work/luxquant-home.png", "/work/luxquant-markets.png"],
    links: [{ label: "luxquant.tw", url: "https://luxquant.tw/home" }],
  },
];

/* ------------------------------------------------------------------ */
/* Our products                                                         */
/* ------------------------------------------------------------------ */

const products: Entry[] = [
  {
    slug: "conversia",
    name: "Conversia",
    client: "Meikavo product",
    sector: "AI · retail and malls",
    line: "AI avatars that serve visitors in malls and businesses — a 3D character that reasons over the client's own information and answers out loud.",
    sections: [
      {
        heading: "The problem",
        body: "Most business chatbots are a text box bolted onto a website, and people do not trust them. Front-desk staff, meanwhile, spend their day answering the same questions about opening hours, directions and promotions.",
      },
      {
        heading: "What we built",
        body: "An avatar with a face, a voice and a body, running a real-time pipeline: speech in, retrieval over the client's own documents, a language model, then speech and lip-sync back out. The face is driven by a viseme rig — nine mouth shapes blended against eyelid, brow and jaw morph targets — so it moves with the audio rather than on a loop. Conversia ships as business avatars for kiosks and screens, Conversia Map for indoor wayfinding, and Conversia Assistant, a free desktop companion for Windows.",
      },
      {
        heading: "Where it runs",
        body: "Conversia has been deployed at Grand Metropolitan Mall in Bekasi, answering visitors around the clock. It is also the clearest demonstration of the AI work we do for clients: retrieval-augmented generation, speech, and an interface people actually want to talk to.",
      },
    ],
    highlights: [
      { value: "40,000+", label: "Characters of business knowledge processed" },
      { value: "16,000+", label: "Visitor questions analysed" },
      { value: "24/7", label: "Visitor service" },
    ],
    services: ["Product strategy", "3D and UI design", "AI engineering", "Hardware integration"],
    year: "2024 — now",
    role: "Our product · strategy, design, engineering and AI",
    status: "Live",
    stack: ["Next.js", "React", "Three.js", "Express", "Qdrant", "PostgreSQL"],
    image: "/work/conversia-site.png",
    gallery: ["/work/conversia-site.png", "/work/conversia-business.png", "/work/conversia-card.jpg"],
    links: [{ label: "conversia.digital", url: "https://conversia.digital/" }],
  },
  {
    slug: "conversia-map",
    name: "Conversia Map",
    client: "Meikavo product",
    sector: "Wayfinding · malls and venues",
    line: "Turns a building's floor plans into an interactive 3D map, with walking routes that cross floors by escalator — no app to install.",
    sections: [
      {
        heading: "The problem",
        body: "Malls and venues already have floor plans; they are just drawings. Turning them into a map visitors can search usually means paying someone to redraw the whole building.",
      },
      {
        heading: "What we built",
        body: "Operators upload a floor plan as a PDF, PNG or JPG and get an interactive 3D map. In the editor they name and colour tenants, attach hours, contact details and menus, drop points of interest and link escalators between levels. Visitors get a directory they can search and filter, find-nearest for toilets and ATMs, and step-by-step routes from one floor to the next — in the browser, with nothing to install.",
      },
      {
        heading: "Where it fits",
        body: "Conversia Map runs on its own at map.conversia.digital, and inside Conversia, where the avatar can answer “where is it?” by drawing the route.",
      },
    ],
    highlights: [
      { value: "3D", label: "Maps from a PDF, PNG or JPG" },
      { value: "0", label: "Apps to install for visitors" },
    ],
    services: ["Product design", "Engineering", "3D rendering"],
    year: "2025 — now",
    role: "Our product · design and engineering",
    status: "Live",
    stack: ["Next.js", "React", "TypeScript", "Three.js"],
    image: "/work/conversia-map-site.png",
    gallery: ["/work/conversia-map-site.png", "/work/conversia-map.png"],
    links: [{ label: "map.conversia.digital", url: "https://map.conversia.digital/" }],
  },
  {
    slug: "bantoo",
    name: "Bantoo",
    client: "Meikavo product",
    sector: "ERP · retail, distribution, F&B",
    line: "A cloud ERP for Indonesian businesses: point of sale, inventory, accounting, CRM, HR and an AI assistant in one system.",
    sections: [
      {
        heading: "The problem",
        body: "Indonesian businesses outgrow a cash drawer and a spreadsheet long before they can justify enterprise ERP. In between, they run five apps that do not talk to each other.",
      },
      {
        heading: "What we built",
        body: "One system for sales, stock, accounting, customers and staff, on a desktop till, a tablet or a phone. It comes with setups for retail, distribution and food and beverage, more than seven integrated modules — POS, inventory, accounting, CRM, HR and payroll — and an AI assistant that answers questions about the business around the clock. The backend is a modular Laravel application, so a new vertical is added rather than merged in; Permata Laundry was the first.",
      },
      {
        heading: "How it is sold",
        body: "Transparent yearly plans — Starter at Rp 1,000,000 and Growth at Rp 2,500,000 — with custom Enterprise setups, including AI agents inside the ERP, for larger companies. Setup takes minutes.",
      },
    ],
    highlights: [
      { value: "7+", label: "Integrated modules" },
      { value: "24/7", label: "AI assistant" },
      { value: "3", label: "Platforms: desktop, Android, iOS" },
    ],
    services: ["Product strategy", "Design", "Full-stack engineering", "Hardware bundles"],
    year: "2024 — now",
    role: "Our product · strategy, design and engineering",
    status: "Live",
    stack: ["Laravel", "React", "Next.js", "MySQL", "OAuth"],
    image: "/work/bantoo-site.png",
    gallery: ["/work/bantoo-site.png", "/work/bantoo-pricing.png", "/work/bantoo-erp.png", "/work/bantoo-devices.jpg"],
    links: [{ label: "bantoo.digital", url: "https://www.bantoo.digital/" }],
  },
  {
    slug: "bantoo-hub",
    name: "Bantoo Hub",
    client: "Meikavo product",
    sector: "Events, competitions and education",
    line: "One platform for running events, competitions and courses — registration, payment, membership, certificates and reports.",
    sections: [
      {
        heading: "The problem",
        body: "Organisers of events, competitions and courses stitch together a form, a spreadsheet, a bank account and a chat group, then spend the week after reconciling transfers and typing names onto certificates.",
      },
      {
        heading: "What we are building",
        body: "Bantoo Hub puts the three businesses — events, competitions and education — on one API and one database, with the shared services they all need: payment by bank transfer with verification, membership, certificates, a LINE bot, FAQ and reporting. Participants get a public site for events, competitions, courses and quizzes; organisers get a dashboard. Sign-in is shared with Bantoo, so an existing Bantoo business can open a Hub without a second account.",
      },
      {
        heading: "Status",
        body: "Bantoo Hub is in build and launching soon.",
      },
    ],
    services: ["Product strategy", "Design", "Full-stack engineering"],
    year: "2025 — now",
    role: "Our product · strategy, design and engineering",
    status: "Coming soon",
    stack: ["Laravel 12", "React 19", "Vite", "TypeScript", "Tailwind v4"],
    links: [],
  },
];

/* ------------------------------------------------------------------ */

const byId: Record<string, Entry[]> = {
  clients,
  products,
  "marco-platforms": marcoPlatforms,
  "marco-websites": marcoWebsites,
  "marco-ai": marcoAi,
  "marco-systems": marcoSystems,
  "marco-prototypes": marcoPrototypes,
};

export const registers: Register[] = REGISTERS.map((meta) => ({
  ...meta,
  entries: byId[meta.id] ?? [],
}));

export const allEntries: Entry[] = registers.flatMap((r) => r.entries);

/* ------------------------------------------------------------------ */
/* Services, stack, company profile                                     */
/* ------------------------------------------------------------------ */

/** Stored in the `skills` table and edited under Admin → Services & profile. */
export const skills = [
  {
    area: "Custom software and platforms",
    detail:
      "Web and mobile applications built around how your business actually runs — dashboards, portals, booking and ordering systems, trading tools and internal apps. Designed first, then engineered to stay maintainable after handover.",
  },
  {
    area: "AI integration",
    detail:
      "Assistants that answer from your own documents, AI avatars, speech in and out, document extraction, classification and search. We run models locally or in the cloud depending on where your data is allowed to go, and tell you what each option costs to serve.",
  },
  {
    area: "ERP, POS and business systems",
    detail:
      "Point of sale, inventory, accounting, CRM and HR — on Bantoo, our own ERP, or as a custom module that connects to the systems you already run.",
  },
  {
    area: "Company websites",
    detail:
      "Company profiles, catalogues and brand sites, bilingual where you need it, fast on a mid-range Android phone, and structured so your own staff can keep them current.",
  },
  {
    area: "Data and analytics",
    detail:
      "Dashboards and reporting that turn the data your systems already collect into decisions — database design, SQL, business intelligence and predictive models.",
  },
  {
    area: "Support and iteration",
    detail:
      "We stay on after launch — hosting, monitoring, fixes and the next round of features — so the system keeps up with the business instead of falling behind it.",
  },
];

export const stackList = [
  "Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Express",
  "Laravel", "Ruby on Rails", "Python", "FastAPI", "LangChain", "PyTorch",
  "PostgreSQL", "MySQL", "SQL Server", "Redis", "Qdrant", "Weaviate",
  "Three.js", "Docker", "Vercel", "Power BI", "Snowflake",
];

export const profile = {
  name: "Meikavo Solutions",
  email: "marcodave03@gmail.com",
  github: "https://github.com/Marcodave03",
};
