"use client";

import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Building2, MapPin, ChevronDown } from "lucide-react";

const journey = [
  {
    period: "Jun 2025 - Present",
    title: "Senior Frontend Developer",
    level: "SDE-II",
    org: "Netoyed (Grapes Telecom) · Client: NeGD",
    location: "Noida, India",
    summary: "Frontend work on Government of India digital services for the National e-Governance Division (NeGD).",
    responsibilities: [
      "Build and ship national e-Governance platforms (NeGD, MeitY, Ministry of Mines) using Angular 16/17, React 19 and Next.js",
      "Frontend Lead for the UX4G Design System: set the component, token and accessibility standards other teams build on",
      "Drove AI-driven development (GitHub Copilot, Claude API) across components, Storybook docs and reviews, delivering 30% faster",
    ],
    tech: ["Angular 16/17", "React 19", "Next.js", "TypeScript", "RxJS", "Angular Signals", "Storybook 8", "MCP", "Claude API", "WCAG 2.1 AA", "GIGW 3.0"],
  },
  {
    period: "May 2023 - Apr 2025",
    title: "Frontend Software Developer",
    org: "Antino Labs · Client: BranchX",
    location: "Bangalore, India",
    summary: "Built the BranchX fintech suite: an Angular admin panel and React vendor and merchant portals with analytics dashboards.",
    responsibilities: [
      "Architected an Admin Panel in Angular with RBAC for 3 roles (User, Admin, Super Admin) to manage configurations, permissions and workflows",
      "Built Vendor and Merchant portals in React.js for 10K+ users with REST API integration, multi-role authentication and Redux Toolkit",
      "Created analytics dashboards (Chart.js, ApexCharts) for 3 portals, visualizing transaction details",
      "Delivered features in Agile/Scrum sprints with backend, QA and product teams using Jira",
    ],
    tech: ["Angular", "React.js", "Redux Toolkit", "TypeScript", "REST APIs", "Chart.js", "ApexCharts", "Jira"],
  },
  {
    period: "Jan 2022 - Mar 2023",
    title: "Associate Frontend Developer",
    org: "Oodles Technologies",
    location: "Gurugram, India",
    summary: "Delivered mobile-responsive Angular interfaces for e-commerce, healthcare and media products.",
    responsibilities: [
      "Delivered mobile-responsive interfaces across 5+ projects in e-commerce, healthcare and media using Angular 12, with consistent experiences on desktop, tablet and mobile",
      "Built reusable Angular components and Material modules, cutting duplicate code across 5+ projects",
    ],
    tech: ["Angular 12", "Angular Material", "TypeScript", "SCSS", "Responsive Design"],
  },
];

export default function ExperienceSection() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section id="experience" className="px-6 py-14 md:py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-heading text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
            Career Journey
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--text-secondary)]">
            From responsive Angular apps and fintech portals to Government of India platforms and a national design system.
          </p>
        </m.div>

        <div className="terminal-window mx-auto w-full max-w-4xl">
          <div className="terminal-header justify-between">
            <div className="flex items-center gap-2">
              <span className="terminal-dot bg-[#ff5f57]" />
              <span className="terminal-dot bg-[#febc2e]" />
              <span className="terminal-dot bg-[#28c840]" />
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)]">Career</span>
            <span className="w-16" />
          </div>

          <div className="relative z-10 px-5 py-5">

            <div className="space-y-3">
              {journey.map((item, index) => (
                <m.div
                  key={item.period}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-xl border border-[var(--border)] bg-[var(--glass-panel)] overflow-hidden"
                >
                  <button
                    onClick={() => setExpanded(expanded === index ? null : index)}
                    className="flex w-full items-center gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-mono text-xs text-[var(--primary)] whitespace-nowrap">{item.period.split(" - ")[0].slice(0, 3)} {item.period.split(" - ")[0].slice(-4)}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-heading text-sm font-semibold text-[var(--text-primary)] truncate">{item.title}</p>
                      <p className="flex items-center gap-2 mt-0.5 text-xs text-[var(--text-muted)]">
                        <Building2 className="h-3 w-3" />{item.org}
                        <MapPin className="h-3 w-3 ml-2" />{item.location}
                      </p>
                    </div>
                    {"level" in item && item.level && (
                      <span className="shrink-0 rounded-md border border-[rgba(0,212,255,0.3)] bg-[rgba(0,212,255,0.08)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--primary)]">{item.level}</span>
                    )}
                    <ChevronDown className={`h-4 w-4 text-[var(--text-muted)] transition-transform ${expanded === index ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {expanded === index && (
                      <m.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[var(--border)] px-5 py-4 space-y-4">
                          <p className="text-sm text-[var(--text-secondary)] leading-6">{item.summary}</p>

                          <div className="space-y-2">
                            {item.responsibilities.map((r) => (
                              <div key={r} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                                <span className="text-[var(--accent)] mt-0.5">▸</span>
                                <span>{r}</span>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-2 pt-2">
                            {item.tech.map((t) => (
                              <span key={t} className="terminal-chip">{t}</span>
                            ))}
                          </div>
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>
                </m.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
