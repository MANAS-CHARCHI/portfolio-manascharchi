import { useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Award,
  Code2,
  GitBranch,
  RefreshCw,
  RotateCw,
  Star,
  Users,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';
import type { GitHubStats, LeetCodeStats } from '../hooks/useTelemetry';
import { Magnetic } from './physics/Magnetic';

interface TelemetrySectionProps {
  leetcode: LeetCodeStats;
  github: GitHubStats;
  loading: boolean;
  lastUpdated: string;
  onRefresh: () => void;
}

export function TelemetrySection({
  leetcode,
  github,
  loading,
  lastUpdated,
  onRefresh,
}: TelemetrySectionProps) {
  const [hoveredDay, setHoveredDay] = useState<{ date: string; count: number } | null>(
    null,
  );
  const [lcFlipped, setLcFlipped] = useState(false);
  const [ghFlipped, setGhFlipped] = useState(false);

  const weeks: (typeof github.contributions)[] = [];
  for (let i = 0; i < github.contributions.length; i += 7) {
    weeks.push(github.contributions.slice(i, i + 7));
  }

  const totalLangRepos = github.topLanguages.reduce((acc, l) => acc + l.count, 0) || 1;
  const ringCircumference = 2 * Math.PI * 44;
  const solvedProgress = Math.min(leetcode.totalSolved / 500, 1);

  return (
    <section id="telemetry" className="mx-auto max-w-7xl px-4 py-8 md:py-11">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            05 // Engineering Telemetry
          </span>
          <h2 className="font-display mt-1 text-2xl font-bold sm:text-3xl">
            LeetCode &amp; GitHub Activity
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-xs text-[var(--text-muted)]">
            Click cards to flip · Synced: {lastUpdated}
          </span>
          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs transition hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-60"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Syncing…' : 'Sync Live'}
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Equal-height 50/50 click-to-flip grid */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* LEETCODE FLIP CARD */}
        <div
          style={{ perspective: 1300 }}
          onClick={() => setLcFlipped((prev) => !prev)}
          className="h-[410px] w-full cursor-pointer sm:h-[400px]"
        >
          <motion.div
            animate={{ rotateY: lcFlipped ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 210, damping: 23, mass: 0.9 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative h-full w-full"
          >
            {/* LeetCode FRONT */}
            <div
              style={{ backfaceVisibility: 'hidden' }}
              className="surface-card absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                      style={{
                        borderColor: 'rgba(245,158,11,0.35)',
                        backgroundColor: 'rgba(245,158,11,0.12)',
                        color: '#F59E0B',
                      }}
                    >
                      <Code2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold">LeetCode</h3>
                      <a
                        href={PROFILE.links.leetcode}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="font-mono-tech inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] hover:text-[var(--accent)]"
                      >
                        @{leetcode.username}
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className="font-mono-tech rounded-full px-2.5 py-0.5 text-[10px] font-medium uppercase"
                      style={{
                        backgroundColor:
                          leetcode.source === 'live'
                            ? 'rgba(16,185,129,0.14)'
                            : 'var(--bg-pill)',
                        color:
                          leetcode.source === 'live' ? '#34D399' : 'var(--text-muted)',
                      }}
                    >
                      {leetcode.source === 'live' ? '● Live' : '● Snapshot'}
                    </span>
                    <span
                      className="font-mono-tech inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] text-[var(--text-secondary)]"
                      style={{ backgroundColor: 'var(--bg-pill)' }}
                    >
                      <RotateCw className="h-3 w-3" />
                      Flip
                    </span>
                  </div>
                </div>

                <div
                  className="mt-4 flex flex-row items-center gap-4 rounded-2xl border p-3.5 sm:gap-5 sm:p-4"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  <div className="relative flex h-24 w-24 shrink-0 items-center justify-center sm:h-28 sm:w-28">
                    <svg className="h-24 w-24 -rotate-90 sm:h-28 sm:w-28" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="44"
                        fill="none"
                        stroke="var(--border-hairline)"
                        strokeWidth="8"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="44"
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringCircumference * (1 - solvedProgress)}
                        style={{ transition: 'stroke-dashoffset 0.8s ease' }}
                      />
                    </svg>
                    <div className="absolute text-center">
                      <div className="font-display text-2xl font-bold">
                        {leetcode.totalSolved}
                      </div>
                      <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                        Solved
                      </div>
                    </div>
                  </div>

                  <div className="w-full flex-1 space-y-2.5">
                    {[
                      {
                        label: 'Easy',
                        count: leetcode.easySolved,
                        total: 250,
                        color: '#34D399',
                      },
                      {
                        label: 'Medium',
                        count: leetcode.mediumSolved,
                        total: 250,
                        color: '#F59E0B',
                      },
                      {
                        label: 'Hard',
                        count: leetcode.hardSolved,
                        total: 100,
                        color: '#F43F5E',
                      },
                    ].map((tier) => (
                      <div key={tier.label}>
                        <div className="font-mono-tech mb-1 flex justify-between text-xs">
                          <span className="text-[var(--text-secondary)]">
                            {tier.label}
                          </span>
                          <span className="font-semibold">{tier.count}</span>
                        </div>
                        <div
                          className="h-2 overflow-hidden rounded-full"
                          style={{ backgroundColor: 'var(--bg-pill)' }}
                        >
                          <div
                            className="h-full rounded-full transition-all duration-700"
                            style={{
                              width: `${Math.min((tier.count / tier.total) * 100, 100)}%`,
                              backgroundColor: tier.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div
                  className="rounded-xl border p-3"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  <div className="font-display text-sm font-bold">
                    #{leetcode.ranking.toLocaleString()}
                  </div>
                  <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                    Global Rank
                  </div>
                </div>
                <div
                  className="rounded-xl border p-3"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  <div className="font-display text-sm font-bold">
                    {leetcode.acceptanceRate}%
                  </div>
                  <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                    Acceptance
                  </div>
                </div>
                <div
                  className="rounded-xl border p-3"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  <div className="font-display flex items-center gap-1 text-sm font-bold">
                    <Award className="h-3.5 w-3.5 text-amber-400" />
                    {leetcode.badgesCount}
                  </div>
                  <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                    Badges
                  </div>
                </div>
              </div>
            </div>

            {/* LeetCode BACK */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
                borderColor: '#F59E0B',
              }}
              className="surface-card absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-amber-400">
                    LeetCode // Submission Telemetry
                  </span>
                  <span
                    className="font-mono-tech inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] text-[var(--text-secondary)]"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <RotateCw className="h-3 w-3" />
                    Front
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <div
                    className="rounded-xl border p-3.5"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--bg-elevated)',
                    }}
                  >
                    <div className="font-display text-xl font-bold text-amber-400">
                      {leetcode.totalSubmissions}
                    </div>
                    <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                      Accepted Submissions
                    </div>
                  </div>
                  <div
                    className="rounded-xl border p-3.5"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--bg-elevated)',
                    }}
                  >
                    <div className="font-display text-xl font-bold text-emerald-400">
                      300+
                    </div>
                    <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                      Cross-Platform DSA
                    </div>
                  </div>
                </div>

                <div
                  className="mt-4 rounded-2xl border p-4"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  <div className="font-mono-tech mb-2.5 text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Core DSA Focus Areas
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'Dynamic Programming',
                      'Graphs & BFS/DFS',
                      'Trees & Tries',
                      'Sliding Window',
                      'Binary Search',
                      'Monotonic Stack',
                      'Greedy & Heaps',
                      'Python & C++',
                    ].map((topic) => (
                      <span
                        key={topic}
                        className="font-mono-tech rounded-lg border px-2.5 py-1 text-[11px] text-[var(--text-secondary)]"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          backgroundColor: 'var(--bg-pill)',
                        }}
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:brightness-110"
              >
                Open LeetCode Profile (@{leetcode.username})
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* GITHUB FLIP CARD */}
        <div
          style={{ perspective: 1300 }}
          onClick={() => setGhFlipped((prev) => !prev)}
          className="h-[410px] w-full cursor-pointer sm:h-[400px]"
        >
          <motion.div
            animate={{ rotateY: ghFlipped ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 210, damping: 23, mass: 0.9 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative h-full w-full"
          >
            {/* GitHub FRONT */}
            <div
              style={{ backfaceVisibility: 'hidden' }}
              className="surface-card absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                      style={{
                        borderColor: 'var(--accent)',
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      <GitBranch className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold">
                        GitHub Contributions
                      </h3>
                      <a
                        href={PROFILE.links.github}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="font-mono-tech inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] hover:text-[var(--accent)]"
                      >
                        @{github.login}
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className="font-mono-tech rounded-full px-2.5 py-0.5 text-[10px] font-medium uppercase"
                      style={{
                        backgroundColor:
                          github.source === 'live'
                            ? 'rgba(16,185,129,0.14)'
                            : 'var(--bg-pill)',
                        color:
                          github.source === 'live' ? '#34D399' : 'var(--text-muted)',
                      }}
                    >
                      {github.source === 'live' ? '● Live' : '● Snapshot'}
                    </span>
                    <span
                      className="font-mono-tech inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] text-[var(--text-secondary)]"
                      style={{ backgroundColor: 'var(--bg-pill)' }}
                    >
                      <RotateCw className="h-3 w-3" />
                      Flip
                    </span>
                  </div>
                </div>

                {/* Contribution Heatmap */}
                <div
                  className="mt-4 rounded-2xl border p-4"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech flex items-center gap-1.5 text-xs font-medium">
                      <Activity className="h-3.5 w-3.5 text-emerald-400" />
                      {github.totalContributionsLastYear.toLocaleString()} contributions
                    </span>
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                      {hoveredDay
                        ? `${hoveredDay.count} on ${hoveredDay.date}`
                        : '26-week graph'}
                    </span>
                  </div>

                  <div
                    className="pb-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex w-full gap-[3px] sm:gap-1">
                      {weeks.map((week, wIdx) => (
                        <div key={wIdx} className="flex flex-1 flex-col gap-[3px] sm:gap-1">
                          {week.map((day) => (
                            <div
                              key={day.date}
                              onMouseEnter={() =>
                                setHoveredDay({ date: day.date, count: day.count })
                              }
                              onMouseLeave={() => setHoveredDay(null)}
                              className="aspect-square w-full rounded-[3px] transition-transform hover:scale-125"
                              style={{
                                backgroundColor: `var(--heat-${day.level})`,
                              }}
                              title={`${day.date}: ${day.count} contributions`}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="flex h-2 overflow-hidden rounded-full">
                      {github.topLanguages.map((lang) => (
                        <div
                          key={lang.name}
                          style={{
                            width: `${(lang.count / totalLangRepos) * 100}%`,
                            backgroundColor: lang.color,
                          }}
                          title={`${lang.name}: ${lang.count} repos`}
                        />
                      ))}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                      {github.topLanguages.map((lang) => (
                        <span
                          key={lang.name}
                          className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] text-[var(--text-secondary)]"
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: lang.color }}
                          />
                          {lang.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div
                  className="rounded-xl border p-3"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  <div className="font-display text-sm font-bold">
                    {github.publicRepos}
                  </div>
                  <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                    Public Repos
                  </div>
                </div>
                <div
                  className="rounded-xl border p-3"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  <div className="font-display text-sm font-bold">
                    {github.totalContributionsLastYear.toLocaleString()}
                  </div>
                  <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                    12m Activity
                  </div>
                </div>
                <div
                  className="rounded-xl border p-3"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  <div className="font-display text-sm font-bold">
                    {github.topLanguages[0]?.name || 'Python'}
                  </div>
                  <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                    Top Language
                  </div>
                </div>
              </div>
            </div>

            {/* GitHub BACK (Rich GitHub Profile & Telemetry Details) */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
                borderColor: 'var(--accent)',
              }}
              className="surface-card absolute inset-0 flex flex-col justify-between overflow-y-auto rounded-3xl p-4 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                    GitHub // Profile &amp; Activity Breakdown
                  </span>
                  <span
                    className="font-mono-tech inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] text-[var(--text-secondary)]"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <RotateCw className="h-3 w-3" />
                    Front
                  </span>
                </div>

                {/* Bio */}
                <p
                  className="mt-3 rounded-xl border p-3 text-xs leading-relaxed text-[var(--text-secondary)]"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-elevated)',
                  }}
                >
                  {github.bio}
                </p>

                {/* 4-cell telemetry grid */}
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {github.activityBreakdown.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border p-2.5"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        backgroundColor: 'var(--bg-elevated)',
                      }}
                    >
                      <div className="font-display text-base font-bold text-[var(--accent)]">
                        {item.value}
                      </div>
                      <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Social & Star stats */}
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  <div
                    className="flex items-center gap-2 rounded-xl border p-2.5"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--bg-elevated)',
                    }}
                  >
                    <Users className="h-4 w-4 text-[var(--accent)]" />
                    <div>
                      <div className="font-display text-xs font-bold">
                        {github.followers} / {github.following}
                      </div>
                      <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                        Follow
                      </div>
                    </div>
                  </div>
                  <div
                    className="flex items-center gap-2 rounded-xl border p-2.5"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--bg-elevated)',
                    }}
                  >
                    <Star className="h-4 w-4 text-amber-400" />
                    <div>
                      <div className="font-display text-xs font-bold">
                        {github.totalStars}
                      </div>
                      <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                        Stars
                      </div>
                    </div>
                  </div>
                  <div
                    className="flex items-center gap-2 rounded-xl border p-2.5"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--bg-elevated)',
                    }}
                  >
                    <Activity className="h-4 w-4 text-emerald-400" />
                    <div>
                      <div className="font-display text-xs font-bold">
                        {github.joinedYear}
                      </div>
                      <div className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                        Joined
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:brightness-110"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                Open GitHub Profile (@{github.login})
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
