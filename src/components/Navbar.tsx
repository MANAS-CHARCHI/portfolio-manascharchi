import { useState } from 'react';
import {
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
} from 'lucide-react';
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
  { label: 'Life', href: '#life' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      <header className="sticky top-4 z-40 mx-auto max-w-7xl px-4">
        <motion.nav
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="surface-glass rounded-2xl px-3.5 py-2 shadow-lg sm:px-4"
        >
          <div className="flex items-center justify-between gap-2">
            {/* Avatar + Name button opens Profile Contact Popup */}
            <button
              type="button"
              onClick={() => setProfileOpen(true)}
              aria-label="Open Manas Charchi profile and contact details"
              className="flex items-center gap-2.5 rounded-xl px-1 py-0.5 text-left transition hover:opacity-90"
            >
              <img
                src={PROFILE.avatarSmallUrl}
                alt={PROFILE.name}
                width={160}
                height={160}
                className="h-9 w-9 shrink-0 rounded-xl border object-cover"
                style={{ borderColor: 'var(--accent)' }}
              />
              <div>
                <div className="font-display text-sm font-semibold leading-none">
                  {PROFILE.name}
                </div>
                <div className="font-mono-tech mt-0.5 hidden text-[10px] text-[var(--text-muted)] sm:block">
                  AI &amp; Backend Python
                </div>
              </div>
            </button>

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
                  className="mt-2.5 flex flex-wrap justify-center gap-1.5 border-t pt-2.5"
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

      {/* Profile & Contact Pop-up Modal (triggered by clicking avatar) */}
      <AnimatePresence>
        {profileOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setProfileOpen(false)}
              className="fixed inset-0 bg-black/65 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              className="surface-card relative z-10 w-full max-w-md overflow-hidden rounded-3xl p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setProfileOpen(false)}
                aria-label="Close profile popup"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-xl border transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
              >
                <X className="h-4 w-4" />
              </button>

              {/* Larger portrait + identity */}
              <div className="flex flex-col items-center text-center">
                <div
                  className="overflow-hidden rounded-2xl border-2 p-1 shadow-lg"
                  style={{
                    borderColor: 'var(--accent)',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.name}
                    width={834}
                    height={1024}
                    className="h-40 w-[130px] rounded-xl object-cover object-[center_15%] sm:h-44 sm:w-[144px]"
                  />
                </div>

                <h3 className="font-display mt-4 text-xl font-bold">
                  {PROFILE.name}
                </h3>
                <p className="font-mono-tech mt-0.5 text-xs text-[var(--accent)]">
                  Software Engineer · AI &amp; Backend Python
                </p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                  <MapPin className="h-3 w-3" />
                  {PROFILE.location}
                </p>
              </div>

              {/* Contact rows: primary email, secondary email, phone number */}
              <div className="mt-5 space-y-2.5">
                {[
                  {
                    key: 'email1',
                    label: 'Primary Email',
                    value: PROFILE.email,
                    href: `mailto:${PROFILE.email}`,
                    icon: Mail,
                  },
                  {
                    key: 'email2',
                    label: 'Personal Email',
                    value: PROFILE.secondaryEmail,
                    href: `mailto:${PROFILE.secondaryEmail}`,
                    icon: Mail,
                  },
                  {
                    key: 'phone',
                    label: 'Contact Number',
                    value: PROFILE.contactNumber,
                    href: `tel:+91${PROFILE.contactNumber}`,
                    icon: Phone,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  const isCopied = copiedKey === item.key;
                  return (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        backgroundColor: 'var(--bg-elevated)',
                      }}
                    >
                      <a
                        href={item.href}
                        className="flex min-w-0 flex-1 items-center gap-3 hover:text-[var(--accent)]"
                      >
                        <div
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--accent)',
                          }}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                            {item.label}
                          </div>
                          <div className="font-mono-tech truncate text-xs font-semibold sm:text-sm">
                            {item.value}
                          </div>
                        </div>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopy(item.key, item.value)}
                        aria-label={`Copy ${item.label}`}
                        className="font-mono-tech inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] transition hover:border-[var(--accent)]"
                        style={{
                          borderColor: isCopied ? '#34D399' : 'var(--border-hairline)',
                          color: isCopied ? '#34D399' : 'var(--text-secondary)',
                        }}
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3 w-3" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
