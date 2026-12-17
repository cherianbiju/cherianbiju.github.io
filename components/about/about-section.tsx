import Image from "next/image";
import type { SimpleIcon } from "simple-icons";
import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa";
import {
  siPython, siNumpy, siPandas, siScikitlearn, siPytorch, siTensorflow,
  siKeras, siLangchain, siLanggraph, siHuggingface, siFastapi,
  siPostgresql, siSqlalchemy, siDocker, siGit, siGithub, siSwagger,
} from "simple-icons";
import { SectionTitle } from "../shared/section-title";

type Skill = { name: string; slug: string; icon?: SimpleIcon; component?: IconType };

const skills: Skill[] = [
  { name: "Python", slug: "python", icon: siPython },
  { name: "NumPy", slug: "numpy", icon: siNumpy },
  { name: "Pandas", slug: "pandas", icon: siPandas },
  { name: "scikit-learn", slug: "sklearn", icon: siScikitlearn },
  { name: "PyTorch", slug: "pytorch", icon: siPytorch },
  { name: "TensorFlow", slug: "tensorflow", icon: siTensorflow },
  { name: "Keras", slug: "keras", icon: siKeras },
  { name: "LangChain", slug: "langchain", icon: siLangchain },
  { name: "LangGraph", slug: "langgraph", icon: siLanggraph },
  { name: "Hugging Face", slug: "huggingface", icon: siHuggingface },
  { name: "FastAPI", slug: "fastapi", icon: siFastapi },
  { name: "Swagger", slug: "swagger", icon: siSwagger },
  { name: "PostgreSQL", slug: "postgresql", icon: siPostgresql },
  { name: "SQLAlchemy", slug: "sqlalchemy", icon: siSqlalchemy },
  { name: "Docker", slug: "docker", icon: siDocker },
  { name: "AWS", slug: "aws", component: FaAws },
  { name: "Git", slug: "git", icon: siGit },
  { name: "GitHub", slug: "github", icon: siGithub },
];

function SkillIcon({ skill }: { skill: Skill }) {
  if (skill.component) {
    const BrandIcon = skill.component;
    return <BrandIcon className="about-skill-logo" aria-label={skill.name} role="img" />;
  }
  return (
    <svg className="about-skill-logo" viewBox="0 0 24 24" width="26" height="26" role="img" aria-label={skill.name} fill="currentColor" stroke="none">
      {skill.icon && <path d={skill.icon.path} />}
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
              <ul className="about-skills">
                {skills.map((skill) => (
                  <li className={`about-skill about-skill-${skill.slug}`} key={skill.name}>
                    <div className="about-skill-badge" role="img" tabIndex={0} aria-label={skill.name}>
                      <span className="about-skill-back" aria-hidden="true" />
                      <span className="about-skill-glass" aria-hidden="true"><SkillIcon skill={skill} /></span>
                      <span className="about-skill-tooltip" aria-hidden="true">{skill.name}</span>
                    </div>
                  </li>
                ))}
              </ul>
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
