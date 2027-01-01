import { PageShell } from '@/components/layout/PageShell';
import { HomeHero } from '@/components/hero/HomeHero';
import { StudioManifestoSection } from '@/components/sections/home/StudioManifestoSection';
import { CapabilitiesSection } from '@/components/sections/home/CapabilitiesSection';
import { SelectedWorkSection } from '@/components/sections/home/SelectedWorkSection';
import { IndustriesBandSection } from '@/components/sections/home/IndustriesBandSection';
import { ClosingEnquirySection } from '@/components/sections/home/ClosingEnquirySection';

export default function HomePage() {
  return (
    <PageShell>
      <HomeHero />
      <StudioManifestoSection />
      <CapabilitiesSection />
      <SelectedWorkSection />
      <IndustriesBandSection />
      <ClosingEnquirySection />
    </PageShell>
  );
}
