import visualai from "../assets/Projects/visualai.webp";
import yoho from "../assets/Projects/yoho.webp";
import cortex from "../assets/Projects/cortex.webp";
import nemscaf from "../assets/Projects/p1.webp";
import planMyTrip from "../assets/Projects/p2.webp";

export type Project = {
  id: string;
  name: string;
  kind: string;
  category: string;
  year: number;
  tagline: string;
  image: string;
  url?: string;
  paragraphs: string[];
  lists?: { title: string; items: string[] }[];
  tags: string[];
  featured?: boolean;
};

/**
 * Add a project by adding one object here and its screenshot to assets/Projects.
 * Filters, counts, ordering, colours, the index view and "show more" all follow automatically.
 */
export const projects: Project[] = [
  {
    id: "visual-ai",
    name: "Visual AI",
    kind: "AI product",
    category: "AI",
    year: 2025,
    featured: true,
    tagline: "CSV in, finished reports out",
    image: visualai,
    url: "https://visualai.bharatrajverma.dev/",
    paragraphs: [
      "Visual AI turns raw data into finished reports. Upload a CSV and it automatically scopes the handful of reports worth running, then writes each one with findings, a clear narrative, and interactive charts — no prompts, and no chat window.",
      "Under the hood, a LangChain / LangGraph agent pipeline plans and executes the analysis over a FastAPI backend, with Pandas and NumPy crunching the data and PostgreSQL for storage. Reports export to PDF and ZIP, and every run is fully interactive.",
    ],
    tags: ["LangChain", "LangGraph", "Python", "Pandas", "NumPy", "FastAPI", "PostgreSQL"],
  },
  {
    id: "yoho",
    name: "Yoho",
    kind: "SaaS platform",
    category: "SaaS",
    year: 2025,
    featured: true,
    tagline: "Creative ops for DTC brands on Meta",
    image: yoho,
    url: "https://joinyoho.com/",
    paragraphs: [
      "Yoho is the Creative Ops platform for DTC brands winning on Meta. It unifies planning, content briefing, asset management, ad launching, and creative analytics in a single workspace — plus a built-in creator marketplace — so teams can scale content velocity without the tool sprawl of Drive, Notion, and Ads Manager.",
      "Built with Next.js and a Node / Express backend on MongoDB, with Stripe billing, direct Meta Ads integration, Postmark for transactional email, Shopify app development, and deployments across Render and Vercel.",
    ],
    tags: ["Next.js", "Node.js", "Express", "MongoDB", "Stripe", "Meta Ads", "Postmark", "Render", "Vercel", "Shopify"],
  },
  {
    id: "cortex",
    name: "Cortex",
    kind: "AI engine",
    category: "AI",
    year: 2025,
    featured: true,
    tagline: "Creative intelligence at scale",
    image: cortex,
    paragraphs: [
      "Cortex is an AI creative-intelligence engine that analyzes ad creatives at scale. It transcribes and embeds creatives, classifies hooks and messaging angles, and generates company intel, customer personas, and creative briefs — all while tracking token usage and cost per analysis across bulk runs.",
      "It runs on a Python / FastAPI backend powered by the Gemini LLM, a vector database with embeddings for semantic search, and LangChain / LangGraph orchestration with LangSmith for observability.",
    ],
    tags: ["Python", "FastAPI", "Gemini", "Vector DB", "Embeddings", "LangChain", "LangGraph", "LangSmith"],
  },
  {
    id: "nemscaf",
    name: "NEMSCAF",
    kind: "npm package",
    category: "Tooling",
    year: 2024,
    tagline: "Scaffold a Node API in one command",
    image: nemscaf,
    url: "https://www.npmjs.com/package/nemscaf",
    paragraphs: [
      "NEMSCAF (Node Express MongoDB) is a command line tool that scaffolds Node.js, Express and MongoDB projects efficiently. It generates a boilerplate with customizable features like authentication and data validation, for a faster and standardized development process.",
    ],
    lists: [
      {
        title: "Key features",
        items: [
          "Quick setup: a fully functional project from one command.",
          "Customizable auth: JWT (default) or PassportJS.",
          "Validation: Joi integration to sanitize and structure input.",
          "Modular, scalable codebase with clean architecture.",
        ],
      },
    ],
    tags: ["Node", "CommanderJS", "fs", "child_process", "npm"],
  },
  {
    id: "plan-my-trip",
    name: "Plan My Trip",
    kind: "Web app",
    category: "Web",
    year: 2024,
    tagline: "Itineraries from a budget",
    image: planMyTrip,
    url: "https://planmytrip.bharatrajverma.dev/",
    paragraphs: [
      "Plan My Trip is a React web app that helps travelers plan journeys to unfamiliar destinations, for anyone short on local knowledge or struggling to find a place to stay.",
    ],
    lists: [
      { title: "You enter", items: ["Destination", "Length of stay", "Budget", "Number of travelers"] },
      { title: "You get", items: ["Hotel recommendations that fit the budget", "A day-by-day itinerary for the whole stay"] },
    ],
    tags: ["React", "Google Places API", "Google OAuth", "Google Generative AI", "shadcn/ui", "Aceternity UI"],
  },
];

/** Featured first, then newest year; order in the file breaks ties. */
export const sortedProjects = projects
  .map((p, i) => ({ p, i }))
  .sort((a, b) => Number(!!b.p.featured) - Number(!!a.p.featured) || b.p.year - a.p.year || a.i - b.i)
  .map(({ p }) => p);

export const cardPalette = [
  { bg: "#16140F", fg: "#F3EEE4" },
  { bg: "#E7D9BF", fg: "#16140F" },
  { bg: "#C8431F", fg: "#FFF8EE" },
  { bg: "#CFDCCB", fg: "#16140F" },
  { bg: "#FFFDF8", fg: "#16140F" },
];
