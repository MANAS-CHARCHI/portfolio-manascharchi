import { useState } from 'react';
import { ArrowUpRight, Award, GraduationCap, ShieldCheck } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION, PROFILE } from '../data/portfolioData';
import { PhysicsCard } from './physics/PhysicsCard';

function CollegeLogo() {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border font-display text-xs font-bold"
        style={{
          borderColor: 'var(--accent)',
          backgroundColor: 'var(--accent-soft)',
          color: 'var(--accent)',
        }}
      >
        ITER
      </div>
    );
  }

  return (
    <div
      className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white p-1.5"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <img
        src={PROFILE.collegeLogoUrl}
        alt="ITER Siksha 'O' Anusandhan University Logo"
        className="h-full w-full object-contain"
        onError={() => setImgFailed(true)}
      />
    </div>
  );
}

export function CredentialsSection() {
  return (
    <section id="credentials" className="mx-auto max-w-7xl px-4 py-8 md:py-11">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            02 // Academic Foundation &amp; Milestones
          </span>
          <h2 className="font-display mt-1 text-2xl font-bold sm:text-3xl">
            Education &amp; Achievements
          </h2>
        </div>
      </div>

      {/* Education: Balanced 2-column row */}
      <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)]">
        <GraduationCap className="h-4 w-4 text-[var(--accent)]" />
        <span>Education</span>
      </div>

      <div className="grid items-stretch gap-4 md:grid-cols-2">
        {EDUCATION.map((edu) => (
          <PhysicsCard key={edu.degree} tiltMax={5} className="h-full p-4 sm:p-6">
            <div className="flex h-full flex-col justify-between gap-4">
              <div className="flex items-start gap-4">
                <a
                  href={edu.url}
                  target="_blank"
                  rel="noreferrer"
                  title="Visit ITER · SOA University"
                  className="shrink-0"
                >
                  <CollegeLogo />
                </a>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="font-display text-base font-bold leading-snug sm:text-lg">
                      {edu.degree}
                    </h3>
                    <span
                      className="font-mono-tech shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold text-emerald-400"
                      style={{ backgroundColor: 'rgba(16,185,129,0.12)' }}
                    >
                      CGPA {edu.cgpa}
                    </span>
                  </div>

                  <a
                    href={edu.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline sm:text-sm"
                  >
                    <span>
                      {edu.institution} · {edu.university}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              </div>

              <div
                className="font-mono-tech flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs text-[var(--text-muted)]"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <span>{edu.period}</span>
                <span>{edu.location}</span>
              </div>
            </div>
          </PhysicsCard>
        ))}
      </div>

      {/* Achievements: Balanced 4-column row */}
      <div className="mb-4 mt-8 flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)]">
        <Award className="h-4 w-4 text-[var(--accent-2)]" />
        <span>Certifications &amp; Competitive Ranks</span>
      </div>

      <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ACHIEVEMENTS.map((item) => (
          <PhysicsCard key={item.title} tiltMax={6} className="h-full p-5">
            <div className="flex h-full flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono-tech rounded-full px-2.5 py-0.5 text-[10px] font-medium"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    {item.badge}
                  </span>
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent-2)]" />
                </div>
                <h3 className="font-display mt-3 text-base font-bold leading-snug">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {item.detail}
              </p>
            </div>
          </PhysicsCard>
        ))}
      </div>
    </section>
  );
}
