import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cpu,
  Gauge,
  IndianRupee,
  PhoneCall,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { INDUSTRIES } from '../data/siteContent';
import { useConsultation } from '../contexts/ConsultationContext';
import { useSiteSettings } from '../contexts/SiteSettingsContext';
import { SeoMeta } from '../components/seo/SeoMeta';
import { PageBanner } from '../components/layout/PageBanner';
import { IndustryCard } from '../components/ui/Cards';
import { PrimaryButton, OutlineButton } from '../components/ui/Button';
import { SmartImage } from '../components/ui/SmartImage';

const SECTOR_EXECUTION_STEPS = [
  {
    step: '01',
    title: 'Load Audit & Shadow Mapping',
    desc: 'Review of 12-month UPPCL/MVVNL bills, sanctioned load, roof strength, and shading geometry.',
  },
  {
    step: '02',
    title: 'Custom Structural & Electrical Design',
    desc: 'Selection of RCC pergola, flush rail, or non-penetrating tin-shed clamps with SLDs and protection.',
  },
  {
    step: '03',
    title: 'DISCOM, Subsidy & Safety Coordination',
    desc: 'End-to-end UPPCL net-metering, PM Surya Ghar DBT (residential), or CEIG documentation.',
  },
  {
    step: '04',
    title: 'Commissioning & Preventive O&M',
    desc: 'Synchronization testing, mobile app monitoring setup, and scheduled preventive cleaning plans.',
  },
];

