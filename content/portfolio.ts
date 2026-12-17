export type Project = {
  id: string;
  name: string;
  category: string;
  color: "yellow" | "blue" | "accent";
  description: string;
  image: { src: string; alt: string; width: number; height: number };
  links: readonly { label: string; href: string }[];
};

export const profile = {
  name: "Cherian Biju",
  email: "cherianbiju52@gmail.com",
  phone: "+91 9656049581",
  github: "https://github.com/cherianbiju",
  linkedin: "https://www.linkedin.com/in/cherian-biju",
};

export const portrait = {
  src: "/images/cherian-seated.webp",
  alt: "Illustration of Cherian Biju sitting in an office chair, playing with a yo-yo",
  width: 1146,
  height: 1372,
};

export const projects: readonly Project[] = [
  {
    id: "rag",
    name: "AI Document Assistant",
    category: "RAG",
    color: "yellow",
    description: "Ask questions about PDF, DOCX and TXT files, including follow-ups. Built with LangChain, FAISS, Gemini and Groq, and deployed with Docker on AWS.",
    image: { src: "/images/projects/rag.svg", alt: "Cover reading RAG, ask your documents", width: 960, height: 600 },
    links: [{ label: "Source", href: "https://github.com/cherianbiju/Context-Aware-AI-Document-Assistant-Using-RAG" }],
  },
  {
    id: "reviews",
    name: "Review Rating Prediction",
    category: "NLP",
    color: "blue",
    description: "Predicts 1 to 5 star ratings from review text. Benchmarked classical ML, LSTM and RoBERTa on 500K+ reviews.",
    image: { src: "/images/projects/reviews.svg", alt: "Cover showing five stars", width: 960, height: 600 },
    links: [{ label: "Source", href: "https://github.com/cherianbiju/Full-Stack-Automated-Review-Rating-System-" }],
  },
  {
    id: "stockpilot",
    name: "StockPilot Inventory System",
    category: "React · FastAPI · PostgreSQL",
    color: "blue",
    description: "A full-stack inventory app with product management, stock-in and stock-out transactions, low-stock tracking, and searchable movement history. Built with React, JavaScript, Axios, Python, FastAPI, Pydantic, SQLAlchemy, and PostgreSQL.",
    image: { src: "/images/projects/stockpilot.svg", alt: "StockPilot inventory dashboard with stock levels and movement history", width: 960, height: 600 },
    links: [{ label: "Demo", href: "https://stockpilot-inventory-system.vercel.app/" }, { label: "Source", href: "https://github.com/cherianbiju/stockpilot-inventory-system" }],
  },
];

export const experience = [
  {
    period: "Aug 2025 – Mar 2026",
    title: "Data Science Intern",
    place: "Luminar Technolab",
    detail: "ML pipelines and RAG workflows",
    skills: ["Python", "SQL", "RAG", "Docker", "AWS", "ML", "Fine-tuning"],
  },
  {
    period: "Sep 2025 – Nov 2025",
    title: "AI Developer Intern",
    place: "Zecser Business LLP",
    detail: "Medical RAG chatbot",
    skills: ["Python", "RAG", "FastAPI", "Docker", "PostgreSQL", "SQLAlchemy"],
  },
  {
    period: "2021 – 2025",
    title: "B.Tech in AI and Data Science",
    place: "Viswajyothi College of Engineering",
    detail: "Undergraduate study",
    skills: ["Python", "SQL", "ML", "AI", "DL"],
  },
] as const;
