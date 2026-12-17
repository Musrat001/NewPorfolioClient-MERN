import { useEffect, useState } from 'react';
import { Container } from '../../../shared/components/layout/Container.jsx';
import { AboutSection } from '../components/AboutSection.jsx';
import { AchievementsSection } from '../components/AchievementsSection.jsx';
import { ContactSection } from '../components/ContactSection.jsx';
import { EducationSection } from '../components/EducationSection.jsx';
import { ExperienceSection } from '../components/ExperienceSection.jsx';
import { HeroSection } from '../components/HeroSection.jsx';
import { PortfolioFooter } from '../components/PortfolioFooter.jsx';
import { PortfolioNavbar } from '../components/PortfolioNavbar.jsx';
import { ProjectsSection } from '../components/ProjectsSection.jsx';
import { SkillsSection } from '../components/SkillsSection.jsx';
import { NAV_SECTIONS } from '../data/portfolioData.js';

export const PortfolioPage = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35],
      }
    );

    NAV_SECTIONS.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <PortfolioNavbar activeSection={activeSection} onNavigate={setActiveSection} />

      <main id="main-content" className="flex-1">
        <Container>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <AchievementsSection />
          <EducationSection />
          <ContactSection />
        </Container>
      </main>

      <PortfolioFooter />
    </div>
  );
};
