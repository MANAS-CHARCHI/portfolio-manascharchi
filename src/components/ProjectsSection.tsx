import { useState } from 'react';
import { ExternalLink, RotateCw } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { GitHubIcon } from './Icons';

function FlipProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      style={{ perspective: 1200 }}
      onMouseEnter={() => {
        if (window.matchMedia('(pointer: fine)').matches) setFlipped(true);
      }}
      onMouseLeave={() => {
        if (window.matchMedia('(pointer: fine)').matches) setFlipped(false);
      }}
      onClick={() => setFlipped((prev) => !prev)}
      className="h-[390px] w-full cursor-pointer sm:h-[385px]"
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 210, damping: 22, mass: 0.9 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative h-full w-full"
      >
        {/* FRONT FACE */}
        <div
          style={{ backfaceVisibility: 'hidden' }}
          className="surface-card absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6"
        >
          {/* Accent top glow bar */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-1"
            style={{ backgroundColor: project.accentColor }}
          />

          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: project.accentColor }}
                />
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  {project.category}
                </span>
              </div>
              <span
                className="font-mono-tech inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px]"
                style={{
                  backgroundColor: 'var(--bg-pill)',
                  color: 'var(--text-secondary)',
                }}
              >
                <RotateCw className="h-3 w-3" />
                Flip
              </span>
            </div>

            <h3 className="font-display mt-3 text-2xl font-bold">{project.title}</h3>
            <p className="text-xs font-medium text-[var(--text-secondary)]">
              {project.subtitle}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.summary}
            </p>
          </div>

          <div>
            <div className="grid grid-cols-2 gap-2.5">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border px-3 py-2"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  <div className="font-display text-xs font-bold sm:text-sm">
                    {m.value}
                  </div>
                  <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech rounded-md px-2 py-0.5 text-[10px] text-[var(--text-secondary)]"
                  style={{ backgroundColor: 'var(--bg-pill)' }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* BACK FACE (Rotated 180deg) */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            borderColor: project.accentColor,
          }}
          className="surface-card absolute inset-0 flex flex-col justify-between overflow-y-auto rounded-3xl p-5 sm:p-6"
        >
          <div
            className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-20 blur-2xl"
            style={{ backgroundColor: project.accentColor }}
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2">
              <span
                className="font-mono-tech text-xs font-semibold uppercase tracking-wider"
                style={{ color: project.accentColor }}
              >
                {project.title} // Context
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFlipped(false);
                }}
                aria-label="Flip card back"
                className="font-mono-tech inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] text-[var(--text-secondary)] hover:border-[var(--accent)]"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <RotateCw className="h-3 w-3" />
                Front
              </button>
            </div>

            <ul className="mt-4 space-y-2.5">
              {project.backContext.map((point) => (
                <li
                  key={point}
                  className="rounded-xl border px-3 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="relative z-10 flex items-center gap-2.5 pt-3"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:brightness-110"
              style={{ backgroundColor: project.accentColor }}
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Site
            </a>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono-tech inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-medium transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 py-8 md:py-11">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            03 // Featured Work
          </span>
          <h2 className="font-display mt-1 text-2xl font-bold sm:text-3xl">
            Projects
          </h2>
        </div>
        <p className="font-mono-tech text-xs text-[var(--text-muted)]">
          Hover or tap any card to flip for context &amp; links
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {PROJECTS.map((project, idx) => (
          <FlipProjectCard key={project.slug} project={project} index={idx} />
        ))}
      </div>
    </section>
  );
}
