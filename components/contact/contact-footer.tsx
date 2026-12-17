import { profile } from "../../content/portfolio";
import { Icon } from "../shared/icon";
import { SectionTitle } from "../shared/section-title";
import { BackToTop } from "./back-to-top";

export function ContactFooter() {
  return (
    <footer className="footer" id="contact" aria-labelledby="contact-title">
      <div className="sky-backdrop sky-footer" aria-hidden="true">
        <div className="sky-clouds sky-clouds-twilight">
          <span /><span /><span />
        </div>
      </div>
      <div className="wrap">
        <div className="footer-content">
          <header className="footer-intro">
            <SectionTitle id="contact-title" lines={[{ text: "Find me on social media" }]} />
          </header>
          <nav className="footer-contact-grid" aria-label="Contact and social links">
            <a className="contact-card contact-card-email" href={`mailto:${profile.email}`}>
              <span className="contact-card-copy">
                <strong>Stay in Touch</strong>
                <span className="contact-card-description">Reach out via email for inquiries or collaborations.</span>
                <span className="contact-card-action">Go to Email <Icon name="diagonal" /></span>
              </span>
              <span className="contact-card-symbol"><Icon name="mail" /></span>
            </a>
            <a className="contact-card contact-card-github" href={profile.github} target="_blank" rel="noreferrer">
              <span className="contact-card-copy">
                <strong>Explore the Code</strong>
                <span className="contact-card-description">Explore my open-source work.</span>
                <span className="contact-card-action">Go to GitHub <Icon name="diagonal" /></span>
              </span>
              <span className="contact-card-symbol"><Icon name="github" /></span>
            </a>
            <a className="contact-card contact-card-linkedin" href={profile.linkedin} target="_blank" rel="noreferrer">
              <span className="contact-card-copy">
                <strong>Let’s Connect</strong>
                <span className="contact-card-description">Connect with me professionally.</span>
                <span className="contact-card-action">Go to LinkedIn <Icon name="diagonal" /></span>
              </span>
              <span className="contact-card-symbol"><Icon name="linkedin" /></span>
            </a>
            <a className="contact-card contact-card-phone" href={`tel:${profile.phone.replace(/\s+/g, "")}`}>
              <span className="contact-card-copy">
                <strong>Call me</strong>
                <span className="contact-card-description">Reach me at {profile.phone}.</span>
                <span className="contact-card-action">Call Cherian <Icon name="diagonal" /></span>
              </span>
              <span className="contact-card-symbol"><Icon name="phone" /></span>
            </a>
          </nav>
        </div>
        <div className="footer-end">
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
