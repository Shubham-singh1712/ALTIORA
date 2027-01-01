import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface SectionHeadingProps {
  children: ReactNode;
  editorialAccent?: string;
  as?: 'h1' | 'h2' | 'h3';
  size?: 'hero' | 'lg' | 'md';
  className?: string;
}

const sizeClasses = {
  hero: 'text-[clamp(2.5rem,6vw,5.25rem)] leading-[1.03] tracking-[-0.03em]',
  lg: 'text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.07] tracking-[-0.025em]',
  md: 'text-[clamp(1.65rem,3vw,2.75rem)] leading-[1.1] tracking-[-0.02em]',
};

export function SectionHeading({
  children,
  editorialAccent,
  as: Tag = 'h2',
  size = 'lg',
  className,
}: SectionHeadingProps) {
  return (
    <Tag
      className={cn(
        'font-[family-name:var(--v2-font-display)] font-medium text-[#F1EEE8]',
        sizeClasses[size],
        className
      )}
    >
      {children}
      {editorialAccent && (
        <>
          {' '}
          <span className="font-[family-name:var(--v2-font-editorial)] font-normal italic text-[#C5A66A]">
            {editorialAccent}
          </span>
        </>
      )}
    </Tag>
  );
}
