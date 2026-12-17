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
            <SectionTitle id="contact-title" lines={[{ text: "Links and" }, { text: "contact", accent: ".", className: "footer-underline" }]} />
          </header>
          <nav className="footer-contact-grid" aria-label="Contact methods">
            <a className="contact-card" href={`mailto:${profile.email}`}>
              <span className="contact-card-icon"><Icon name="mail" /></span>
              <span className="contact-card-copy"><span className="contact-card-label">Email</span><strong>{profile.email}</strong></span>
              <Icon name="diagonal" />
            </a>
            <a className="contact-card" href={`tel:${profile.phone.replace(/\s+/g, "")}`}>
              <span className="contact-card-icon"><Icon name="phone" /></span>
              <span className="contact-card-copy"><span className="contact-card-label">Phone</span><strong>{profile.phone}</strong></span>
              <Icon name="diagonal" />
            </a>
            <a className="contact-card" href={profile.github} target="_blank" rel="noreferrer">
              <span className="contact-card-icon"><Icon name="github" /></span>
              <span className="contact-card-copy"><span className="contact-card-label">GitHub</span><strong>cherianbiju</strong></span>
              <Icon name="diagonal" />
            </a>
            <a className="contact-card" href={profile.linkedin} target="_blank" rel="noreferrer">
              <span className="contact-card-icon"><Icon name="linkedin" /></span>
              <span className="contact-card-copy"><span className="contact-card-label">LinkedIn</span><strong>Cherian Biju</strong></span>
              <Icon name="diagonal" />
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
