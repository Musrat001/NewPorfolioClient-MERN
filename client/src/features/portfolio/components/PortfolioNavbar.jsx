import { AnimatePresence, motion as Motion } from 'framer-motion';
import { ArrowUpRight, LogOut, Menu, X } from 'lucide-react';
import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../../../shared/components/layout/Container.jsx';
import { ThemeToggle } from '../../../shared/components/ui/ThemeToggle.jsx';
import { AuthContext } from '../../auth/context/useAuth.js';
import { NAV_SECTIONS, PORTFOLIO_DATA } from '../data/portfolioData.js';

export const PortfolioNavbar = ({ activeSection = 'home', onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const auth = useContext(AuthContext);

  const handleLinkClick = (event, sectionId) => {
    event.preventDefault();
    setMobileOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    onNavigate?.(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur-md dark:border-[#222736] dark:bg-[#0b0d11]/85">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="inline-flex items-center gap-1.5 font-mono text-sm font-bold tracking-tight text-slate-900 dark:text-zinc-100"
          >
            <span className="text-blue-600 dark:text-blue-400">&lt;/&gt;</span>
            <span>{PORTFOLIO_DATA.brand}</span>
          </a>

          <nav aria-label="Portfolio navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`rounded-xl px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-100 text-slate-900 dark:bg-[#181c26] dark:text-zinc-100'
                      : 'text-slate-600 hover:bg-slate-100/70 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-[#12151c] dark:hover:text-zinc-100'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <Link
              to="/tools"
              className="rounded-xl px-3 py-1.5 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/40"
            >
              Tools
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PORTFOLIO_DATA.profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 sm:inline-flex dark:border-[#222736] dark:text-zinc-200 dark:hover:bg-[#181c26]"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="hidden h-9 items-center rounded-xl bg-blue-600 px-3.5 text-xs font-medium text-white transition-colors hover:bg-blue-700 sm:inline-flex dark:hover:bg-blue-500"
            >
              Contact Me
            </a>

            {auth?.isAuthenticated ? (
              <button
                type="button"
                onClick={() => auth.logout()}
                className="hidden h-9 items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 sm:inline-flex dark:border-[#222736] dark:text-zinc-200 dark:hover:bg-[#181c26]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Log Out</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="hidden h-9 items-center rounded-xl border border-slate-200 px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 sm:inline-flex dark:border-[#222736] dark:text-zinc-200 dark:hover:bg-[#181c26]"
              >
                Sign In
              </Link>
            )}

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 lg:hidden dark:border-[#222736] dark:bg-[#12151c] dark:text-zinc-200 dark:hover:bg-[#181c26]"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <Motion.nav
            aria-label="Mobile portfolio navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.16 }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden dark:border-[#222736] dark:bg-[#0b0d11]"
          >
            <Container className="flex flex-col gap-1 py-3">
              {NAV_SECTIONS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-slate-100 text-slate-900 dark:bg-[#181c26] dark:text-zinc-100'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-zinc-400 dark:hover:bg-[#12151c]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <Link
                to="/tools"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-blue-600 dark:text-blue-400"
              >
                Developer Tools
              </Link>

              {auth?.isAuthenticated ? (
                <button
                  type="button"
                  onClick={() => {
                    auth.logout();
                    setMobileOpen(false);
                  }}
                  className="rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-slate-700 dark:text-zinc-200"
                >
                  Log Out ({auth.user?.username})
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 dark:text-zinc-200"
                >
                  Sign In
                </Link>
              )}

              <a
                href={PORTFOLIO_DATA.profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-blue-600 dark:text-blue-400"
              >
                <span>Resume</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Container>
          </Motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
