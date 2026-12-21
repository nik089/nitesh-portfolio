"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useIsClient } from "@/lib/use-is-client";
import Image from "next/image";
import { m, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X, ExternalLink, Sparkles, Lightbulb, Lock, RotateCw, MonitorPlay, Image as ImageIcon, ShieldCheck } from "lucide-react";

interface Project {
  slug: string;
  title: string;
  role: string;
  org: string;
  description: string;
  metrics: { value: string; label: string }[];
  tags: string[];
  accent: string;
  domain: string;
  url?: string;
  /** Screenshot of the live site, in /public/projects */
  preview?: string;
  /** True only when the live site allows being framed (no X-Frame-Options / frame-ancestors block) */
  embeddable?: boolean;
  highlights: string[];
  /** Why it was built this way (confirmed by Nitesh) */
  decisions: string[];
  /** Extra public resources shown in the popup */
  links?: { label: string; url: string }[];
}

const projects: Project[] = [
  {
    slug: "ux4g-design-system",
    title: "UX4G Design System 3.0",
    role: "Frontend Lead",
    org: "NeGD, Ministry of Electronics & IT (MeitY)",
    description:
      "India's national design system for government services: a token engine, 57 accessible components, 66 citizen patterns and Storybook 8 docs for HTML, React 19 and Angular, shipped via NPM and the official CDN.",
    metrics: [
      { value: "57", label: "Components" },
      { value: "1,148", label: "Design tokens" },
      { value: "3,000+", label: "Utility classes" },
    ],
    tags: ["TypeScript", "React 19", "Next.js", "Angular", "Storybook 8", "SCSS", "Vite", "Vitest", "Jest", "Playwright", "MCP", "Docker", "Jenkins"],
    accent: "from-[var(--primary)] to-[var(--primary-light)]",
    domain: "Design System",
    url: "https://doc.ux4g.gov.in/",
    links: [
      { label: "Storybook: components, patterns & code", url: "https://web.ux4g.gov.in/" },
      { label: "Developer documentation", url: "https://doc.ux4g.gov.in/" },
    ],
    preview: "/projects/ux4g-design-system.png",
    decisions: [
      "Used rem units for every token, so components scale with the user's browser font size, which accessibility requires.",
      "Shipped one system to HTML, React 19 and Angular through NPM and the official CDN, so any government team can adopt it on the stack it already uses.",
    ],
    highlights: [
      "Led the project and architected a token system of 594 primitive and 554 semantic tokens with 100% rem-based scaling, supporting Light/Dark modes and GIGW 3.0 high-contrast themes.",
      "Delivered 3,000+ utility classes, 57 accessible UI components and 66 citizen patterns across 9 domains (Health, Education, Agriculture), plus 8 service flows and Storybook 8 docs for HTML, React 19 and Angular.",
      "Distributed via NPM (ux4g-web-components) and the official CDN.",
      "Created the UX4G MCP Server and llms.txt pipeline so Claude Code, Gemini CLI and Cursor can scaffold compliant UIs.",
      "Established automated testing for UX4G web components using Vitest, Jest and Playwright.",
    ],
  },
  {
    slug: "audit360",
    title: "Audit 360 — Website Accessibility Auditing",
    role: "Senior Frontend Developer",
    org: "NeGD, Ministry of Electronics & IT (MeitY)",
    description:
      "A bilingual website accessibility auditing platform built with Next.js, React and TypeScript. Users submit a website and select a ministry, follow the audit with live updates, then review accessibility findings in responsive English or Hindi report views.",
    metrics: [
      { value: "10K+", label: "Audit reports" },
      { value: "GIGW", label: "+ WCAG checks" },
      { value: "Live", label: "WebSocket audits" },
    ],
    tags: ["Next.js 16", "React 19", "TypeScript", "UX4G Web Components 3.4", "next-intl", "TanStack Query", "Socket.IO", "Chart.js", "Zod", "Vitest", "Testing Library", "Playwright", "Yarn 4", "HTML", "CSS", "GIGW", "WCAG"],
    accent: "from-[var(--primary)] to-[var(--primary-light)]",
    domain: "GovTech · Audit",
    url: "https://audit360.ux4g.gov.in/onboarding",
    preview: "/projects/audit360.png",
    embeddable: true,
    decisions: [
      "Combined Socket.IO live events with polling so users can continue tracking an audit if a live connection is unavailable.",
      "Validated runtime configuration with Zod and added security headers with a nonce-based Content Security Policy.",
    ],
    highlights: [
      "Built a bilingual audit flow where users submit a website address, choose a ministry and follow accessibility checks as they run.",
      "Presented audit findings in report views and charts, with live Socket.IO updates and polling support.",
      "Provided English and Hindi interfaces, light and dark themes, and responsive layouts.",
      "Used a Next.js App Router backend-for-frontend layer to serve the UI and proxy API requests to backend services.",
      "Added tooling for accessible UI components, UX4G token compliance, translated message management and icon font subsetting.",
    ],
  },
  {
    slug: "ux4g-accessibility",
    title: "UX4G Accessibility Tool",
    role: "Senior Frontend Developer",
    org: "NeGD, Ministry of Electronics & IT (MeitY)",
    description:
      "The NeGD Accessibility Widget, served from cdn.ux4g.gov.in and used by 1,500+ government applications on HTML, JS, React and Angular.",
    metrics: [
      { value: "1,500+", label: "Govt. apps" },
      { value: "AA", label: "WCAG 2.1" },
      { value: "3.0", label: "GIGW" },
    ],
    tags: ["JavaScript (ES6+)", "Web Speech API", "HTML5", "CSS3", "ESLint", "SonarQube", "Docker"],
    accent: "from-[var(--primary)] to-[var(--primary-light)]",
    domain: "Accessibility",
    url: "https://www.ux4g.gov.in/",
    preview: "/projects/ux4g-accessibility.png",
    decisions: [
      "Delivered it as one CDN script, so any government app (HTML, JS, React or Angular) can add it without changing its own code.",
      "Wrote it in plain JavaScript with the browser's Web Speech API, so it doesn't depend on any single framework.",
    ],
    highlights: [
      "Launched the NeGD Accessibility Widget via CDN (cdn.ux4g.gov.in), used by 1,500+ government applications on HTML, JS, React and Angular.",
      "Implemented text-to-speech (Web Speech API), Reading Guide, Reading Mask, Focus Mode and keyboard navigation.",
      "Added visual controls (Dark Mode, Contrast, Text Resizing, Dyslexia-Friendly Fonts, Big Cursor, Highlight Links, Pause Animations) aligned with WCAG 2.1 AA and GIGW 3.0.",
    ],
  },
  {
    slug: "jnarddc",
    title: "JNARDDC – Ministry of Mines",
    role: "Senior Frontend Developer",
    org: "Ministry of Mines, Govt. of India",
    description:
      "An Angular 17 platform that runs 3 portals (Citizen, Admin and CMS) from one codebase, with multi-step onboarding, NCMM incentive forms and Green Rating audit workflows.",
    metrics: [
      { value: "3→1", label: "Portals, one codebase" },
      { value: "80%+", label: "Test coverage" },
      { value: "−40%", label: "Bundle load time" },
    ],
    tags: ["Angular 17", "Angular Signals", "RxJS", "Angular Material", "Chart.js", "Jasmine", "Karma", "CI/CD"],
    accent: "from-[var(--primary)] to-[var(--primary-light)]",
    domain: "GovTech",
    url: "https://nfmrecycling.jnarddc.gov.in/",
    preview: "/projects/jnarddc.png",
    decisions: [
      "Kept the Citizen, Admin and CMS portals in one Angular 17 codebase, so shared components and fixes ship once instead of three times.",
      "Lazy-loaded each portal's modules, so a citizen never downloads Admin or CMS code they will never use.",
      "Made tests and CI/CD a release gate, so a change to shared code can't silently break one of the three portals.",
    ],
    highlights: [
      "Architected an Angular 17 platform integrating 3 portals (Citizen, Admin and CMS) within a single codebase.",
      "Built multi-step onboarding and NCMM incentive forms with Reactive FormArrays.",
      "Delivered Green Rating audit workflows, Admin approvals and CMS.",
      "Jasmine/Karma suites with 80%+ coverage; optimized 20+ lazy-loaded modules, cutting bundle load time by 40% and improving Core Web Vitals and Lighthouse performance.",
      "Automated builds, testing and deployments through CI/CD pipelines for reliable releases.",
    ],
  },
];

