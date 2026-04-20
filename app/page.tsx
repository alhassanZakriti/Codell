import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import CorePillarsSection from '@/components/sections/CorePillarsSection';
import ValuePropositionSection from '@/components/sections/ValuePropositionSection';
import ProcessSection from '@/components/sections/ProcessSection';
import CTASection from '@/components/sections/CTASection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <CorePillarsSection />
      <ValuePropositionSection />
      <ProcessSection />
      <CTASection />
    </>
  );
}
