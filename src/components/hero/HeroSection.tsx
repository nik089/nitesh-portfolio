"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Terminal, MapPin } from "lucide-react";

const terminalCommands = [
  { cmd: "cat core_stack", output: "Angular • React.js • Next.js • TypeScript • RxJS • NgRx" },
  { cmd: "cat testing", output: "Jasmine • Karma • Jest • Vitest • Playwright" },
  { cmd: "cat standards", output: "WCAG 2.1 AA • GIGW 3.0 • Core Web Vitals" },
  { cmd: "cat tooling", output: "Storybook • Vite • Docker • Jenkins • GitHub Actions" },
]

// Roles Nitesh is open to, rotated in the hero badge (all backed by the resume).
const openToRoles = [
  "Senior Frontend Developer",
  "Senior Angular Developer",
  "Senior React Developer",
  "Next.js Developer",
  "Senior Frontend Engineer",
  "Senior UI Developer",
  "Design Systems Engineer",
  "AI-driven Frontend Developer",
];

function RotatingRole() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return; // respect "reduce motion": keep the first role steady
    const id = window.setInterval(() => setIndex((i) => (i + 1) % openToRoles.length), 2000);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  return (
    <span className="inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--glass-panel)] px-3 py-1.5 font-mono text-[10px] text-[var(--text-secondary)] min-[380px]:gap-2 min-[380px]:text-[11px]">
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
      </span>
      <span className="shrink-0">Open to</span>
      {/* Screen readers get the full list once, instead of a change announced every 2 seconds */}
      <span className="sr-only">{openToRoles.join(", ")} roles</span>
      <span aria-hidden="true" className="relative inline-flex h-4 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <m.span
            key={openToRoles[index]}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="whitespace-nowrap font-semibold text-[var(--text-primary)]"
          >
            {openToRoles[index]}
          </m.span>
        </AnimatePresence>
      </span>
    </span>
  );
}

