import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type SectionSpacing = 'compact' | 'default' | 'cinematic';
type SectionSurface = 'obsidian' | 'elevated' | 'graphite';

interface SectionProps {
  children: ReactNode;
  id?: string;
  spacing?: SectionSpacing;
  surface?: SectionSurface;
  bordered?: boolean;
  className?: string;
}

const spacingClasses: Record<SectionSpacing, string> = {
  compact: 'py-16 md:py-24',
  default: 'py-20 md:py-28 lg:py-32',
  cinematic: 'py-24 md:py-36 lg:py-44',
};

const surfaceClasses: Record<SectionSurface, string> = {
  obsidian: 'bg-[#080808] text-[#F1EEE8]',
  elevated: 'bg-[#101010] text-[#F1EEE8]',
  graphite: 'bg-[#222222] text-[#F1EEE8]',
};

export function Section({
  children,
  id,
  spacing = 'default',
  surface = 'obsidian',
  bordered = false,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative overflow-hidden',
        spacingClasses[spacing],
        surfaceClasses[surface],
        bordered && 'border-t border-[#F1EEE8]/10',
        className
      )}
    >
      {children}
    </section>
  );
}
