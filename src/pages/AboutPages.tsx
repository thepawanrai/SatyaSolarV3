import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building,
  Calendar,
  Compass,
  ExternalLink,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Sun,
  Target,
  Wrench,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { GENERATED_ASSETS } from '../data/siteContent';
import { useConsultation } from '../contexts/ConsultationContext';
import { SeoMeta } from '../components/seo/SeoMeta';
import { PageBanner } from '../components/layout/PageBanner';
import { PrimaryButton, OutlineButton } from '../components/ui/Button';
import { SmartImage } from '../components/ui/SmartImage';

const CORE_VALUES = [
  {
    title: 'Honesty & Transparency',
    description:
      'Clear kW sizing, realistic power expectations, and itemized proposals without exaggerated claims or hidden costs.',
    icon: ShieldCheck,
  },
  {
    title: 'Engineering Precision',
    description:
      'Thoughtful site evaluation, sturdy galvanized structures, compliant wiring, and safety-first commissioning on every roof.',
    icon: Wrench,
  },
  {
    title: 'Customer-First Accountability',
    description:
      'Direct communication with our Lucknow team from initial survey and net-metering paperwork to long-term support.',
    icon: HeartHandshake,
  },
  {
    title: 'Forward-Looking Innovation',
    description:
      'Adopting modern Mono-PERC, TOPCon, and hybrid storage architectures ready for evolving Indian energy needs.',
    icon: Sun,
  },
];

