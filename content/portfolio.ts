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
    description: "A multi-document assistant for PDF, DOCX, and TXT files, served through FastAPI REST endpoints and a Jinja2 interface. LangChain, Gemini, embeddings, and session-isolated FAISS indexes power semantic search and multi-turn follow-up questions. Retrieval uses Maximal Marginal Relevance with history-aware query rewriting; LangSmith evaluations compare chunk sizes and retrieval settings. Docker images are prepared for AWS ECS deployment.",
    image: { src: "/images/projects/rag.svg", alt: "Cover reading RAG, ask your documents", width: 960, height: 600 },
    links: [{ label: "Source", href: "https://github.com/cherianbiju/Context-Aware-AI-Document-Assistant-Using-RAG" }],
  },
  {
    id: "reviews",
    name: "Review Rating Prediction",
    category: "NLP",
    color: "blue",
    description: "A five-class NLP system that predicts one-to-five-star ratings from product reviews. The project cleans and balances review data, engineers TF-IDF, Word2Vec, and GloVe features, and compares Logistic Regression, Random Forest, XGBoost, LSTM, BiLSTM, and fine-tuned RoBERTa. Cross-validation, class-wise metrics, confusion matrices, and error analysis support model comparison; predictions are exposed through a CORS-enabled REST API.",
    image: { src: "/images/projects/reviews.svg", alt: "Cover showing five stars", width: 960, height: 600 },
    links: [{ label: "Source", href: "https://github.com/cherianbiju/Full-Stack-Automated-Review-Rating-System-" }],
  },
  {
    id: "classic-cars",
    name: "Classic Cars Listings Scraper",
    category: "Python · Scrapy · XPath",
    color: "accent",
    description: "A modular Scrapy spider that follows paginated ClassicCars.com listing pages into individual vehicle detail pages. XPath selectors collect 18 structured fields, including price, location, year, make, model, mileage, condition, description, and image URLs. The cleaned records are exported as JSON and CSV.",
    image: { src: "/images/projects/classic-cars.svg", alt: "Classic car listing scraper project", width: 960, height: 600 },
    links: [{ label: "GitHub profile", href: "https://github.com/cherianbiju" }],
  },
  {
    id: "stockpilot",
    name: "StockPilot Inventory System",
    category: "React · FastAPI · PostgreSQL",
    color: "blue",
    description: "A full-stack inventory application with product management, stock-in and stock-out transactions, low-stock tracking, and searchable stock movement history. The React interface calls a Python FastAPI backend with validated Pydantic schemas; SQLAlchemy and PostgreSQL persist products and transactions. Explore the deployed demo or inspect the source repository.",
    image: { src: "/images/projects/stockpilot.svg", alt: "StockPilot inventory dashboard with stock levels and movement history", width: 960, height: 600 },
    links: [{ label: "Demo", href: "https://stockpilot-inventory-system.vercel.app/" }, { label: "Source", href: "https://github.com/cherianbiju/stockpilot-inventory-system" }],
  },
];

export const experience = [
  {
    period: "Aug 2025 – Mar 2026",
    title: "Data Science Intern",
    place: "Luminar Technolab",
    detail: "Built ML pipelines for data cleaning, EDA, feature engineering, training, and evaluation. Developed RAG workflows, fine-tuned Hugging Face Transformers for text classification, and built Streamlit apps to present model outputs.",
    skills: ["Python", "SQL", "RAG", "Docker", "AWS", "ML", "Fine-tuning"],
  },
  {
    period: "Sep 2025 – Nov 2025",
    title: "AI Developer Intern",
    place: "Zecser Business LLP",
    detail: "Benchmarked review-rating prediction across machine-learning and deep-learning models, then fine-tuned models to compare their performance. Fine-tuned LLMs and built a RAG chatbot that answers questions using retrieved context from legal documents.",
    skills: ["Python", "RAG", "FastAPI", "Docker", "PostgreSQL", "SQLAlchemy"],
  },
] as const;
