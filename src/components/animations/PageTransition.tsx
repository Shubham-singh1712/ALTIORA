'use client';

import { useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { tokens } from '@/styles/tokens';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [initialPath] = useState(pathname);
  const reducedMotion = useReducedMotionPref();

  if (reducedMotion) {
    return <>{children}</>;
  }

  const isInitialRender = pathname === initialPath;

  return (
    <motion.div
      key={pathname}
      initial={isInitialRender ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: tokens.animation.durations.fast,
        ease: tokens.animation.easings.luxury,
      }}
    >
      {children}
    </motion.div>
  );
}
