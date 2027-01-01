'use client';

import { useEffect } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BodyText } from '@/components/ui/Typography';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center bg-[#080808] py-20 text-[#F1EEE8]">
      <PageContainer size="wide">
        <div className="max-w-2xl space-y-6">
          <SectionLabel>Something Went Wrong</SectionLabel>
          <SectionHeading as="h1" size="lg" editorialAccent="Interrupted.">
            This Page Was
          </SectionHeading>
          <BodyText className="max-w-xl">
            Something unexpected stopped this page from loading properly. Please try again or return to the ALTIORA homepage.
          </BodyText>
          <div className="flex flex-wrap gap-4 pt-2">
            <PrimaryButton onClick={() => reset()}>Try Again</PrimaryButton>
            <SecondaryButton href="/">Back to Home</SecondaryButton>
          </div>
        </div>
      </PageContainer>
    </div>
  );
}
