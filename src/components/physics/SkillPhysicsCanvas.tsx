import React, { useEffect, useRef, useState } from 'react';
import { RefreshCw, Sparkles, LayoutGrid, Orbit } from 'lucide-react';
import { SKILL_NODES, type SkillNode } from '../../data/portfolioData';

interface SimBody {
  node: SkillNode;
  x: number;
  y: number;
  vx: number;
  vy: number;
  anchorX: number;
  anchorY: number;
  radius: number;
}

const GROUP_META: Record<
  SkillNode['group'],
  { color: string; anchorPct: [number, number] }
> = {
  'Backend & APIs': { color: '#22D3EE', anchorPct: [0.27, 0.32] },
  'AI & Agentic': { color: '#34D399', anchorPct: [0.73, 0.32] },
  Databases: { color: '#818CF8', anchorPct: [0.28, 0.72] },
  'Cloud & DevOps': { color: '#F59E0B', anchorPct: [0.72, 0.72] },
};

export function SkillPhysicsCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bodiesRef = useRef<SimBody[]>([]);
  const nodeElsRef = useRef<Record<string, HTMLButtonElement | null>>({});
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });
  const dragRef = useRef<{
    index: number;
    offsetX: number;
    offsetY: number;
    lastX: number;
    lastY: number;
  } | null>(null);

  const [mode, setMode] = useState<'physics' | 'matrix'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 640 ? 'matrix' : 'physics',
  );
  const [selectedSkill, setSelectedSkill] = useState<SkillNode>(SKILL_NODES[0]);
  const [pulseCount, setPulseCount] = useState(0);

  // Initialize and animate physics bodies
  useEffect(() => {
    if (mode !== 'physics') return;
    const container = containerRef.current;
    if (!container) return;

    const initBodies = () => {
      const width = container.clientWidth || 800;
      const height = container.clientHeight || 460;

      const groupedCounts: Record<string, number> = {};
      bodiesRef.current = SKILL_NODES.map((node) => {
        const meta = GROUP_META[node.group];
        const idxInGroup = groupedCounts[node.group] || 0;
        groupedCounts[node.group] = idxInGroup + 1;

        const angle = (idxInGroup / 6) * Math.PI * 2;
        const spread = (width < 520 ? 0.65 : 1) * (node.primary ? 40 : 72);
        const anchorX = meta.anchorPct[0] * width + Math.cos(angle) * spread;
        const anchorY = meta.anchorPct[1] * height + Math.sin(angle) * spread;

        return {
          node,
          x: anchorX + (Math.random() - 0.5) * 24,
          y: anchorY + (Math.random() - 0.5) * 24,
          vx: (Math.random() - 0.5) * 2.2,
          vy: (Math.random() - 0.5) * 2.2,
          anchorX,
          anchorY,
          radius: width < 520 ? (node.primary ? 30 : 25) : node.primary ? 40 : 34,
        };
      });
    };

    initBodies();

    let rafId = 0;
    const step = () => {
      const width = container.clientWidth || 800;
      const height = container.clientHeight || 460;
      const bodies = bodiesRef.current;
      const pointer = pointerRef.current;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];

        if (dragRef.current && dragRef.current.index === i) {
          continue;
        }

        // Gentle spring tether back to cluster anchor
        const kSpring = 0.012;
        b.vx += (b.anchorX - b.x) * kSpring;
        b.vy += (b.anchorY - b.y) * kSpring;

        // Cursor repulsion field (physics reaction on mouse movement)
        if (pointer.active) {
          const dx = b.x - pointer.x;
          const dy = b.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          const repelRadius = 155;
          if (distSq < repelRadius * repelRadius && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = ((repelRadius - dist) / repelRadius) * 2.65;
            b.vx += (dx / dist) * force;
            b.vy += (dy / dist) * force;
          }
        }

        // Pairwise elastic collision between skill nodes
        for (let j = i + 1; j < bodies.length; j++) {
          const other = bodies[j];
          const dx = other.x - b.x;
          const dy = other.y - b.y;
          const minDist = b.radius + other.radius + 10;
          const distSq = dx * dx + dy * dy;
          if (distSq < minDist * minDist && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const overlap = (minDist - dist) * 0.5;
            const nx = dx / dist;
            const ny = dy / dist;

            b.x -= nx * overlap * 0.5;
            b.y -= ny * overlap * 0.5;
            other.x += nx * overlap * 0.5;
            other.y += ny * overlap * 0.5;

            const push = 0.24;
            b.vx -= nx * push;
            b.vy -= ny * push;
            other.vx += nx * push;
            other.vy += ny * push;
          }
        }

        // Damping & integration
        b.vx *= 0.91;
        b.vy *= 0.91;
        b.x += b.vx;
        b.y += b.vy;

        // Wall bounds bounce
        const padX = b.radius + 16;
        const padY = b.radius + 14;
        if (b.x < padX) {
          b.x = padX;
          b.vx *= -0.7;
        } else if (b.x > width - padX) {
          b.x = width - padX;
          b.vx *= -0.7;
        }
        if (b.y < padY) {
          b.y = padY;
          b.vy *= -0.7;
        } else if (b.y > height - padY) {
          b.y = height - padY;
          b.vy *= -0.7;
        }
      }

      // Direct DOM transforms for 60fps zero-re-render motion
      for (const b of bodies) {
        const el = nodeElsRef.current[b.node.id];
        if (el) {
          el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0) translate(-50%, -50%)`;
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    const handleResize = () => {
      const width = container.clientWidth || 800;
      const height = container.clientHeight || 460;
      const groupedCounts: Record<string, number> = {};
      bodiesRef.current.forEach((b) => {
        const meta = GROUP_META[b.node.group];
        const idxInGroup = groupedCounts[b.node.group] || 0;
        groupedCounts[b.node.group] = idxInGroup + 1;
        const angle = (idxInGroup / 6) * Math.PI * 2;
        const spread = b.node.primary ? 42 : 76;
        b.anchorX = meta.anchorPct[0] * width + Math.cos(angle) * spread;
        b.anchorY = meta.anchorPct[1] * height + Math.sin(angle) * spread;
      });
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [mode, pulseCount]);

  const scatterImpulse = () => {
    for (const b of bodiesRef.current) {
      b.vx += (Math.random() - 0.5) * 28;
      b.vy += (Math.random() - 0.5) * 24;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pointerRef.current = { x, y, active: true };

    if (dragRef.current) {
      const body = bodiesRef.current[dragRef.current.index];
      if (body) {
        const nextX = x + dragRef.current.offsetX;
        const nextY = y + dragRef.current.offsetY;
        body.vx = (nextX - dragRef.current.lastX) * 0.65;
        body.vy = (nextY - dragRef.current.lastY) * 0.65;
        body.x = nextX;
        body.y = nextY;
        dragRef.current.lastX = nextX;
        dragRef.current.lastY = nextY;
      }
    }
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  return (
    <div className="surface-card overflow-hidden rounded-3xl">
      {/* Toolbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
            {mode === 'physics' ? 'Interactive Repulsion Field' : 'Structured Stack Matrix'}
          </span>
          <span className="text-xs text-[var(--text-muted)]">
            {mode === 'physics'
              ? 'Move cursor to repel · Drag & throw nodes · Click to inspect'
              : 'All 20 core backend, AI & infrastructure technologies'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {mode === 'physics' && (
            <>
              <button
                type="button"
                onClick={scatterImpulse}
                className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-pill)',
                }}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Pulse
              </button>
              <button
                type="button"
                onClick={() => setPulseCount((c) => c + 1)}
                className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-pill)',
                }}
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Reset
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => setMode((m) => (m === 'physics' ? 'matrix' : 'physics'))}
            className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition"
            style={{
              borderColor: 'var(--accent)',
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent)',
            }}
          >
            {mode === 'physics' ? (
              <>
                <LayoutGrid className="h-3.5 w-3.5" />
                Matrix View
              </>
            ) : (
              <>
                <Orbit className="h-3.5 w-3.5" />
                Physics Field
              </>
            )}
          </button>
        </div>
      </div>

      {mode === 'physics' ? (
        <div
          ref={containerRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => {
            pointerRef.current.active = false;
            dragRef.current = null;
          }}
          onPointerUp={handlePointerUp}
          className="architectural-grid relative h-[360px] w-full select-none overflow-hidden touch-pan-y sm:h-[420px]"
        >
          {/* Cluster labels */}
          {(Object.keys(GROUP_META) as SkillNode['group'][]).map((group) => {
            const meta = GROUP_META[group];
            return (
              <div
                key={group}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] opacity-60"
                style={{
                  left: `${meta.anchorPct[0] * 100}%`,
                  top: `${meta.anchorPct[1] * 100}%`,
                  borderColor: `${meta.color}44`,
                  color: meta.color,
                  backgroundColor: 'var(--bg-canvas)',
                }}
              >
                {group}
              </div>
            );
          })}

          {/* Physics-driven skill pills */}
          {SKILL_NODES.map((node, idx) => {
            const color = GROUP_META[node.group].color;
            const isSelected = selectedSkill.id === node.id;
            return (
              <button
                key={node.id}
                ref={(el) => {
                  nodeElsRef.current[node.id] = el;
                }}
                type="button"
                onPointerDown={(e) => {
                  const rect = containerRef.current?.getBoundingClientRect();
                  const body = bodiesRef.current[idx];
                  if (rect && body) {
                    const px = e.clientX - rect.left;
                    const py = e.clientY - rect.top;
                    dragRef.current = {
                      index: idx,
                      offsetX: body.x - px,
                      offsetY: body.y - py,
                      lastX: body.x,
                      lastY: body.y,
                    };
                  }
                  setSelectedSkill(node);
                }}
                onClick={() => setSelectedSkill(node)}
                style={{
                  borderColor: isSelected ? color : 'var(--border-strong)',
                  backgroundColor: isSelected ? `${color}22` : 'var(--bg-elevated)',
                  boxShadow: isSelected
                    ? `0 0 24px ${color}40`
                    : '0 8px 20px -10px rgba(0,0,0,0.45)',
                }}
                className={`absolute left-0 top-0 cursor-grab rounded-full border px-2.5 py-1.5 font-mono-tech text-[11px] font-medium backdrop-blur-md transition-colors active:cursor-grabbing sm:px-3.5 sm:py-2 sm:text-xs ${
                  node.primary ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                }`}
              >
                <span className="flex items-center gap-2 whitespace-nowrap">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  {node.label}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="grid gap-3 p-4 sm:grid-cols-2 sm:gap-4 sm:p-6 lg:grid-cols-4">
          {(Object.keys(GROUP_META) as SkillNode['group'][]).map((group) => {
            const color = GROUP_META[group].color;
            const items = SKILL_NODES.filter((s) => s.group === group);
            return (
              <div
                key={group}
                className="rounded-2xl border p-4"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
              >
                <div className="mb-3 flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  <h4 className="font-display text-sm font-semibold">{group}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedSkill(item)}
                      className="font-mono-tech rounded-lg border px-2.5 py-1 text-xs transition hover:border-[var(--accent)]"
                      style={{
                        borderColor:
                          selectedSkill.id === item.id ? color : 'var(--border-hairline)',
                        backgroundColor:
                          selectedSkill.id === item.id ? `${color}1f` : 'var(--bg-pill)',
                      }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Selected skill telemetry bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3.5"
        style={{
          borderColor: 'var(--border-hairline)',
          backgroundColor: 'var(--bg-elevated)',
        }}
      >
        <div className="flex items-center gap-3">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: GROUP_META[selectedSkill.group].color }}
          />
          <span className="font-display text-sm font-semibold">{selectedSkill.label}</span>
          <span className="font-mono-tech rounded-md px-2 py-0.5 text-[11px] text-[var(--text-muted)]" style={{ backgroundColor: 'var(--bg-pill)' }}>
            {selectedSkill.group}
          </span>
        </div>
        <p className="text-xs text-[var(--text-secondary)] sm:text-sm">
          {selectedSkill.description}
        </p>
      </div>
    </div>
  );
}
