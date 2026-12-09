import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';

interface PhysicsCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  tiltMax?: number;
  accentColor?: string;
}

export function PhysicsCard({
  children,
  className = '',
  onClick,
  accentColor,
}: PhysicsCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const smoothX = useSpring(normX, springConfig);
  const smoothY = useSpring(normY, springConfig);

  const glareLeft = useTransform(smoothX, [-0.5, 0.5], [10, 90]);
  const glareTop = useTransform(smoothY, [-0.5, 0.5], [10, 90]);

  const radialBg = useMotionTemplate`radial-gradient(380px circle at ${glareLeft}% ${glareTop}%, ${
    accentColor ? `${accentColor}24` : 'var(--glare-color)'
  }, transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    normX.set(xPct);
    normY.set(yPct);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    normX.set(0);
    normY.set(0);
  };

  return (
    <div
      ref={ref}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`surface-card relative h-full overflow-hidden rounded-2xl ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: radialBg,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
