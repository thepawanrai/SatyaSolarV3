import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PM_SURYA_GHAR_FAQS } from '../../data/siteContent';
import { useConsultation } from '../../contexts/ConsultationContext';
import { PrimaryButton, OutlineButton } from '../../components/ui/Button';
import { Reveal } from '../../components/ui/Motion';

export function PmSuryaGharSection() {
  const { openConsultation } = useConsultation();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="py-12 sm:py-16 lg:py-24 overflow-x-clip bg-white dark:bg-[#1F2937] border-y border-slate-200/70 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Scheme Overview */}
          <Reveal direction="left" className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold leading-[1.15] tracking-tight text-[#164059] dark:text-[#F9FAFB]">
              PM Surya Ghar 2.0 2027
              <span className="block">Bring Solar Home.</span>
            </h2>
            <p className="text-base leading-relaxed text-[#164059]/85 dark:text-[#CBD5E1]">
              Stay ahead with the Government of India’s PM Surya Ghar: Muft Bijli Yojana and
              upcoming 2027 residential rooftop roadmap. Satya Solar Solution guides Lucknow
              households from eligibility checks and national portal registration to net-metered
              commissioning.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700 rounded-[22px] p-5">
                <h3 className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB] mb-1.5">
                  2027 Eligibility & Readiness
                </h3>
                <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                  Applicable to residential homeowners holding a valid domestic electricity
                  connection and unshaded roof space, subject to official MNRE and DISCOM rules.
                </p>
              </div>
              <div className="bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700 rounded-[22px] p-5">
                <h3 className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB] mb-1.5">
                  Portal & Subsidy Guidance
                </h3>
                <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                  Subsidy slabs and release schedules are governed strictly by official central
                  portal norms. We assist with site surveys, documentation, and DISCOM inspection.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3.5">
              <PrimaryButton
                onClick={() => openConsultation('PM Surya Ghar 2.0 2027')}
                className="w-full sm:w-auto"
              >
                Get Assistance with PM Surya Ghar 2.0
              </PrimaryButton>
              <OutlineButton to="/pm-surya-ghar-yojana" className="w-full sm:w-auto">
                View Full 2027 Guide
              </OutlineButton>
            </div>
          </Reveal>

          {/* Right Smoothly Animated Interactive FAQs */}
          <Reveal
            direction="right"
            className="lg:col-span-6 bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700 rounded-[28px] p-6 sm:p-8 shadow-sm"
          >
            <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB] mb-5">
              PM Surya Ghar 2.0 (2027) - Key Questions
            </h3>
            <div className="divide-y divide-slate-200/80 dark:divide-slate-700">
              {PM_SURYA_GHAR_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left text-sm sm:text-base font-semibold text-[#164059] dark:text-[#F9FAFB] cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                          isOpen
                            ? 'bg-[#FBD40B] text-[#111827]'
                            : 'bg-white border border-slate-200 dark:border-slate-700 dark:bg-[#1F2937] text-[#64748B]'
                        }`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? 'grid-rows-[1fr] opacity-100 mt-2.5' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
