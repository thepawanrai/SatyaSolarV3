import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { INDUSTRIES } from '../../data/siteContent';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/ui/Motion';

export function IndustriesSection() {
  return (
    <section className="py-16 lg:py-24 bg-white dark:bg-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              title="Industries We Serve"
              subtitle="Dedicated solar system planning tailored to operational hours, roof structures, and tariff structures across seven key sectors."
            />
            <Link
              to="/industries"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#217B3F] dark:text-[#63A838] hover:underline whitespace-nowrap shrink-0"
            >
              <span>View All Industries</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INDUSTRIES.map((ind, idx) => (
            <Reveal
              key={ind.slug}
              delayMs={idx * 60}
              className={idx === 6 ? 'sm:col-span-2 lg:col-span-2' : ''}
            >
              <Link
                to={`/industries/${ind.slug}`}
                className="group h-full p-6 rounded-[24px] bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700/70 hover:bg-[#102F42] dark:hover:bg-[#102F42] hover:border-[#102F42] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono-tabular text-xs font-bold text-[#217B3F] dark:text-[#63A838] group-hover:text-[#FDE45C] transition-colors">
                      0{idx + 1}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-white border border-slate-200 dark:border-slate-700 dark:bg-[#1F2937] group-hover:bg-[#FBD40B] group-hover:border-[#FBD40B] text-[#164059] flex items-center justify-center transition-colors duration-300">
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB] group-hover:text-white transition-colors">
                    {ind.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1] group-hover:text-slate-300 transition-colors">
                    {ind.summary}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#164059] dark:text-[#FBD40B] group-hover:text-[#FBD40B] transition-colors">
                  <span>Sector Details</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
