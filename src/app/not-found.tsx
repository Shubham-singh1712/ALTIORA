import { PageShell } from '@/components/layout/PageShell';
import { PageContainer } from '@/components/layout/PageContainer';
import { Section } from '@/components/ui/Section';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BodyText } from '@/components/ui/Typography';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';

export default function NotFound() {
  return (
    <PageShell>
      <Section spacing="compact" surface="obsidian">
        <PageContainer size="wide">
          <div className="max-w-2xl space-y-6 py-8">
            <SectionLabel index="404">Page Not Found</SectionLabel>
            <SectionHeading as="h1" size="lg" editorialAccent="Be Found.">
              This Page Could Not
            </SectionHeading>
            <BodyText className="max-w-xl">
              The link you opened may have moved or no longer exists. Return to the homepage or browse our services and work.
            </BodyText>
            <div className="flex flex-wrap gap-4 pt-2">
              <PrimaryButton href="/">Back to Home</PrimaryButton>
              <SecondaryButton href="/work">See Our Work</SecondaryButton>
              <SecondaryButton href="/contact">Contact Us</SecondaryButton>
            </div>
          </div>
        </PageContainer>
      </Section>
    </PageShell>
  );
}
