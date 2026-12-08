export interface PublicWebsiteSettings {
  brandName: string;
  tagline: string;
  positioning: string;
  logoPath: string;
  contactPhone: string;
  contactEmail?: string;
  whatsappNumber: string;
  defaultWhatsappMessage: string;
  officeAddress: string;
  footerDescription: string;
  googleMapsEmbedQuery: string;
  socialLinks: {
    facebook: string;
    instagram: string;
    youtube: string;
    googleBusiness: string;
    linkedin: string;
  };
  analytics: {
    ga4MeasurementId: string;
    gtmContainerId: string;
    searchConsoleVerification: string;
    metaPixelId: string;
    requireConsent: boolean;
  };
  exitIntentPopup: {
    enabled: boolean;
    cooldownHours: number;
    headline: string;
    description: string;
    ctaLabel: string;
  };
  referralProgram: {
    isActive: boolean;
    rewardSummary: string;
  };
}

let activeAnalyticsConfig: PublicWebsiteSettings['analytics'] | null = null;
let consentGranted = false;

export function setAnalyticsConsent(granted: boolean) {
  consentGranted = granted;
  try {
    window.localStorage.setItem('satya_analytics_consent', granted ? 'granted' : 'denied');
  } catch {
    // Ignore storage error
  }
  if (granted && activeAnalyticsConfig) {
    initializeAnalyticsScripts(activeAnalyticsConfig);
  }
}

export function getSavedAnalyticsConsent(): 'granted' | 'denied' | null {
  try {
    const val = window.localStorage.getItem('satya_analytics_consent');
    if (val === 'granted' || val === 'denied') return val;
  } catch {
    // Ignore
  }
  return null;
}

export function initializeAnalyticsScripts(config: PublicWebsiteSettings['analytics']) {
  activeAnalyticsConfig = config;

  if (config.searchConsoleVerification) {
    let meta = document.querySelector('meta[name="google-site-verification"]') as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'google-site-verification');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', config.searchConsoleVerification);
  }

  const savedConsent = getSavedAnalyticsConsent();
  if (config.requireConsent && savedConsent !== 'granted' && !consentGranted) {
    return;
  }

  if (config.ga4MeasurementId && !document.getElementById('satya-ga4-script')) {
    const s = document.createElement('script');
    s.id = 'satya-ga4-script';
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(config.ga4MeasurementId)}`;
    document.head.appendChild(s);

    const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
    w.dataLayer = w.dataLayer || [];
    w.gtag = function (...args: unknown[]) {
      w.dataLayer?.push(args);
    };
    w.gtag('js', new Date());
    w.gtag('config', config.ga4MeasurementId);
  }

  if (config.gtmContainerId && !document.getElementById('satya-gtm-script')) {
    const s = document.createElement('script');
    s.id = 'satya-gtm-script';
    s.text = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${config.gtmContainerId.replace(/[^a-zA-Z0-9_-]/g, '')}');`;
    document.head.appendChild(s);
  }

  if (config.metaPixelId && !document.getElementById('satya-fbq-script')) {
    const s = document.createElement('script');
    s.id = 'satya-fbq-script';
    s.text = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${config.metaPixelId.replace(/[^0-9]/g, '')}');fbq('track','PageView');`;
    document.head.appendChild(s);
  }
}

export type TrackedEventName =
  | 'phone_click'
  | 'whatsapp_click'
  | 'contact_submission'
  | 'site_visit_submission'
  | 'calculator_interaction'
  | 'calculator_lead'
  | 'channel_partner_application'
  | 'referral_application'
  | 'newsletter_subscription'
  | 'chatbot_enquiry'
  | 'gmb_listing_click'
  | 'gmb_review_click';

export function trackConversionEvent(eventName: TrackedEventName, params: Record<string, unknown> = {}) {
  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
  };
  if (typeof w.gtag === 'function') {
    w.gtag('event', eventName, params);
  }
  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event: eventName, ...params });
  }
  if (typeof w.fbq === 'function') {
    w.fbq('trackCustom', eventName, params);
  }
}
