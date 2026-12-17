import { Icon } from "../shared/icon";
import { SectionTitle } from "../shared/section-title";
import { AboutStatement } from "./about-statement";
import { CodeSketches } from "./code-sketches";

export function AboutSection() {
  return (
    <section className="about wrap" id="about" aria-labelledby="about-title">
      <div className="about-copy">
        <p className="section-label" data-text-reveal="copy">About me</p>
        <SectionTitle id="about-title" lines={[{ text: "AI/ML Engineer" }, { text: "building ", accent: "GenAI." }]} />
        <div className="about-story">
          <AboutStatement text="I’m Cherian, an AI/ML engineer with 8 months of industry experience building Python-based GenAI solutions. I develop RAG pipelines with LangChain, FAISS and Gemini, fine-tune machine-learning models with Hugging Face Transformers, and build LLM applications with FastAPI. My work spans data preparation, model evaluation and deployment with Docker and AWS." />
          <CodeSketches />
        </div>
        <a className="inline-link" href="#work">See what I’ve built <Icon name="down" /></a>
      </div>
    </section>
  );
}
