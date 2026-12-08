import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, HelpCircle } from 'lucide-react';
import { GENERAL_FAQS } from '../../data/siteContent';
import { useConsultation } from '../../contexts/ConsultationContext';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { PrimaryButton } from '../../components/ui/Button';
import { Reveal } from '../../components/ui/Motion';

interface FaqEntry {
  _id?: string;
  question: string;
  answer: string;
  category?: string;
}

export function FaqSection() {
  const { openConsultation } = useConsultation();
  const [faqs, setFaqs] = useState<FaqEntry[]>(GENERAL_FAQS);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    fetch('/api/v1/faqs')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.items) && data.items.length > 0) {
          setFaqs(data.items.slice(0, 8));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section
      id="faqs"
      className="py-12 sm:py-16 lg:py-24 overflow-x-clip bg-white dark:bg-[#1F2937] border-t border-slate-200/70 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Heading & Direct Support Card */}
          <Reveal direction="left" className="lg:col-span-5 space-y-6">
            <SectionHeading
              title="Frequently Asked Questions"
              subtitle="Everything homeowners, businesses, and institutions in Lucknow ask before switching to solar energy."
            />

            <div className="p-6 rounded-[24px] bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-4">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937] text-[#217B3F] dark:text-[#63A838] flex items-center justify-center shrink-0">
                  <HelpCircle className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB]">
                    Have a question about your rooftop or electricity bill?
                  </h3>
                  <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1] mt-1">
                    Speak directly with our Lucknow solar engineering team for a site-specific assessment.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <PrimaryButton
                  onClick={() => openConsultation('Solar Consultation')}
                  className="text-xs px-4 py-2.5 min-h-[40px] w-full sm:w-auto"
                >
                  Book Free Site Visit
                </PrimaryButton>
                <Link
                  to="/faqs"
                  className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-xs font-bold text-[#217B3F] dark:text-[#63A838] hover:underline py-2 sm:py-0"
                >
                  <span>View All FAQs</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Right Interactive FAQ Accordion */}
          <Reveal
            direction="right"
            className="lg:col-span-7 bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700 rounded-[28px] p-6 sm:p-8 shadow-sm"
          >
            <div className="divide-y divide-slate-200/80 dark:divide-slate-700">
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={faq._id || faq.question} className="py-4 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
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
