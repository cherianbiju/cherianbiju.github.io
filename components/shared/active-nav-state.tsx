"use client";

import { useEffect } from "react";

const sectionIds = ["top", "about", "work", "experience", "contact"];

export function ActiveNavState() {
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>(".site-nav");
    if (!nav) return;

    let frame = 0;
    const updateActiveLink = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const marker = window.innerHeight * 0.35;
        const sections = sectionIds
          .map((id) => ({ id, element: document.getElementById(id) }))
          .filter((item): item is { id: string; element: HTMLElement } => item.element instanceof HTMLElement);
        const current = sections.find(({ element }) => {
          const rect = element.getBoundingClientRect();
          return rect.top <= marker && rect.bottom > marker;
        }) ?? sections.reduce<{ id: string; distance: number } | null>((nearest, { id, element }) => {
          const distance = Math.abs(element.getBoundingClientRect().top - marker);
          return !nearest || distance < nearest.distance ? { id, distance } : nearest;
        }, null);

        nav.querySelectorAll<HTMLAnchorElement>("a[href^='#']").forEach((link) => {
          if (link.getAttribute("href") === `#${current?.id}`) link.setAttribute("aria-current", "page");
          else link.removeAttribute("aria-current");
        });
      });
    };

    updateActiveLink();
    window.addEventListener("scroll", updateActiveLink, { passive: true });
    window.addEventListener("resize", updateActiveLink);
    window.addEventListener("hashchange", updateActiveLink);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveLink);
      window.removeEventListener("resize", updateActiveLink);
      window.removeEventListener("hashchange", updateActiveLink);
    };
  }, []);

  return null;
}
