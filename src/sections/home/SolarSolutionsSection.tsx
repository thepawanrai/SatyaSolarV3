import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SOLAR_SOLUTIONS } from '../../data/siteContent';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { SmartImage } from '../../components/ui/SmartImage';
import { Reveal } from '../../components/ui/Motion';

export function SolarSolutionsSection() {
  return (
    <section className="py-16 lg:py-24 bg-white dark:bg-[#1F2937] border-y border-slate-200/70 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            title="Solar Energy Architectures"
            subtitle="Choose between grid-synchronized savings, autonomous off-grid reliability, or hybrid battery backup."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-7">
          {SOLAR_SOLUTIONS.map((sol, idx) => (
            <Reveal key={sol.slug} delayMs={idx * 90}>
              <article className="group h-full bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700/70 rounded-[28px] overflow-hidden flex flex-col transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#FBD40B] hover:shadow-xl hover:shadow-slate-900/5">
                <div className="solor-image-shine aspect-[4/3] w-full bg-[#EAF5EE] dark:bg-[#111827] relative">
                  <SmartImage
                    src={sol.image}
                    alt={sol.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#102F42]/50 via-transparent to-transparent opacity-60 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB] mb-2.5">
                    {sol.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1] mb-5">
                    {sol.intro}
                  </p>

                  <div className="pt-4 mt-auto border-t border-slate-100 dark:border-slate-700/70 space-y-3">
                    <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                      <span className="font-semibold text-[#164059] dark:text-[#F9FAFB]">
                        Ideal Application:{' '}
                      </span>
                      {sol.idealApplication}
                    </p>
                    <Link
                      to={`/solar-solutions/${sol.slug}`}
                      className="flex items-center justify-between text-sm font-bold text-[#164059] dark:text-[#FBD40B]"
                    >
                      <span>Explore More</span>
                      <span className="w-9 h-9 rounded-full bg-white border border-slate-200 dark:border-slate-700 dark:bg-[#1F2937] group-hover:bg-[#FBD40B] group-hover:border-[#FBD40B] text-[#164059] flex items-center justify-center transition-colors duration-300">
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45"
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
