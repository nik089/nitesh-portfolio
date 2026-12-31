"use client";

import { useEffect, useRef, useState } from "react";

// Adapted from Jonathan Jesni's detection-reticle interaction.
// The native cursor remains available on touch and reduced-motion devices.
export default function DetectionCursor() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const media = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const change = () => setEnabled(media.matches);
    change();
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  return enabled ? <Reticle /> : null;
}

function Reticle() {
  const root = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = root.current, frameBox = box.current, point = dot.current, caption = label.current;
    if (!el || !frameBox || !point || !caption) return;
    const pointer = { x: -100, y: -100 };
    const frame = { x: -110, y: -110, w: 20, h: 20 };
    const cursor = { x: -100, y: -100 };
    let target: Element | null = null;
    let raf = 0;
    let visible = false;
    let textFrame = 0;
    function tick() {
      if (!el || !frameBox || !point || !visible) { raf = 0; return; }
      const rect = target?.getBoundingClientRect();
      const goal = rect
        ? { x: rect.left - 5, y: rect.top - 5, w: rect.width + 10, h: rect.height + 10 }
        : { x: pointer.x - 10, y: pointer.y - 10, w: 20, h: 20 };
      const speed = rect ? .3 : .22;
      frame.x += (goal.x - frame.x) * speed;
      frame.y += (goal.y - frame.y) * speed;
      frame.w += (goal.w - frame.w) * speed;
      frame.h += (goal.h - frame.h) * speed;
      cursor.x += (pointer.x - cursor.x) * .45;
      cursor.y += (pointer.y - cursor.y) * .45;
      frameBox.style.transform = `translate3d(${frame.x}px,${frame.y}px,0)`;
      frameBox.style.width = frame.w + "px";
      frameBox.style.height = frame.h + "px";
      point.style.transform = `translate3d(${cursor.x - 2}px,${cursor.y - 2}px,0)`;
      const settled = Math.abs(goal.x - frame.x) + Math.abs(goal.y - frame.y) +
        Math.abs(goal.w - frame.w) + Math.abs(goal.h - frame.h) +
        Math.abs(pointer.x - cursor.x) + Math.abs(pointer.y - cursor.y) < .15;
      raf = settled ? 0 : requestAnimationFrame(tick);
    }
    function wake() { if (!raf) raf = requestAnimationFrame(tick); }
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !el) return;
      pointer.x = event.clientX; pointer.y = event.clientY;
      visible = true;
      el.classList.add("visible");
      document.documentElement.classList.add("detection-cursor-on");
      wake();
    }
    function over(event: PointerEvent) {
      if (!(event.target instanceof Element) || !el || !caption) return;
      const next = event.target.closest("[data-cursor-label], a, button");
      if (next === target) return;
      target = next;
      el.classList.toggle("locked", !!next);
      cancelAnimationFrame(textFrame);
      if (!next) { caption.textContent = ""; return; }
      const text = (next.getAttribute("data-cursor-label") || (next.tagName === "A" ? "LINK" : "BUTTON")).toUpperCase();
      const bounds = next.getBoundingClientRect();
      el.classList.toggle("label-inside", bounds.height > 120);
      el.classList.toggle("label-below", bounds.height <= 120 && bounds.top < 56);
      const start = performance.now();
      const scramble = (time: number) => {
        if (!caption) return;
        const count = Math.floor((time - start) / 220 * text.length);
        caption.textContent = "[ " + Array.from(text).map((c, i) => i < count || c === " " ? c : "/*+_#"[Math.floor(Math.random() * 5)]).join("") + " ]";
        if (count < text.length) textFrame = requestAnimationFrame(scramble);
      };
      textFrame = requestAnimationFrame(scramble);
    }
    function leave(event: PointerEvent) {
      if (event.relatedTarget !== null) return;
      visible = false; target = null;
      cancelAnimationFrame(raf); raf = 0;
      cancelAnimationFrame(textFrame);
      el?.classList.remove("visible", "locked");
      document.documentElement.classList.remove("detection-cursor-on");
    }
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerout", leave, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", leave);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      cancelAnimationFrame(raf); cancelAnimationFrame(textFrame);
      document.documentElement.classList.remove("detection-cursor-on");
    };
  }, []);
  return <div ref={root} className="detection-cursor" aria-hidden="true">
    <div ref={box} className="detection-box">
      <i /><i /><i /><i />
      <span ref={label} className="detection-label" />
    </div>
    <span ref={dot} className="detection-dot" />
  </div>;
}


