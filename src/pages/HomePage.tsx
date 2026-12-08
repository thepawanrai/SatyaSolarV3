import { SeoMeta } from '../components/seo/SeoMeta';
import { HeroSection } from '../sections/home/HeroSection';
import { SolarMarquee } from '../sections/home/SolarMarquee';
import { CustomerSegmentsSection } from '../sections/home/CustomerSegmentsSection';
import { ElectricitySavingsSection } from '../sections/home/ElectricitySavingsSection';
import { WhyChooseSection } from '../sections/home/WhyChooseSection';
import { SolarSolutionsSection } from '../sections/home/SolarSolutionsSection';
import { IndustriesSection } from '../sections/home/IndustriesSection';
import { PmSuryaGharSection } from '../sections/home/PmSuryaGharSection';
import { InstallationProcessSection } from '../sections/home/InstallationProcessSection';
import { CalculatorIntroSection } from '../sections/home/CalculatorIntroSection';
import { PortfolioSection } from '../sections/home/PortfolioSection';
import { TestimonialsAndPartnersSection } from '../sections/home/TestimonialsAndPartnersSection';
import { FaqSection } from '../sections/home/FaqSection';
import { BlogAndFinalCtaSection } from '../sections/home/BlogAndFinalCtaSection';

export function HomePage() {
  return (
    <>
      <SeoMeta
        title="Satya Solar Solution - Powering a Greener Tomorrow | Solar Company in Lucknow"
        description="Customized residential, commercial, industrial, agricultural, and government solar panel installation in Lucknow, Uttar Pradesh by Satya Solar Solution."
        canonicalPath="/"
      />
      <HeroSection />
      <SolarMarquee />
      <ElectricitySavingsSection />
      <SolarSolutionsSection />
      <CustomerSegmentsSection />
      <WhyChooseSection />
      <IndustriesSection />
      <PmSuryaGharSection />
      <InstallationProcessSection />
      <CalculatorIntroSection />
      <PortfolioSection />
      <TestimonialsAndPartnersSection />
      <FaqSection />
      <BlogAndFinalCtaSection />
    </>
  );
}
