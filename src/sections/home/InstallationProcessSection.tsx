import { INSTALLATION_PROCESS } from '../../data/siteContent';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/ui/Motion';

export function InstallationProcessSection() {
  return (
    <section className="py-16 lg:py-24 bg-white dark:bg-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            title="Our Solar Installation Process"
            subtitle="A predictable, documented journey from your first enquiry to long-term after-sales support."
            align="center"
          />
        </Reveal>

        <div className="relative mt-14">
          {/* Horizontal Step Connector Line on Desktop */}
          <div
            className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-[#FBD40B]/30 via-[#217B3F]/40 to-[#FBD40B]/30"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {INSTALLATION_PROCESS.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 85} className="relative">
                <div className="group h-full bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700/70 rounded-[24px] p-6 flex flex-col items-start lg:items-center lg:text-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#FBD40B] hover:shadow-lg hover:shadow-slate-900/5">
                  <div className="relative z-10 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#FBD40B] group-hover:bg-[#164059] text-[#111827] group-hover:text-[#FBD40B] font-mono-tabular text-base font-extrabold mb-5 shadow-sm transition-colors duration-300">
                    {item.step}
                  </div>
                  <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
