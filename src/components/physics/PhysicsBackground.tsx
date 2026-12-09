import { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface LogoSpec {
  id: string;
  color: string;
  svgInner: string;
}

const TECH_LOGOS: LogoSpec[] = [
  {
    id: 'python',
    color: '#3776AB',
    svgInner: `<path d="M12 2c-2.8 0-4 1.2-4 3.5V8h4v1H6.5C4.2 9 3 10.5 3 13s1.2 4 3.5 4H8v-2.2c0-1.9 1.3-3.3 3.3-3.3h4.2c1.4 0 2.5-1.1 2.5-2.5V5.5C18 3.2 16.2 2 12 2Z"/><path d="M12 22c2.8 0 4-1.2 4-3.5V16h-4v-1h5.5c2.3 0 3.5-1.5 3.5-4s-1.2-4-3.5-4H16v2.2c0 1.9-1.3 3.3-3.3 3.3H8.5C7.1 12.5 6 13.6 6 15v3.5C6 20.8 7.8 22 12 22Z"/><circle cx="10" cy="5.5" r="0.9" fill="COLOR"/><circle cx="14" cy="18.5" r="0.9" fill="COLOR"/>`,
  },
  {
    id: 'go',
    color: '#00ADD8',
    svgInner: `<path d="M10.5 8.5A4 4 0 1 0 11 14H8.5"/><ellipse cx="17" cy="11.5" rx="3.2" ry="3.5"/><path d="M2 10h3M1.5 13h3.5"/>`,
  },
  {
    id: 'rust',
    color: '#F74C00',
    svgInner: `<circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/><path d="M9.5 15V9h3.2a2 2 0 0 1 0 4H9.5m2.8 0 2.2 2"/>`,
  },
  {
    id: 'docker',
    color: '#2496ED',
    svgInner: `<path d="M3 13h15.5c1.5 0 2.8-.8 3.3-2.2-.8-.5-1.9-.5-2.6.1-.2-1-.9-1.9-1.8-2.4-.6.9-.6 2.1 0 3"/><path d="M3 13c0 4 3 7 8 7 4.7 0 8.5-2.6 9.8-7"/><path d="M6 10h2.5v2.5H6zM9.5 10H12v2.5H9.5zM13 10h2.5v2.5H13zM9.5 6.5H12V9H9.5zM13 6.5h2.5V9H13z"/>`,
  },
  {
    id: 'nginx',
    color: '#009639',
    svgInner: `<path d="M12 2.5 20 7v10l-8 4.5L4 17V7z"/><path d="M9 15.5v-7l6 7v-7"/>`,
  },
  {
    id: 'aws',
    color: '#FF9900',
    svgInner: `<path d="M4.5 13.5 6.2 8l1.7 5.5M5 12h2.4"/><path d="M10 8l1 5.5 1.2-4 1.2 4L14.5 8"/><path d="M19.5 9.2a1.7 1.7 0 0 0-2.8.8c0 1.4 3 1 3 2.5a1.8 1.8 0 0 1-3.1.8"/><path d="M4 17.5c4.5 2.5 11.5 2.5 16 0m0 0-2-.5m2 .5-1 1.7"/>`,
  },
  {
    id: 'fastapi',
    color: '#05998B',
    svgInner: `<circle cx="12" cy="12" r="9"/><path d="M13 6.5 8.5 13h3.5l-1 4.5 4.5-6.5H12z"/>`,
  },
  {
    id: 'postgres',
    color: '#336791',
    svgInner: `<ellipse cx="12" cy="7" rx="7" ry="3"/><path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7"/><path d="M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>`,
  },
  {
    id: 'redis',
    color: '#DC382D',
    svgInner: `<path d="m12 4 8 4-8 4-8-4z"/><path d="m4 12 8 4 8-4"/><path d="m4 16 8 4 8-4"/>`,
  },
  {
    id: 'langgraph',
    color: '#34D399',
    svgInner: `<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="7" r="2.5"/><circle cx="18" cy="17" r="2.5"/><path d="M8.3 11 15.7 8M8.3 13 15.7 16M18 9.5v5"/>`,
  },
];

function createLogoSprite(spec: LogoSpec, size: number, dpr: number): HTMLCanvasElement {
  const off = document.createElement('canvas');
  off.width = size * dpr;
  off.height = size * dpr;
  const ctx = off.getContext('2d');
  if (!ctx) return off;

  const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${spec.color}" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${spec.svgInner.replaceAll('COLOR', spec.color)}</svg>`;
  const img = new Image();
  img.onload = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.drawImage(img, 0, 0, size, size);
  };
  img.src = `data:image/svg+xml;utf8,${encodeURIComponent(svgStr)}`;
  return off;
}

