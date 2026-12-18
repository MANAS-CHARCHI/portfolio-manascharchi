import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  BIRTH_YEAR,
  END_YEAR,
  ERAS,
  buildLifeYears,
  getExactAge,
  type LifeYearEntry,
} from '../../data/lifeData';
import { MiniLifeNodeScene } from './MiniLifeNodeScene';

const STORAGE_KEY = 'life_component_future_notes_v1';

const ILLUSTRATED_YEARS = new Set([
  2001, 2004, 2005, 2006, 2011, 2016, 2018, 2019, 2021, 2022, 2024, 2025, 2026,
]);

function formatLiveTimestamp(date: Date): string {
  return date.toLocaleString(undefined, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function LifeTimelineSection() {
  const [now, setNow] = useState<Date>(() => new Date());
  const liveYear = now.getFullYear();
  const liveAge = getExactAge(now);

  const lifeYears = useMemo(() => buildLifeYears(liveYear), [liveYear]);

  const [selectedYear, setSelectedYear] = useState<number>(2004);
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);
  const [visibleRange, setVisibleRange] = useState<{ start: number; end: number }>({
    start: 2001,
    end: 2008,
  });
  const [isGliding, setIsGliding] = useState(false);
  const [futureNotes, setFutureNotes] = useState<Record<number, string>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<number, string>) : {};
    } catch {
      return {};
    }
  });
  const [noteModalYear, setNoteModalYear] = useState<number | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [photoModal, setPhotoModal] = useState<LifeYearEntry | null>(null);

  const trackRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const didInitialScroll = useRef(false);

  // Live system clock update
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Persist optional future notes
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(futureNotes));
    } catch {
      // ignore storage errors
    }
  }, [futureNotes]);

  useEffect(() => {
    if (!photoModal && noteModalYear === null) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPhotoModal(null);
        setNoteModalYear(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [photoModal, noteModalYear]);

  const updateVisibleRange = useCallback(() => {
    const container = trackRef.current;
    if (!container) return;
    const viewLeft = container.scrollLeft + 16;
    const viewRight = container.scrollLeft + container.clientWidth - 16;
    let first: number | null = null;
    let last: number | null = null;

    for (let y = BIRTH_YEAR; y <= END_YEAR; y += 1) {
      const el = nodeRefs.current[y];
      if (!el) continue;
      const elLeft = el.offsetLeft;
      const elRight = elLeft + el.offsetWidth;
      if (elRight > viewLeft && elLeft < viewRight) {
        if (first === null) first = y;
        last = y;
      }
    }

    if (first !== null && last !== null) {
      setVisibleRange((prev) =>
        prev.start === first && prev.end === last ? prev : { start: first, end: last },
      );
    }
  }, []);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(updateVisibleRange);
    window.addEventListener('resize', updateVisibleRange);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', updateVisibleRange);
    };
  }, [updateVisibleRange]);

  // Center selected year inside the horizontal track without affecting page vertical scroll
  useEffect(() => {
    const el = nodeRefs.current[selectedYear];
    const container = trackRef.current;
    if (!el || !container) return;

    const targetLeft = el.offsetLeft - container.clientWidth / 2 + el.offsetWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: didInitialScroll.current ? 'smooth' : 'auto',
    });
    didInitialScroll.current = true;
    const frameId = window.requestAnimationFrame(updateVisibleRange);
    return () => window.cancelAnimationFrame(frameId);
  }, [selectedYear, updateVisibleRange]);

  // Optional gentle horizontal glide
  useEffect(() => {
    if (!isGliding) return undefined;
    const container = trackRef.current;
    if (!container) return undefined;

    let rafId: number;
    const step = () => {
      if (!trackRef.current) return;
      trackRef.current.scrollLeft += 1.25;
      if (
        trackRef.current.scrollLeft + trackRef.current.clientWidth >=
        trackRef.current.scrollWidth - 2
      ) {
        setIsGliding(false);
        return;
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [isGliding]);

  function handleSelectYear(item: LifeYearEntry) {
    if (dragState.current.moved) return;
    setIsGliding(false);
    setSelectedYear(item.year);
    if (item.status === 'future') {
      setNoteModalYear(item.year);
      setNoteDraft(futureNotes[item.year] || '');
    }
  }

  function handleJumpToYear(year: number) {
    setIsGliding(false);
    setSelectedYear(year);
  }

  function scrollTrackBy(delta: number) {
    setIsGliding(false);
    trackRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  }

  function handleMouseDown(e: React.MouseEvent<HTMLDivElement>) {
    if (!trackRef.current) return;
    dragState.current = {
      active: true,
      startX: e.pageX - trackRef.current.offsetLeft,
      scrollLeft: trackRef.current.scrollLeft,
      moved: false,
    };
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!dragState.current.active || !trackRef.current) return;
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = x - dragState.current.startX;
    if (Math.abs(walk) > 4) {
      dragState.current.moved = true;
      setIsGliding(false);
    }
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  }

  function handleMouseUpOrLeave() {
    dragState.current.active = false;
    window.setTimeout(() => {
      dragState.current.moved = false;
    }, 50);
  }

  function saveFutureNote(year: number) {
    const trimmed = noteDraft.trim();
    setFutureNotes((prev) => {
      const next = { ...prev };
      if (trimmed) next[year] = trimmed;
      else delete next[year];
      return next;
    });
    setNoteModalYear(null);
  }

  const hoveredEntry =
    hoveredYear !== null ? lifeYears.find((y) => y.year === hoveredYear) ?? null : null;

  return (
    <section id="life" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-8 md:py-11">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            06 // Beyond Code
          </span>
          <h2 className="font-display mt-1 text-2xl font-bold sm:text-3xl">
            Life Timeline
          </h2>
        </div>

        <span
          className="font-mono-tech inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs"
          style={{
            borderColor: 'rgba(52, 211, 153, 0.35)',
            backgroundColor: 'rgba(52, 211, 153, 0.1)',
            color: 'var(--accent-2)',
          }}
          title="Live system date and time"
        >
          <span className="lt-live-dot" />
          <span>{formatLiveTimestamp(now)}</span>
          <span className="opacity-50">•</span>
          <span>Age {liveAge}</span>
        </span>
      </div>

      <div className="surface-card lt-shell rounded-3xl p-4 sm:p-5">
        {/* Compact Controls Bar */}
        <div className="lt-toolbar">
          <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
            Drag track or scrub colored ticks
          </span>

          <div className="lt-controls">
            <button
              type="button"
              className={`lt-btn ${isGliding ? 'active' : ''}`}
              onClick={() => setIsGliding((g) => !g)}
              title="Move along the timeline"
            >
              {isGliding ? <Pause size={13} /> : <Play size={13} />}
              <span>{isGliding ? 'Pause' : 'Move'}</span>
            </button>
            <button
              type="button"
              className="lt-btn"
              onClick={() => handleJumpToYear(liveYear)}
              title={`Jump to ${liveYear} (Now)`}
            >
              <RotateCcw size={13} />
              <span>Now</span>
            </button>
            <div className="lt-arrows">
              <button
                type="button"
                className="lt-arrow-btn"
                onClick={() => scrollTrackBy(-340)}
                aria-label="Scroll timeline left"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                className="lt-arrow-btn"
                onClick={() => scrollTrackBy(340)}
                aria-label="Scroll timeline right"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Moving Timeline Track */}
        <div
          className="lt-track-viewport"
          ref={trackRef}
          onScroll={updateVisibleRange}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
        >
          <div className="lt-rail">
            {lifeYears.map((item) => {
              const era = ERAS[item.era];
              const isFuture = item.status === 'future';
              const isSelected = item.year === selectedYear;
              const isHovered = item.year === hoveredYear;
              const isIllustrated = ILLUSTRATED_YEARS.has(item.year) || item.year === liveYear;
              const customNote = futureNotes[item.year];

              return (
                <div
                  key={item.year}
                  ref={(el) => {
                    nodeRefs.current[item.year] = el;
                  }}
                  className={`lt-node ${item.status} ${isIllustrated ? 'illustrated' : 'compact'} ${
                    isSelected ? 'selected' : ''
                  } ${isHovered ? 'hovered' : ''}`}
                  style={{ '--node-accent': era.accent } as React.CSSProperties}
                  onMouseEnter={() => setHoveredYear(item.year)}
                  onMouseLeave={() =>
                    setHoveredYear((prev) => (prev === item.year ? null : prev))
                  }
                  onClick={() => handleSelectYear(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectYear(item);
                    }
                  }}
                  title={`${item.year} (Age ${item.age}) — ${customNote || item.title}`}
                >
                  <div className="lt-card">
                    {isIllustrated && (
                      <div className="lt-scene-wrap">
                        {item.photo ? (
                          <button
                            type="button"
                            className="lt-photo-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedYear(item.year);
                              setPhotoModal(item);
                            }}
                            title="Click to zoom photo"
                          >
                            <img
                              src={item.photo}
                              alt={item.photoLabel || item.title}
                              className="lt-photo-img"
                              style={{ objectPosition: item.photoPosition || 'center' }}
                            />
                            <span className="lt-photo-badge">
                              <Camera size={10} />
                            </span>
                          </button>
                        ) : (
                          <MiniLifeNodeScene entry={item} />
                        )}
                      </div>
                    )}

                    {!isFuture ? (
                      <div className="lt-card-body">
                        <div className="lt-card-meta">
                          <span className="lt-stage">{item.stageTag}</span>
                          {item.year === liveYear && <span className="lt-now-dot">NOW</span>}
                        </div>
                        <div className="lt-card-title">
                          {isIllustrated ? item.title : item.stageTag}
                        </div>
                        {item.institution && (
                          <div className="lt-card-place">{item.institution}</div>
                        )}
                      </div>
                    ) : (
                      <div className="lt-future-body">
                        <MiniLifeNodeScene entry={item} />
                        {customNote && <span className="lt-future-label">{customNote}</span>}
                      </div>
                    )}
                  </div>

                  <div className="lt-spine">
                    <span className={`lt-line-seg ${isFuture ? 'dashed' : 'solid'}`} />
                    <span className="lt-dot" />
                  </div>

                  <div className="lt-year-label">
                    <strong>{item.year}</strong>
                    <span>{item.age}y</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Colored Buttons Bar Synced With Screen Window & Mouse Hover */}
        <div className="lt-overview">
          {hoveredEntry && (() => {
            const pct = ((hoveredEntry.year - BIRTH_YEAR) / (END_YEAR - BIRTH_YEAR)) * 100;
            const labelText =
              futureNotes[hoveredEntry.year] ||
              (hoveredEntry.status === 'future' ? 'Blank' : hoveredEntry.title);

            return (
              <div
                className="lt-hover-pill"
                style={{ left: `${pct}%`, transform: `translateX(-${pct}%)` }}
              >
                <strong>{hoveredEntry.year}</strong>
                <span>({hoveredEntry.age}y)</span>
                <span className="opacity-50">•</span>
                <span>{labelText}</span>
              </div>
            );
          })()}

          <div className="lt-ticks" role="navigation" aria-label="Life timeline overview">
            {lifeYears.map((item) => {
              const era = ERAS[item.era];
              const isSelected = item.year === selectedYear;
              const isHovered = item.year === hoveredYear;
              const isInView = item.year >= visibleRange.start && item.year <= visibleRange.end;
              const hasNote = Boolean(futureNotes[item.year]);

              return (
                <button
                  key={item.year}
                  type="button"
                  onMouseEnter={() => setHoveredYear(item.year)}
                  onMouseLeave={() =>
                    setHoveredYear((prev) => (prev === item.year ? null : prev))
                  }
                  onClick={() => handleJumpToYear(item.year)}
                  className={`lt-tick ${item.status} ${isInView ? 'in-view' : ''} ${
                    isSelected ? 'selected' : ''
                  } ${isHovered ? 'hovered' : ''} ${hasNote ? 'has-note' : ''}`}
                  style={{ '--tick-color': era.accent } as React.CSSProperties}
                  title={`${item.year} (Age ${item.age}) — ${futureNotes[item.year] || item.title}`}
                  aria-label={`${item.year}, Age ${item.age}`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Graduation Photo Lightbox */}
      {photoModal && (
        <div
          className="lt-modal-backdrop"
          onClick={() => setPhotoModal(null)}
          role="dialog"
          aria-modal="true"
          aria-label={photoModal.photoLabel || photoModal.title}
        >
          <div className="surface-card lt-photo-modal" onClick={(e) => e.stopPropagation()}>
            <div className="lt-modal-head">
              <div>
                <strong>{photoModal.year}</strong> • {photoModal.photoLabel || photoModal.title}
              </div>
              <button
                type="button"
                className="lt-arrow-btn"
                onClick={() => setPhotoModal(null)}
                aria-label="Close photo"
              >
                <X size={16} />
              </button>
            </div>
            <img
              src={photoModal.photo}
              alt={photoModal.photoLabel || photoModal.title}
              className="lt-photo-full"
            />
          </div>
        </div>
      )}

      {/* Optional Blank Future Year Note Modal */}
      {noteModalYear !== null && (
        <div
          className="lt-modal-backdrop"
          onClick={() => setNoteModalYear(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Fill ${noteModalYear}`}
        >
          <div className="surface-card lt-note-modal" onClick={(e) => e.stopPropagation()}>
            <div className="lt-modal-head">
              <strong>
                {noteModalYear} (Age {noteModalYear - BIRTH_YEAR})
              </strong>
              <button
                type="button"
                className="lt-arrow-btn"
                onClick={() => setNoteModalYear(null)}
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>
            <input
              type="text"
              className="lt-note-input"
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Fill this year with time..."
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter') saveFutureNote(noteModalYear);
              }}
            />
            <div className="lt-note-actions">
              <button
                type="button"
                className="lt-save-btn"
                onClick={() => saveFutureNote(noteModalYear)}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
