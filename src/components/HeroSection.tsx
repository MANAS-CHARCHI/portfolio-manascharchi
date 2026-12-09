import { useRef, useState } from 'react';
import {
  ArrowDownRight,
  Check,
  Copy,
  Cpu,
  Database,
  FileText,
  Mail,
  MapPin,
  Send,
  Server,
  Terminal,
} from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';
import type { GitHubStats, LeetCodeStats } from '../hooks/useTelemetry';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { Magnetic } from './physics/Magnetic';
import { PhysicsCard } from './physics/PhysicsCard';

interface HeroSectionProps {
  leetcode: LeetCodeStats;
  github: GitHubStats;
}

export function HeroSection({ leetcode, github }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });

  const layerSlowX = useTransform(sx, [-0.5, 0.5], [-24, 24]);
  const layerSlowY = useTransform(sy, [-0.5, 0.5], [-18, 18]);
  const layerFastX = useTransform(sx, [-0.5, 0.5], [18, -18]);
  const layerFastY = useTransform(sy, [-0.5, 0.5], [14, -14]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative mx-auto max-w-7xl px-4 pb-8 pt-12 sm:pt-14 md:pb-12 md:pt-16"
    >
      {/* Floating parallax accent orbs */}
      <motion.div
        aria-hidden="true"
        style={{ x: layerSlowX, y: layerSlowY }}
        className="pointer-events-none absolute -left-16 top-6 h-56 w-56 rounded-full opacity-25 blur-3xl"
      >
        <div className="h-full w-full rounded-full bg-[var(--accent)]" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        style={{ x: layerFastX, y: layerFastY }}
        className="pointer-events-none absolute right-0 top-16 h-64 w-64 rounded-full opacity-20 blur-3xl"
      >
        <div className="h-full w-full rounded-full bg-[var(--accent-2)]" />
      </motion.div>

      <div className="grid items-stretch gap-5 lg:grid-cols-12">
        {/* Left: Core identity + Email Copy Box */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38 }}
              className="mb-4 flex flex-wrap items-center gap-2"
            >
              <span
                className="font-mono-tech inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium sm:text-xs"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {PROFILE.experienceBadge} · Meritech Software
              </span>

              <span
                className="font-mono-tech rounded-full border px-3 py-1 text-[11px] text-[var(--text-secondary)] sm:text-xs"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-pill)',
                }}
              >
                GATE CSE 2025 · OJEE Rank 85
              </span>

              <span
                className="font-mono-tech hidden items-center gap-1 rounded-full border px-3 py-1 text-[11px] text-[var(--text-muted)] sm:inline-flex"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-pill)',
                }}
              >
                <MapPin className="h-3 w-3 text-[var(--accent)]" />
                Bengaluru, IN
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.05 }}
              className="font-display mt-2 text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]"
            >
              {PROFILE.name}
              <span className="mt-1.5 block text-gradient-accent text-2xl sm:text-3xl lg:text-[2.2rem]">
                AI &amp; Backend Python Engineer
              </span>
            </motion.h1>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.12 }}
              className="mt-6 flex flex-wrap items-center gap-2.5"
            >
              <Magnetic>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg transition hover:brightness-110 sm:px-5"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  Explore Projects
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="surface-card inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition hover:border-[var(--accent)]"
                >
                  <FileText className="h-4 w-4 text-[var(--accent)]" />
                  Resume PDF
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="surface-card flex h-10 w-10 items-center justify-center rounded-xl transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="surface-card flex h-10 w-10 items-center justify-center rounded-xl transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </Magnetic>
            </motion.div>

            {/* First-Page Dedicated Email Copy Section */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.18 }}
              className="surface-card mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                  style={{
                    borderColor: 'var(--accent)',
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                  }}
                >
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Direct Contact
                  </div>
                  <div className="font-mono-tech truncate text-sm font-semibold text-[var(--text-primary)]">
                    {PROFILE.email}
                  </div>
                </div>
              </div>

              <div className="flex w-full items-center gap-2 sm:w-auto">
                <Magnetic strength={0.22} className="flex-1 sm:flex-initial">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="font-mono-tech inline-flex w-full items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition hover:border-[var(--accent)] sm:w-auto"
                    style={{
                      borderColor: copied ? '#34D399' : 'var(--border-strong)',
                      backgroundColor: copied
                        ? 'rgba(16,185,129,0.14)'
                        : 'var(--bg-elevated)',
                      color: copied ? '#34D399' : 'var(--text-primary)',
                    }}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[var(--accent)]" />
                        Copy Email
                      </>
                    )}
                  </button>
                </Magnetic>

                <Magnetic strength={0.22}>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    title="Open mail client"
                    className="font-mono-tech inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--bg-elevated)',
                    }}
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Mail</span>
                  </a>
                </Magnetic>
              </div>
            </motion.div>
          </div>

          {/* Compact dense telemetry strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.24 }}
            className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
          >
            {[
              { value: '50,000+', label: 'Devices Ingested' },
              { value: '~2,000/s', label: 'Sub-200ms p99' },
              { value: `${leetcode.totalSolved}+`, label: 'LeetCode Solved' },
              { value: `${github.publicRepos}`, label: 'GitHub Repos' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="surface-card rounded-2xl px-3.5 py-2.5 transition hover:border-[var(--accent)]"
              >
                <div className="font-display text-lg font-bold text-[var(--accent)] sm:text-xl">
                  {stat.value}
                </div>
                <div className="font-mono-tech mt-0.5 text-[10px] text-[var(--text-muted)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Interactive Systems Telemetry Architecture Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.48, delay: 0.12 }}
          className="lg:col-span-5"
        >
          <PhysicsCard tiltMax={11} className="h-full p-5 sm:p-6">
            <div className="flex h-full flex-col justify-between">
              <div>
                <div
                  className="flex items-center justify-between border-b pb-3"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <div className="flex items-center gap-2">
                    <Terminal className="h-4 w-4 text-[var(--accent)]" />
                    <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider">
                      system.architecture
                    </span>
                  </div>
                  <span
                    className="font-mono-tech rounded-full px-2.5 py-0.5 text-[11px] text-emerald-400"
                    style={{ backgroundColor: 'rgba(16,185,129,0.12)' }}
                  >
                    prod-ready
                  </span>
                </div>

                <div className="mt-3.5 space-y-2.5">
                  {[
                    {
                      icon: Server,
                      title: 'API & Ingestion Layer',
                      detail: 'FastAPI · Django · DRF · Flask · NGINX',
                      metric: 'OAuth2 + RBAC + Rate Limit',
                      color: '#22D3EE',
                    },
                    {
                      icon: Cpu,
                      title: 'Agentic AI Orchestration',
                      detail: 'LangGraph · LangChain · MCP · Anthropic API',
                      metric: '90% F1 Eval · HITL Guardrails',
                      color: '#34D399',
                    },
                    {
                      icon: Database,
                      title: 'Storage & Distributed State',
                      detail: 'PostgreSQL · Oracle · TimescaleDB · Redis · SQLite',
                      metric: 'PgVector · ChromaDB · Lua Locks',
                      color: '#818CF8',
                    },
                  ].map((layer, idx) => {
                    const Icon = layer.icon;
                    return (
                      <div
                        key={layer.title}
                        className="rounded-xl border p-3 transition hover:border-[var(--accent)]"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          backgroundColor: 'var(--bg-elevated)',
                        }}
                      >
                        <div className="flex items-center gap-2.5">
                          <div
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                            style={{ backgroundColor: `${layer.color}1a`, color: layer.color }}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="font-display text-sm font-semibold">
                              0{idx + 1}. {layer.title}
                            </div>
                            <div className="font-mono-tech break-words text-[11px] text-[var(--text-secondary)]">
                              {layer.detail}
                            </div>
                          </div>
                        </div>
                        <div
                          className="font-mono-tech mt-2 inline-block rounded-md px-2 py-0.5 text-[10px] text-[var(--text-muted)]"
                          style={{ backgroundColor: 'var(--bg-pill)' }}
                        >
                          {layer.metric}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                className="font-mono-tech mt-3.5 flex items-center justify-between rounded-xl border px-3.5 py-2 text-xs"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-canvas)',
                }}
              >
                <span className="text-[var(--text-muted)]">pip install pylimitx</span>
                <span className="text-[var(--accent)]">2,500+ downloads</span>
              </div>
            </div>
          </PhysicsCard>
        </motion.div>
      </div>
    </section>
  );
}