// Text stays visible from the first paint (good for LCP/SEO); only a gentle rise animates in.
const fadeUp = (delay: number) => ({
  initial: { y: 14 },
  animate: { y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

function TypingTerminal() {
  const [currentLine, setCurrentLine] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [showOutput, setShowOutput] = useState(false);
  const [completedLines, setCompletedLines] = useState<number[]>([]);

  useEffect(() => {
    if (currentLine >= terminalCommands.length) return;
    const cmd = terminalCommands[currentLine].cmd;

    if (!showOutput && displayedText.length < cmd.length) {
      const t = setTimeout(() => setDisplayedText(cmd.slice(0, displayedText.length + 1)), 40);
      return () => clearTimeout(t);
    }
    if (!showOutput && displayedText.length === cmd.length) {
      const t = setTimeout(() => setShowOutput(true), 250);
      return () => clearTimeout(t);
    }
    if (showOutput) {
      const t = setTimeout(() => {
        setCompletedLines((prev) => [...prev, currentLine]);
        setCurrentLine((prev) => prev + 1);
        setDisplayedText("");
        setShowOutput(false);
      }, 500);
      return () => clearTimeout(t);
    }
  }, [currentLine, displayedText, showOutput]);

  return (
    <div className="terminal-window">
      <div className="terminal-header justify-between">
        <div className="flex items-center gap-2">
          <span className="terminal-dot bg-[#ff5f57]" />
          <span className="terminal-dot bg-[#febc2e]" />
          <span className="terminal-dot bg-[#28c840]" />
        </div>
        <div className="flex items-center gap-2">
          <Terminal className="h-3 w-3 text-[var(--text-muted)]" />
          <span className="font-mono text-xs text-[var(--text-muted)]">nitesh ~ portfolio</span>
        </div>
        <span className="w-16" />
      </div>

      <div className="relative z-10 min-h-[220px] px-5 py-4 font-mono text-xs sm:px-6 sm:py-5 sm:text-sm" aria-hidden="true">
        {completedLines.map((i) => (
          <div key={i} className="mb-2.5">
            <div className="flex items-center gap-2">
              <span className="text-[var(--accent)]">$</span>
              <span className="text-[var(--text-secondary)]">{terminalCommands[i].cmd}</span>
            </div>
            <div className="ml-4 mt-0.5 leading-5 text-[var(--primary)]">{terminalCommands[i].output}</div>
          </div>
        ))}
        {currentLine < terminalCommands.length ? (
          <div className="mb-1">
            <div className="flex items-center gap-2">
              <span className="text-[var(--accent)]">$</span>
              <span className="text-[var(--text-secondary)]">{displayedText}</span>
              <span className="caret-blink text-[var(--primary)]">▊</span>
            </div>
            {showOutput && (
              <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="ml-4 mt-0.5 leading-5 text-[var(--primary)]">
                {terminalCommands[currentLine].output}
              </m.div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-[var(--accent)]">$</span>
            <span className="caret-blink text-[var(--primary)]">▊</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section id="top" tabIndex={-1} className="outline-none relative flex items-center px-5 pb-14 pt-28 sm:px-6 md:pb-16 lg:pt-32">
      {/* soft aurora behind the hero */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
        <div className="absolute -left-32 top-24 h-80 w-80 rounded-full bg-[var(--primary)] opacity-[0.10] blur-[100px]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        {/* Left: identity */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <m.div {...fadeUp(0)} className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            <div className="relative h-16 w-16 shrink-0 rounded-2xl ring-1 ring-[rgba(0,212,255,0.35)] ring-offset-2 ring-offset-[var(--bg)] sm:h-20 sm:w-20">
              <Image
                src="/nitesh_img.jpeg"
                alt="Nitesh Yadav, Senior Frontend Developer"
                fill
                priority
                sizes="80px"
                className="rounded-2xl object-cover"
              />
            </div>
            <RotatingRole />
          </m.div>

          <m.h1 {...fadeUp(0.1)} className="mt-6 font-heading text-5xl font-bold leading-[1.05] tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl">
            Nitesh Yadav
          </m.h1>

          <m.p {...fadeUp(0.2)} className="mt-3 font-heading text-xl font-semibold sm:text-2xl lg:text-3xl">
            <span className="text-[var(--primary)]">Senior Frontend Developer</span>
          </m.p>

          <m.p {...fadeUp(0.3)} className="mt-5 max-w-xl text-base leading-7 text-[var(--text-secondary)] sm:text-lg">
            <strong className="font-semibold text-[var(--text-primary)]">4.5+ years</strong> building production{" "}
            <strong className="font-semibold text-[var(--text-primary)]">Angular, React &amp; Next.js</strong> applications for
            e-Governance, fintech and e-commerce. I build{" "}
            <strong className="font-semibold text-[var(--text-primary)]">Government of India platforms</strong> for NeGD (MeitY) and the
            Ministry of Mines, including JNARDDC, Audit360 and the UX4G Accessibility Widget, and I led frontend for the{" "}
            <strong className="font-semibold text-[var(--text-primary)]">UX4G Design System</strong> project. Before that, I built
            fintech portals at Antino Labs and responsive Angular apps at Oodles Technologies.
          </m.p>

          <m.p {...fadeUp(0.35)} className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
            <MapPin className="h-3.5 w-3.5" /> Noida, India
          </m.p>

          <m.div {...fadeUp(0.45)} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="magnetic-btn inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--bg)] shadow-[0_8px_30px_-8px_var(--glow)]"
            >
              View my work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/Nitesh_Yadav_Senior_Frontend_Developer.pdf"
              download="Nitesh_Yadav_Senior_Frontend_Developer.pdf"
              className="magnetic-btn inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--glass-panel)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[rgba(0,212,255,0.3)]"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-1.5 px-2 py-3 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--primary)]"
            >
              Contact me
            </a>
          </m.div>

        </div>

        {/* Right: live terminal */}
        <m.div
          initial={{ opacity: 0, y: 30, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full"
        >
          <div aria-hidden="true" className="absolute -inset-4 rounded-3xl bg-[var(--primary)] opacity-[0.08] blur-3xl" />
          <div className="relative">
            <TypingTerminal />
          </div>
        </m.div>
      </div>
    </section>
  );
}
