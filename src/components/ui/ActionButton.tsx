import type { ReactNode } from 'react';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface ActionButtonProps {
  children: ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: ButtonVariant;
  className?: string;
}

export function ActionButton({
  children,
  variant = 'primary',
  className,
  ...rest
}: ActionButtonProps) {
  if (variant === 'primary') {
    return (
      <PrimaryButton className={className} {...rest}>
        {children}
      </PrimaryButton>
    );
  }

  return (
    <SecondaryButton
      className={cn(
        variant === 'ghost' && 'border-transparent px-3 text-[#C5A66A] hover:text-[#F1EEE8]',
        className
      )}
      {...rest}
    >
      {children}
    </SecondaryButton>
  );
}
