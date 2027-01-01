'use client';

import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

interface CustomCursorProps {
  enabled?: boolean;
}

export function CustomCursor({ enabled = true }: CustomCursorProps) {
  const isFinePointer = useMediaQuery('(pointer: fine) and (hover: hover)');
  const reducedMotion = useReducedMotionPref();
  const active = enabled && isFinePointer && !reducedMotion;

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const cursorScale = useMotionValue(1);
  const opacity = useMotionValue(0);

  const smoothX = useSpring(cursorX, { damping: 28, stiffness: 360, mass: 0.25 });
  const smoothY = useSpring(cursorY, { damping: 28, stiffness: 360, mass: 0.25 });
  const smoothScale = useSpring(cursorScale, { damping: 22, stiffness: 260 });
  const isVisibleRef = useRef(false);

  useEffect(() => {
    if (!active) return;

    const onMouseMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);

      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        opacity.set(1);
      }

      const target = event.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, [role="button"], input, select, textarea')
      );
      cursorScale.set(interactive ? 2.1 : 1);
    };

    const onMouseLeave = () => {
      isVisibleRef.current = false;
      opacity.set(0);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [active, cursorScale, cursorX, cursorY, opacity]);

  if (!active) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9998] -translate-x-1/2 -translate-y-1/2"
      style={{
        x: smoothX,
        y: smoothY,
        scale: smoothScale,
        opacity,
      }}
    >
      <div className="h-4 w-4 rounded-full border border-[#C5A66A]/75 bg-[#C5A66A]/15" />
    </motion.div>
  );
}
