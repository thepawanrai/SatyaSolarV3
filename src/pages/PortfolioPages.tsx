import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Camera,
  CheckCircle2,
  Landmark,
  MapPin,
  ShieldCheck,
  Sun,
  Users,
  Video,
} from 'lucide-react';
import {
  BRAND_COLLABORATORS,
  FINANCE_PARTNERS,
  GENERATED_ASSETS,
  INSTITUTIONAL_PARTNERS,
  PORTFOLIO_TEMPLATES,
  TESTIMONIAL_TEMPLATES,
  WORKING_PARTNERS,
} from '../data/siteContent';
import { useConsultation } from '../contexts/ConsultationContext';
import { SeoMeta } from '../components/seo/SeoMeta';
import { PageBanner } from '../components/layout/PageBanner';
import { TestimonialCard } from '../components/ui/Cards';
import { Modal } from '../components/ui/Modal';
import { PrimaryButton, OutlineButton } from '../components/ui/Button';
import { SmartImage } from '../components/ui/SmartImage';

const PORTFOLIO_CATEGORIES = [
  'All',
  'Residential',
  'Commercial',
  'Industrial',
  'Agricultural',
  'Institutional',
  'Government',
] as const;

export function PortfolioListingPage() {
  const [filter, setFilter] = useState<(typeof PORTFOLIO_CATEGORIES)[number]>('All');
  const [remoteItems, setRemoteItems] = useState<
    Array<{
      _id: string;
      slug: string;
      title: string;
      category: string;
      location: string;
      systemType: string;
      systemCapacityKw?: string;
      description?: string;
      images?: string[];
    }>
  >([]);

  useEffect(() => {
    fetch('/api/v1/portfolio')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.items)) setRemoteItems(d.items);
      })
      .catch(() => {});
  }, []);

  const hasVerifiedRemote = remoteItems.length > 0;
  const items = hasVerifiedRemote
    ? filter === 'All'
      ? remoteItems
      : remoteItems.filter((item) => item.category === filter)
    : filter === 'All'
      ? PORTFOLIO_TEMPLATES
      : PORTFOLIO_TEMPLATES.filter((item) => item.category === filter);

  return (
    <>
      <SeoMeta
        title="Solar Project Portfolio"
        description="Explore verified solar projects and category-organized installation showcases across Lucknow and Uttar Pradesh."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Portfolio' }]}
        kicker="Project Repository"
        title="Solar Portfolio"
        subtitle={
          hasVerifiedRemote
            ? 'Verified solar installations completed by Satya Solar Solution.'
            : 'Category-organized showcase templates prepared for verified project case studies across Lucknow and Uttar Pradesh.'
        }
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200 dark:border-slate-700 dark:bg-[#1F2937] rounded-xl w-full sm:w-fit max-w-full mb-8">
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  filter === cat
                    ? 'bg-[#102F42] text-white dark:bg-[#FBD40B] dark:text-[#102F42] shadow-xs'
                    : 'text-[#64748B] dark:text-[#CBD5E1] hover:text-[#164059] dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((project) => {
              const slugOrId = 'slug' in project ? project.slug : project.id;
              const img =
                'images' in project && project.images?.[0]
                  ? project.images[0]
                  : 'image' in project
                    ? project.image
                    : GENERATED_ASSETS.heroSolarRooftop;
              const note =
                'description' in project && project.description
                  ? project.description
                  : 'statusNote' in project
                    ? project.statusNote
                    : '';

              return (
                <article
                  key={slugOrId}
                  className="bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#EAF5EE] dark:bg-[#1F2937]">
                    <SmartImage src={img} alt={project.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h2 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB] mb-2">
                      {project.title}
                    </h2>
                    <p className="text-xs text-[#64748B] dark:text-[#CBD5E1] flex items-center gap-1.5 mb-3">
                      <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{project.location}</span>
                    </p>
                    <p className="text-sm text-[#64748B] dark:text-[#CBD5E1] mb-4 flex-1">{note}</p>
                    <Link
                      to={`/portfolio/${slugOrId}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#164059] dark:text-[#FBD40B] hover:underline"
                    >
                      <span>View Project Details</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export function PortfolioDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { openConsultation } = useConsultation();
  const fallback = PORTFOLIO_TEMPLATES.find((p) => p.id === id) ?? PORTFOLIO_TEMPLATES[0];
  const [project, setProject] = useState<{
    title: string;
    category: string;
    location: string;
    systemType: string;
    systemCapacityKw?: string;
    completionDate?: string;
    description: string;
    image: string;
  }>({
    title: fallback.title,
    category: fallback.category,
    location: fallback.location,
    systemType: fallback.systemType,
    description: fallback.statusNote,
    image: fallback.image,
  });

  useEffect(() => {
    if (!id) return;
    fetch(`/api/v1/portfolio/${encodeURIComponent(id)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.item) {
          setProject({
            title: d.item.title,
            category: d.item.category,
            location: d.item.location,
            systemType: d.item.systemType,
            systemCapacityKw: d.item.systemCapacityKw,
            completionDate: d.item.completionDate,
            description: d.item.description || '',
            image: d.item.images?.[0] || fallback.image,
          });
        }
      })
      .catch(() => {});
  }, [id, fallback.image]);

  return (
    <>
      <SeoMeta title={project.title} description={`${project.title} in ${project.location}`} />
      <PageBanner
        breadcrumbs={[
          { label: 'Portfolio', to: '/portfolio' },
          { label: project.category },
        ]}
        kicker={`${project.category} Project`}
        title={project.title}
        subtitle={project.description}
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
            <SmartImage src={project.image} alt={project.title} className="w-full h-full object-cover" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">Category</p>
              <p className="mt-1 text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                {project.category}
              </p>
            </div>
            <div className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">System Type / Capacity</p>
              <p className="mt-1 text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                {project.systemType}
                {project.systemCapacityKw ? ` (${project.systemCapacityKw})` : ''}
              </p>
            </div>
            <div className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">Location</p>
              <p className="mt-1 text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                {project.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <PrimaryButton onClick={() => openConsultation(`${project.category} Solar`)}>
              Plan a Similar Project
            </PrimaryButton>
            <OutlineButton to="/portfolio">Back to Portfolio</OutlineButton>
          </div>
        </div>
      </section>
    </>
  );
}

