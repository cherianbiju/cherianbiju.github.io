"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { experience } from "../../content/portfolio";
import { experiencePath, experiencePathSize, experienceWaypoints } from "./experience-path";
import { SectionTitle } from "../shared/section-title";

const { width, height } = experiencePathSize;
const route = experiencePath(width, height);

const skillIcons = {
  TypeScript: { color: "#38bdf8", art: <text x="2" y="17" fill="currentColor" stroke="none" fontSize="16" fontWeight="800" letterSpacing="-1">TS</text> },
  React: { color: "#22d3ee", art: <><ellipse cx="12" cy="12" rx="10.5" ry="4.1" /><ellipse cx="12" cy="12" rx="10.5" ry="4.1" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10.5" ry="4.1" transform="rotate(120 12 12)" /><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" /></> },
  "Next.js": { color: "#e2f1f5", art: <><circle cx="12" cy="12" r="9.5" /><path d="M8 16V8l9 11m-2-6V8" /></> },
  Python: { color: "#38bdf8", art: <><path fill="currentColor" stroke="none" d="M12 2c-3.8 0-4.8 1-4.8 3.3v2.1h5v1H5.1C3 8.4 2 10 2 12.1s1 3.6 3.2 3.6h1.6v-2.4c0-1.8 1.4-3.1 3.3-3.1h4.3c1.6 0 2.5-.9 2.5-2.5V5.3C16.9 3 15.8 2 12 2Zm-2.4 2.1a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z" /><path fill="#34d399" stroke="none" d="M12 22c3.8 0 4.8-1 4.8-3.3v-2.1h-5v-1h7.1c2.1 0 3.1-1.6 3.1-3.7s-1-3.6-3.2-3.6h-1.6v2.4c0 1.8-1.4 3.1-3.3 3.1H9.6c-1.6 0-2.5.9-2.5 2.5v2.4C7.1 21 8.2 22 12 22Zm2.4-2.1a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z" /></> },
  FastAPI: { color: "#10b981", art: <><circle cx="12" cy="12" r="9.5" fill="currentColor" stroke="none" /><path d="m13.3 5.5-5 7h3.5l-1 6 5-8h-3.5z" fill="#031014" stroke="none" /></> },
  Docker: { color: "#60a5fa", art: <path d="M3 12h16c0 5-4 8-9 8s-7-3-7-8zm3 0V9h3v3m0 0V9h3v3m0 0V9h3v3m-6-3V6h3v3" /> },
  SQL: { color: "#2dd4bf", art: <><ellipse cx="12" cy="5.5" rx="7" ry="3" /><path d="M5 5.5v13c0 4 14 4 14 0v-13M5 12c0 4 14 4 14 0" /></> },
  PostgreSQL: { color: "#60a5fa", art: <><ellipse cx="12" cy="5.5" rx="7" ry="3" /><path d="M5 5.5v13c0 4 14 4 14 0v-13M5 12c0 4 14 4 14 0" /></> },
  SQLAlchemy: { color: "#f97316", art: <><path d="M4 7h5l3 5-3 5H4m16-10h-5l-3 5 3 5h5" /><path d="M9 12h6" /></> },
  RAG: { color: "#34d399", art: <path d="m3 7 9-4 9 4-9 4-9-4zm0 5 9 4 9-4m-18 5 9 4 9-4" /> },
  AWS: { color: "#38bdf8", art: <><path d="M6.5 14.5A4 4 0 0 1 7 6.6a5.2 5.2 0 0 1 10 1.4 3.5 3.5 0 0 1 .5 6.5Z" /><path d="M4.5 18.2q7.5 3.6 15 0m-2-1.4 2.2 1.2-1 2.2" /></> },
  ML: { color: "#10b981", art: <><circle cx="5.5" cy="7" r="2" /><circle cx="5.5" cy="17" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="18.5" cy="7" r="2" /><circle cx="18.5" cy="17" r="2" /><path d="m7.3 8.1 3 2.6m-3 5.2 3-2.6m3.4-2.6 3-2.6m-3 5.2 3 2.6" /></> },
  "Fine-tuning": { color: "#2dd4bf", art: <><path d="M4 7h16M4 12h16M4 17h16" /><circle cx="9" cy="7" r="2" fill="#071923" /><circle cx="15" cy="12" r="2" fill="#071923" /><circle cx="10" cy="17" r="2" fill="#071923" /></> },
  AI: { color: "#38bdf8", art: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4" /><text x="12" y="14.5" textAnchor="middle" fill="currentColor" stroke="none" fontSize="7.5" fontWeight="800">AI</text></> },
  DL: { color: "#34d399", art: <><circle cx="5" cy="6" r="1.7" /><circle cx="5" cy="12" r="1.7" /><circle cx="5" cy="18" r="1.7" /><circle cx="12" cy="8.5" r="1.7" /><circle cx="12" cy="15.5" r="1.7" /><circle cx="19" cy="12" r="1.7" /><path d="m6.7 6.6 3.6 1.4m-3.6 4 3.6-2.5m-3.6 2.5 3.6 2.5m-3.6 3 3.6-1.4m3.4-6.4 3.6 2.5m-3.6 1.5 3.6-1.5" /></> },
};

export function ExperienceRoute() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const map = section?.querySelector<HTMLElement>(".experience-map");
    if (!map || !("IntersectionObserver" in window)) return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;

    map.setAttribute("data-experience-motion", "");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-experience-visible", "");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.2, rootMargin: "0px 0px -5% 0px" });

    map.querySelectorAll<HTMLElement>(".experience-stop").forEach((stop) => observer.observe(stop));
    return () => {
      observer.disconnect();
      map.removeAttribute("data-experience-motion");
      map.querySelectorAll("[data-experience-visible]").forEach((stop) => stop.removeAttribute("data-experience-visible"));
    };
  }, []);

  return (
    <section ref={sectionRef} className="experience wrap" id="experience" aria-labelledby="experience-title">
      <header>
        <p className="section-label" data-text-reveal="copy">Work &amp; study</p>
        <SectionTitle id="experience-title" lines={[{ text: "Experience", accent: "." }]} />
      </header>

      <div className="experience-map">
        <svg className="experience-map-svg" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true" fill="none">
          <defs>
            <mask id="experience-route-mask">
              <path className="experience-route-reveal" d={route} />
            </mask>
            <clipPath id="experience-mobile-clip">
              <rect className="experience-mobile-reveal" />
            </clipPath>
          </defs>
          <path className="experience-track" d={route} vectorEffect="non-scaling-stroke" />
          <path className="experience-trace" d={route} vectorEffect="non-scaling-stroke" mask="url(#experience-route-mask)" />
        </svg>
        <div className="experience-plane" aria-hidden="true">
          <svg viewBox="0 0 32 32" strokeLinecap="round" strokeLinejoin="round">
            <path fill="#071b24" d="M29 14.2a2 2 0 0 1 0 3.6l-8 .5-7 11.2h-3l3.8-11-7-.4-3.3 4.4H2l1.8-6.5L2 9.5h2.5l3.3 4.4 7-.4-3.8-11h3l7 11.2Z" />
            <path fill="none" d="M26.3 15.3v1.4" />
          </svg>
        </div>

        <ol className="experience-stops">
          {experience.map(({ period, title, place, detail, skills }, index) => (
            <li
              className="experience-stop"
              data-flight-stop
              key={title}
              style={{ "--stop-offset": 1 - experienceWaypoints[index].x / width, "--entry-index": index } as CSSProperties}
            >
              <article className="experience-entry">
                <p className="experience-period">{period}</p>
                <h3 aria-label={title}>
                  {title.split(" ").map((word, wordIndex) => (
                    <span className="experience-word" aria-hidden="true" key={wordIndex}>
                      <span style={{ "--word-index": wordIndex } as CSSProperties}>{word}{" "}</span>
                    </span>
                  ))}
                </h3>
                <p className="experience-place">{place}</p>
                <p className="experience-detail">{detail}</p>
                <ul className="experience-skills" aria-label="Skills">
                  {skills.map((name, skillIndex) => (
                    <li key={name} style={{ "--skill-index": skillIndex } as CSSProperties}>
                      <span className="experience-skill">
                        <svg style={{ color: skillIcons[name].color }} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          {skillIcons[name].art}
                        </svg>
                        <span>{name}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
