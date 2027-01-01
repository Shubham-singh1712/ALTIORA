import { cn } from '@/utils/cn';

interface WebGLFallbackProps {
  label?: string;
  borderless?: boolean;
  className?: string;
}

export function WebGLFallback({
  label = 'ALTIORA 3D Canvas',
  borderless = false,
  className,
}: WebGLFallbackProps) {
  return (
    <div
      aria-label={label}
      className={cn(
        'relative flex h-full w-full items-center justify-center overflow-hidden bg-[#080808]',
        !borderless && 'rounded-2xl border border-[#F1EEE8]/10',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="h-56 w-56 rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #C5A66A 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="absolute h-40 w-40 rounded-full border border-[#C5A66A]/25"
      />
      <div
        aria-hidden="true"
        className="absolute h-28 w-28 rotate-45 border border-[#F1EEE8]/15"
      />
      <span className="sr-only">{label}</span>
    </div>
  );
}
