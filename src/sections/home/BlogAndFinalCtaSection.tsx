import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brand';
import { BLOG_ARTICLES } from '../../data/siteContent';
import { useConsultation } from '../../contexts/ConsultationContext';
import { BlogCard } from '../../components/ui/Cards';
import { PrimaryButton } from '../../components/ui/Button';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { WhatsAppIcon } from '../../components/ui/WhatsAppIcon';
import { Reveal } from '../../components/ui/Motion';

export function BlogAndFinalCtaSection() {
  const { openConsultation } = useConsultation();

  return (
    <>
      {/* SECTION 14 - BLOG */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#1F2937] border-t border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <SectionHeading
                title="Solar Insights & Resources"
                subtitle="Practical guides for homeowners, restaurants, hospitality venues, and commercial buyers evaluating rooftop solar in Lucknow."
              />
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#217B3F] dark:text-[#63A838] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Explore All Articles</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BLOG_ARTICLES.map((article, idx) => (
              <Reveal key={article.slug} delayMs={idx * 75}>
                <BlogCard
                  slug={article.slug}
                  title={article.title}
                  titleNote={article.titleNote}
                  category={article.category}
                  status={article.status}
                  readTime={article.readTime}
                  excerpt={article.excerpt}
                  image={article.image}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 15 - SOLOR-STYLE CURVED FINAL CTA BANNER */}
      <section className="py-12 sm:py-16 bg-white dark:bg-[#111827]">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] lg:rounded-[36px] bg-[#102F42] dark:bg-[#1F2937] border border-slate-800 px-5 py-11 sm:px-12 sm:py-18 text-center text-white shadow-sm">
              {/* Subtle geometric solar glow */}
              <div
                className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[260px] rounded-full bg-[#FBD40B]/12 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                  Ready to Switch to Solar?
                </h2>
                <p className="mt-4 text-sm sm:text-lg leading-relaxed text-slate-300 max-w-2xl mx-auto">
                  Take the first step towards smarter clean energy and lower monthly electricity bills
                  with a personalized site inspection from Satya Solar Solution.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
                  <PrimaryButton
                    onClick={() => openConsultation('Residential Solar')}
                    className="w-full sm:w-auto"
                  >
                    <span>Get a Free Solar Site Visit in Lucknow</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </PrimaryButton>
                  <a
                    href={BRAND_CONFIG.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#217B3F] hover:bg-[#175E2E] text-white font-semibold text-sm min-h-[44px] px-6 py-3 shadow-sm transition-colors w-full sm:w-auto sm:whitespace-nowrap shrink-0"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
