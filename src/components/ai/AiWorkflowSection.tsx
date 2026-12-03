"use client";

import { m } from "framer-motion";
import { Layers, FileCode2, Bot, ShieldCheck } from "lucide-react";
import { SiClaude, SiGithubcopilot, SiGooglegemini } from "react-icons/si";
import { TbCursorText } from "react-icons/tb";

const pipeline = [
  {
    icon: Layers,
    title: "UX4G Design System",
    desc: "Tokens, components and citizen patterns as the single source of truth.",
  },
  {
    icon: FileCode2,
    title: "MCP Server + llms.txt",
    desc: "Exposes the design system to AI agents as tools and context.",
  },
  {
    icon: Bot,
    title: "AI coding agents",
    desc: "Claude Code, Cursor, Gemini CLI and Copilot scaffold the UI.",
  },
  {
    icon: ShieldCheck,
    title: "Compliant UI",
    desc: "Accessible, WCAG 2.1 AA and GIGW 3.0-ready screens from the first draft.",
  },
];

const agents = [
  { name: "Claude Code", Icon: SiClaude, color: "#D97757" },
  { name: "Cursor", Icon: TbCursorText, color: "currentColor" },
  { name: "Gemini CLI", Icon: SiGooglegemini, color: "#8E75B2" },
  { name: "GitHub Copilot", Icon: SiGithubcopilot, color: "currentColor" },
];

export default function AiWorkflowSection() {
  return (
    <section id="ai" className="relative px-4 py-14 sm:px-6 md:py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-heading text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
            Design systems that AI can build with
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--text-secondary)]">
            I connected UX4G to AI coding agents through an MCP server, so any team can ask Claude Code, Cursor or Gemini CLI for a
            screen and get one that already follows government accessibility rules.
          </p>
        </m.div>

        {/* Pipeline */}
        <div className="relative">
          <div className="grid gap-4 md:grid-cols-4">
            {pipeline.map((step, i) => {
              const Icon = step.icon;
              const isAgents = i === 2;
              return (
                <m.div
                  key={step.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.12, duration: 0.5 }}
                  className="relative"
                >
                  <div className="glass h-full rounded-2xl p-5">
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary-dim)]">
                        <Icon className="h-5 w-5 text-[var(--primary)]" />
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-base font-semibold text-[var(--text-primary)]">{step.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{step.desc}</p>
                    {isAgents && (
                      <div className="mt-4 flex gap-2">
                        {agents.map(({ name, Icon: A, color }) => (
                          <span
                            key={name}
                            title={name}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--glass-panel)] text-[var(--text-primary)]"
                          >
                            <A aria-label={name} className="h-4 w-4" style={{ color }} />
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* animated connector to the next step (desktop) */}
                  {i < pipeline.length - 1 && (
                    <div aria-hidden="true" className="absolute -right-4 top-1/2 hidden h-px w-4 bg-[var(--primary)] opacity-40 md:block">
                      <span className="flow-dot" style={{ animationDelay: `${i * 0.6}s` }} />
                    </div>
                  )}
                </m.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