export function TestimonialsPage() {
  const [remote, setRemote] = useState<
    Array<{ _id: string; clientName: string; roleOrLocality: string; segment: string; quote: string }>
  >([]);

  useEffect(() => {
    fetch('/api/v1/testimonials')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.items)) setRemote(d.items);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <SeoMeta
        title="Client Testimonials"
        description="Verified customer reviews for Satya Solar Solution residential, commercial, and industrial solar installations in Lucknow."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Testimonials' }]}
        kicker="Customer Feedback"
        title="Client Testimonials"
        subtitle={
          remote.length > 0
            ? 'Approved feedback from verified Satya Solar Solution clients.'
            : 'Stories and feedback from happy homeowners and businesses powered by Satya Solar Solution.'
        }
      />
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center gap-6">
          {remote.length > 0
            ? remote.map((t) => (
                <article
                  key={t._id}
                  className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] mb-3">
                      {t.segment}
                    </p>
                    <p className="text-sm leading-relaxed text-[#164059] dark:text-slate-200">
                      “{t.quote}”
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700">
                    <p className="text-sm font-bold text-[#164059] dark:text-white">
                      {t.clientName}
                    </p>
                    {t.roleOrLocality ? (
                      <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                        {t.roleOrLocality}
                      </p>
                    ) : null}
                  </div>
                </article>
              ))
            : TESTIMONIAL_TEMPLATES.map((t) => (
                <div
                  key={t.id}
                  className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] flex"
                >
                  <TestimonialCard
                    badgeLabel="Happy Customer"
                    clientName={t.clientName}
                    image={t.image}
                    slotTitle={t.slotTitle}
                    segment={t.segment}
                    quotePlaceholder={t.quotePlaceholder}
                    attributionPlaceholder={t.attributionPlaceholder}
                  />
                </div>
              ))}
        </div>
      </section>
    </>
  );
}

