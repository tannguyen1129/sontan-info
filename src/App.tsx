import { AboutSection } from "./components/portfolio/about-section";
import { ContactSection } from "./components/portfolio/contact-section";
import { ExperienceSection } from "./components/portfolio/experience-section";
import { SiteFooter } from "./components/portfolio/footer";
import { SiteHeader } from "./components/portfolio/header";
import { HeroSection } from "./components/portfolio/hero-section";
import { ProjectsSection } from "./components/portfolio/projects-section";
import { SkillsSection } from "./components/portfolio/skills-section";

export default function SonTanPortfolio() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#020817] text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(34,211,238,0.14),transparent_34%),radial-gradient(circle_at_85%_15%,rgba(45,212,191,0.12),transparent_32%),radial-gradient(circle_at_50%_85%,rgba(56,189,248,0.12),transparent_40%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
      </div>

      <SiteHeader />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <SiteFooter />
    </div>
  );
}
