import { Calculator, CheckCircle2 } from 'lucide-react';
import { GENERATED_ASSETS } from '../../data/siteContent';
import { PrimaryButton, OutlineButton } from '../../components/ui/Button';
import { SmartImage } from '../../components/ui/SmartImage';
import { ImageReveal, Reveal } from '../../components/ui/Motion';

const KEY_PILLARS = [
  'Load-matched kW system sizing tailored to actual utility bills',
  'Net-metering guidance and UP utility coordination support',
  'Weather-resilient galvanized mounting with neat rooftop cabling',
];

export function ElectricitySavingsSection() {
  return (
    <section
      id="solar-savings-about"
      className="py-12 sm:py-16 lg:py-24 overflow-x-clip bg-white dark:bg-[#111827] border-b border-slate-100 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-14 items-center">
          {/* Left: Solor-style Dual Overlapping Architectural Visual Collage */}
          <div className="lg:col-span-6 relative pb-0 sm:pb-14">
            <ImageReveal className="rounded-[28px] lg:rounded-[34px] border border-slate-200/80 dark:border-slate-700/80 shadow-sm aspect-[4/3] bg-[#EAF5EE] dark:bg-[#1F2937]">
              <SmartImage
                src={GENERATED_ASSETS.residentialSolar}
                alt="High-efficiency residential rooftop solar panels installed cleanly in sunlight"
                className="w-full h-full object-cover"
              />
            </ImageReveal>

            {/* Overlapping Secondary Solar Hardware Image */}
            <div className="hidden sm:block absolute -bottom-2 right-4 lg:-right-4 w-56 md:w-64 rounded-[24px] overflow-hidden border-4 border-white dark:border-[#111827] shadow-xl bg-white dark:bg-[#263244]">
              <div className="aspect-[4/3]">
                <SmartImage
                  src={GENERATED_ASSETS.solutionSolarSystem}
                  alt="Modern solar inverter and battery storage system"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Editorial Copy & Solar Savings Calculator Trigger */}
          <Reveal direction="right" className="lg:col-span-6">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[1.14] tracking-tight text-[#164059] dark:text-[#F9FAFB]">
              Reduce Your Electricity Bill to ₹0.
            </h2>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
              Discover how solar energy can cut your monthly power expenses and help your home,
              office, or factory transition toward dependable clean energy.
            </p>

            <ul className="mt-6 space-y-3">
              {KEY_PILLARS.map((pillar) => (
                <li
                  key={pillar}
                  className="flex items-start gap-3 text-sm sm:text-base font-medium text-[#164059] dark:text-slate-200"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <PrimaryButton href="#solar-calculator-intro" className="w-full sm:w-auto">
                <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Calculate Your Solar Savings</span>
              </PrimaryButton>
              <OutlineButton to="/about/company-profile" className="w-full sm:w-auto">
                <span>About Satya Solar Solution</span>
              </OutlineButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
