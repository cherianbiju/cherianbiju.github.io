import { Icon } from "../shared/icon";
import { HeroCharacter } from "./hero-character";
import { HeroTitle } from "./hero-title";

export function HeroSection() {
  return (
    <div className="hero-shell" id="top" tabIndex={-1}>
      <div className="hero-sky" aria-hidden="true">
        <div className="sky-clouds hero-clouds">
          <span /><span /><span /><span />
        </div>
      </div>
      <section className="hero wrap" aria-labelledby="hero-title">
        <HeroTitle />
        <HeroCharacter />
        <div className="hero-end">
          <p><Icon name="code" /> AI/ML, GenAI &amp; Python Developer</p>
          <a className="resume-download" href="/Cherian_Biju_Resume.pdf" download>
            <Icon name="download" /> Download resume
          </a>
        </div>
      </section>
    </div>
  );
}
