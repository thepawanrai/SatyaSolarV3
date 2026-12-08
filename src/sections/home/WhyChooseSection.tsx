import { ArrowRight } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../../data/siteContent';
import { useConsultation } from '../../contexts/ConsultationContext';
import { FeatureCard } from '../../components/ui/Cards';
import { PrimaryButton } from '../../components/ui/Button';
import { CountUpMetric, Reveal } from '../../components/ui/Motion';

export function WhyChooseSection() {
  const { openConsultation } = useConsultation();

  return (
    <section className="py-12 sm:py-16 lg:py-24 overflow-x-clip bg-white dark:bg-[#1F2937] border-y border-slate-200/70 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Editorial Intro & Grounded Count-Up Indicators */}
          <Reveal direction="left" className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[1.14] tracking-tight text-[#164059] dark:text-[#F9FAFB]">
                Why Choose Satya Solar Solution
              </h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                Built on transparent site assessment, clean installation workmanship, and dependable
                local support in Lucknow.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-5 pt-4 border-t border-slate-200/80 dark:border-slate-700/80">
              <CountUpMetric target={5} suffix="+" label="Solar Sectors Covered" />
              <CountUpMetric target={3} label="Core System Topologies" />
              <CountUpMetric target={5} label="Step Verified Workflow" />
              <CountUpMetric target={25} suffix=" Yr" label="Module Design Horizon" />
            </div>

            <div className="pt-2">
              <PrimaryButton
                onClick={() => openConsultation('Site Assessment')}
                className="w-full sm:w-auto"
              >
                <span>Book a Free Site Assessment</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </PrimaryButton>
            </div>
          </Reveal>

          {/* Right 2-Column Engineering Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <Reveal key={item.number} delayMs={idx * 65}>
                <FeatureCard
                  number={item.number}
                  title={item.title}
                  description={item.description}
                  iconName={item.iconName}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
