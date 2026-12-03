"use client";

import { m } from "framer-motion";
import { GraduationCap, MapPin, Calendar, Award } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science & Engineering",
    institution: "Meerut Institute of Engineering & Technology",
    location: "Uttar Pradesh, India",
    period: "2015 – 2019",
    grade: "Completed",
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="px-4 py-14 sm:px-6 md:py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-heading text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
            Academic Background
          </h2>
        </m.div>

        <div className="terminal-window mx-auto w-full max-w-4xl">
          <div className="terminal-header justify-between">
            <div className="flex items-center gap-2">
              <span className="terminal-dot bg-[#ff5f57]" />
              <span className="terminal-dot bg-[#febc2e]" />
              <span className="terminal-dot bg-[#28c840]" />
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)]">Education</span>
            <span className="w-16" />
          </div>

          <div className="relative z-10 px-3 py-3 sm:px-5 sm:py-5">

            <div className="space-y-4">
              {education.map((item, index) => (
                <m.div
                  key={item.degree}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  className="rounded-xl border border-[var(--border)] bg-[var(--glass-panel)] p-4 hover:border-[rgba(0,212,255,0.15)] transition-all sm:p-5"
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(0,212,255,0.08)] border border-[rgba(0,212,255,0.15)] flex-shrink-0 sm:h-12 sm:w-12">
                      <GraduationCap className="h-5 w-5 text-[var(--primary)] sm:h-6 sm:w-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-heading text-base font-semibold leading-snug sm:text-lg text-[var(--text-primary)]">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--primary)]">{item.field}</p>
                      <div className="mt-3 flex flex-col gap-2 text-sm text-[var(--text-secondary)] sm:flex-row sm:flex-wrap sm:gap-x-5">
                        <span className="flex items-start gap-1.5">
                          <Award className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[var(--accent)]" />
                          {item.institution}
                        </span>
                        <span className="flex items-start gap-1.5">
                          <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[var(--text-muted)]" />
                          {item.location}
                        </span>
                        <span className="flex items-start gap-1.5">
                          <Calendar className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[var(--text-muted)]" />
                          {item.period}
                        </span>
                      </div>
                    </div>
                  </div>
                </m.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
