import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import QRCode from 'qrcode';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  Share2,
  Star,
  Store,
  Sun,
  UserPlus,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { GENERATED_ASSETS } from '../data/siteContent';
import { useSiteSettings } from '../contexts/SiteSettingsContext';
import { useConsultation } from '../contexts/ConsultationContext';
import { trackConversionEvent } from '../utils/analytics';
import { SeoMeta } from '../components/seo/SeoMeta';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';

const DEFAULT_GOOGLE_BUSINESS_URL = 'https://share.google/ZSp5bwl8pA0SdbkY3';

function FacebookIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.5-1.5h1.7V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.5v3h2.8v8h3.2Z" />
    </svg>
  );
}

function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YouTubeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    </svg>
  );
}

export function DigitalVisitingCardPage() {
  const { settings, getPhoneHref, getWhatsappHref } = useSiteSettings();
  const { openConsultation } = useConsultation();
  const [copied, setCopied] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const brandName = settings.brandName || BRAND_CONFIG.brandName;
  const contactEmail = settings.contactEmail || BRAND_CONFIG.contact.email;
  const googleBusinessUrl = settings.socialLinks.googleBusiness || DEFAULT_GOOGLE_BUSINESS_URL;
  const mapsQuery = encodeURIComponent(
    settings.googleMapsEmbedQuery ||
      'Satya Solar Solution, SF 003, Parsvnath Plaza, Vibhuti Khand, Lucknow 206010',
  );
  const headerLogo = settings.logoPath || '/images/logo-header.png';

  const cardUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : 'https://satyasolarsolution.com/anand-yadav';

  const displayWebsite =
    typeof window !== 'undefined' && window.location.hostname !== 'localhost'
      ? window.location.hostname
      : 'satyasolarsolution.com';

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(cardUrl, {
      width: 220,
      margin: 1,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#102F42',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [cardUrl]);

  const handleSaveVCard = () => {
    const cleanPhone = settings.contactPhone.replace(/[^\d+]/g, '') || '+919889285285';

    const vcardLines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${BRAND_CONFIG.founder.name}`,
      'N:Yadav;Anand;;;',
      `ORG:${brandName}`,
      'TITLE:Founder, CMD & CEO',
      `TEL;TYPE=CELL,VOICE:${cleanPhone}`,
      `EMAIL;TYPE=INTERNET,WORK:${contactEmail}`,
      'ADR;TYPE=WORK:;;SF 003, Parsvnath Plaza, Vibhuti Khund;Lucknow;Uttar Pradesh;206010;India',
      `URL:${cardUrl}`,
      `NOTE:${brandName} - ${settings.tagline} (${googleBusinessUrl})`,
      'END:VCARD',
    ];

    const blob = new Blob([vcardLines.join('\r\n')], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Anand-Yadav-Satya-Solar-Solution.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleShareOrCopy = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${BRAND_CONFIG.founder.name} - ${brandName}`,
          text: `Digital Visiting Card for ${BRAND_CONFIG.founder.name}, Founder, CMD & CEO of ${brandName} (Lucknow).`,
          url: cardUrl,
        });
        return;
      } catch {
        // Fallback to clipboard copy if share sheet dismissed
      }
    }

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(cardUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      }
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const socialButtons = [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      url: getWhatsappHref(
        'Hello Anand Yadav / Satya Solar Solution, I found your Digital Visiting Card and would like to discuss a solar solution.',
      ),
      icon: WhatsAppIcon,
      bgClass: 'bg-[#25D366] text-white',
      onClick: () => trackConversionEvent('whatsapp_click', { location: 'digital_card_social' }),
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url:
        settings.socialLinks.facebook?.trim() || 'https://www.facebook.com/satyasolarsolution/',
      icon: FacebookIcon,
      bgClass: 'bg-[#1877F2] text-white',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: settings.socialLinks.instagram?.trim() || 'https://www.instagram.com/satyasolarsolution',
      icon: InstagramIcon,
      bgClass: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      url: settings.socialLinks.youtube?.trim() || 'https://www.youtube.com/@SatyaSolarSolution',
      icon: YouTubeIcon,
      bgClass: 'bg-[#FF0000] text-white',
    },
    {
      id: 'google-my-business',
      label: 'Google My Business',
      url: googleBusinessUrl,
      icon: Store,
      bgClass: 'bg-[#164059] text-[#FBD40B]',
      onClick: () => trackConversionEvent('gmb_listing_click', { location: 'digital_card_social' }),
    },
  ];

  return (
    <>
      <SeoMeta
        title="Anand Yadav - Digital Visiting Card | Satya Solar Solution"
        description="Connect directly with Anand Yadav, Founder, CMD & CEO of Satya Solar Solution in Lucknow. Call, WhatsApp, email support@satyasolarsolution.com, or save contact."
        canonicalPath="/anand-yadav"
      />

      <section className="min-h-screen flex items-center justify-center py-8 sm:py-12 bg-gradient-to-b from-[#EAF5EE]/70 via-[#F8FAFC] to-white dark:from-[#0B111C] dark:via-[#111827] dark:to-[#111827]">
        <div className="w-full max-w-[440px] mx-auto px-4">
          {/* Sleek Mobile-First Digital Business Card */}
          <div className="rounded-[34px] overflow-hidden bg-white dark:bg-[#263244] border border-slate-200/90 dark:border-slate-700 shadow-2xl shadow-[#102F42]/12">
            {/* Curved Wave Header Banner */}
            <div className="relative bg-gradient-to-br from-[#102F42] via-[#164059] to-[#217B3F] px-5 pt-5 pb-20 text-white overflow-hidden">
              {/* Soft decorative solar glow */}
              <div
                className="pointer-events-none absolute -top-10 -right-10 w-44 h-44 rounded-full bg-[#FBD40B]/20 blur-2xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute top-4 -left-8 w-32 h-32 rounded-full bg-[#63A838]/20 blur-xl"
                aria-hidden="true"
              />

              {/* Top Row: Centered Official Logo Pill */}
              <div className="relative z-10 flex items-center justify-center">
                <Link
                  to="/"
                  className="inline-flex items-center rounded-xl bg-white px-3.5 py-1.5 shadow-sm"
                >
                  <img
                    src={headerLogo}
                    alt={brandName}
                    className="h-7 w-auto object-contain"
                  />
                </Link>
              </div>

              {/* Layered SVG Wave Bottom Edge */}
              <svg
                viewBox="0 0 400 72"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute bottom-0 left-0 w-full h-14 pointer-events-none"
              >
                <path
                  d="M0,26 C95,68 280,2 400,36 L400,72 L0,72 Z"
                  fill="rgba(255,255,255,0.16)"
                />
                <path
                  d="M0,42 C125,74 265,12 400,46 L400,72 L0,72 Z"
                  className="fill-white dark:fill-[#263244]"
                />
              </svg>
            </div>

            {/* Overlapping Circular Portrait + Identity */}
            <div className="px-5 pb-6 -mt-16 relative z-10">
              <div className="flex flex-col items-center text-center">
                <div className="w-28 h-28 rounded-full bg-white dark:bg-[#263244] p-1 shadow-xl ring-2 ring-[#FBD40B]/90">
                  <img
                    src={GENERATED_ASSETS.founderPortrait}
                    alt={`${BRAND_CONFIG.founder.name} - Founder, CMD & CEO`}
                    className="w-full h-full rounded-full object-cover object-top bg-white"
                  />
                </div>

                <div className="mt-3.5 space-y-0.5">
                  <div className="inline-flex items-center gap-1.5 justify-center">
                    <h1 className="font-display text-2xl font-extrabold text-[#102F42] dark:text-[#F9FAFB] tracking-tight">
                      {BRAND_CONFIG.founder.name}
                    </h1>
                    <CheckCircle2
                      className="w-5 h-5 text-[#217B3F] dark:text-[#63A838] shrink-0"
                      aria-label="Verified Executive Profile"
                    />
                  </div>
                  <p className="text-sm font-bold text-[#217B3F] dark:text-[#FBD40B]">
                    Founder, CMD &amp; CEO
                  </p>
                  <p className="text-xs font-semibold text-[#64748B] dark:text-[#CBD5E1]">
                    {brandName} · {BRAND_CONFIG.office.city}
                  </p>
                </div>
              </div>

              {/* 4 Clean Pill Contact Rows with Circular Left Icon Badges */}
              <div className="mt-5 space-y-2.5">
                <a
                  href={getPhoneHref()}
                  onClick={() => trackConversionEvent('phone_click', { location: 'digital_card' })}
                  className="flex items-center gap-3 px-3 py-2 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200/80 dark:border-slate-700 hover:border-[#217B3F]/50 transition-colors group"
                >
                  <span className="w-9 h-9 rounded-full bg-[#164059] text-white flex items-center justify-center shrink-0 group-hover:bg-[#217B3F] transition-colors">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold font-mono-tabular text-[#164059] dark:text-[#F9FAFB] truncate">
                    {settings.contactPhone}
                  </span>
                </a>

                <a
                  href={`mailto:${contactEmail}`}
                  className="flex items-center gap-3 px-3 py-2 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200/80 dark:border-slate-700 hover:border-[#217B3F]/50 transition-colors group"
                >
                  <span className="w-9 h-9 rounded-full bg-[#164059] text-white flex items-center justify-center shrink-0 group-hover:bg-[#217B3F] transition-colors">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-[#164059] dark:text-[#F9FAFB] truncate">
                    {contactEmail}
                  </span>
                </a>

                <Link
                  to="/"
                  className="flex items-center gap-3 px-3 py-2 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200/80 dark:border-slate-700 hover:border-[#217B3F]/50 transition-colors group"
                >
                  <span className="w-9 h-9 rounded-full bg-[#164059] text-white flex items-center justify-center shrink-0 group-hover:bg-[#217B3F] transition-colors">
                    <Globe className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-[#164059] dark:text-[#F9FAFB] truncate">
                    {displayWebsite}
                  </span>
                </Link>

                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-3 py-2 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200/80 dark:border-slate-700 hover:border-[#217B3F]/50 transition-colors group"
                >
                  <span className="w-9 h-9 rounded-full bg-[#164059] text-white flex items-center justify-center shrink-0 group-hover:bg-[#217B3F] transition-colors">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-[#164059] dark:text-[#F9FAFB] leading-snug line-clamp-2">
                    SF 003, Parsvnath Plaza, Vibhuti Khund, Lucknow, UP 206010
                  </span>
                </a>
              </div>

              {/* Follow / Connect Circular Social Row */}
              <div className="mt-5">
                <div className="flex items-center gap-3 mb-3.5">
                  <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
                  <span className="text-xs font-bold text-[#64748B] dark:text-[#CBD5E1] tracking-wide">
                    Connect With Us
                  </span>
                  <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
                </div>

                <div className="flex items-center justify-center flex-wrap gap-2.5">
                  {socialButtons.map((item) => {
                    const Icon = item.icon;
                    if (!item.url) {
                      return (
                        <Link
                          key={item.id}
                          to="/contact"
                          aria-label={`${item.label} - Connect with ${brandName}`}
                          title={item.label}
                          className={`w-10 h-10 rounded-full ${item.bgClass} shadow-sm flex items-center justify-center hover:scale-105 transition-transform`}
                        >
                          <Icon className="w-4 h-4" />
                        </Link>
                      );
                    }
                    return (
                      <a
                        key={item.id}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={item.onClick}
                        aria-label={item.label}
                        title={item.label}
                        className={`w-10 h-10 rounded-full ${item.bgClass} shadow-sm flex items-center justify-center hover:scale-105 transition-transform`}
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Scannable QR Code Centerpiece */}
              <div className="mt-5 flex flex-col items-center">
                <div className="relative p-2.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={`QR Code for ${BRAND_CONFIG.founder.name} Digital Visiting Card`}
                      className="w-36 h-36 sm:w-40 sm:h-40 block"
                    />
                  ) : (
                    <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-xl bg-white border border-slate-200 animate-pulse" />
                  )}
                  {/* Centered Brand Crest Overlay (Safe with ErrorCorrectionLevel H) */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#164059] text-[#FBD40B] border-2 border-white shadow-md flex items-center justify-center">
                      <Sun className="w-4 h-4" />
                    </span>
                  </div>
                </div>
                <p className="mt-2 text-[11px] font-medium text-[#64748B] dark:text-[#CBD5E1]">
                  Scan QR code to view &amp; save contact
                </p>
              </div>

              {/* Full-Width Pill Action Buttons */}
              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={handleSaveVCard}
                  className="w-full py-3 px-5 rounded-full bg-[#164059] hover:bg-[#102F42] text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <UserPlus className="w-4 h-4 text-[#FBD40B]" aria-hidden="true" />
                  <span>Save Contact</span>
                </button>

                <button
                  type="button"
                  onClick={() => void handleShareOrCopy()}
                  className="w-full py-3 px-5 rounded-full bg-white dark:bg-[#1F2937] border-2 border-[#164059] dark:border-[#FBD40B] text-[#164059] dark:text-[#FBD40B] hover:bg-slate-50 dark:hover:bg-[#111827] font-bold text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
                      <span>Card Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4" aria-hidden="true" />
                      <span>Share Card</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => openConsultation('Executive Consultation - Anand Yadav')}
                  className="w-full py-3 px-5 rounded-full bg-[#FBD40B] hover:bg-[#E5BE00] text-[#111827] font-bold text-sm shadow-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <span>Book Free Solar Site Visit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Google My Business Review Feature */}
              <div className="mt-5 rounded-2xl bg-[#FFFDF2] dark:bg-[#1F2937] border border-[#FBD40B]/70 dark:border-slate-700 p-4 text-center space-y-2.5">
                <div className="flex items-center justify-center gap-1" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 text-[#FBD40B] fill-[#FBD40B]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <div>
                  <h2 className="text-sm font-extrabold text-[#102F42] dark:text-[#F9FAFB]">
                    Review Us on Google My Business
                  </h2>
                  <p className="text-xs text-[#64748B] dark:text-[#CBD5E1] mt-0.5 leading-relaxed">
                    Satisfied with our solar consultation or installation? Share your feedback on our Google listing.
                  </p>
                </div>
                <a
                  href={googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('gmb_review_click', { location: 'digital_card' })}
                  className="w-full py-2.5 px-4 rounded-full bg-[#217B3F] hover:bg-[#175E2E] text-white font-bold text-xs shadow-xs inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Star className="w-3.5 h-3.5 text-[#FBD40B] fill-[#FBD40B]" aria-hidden="true" />
                  <span>Leave a Google Review</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
