"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Check } from "lucide-react";

import {
  SiAngular, SiReact, SiNextdotjs, SiJavascript, SiTypescript,
  SiRedux, SiRxdb, SiWebpack, SiVite, SiBabel,
  SiJest, SiJasmine, SiVitest, SiChartdotjs, SiSocketdotio, SiGithubactions, SiClaude, SiGooglegemini,
  SiFigma, SiNpm, SiGit, SiGithubcopilot, SiNodedotjs, SiExpress, SiMongodb,
  SiDocker, SiStorybook,
  SiHtml5, SiCss, SiTailwindcss, SiBootstrap, SiPrimeng,
  SiJenkins, SiJira, SiBitbucket, SiGitlab, SiGithub,
} from "react-icons/si";
import { VscVscode, VscTerminalBash } from "react-icons/vsc";
import { TbAccessible, TbComponents, TbBrandFramerMotion, TbGitBranch, TbRefresh, TbTheater, TbChartPie, TbPlugConnected, TbCursorText, TbBolt } from "react-icons/tb";

type SkillItem = {
  name: string;
  icon: React.ReactNode;
};

const skillCategories: { key: string; label: string; items: SkillItem[] }[] = [
  {
    key: "frontend",
    label: "Frontend",
    items: [
      { name: "Angular", icon: <SiAngular color="#DD0031" className="h-5 w-5" /> },
      { name: "React.js", icon: <SiReact color="#61DAFB" className="h-5 w-5" /> },
      { name: "Next.js", icon: <SiNextdotjs color="#ffffff" className="h-5 w-5" /> },
      { name: "JavaScript", icon: <SiJavascript color="#F7DF1E" className="h-5 w-5" /> },
      { name: "TypeScript", icon: <SiTypescript color="#3178C6" className="h-5 w-5" /> },
      { name: "HTML5 / CSS3 / SCSS", icon: <SiHtml5 color="#E34F26" className="h-5 w-5" /> },
    ],
  },
  {
    key: "webdesign",
    label: "Web Design",
    items: [
      { name: "HTML5", icon: <SiHtml5 color="#E34F26" className="h-5 w-5" /> },
      { name: "CSS3", icon: <SiCss color="#1572B6" className="h-5 w-5" /> },
      { name: "TailwindCSS", icon: <SiTailwindcss color="#06B6D4" className="h-5 w-5" /> },
      { name: "Bootstrap", icon: <SiBootstrap color="#7952B3" className="h-5 w-5" /> },
      { name: "UX4G Design System", icon: <TbComponents color="#00d4ff" className="h-5 w-5" /> },
      { name: "Design Tokens", icon: <TbComponents color="#a78bfa" className="h-5 w-5" /> },
      { name: "Angular Material", icon: <SiAngular color="#3F51B5" className="h-5 w-5" /> },
      { name: "PrimeNG", icon: <SiPrimeng color="#DD0031" className="h-5 w-5" /> },
    ],
  },
  {
    key: "state",
    label: "State Management",
    items: [
      { name: "Redux Toolkit", icon: <SiRedux color="#764ABC" className="h-5 w-5" /> },
      { name: "Angular Signals", icon: <SiAngular color="#DD0031" className="h-5 w-5" /> },
      { name: "RxJS", icon: <SiRxdb color="#B7178C" className="h-5 w-5" /> },
      { name: "NgRx", icon: <SiAngular color="#BA2BD2" className="h-5 w-5" /> },
    ],
  },
  {
    key: "build",
    label: "Build Tools",
    items: [
      { name: "Webpack", icon: <SiWebpack color="#8DD6F9" className="h-5 w-5" /> },
      { name: "Vite", icon: <SiVite color="#646CFF" className="h-5 w-5" /> },
      { name: "Babel", icon: <SiBabel color="#F9DC3E" className="h-5 w-5" /> },
      { name: "ESBuild", icon: <SiVite color="#FFCF00" className="h-5 w-5" /> },
    ],
  },
  {
    key: "data",
    label: "APIs & Data Viz",
    items: [
      { name: "RESTful APIs", icon: <TbPlugConnected color="#34D399" className="h-5 w-5" /> },
      { name: "WebSockets", icon: <SiSocketdotio color="#ffffff" className="h-5 w-5" /> },
      { name: "Chart.js", icon: <SiChartdotjs color="#FF6384" className="h-5 w-5" /> },
      { name: "ApexCharts", icon: <TbChartPie color="#008FFB" className="h-5 w-5" /> },
      { name: "Auth & RBAC", icon: <TbAccessible color="#f59e0b" className="h-5 w-5" /> },
    ],
  },
  {
    key: "standards",
    label: "Standards",
    items: [
      { name: "WCAG 2.1 AA", icon: <TbAccessible className="h-5 w-5 text-[var(--primary)]" /> },
      { name: "GIGW 3.0", icon: <TbComponents className="h-5 w-5 text-[var(--primary)]" /> },
      { name: "Core Web Vitals", icon: <TbBolt className="h-5 w-5 text-[var(--primary)]" /> },
    ],
  },
  {
    key: "testing",
    label: "Testing",
    items: [
      { name: "Unit Testing", icon: <Check color="#34D399" className="h-5 w-5" /> },
      { name: "Jasmine", icon: <SiJasmine color="#8A4182" className="h-5 w-5" /> },
      { name: "Karma", icon: <SiAngular color="#56C5A0" className="h-5 w-5" /> },
      { name: "Jest", icon: <SiJest color="#C21325" className="h-5 w-5" /> },
      { name: "Vitest", icon: <SiVitest color="#6E9F18" className="h-5 w-5" /> },
      { name: "Playwright", icon: <TbTheater color="#2EAD33" className="h-5 w-5" /> },
      { name: "SonarQube", icon: <TbBrandFramerMotion color="#f37021" className="h-5 w-5" /> },
    ],
  },
  {
    key: "tools",
    label: "Tools",
    items: [
      { name: "VS Code", icon: <VscVscode color="#007ACC" className="h-5 w-5" /> },
      { name: "Figma", icon: <SiFigma color="#F24E1E" className="h-5 w-5" /> },
      { name: "npm", icon: <SiNpm color="#CB3837" className="h-5 w-5" /> },
      { name: "Storybook", icon: <SiStorybook color="#FF4785" className="h-5 w-5" /> },
      { name: "MCP Servers", icon: <VscTerminalBash color="#00d4ff" className="h-5 w-5" /> },
    ],
  },
  {
    key: "ai",
    label: "AI Tools",
    items: [
      { name: "MCP (Model Context Protocol)", icon: <VscTerminalBash color="#00d4ff" className="h-5 w-5" /> },
      { name: "Claude API / Claude Code", icon: <SiClaude color="#D97757" className="h-5 w-5" /> },
      { name: "GitHub Copilot", icon: <SiGithubcopilot color="#ffffff" className="h-5 w-5" /> },
      { name: "Cursor", icon: <TbCursorText color="#ffffff" className="h-5 w-5" /> },
      { name: "OpenAI / Gemini APIs", icon: <SiGooglegemini color="#8E75B2" className="h-5 w-5" /> },
      { name: "LLM Tool Calling", icon: <TbBolt color="#f59e0b" className="h-5 w-5" /> },
    ],
  },
  {
    key: "backend",
    label: "Backend (familiar)",
    items: [
      { name: "Node.js", icon: <SiNodedotjs color="#5FA04E" className="h-5 w-5" /> },
      { name: "Express.js", icon: <SiExpress color="currentColor" className="h-5 w-5" /> },
      { name: "MongoDB", icon: <SiMongodb color="#47A248" className="h-5 w-5" /> },
    ],
  },
  {
    key: "devops",
    label: "DevOps & Workflow",
    items: [
      { name: "Jenkins", icon: <SiJenkins color="#D24939" className="h-5 w-5" /> },
      { name: "Docker", icon: <SiDocker color="#2496ED" className="h-5 w-5" /> },
      { name: "GitHub Actions", icon: <SiGithubactions color="#2088FF" className="h-5 w-5" /> },
      { name: "Jira", icon: <SiJira color="#0052CC" className="h-5 w-5" /> },
      { name: "Agile Methodology", icon: <TbRefresh color="#34D399" className="h-5 w-5" /> },
      { name: "SDLC", icon: <TbGitBranch color="#A78BFA" className="h-5 w-5" /> },
      { name: "Git", icon: <SiGit color="#F05032" className="h-5 w-5" /> },
      { name: "GitHub", icon: <SiGithub color="#ffffff" className="h-5 w-5" /> },
      { name: "Bitbucket", icon: <SiBitbucket color="#0052CC" className="h-5 w-5" /> },
      { name: "GitLab", icon: <SiGitlab color="#FC6D26" className="h-5 w-5" /> },
    ],
  },
];