function hostOf(url?: string) {
  if (!url) return "private-client-project";
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

/** Browser-window frame used for both card thumbnails and the modal preview. */
function BrowserFrame({ url, children, compact = false }: { url?: string; children: React.ReactNode; compact?: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface,#0f0f16)] shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]">
      <div className={`flex items-center gap-2 border-b border-[var(--border)] bg-[var(--glass-panel)] ${compact ? "px-3 py-1.5" : "px-4 py-2"}`}>
        <span className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        </span>
        <span className="ml-2 flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-[var(--glass-panel-hover)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
          <Lock className="h-2.5 w-2.5 shrink-0 text-[var(--accent)]" />
          <span className="truncate">{hostOf(url)}</span>
        </span>
      </div>
      {children}
    </div>
  );
}

function FallbackArt({ project }: { project: Project }) {
  return (
    <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${project.accent} opacity-90`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
      <div className="relative grid w-3/4 grid-cols-3 gap-2">
        {project.metrics.map((m) => (
          <div key={m.label} className="rounded-lg bg-black/30 p-2 text-center backdrop-blur-sm">
            <p className="font-heading text-lg font-bold text-white">{m.value}</p>
            <p className="font-mono text-[9px] uppercase tracking-wide text-white/80">{m.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function LivePreview({ project }: { project: Project }) {
  const [mode, setMode] = useState<"live" | "shot">(project.embeddable ? "live" : "shot");
  const [loaded, setLoaded] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg border border-[var(--border)] p-0.5 font-mono text-[11px]">
          {project.embeddable && (
            <button
              onClick={() => setMode("live")}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-colors ${mode === "live" ? "bg-[var(--primary)] text-[var(--bg)] font-semibold" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"}`}
            >
              <MonitorPlay className="h-3.5 w-3.5" /> Live site
            </button>
          )}
          <button
            onClick={() => setMode("shot")}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-colors ${mode === "shot" ? "bg-[var(--primary)] text-[var(--bg)] font-semibold" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"}`}
          >
            <ImageIcon className="h-3.5 w-3.5" /> Screenshot
          </button>
        </div>
        <div className="flex items-center gap-3">
          {mode === "live" && (
            <button
              onClick={() => { setLoaded(false); setReloadKey((k) => k + 1); }}
              aria-label="Reload live preview"
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <RotateCw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <BrowserFrame url={project.url}>
        <div className="relative aspect-video w-full bg-white">
          {mode === "live" && project.url ? (
            <>
              {!loaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-[var(--bg)]">
                  <span className="font-mono text-xs text-[var(--text-muted)] animate-pulse">Loading {hostOf(project.url)}…</span>
                </div>
              )}
              {/* Desktop-sized iframe scaled down so the site renders at its real layout */}
              <div className="absolute inset-0 overflow-hidden">
                <iframe
                  key={reloadKey}
                  src={project.url}
                  title={`${project.title} live preview`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  onLoad={() => setLoaded(true)}
                  className="absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 border-0 bg-white"
                />
              </div>
            </>
          ) : project.preview ? (
            <Image src={project.preview} alt={`Screenshot of ${project.title}`} fill sizes="(max-width: 1024px) 100vw, 900px" className="object-cover object-top" />
          ) : (
            <FallbackArt project={project} />
          )}
        </div>
      </BrowserFrame>

      {project.url && !project.embeddable && (
        <p className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--text-muted)]">
          <ShieldCheck className="h-3 w-3 text-[var(--accent)]" />
          This government site doesn&apos;t allow being shown inside other websites, so this is a real screenshot of it. Use “Visit live site” to open it.
        </p>
      )}
      {!project.url && (
        <p className="font-mono text-[10px] text-[var(--text-muted)]">Private client platform: no public URL.</p>
      )}
    </div>
  );
}

