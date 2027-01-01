import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface PrimaryButtonProps {
  children: ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

const primaryClasses =
  'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#C5A66A] bg-[#C5A66A] px-6 py-3 font-[family-name:var(--v2-font-display)] text-xs font-medium uppercase tracking-[0.18em] text-[#080808] transition-colors duration-300 hover:border-[#DFC793] hover:bg-[#DFC793] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A66A] disabled:cursor-not-allowed disabled:opacity-50';

export function PrimaryButton({
  children,
  href,
  external = false,
  onClick,
  type = 'button',
  disabled = false,
  className,
  ariaLabel,
}: PrimaryButtonProps) {
  const classes = cn(primaryClasses, className);

  if (href && external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={classes}
      >
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} aria-label={ariaLabel} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={classes}
    >
      {children}
    </button>
  );
}
