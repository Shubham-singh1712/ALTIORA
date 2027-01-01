import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type ContainerSize = 'narrow' | 'content' | 'default' | 'wide';

interface PageContainerProps {
  children: ReactNode;
  size?: ContainerSize;
  className?: string;
}

const sizeClasses: Record<ContainerSize, string> = {
  narrow: 'max-w-[768px]',
  content: 'max-w-[1080px]',
  default: 'max-w-[1280px]',
  wide: 'max-w-[1440px]',
};

export function PageContainer({ children, size = 'default', className }: PageContainerProps) {
  return (
    <div className={cn('mx-auto w-full px-5 sm:px-8 lg:px-12', sizeClasses[size], className)}>
      {children}
    </div>
  );
}