export default function ProjectsSection() {
  const [selected, setSelected] = useState<number | null>(null);
  const project = selected !== null ? projects[selected] : null;
  const mounted = useIsClient();

  const dialogRef = useRef<HTMLDivElement>(null);

  // Accessible dialog: move focus inside, keep Tab inside, close on Escape, return focus on close.
  useEffect(() => {
    if (selected === null) return;
    const opener = document.activeElement as HTMLElement | null;
    const focusables = () =>
      Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])') ?? [],
      ).filter((el) => el.getClientRects().length > 0); // skip elements hidden at this screen size
    const t = window.setTimeout(() => dialogRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus(), 30);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!dialogRef.current?.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      opener?.focus();
    };
  }, [selected]);

  return (
    <section id="projects" className="px-4 py-14 sm:px-6 md:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-heading text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
            Current Projects
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--text-secondary)]">
            Government platforms and design systems I&apos;ve built that are live in production. Open any project to see it running.
          </p>
        </m.div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {projects.map((p, index) => (
            <m.article
              key={p.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(0,212,255,0.3)] hover:shadow-[0_20px_50px_-20px_rgba(0,212,255,0.25)]"
            >
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${p.accent}`} />
              <button
                onClick={() => setSelected(index)}
                className="flex h-full flex-col p-6 text-left"
                aria-label={`Open ${p.title}: details and live project`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md border border-[var(--border)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {p.domain}
                  </span>
                  {p.url && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
                      </span>
                      Live
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-heading text-xl font-semibold leading-snug text-[var(--text-primary)]">{p.title}</h3>
                <p className="mt-1.5 text-xs text-[var(--text-muted)]">{p.org}</p>
                <p className="mt-3 inline-flex w-fit rounded-full bg-[var(--primary-dim)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--primary)]">
                  {p.role}
                </p>

                <p className="mt-4 line-clamp-4 text-sm leading-6 text-[var(--text-secondary)]">{p.description}</p>

                <dl className="mt-5 grid grid-cols-3 gap-2 border-y border-[var(--border)] py-3">
                  {p.metrics.map((m) => (
                    <div key={m.label} className="flex min-w-0 flex-col-reverse">
                      <dt className="truncate text-[10px] text-[var(--text-muted)]">{m.label}</dt>
                      <dd className="font-heading text-base font-bold text-[var(--text-primary)]">{m.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="terminal-chip text-[10px]">{tag}</span>
                  ))}
                  {p.tags.length > 4 && <span className="terminal-chip text-[10px] text-[var(--text-muted)]">+{p.tags.length - 4}</span>}
                </div>

                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-[var(--primary)]">
                  View live project
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </button>
            </m.article>
          ))}
        </div>

        {mounted && createPortal(
        <AnimatePresence>
          {project && (
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
              onClick={() => setSelected(null)}
            >
              <m.div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-dialog-title"
                initial={{ scale: 0.97, opacity: 0, y: 16 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.97, opacity: 0, y: 16 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
              >
                {/* Header */}
                <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--border)] px-5 py-4 sm:px-6">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 id="project-dialog-title" className="font-heading text-lg font-bold text-[var(--text-primary)] sm:text-xl">{project.title}</h3>
                      {project.url && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(52,211,153,0.35)] bg-[rgba(52,211,153,0.1)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)]" />
                          Live in production
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">
                      <span className="font-medium text-[var(--primary)]">{project.role}</span> · {project.org}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="hidden items-center gap-1.5 rounded-lg bg-[var(--primary)] px-3 py-2 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90 sm:inline-flex"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> Visit live site
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                    <button
                      data-autofocus
                      onClick={() => setSelected(null)}
                      aria-label="Close project details"
                      className="rounded-lg border border-[var(--border)] p-2 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="overflow-y-auto">
                  <div className="px-5 pt-5 sm:px-6">
                    <LivePreview key={project.slug} project={project} />
                  </div>

                  <div className="grid gap-6 px-5 py-5 sm:px-6 md:grid-cols-[1.4fr_1fr]">
                    <div>
                      <p className="text-sm leading-7 text-[var(--text-secondary)]">{project.description}</p>
                      <p className="mt-6 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                        <Sparkles className="h-3.5 w-3.5 text-[var(--primary)]" /> What I built
                      </p>
                      <ul className="mt-3 space-y-2.5 text-sm text-[var(--text-secondary)]">
                        {project.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5 leading-6">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="mt-6 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                        <Lightbulb className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" /> Key decisions
                      </p>
                      <ul className="mt-3 space-y-2.5 text-sm text-[var(--text-secondary)]">
                        {project.decisions.map((d) => (
                          <li key={d} className="rounded-lg border-l-2 border-[var(--primary)] bg-[var(--glass-panel)] py-2 pl-3 pr-2 leading-6">
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-6">
                      <div className="grid grid-cols-3 gap-2">
                        {project.metrics.map((m) => (
                          <div key={m.label} className="rounded-xl border border-[var(--border)] bg-[var(--glass-panel)] px-2 py-3 text-center">
                            <p className="font-heading text-lg font-bold text-[var(--text-primary)]">{m.value}</p>
                            <p className="mt-0.5 text-[10px] leading-tight text-[var(--text-muted)]">{m.label}</p>
                          </div>
                        ))}
                      </div>
                      {project.links && project.links.length > 0 && (
                        <div>
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">Explore</p>
                          <ul className="space-y-2">
                            {project.links.map((l) => (
                              <li key={l.url}>
                                <a
                                  href={l.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--glass-panel)] px-3 py-2.5 text-sm text-[var(--text-primary)] transition-colors hover:border-[rgba(0,212,255,0.35)]"
                                >
                                  <span>{l.label}</span>
                                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                                  <span className="sr-only"> (opens in a new tab)</span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">Tech stack</p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span key={tag} className="terminal-chip text-xs">{tag}</span>
                          ))}
                        </div>
                      </div>
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--primary)] px-3 py-2.5 text-sm font-semibold text-[var(--bg)] sm:hidden"
                        >
                          <ExternalLink className="h-4 w-4" /> Visit live site
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </m.div>
            </m.div>
          )}
        </AnimatePresence>,
          document.body,
        )}
      </div>
    </section>
  );
}
