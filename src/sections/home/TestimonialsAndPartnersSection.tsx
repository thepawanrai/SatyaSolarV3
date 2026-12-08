import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, ExternalLink, ShieldCheck } from 'lucide-react';
import {
  BRAND_COLLABORATORS,
  GENERATED_ASSETS,
  INSTITUTIONAL_PARTNERS,
  TESTIMONIAL_TEMPLATES,
} from '../../data/siteContent';
import { TestimonialCard } from '../../components/ui/Cards';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/ui/Motion';

interface RemoteTestimonial {
  _id: string;
  clientName: string;
  roleOrLocality?: string;
  segment: string;
  quote: string;
}

interface RemotePartner {
  _id: string;
  name: string;
  category: string;
  logoUrl?: string;
  websiteUrl?: string;
  description?: string;
}

export function TestimonialsAndPartnersSection() {
  const [testimonials, setTestimonials] = useState<RemoteTestimonial[]>([]);
  const [partners, setPartners] = useState<RemotePartner[]>([]);

  useEffect(() => {
    fetch('/api/v1/testimonials')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.items) && data.items.length > 0) {
          setTestimonials(data.items.slice(0, 6));
        }
      })
      .catch(() => {});

    fetch('/api/v1/partners')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.items) && data.items.length > 0) {
          setPartners(data.items.slice(0, 8));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      {/* HAPPY CUSTOMERS / TESTIMONIALS */}
      <section
        id="testimonials"
        className="py-12 sm:py-16 lg:py-24 overflow-x-clip bg-white dark:bg-[#1F2937] border-t border-slate-200/70 dark:border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <SectionHeading
                title="Happy Customers"
                subtitle="Feedback from residential homeowners, commercial enterprises, and industrial facilities across Lucknow and Uttar Pradesh."
              />
              <Link
                to="/testimonials"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#217B3F] dark:text-[#63A838] hover:underline whitespace-nowrap shrink-0"
              >
                <span>View All Testimonials</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 flex flex-wrap justify-center gap-6">
            {testimonials.length > 0
              ? testimonials.map((t, idx) => (
                  <Reveal
                    key={t._id}
                    delayMs={idx * 70}
                    className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] flex"
                  >
                    <TestimonialCard
                      badgeLabel="Happy Customer"
                      clientName={t.clientName}
                      segment={t.segment || 'Solar Client'}
                      quotePlaceholder={t.quote}
                      attributionPlaceholder={
                        t.roleOrLocality || 'Lucknow, Uttar Pradesh'
                      }
                    />
                  </Reveal>
                ))
              : TESTIMONIAL_TEMPLATES.map((t, idx) => (
                  <Reveal
                    key={t.id}
                    delayMs={idx * 70}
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
                  </Reveal>
                ))}
          </div>
        </div>
      </section>

      {/* SOLAR COMPANY PARTNERS */}
      <section
        id="partners"
        className="py-12 sm:py-16 lg:py-24 overflow-x-clip bg-white dark:bg-[#111827] border-t border-slate-200/70 dark:border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <SectionHeading
                title="Our Partners"
                subtitle="Our premium brand collaborators and recognized renewable energy authorities powering installations across Lucknow and Uttar Pradesh."
              />
              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <Link
                  to="/partners"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#164059] dark:text-[#FBD40B] hover:underline whitespace-nowrap"
                >
                  <span>View Partner Directory</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/become-a-channel-partner"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#217B3F] dark:text-[#63A838] hover:underline whitespace-nowrap"
                >
                  <span>Become a Channel Partner</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Brand Collaborators Visual Grid */}
          <Reveal delayMs={90}>
            <div className="mt-10 relative overflow-hidden rounded-[24px] sm:rounded-[30px] border border-slate-200/80 dark:border-slate-700/80 shadow-xl shadow-slate-900/5">
              {/* Background Solar Rooftop Image + Soft Bright Gradient Overlay */}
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

              <div className="relative z-10 px-4 py-8 sm:px-8 sm:py-12 lg:py-14">
                <h3 className="text-center font-display text-lg sm:text-2xl font-extrabold text-[#102F42] dark:text-white mb-6 sm:mb-8">
                  Our Premium Brand Collaborators
                </h3>

                {/* Solar & Electrical OEM Brand Partners (Centered Responsive Rows) */}
                <div className="flex flex-wrap justify-center gap-3.5 sm:gap-4 max-w-6xl mx-auto">
                  {BRAND_COLLABORATORS.map((brand) => (
                    <div
                      key={brand.id}
                      className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.75rem)] md:w-[calc(25%-0.75rem)] lg:w-[calc(16.666%-0.85rem)] rounded-2xl bg-white px-3.5 py-2.5 h-24 sm:h-[104px] flex items-center justify-center border border-[#F59E0B]/35 shadow-[0_4px_20px_rgba(245,158,11,0.18)] hover:shadow-[0_10px_28px_rgba(245,158,11,0.32)] hover:-translate-y-1 transition-all duration-300"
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

                {/* Government & Institutional Recognitions Centered */}
                <div className="mt-4 sm:mt-5 flex flex-wrap justify-center gap-3.5 sm:gap-4 max-w-6xl mx-auto">
                  {INSTITUTIONAL_PARTNERS.map((org) => (
                    <div
                      key={org.id}
                      className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.75rem)] md:w-[calc(25%-0.75rem)] lg:w-[calc(16.666%-0.85rem)] rounded-2xl bg-white px-3.5 py-2.5 h-24 sm:h-[104px] flex items-center justify-center border border-[#F59E0B]/35 shadow-[0_4px_20px_rgba(245,158,11,0.18)] hover:shadow-[0_10px_28px_rgba(245,158,11,0.32)] hover:-translate-y-1 transition-all duration-300"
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
          </Reveal>

          {partners.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {partners.map((partner, idx) => (
                <Reveal key={partner._id} delayMs={idx * 70}>
                  <article className="h-full rounded-[24px] border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-[#263244] p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#FBD40B] hover:shadow-lg hover:shadow-slate-900/5">
                    <div>
                      <div className="h-14 mb-4 flex items-center justify-between gap-3">
                        {partner.logoUrl ? (
                          <img
                            src={partner.logoUrl}
                            alt={partner.name}
                            className="max-h-12 w-auto object-contain"
                          />
                        ) : (
                          <span className="w-11 h-11 rounded-xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[#217B3F] dark:text-[#63A838]">
                            <Building2 className="w-5 h-5" aria-hidden="true" />
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#217B3F] dark:text-[#63A838]">
                          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{partner.category}</span>
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                        {partner.name}
                      </h3>
                      {partner.description ? (
                        <p className="mt-2 text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                          {partner.description}
                        </p>
                      ) : null}
                    </div>
                    {partner.websiteUrl ? (
                      <a
                        href={partner.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-700 inline-flex items-center gap-1.5 text-xs font-semibold text-[#164059] dark:text-[#FBD40B] hover:underline"
                      >
                        <span>Visit Partner Website</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </article>
                </Reveal>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
