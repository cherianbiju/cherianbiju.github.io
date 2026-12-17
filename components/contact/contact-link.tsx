"use client";

import type { MouseEvent } from "react";

export function ContactNavLink() {
  function scrollToContact(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    if (window.location.hash !== "#contact") window.history.pushState(null, "", "#contact");
    const target = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({
      top: target,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }

  return <a href="#contact" onClick={scrollToContact}>Contact</a>;
}
