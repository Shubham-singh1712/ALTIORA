'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { tokens } from '@/styles/tokens';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'none';

interface RevealWrapperProps {
  children: ReactNode;
  direction?: RevealDirection;
  distance?: number;
  delay?: number;
  duration?: number;
  className?: string;
}

export function RevealWrapper({
  children,
  direction = 'up',
  distance = 24,
  delay = 0,
  duration = tokens.animation.durations.base,
  className,
}: RevealWrapperProps) {
  const reducedMotion = useReducedMotionPref();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset = {
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  }[direction];

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration,
        delay,
        ease: tokens.animation.easings.luxury,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
