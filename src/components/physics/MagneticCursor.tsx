import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

function isDesktopFinePointer(): boolean {
  if (typeof window === 'undefined') return false;
  const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const smallViewport = window.innerWidth < 768;
  const touchOnly = navigator.maxTouchPoints > 0 && !finePointer;
  return finePointer && !coarsePointer && !reducedMotion && !smallViewport && !touchOnly;
}

export function MagneticCursor() {
  const [enabled, setEnabled] = useState(isDesktopFinePointer);
  const [hoveringMagnetic, setHoveringMagnetic] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  // Outer reticle lags slightly with fluid spring physics
  const ringX = useSpring(mouseX, { stiffness: 280, damping: 26, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 280, damping: 26, mass: 0.5 });

  // Spotlight glow has heavier inertia
  const glowX = useSpring(mouseX, { stiffness: 90, damping: 24, mass: 1.1 });
  const glowY = useSpring(mouseY, { stiffness: 90, damping: 24, mass: 1.1 });

  useEffect(() => {
    const onResize = () => {
      setEnabled(isDesktopFinePointer());
    };
    const onTouchStart = () => {
      setEnabled(false);
      document.body.classList.remove('custom-cursor-active');
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('touchstart', onTouchStart, { passive: true });

    if (!enabled) {
      document.body.classList.remove('custom-cursor-active');
      return () => {
        window.removeEventListener('resize', onResize);
        window.removeEventListener('touchstart', onTouchStart);
      };
    }

    document.body.classList.add('custom-cursor-active');

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const isMagnetic = Boolean(
        target?.closest('[data-magnetic], a, button, [role="button"], input, textarea'),
      );
      setHoveringMagnetic(isMagnetic);
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => {
      mouseX.set(-300);
      mouseY.set(-300);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('resize', onResize);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="custom-cursor-layer">
      {/* Ambient cursor spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-10 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55"
        style={{
          x: glowX,
          y: glowY,
          background:
            'radial-gradient(circle, var(--accent-glow) 0%, transparent 66%)',
        }}
      />

      {/* Spring-lagged outer magnetic ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,border-color,background-color] duration-200"
        style={{
          x: ringX,
          y: ringY,
          width: hoveringMagnetic ? 44 : 28,
          height: hoveringMagnetic ? 44 : 28,
          borderColor: hoveringMagnetic ? 'var(--accent)' : 'var(--border-strong)',
          backgroundColor: hoveringMagnetic ? 'var(--accent-soft)' : 'transparent',
          scale: pressed ? 0.82 : 1,
        }}
      />

      {/* Crisp center dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[101] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          x: mouseX,
          y: mouseY,
          backgroundColor: 'var(--accent)',
          scale: pressed ? 1.6 : hoveringMagnetic ? 0.65 : 1,
        }}
      />
    </div>
  );
}
