import { Icon } from "../shared/icon";
import { SectionTitle } from "../shared/section-title";
import { AboutStatement } from "./about-statement";
import { CodeSketches } from "./code-sketches";

export function AboutSection() {
  return (
    <section className="about wrap" id="about" aria-labelledby="about-title">
      <div className="about-copy">
        <p className="section-label" data-text-reveal="copy">About me</p>
        <SectionTitle id="about-title" lines={[{ text: "Built to run", accent: "." }]} />
        <div className="about-story">
          <AboutStatement text={[
            "Python is my starting point.",
            "AI is where I experiment.",
            "8 months building Python projects that run.",
            "RAG pipelines, machine-learning models, and LLM applications.",
            "From raw data to working applications.",
            "More building, fewer buzzwords.",
            "And some vibe coding too.",
          ].join("\n")} />
          <CodeSketches />
        </div>
        <a className="inline-link" href="#work">See what I’ve built <Icon name="down" /></a>
      </div>
    </section>
  );
}
