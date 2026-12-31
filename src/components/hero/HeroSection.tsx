"use client";
import { useEffect, useState } from "react";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import BlurText from "@/components/BlurText";

const PortfolioLaptop = dynamic(() => import("./PortfolioLaptop"), {
  ssr: false,
  loading: () => null,
});

const additionalRoles = [
  "Senior Angular Developer", "Senior React Developer", "Next.js Developer",
  "Senior Frontend Engineer", "Senior UI Developer", "Design Systems Engineer",
  "AI-driven Frontend Developer",
];

function RotatingRole() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const roles = ["Senior Frontend Developer", ...additionalRoles];
  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % (additionalRoles.length + 1)), 2600);
    return () => window.clearInterval(timer);
  }, [reduced]);
  return (
    <div className="hero-role-status">
      <span className="hero-role-dot" aria-hidden="true" />
      <span>Open to</span>
      <span key={index} className="hero-role-changing" aria-hidden="true">{roles[index]}</span>
      <span className="sr-only">{roles.join(", ")}</span>
    </div>
  );
}
export default function HeroSection() {
  const reduced = useReducedMotion();
  return (
    <section id="top" tabIndex={-1} className="portfolio-hero">
      <div className="hero-runway">
        <div className="hero-stage">
          <PortfolioLaptop reduced={!!reduced} />

          <div className="stage-heading">
            <div className="hero-name-lockup">
              <div className="hero-profile-photo">
                <Image src="/nitesh_img.jpeg" alt="" fill priority sizes="(max-width: 600px) 56px, 72px" />
              </div>
              <h1 className="hero-name">
                {reduced ? "Nitesh Yadav" : (
                  <BlurText text="Nitesh Yadav" animateBy="letters" trigger="load"
                    delay={45} blur={5} distance={12} stepDuration={0.22} direction="bottom" />
                )}
              </h1>
            </div>
            <p className="hero-role">Senior Frontend Developer</p>
            <p className="hero-location"><MapPin size={15} aria-hidden="true" /> Noida, India</p>
            <RotatingRole />
            <p className="stage-intro">
              <strong>4.5+ years</strong> building production <strong>Angular, React &amp; Next.js</strong> applications for
              e-Governance, fintech and e-commerce. I build <strong>Government of India platforms</strong> for NeGD (MeitY) and the
              Ministry of Mines, including JNARDDC, Audit360 and the UX4G Accessibility Widget, and I led frontend for the
              <strong> UX4G Design System</strong> project. Before that, I built fintech portals at Antino Labs and responsive
              Angular apps at Oodles Technologies.
            </p>
            <div className="hero-actions">
              <a className="action-primary" href="#projects">View Projects <ArrowRight size={17} /></a>
              <a className="action-secondary" href="/Nitesh_Yadav_Senior_Frontend_Developer.pdf" download="Nitesh_Yadav_Senior_Frontend_Developer.pdf"><Download size={17} /> Download Resume</a>
              <a className="action-text" href="#contact">Contact Me</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
