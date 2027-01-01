import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface TypographyProps {
  children: ReactNode;
  className?: string;
}

export function Eyebrow({ children, className }: TypographyProps) {
  return (
    <p
      className={cn(
        'font-[family-name:var(--v2-font-display)] text-xs uppercase tracking-[0.26em] text-[#C5A66A]',
        className
      )}
    >
      {children}
    </p>
  );
}

interface HeadingProps extends TypographyProps {
  as?: 'h1' | 'h2' | 'h3' | 'h4';
}

export function DisplayHeading({ children, as: Tag = 'h1', className }: HeadingProps) {
  return (
    <Tag
      className={cn(
        'font-[family-name:var(--v2-font-display)] text-3xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.025em] leading-[1.06] text-[#F1EEE8]',
        className
      )}
    >
      {children}
    </Tag>
  );
}

export function EditorialHeading({ children, as: Tag = 'h2', className }: HeadingProps) {
  return (
    <Tag
      className={cn(
        'font-[family-name:var(--v2-font-editorial)] text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.01em] leading-[1.1] text-[#F1EEE8]',
        className
      )}
    >
      {children}
    </Tag>
  );
}

export function BodyText({ children, className }: TypographyProps) {
  return (
    <p
      className={cn(
        'font-[family-name:var(--v2-font-sans)] text-base sm:text-lg leading-relaxed text-[#B8B3A8]',
        className
      )}
    >
      {children}
    </p>
  );
}
