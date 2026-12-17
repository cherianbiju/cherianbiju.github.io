import Image from "next/image";
import { SectionTitle } from "../shared/section-title";

const skills = [
  { name: "Python", icon: "code" }, { name: "SQL", icon: "database" },
  { name: "FastAPI", icon: "api" }, { name: "PostgreSQL", icon: "database" },
  { name: "SQLAlchemy", icon: "database" }, { name: "LangChain", icon: "network" },
  { name: "LangGraph", icon: "network" }, { name: "RAG", icon: "layers" },
  { name: "FAISS", icon: "layers" }, { name: "Gemini", icon: "ai" },
  { name: "LangSmith", icon: "ai" }, { name: "Hugging Face", icon: "ai" },
  { name: "PyTorch", icon: "model" }, { name: "TensorFlow", icon: "model" },
  { name: "scikit-learn", icon: "model" }, { name: "ML", icon: "model" }, { name: "LLMOps", icon: "deploy" }, { name: "Pandas", icon: "data" },
  { name: "NumPy", icon: "data" }, { name: "Docker", icon: "deploy" },
  { name: "AWS", icon: "deploy" }, { name: "GitHub Actions", icon: "deploy" },
] as const;

function SkillIcon({ kind }: { kind: (typeof skills)[number]["icon"] }) {
  return (
    <svg className="about-skill-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "code" && <><path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16" /></>}
      {kind === "database" && <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/></>}
      {kind === "api" && <><path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z"/></>}
      {kind === "network" && <><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="m7 7 4 9m6-9-4 9m-6-10h10"/></>}
      {kind === "layers" && <><path d="m3 8 9-5 9 5-9 5-9-5Zm0 4 9 5 9-5m-18 4 9 5 9-5"/></>}
      {kind === "ai" && <><path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Zm7 13 .9 3.1L23 19l-3.1.9L19 23l-.9-3.1L15 19l3.1-.9L19 15Z"/></>}
      {kind === "model" && <><rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3M9 14l2-5 2 5m-3-.8h2"/></>}
      {kind === "data" && <><path d="M4 20V11m5 9V5m5 15v-7m5 7V3M2 20h20"/><circle cx="9" cy="5" r="1"/><circle cx="14" cy="13" r="1"/></>}
      {kind === "deploy" && <><path d="M3 16h17a3 3 0 0 0 0-6 5 5 0 0 0-9-2 4 4 0 0 0-8 2 3 3 0 0 0 0 6Zm5 4h9m-7-3-2 3 2 2m5-5 2 3-2 2"/></>}
    </svg>
  );
}

export function AboutSection() {
  return (
    <section className="about wrap" id="about" aria-labelledby="about-title">
      <header className="about-heading">
        <SectionTitle id="about-title" lines={[{ text: "About Me" }]} />
      </header>
      <div className="about-content">
        <div className="about-copy">
          <p className="about-bio">
            I’m an AI/ML developer based in Kerala with eight months of hands-on industry experience through a Data Science internship. I work across the full path from raw data and model experiments to Python applications and APIs.
          </p>
          <p className="about-bio">
            At Luminar Technolab, I worked on end-to-end machine-learning pipelines, RAG workflows, and Transformer-based text classification. I handled data cleaning, exploratory analysis, feature engineering, model tuning, and evaluation, then built Streamlit apps to make model outputs easier to explore.
          </p>
          <p className="about-bio">
            In my projects, I built a document assistant with LangChain, FAISS, Gemini, semantic retrieval, and multi-turn follow-ups; benchmarked models for review-rating prediction; and created a Scrapy tool to structure classic-car listings. This experience helps me contribute across data preparation, model evaluation, RAG development, and API delivery—taking useful ideas from experiment to working service with FastAPI, Docker, and AWS.
          </p>
          <div className="about-skills-block">
            <h3>Skills</h3>
            <div className="about-skill-marquee" aria-label="Technical skills">
              <div className="about-skill-track">
                {[false, true].map((duplicate) => (
                  <ul className="about-skills" aria-hidden={duplicate || undefined} key={String(duplicate)}>
                    {skills.map((skill) => (
                      <li className="about-skill" key={skill.name}>
                        <SkillIcon kind={skill.icon} />
                        <span>{skill.name}</span>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
          <p className="about-education"><strong>B.Tech, Artificial Intelligence and Data Science</strong><span>Viswajyothi College of Engineering and Technology · 2021–2025</span></p>
        </div>
        <div className="about-image">
          <Image src="/images/cherian-about-color.jpg" alt="Illustrated passport-style portrait of Cherian Biju, cropped to the T-shirt sleeves" width={1272} height={1413} unoptimized />
        </div>
      </div>
    </section>
  );
}