export function IndustriesOverviewPage() {
  const { openConsultation } = useConsultation();

  return (
    <>
      <SeoMeta
        title="Industries We Serve - Solar Energy Across Sectors in Lucknow"
        description="Solar energy solutions for manufacturing, housing, hospitals, educational institutions, hotels, commercial buildings, and government PSUs."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Industries' }]}
        kicker="All Industries"
        title="Industries We Serve"
        subtitle="Sector-specific solar photovoltaic engineering built around daytime demand profiles, structural safety, and Uttar Pradesh utility regulations."
      />

      <section className="py-14 lg:py-20 bg-white dark:bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((industry) => (
              <IndustryCard
                key={industry.slug}
                name={industry.name}
                summary={industry.summary}
                image={industry.image}
                to={`/industries/${industry.slug}`}
              />
            ))}
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                Need Help Sizing a Plant for Your Facility?
              </h2>
              <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                Share your latest UPPCL / MVVNL electricity bill and roof dimensions. Our Lucknow
                engineering team calculates exact kW sizing, roof mounting layout, net-metering
                eligibility, and payback before you invest.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <PrimaryButton
                onClick={() => openConsultation('Industry Solar Site Survey')}
                className="w-full sm:w-auto"
              >
                Book Free Site Audit
              </PrimaryButton>
              <OutlineButton to="/calculators/solar-installation" className="w-full sm:w-auto">
                Open Cost Calculator
              </OutlineButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function IndustryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openConsultation } = useConsultation();
  const { settings, getPhoneHref } = useSiteSettings();
  const industry = INDUSTRIES.find((item) => item.slug === slug) ?? INDUSTRIES[0];
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    setOpenFaqIdx(0);
  }, [industry.slug]);

  const snapshotMetrics = [
    {
      icon: Gauge,
      label: 'Typical System Size',
      value: industry.typicalCapacity,
    },
    {
      icon: Cpu,
      label: 'Recommended Architecture',
      value: industry.recommendedSystem,
    },
    {
      icon: IndianRupee,
      label: 'Estimated Payback',
      value: industry.typicalPayback,
    },
    {
      icon: Clock,
      label: 'Peak Demand Match',
      value: industry.peakLoadWindow,
    },
  ];

  return (
    <>
      <SeoMeta
        title={`${industry.name} Solar Solutions in Lucknow`}
        description={`${industry.summary} Tailored solar engineering, sizing, and net-metering support for ${industry.name} by Satya Solar Solution in Lucknow, Uttar Pradesh.`}
      />
      <PageBanner
        breadcrumbs={[
          { label: 'Industries', to: '/industries' },
          { label: industry.name },
        ]}
        kicker="Industry Solution"
        title={`Solar for ${industry.name}`}
        subtitle={industry.summary}
      />

      {/* Section 1: Sector Snapshot & Main Engineering Overview */}
      <section className="py-12 lg:py-18 bg-white dark:bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* At-a-Glance Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {snapshotMetrics.map((metric) => {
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
                  <p className="text-sm sm:text-base font-bold text-[#164059] dark:text-[#F9FAFB] leading-snug">
                    {metric.value}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left 7 Cols: Challenges, Approach, Benefits & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-2.5">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  Typical Sector Power Challenges
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                  {industry.challenges}
                </p>
              </div>

              <div className="p-6 sm:p-7 rounded-2xl bg-[#EAF5EE] dark:bg-[#1F2937] border border-[#217B3F]/20 dark:border-slate-700 space-y-2.5">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  Satya Solar Solution Engineering Approach
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#164059]/90 dark:text-[#CBD5E1]">
                  {industry.solarApproach}
                </p>
              </div>

              <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 space-y-4">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  Key Advantages for {industry.name}
                </h2>
                <ul className="space-y-3">
                  {industry.keyBenefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#164059] dark:text-[#CBD5E1]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1">
                <PrimaryButton
                  onClick={() => openConsultation(`Solar for ${industry.name}`)}
                  className="w-full sm:w-auto"
                >
                  Discuss {industry.name} Solar Project
                </PrimaryButton>
                <OutlineButton to="/calculators/solar-installation" className="w-full sm:w-auto">
                  <Calculator className="w-4 h-4 mr-1.5" aria-hidden="true" />
                  <span>Estimate Plant Size &amp; Cost</span>
                </OutlineButton>
                <OutlineButton to="/finance" className="w-full sm:w-auto">
                  <span>Explore Solar Finance</span>
                </OutlineButton>
              </div>
            </div>

            {/* Right 5 Cols: Image, Technical Deliverables & Direct Desk Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1F2937]">
                <div className="aspect-[4/3]">
                  <SmartImage
                    src={industry.image}
                    alt={`${industry.name} rooftop solar installation`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#CBD5E1]">
                  <span className="font-semibold text-[#164059] dark:text-[#F9FAFB]">
                    Lucknow &amp; Uttar Pradesh Deployment
                  </span>
                  <span className="font-mono-tabular font-semibold text-[#217B3F] dark:text-[#63A838]">
                    {industry.typicalCapacity}
                  </span>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-4">
                <div className="flex items-center gap-2 text-[#164059] dark:text-[#F9FAFB]">
                  <ShieldCheck className="w-5 h-5 text-[#217B3F] dark:text-[#FBD40B]" aria-hidden="true" />
                  <h2 className="font-display text-base sm:text-lg font-extrabold">
                    Technical &amp; Safety Deliverables
                  </h2>
                </div>
                <ul className="space-y-2.5">
                  {industry.engineeringHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]"
                    >
                      <Wrench
                        className="w-3.5 h-3.5 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-[#102F42] text-white space-y-3">
                <h2 className="font-display text-lg font-extrabold text-[#FBD40B]">
                  Speak with Our Engineering Desk
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-200">
                  Planning a rooftop or captive solar project for {industry.name.toLowerCase()}? Get
                  a practical load feasibility check and site survey in Lucknow &amp; nearby UP
                  districts.
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-4">
                  <a
                    href={getPhoneHref()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FBD40B] text-[#102F42] font-bold text-xs sm:text-sm hover:bg-[#E5BE00] transition-colors font-mono-tabular"
                  >
                    <PhoneCall className="w-4 h-4" aria-hidden="true" />
                    <span>{settings.contactPhone}</span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white hover:text-[#FBD40B] transition-colors"
                  >
                    <span>Send Project Inquiry</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Applications Across This Sector */}
      <section className="py-12 lg:py-16 bg-white dark:bg-[#1F2937] border-t border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#FBD40B]">
              <Building2 className="w-4 h-4" aria-hidden="true" />
              <span>Sector Applications</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
              Ideal Deployments Across {industry.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {industry.applications.map((app, idx) => (
              <div
                key={app.title}
                className="p-6 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-2.5"
              >
                <span className="font-mono-tabular text-xs font-extrabold text-[#217B3F] dark:text-[#FBD40B]">
                  0{idx + 1}
                </span>
                <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                  {app.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                  {app.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Execution Process, FAQs & Other Sectors */}
      <section className="py-12 lg:py-16 bg-white dark:bg-[#111827] border-t border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* 4-Step Execution Workflow */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
              How We Execute Your {industry.name} Project
            </h2>
            <div className="space-y-3.5">
              {SECTOR_EXECUTION_STEPS.map((st) => (
                <div
                  key={st.step}
                  className="p-4 sm:p-5 rounded-xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 flex items-start gap-4"
                >
                  <span className="font-mono-tabular text-sm font-extrabold text-[#217B3F] dark:text-[#FBD40B] shrink-0 pt-0.5">
                    {st.step}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-sm sm:text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                      {st.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                      {st.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sector FAQs & Other Industries */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {industry.faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={faq.q}
                      className="rounded-xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 overflow-hidden"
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

            <div className="p-6 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB]">
                  Other Sectors We Serve
                </h3>
                <Link
                  to="/industries"
                  className="text-xs font-bold text-[#217B3F] dark:text-[#63A838] hover:underline"
                >
                  View All Industries
                </Link>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-xs sm:text-sm font-semibold">
                {INDUSTRIES.filter((i) => i.slug !== industry.slug).map((other) => (
                  <Link
                    key={other.slug}
                    to={`/industries/${other.slug}`}
                    className="text-[#217B3F] dark:text-[#63A838] hover:underline"
                  >
                    {other.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
