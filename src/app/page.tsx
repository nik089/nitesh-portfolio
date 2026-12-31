import dynamic from "next/dynamic";
import Navbar from "@/components/navbar/Navbar";
import HeroSection from "@/components/hero/HeroSection";


import BackToTop from "@/components/back-to-top/BackToTop";
import AmbientSound from "@/components/audio/AmbientSound";

// Dynamically import below-the-fold components to reduce initial JS execution time
const AboutSection = dynamic(() => import("@/components/about/AboutSection"));
const SkillsSection = dynamic(() => import("@/components/skills/SkillsSection"));
const ExperienceSection = dynamic(() => import("@/components/experience/ExperienceSection"));
const EducationSection = dynamic(() => import("@/components/education/EducationSection"));
const ProjectsSection = dynamic(() => import("@/components/projects/ProjectsSection"));
const ContactSection = dynamic(() => import("@/components/contact/ContactSection"));
const Footer = dynamic(() => import("@/components/footer/Footer"));

export default function Home() {
  return (
    <>

      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <AboutSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
      <AmbientSound />
    </>
  );
}
