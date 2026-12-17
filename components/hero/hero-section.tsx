import { Icon } from "../shared/icon";
import { HeroCharacter } from "./hero-character";
import { HeroTitle } from "./hero-title";
import { profile } from "../../content/portfolio";

export function HeroSection() {
  return (
    <div className="hero-shell" id="top" tabIndex={-1}>
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero-left"><HeroCharacter /></div>
        <div className="hero-right">
          <p className="intro"><Icon name="code" /><span className="hero-role">AI/ML Python Developer</span></p>
          <HeroTitle />
          <p className="hero-description">
            I build RAG pipelines, machine-learning models, and LLM applications.
            <br />
            From raw data to working applications.
          </p>
          <div className="hero-buttons">
            <a className="btn btn-primary" href="#work">View my work</a>
            <a className="btn" href="/Cherian_Biju_Resume.pdf" download><Icon name="download" /> Resume</a>
          </div>
          <div className="social-links" aria-label="Social links">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" /></a>
          </div>
        </div>
      </section>
    </div>
  );
}
