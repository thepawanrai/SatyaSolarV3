import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CUSTOMER_SEGMENTS } from '../../data/siteContent';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { SmartImage } from '../../components/ui/SmartImage';
import { Reveal } from '../../components/ui/Motion';

export function CustomerSegmentsSection() {
  return (
    <section className="py-16 lg:py-24 bg-white dark:bg-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            title="Solar Solutions Designed for Every Energy Need"
            subtitle="From independent residences in Lucknow to industrial plants and public infrastructure, we engineer systems matched to how you consume power."
          />
        </Reveal>

        <div className="mt-10 flex flex-wrap justify-center gap-6">
          {CUSTOMER_SEGMENTS.map((segment, index) => (
            <Reveal
              key={segment.id}
              delayMs={index * 75}
              className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] flex"
            >
              <article className="group h-full w-full bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700/70 rounded-[28px] overflow-hidden flex flex-col transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#FBD40B] hover:shadow-xl hover:shadow-slate-900/5">
                <div className="solor-image-shine aspect-[4/3] w-full bg-[#EAF5EE] dark:bg-[#1F2937]">
                  <SmartImage
                    src={segment.image}
                    alt={segment.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB] mb-2">
                    {segment.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1] mb-5 flex-1">
                    {segment.description}
                  </p>
                  <Link
                    to={segment.to}
                    className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700/60 text-sm font-bold text-[#217B3F] dark:text-[#63A838]"
                  >
                    <span>{segment.ctaLabel}</span>
                    <span className="w-8 h-8 rounded-full bg-[#EAF5EE] dark:bg-[#1F2937] group-hover:bg-[#FBD40B] text-[#164059] flex items-center justify-center transition-colors duration-300">
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
