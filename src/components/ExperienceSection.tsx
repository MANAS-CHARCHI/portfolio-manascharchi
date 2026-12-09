import { ArrowUpRight, Briefcase, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { EXPERIENCE } from '../data/portfolioData';
import { PhysicsCard } from './physics/PhysicsCard';

export function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-7xl px-4 py-8 md:py-11">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            01 // Production Engineering
          </span>
          <h2 className="font-display mt-1 text-2xl font-bold sm:text-3xl">
            Experience
          </h2>
        </div>
        <p className="max-w-md text-sm text-[var(--text-secondary)]">
          2+ years shipping high-throughput Python backends, multi-tenant platforms, and evaluated LLM agent systems.
        </p>
      </div>

      {EXPERIENCE.map((exp) => (
        <PhysicsCard key={exp.company} tiltMax={4} className="p-4 sm:p-7">
          <div
            className="flex flex-wrap items-start justify-between gap-4 border-b pb-6"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl border"
                  style={{
                    borderColor: 'var(--accent)',
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                  }}
                >
                  <Briefcase className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold sm:text-2xl">
                    {exp.role}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-sm">
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[var(--accent)] hover:underline"
                    >
                      {exp.company}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <span
              className="font-mono-tech rounded-full border px-3.5 py-1.5 text-xs font-medium"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-elevated)',
              }}
            >
              {exp.period}
            </span>
          </div>

          {/* Key scale metrics */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {exp.summaryMetrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border px-4 py-3"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
              >
                <div className="font-display text-lg font-bold text-[var(--accent-2)]">
                  {m.value}
                </div>
                <div className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Domain highlights: dense 3x2 bento grid */}
          <div className="mt-5 grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {exp.highlights.map((item, idx) => (
              <motion.div
                key={item.domain}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="rounded-2xl border p-4 transition hover:border-[var(--accent)]"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
              >
                <div className="font-display text-sm font-semibold text-[var(--text-primary)]">
                  {item.domain}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {item.text}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-tech rounded-md px-2 py-0.5 text-[10px] text-[var(--text-secondary)]"
                      style={{ backgroundColor: 'var(--bg-pill)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </PhysicsCard>
      ))}
    </section>
  );
}
