import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  ExternalLink,
  FileText,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { Magnetic } from './physics/Magnetic';
import { PhysicsCard } from './physics/PhysicsCard';

const CURRENT_YEAR = new Date().getFullYear();

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 pb-12 pt-6">
      <PhysicsCard tiltMax={4} className="p-6 sm:p-8">
        <div className="grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              06 // Connect
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold sm:text-4xl">
              Let&apos;s build scalable AI &amp; backend systems.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Open to high-ownership AI backend engineering roles, distributed Python systems, and developer tooling collaborations. Based in {PROFILE.location}.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <Magnetic>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:brightness-110 sm:px-5 sm:py-3 sm:text-sm"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  <Mail className="h-4 w-4" />
                  Email {PROFILE.email}
                </a>
              </Magnetic>

              <Magnetic>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="font-mono-tech inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:px-4 sm:py-3"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Email
                    </>
                  )}
                </button>
              </Magnetic>

              <Magnetic>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-tech inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:px-4 sm:py-3"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  <FileText className="h-4 w-4" />
                  Resume PDF
                  <ExternalLink className="h-3 w-3" />
                </a>
              </Magnetic>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 md:col-span-5">
            {[
              {
                label: 'GitHub',
                handle: '@MANAS-CHARCHI',
                href: PROFILE.links.github,
                icon: GitHubIcon,
              },
              {
                label: 'LinkedIn',
                handle: '/in/manascharchi02',
                href: PROFILE.links.linkedin,
                icon: LinkedInIcon,
              },
              {
                label: 'LeetCode',
                handle: 'MANAS-CHARCHI',
                href: PROFILE.links.leetcode,
                icon: Code2,
              },
              {
                label: 'Resume PDF',
                handle: 'resume.manascharchi.com',
                href: PROFILE.resumeUrl,
                icon: FileText,
              },
            ].map((social) => {
              const Icon = social.icon;
              return (
                <Magnetic key={social.label} strength={0.18} className="w-full">
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full flex-col justify-between rounded-2xl border p-4 transition hover:border-[var(--accent)]"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--bg-elevated)',
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="h-4 w-4 text-[var(--accent)]" />
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                    </div>
                    <div className="mt-4">
                      <div className="font-display text-sm font-semibold">
                        {social.label}
                      </div>
                      <div className="font-mono-tech truncate text-[11px] text-[var(--text-muted)]">
                        {social.handle}
                      </div>
                    </div>
                  </a>
                </Magnetic>
              );
            })}
          </div>
        </div>
      </PhysicsCard>

      <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 px-2 text-xs text-[var(--text-muted)]">
        <span className="font-mono-tech">
          © {CURRENT_YEAR} {PROFILE.name} · Engineered with React + Spring Physics
        </span>
        <span className="font-mono-tech">
          {PROFILE.location}
        </span>
      </footer>
    </section>
  );
}
