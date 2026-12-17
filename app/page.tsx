import { AboutSection } from "../components/about/about-section";
import { ContactFooter } from "../components/contact/contact-footer";
import { ContactNavLink } from "../components/contact/contact-link";
import { ExperienceRoute } from "../components/experience/experience-route";
import { ExperienceNavLink } from "../components/experience/experience-link";
import { HeroSection } from "../components/hero/hero-section";
import { TextReveals } from "../components/shared/text-reveals";
import { ActiveNavState } from "../components/shared/active-nav-state";
import { WorkSection } from "../components/work/work-section";
import { profile } from "../content/portfolio";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          <ActiveNavState />
          <a className="nav-home" href="#top" aria-label={`${profile.name}, back to top`}><span className="brand-mark">c</span>herian<span className="brand-mark">.</span></a>
          <a href="#about">About</a>
          <a href="#work">Projects</a>
          <ExperienceNavLink />
          <ContactNavLink />
        </nav>
      </header>

      <main id="main">
        <HeroSection />
        <div className="sky-descent">
          <div className="sky-backdrop" aria-hidden="true">
            <div className="sky-clouds sky-clouds-distant">
              <span /><span /><span /><span />
            </div>
            <div className="sky-clouds sky-clouds-near">
              <span /><span /><span /><span />
            </div>
          </div>
          <AboutSection />
          <WorkSection />
          <ExperienceRoute />
        </div>
      </main>

      <ContactFooter />
      <TextReveals />
    </>
  );
}
