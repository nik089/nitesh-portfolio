"use client";

import { useEffect } from "react";

const copy = "main h1, main h2, main h3, main h4, main p, main li, main a, main button, header nav a, header button, footer p, footer a, footer span, .hero-stack span, [role='dialog'] h3, [role='dialog'] p, [role='dialog'] li, [role='dialog'] a, [role='dialog'] button";
const surfaces = ".hero-stack > div, #about .grid > .grid > div, #projects article, #skills .space-y-2 > div, #experience .space-y-3 > div, #education .space-y-4 > div, #contact .terminal-window";

export default function PortfolioMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const seen = new WeakSet<Element>();
    const observer = new IntersectionObserver((entries) => {
      let order = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        if (preference.matches) continue;
        element.style.setProperty("--motion-delay", Math.min(order++ * 45, 180) + "ms");
        element.classList.add(element.matches(surfaces) ? "surface-reveal" : "copy-reveal");
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -3% 0px" });

    function register(element: Element) {
      if (seen.has(element)) return;
      seen.add(element);
      // A card's nested text has its own reveal. Avoid animating its whole button twice.
      if (element.matches("button, a") && element.querySelector("h1, h2, h3, p, li")) return;
      observer.observe(element);
    }

    function scan(root: Element | Document) {
      if (root instanceof Element && (root.matches(copy) || root.matches(surfaces))) register(root);
      root.querySelectorAll(copy + ", " + surfaces).forEach(register);
    }

    const tiltCards = "#about .grid > .grid > div, #projects article, #skills .space-y-2 > div, #experience .space-y-3 > div, #education .space-y-4 > div";
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const textTargets = "h1, h2, h3, h4, p, li, a, button, span, dt, dd";
    let touched: Element | null = null;
    function clearText() {
      touched?.classList.remove("text-touch");
      touched = null;
    }
    function animateText(event: Event) {
      if (preference.matches || !(event.target instanceof Element)) return;
      const target = event.target.closest(textTargets);
      if (!target || !target.closest("main, header, footer, [role='dialog']") || target === touched) return;
      if (event instanceof PointerEvent && event.type === "pointerover" && event.pointerType === "touch") return;
      clearText();
      touched = target;
      target.classList.add("text-touch");
    }
    function finishText(event: AnimationEvent) {
      if (event.animationName === "text-touch" && event.target === touched) clearText();
    }
    document.addEventListener("pointerover", animateText, { passive: true });
    document.addEventListener("pointerdown", animateText, { passive: true });
    document.addEventListener("focusin", animateText);
    document.addEventListener("animationend", finishText);
    let active: HTMLElement | null = null;
    let frame = 0;
    function resetCard() {
      if (active) {
        active.style.removeProperty("--rx");
        active.style.removeProperty("--ry");
        active = null;
      }
      cancelAnimationFrame(frame);
    }
    function moveCard(event: PointerEvent) {
      if (preference.matches || !finePointer.matches || event.pointerType === "touch") return;
      const card = event.target instanceof Element ? event.target.closest<HTMLElement>(tiltCards) : null;
      if (card !== active) { resetCard(); active = card; }
      if (!card) return;
      const { clientX, clientY } = event;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = (clientX - rect.left) / rect.width - .5;
        const y = (clientY - rect.top) / rect.height - .5;
        card.style.setProperty("--rx", (-y * 7).toFixed(2) + "deg");
        card.style.setProperty("--ry", (x * 7).toFixed(2) + "deg");
      });
    }
    document.addEventListener("pointermove", moveCard, { passive: true });
    document.addEventListener("pointerleave", resetCard);
    scan(document);
    const changes = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => { if (node instanceof Element) scan(node); });
      }
    });
    changes.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect(); changes.disconnect(); resetCard();
      clearText();
      document.removeEventListener("pointerover", animateText);
      document.removeEventListener("pointerdown", animateText);
      document.removeEventListener("focusin", animateText);
      document.removeEventListener("animationend", finishText);
      document.removeEventListener("pointermove", moveCard);
      document.removeEventListener("pointerleave", resetCard);
    };
  }, []);
  return null;
}
