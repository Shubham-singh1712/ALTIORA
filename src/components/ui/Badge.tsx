import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type BadgeTone = 'gold' | 'ivory' | 'graphite';

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  gold: 'border-[#C5A66A]/40 bg-[#C5A66A]/10 text-[#DFC793]',
  ivory: 'border-[#F1EEE8]/20 bg-[#F1EEE8]/5 text-[#F1EEE8]',
  graphite: 'border-[#F1EEE8]/12 bg-[#222222]/80 text-[#B8B3A8]',
};

export function Badge({ children, tone = 'ivory', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-[family-name:var(--v2-font-display)] uppercase tracking-[0.16em]',
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