export default function SkillsSection() {
  const [activeKey, setActiveKey] = useState(skillCategories[0].key);
  const active = skillCategories.find((c) => c.key === activeKey) ?? skillCategories[0];

  return (
    <section id="skills" className="px-4 py-14 sm:px-6 md:py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-heading text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
            Skills
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--text-secondary)]">
            The tools I use day to day, grouped by area.
          </p>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="skills-panel terminal-window mx-auto w-full max-w-6xl"
        >
          <div className="section-caption">
            <span className="font-mono text-xs text-[var(--text-muted)]">Skills</span>
          </div>

          <div className="skills-content relative z-10 px-5 py-5">
            {/* Category tabs */}
            <div className="skill-categories mb-5 flex flex-wrap gap-2">
              {skillCategories.map((cat) => (
                <button
                  key={cat.key}
                  aria-pressed={activeKey === cat.key}
                  onClick={() => setActiveKey(cat.key)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-all ${activeKey === cat.key
                    ? "bg-[var(--primary)] text-[var(--bg)] font-semibold"
                    : "text-[var(--text-muted)] hover:text-[var(--text-secondary)] border border-[var(--border)]"
                    }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>


            <AnimatePresence mode="wait">
              <m.div
                key={active.key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-2"
              >
                {active.items.map((item, i) => (
                  <m.div
                    key={item.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 rounded-lg border border-[var(--border)] bg-[var(--glass-panel)] px-4 py-3 group hover:border-[rgba(0,212,255,0.15)] transition-all"
                  >
                    {/* Colorful icon */}
                    <span className="flex-shrink-0">{item.icon}</span>
                    <span className="font-mono text-sm text-[var(--text-primary)]">{item.name}</span>
                  </m.div>
                ))}
              </m.div>
            </AnimatePresence>
          </div>
        </m.div>
      </div>
    </section>
  );
}
