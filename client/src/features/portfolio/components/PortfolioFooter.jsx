import { Container } from '../../../shared/components/layout/Container.jsx';
import { PORTFOLIO_DATA } from '../data/portfolioData.js';

export const PortfolioFooter = () => {
  return (
    <footer className="border-t border-slate-200 py-8 dark:border-[#222736]">
      <Container className="flex flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row dark:text-zinc-400">
        <p>© 2026 {PORTFOLIO_DATA.profile.name} · Built with React, Express &amp; MongoDB</p>
        <div className="flex items-center gap-4">
          <a href="#home" className="hover:text-slate-900 dark:hover:text-zinc-100">
            Top
          </a>
          <a href="#projects" className="hover:text-slate-900 dark:hover:text-zinc-100">
            Projects
          </a>
          <a href="#contact" className="hover:text-slate-900 dark:hover:text-zinc-100">
            Contact
          </a>
        </div>
      </Container>
    </footer>
  );
};