export function AboutPage() {
  const { openConsultation } = useConsultation();

  return (
    <>
      <SeoMeta
        title={`About ${BRAND_CONFIG.brandName} - Story, Mission, Vision, Purpose & Values`}
        description="Discover the story of Satya Solar Solution, established in 2024 in Lucknow with a clear purpose, mission, vision, and values for smarter solar and clean energy."
      />
      <PageBanner
        breadcrumbs={[{ label: 'About' }]}
        kicker={`Established ${BRAND_CONFIG.establishedYear}`}
        title={`About ${BRAND_CONFIG.brandName}`}
        subtitle="Built in 2024 with a clear purpose - delivering honest engineering, reliable clean power, and customer-centric solar infrastructure across Lucknow and Uttar Pradesh."
      />

      {/* ABOUT STORY */}
      <section className="py-14 lg:py-20 bg-white dark:bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#164059]/90 dark:text-[#CBD5E1]">
            <p className="text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#63A838]">
              Our Story
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#164059] dark:text-[#F9FAFB] leading-tight">
              Founded in {BRAND_CONFIG.establishedYear} With a Clear Vision for Smarter Solar
            </h2>
            <p>
              <strong className="text-[#164059] dark:text-white">{BRAND_CONFIG.brandName}</strong>{' '}
              was established in{' '}
              <strong className="text-[#164059] dark:text-white">
                {BRAND_CONFIG.establishedYear}
              </strong>{' '}
              in Lucknow, Uttar Pradesh by{' '}
              <strong className="text-[#164059] dark:text-white">
                {BRAND_CONFIG.founder.name}
              </strong>{' '}
              after recognizing a straightforward gap in the rooftop solar market: families and
              businesses wanted clean electricity, yet often struggled to find clear technical
              advice, transparent system proposals, and dependable post-installation care.
            </p>
            <p>
              Anchored in the guiding principle of{' '}
              <strong className="text-[#217B3F] dark:text-[#FDE45C]">
                "Satya Apnao, Bijli Bachao"
              </strong>
              , our story began with a commitment to treat every rooftop - whether a residential home,
              commercial office, manufacturing unit, hospital, school, or farm - with rigorous
              engineering discipline and genuine accountability.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <PrimaryButton onClick={() => openConsultation('Residential Solar')} className="w-full sm:w-auto">
                <span>Schedule a Free Site Visit</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </PrimaryButton>
              <OutlineButton to="/about/company-profile" className="w-full sm:w-auto">
                <span>View Company Profile</span>
              </OutlineButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[28px] overflow-hidden border border-slate-200/80 dark:border-slate-700 shadow-sm aspect-[4/3] bg-[#EAF5EE] dark:bg-[#1F2937]">
              <SmartImage
                src={GENERATED_ASSETS.heroSolarRooftop}
                alt="Satya Solar Solution clean rooftop solar installation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PURPOSE, MISSION & VISION */}
      <section className="py-14 lg:py-20 bg-white dark:bg-[#1F2937] border-y border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#63A838] mb-2">
              Direction & Commitment
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
              Our Purpose, Mission & Vision
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Purpose */}
            <article className="bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700 rounded-[24px] p-7 space-y-4">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#EAF5EE] dark:bg-[#1F2937] text-[#217B3F] dark:text-[#63A838]">
                <Compass className="w-6 h-6" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">Our Purpose</h3>
              <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                To empower households, enterprises, farms, and institutions across Lucknow and Uttar
                Pradesh with clean solar electricity that lowers dependence on conventional grid power
                and builds lasting energy resilience.
              </p>
            </article>

            {/* Mission */}
            <article className="bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700 rounded-[24px] p-7 space-y-4">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#FFF9DC] dark:bg-[#1F2937] text-[#164059] dark:text-[#FBD40B]">
                <Target className="w-6 h-6" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">Our Mission</h3>
              <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                To design and execute reliable On-Grid, Off-Grid, and Hybrid solar systems backed by
                honest sizing, quality tier-one hardware, net-metering assistance, and prompt local
                maintenance support.
              </p>
            </article>

            {/* Vision */}
            <article className="bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700 rounded-[24px] p-7 space-y-4">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#EAF5EE] dark:bg-[#1F2937] text-[#217B3F] dark:text-[#63A838]">
                <Eye className="w-6 h-6" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">Our Vision</h3>
              <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                {BRAND_CONFIG.futureVision}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-14 lg:py-20 bg-white dark:bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#63A838] mb-2">
              What Guides Us
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
              Our Core Values
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#64748B] dark:text-[#CBD5E1]">
              Every site assessment, installation, and service visit reflects these foundational
              commitments.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <article
                  key={val.title}
                  className="bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700 rounded-[22px] p-6 space-y-3"
                >
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 text-[#217B3F] dark:text-[#FBD40B]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                    {val.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                    {val.description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Quick Links to Subpages */}
          <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm font-semibold text-[#164059] dark:text-[#F9FAFB]">
              Explore more about {BRAND_CONFIG.brandName}:
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm font-bold">
              <Link
                to="/about/company-profile"
                className="inline-flex items-center gap-1 text-[#217B3F] dark:text-[#63A838] hover:underline"
              >
                <span>Company Profile</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/about/leadership-team"
                className="inline-flex items-center gap-1 text-[#217B3F] dark:text-[#63A838] hover:underline"
              >
                <span>Leadership Team</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/about/awards"
                className="inline-flex items-center gap-1 text-[#217B3F] dark:text-[#63A838] hover:underline"
              >
                <span>Awards</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/anand-yadav"
                className="inline-flex items-center gap-1 text-[#164059] dark:text-[#FBD40B] hover:underline"
              >
                <span>Digital Card</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function CompanyProfilePage() {
  const { openConsultation } = useConsultation();

  return (
    <>
      <SeoMeta
        title="Company Profile - Solar Company in Lucknow"
        description="Learn about Satya Solar Solution, established in 2024 in Lucknow, Uttar Pradesh with a vision for smarter solar and renewable energy infrastructure."
      />
      <PageBanner
        breadcrumbs={[{ label: 'About', to: '/about' }, { label: 'Company Profile' }]}
        kicker={`Company Profile - Est. ${BRAND_CONFIG.establishedYear}`}
        title={`Company Profile`}
        subtitle={`${BRAND_CONFIG.brandName} - ${BRAND_CONFIG.positioning}`}
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6 text-base leading-relaxed text-[#164059]/90 dark:text-[#CBD5E1]">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF5EE] dark:bg-[#1F2937] border border-[#217B3F]/20 px-4 py-1.5 text-xs font-bold text-[#217B3F] dark:text-[#FDE45C]">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Established in {BRAND_CONFIG.establishedYear} with a Vision</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#164059] dark:text-[#F9FAFB]">
              Engineering Clean Energy Foundations for Uttar Pradesh
            </h2>
            <p>
              <strong className="text-[#164059] dark:text-white">{BRAND_CONFIG.brandName}</strong>{' '}
              was established in{' '}
              <strong className="text-[#164059] dark:text-white">
                {BRAND_CONFIG.establishedYear}
              </strong>{' '}
              with a clear vision: making reliable, engineering-led solar energy accessible and
              transparent for every rooftop. Headquartered in Lucknow, Uttar Pradesh and founded by{' '}
              <strong className="text-[#164059] dark:text-white">
                {BRAND_CONFIG.founder.name}
              </strong>
              , the company serves residential, commercial, industrial, agricultural, and government
              solar requirements.
            </p>
            <p>{BRAND_CONFIG.futureVision}</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700">
                <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] mb-1">
                  Established
                </p>
                <p className="text-lg font-extrabold text-[#164059] dark:text-[#F9FAFB] font-mono-tabular">
                  {BRAND_CONFIG.establishedYear}
                </p>
                <p className="text-xs text-[#64748B] dark:text-[#CBD5E1] mt-0.5">
                  Built with a vision
                </p>
              </div>
              <div className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700">
                <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] mb-1">
                  Core Industry Focus
                </p>
                <p className="text-sm font-semibold text-[#164059] dark:text-[#F9FAFB]">
                  {BRAND_CONFIG.industryScope.join(' · ')}
                </p>
              </div>
              <div className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700">
                <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] mb-1">
                  Registered Office
                </p>
                <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">
                  {BRAND_CONFIG.office.line1}, {BRAND_CONFIG.office.line2}, {BRAND_CONFIG.office.city} - {BRAND_CONFIG.office.pin}
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <PrimaryButton onClick={() => openConsultation('Residential Solar')} className="w-full sm:w-auto">
                Schedule a Site Consultation
              </PrimaryButton>
              <OutlineButton to="/about" className="w-full sm:w-auto">
                Read Mission, Vision & Values
              </OutlineButton>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
              <SmartImage
                src={GENERATED_ASSETS.heroSolarRooftop}
                alt="Modern rooftop solar project overview"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937] border border-[#217B3F]/20 dark:border-slate-700 space-y-3">
              <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                Explore More About Us
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline"
                  >
                    <span>About - Story, Mission, Vision & Values</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about/leadership-team"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline"
                  >
                    <span>Leadership Team - {BRAND_CONFIG.founder.name}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about/awards"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline"
                  >
                    <span>Awards & Recognition</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/anand-yadav"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline"
                  >
                    <span>Digital Visiting Card - {BRAND_CONFIG.founder.name}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function LeadershipTeamPage() {
  return (
    <>
      <SeoMeta
        title="Leadership Team - Anand Yadav"
        description="Meet Anand Yadav, Founder, Chairman & Managing Director (CMD), and Chief Executive Officer (CEO) of Satya Solar Solution in Lucknow."
      />
      <PageBanner
        breadcrumbs={[{ label: 'About', to: '/about' }, { label: 'Leadership Team' }]}
        kicker="Executive Leadership"
        title="Leadership Team"
        subtitle="Guided by accountability, engineering rigor, and long-term clean energy stewardship."
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
            {/* Executive Portrait */}
            <div className="md:col-span-5 bg-white dark:bg-[#1F2937] aspect-[3/4] md:aspect-auto md:min-h-[380px] border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-700 overflow-hidden">
              <SmartImage
                src={GENERATED_ASSETS.founderPortrait}
                alt={`${BRAND_CONFIG.founder.name} - Founder, CMD & CEO of ${BRAND_CONFIG.brandName}`}
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Verified Details Only */}
            <div className="md:col-span-7 p-8 flex flex-col justify-center space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] mb-1">
                  {BRAND_CONFIG.brandName} · Est. {BRAND_CONFIG.establishedYear}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  {BRAND_CONFIG.founder.name}
                </h2>
              </div>

              <ul className="space-y-1.5 text-sm font-semibold text-[#164059] dark:text-[#FDE45C]">
                {BRAND_CONFIG.founder.designations.map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>

              <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                Leading {BRAND_CONFIG.brandName} in {BRAND_CONFIG.market} since{' '}
                {BRAND_CONFIG.establishedYear}, focusing on transparent solar engineering across
                residential, commercial, industrial, agricultural, and government infrastructure while
                building a scalable foundation for broader new-energy expansion.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <PrimaryButton to="/anand-yadav" className="w-full sm:w-auto">
                  Open Digital Visiting Card
                </PrimaryButton>
                <OutlineButton to="/contact" className="w-full sm:w-auto">
                  Contact Office
                </OutlineButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

interface MediaAwardRecord {
  _id: string;
  title: string;
  entryType: string;
  sourceOrIssuer?: string;
  publishedDate?: string;
  summary?: string;
  linkUrl?: string;
}

export function MediaAwardsPage() {
  const [items, setItems] = useState<MediaAwardRecord[]>([]);

  useEffect(() => {
    fetch('/api/v1/media-awards')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.items)) setItems(d.items);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <SeoMeta
        title="Awards & Recognition - Satya Solar Solution"
        description="Verified awards, recognitions, certifications, and official company updates from Satya Solar Solution in Lucknow, Uttar Pradesh."
      />
      <PageBanner
        breadcrumbs={[{ label: 'About', to: '/about' }, { label: 'Awards' }]}
        kicker="Recognition & Milestones"
        title="Awards"
        subtitle="Verified industry recognitions, certifications, and official milestones from Satya Solar Solution."
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {items.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {items.map((item) => (
                <article
                  key={item._id}
                  className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-2.5"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-[#217B3F] dark:text-[#63A838]">
                    <span>{item.entryType}</span>
                    {item.publishedDate ? <span>{item.publishedDate}</span> : null}
                  </div>
                  <h2 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB]">
                    {item.title}
                  </h2>
                  {item.sourceOrIssuer ? (
                    <p className="text-xs font-semibold text-[#64748B] dark:text-[#CBD5E1]">
                      Source / Issuer: {item.sourceOrIssuer}
                    </p>
                  ) : null}
                  {item.summary ? (
                    <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">{item.summary}</p>
                  ) : null}
                  {item.linkUrl ? (
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline"
                    >
                      <span>View Source</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-8 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-3">
                <Award className="w-7 h-7 text-[#FBD40B]" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                  Verified Awards & Certifications
                </h2>
                <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                  In keeping with our commitment to strict factual accuracy, no unverified awards or
                  claims are displayed. Verified recognitions and certifications published from our
                  Awards Admin repository will appear here automatically.
                </p>
              </div>
              <div className="p-8 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-3">
                <Building className="w-7 h-7 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                  Company Press & Updates
                </h2>
                <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                  Official updates, technical milestones, and solar energy announcements from{' '}
                  <strong className="text-[#164059] dark:text-white">{BRAND_CONFIG.brandName}</strong>{' '}
                  across Lucknow and Uttar Pradesh will appear in this repository.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
