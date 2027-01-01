'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { tokens } from '@/styles/tokens';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { cn } from '@/utils/cn';

interface ImageRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ImageReveal({ children, delay = 0, className }: ImageRevealProps) {
  const reducedMotion = useReducedMotionPref();

  if (reducedMotion) {
    return <div className={cn('overflow-hidden', className)}>{children}</div>;
  }

  return (
    <motion.div
      className={cn('overflow-hidden', className)}
      initial={{ clipPath: 'inset(8% 0% 8% 0%)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: tokens.animation.durations.slow,
        delay,
        ease: tokens.animation.easings.luxury,
      }}
    >
      <motion.div
        initial={{ scale: 1.06 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{
          duration: tokens.animation.durations.cinematic,
          delay,
          ease: tokens.animation.easings.luxury,
        }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
