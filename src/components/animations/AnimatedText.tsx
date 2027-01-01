'use client';

import { motion } from 'framer-motion';
import { tokens } from '@/styles/tokens';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { cn } from '@/utils/cn';

interface AnimatedTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  delay?: number;
  stagger?: number;
  className?: string;
}

export function AnimatedText({
  text,
  as: Tag = 'p',
  delay = 0,
  stagger = 0.03,
  className,
}: AnimatedTextProps) {
  const reducedMotion = useReducedMotionPref();
  const words = text.split(' ');

  if (reducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={cn('block', className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex flex-wrap gap-x-[0.26em]">
        {words.map((word, index) => (
          <span key={`${word}-${index}`} className="inline-block overflow-hidden py-[0.08em] -my-[0.08em]">
            <motion.span
              className="inline-block"
              initial={{ y: '105%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: tokens.animation.durations.base,
                delay: delay + index * stagger,
                ease: tokens.animation.easings.luxury,
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
