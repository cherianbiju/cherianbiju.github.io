import { projects } from "../../content/portfolio";
import { SectionTitle } from "../shared/section-title";
import { ProjectPostcards } from "./project-postcards";

export function WorkSection() {
  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <header className="section-heading">
          <SectionTitle id="work-title" lines={[{ text: "Selected work", accent: "." }]} />
        </header>
        <ProjectPostcards projects={projects} />
        <div className="work-stats" aria-label="Project experience">
          <span><strong>3+</strong> RAG projects</span>
          <span><strong>2+</strong> LLM fine-tuning projects</span>
          <span><strong>10+</strong> projects worked on</span>
        </div>
      </div>
    </section>
  );
}
