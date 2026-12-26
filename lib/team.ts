import type { Entry, Register } from "./content";

/**
 * The people at Meikavo, and each one's personal portfolio.
 *
 * Every profile has the same shape as Marco's: focus, portfolio (with a
 * detail page per project), experience, organisations and education.
 * Marco's portfolio, career and placings live in the database (the marco-*
 * registers, editable in the admin); everyone else's are written here.
 *
 * Sources: each member's personal site and CV, and the publication record
 * for Kenneth's paper. Phone numbers and personal emails from the CVs are
 * deliberately left out.
 *
 * A member with `pending: true` shows "profile coming soon" until their
 * details are filled in.
 */
export type Publication = {
  title: string;
  authors: string[];
  venue: string;
  year: string;
  doi?: string;
  links: { label: string; url: string }[];
};

export type Experience = { year: string; role: string; org: string; detail: string };
export type Education = { school: string; degree: string; year: string; note?: string };

export type Member = {
  slug: string;
  name: string;
  /** First name, for headings like "What Reza does". */
  short: string;
  role: string;
  /** One sentence for the team grid and the top of the profile. */
  line: string;
  bio: string[];
  focus: { area: string; detail: string }[];
  skills: string[];
  /** The short version, for the facts list. */
  education?: string;
  schooling: Education[];
  experience: Experience[];
  organisations: Experience[];
  /** Personal projects, grouped. Each entry gets a page at /team/<slug>/<entry>. */
  portfolio: Register[];
  publications: Publication[];
  links: { label: string; url: string; download?: boolean }[];
  portrait?: string;
  pending?: boolean;
  /** Pulls career, placings and the marco-* registers from the database. */
  personalPortfolio?: boolean;
};

/* ------------------------------------------------------------------ */
/* Reza                                                                */
/* ------------------------------------------------------------------ */

