import type { ReactNode } from 'react';
import { Navigation } from '@/components/navigation/Navigation';
import { Footer } from '@/components/layout/Footer';
import { MotionProvider } from '@/components/animations/MotionProvider';
import { PageTransition } from '@/components/animations/PageTransition';
import { CustomCursor } from '@/components/animations/CustomCursor';

interface PageShellProps {
  children: ReactNode;
  enableCursor?: boolean;
}

export function PageShell({ children, enableCursor = true }: PageShellProps) {
  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col bg-[#080808] text-[#F1EEE8]">
        <CustomCursor enabled={enableCursor} />
        <Navigation />
        <main className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
