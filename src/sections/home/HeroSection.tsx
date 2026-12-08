import { ArrowRight, Calculator, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brand';
import { GENERATED_ASSETS } from '../../data/siteContent';
import { useConsultation } from '../../contexts/ConsultationContext';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';
import { trackConversionEvent } from '../../utils/analytics';
import { PrimaryButton, SecondaryButton } from '../../components/ui/Button';
import { SmartImage } from '../../components/ui/SmartImage';
import { WhatsAppIcon } from '../../components/ui/WhatsAppIcon';
import { RotatingSolarEmblem } from '../../components/ui/Motion';

export function HeroSection() {
  const { openConsultation } = useConsultation();
  const { settings, getPhoneHref, getWhatsappHref } = useSiteSettings();

  return (
    <section className="bg-white dark:bg-[#111827] pt-3 pb-6 sm:pt-4 sm:pb-8">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8">
        <div className="relative rounded-[24px] sm:rounded-[28px] lg:rounded-[36px] overflow-hidden min-h-[460px] sm:min-h-[560px] lg:min-h-[630px] flex items-center bg-[#102F42] border border-slate-200/60 dark:border-slate-800 shadow-sm">
          {/* Background Architectural Solar Visual */}
          <div className="absolute inset-0">
            <SmartImage
              src={GENERATED_ASSETS.heroSolarRooftop}
              alt="Modern rooftop solar installation in warm sunlight surrounded by clean greenery"
              className="w-full h-full object-cover animate-solor-hero-zoom"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#0A1E2B]/92 via-[#0D2738]/78 to-[#0A1E2B]/40"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0A1E2B]/75 via-transparent to-[#0A1E2B]/30"
              aria-hidden="true"
            />
          </div>

          {/* Foreground Content Grid */}
          <div className="relative z-10 w-full px-5 py-9 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-end">
              {/* Left Dominant Message & Actions */}
              <div className="lg:col-span-8">
                <h1 className="font-display text-[clamp(1.85rem,7vw,4.15rem)] font-extrabold leading-[1.24] sm:leading-[1.22] tracking-[-0.01em] text-white max-w-3xl">
                  {settings.tagline}
                </h1>

                <p className="mt-4 sm:mt-5 text-sm sm:text-lg leading-relaxed text-slate-200 max-w-2xl">
                  Cut your dependence on the grid and save money on monthly electricity bills with
                  customized solar solutions engineered by {settings.brandName}.
                </p>

                <p className="mt-2.5 text-xs sm:text-sm font-medium text-slate-300">
                  {settings.positioning} Serving {BRAND_CONFIG.market}.
                </p>

                {/* Primary & Supporting CTAs */}
                <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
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

                  <SecondaryButton
                    to="/calculators/solar-installation"
                    className="w-full sm:w-auto"
                  >
                    <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Calculate Your Solar Savings</span>
                  </SecondaryButton>

                  <div className="grid grid-cols-2 sm:contents gap-2.5">
                    <a
                      href={getPhoneHref()}
                      onClick={() => trackConversionEvent('phone_click', { location: 'hero' })}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold text-xs sm:text-sm min-h-[44px] px-3 sm:px-5 py-2.5 transition-colors sm:whitespace-nowrap shrink-0 text-center"
                    >
                      <Phone className="w-4 h-4 text-[#FBD40B] shrink-0" aria-hidden="true" />
                      <span className="sm:hidden">Call Expert</span>
                      <span className="hidden sm:inline">Talk to a Solar Expert</span>
                    </a>

                    <a
                      href={getWhatsappHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackConversionEvent('whatsapp_click', { location: 'hero' })}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold text-xs sm:text-sm min-h-[44px] px-3 sm:px-5 py-2.5 transition-colors sm:whitespace-nowrap shrink-0 text-center"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Solor-Style Rotating Stamp */}
              <div className="lg:col-span-4 hidden sm:flex flex-col items-start lg:items-end justify-end">
                <div className="animate-solor-float">
                  <RotatingSolarEmblem
                    href="#solar-savings-about"
                    label="Scroll to solar savings overview"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