const rezaProjects: Entry[] = [
  {
    slug: "internal-chatbot",
    name: "Internal Chatbot",
    line: "A RAG-powered chatbot that lets a support team ask in plain language and get back past ticket resolutions, with sources.",
    year: "2025",
    role: "Full-stack developer",
    status: "Restricted — internal",
    sector: "AI · Technical support",
    client: "Internal tool, Nutrifood",
    stack: ["Ruby on Rails", "LangChain", "Local LLM", "API-based LLM", "Vector database", "MySQL"],
    links: [],
    highlights: [
      { value: "Hybrid", label: "Embedding and keyword search, after benchmarking several embedding models" },
      { value: "Cited", label: "Every answer links the tickets it came from" },
      { value: "Live", label: "Running in internal staging, used by the support team" },
    ],
    sections: [
      {
        heading: "The problem",
        body: "The support division handles a high volume of inquiries through a ticketing system. New and experienced staff alike had to search manually through a large number of resolved tickets to find how a problem was solved before — slow, and dependent on knowing the right keywords.",
      },
      {
        heading: "What Reza built",
        body: "An internal knowledge-retrieval chatbot. Reza designed and built the full retrieval-augmented generation pipeline, integrated a vector database for semantic search across historical tickets and application metadata, and processed the raw data so only what was useful went into the knowledge base. Intent-based routing decides whether a question needs past ticket resolutions or application information, and every answer cites its sources to keep it grounded.",
      },
      {
        heading: "What was hard",
        body: "LLMs struggled with raw tabular data from Excel, so he wrote a parser that turns tables into a structured narrative, the way a domain expert would read them. Retrieval for technical queries was inconsistent until he combined embeddings with keyword search and benchmarked several embedding models. And the model had to follow strict guidelines without inventing answers — solved by evaluating several LLMs and writing system prompts with guardrails.",
      },
      {
        heading: "The result",
        body: "It began as a research experiment, was approved for full development after an internal presentation, and now runs in the internal staging environment, where the support team uses it to find relevant resolutions faster and with less manual searching.",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Bryan                                                               */
/* ------------------------------------------------------------------ */

const bryanData: Entry[] = [
  {
    slug: "mineral-commodities-bia",
    name: "Mineral Commodities BIA",
    line: "Gold, silver and copper prices over time, with yearly trends for business-intelligence work in the mining sector.",
    year: "",
    role: "Data analyst",
    sector: "Business intelligence",
    stack: ["SQL", "Snowflake"],
    links: [],
    image: "/team/bryan/mineralbia.png",
    body: [
      "An analysis of mineral commodity prices — gold, silver and copper — over time, computing yearly trends as business-intelligence insight for the mining and commodities sector, with Freeport's mineral business as the frame of reference.",
      "Bryan led the analysis end to end in Snowflake: querying the dataset and building the interactive dashboard that visualises the trends for decision-making.",
    ],
  },
  {
    slug: "ecommerce-bi-analysis",
    name: "Ecommerce BI Analysis",
    line: "An e-commerce dashboard built from the ground up — ERD, database, SQL analysis and Power BI.",
    year: "",
    role: "Data analyst",
    sector: "Business intelligence",
    stack: ["SQL Server", "SQL", "R", "Power BI"],
    links: [],
    image: "/team/bryan/ecommerce-bi.png",
    body: [
      "A business-intelligence dashboard for e-commerce data. It starts with an ERD to structure the database, built and queried in SQL Server, with further analysis in SQL and R.",
      "The processed data is visualised in Power BI: sales trends, customer behaviour and inventory management on one screen.",
    ],
  },
  {
    slug: "covid19-data-analysis",
    name: "COVID-19 Data Analysis",
    line: "The pandemic's impact across Southeast Asia — cases, death rates, mobility and survival — processed and visualised in Snowflake.",
    year: "",
    role: "Data analyst",
    sector: "Data analysis",
    stack: ["SQL", "Snowflake"],
    links: [],
    image: "/team/bryan/covid19da.png",
    body: [
      "An analysis of COVID-19's impact across Southeast Asian countries, with data processing and visualisation done inside Snowflake.",
      "It covers case counts, death rates, mobility changes and survival rates, for a comprehensive view of the pandemic's effect on the region.",
    ],
  },
  {
    slug: "bank-loan-prediction",
    name: "Bank Loan Prediction",
    line: "A machine-learning model that predicts whether a loan application is approved or rejected.",
    year: "",
    role: "Machine learning",
    sector: "Machine learning",
    stack: ["Python", "Logistic regression", "Random forest", "XGBoost"],
    links: [],
    image: "/team/bryan/bank-loan-prediction.png",
    body: [
      "A bank-loan prediction project: given the features available about an applicant, predict whether they will be approved or rejected.",
      "Bryan compared several classification techniques — logistic regression, random forest and XGBoost — on the same data.",
    ],
  },
];

const bryanWeb: Entry[] = [
  {
    slug: "bergambar",
    name: "Bergambar",
    line: "A commission platform connecting digital artists with clients who want custom work.",
    year: "",
    role: "Full-stack developer",
    sector: "Web platform",
    stack: ["Laravel", "Bootstrap", "Pusher"],
    links: [],
    image: "/team/bryan/bergambar.png",
    body: [
      "Bergambar is a digital art commission platform. Artists showcase their work and offer custom commissions; clients find the right artist to bring an idea to life.",
      "Built in Laravel with Bootstrap, with Pusher for real-time features.",
    ],
  },
  {
    slug: "portfolio-website",
    name: "Portfolio Website",
    line: "A personal portfolio in React and Three.js, with interactive 3D elements.",
    year: "",
    role: "Frontend developer",
    sector: "Web",
    stack: ["React", "Three.js", "Tailwind CSS", "EmailJS"],
    links: [{ label: "Visit site", url: "https://bryanabrahamsunaryoportfolio.netlify.app/" }],
    image: "/team/bryan/portofoliowebsite.png",
    body: [
      "Bryan's own portfolio site: responsive, with interactive 3D elements in Three.js and project details with links to live demos.",
      "React keeps the content dynamic; EmailJS handles the contact form without a backend.",
    ],
  },
  {
    slug: "astronomy-picture",
    name: "Astronomy Picture",
    line: "NASA's Astronomy Picture of the Day, fetched daily and presented with its description.",
    year: "",
    role: "Frontend developer",
    sector: "Web app",
    stack: ["React", "CSS", "NASA Open API"],
    links: [],
    image: "/team/bryan/apod.png",
    body: [
      "A React app that fetches NASA's Astronomy Picture of the Day from its open API and shows it with its description — a daily dose of the cosmos, responsive on every device.",
    ],
  },
  {
    slug: "weather-app",
    name: "Weather App",
    line: "Current conditions and forecasts for any location, from WeatherAPI.",
    year: "",
    role: "Frontend developer",
    sector: "Web app",
    stack: ["React", "CSS", "WeatherAPI"],
    links: [],
    image: "/team/bryan/weather.png",
    body: [
      "A React app that uses WeatherAPI to fetch real-time weather for any location: current conditions, forecasts and related details, in a responsive layout.",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Kenneth                                                             */
/* ------------------------------------------------------------------ */

const PAPER_LINKS = [
  { label: "ScienceDirect", url: "https://www.sciencedirect.com/science/article/pii/S1877050925027851" },
  { label: "Semantic Scholar", url: "https://www.semanticscholar.org/paper/Learning-based-AI-pursuit-in-dynamic-environments-Haryanto-Luhur/bbcb5f16a935acad564982aa103763a9acf6f761" },
  { label: "ResearchGate", url: "https://www.researchgate.net/publication/397363139_Learning-based_AI_pursuit_in_dynamic_environments_with_environmental_constraints" },
];

const kennethResearch: Entry[] = [
  {
    slug: "rl-pursuit-agent",
    name: "RL pursuit agent",
    line: "A reinforcement-learning agent that chases a target through 3D environments with slippery surfaces and obstacles — benchmarked against a NavMesh agent.",
    year: "2025",
    role: "First author",
    status: "Published",
    sector: "Reinforcement learning · Game AI",
    client: "Procedia Computer Science, vol. 269",
    stack: ["Reinforcement learning", "Curriculum learning", "NavMesh", "3D environments"],
    links: PAPER_LINKS,
    highlights: [
      { value: "4.63s", label: "NavMesh agent, average time to target" },
      { value: "4.71–5.02s", label: "RL agent, across environment setups" },
      { value: "1", label: "Obstacle removed — and RL collisions dropped sharply" },
    ],
    sections: [
      {
        heading: "The question",
        body: "How well does reinforcement learning work for pursuit AI — an agent that has to reach a moving target — when the environment fights back? The study used dynamic 3D game environments with slippery surfaces and obstacles, conditions that hand-built navigation tends to handle poorly.",
      },
      {
        heading: "The approach",
        body: "Kenneth and his co-authors trained an RL agent with curriculum learning, so it learned gradually: first to avoid obstacles, then to use the environment's physics — sliding on slippery ground — to its advantage. Its performance was benchmarked against a traditional NavMesh agent in the same environments.",
      },
      {
        heading: "The results",
        body: "The NavMesh agent was generally faster and safer, almost always reaching the target in 4.63 seconds. The RL agent was slower, between 4.71 and 5.02 seconds, but showed real adaptability — especially on slippery surfaces. Its performance depended heavily on how the environment was set up: removing a single initial obstacle significantly improved it and reduced collisions.",
      },
      {
        heading: "What it shows",
        body: "RL can handle complex physical interactions that a navigation mesh does not model, but it may struggle to consistently beat traditional methods. The useful answer is when to use which — and how much the environment's design decides the outcome.",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */

export const TEAM: Member[] = [
  {
    slug: "marco",
    name: "Marco Davincent Dermawan",
    short: "Marco",
    role: "Product & full-stack engineer",
    line: "Works across product and engineering — the research, the interface, the API behind it, and the conversation with whoever is paying for it.",
    bio: [
      "Marco came to Meikavo after years of building systems that had to work on the day — competition platforms and intake systems for hundreds of people, with no second attempt. That turned into client sites, and then into the company's own products, Conversia and Bantoo.",
      "Before Meikavo he worked in Strategic Information Technology at BCA Group on an OCR platform that turned paper processes into structured data, and led a competition team of 261 members at UREEKA BINUS.",
      "The common thread is wayfinding. Nearly everything he builds exists to get someone from where they are to the thing they were actually looking for.",
    ],
    focus: [
      {
        area: "Product and design",
        detail:
          "Designs the thing before building it — research, wireframes, then an interface a first-time user can operate without being taught.",
      },
      {
        area: "Frontend",
        detail:
          "React and Next.js, TypeScript, Tailwind. Interfaces that stay fast and legible on a mid-range Android phone.",
      },
      {
        area: "Backend",
        detail:
          "Node and Express for real-time work, Laravel where a domain wants structure. PostgreSQL and MySQL, vector data in Qdrant.",
      },
      {
        area: "Machine learning",
        detail:
          "Transformers and PyTorch, run locally rather than rented. Retrieval-augmented generation, speech, vision — and the arithmetic of what a model costs to serve.",
      },
    ],
    skills: [
      "React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express", "Laravel",
      "Python", "PyTorch", "PostgreSQL", "MySQL", "Qdrant", "Three.js", "Flutter", "Swift", "Solidity",
    ],
    education: "BINUS University",
    schooling: [{ school: "BINUS University", degree: "", year: "" }],
    // Marco's career and portfolio come from the database (personalPortfolio).
    experience: [],
    organisations: [],
    portfolio: [],
    publications: [],
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/marcodavincent/" },
      { label: "GitHub", url: "https://github.com/Marcodave03" },
      { label: "Download CV", url: "/marco-davincent-dermawan-cv.pdf", download: true },
    ],
    portrait: "/marco.svg",
    personalPortfolio: true,
  },
  {
    slug: "reza",
    name: "Reza Tafazzul Zaheer",
    short: "Reza",
    role: "Full-stack and AI engineer",
    line: "Builds full-stack applications that stay reliable once people depend on them — and the RAG and LLM features on top of them.",
    bio: [
      "Reza studies Computer Science at BINUS University, with a strong interest in AI engineering and intelligent systems. He builds and maintains web applications with a focus on reliability, performance and solving the problem actually in front of him.",
      "At Nutrifood — the company behind Tropicana Slim and NutriSari — he upgraded application versions, set up CI/CD with Docker, and took an internal RAG chatbot from research experiment to a deployed tool the support team now uses.",
      "Before that he managed corporate relations at BINUS English Club, leading eight people and doubling the club's partnerships, with national brands including Blibli and HokBen.",
    ],
    focus: [
      {
        area: "Full-stack development",
        detail: "REST APIs, database design and the web applications on top, in Ruby on Rails, Node.js, Next.js and React.",
      },
      {
        area: "Applied AI",
        detail: "Retrieval-augmented generation with LangChain, local and API-based LLMs, hybrid search, and prompts with guardrails that keep answers grounded.",
      },
      {
        area: "Vector search",
        detail: "Qdrant and Weaviate, embedding models benchmarked against the real queries rather than picked by reputation.",
      },
      {
        area: "Reliability and delivery",
        detail: "CI/CD pipelines and Docker, version upgrades and security fixes — so what works in development keeps working in production.",
      },
    ],
    skills: [
      "Ruby on Rails", "Next.js", "Node.js", "React", "Python", "LangChain", "RAG",
      "Prompt engineering", "Qdrant", "Weaviate", "PostgreSQL", "SQL Server", "MySQL", "Docker", "CI/CD",
    ],
    education: "BINUS University — Computer Science",
    schooling: [
      { school: "BINUS University", degree: "Undergraduate, Computer Science — GPA 3.68/4.00", year: "2022 — 2026" },
      { school: "SMAN 10 Tangerang", degree: "Natural Science", year: "2019 — 2022" },
    ],
    experience: [
      {
        year: "2025 — 2026",
        role: "Application Developer Intern",
        org: "Nutrifood · Jakarta",
        detail:
          "Improved system reliability by upgrading application versions and building CI/CD pipelines with Docker. Developed an internal AI chatbot with retrieval-augmented generation, from research phase to deployment. Kept web applications stable — resolving issues, hardening security and shipping practical features for daily operations.",
      },
    ],
    organisations: [
      {
        year: "2024 — 2025",
        role: "Manager of Corporate Relations",
        org: "BINUS English Club (BNEC)",
        detail:
          "Led an 8-member team managing BNEC's partnerships. Secured collaborations with national brands including Blibli and HokBen, doubling partnerships on the previous year; doubled merchant usage among members and moved promotions onto a LINE Official Account.",
      },
    ],
    portfolio: [
      {
        id: "reza-projects",
        title: "Projects",
        blurb: "Things Reza has built, with the case study behind each.",
        owner: "reza",
        entries: rezaProjects,
      },
    ],
    publications: [],
    links: [
      { label: "Portfolio", url: "https://rezatafazzul.com/" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/reza-tafazzul/" },
      { label: "GitHub", url: "https://github.com/zazeer" },
      { label: "CV", url: "https://drive.google.com/file/d/17ghg02H8_Zll7jixE58mfkoNQwKsD32T/view" },
    ],
    portrait: "/team/reza.jpg",
  },
  {
    slug: "bryan",
    name: "Bryan Abraham Sunaryo",
    short: "Bryan",
    role: "Data and full-stack engineer",
    line: "Works where data meets the product — database design, analytics and business-intelligence dashboards, and the web apps around them.",
    bio: [
      "Bryan studies Computer Science at BINUS University, specialising in database technologies. He works across full-stack web development, database design, data analysis and business intelligence.",
      "He uses SQL for data work, Power BI and Snowflake for dashboards, and Python for predictive models — aiming to turn the data a business already has into decisions it can act on.",
      "At BINUS English Club he worked the business side: partnership agreements, negotiations with merchants and media partners, and the promotional material that went with them.",
    ],
    focus: [
      {
        area: "Data and business intelligence",
        detail: "Database architecture, data modelling and complex SQL, with interactive dashboards in Power BI and Snowflake.",
      },
      {
        area: "Database design",
        detail: "Relational design from ERD up, in PostgreSQL and SQL Server — built for the questions the business will ask of it.",
      },
      {
        area: "Full-stack web",
        detail: "Laravel on the backend, Tailwind and Bootstrap on the front, and React with Three.js for interactive work.",
      },
      {
        area: "Machine learning",
        detail: "Classification models in Python — logistic regression, random forests and XGBoost, compared on the same data.",
      },
    ],
    skills: [
      "SQL", "PostgreSQL", "SQL Server", "Snowflake", "Power BI", "Python", "R",
      "PHP", "Laravel", "JavaScript", "React", "Three.js", "Tailwind CSS", "Bootstrap", "Java", "C",
    ],
    education: "BINUS University — Computer Science",
    schooling: [
      {
        school: "BINUS University, Alam Sutera",
        degree: "Undergraduate, Computer Science",
        year: "2022 — 2026",
        note: "Religious Moderation Project, with BINUS Character Building Development Center and the Ministry of Research, Technology and Higher Education.",
      },
      { school: "SMA Negeri 2 KS Cilegon", degree: "Science", year: "2019 — 2022" },
    ],
    experience: [],
    organisations: [
      {
        year: "2023 — now",
        role: "Staff, Corporate Division",
        org: "BINUS English Club (BNEC)",
        detail:
          "Drafted 3 memorandums of agreement for partnerships. Reached out to 30+ potential partners and secured 3 new ones; negotiated 10–30% member discounts with merchants. Designed 8+ promotional reels and posters, lifting partner engagement by 20%.",
      },
      {
        year: "2024",
        role: "Marketing Staff & Media Relations Coordinator",
        org: "BNEC × RocketIndo Company Visit",
        detail:
          "Negotiated with 8 media partners and secured 5+ partnerships; drafted and finalised 5+ agreements and was the main contact for media partners. Guided participants on the day as an event PIC.",
      },
      {
        year: "2024",
        role: "Marketing Staff",
        org: "BNEC New Member Recruitment",
        detail:
          "Designed business and stamp cards, Instagram reels and 10 promotional broadcasts, and guided prospective members through joining.",
      },
    ],
    portfolio: [
      {
        id: "bryan-data",
        title: "Data and business intelligence",
        blurb: "Analyses and dashboards in Snowflake, SQL Server and Power BI, and a machine-learning model.",
        owner: "bryan",
        entries: bryanData,
      },
      {
        id: "bryan-web",
        title: "Web apps",
        blurb: "Platforms and small apps in Laravel and React.",
        owner: "bryan",
        entries: bryanWeb,
      },
    ],
    publications: [],
    links: [
      { label: "Portfolio", url: "https://bryanabrahamsunaryoportfolio.netlify.app/" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/bryanabrahamsunaryo/" },
    ],
    portrait: "/team/bryan.jpg",
  },
  {
    slug: "kenneth",
    name: "Kenneth Christopher Haryanto",
    short: "Kenneth",
    role: "AI research engineer",
    line: "Researches reinforcement-learning agents — first author of a Procedia Computer Science paper on AI pursuit in dynamic, constrained 3D environments.",
    bio: [
      "Kenneth works on the research side of AI at Meikavo: how learning-based agents behave when the world around them moves and its physics constrain what they can do.",
      "He is the first author of “Learning-based AI pursuit in dynamic environments with environmental constraints”, published in Procedia Computer Science in 2025 with co-authors from BINUS University. The study trains a reinforcement-learning agent with curriculum learning and benchmarks it against a traditional NavMesh agent.",
      "The practical skill behind it is knowing when a learned model beats a hand-built one — and when it doesn't.",
    ],
    focus: [
      {
        area: "Reinforcement learning",
        detail: "Training agents that learn from their environment, with curriculum learning to build up skills in stages.",
      },
      {
        area: "Game and simulation AI",
        detail: "Pursuit and navigation in 3D environments — obstacles, slippery surfaces and physics the agent can use.",
      },
      {
        area: "Benchmarking",
        detail: "Measuring learned agents against traditional methods such as NavMesh on speed, safety and collisions.",
      },
      {
        area: "Research writing",
        detail: "Taking an experiment to a peer-reviewed publication.",
      },
    ],
    skills: ["Reinforcement learning", "Curriculum learning", "Machine learning", "Game AI", "NavMesh", "3D simulation", "Research"],
    education: "BINUS University",
    schooling: [{ school: "BINUS University", degree: "", year: "" }],
    experience: [],
    organisations: [],
    portfolio: [
      {
        id: "kenneth-research",
        title: "Research",
        blurb: "Peer-reviewed work, with the question, method and results.",
        owner: "kenneth",
        entries: kennethResearch,
      },
    ],
    publications: [
      {
        title: "Learning-based AI pursuit in dynamic environments with environmental constraints",
        authors: ["Kenneth Christopher Haryanto", "William Luhur", "Adam Reza James", "Sonya Rapinta Manalu"],
        venue: "Procedia Computer Science, vol. 269, pp. 1723–1731",
        year: "2025",
        doi: "10.1016/j.procs.2025.09.115",
        links: PAPER_LINKS,
      },
    ],
    links: [{ label: "LinkedIn", url: "https://www.linkedin.com/in/kennethchristopherharyanto" }],
    portrait: "/team/kenneth.jpg",
  },
  {
    slug: "mexs",
    name: "Mexs Liewantoro",
    short: "Mexs",
    role: "",
    line: "Profile coming soon.",
    bio: [],
    focus: [],
    skills: [],
    schooling: [],
    experience: [],
    organisations: [],
    portfolio: [],
    publications: [],
    links: [{ label: "LinkedIn", url: "https://www.linkedin.com/in/mexs/" }],
    portrait: "/team/mexs.jpg",
    pending: true,
  },
];

export function memberBySlug(slug: string) {
  return TEAM.find((m) => m.slug === slug) ?? null;
}

/** Initials for the placeholder tile, e.g. "Reza Tafazzul" → "RT". */
export function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}
