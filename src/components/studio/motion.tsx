"use client";
import { useEffect } from "react";

/** Scroll walk-ins for [data-reveal], and the pointer glow on the hero and cards. */
export function Motion() {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    // Only hide what is still below the fold, so nothing on screen blinks.
    els.forEach((el) => { if (el.getBoundingClientRect().top > innerHeight * 0.92) el.dataset.reveal = "wait"; else el.dataset.reveal = "in"; });
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { (e.target as HTMLElement).dataset.reveal = "in"; io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => el.dataset.reveal === "wait" && io.observe(el));

    const move = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      const hero = t.closest<HTMLElement>(".s-hero");
      if (hero) { const r = hero.getBoundingClientRect(); hero.style.setProperty("--mx", `${e.clientX - r.left}px`); hero.style.setProperty("--my", `${e.clientY - r.top}px`); }
      const card = t.closest<HTMLElement>(".s-card");
      if (card) { const r = card.getBoundingClientRect(); card.style.setProperty("--cx", `${e.clientX - r.left}px`); card.style.setProperty("--cy", `${e.clientY - r.top}px`); }
    };
    addEventListener("pointermove", move, { passive: true });
    return () => { io.disconnect(); removeEventListener("pointermove", move); };
  }, []);
  return null;
}
