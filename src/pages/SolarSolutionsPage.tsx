import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  BatteryCharging,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cpu,
  IndianRupee,
  PhoneCall,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { SOLAR_SOLUTIONS } from '../data/siteContent';
import { useConsultation } from '../contexts/ConsultationContext';
import { useSiteSettings } from '../contexts/SiteSettingsContext';
import { SeoMeta } from '../components/seo/SeoMeta';
import { PageBanner } from '../components/layout/PageBanner';
import { PrimaryButton, OutlineButton } from '../components/ui/Button';
import { SmartImage } from '../components/ui/SmartImage';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';

const SYSTEM_COMPARISON_ROWS = [
  {
    label: 'Utility Grid Connection Required',
    onGrid: 'Yes (mandatory)',
    offGrid: 'No (100% standalone)',
    hybrid: 'Yes (supports net metering)',
  },
  {
    label: 'Works During Grid Power Cuts',
    onGrid: 'No (auto-pauses for safety)',
    offGrid: 'Yes (24×7 autonomous)',
    hybrid: 'Yes (instant < 10–20 ms switch)',
  },
  {
    label: 'Battery Storage Bank',
    onGrid: 'Not required',
    offGrid: 'Mandatory (Tubular / LiFePO4)',
    hybrid: 'Included (Lithium / Tubular)',
  },
  {
    label: 'PM Surya Ghar Central Subsidy',
    onGrid: 'Eligible (up to ₹78,000)',
    offGrid: 'Not applicable',
    hybrid: 'Eligible if grid-tied with DCR panels',
  },
  {
    label: 'Upfront Cost & Payback',
    onGrid: 'Lowest cost · 3–4 yr payback',
    offGrid: 'Moderate cost · 4.5–6 yr payback',
    hybrid: 'Premium cost · 4–5.5 yr payback',
  },
  {
    label: 'Ongoing Maintenance',
    onGrid: 'Very low (panel cleaning)',
    offGrid: 'Low–Moderate (battery upkeep)',
    hybrid: 'Low (BMS / cleaning checks)',
  },
  {
    label: 'Best Suited Property',
    onGrid: 'City homes, offices, schools, factories',
    offGrid: 'Farms, rural homes, remote sites',
    hybrid: 'Hospitals, clinics, villas, IT workspaces',
  },
];

