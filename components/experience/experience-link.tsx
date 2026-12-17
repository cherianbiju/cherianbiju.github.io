"use client";

import type { MouseEvent } from "react";

export function ExperienceNavLink() {
  function scrollToExperience(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = document.getElementById("experience");
    if (!target) return;

    event.preventDefault();
    if (window.location.hash !== "#experience") window.history.pushState(null, "", "#experience");
    const top = target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }

  return <a href="#experience" onClick={scrollToExperience}>Experience</a>;
}