export function PartnersPage() {
  const [partners, setPartners] = useState<
    Array<{ _id: string; name: string; category: string; logoUrl?: string; description?: string }>
  >([]);

  useEffect(() => {
    fetch('/api/v1/partners')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.items)) setPartners(d.items);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <SeoMeta
        title="Solar, Finance & Working Partners"
        description="Explore Satya Solar Solution's Solar OEM brand partners, solar loan and finance partners, and on-ground working & regulatory partners across Lucknow and Uttar Pradesh."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Partners' }]}
        kicker="Ecosystem & Alliances"
        title="Partners"
        subtitle="Our ecosystem of solar technology brands, financing support desks, and engineering working partners delivering dependable clean energy across Uttar Pradesh."
      />
      <section className="py-12 sm:py-16 lg:py-20 bg-white dark:bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-20">
          {/* 1. SOLAR PARTNERS */}
          <div id="solar-partners" className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-3xl space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#63A838]">
                  <Sun className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>01 · Solar Partners</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  Solar Partners &amp; Brand Collaborators
                </h2>
                <p className="text-sm sm:text-base text-[#64748B] dark:text-[#CBD5E1] leading-relaxed">
                  We source ALMM-listed solar PV modules, BIS-compliant inverters, energy storage,
                  cabling, switchgear, and galvanized mounting structures from trusted Indian and
                  global manufacturers.
                </p>
              </div>
              <Link
                to="/solar-solutions"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#217B3F] dark:text-[#63A838] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Explore Solar Architectures</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Signature Solar Rooftop Brand Showcase Banner */}
            <div className="relative overflow-hidden rounded-[24px] sm:rounded-[30px] border border-slate-200/80 dark:border-slate-700/80 shadow-xl shadow-slate-900/5">
              <img
                src={GENERATED_ASSETS.heroSolarRooftop}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-center scale-105"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-white/85 via-sky-50/70 to-white/60 dark:from-[#0F172A]/85 dark:via-[#102F42]/75 dark:to-[#0F172A]/85 backdrop-blur-[1px]"
              />

              <div className="relative z-10 px-4 py-8 sm:px-8 sm:py-12">
                <h3 className="text-center font-display text-lg sm:text-2xl font-extrabold text-[#102F42] dark:text-white mb-6 sm:mb-8">
                  Our Premium Brand Collaborators
                </h3>

                <div className="flex flex-wrap justify-center gap-3.5 sm:gap-4 max-w-6xl mx-auto">
                  {BRAND_COLLABORATORS.map((brand) => (
                    <div
                      key={brand.id}
                      className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.75rem)] md:w-[calc(25%-0.75rem)] lg:w-[calc(16.666%-0.85rem)] rounded-2xl bg-white px-3.5 py-2.5 h-24 sm:h-[104px] flex items-center justify-center border border-[#F59E0B]/35 shadow-[0_4px_20px_rgba(245,158,11,0.18)]"
                    >
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        className="max-h-16 sm:max-h-[72px] w-auto max-w-full object-contain mix-blend-multiply"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-4 sm:mt-5 flex flex-wrap justify-center gap-3.5 sm:gap-4 max-w-6xl mx-auto">
                  {INSTITUTIONAL_PARTNERS.map((org) => (
                    <div
                      key={org.id}
                      className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.75rem)] md:w-[calc(25%-0.75rem)] lg:w-[calc(16.666%-0.85rem)] rounded-2xl bg-white px-3.5 py-2.5 h-24 sm:h-[104px] flex items-center justify-center border border-[#F59E0B]/35 shadow-[0_4px_20px_rgba(245,158,11,0.18)]"
                    >
                      <img
                        src={org.logo}
                        alt={org.name}
                        className="max-h-16 sm:max-h-[72px] w-auto max-w-full object-contain mix-blend-multiply"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Detailed Solar Partner Breakdown Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {BRAND_COLLABORATORS.map((brand) => (
                <article
                  key={brand.id}
                  className="rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200/80 dark:border-slate-700 p-5 flex items-start gap-4 transition-all hover:border-[#FBD40B] hover:shadow-md"
                >
                  <div className="w-24 h-16 rounded-xl bg-white border border-slate-200/80 px-2 py-1.5 flex items-center justify-center shrink-0">
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="max-h-12 w-auto max-w-full object-contain mix-blend-multiply"
                      loading="lazy"
                    />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#63A838]">
                      {brand.category}
                    </span>
                    <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                      {brand.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                      {brand.specialty}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* 2. FINANCE PARTNERS */}
          <div id="finance-partners" className="pt-8 border-t border-slate-200/80 dark:border-slate-800 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-3xl space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#63A838]">
                  <Landmark className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>02 · Finance Partners</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  Finance Partners &amp; Solar Loan Support
                </h2>
                <p className="text-sm sm:text-base text-[#64748B] dark:text-[#CBD5E1] leading-relaxed">
                  Switching to solar is simpler when monthly loan installments align with utility
                  savings. We coordinate financing documentation across public-sector banks,
                  JanSamarth subsidy loans, and commercial credit desks.
                </p>
              </div>
              <Link
                to="/finance"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#217B3F] dark:text-[#63A838] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Solar Finance &amp; Easy EMI Calculator</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {FINANCE_PARTNERS.map((item) => (
                <article
                  key={item.id}
                  className="h-full rounded-[24px] bg-white dark:bg-[#1F2937] border border-slate-200/80 dark:border-slate-700 p-6 flex flex-col justify-between space-y-5 transition-all hover:border-[#FBD40B] hover:shadow-md"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="w-11 h-11 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[#164059] dark:text-[#FBD40B]">
                        <Landmark className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#63A838]">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                      {item.summary}
                    </p>
                  </div>

                  <ul className="pt-4 border-t border-slate-200/80 dark:border-slate-700 space-y-2">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs text-[#164059]/90 dark:text-[#CBD5E1]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* 3. WORKING PARTNERS & RECOGNIZED AUTHORITIES */}
          <div id="working-partners" className="pt-8 border-t border-slate-200/80 dark:border-slate-800 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-3xl space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#63A838]">
                  <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>03 · Working Partners</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  Working Partners, Utilities &amp; Execution Ecosystem
                </h2>
                <p className="text-sm sm:text-base text-[#64748B] dark:text-[#CBD5E1] leading-relaxed">
                  Delivering reliable rooftop and commercial plants requires coordinated execution
                  across state utilities, structural engineers, licensed electrical crews, and
                  regional service associates.
                </p>
              </div>
              <Link
                to="/become-a-channel-partner"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#217B3F] dark:text-[#63A838] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Join Our Working Network</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {WORKING_PARTNERS.map((item) => (
                <article
                  key={item.id}
                  className="h-full rounded-[24px] bg-white dark:bg-[#1F2937] border border-slate-200/80 dark:border-slate-700 p-6 flex flex-col justify-between space-y-5 transition-all hover:border-[#FBD40B] hover:shadow-md"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="w-11 h-11 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[#217B3F] dark:text-[#63A838]">
                        <Users className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#63A838]">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                      {item.summary}
                    </p>
                  </div>

                  <ul className="pt-4 border-t border-slate-200/80 dark:border-slate-700 space-y-2">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs text-[#164059]/90 dark:text-[#CBD5E1]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* Institutional & Regulatory Authorities */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {INSTITUTIONAL_PARTNERS.map((org) => (
                <article
                  key={org.id}
                  className="rounded-2xl bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700 p-5 flex items-start gap-4"
                >
                  <div className="w-24 h-16 rounded-xl bg-white border border-slate-200/80 px-2 py-1.5 flex items-center justify-center shrink-0">
                    <img
                      src={org.logo}
                      alt={org.name}
                      className="max-h-12 w-auto max-w-full object-contain mix-blend-multiply"
                      loading="lazy"
                    />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#63A838]">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{org.category}</span>
                    </span>
                    <h3 className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB]">
                      {org.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                      {org.specialty}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Optional CMS-Published Partner Entries */}
          {partners.length > 0 ? (
            <div className="pt-8 border-t border-slate-200/80 dark:border-slate-800 space-y-6">
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                Additional Verified Partners
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {partners.map((p) => (
                  <div
                    key={p._id}
                    className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-2"
                  >
                    {p.logoUrl ? (
                      <img
                        src={p.logoUrl}
                        alt={p.name}
                        className="h-12 w-auto object-contain mb-2"
                      />
                    ) : (
                      <Building2 className="w-6 h-6 text-[#217B3F] dark:text-[#63A838] mb-2" aria-hidden="true" />
                    )}
                    <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838]">
                      {p.category} Partner
                    </p>
                    <h3 className="text-base font-bold text-[#164059] dark:text-white">{p.name}</h3>
                    {p.description ? (
                      <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">{p.description}</p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="p-8 rounded-2xl bg-white dark:bg-[#1F2937] border border-[#FBD40B]/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                Interested in Partnering with Satya Solar Solution?
              </h2>
              <p className="mt-1 text-sm text-[#64748B] dark:text-[#CBD5E1]">
                Explore our channel, financing, and installation working partner opportunities across Uttar Pradesh.
              </p>
            </div>
            <PrimaryButton to="/become-a-channel-partner">
              Become a Channel Partner
            </PrimaryButton>
          </div>
        </div>
      </section>
    </>
  );
}

export function GalleryPage() {
  const defaultImages = [
    { title: 'Architectural Rooftop Solar Array', category: 'Installations', mediaType: 'image', url: GENERATED_ASSETS.heroSolarRooftop },
    { title: 'Residential Villa Solar Installation', category: 'Residential', mediaType: 'image', url: GENERATED_ASSETS.residentialSolar },
    { title: 'Commercial Office Terrace PV Array', category: 'Commercial', mediaType: 'image', url: GENERATED_ASSETS.commercialSolar },
    { title: 'Industrial Factory Rooftop Plant', category: 'Industrial', mediaType: 'image', url: GENERATED_ASSETS.industrialSolar },
    { title: 'Agricultural Solar Irrigation Array', category: 'Agricultural', mediaType: 'image', url: GENERATED_ASSETS.agriculturalSolar },
    { title: 'Hybrid Inverter & Battery Storage Setup', category: 'Systems', mediaType: 'image', url: GENERATED_ASSETS.solutionSolarSystem },
  ];

  const [items, setItems] = useState(defaultImages);
  const [lightbox, setLightbox] = useState<{ title: string; url: string } | null>(null);

  useEffect(() => {
    fetch('/api/v1/gallery')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.items) && d.items.length > 0) {
          setItems(d.items);
        }
      })
      .catch(() => {});
  }, []);

  const imageItems = items.filter((i) => i.mediaType !== 'video');
  const videoItems = items.filter((i) => i.mediaType === 'video');

  return (
    <>
      <SeoMeta
        title="Photo & Video Gallery"
        description="Visual showcase of solar PV systems, inverters, residential rooftops, and industrial solar arrays at Satya Solar Solution."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Gallery' }]}
        kicker="Visual Media"
        title="Photo & Video Gallery"
        subtitle="Click any installation photograph to view in full-screen lightbox."
      />
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-[#164059] dark:text-[#F9FAFB] mb-5">
              <Camera className="w-4 h-4 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
              <span>Solar Installation Imagery</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {imageItems.map((item) => (
                <button
                  key={`${item.title}-${item.url}`}
                  type="button"
                  onClick={() => setLightbox({ title: item.title, url: item.url })}
                  className="text-left bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden hover:border-[#FBD40B] cursor-pointer transition-colors"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <SmartImage
                      src={item.url}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-[#217B3F] dark:text-[#63A838] font-semibold">
                      {item.category}
                    </p>
                    <p className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB] mt-0.5">
                      {item.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-sm font-bold text-[#164059] dark:text-[#F9FAFB] mb-5">
              <Video className="w-4 h-4 text-[#FBD40B]" aria-hidden="true" />
              <span>Video Showcases</span>
            </div>
            {videoItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {videoItems.map((vid) => (
                  <div
                    key={vid.url}
                    className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-2"
                  >
                    <p className="text-sm font-bold text-[#164059] dark:text-white">{vid.title}</p>
                    <a
                      href={vid.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline"
                    >
                      Open Video Link
                    </a>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-center text-xs text-[#64748B] dark:text-[#CBD5E1]">
                Video walkthrough links managed in Admin Gallery CMS will display here.
              </div>
            )}
          </div>
        </div>
      </section>

      <Modal
        isOpen={Boolean(lightbox)}
        onClose={() => setLightbox(null)}
        title={lightbox?.title || 'Gallery Preview'}
      >
        {lightbox ? (
          <img
            src={lightbox.url}
            alt={lightbox.title}
            className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
          />
        ) : null}
      </Modal>
    </>
  );
}
