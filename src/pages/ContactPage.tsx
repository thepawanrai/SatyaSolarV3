import { useState } from 'react';
import { Clock, ExternalLink, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { useSiteSettings } from '../contexts/SiteSettingsContext';
import { trackConversionEvent } from '../utils/analytics';
import { SeoMeta } from '../components/seo/SeoMeta';
import { PageBanner } from '../components/layout/PageBanner';
import { ContactForm } from '../components/ui/ContactForm';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';

const DEFAULT_GOOGLE_BUSINESS_URL = 'https://share.google/ZSp5bwl8pA0SdbkY3';

export function ContactPage() {
  const { settings, getPhoneHref, getWhatsappHref } = useSiteSettings();
  const [formMode, setFormMode] = useState<'contact' | 'site_visit'>('contact');

  const brandName = settings.brandName || BRAND_CONFIG.brandName;
  const headerLogo = settings.logoPath || '/images/logo-header.png';
  const contactEmail = settings.contactEmail || BRAND_CONFIG.contact.email;

  const mapsQuery = encodeURIComponent(
    settings.googleMapsEmbedQuery ||
      'Satya Solar Solution, SF 003, Parsvnath Plaza, Vibhuti Khand, Lucknow 206010',
  );
  const googleBusinessUrl = settings.socialLinks.googleBusiness || DEFAULT_GOOGLE_BUSINESS_URL;

  return (
    <>
      <SeoMeta
        title="Contact Satya Solar Solution Lucknow - Free Site Visit & Consultation"
        description="Contact Satya Solar Solution at SF 003, Parsvnath Plaza, Vibhuti Khund, Lucknow or call +91 9889285285 for residential, commercial, and industrial solar."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Contact' }]}
        kicker="Get In Touch"
        title="Contact Satya Solar Solution"
        subtitle="Schedule a free solar site visit in Lucknow, request a technical consultation, or message us directly on WhatsApp."
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Vertical Contact / Site Visit Form with Header Web Logo */}
            <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 shadow-sm">
              <div className="space-y-4 pb-5 mb-6 border-b border-slate-100 dark:border-slate-700">
                <div className="inline-flex items-center rounded-lg dark:bg-white dark:px-2.5 dark:py-1">
                  <img
                    src={headerLogo}
                    alt={brandName}
                    className="h-8 w-auto object-contain"
                  />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                    {formMode === 'contact' ? 'Quick Solar Enquiry' : 'Free Site Visit Booking'}
                  </h2>
                  <p className="text-xs text-[#64748B] dark:text-[#CBD5E1] mt-1">
                    Fill in your details below and our Lucknow solar team will connect with you.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:inline-flex gap-1 p-1 rounded-lg bg-white border border-slate-200 dark:border-slate-700 dark:bg-[#1F2937] w-full sm:w-fit">
                  <button
                    type="button"
                    onClick={() => setFormMode('contact')}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                      formMode === 'contact'
                        ? 'bg-[#102F42] text-white dark:bg-[#FBD40B] dark:text-[#102F42] shadow-xs'
                        : 'text-[#64748B] dark:text-[#CBD5E1]'
                    }`}
                  >
                    Contact Us
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormMode('site_visit')}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                      formMode === 'site_visit'
                        ? 'bg-[#102F42] text-white dark:bg-[#FBD40B] dark:text-[#102F42] shadow-xs'
                        : 'text-[#64748B] dark:text-[#CBD5E1]'
                    }`}
                  >
                    Book Site Visit
                  </button>
                </div>
              </div>

              <ContactForm mode={formMode} />
            </div>

            {/* Right: Registered Office Details & Interactive Map */}
            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-5">
                <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                  Registered Office & Direct Channels
                </h2>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#FBD40B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] mb-1">
                      Registered Office
                    </p>
                    <address className="not-italic text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                      {settings.officeAddress}
                    </address>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] mb-1">
                        Phone Number
                      </p>
                      <a
                        href={getPhoneHref()}
                        onClick={() => trackConversionEvent('phone_click', { location: 'contact_page' })}
                        className="font-mono-tabular text-base font-bold text-[#164059] dark:text-[#F9FAFB] hover:text-[#217B3F] dark:hover:text-[#FDE45C]"
                      >
                        {settings.contactPhone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <WhatsAppIcon className="w-5 h-5 text-[#1FA855] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] mb-1">
                        WhatsApp
                      </p>
                      <a
                        href={getWhatsappHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackConversionEvent('whatsapp_click', { location: 'contact_page' })}
                        className="inline-flex items-center gap-2 font-mono-tabular text-base font-bold text-[#164059] dark:text-[#F9FAFB] hover:text-[#217B3F] dark:hover:text-[#FDE45C]"
                      >
                        <span>{settings.contactPhone} - Chat</span>
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 sm:col-span-2 pt-1">
                    <Mail className="w-5 h-5 text-[#FBD40B] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] mb-1">
                        Official Support Email
                      </p>
                      <a
                        href={`mailto:${contactEmail}`}
                        className="text-base font-bold text-[#164059] dark:text-[#F9FAFB] hover:text-[#217B3F] dark:hover:text-[#FDE45C] break-all"
                      >
                        {contactEmail}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-slate-100 dark:border-slate-700">
                  <Clock className="w-5 h-5 text-[#64748B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#164059] dark:text-[#F9FAFB]">
                      Primary Service Area
                    </p>
                    <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">
                      {BRAND_CONFIG.market}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#263244] flex flex-col shadow-sm">
                <div className="px-4 sm:px-6 py-4 border-b border-slate-100 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#217B3F] dark:text-[#63A838]">
                      Google Business Profile
                    </p>
                    <h3 className="text-sm font-bold text-[#164059] dark:text-white mt-0.5">
                      Registered Office Map - Vibhuti Khund, Lucknow
                    </h3>
                  </div>
                  <a
                    href={googleBusinessUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline"
                  >
                    <span>Open Google Business Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <iframe
                  title="Satya Solar Solution Google Business Profile & Registered Office Map"
                  src={`https://maps.google.com/maps?q=${mapsQuery}&t=&z=16&ie=UTF8&iwloc=B&output=embed`}
                  className="w-full min-h-[240px] sm:min-h-[300px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                <div className="px-4 sm:px-6 py-4 bg-white dark:bg-[#1F2937]/80 border-t border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <span
                      className="w-9 h-9 rounded-lg bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0 shadow-xs"
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 24 24" className="w-5 h-5">
                        <path
                          fill="#4285F4"
                          d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                        />
                      </svg>
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB]">
                        {brandName} - Google My Business
                      </p>
                      <p className="text-xs text-[#64748B] dark:text-[#CBD5E1] mt-0.5">
                        SF 003, Parsvnath Plaza, Vibhuti Khund, Near Summit Building, Lucknow
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <a
                      href={googleBusinessUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#164059] hover:bg-[#102F42] text-white transition-colors"
                    >
                      <span>View Google Profile</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-600 bg-white dark:bg-[#263244] text-[#164059] dark:text-[#F9FAFB] hover:border-[#217B3F] dark:hover:border-[#63A838] transition-colors"
                    >
                      <Navigation className="w-3.5 h-3.5 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
                      <span>Directions</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
