import dynamic from "next/dynamic";
import Navbar from "@/components/navbar/Navbar";
import HeroSection from "@/components/hero/HeroSection";

// Dynamically import heavy visual components without SSR to unblock main thread
import ClientBackground from "@/components/background/ClientBackground";
import BackToTop from "@/components/back-to-top/BackToTop";

// Dynamically import below-the-fold components to reduce initial JS execution time
const AboutSection = dynamic(() => import("@/components/about/AboutSection"));
const AiWorkflowSection = dynamic(() => import("@/components/ai/AiWorkflowSection"));
const SkillsSection = dynamic(() => import("@/components/skills/SkillsSection"));
const ExperienceSection = dynamic(() => import("@/components/experience/ExperienceSection"));
const EducationSection = dynamic(() => import("@/components/education/EducationSection"));
const ProjectsSection = dynamic(() => import("@/components/projects/ProjectsSection"));
const ContactSection = dynamic(() => import("@/components/contact/ContactSection"));
const Footer = dynamic(() => import("@/components/footer/Footer"));

export default function Home() {
  return (
    <>
      <ClientBackground />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <AiWorkflowSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
