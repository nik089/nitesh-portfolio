"use client";

import { m } from "framer-motion";
import { Code2, Shield, Gauge, FlaskConical } from "lucide-react";

const strengths = [
  {
    icon: Code2,
    title: "Frontend engineering",
    desc: "Production Angular, React and Next.js apps in TypeScript, with RxJS, NgRx and Signals for state.",
  },
  {
    icon: Shield,
    title: "Accessibility & design systems",
    desc: "Component libraries and design tokens built to WCAG 2.1 AA and GIGW 3.0 from day one.",
  },
  {
    icon: Gauge,
    title: "Performance",
    desc: "Core Web Vitals, lazy loading and bundle work that keeps large government apps fast.",
  },
  {
    icon: FlaskConical,
    title: "Testing & quality",
    desc: "Jasmine, Karma, Jest, Vitest and Playwright, with SonarQube quality gates and CI/CD on every release.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="px-4 py-14 sm:px-6 md:py-16">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl font-bold leading-tight text-[var(--text-primary)] sm:text-4xl">
            Clean, accessible UI that holds up in production.
          </h2>

          <div className="mt-6 space-y-4 text-base leading-8 text-[var(--text-secondary)]">
            <p>
              I care about the parts users only notice when they break: accessibility, performance and a consistent UI.
            </p>
            <p>
              I like turning complex, form-heavy workflows into interfaces that feel simple, with clear state, reusable components and
              accessible patterns from the first commit.
            </p>
            <p>
              I work in Agile teams with design, backend, QA and product, and I treat tests, code reviews and CI/CD as part of the
              feature, not an afterthought.
            </p>
          </div>
        </m.div>

        <div className="grid content-center gap-4 sm:grid-cols-2">
          {strengths.map((item, i) => {
            const Icon = item.icon;
            return (
              <m.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[rgba(0,212,255,0.3)]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--primary-dim)]">
                  <Icon className="h-4 w-4 text-[var(--primary)]" />
                </span>
                <h3 className="mt-4 font-heading text-base font-semibold text-[var(--text-primary)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{item.desc}</p>
              </m.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
