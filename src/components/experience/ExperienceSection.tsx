"use client";

import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { MapPin, ChevronDown } from "lucide-react";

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
    <section id="experience" className="career-section">
      <div className="career-inner">
        <div className="career-heading">
          <h2>Career Journey</h2>
          <p>From responsive Angular apps and fintech portals to Government of India platforms and a national design system.</p>
        </div>

        <ol className="career-timeline">
          {journey.map((item, index) => {
            const isOpen = expanded === index;
            return (
              <li key={item.period} className={`career-entry ${isOpen ? "is-open" : ""}`}>
                <div className="career-period">
                  <span className="career-marker" aria-hidden="true" />
                  <span>{item.period.replace(" - ", " – ")}</span>
                </div>
                <div className="career-content">
                  <div className="career-title-row">
                    <h3>{item.title}</h3>
                    {"level" in item && item.level && <span className="career-level">{item.level}</span>}
                  </div>
                  <p className="career-org">{item.org}</p>
                  <p className="career-location"><MapPin size={14} aria-hidden="true" /> {item.location}</p>
                  <p className="career-summary">{item.summary}</p>
                  <button type="button" className="career-expand" aria-expanded={isOpen}
                    aria-controls={`career-details-${index}`}
                    onClick={() => setExpanded(isOpen ? null : index)}>
                    Responsibilities &amp; technologies
                    <ChevronDown size={16} aria-hidden="true" className={isOpen ? "is-rotated" : ""} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div id={`career-details-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="career-details">
                        <ul>
                          {item.responsibilities.map(r => <li key={r}>{r}</li>)}
                        </ul>
                        <div className="career-tech">
                          {item.tech.map(t => <span key={t}>{t}</span>)}
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
