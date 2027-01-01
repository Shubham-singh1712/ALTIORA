import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/utils/cn';

interface EditorialLinkProps {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}

export function EditorialLink({ href, children, external = false, className }: EditorialLinkProps) {
  const classes = cn(
    'inline-flex items-center gap-1.5 text-xs font-[family-name:var(--v2-font-display)] uppercase tracking-[0.18em] text-[#C5A66A] border-b border-[#C5A66A]/40 pb-1 hover:text-[#F1EEE8] hover:border-[#F1EEE8]/60 transition-colors duration-300',
    className
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        <span>{children}</span>
        <ArrowUpRight size={13} aria-hidden="true" />
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      <span>{children}</span>
      <ArrowUpRight size={13} aria-hidden="true" />
    </Link>
  );
}
