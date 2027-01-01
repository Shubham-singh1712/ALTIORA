import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface SectionLabelProps {
  children: ReactNode;
  index?: string;
  className?: string;
}

export function SectionLabel({ children, index, className }: SectionLabelProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-3 font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.26em] text-[#C5A66A]',
        className
      )}
    >
      {index && <span className="text-[#8A857C]">{index}</span>}
      <span aria-hidden="true" className="h-px w-6 bg-[#C5A66A]/60" />
      <span>{children}</span>
    </div>
  );
}
