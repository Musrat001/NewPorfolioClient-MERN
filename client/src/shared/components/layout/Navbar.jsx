import { AnimatePresence, motion as Motion } from 'framer-motion';
import { LogOut, Menu, Terminal, X } from 'lucide-react';
import { useContext, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AuthContext } from '../../../features/auth/context/useAuth.js';
import { ThemeToggle } from '../ui/ThemeToggle.jsx';
import { Container } from './Container.jsx';

const DEFAULT_NAV_ITEMS = [
  { label: 'Portfolio', to: '/' },
  { label: 'Tools', to: '/tools' },
  { label: 'Design System', to: '/design-system' },
];

export const Navbar = ({ navItems = DEFAULT_NAV_ITEMS }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const auth = useContext(AuthContext);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur-md dark:border-[#222736] dark:bg-[#0b0d11]/85">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-900 dark:text-zinc-100"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Terminal className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>DevPlatform</span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-100 text-slate-900 dark:bg-[#181c26] dark:text-zinc-100'
                      : 'text-slate-600 hover:bg-slate-100/70 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-[#12151c] dark:hover:text-zinc-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 md:hidden dark:border-[#222736] dark:bg-[#12151c] dark:text-zinc-200 dark:hover:bg-[#181c26]"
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
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.16 }}
            className="overflow-hidden border-t border-slate-200 bg-white md:hidden dark:border-[#222736] dark:bg-[#0b0d11]"
          >
            <Container className="flex flex-col gap-1 py-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-slate-100 text-slate-900 dark:bg-[#181c26] dark:text-zinc-100'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-zinc-400 dark:hover:bg-[#12151c]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </Container>
          </Motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
