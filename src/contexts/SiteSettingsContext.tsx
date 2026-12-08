import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  initializeAnalyticsScripts,
  type PublicWebsiteSettings,
} from '../utils/analytics';

const DEFAULT_SETTINGS: PublicWebsiteSettings = {
  brandName: 'Satya Solar Solution',
  tagline: 'Powering a Greener Tomorrow.',
  positioning: 'Your Trusted Partner for Smarter Solar & Energy Solutions.',
  logoPath: '',
  contactPhone: '+91 9889285285',
  contactEmail: 'support@satyasolarsolution.com',
  whatsappNumber: '919889285285',
  defaultWhatsappMessage:
    'Hello Satya Solar Solution, I would like to know more about your solar solutions. Please assist me.',
  officeAddress:
    'SF 003, Parsvnath Plaza, Vibhuti Khund, Lucknow, Near Summit Building, PIN 206010, Uttar Pradesh, India.',
  footerDescription:
    'Your Trusted Partner for Smarter Solar & Energy Solutions. Serving residential, commercial, industrial, agricultural, and government solar energy projects across Lucknow, Uttar Pradesh, India.',
  googleMapsEmbedQuery: 'Satya Solar Solution, SF 003, Parsvnath Plaza, Vibhuti Khand, Lucknow 206010',
  socialLinks: {
    facebook: 'https://www.facebook.com/satyasolarsolution/',
    instagram: 'https://www.instagram.com/satyasolarsolution',
    youtube: 'https://www.youtube.com/@SatyaSolarSolution',
    googleBusiness: 'https://share.google/ZSp5bwl8pA0SdbkY3',
    linkedin: '',
  },
  analytics: {
    ga4MeasurementId: '',
    gtmContainerId: '',
    searchConsoleVerification: '',
    metaPixelId: '',
    requireConsent: true,
  },
  exitIntentPopup: {
    enabled: true,
    cooldownHours: 24,
    headline: 'Wait! Your Journey Towards Smarter Energy Starts Here.',
    description:
      'Discover the right solar solution for your home or business. Request a free consultation with Satya Solar Solution.',
    ctaLabel: 'Get Free Solar Consultation',
  },
  referralProgram: {
    isActive: true,
    rewardSummary:
      'Referral rewards are confirmed based on approved program guidelines in force at commissioning.',
  },
};

interface SiteSettingsContextValue {
  settings: PublicWebsiteSettings;
  dbConnected: boolean;
  refreshSettings: () => Promise<void>;
  getWhatsappHref: (customMessage?: string) => string;
  getPhoneHref: () => string;
}

const SiteSettingsContext = createContext<SiteSettingsContextValue | undefined>(undefined);

export function SiteSettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<PublicWebsiteSettings>(DEFAULT_SETTINGS);
  const [dbConnected, setDbConnected] = useState(false);

  const refreshSettings = async () => {
    try {
      const res = await fetch('/api/v1/settings/public');
      if (!res.ok) return;
      const data = await res.json();
      if (data.settings) {
        const merged: PublicWebsiteSettings = {
          ...DEFAULT_SETTINGS,
          ...data.settings,
          socialLinks: {
            facebook: data.settings.socialLinks?.facebook?.trim() || DEFAULT_SETTINGS.socialLinks.facebook,
            instagram: data.settings.socialLinks?.instagram?.trim() || DEFAULT_SETTINGS.socialLinks.instagram,
            youtube: data.settings.socialLinks?.youtube?.trim() || DEFAULT_SETTINGS.socialLinks.youtube,
            googleBusiness:
              data.settings.socialLinks?.googleBusiness?.trim() ||
              DEFAULT_SETTINGS.socialLinks.googleBusiness,
            linkedin: data.settings.socialLinks?.linkedin?.trim() || DEFAULT_SETTINGS.socialLinks.linkedin,
          },
          analytics: { ...DEFAULT_SETTINGS.analytics, ...(data.settings.analytics || {}) },
          exitIntentPopup: {
            ...DEFAULT_SETTINGS.exitIntentPopup,
            ...(data.settings.exitIntentPopup || {}),
          },
          referralProgram: {
            ...DEFAULT_SETTINGS.referralProgram,
            ...(data.settings.referralProgram || {}),
          },
        };
        setSettings(merged);
        initializeAnalyticsScripts(merged.analytics);
      }
      setDbConnected(Boolean(data.dbConnected));
    } catch {
      // Keep safe defaults
    }
  };

  useEffect(() => {
    void refreshSettings();
  }, []);

  const getWhatsappHref = (customMessage?: string) => {
    const cleanDigits = settings.whatsappNumber.replace(/\D/g, '') || '919889285285';
    const text = encodeURIComponent(customMessage || settings.defaultWhatsappMessage);
    return `https://wa.me/${cleanDigits}?text=${text}`;
  };

  const getPhoneHref = () => {
    const cleaned = settings.contactPhone.replace(/\s+/g, '');
    return `tel:${cleaned}`;
  };

  return (
    <SiteSettingsContext.Provider
      value={{ settings, dbConnected, refreshSettings, getWhatsappHref, getPhoneHref }}
    >
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  const ctx = useContext(SiteSettingsContext);
  if (!ctx) throw new Error('useSiteSettings must be used within SiteSettingsProvider');
  return ctx;
}