export function SolarSolutionsOverviewPage() {
  const { openConsultation } = useConsultation();

  return (
    <>
      <SeoMeta
        title="Solar Solutions - On-Grid, Off-Grid & Hybrid Systems"
        description="Compare On-Grid, Off-Grid, and Hybrid solar PV architectures engineered for homes, offices, farms, and industries in Lucknow."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Solar Solutions' }]}
        kicker="Technical Architectures"
        title="Solar Solutions"
        subtitle="Compare On-Grid, Off-Grid, and Hybrid solar PV systems aligned with your grid reliability, backup needs, and subsidy goals."
      />

      <section className="py-14 lg:py-20 bg-white dark:bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="space-y-10">
            {SOLAR_SOLUTIONS.map((sol) => (
              <article
                key={sol.slug}
                className="bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto min-h-[260px]">
                  <SmartImage
                    src={sol.image}
                    alt={sol.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-display text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                        {sol.title}
                      </h2>
                      <span className="text-xs font-bold text-[#217B3F] dark:text-[#63A838]">
                        {sol.upfrontCostTier}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                      {sol.description}
                    </p>
                    <p className="text-xs font-mono-tabular text-[#217B3F] dark:text-[#63A838] bg-[#EAF5EE] dark:bg-[#1F2937] px-3 py-2 rounded-lg">
                      Flow: {sol.architectureSummary}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                      <div className="p-3 rounded-xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700">
                        <span className="block font-bold text-[#164059] dark:text-[#F9FAFB]">
                          Outage Behavior
                        </span>
                        <span className="text-[#64748B] dark:text-[#CBD5E1]">
                          {sol.gridOutageBehavior}
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700">
                        <span className="block font-bold text-[#164059] dark:text-[#F9FAFB]">
                          Subsidy Status
                        </span>
                        <span className="text-[#64748B] dark:text-[#CBD5E1]">
                          {sol.subsidyStatus}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-700">
                    <span className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                      <strong className="text-[#164059] dark:text-white">Ideal for:</strong>{' '}
                      {sol.idealApplication}
                    </span>
                    <Link
                      to={`/solar-solutions/${sol.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#217B3F] dark:text-[#63A838] hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>View Complete Guide &amp; Specs</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Side-by-Side Comparison Matrix */}
          <div className="space-y-6 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-1.5">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  Compare On-Grid vs Off-Grid vs Hybrid Solar
                </h2>
                <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">
                  See how each system handles power cuts, net metering, battery storage, and central
                  subsidy eligibility at a glance.
                </p>
              </div>
              <PrimaryButton
                onClick={() => openConsultation('Compare Solar Systems')}
                className="w-full sm:w-auto"
              >
                Help Me Choose a System
              </PrimaryButton>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1F2937]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#102F42] text-white text-xs sm:text-sm">
                    <th className="py-3.5 px-4 font-bold">Feature / Parameter</th>
                    <th className="py-3.5 px-4 font-bold">On-Grid Solar</th>
                    <th className="py-3.5 px-4 font-bold">Off-Grid Solar</th>
                    <th className="py-3.5 px-4 font-bold">Hybrid Solar System</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700 text-xs sm:text-sm">
                  {SYSTEM_COMPARISON_ROWS.map((row) => (
                    <tr key={row.label} className="bg-white dark:bg-[#1F2937]">
                      <td className="py-3.5 px-4 font-bold text-[#164059] dark:text-[#F9FAFB]">
                        {row.label}
                      </td>
                      <td className="py-3.5 px-4 text-[#475569] dark:text-[#CBD5E1]">{row.onGrid}</td>
                      <td className="py-3.5 px-4 text-[#475569] dark:text-[#CBD5E1]">
                        {row.offGrid}
                      </td>
                      <td className="py-3.5 px-4 text-[#475569] dark:text-[#CBD5E1]">{row.hybrid}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function SolarSolutionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openConsultation } = useConsultation();
  const { settings, getPhoneHref, getWhatsappHref } = useSiteSettings();
  const solution = SOLAR_SOLUTIONS.find((s) => s.slug === slug) ?? SOLAR_SOLUTIONS[0];
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    setOpenFaqIdx(0);
  }, [solution.slug]);

  const specMetrics = [
    {
      icon: Zap,
      label: 'Grid Power Cut Behavior',
      value: solution.gridOutageBehavior,
    },
    {
      icon: BatteryCharging,
      label: 'Battery Storage',
      value: solution.batteryRequirement,
    },
    {
      icon: ShieldCheck,
      label: 'PM Surya Ghar Subsidy',
      value: solution.subsidyStatus,
    },
    {
      icon: Clock,
      label: 'Typical Payback Period',
      value: solution.typicalPayback,
    },
  ];

  return (
    <>
      <SeoMeta
        title={`${solution.title} in Lucknow`}
        description={`${solution.intro} Complete guide to how ${solution.title} works, battery requirements, net metering, and pricing in Lucknow.`}
      />
      <PageBanner
        breadcrumbs={[
          { label: 'Solar Solutions', to: '/solar-solutions' },
          { label: solution.shortName },
        ]}
        kicker="Solar Architecture"
        title={solution.title}
        subtitle={solution.intro}
      />

      {/* Section 1: Quick Switcher, Snapshot Specs & Core Architecture */}
      <section className="py-12 lg:py-18 bg-white dark:bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Quick Switcher Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              {SOLAR_SOLUTIONS.map((item) => {
                const active = item.slug === solution.slug;
                return (
                  <Link
                    key={item.slug}
                    to={`/solar-solutions/${item.slug}`}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold border transition-colors ${
                      active
                        ? 'bg-[#102F42] dark:bg-[#FBD40B] text-white dark:text-[#102F42] border-[#102F42] dark:border-[#FBD40B]'
                        : 'bg-white dark:bg-[#1F2937] text-[#164059] dark:text-[#CBD5E1] border-slate-200 dark:border-slate-700 hover:border-[#217B3F]'
                    }`}
                  >
                    {item.shortName}
                  </Link>
                );
              })}
            </div>

            <Link
              to="/solar-solutions"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#217B3F] dark:text-[#63A838] hover:underline"
            >
              <span>Compare All 3 Systems Side by Side</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 4 Snapshot Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {specMetrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <div
                  key={metric.label}
                  className="p-5 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 space-y-2"
                >
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#FBD40B]">
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{metric.label}</span>
                  </div>
                  <p className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB] leading-snug">
                    {metric.value}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Main 12-Col Overview + Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  How {solution.shortName} Works
                </h2>
                <p className="text-base leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                  {solution.description}
                </p>

                <div className="p-5 rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937] border border-[#217B3F]/20 dark:border-slate-700">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#63A838] mb-1">
                    Energy Flow Architecture
                  </p>
                  <p className="font-mono-tabular text-sm font-semibold text-[#164059] dark:text-[#F9FAFB]">
                    {solution.architectureSummary}
                  </p>
                </div>
              </div>

              {/* Step-by-Step Power Flow */}
              <div className="space-y-4">
                <h3 className="font-display text-xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  Step-by-Step Operation: Morning to Night
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {solution.stepByStepFlow.map((item) => (
                    <div
                      key={item.step}
                      className="p-5 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 space-y-2"
                    >
                      <span className="font-mono-tabular text-xs font-extrabold text-[#217B3F] dark:text-[#FBD40B]">
                        STEP {item.step}
                      </span>
                      <h4 className="text-sm sm:text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Advantages */}
              <div className="p-6 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 space-y-4">
                <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  Key Advantages of {solution.shortName}
                </h3>
                <ul className="space-y-3">
                  {solution.benefits.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-[#164059] dark:text-slate-200"
                    >
                      <Check
                        className="w-5 h-5 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Buyer Considerations */}
              <div className="p-6 rounded-2xl bg-white dark:bg-[#1F2937] border border-amber-300/70 dark:border-slate-700 space-y-3">
                <div className="flex items-center gap-2 text-[#164059] dark:text-[#FBD40B]">
                  <AlertCircle className="w-5 h-5 text-amber-600 dark:text-[#FBD40B] shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-base sm:text-lg font-extrabold">
                    Important Things to Know Before Buying
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {solution.considerations.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]"
                    >
                      <span className="text-amber-600 dark:text-[#FBD40B] font-bold mt-0.5">•</span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <PrimaryButton
                  onClick={() => openConsultation(solution.title)}
                  className="w-full sm:w-auto"
                >
                  Request Site Visit for {solution.shortName}
                </PrimaryButton>
                <OutlineButton
                  href={getWhatsappHref(
                    `Hello Satya Solar Solution, I would like to know more about ${solution.title}. Please assist me.`,
                  )}
                  className="w-full sm:w-auto"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#1FA855] shrink-0" />
                  <span>WhatsApp Our Solar Expert</span>
                </OutlineButton>
                <OutlineButton to="/calculators/solar-installation" className="w-full sm:w-auto">
                  <Calculator className="w-4 h-4 mr-1.5" aria-hidden="true" />
                  <span>Cost &amp; kW Calculator</span>
                </OutlineButton>
              </div>
            </div>

            {/* Right 5 Columns: Visual, Components, Best Suited Profiles & Desk */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1F2937]">
                <div className="aspect-[4/3]">
                  <SmartImage
                    src={solution.image}
                    alt={solution.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#164059] dark:text-[#F9FAFB]">
                    {solution.shortName}
                  </span>
                  <span className="font-bold text-[#217B3F] dark:text-[#63A838]">
                    {solution.upfrontCostTier}
                  </span>
                </div>
              </div>

              {/* Core Hardware Components */}
              <div className="p-6 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-4">
                <div className="flex items-center gap-2 text-[#164059] dark:text-[#F9FAFB]">
                  <Cpu className="w-5 h-5 text-[#217B3F] dark:text-[#FBD40B]" aria-hidden="true" />
                  <h3 className="font-display text-base sm:text-lg font-extrabold">
                    Core System Components
                  </h3>
                </div>
                <div className="space-y-3 divide-y divide-slate-100 dark:divide-slate-700">
                  {solution.coreComponents.map((comp) => (
                    <div key={comp.name} className="pt-3 first:pt-0 space-y-1">
                      <p className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB]">
                        {comp.name}
                      </p>
                      <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                        {comp.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Best Suited For */}
              <div className="p-6 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-3">
                <h3 className="font-display text-base sm:text-lg font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  Who Should Choose {solution.shortName}?
                </h3>
                <ul className="space-y-2.5">
                  {solution.bestSuitedFor.map((profile) => (
                    <li
                      key={profile}
                      className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{profile}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Engineering Desk Card */}
              <div className="p-6 rounded-2xl bg-[#102F42] text-white space-y-3">
                <h3 className="font-display text-lg font-extrabold text-[#FBD40B]">
                  Get a Tailored {solution.shortName} Quote
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-200">
                  Not sure if {solution.shortName} matches your home or business load? Call our
                  Lucknow desk or check monthly solar EMI options.
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <a
                    href={getPhoneHref()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FBD40B] text-[#102F42] font-bold text-xs sm:text-sm hover:bg-[#E5BE00] transition-colors font-mono-tabular"
                  >
                    <PhoneCall className="w-4 h-4" aria-hidden="true" />
                    <span>{settings.contactPhone}</span>
                  </a>
                  <Link
                    to="/finance"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white hover:text-[#FBD40B] transition-colors"
                  >
                    <IndianRupee className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Check Easy EMI Options</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Frequently Asked Questions & Related Systems */}
      <section className="py-12 lg:py-16 bg-white dark:bg-[#1F2937] border-t border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
              Common Questions About {solution.shortName}
            </h2>
            <div className="space-y-3">
              {solution.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full p-4 sm:p-5 text-left flex items-start justify-between gap-3 cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#64748B] dark:text-slate-300 shrink-0 mt-1 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen ? (
                      <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-slate-200/80 dark:border-slate-700/80 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                        {faq.a}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
              Explore Other Solar Architectures
            </h2>
            <div className="space-y-3">
              {SOLAR_SOLUTIONS.filter((s) => s.slug !== solution.slug).map((other) => (
                <Link
                  key={other.slug}
                  to={`/solar-solutions/${other.slug}`}
                  className="block p-5 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 hover:border-[#217B3F] dark:hover:border-[#FBD40B] transition-colors space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                      {other.title}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-[#217B3F] dark:text-[#FBD40B]" aria-hidden="true" />
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                    {other.intro}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
