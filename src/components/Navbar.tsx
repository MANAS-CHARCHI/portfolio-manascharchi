import { useState } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/portfolioData';
import { Magnetic } from './physics/Magnetic';

const NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#credentials' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Telemetry', href: '#telemetry' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-4 z-40 mx-auto max-w-7xl px-4">
      <motion.nav
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="surface-glass rounded-2xl px-3.5 py-2 shadow-lg sm:px-4"
      >
        <div className="flex items-center justify-between gap-2">
          <a
            href="#top"
            className="flex items-center gap-2.5 rounded-xl px-1 py-0.5 transition hover:opacity-85"
          >
            <span
              className="font-mono-tech flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-bold"
              style={{
                borderColor: 'var(--accent)',
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
              }}
            >
              {PROFILE.initials}
            </span>
            <div>
              <div className="font-display text-sm font-semibold leading-none">
                {PROFILE.name}
              </div>
              <div className="font-mono-tech mt-0.5 hidden text-[10px] text-[var(--text-muted)] sm:block">
                AI &amp; Backend Python
              </div>
            </div>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => (
              <Magnetic key={item.href} strength={0.2}>
                <a
                  href={item.href}
                  className="rounded-lg px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:bg-[var(--bg-pill)] hover:text-[var(--text-primary)]"
                >
                  {item.label}
                </a>
              </Magnetic>
            ))}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Magnetic strength={0.2}>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:px-3"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-pill)',
                }}
              >
                <FileText className="h-3.5 w-3.5" />
                <span className="sm:hidden">Resume</span>
                <span className="hidden sm:inline">Resume PDF</span>
              </a>
            </Magnetic>

            <Magnetic strength={0.25}>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="flex h-8 w-8 items-center justify-center rounded-xl border transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-pill)',
                }}
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4 text-amber-400" />
                ) : (
                  <Moon className="h-4 w-4 text-slate-700" />
                )}
              </button>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-8 w-8 items-center justify-center rounded-xl border md:hidden"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-pill)',
              }}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden md:hidden"
            >
              <div
                className="mt-2.5 grid grid-cols-3 gap-1.5 border-t pt-2.5"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-2.5 py-2 text-center text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-pill)] hover:text-[var(--text-primary)]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