export function PhysicsBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const baseDrawSize = 22;
    const sprites = TECH_LOGOS.map((spec) => createLogoSprite(spec, 36, dpr));

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let docH = Math.max(document.documentElement.scrollHeight, vh * 3);

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      docH = Math.max(document.documentElement.scrollHeight, vh);
      canvas.width = vw * dpr;
      canvas.height = vh * dpr;
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
    };
    resize();

    const isMobile = vw < 768;
    // Balanced density: ~308 floating logos across the page on desktop (~144 on mobile)
    const cols = isMobile ? 8 : 14;
    const rows = isMobile ? 18 : 22;
    const total = cols * rows;

    const x = new Float32Array(total);
    const y = new Float32Array(total);
    const vx = new Float32Array(total);
    const vy = new Float32Array(total);
    const anchorX = new Float32Array(total);
    const anchorY = new Float32Array(total);
    const rot = new Float32Array(total);
    const vRot = new Float32Array(total);
    const baseRot = new Float32Array(total);
    const phase = new Float32Array(total);
    const logoIdx = new Uint8Array(total);

    const layoutAnchors = () => {
      docH = Math.max(document.documentElement.scrollHeight, vh);
      let idx = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const jx = (((idx * 37) % 10) - 5) * 0.0022;
          const jy = (((idx * 53) % 10) - 5) * 0.0018;
          const ax = Math.min(0.985, Math.max(0.015, (c + 0.5) / cols + jx)) * vw;
          const ay = Math.min(0.99, Math.max(0.01, (r + 0.5) / rows + jy)) * docH;
          anchorX[idx] = ax;
          anchorY[idx] = ay;
          if (x[idx] === 0 && y[idx] === 0) {
            x[idx] = ax;
            y[idx] = ay;
          }
          idx++;
        }
      }
    };

    for (let i = 0; i < total; i++) {
      logoIdx[i] = (i * 3 + Math.floor(i / cols) * 7) % TECH_LOGOS.length;
      baseRot[i] = (((i % 7) - 3) * 7 * Math.PI) / 180;
      rot[i] = baseRot[i];
      phase[i] = i * 0.43;
    }
    layoutAnchors();

    const resizeObserver = new ResizeObserver(layoutAnchors);
    resizeObserver.observe(document.body);

    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };
    let lastClientX = 0;
    let lastClientY = 0;

    const onMove = (e: MouseEvent) => {
      pointer.vx = Math.max(-24, Math.min(24, (e.clientX - lastClientX) * 0.28));
      pointer.vy = Math.max(-24, Math.min(24, (e.clientY - lastClientY) * 0.28));
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      pointer.x = e.clientX;
      pointer.y = e.clientY + window.scrollY;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    const onResize = () => {
      resize();
      layoutAnchors();
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    const baseAlpha = theme === 'dark' ? 0.24 : 0.26;
    let rafId = 0;
    let t = 0;

    const tick = () => {
      t += 0.016;
      const scrollY = window.scrollY;
      const minVisY = scrollY - 80;
      const maxVisY = scrollY + vh + 80;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);

      for (let i = 0; i < total; i++) {
        // Fast cull for offscreen particles unless currently displaced
        const ay = anchorY[i];
        const isVisibleBand = ay >= minVisY - 140 && ay <= maxVisY + 140;
        if (!isVisibleBand && Math.abs(vx[i]) < 0.05 && Math.abs(vy[i]) < 0.05) {
          continue;
        }

        const tx = anchorX[i] + Math.sin(t + phase[i]) * 10;
        const ty = ay + Math.cos(t * 0.85 + phase[i]) * 9;

        vx[i] += (tx - x[i]) * 0.022;
        vy[i] += (ty - y[i]) * 0.022;

        let proximity = 0;
        if (pointer.active) {
          const dx = x[i] - pointer.x;
          const dy = y[i] - pointer.y;
          const distSq = dx * dx + dy * dy;
          const radius = 185;
          if (distSq < radius * radius && distSq > 1) {
            const dist = Math.sqrt(distSq);
            proximity = (radius - dist) / radius;
            const force = proximity * 3.6;
            vx[i] += (dx / dist) * force + pointer.vx * 0.055;
            vy[i] += (dy / dist) * force + pointer.vy * 0.055;
            vRot[i] += (dx > 0 ? 1 : -1) * proximity * 0.022;
          }
        }

        vx[i] *= 0.88;
        vy[i] *= 0.88;
        vRot[i] = vRot[i] * 0.88 + (baseRot[i] - rot[i]) * 0.03;

        x[i] += vx[i];
        y[i] += vy[i];
        rot[i] += vRot[i];

        const screenY = y[i] - scrollY;
        if (screenY < -40 || screenY > vh + 40) continue;

        const scale = 0.85 + proximity * 0.55;
        const drawSize = baseDrawSize * scale;
        const sprite = sprites[logoIdx[i]];

        ctx.save();
        ctx.globalAlpha = Math.min(0.92, baseAlpha + proximity * 0.72);
        ctx.translate(x[i], screenY);
        ctx.rotate(rot[i]);
        ctx.drawImage(sprite, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
