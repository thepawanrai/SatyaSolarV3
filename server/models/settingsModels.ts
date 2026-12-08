import mongoose, { Schema } from 'mongoose';

// 20. WebsiteSettings (Singleton configurable settings)
const websiteSettingSchema = new Schema(
  {
    key: { type: String, default: 'global', unique: true, index: true },
    brandName: { type: String, default: 'Satya Solar Solution', trim: true },
    tagline: { type: String, default: 'Powering a Greener Tomorrow.', trim: true },
    positioning: {
      type: String,
      default: 'Your Trusted Partner for Smarter Solar & Energy Solutions.',
      trim: true,
    },
    logoPath: { type: String, default: '', trim: true },
    contactPhone: { type: String, default: '+91 9889285285', trim: true },
    contactEmail: { type: String, default: 'support@satyasolarsolution.com', trim: true },
    whatsappNumber: { type: String, default: '919889285285', trim: true },
    defaultWhatsappMessage: {
      type: String,
      default: 'Hello Satya Solar Solution, I would like to know more about your solar solutions. Please assist me.',
      trim: true,
    },
    officeAddress: {
      type: String,
      default:
        'SF 003, Parsvnath Plaza, Vibhuti Khund, Lucknow, Near Summit Building, PIN 206010, Uttar Pradesh, India.',
      trim: true,
    },
    footerDescription: {
      type: String,
      default:
        'Your Trusted Partner for Smarter Solar & Energy Solutions. Serving residential, commercial, industrial, agricultural, and government solar energy projects across Lucknow, Uttar Pradesh, India.',
      trim: true,
    },
    googleMapsEmbedQuery: {
      type: String,
      default: 'Satya Solar Solution, SF 003, Parsvnath Plaza, Vibhuti Khand, Lucknow 206010',
      trim: true,
    },
    socialLinks: {
      facebook: {
        type: String,
        default: 'https://www.facebook.com/satyasolarsolution/',
        trim: true,
      },
      instagram: {
        type: String,
        default: 'https://www.instagram.com/satyasolarsolution',
        trim: true,
      },
      youtube: {
        type: String,
        default: 'https://www.youtube.com/@SatyaSolarSolution',
        trim: true,
      },
      googleBusiness: {
        type: String,
        default: 'https://share.google/ZSp5bwl8pA0SdbkY3',
        trim: true,
      },
      linkedin: { type: String, default: '', trim: true },
    },
    analytics: {
      ga4MeasurementId: { type: String, default: '', trim: true },
      gtmContainerId: { type: String, default: '', trim: true },
      searchConsoleVerification: { type: String, default: '', trim: true },
      metaPixelId: { type: String, default: '', trim: true },
      requireConsent: { type: Boolean, default: true },
    },
    exitIntentPopup: {
      enabled: { type: Boolean, default: true },
      cooldownHours: { type: Number, default: 24, min: 1 },
      headline: {
        type: String,
        default: 'Wait! Your Journey Towards Smarter Energy Starts Here.',
      },
      description: {
        type: String,
        default: 'Discover the right solar solution for your home or business. Request a free consultation with Satya Solar Solution.',
      },
      ctaLabel: { type: String, default: 'Get Free Solar Consultation' },
    },
    referralProgram: {
      isActive: { type: Boolean, default: true },
      rewardSummary: {
        type: String,
        default: 'Referral rewards are confirmed based on approved program guidelines in force at commissioning.',
      },
    },
    seoDefaults: {
      defaultTitle: {
        type: String,
        default: 'Satya Solar Solution - Powering a Greener Tomorrow | Solar Company in Lucknow',
      },
      defaultDescription: {
        type: String,
        default:
          'Customized residential, commercial, industrial, agricultural, and government solar panel installation in Lucknow, Uttar Pradesh by Satya Solar Solution.',
      },
      primaryCity: { type: String, default: 'Lucknow, Uttar Pradesh, India' },
    },
  },
  { timestamps: true },
);

// 21. CalculatorSettings (Singleton configurable assumptions; no fabricated default pricing unless explicitly configured)
const calculatorSettingSchema = new Schema(
  {
    key: { type: String, default: 'default', unique: true, index: true },
    defaultTariffInrPerUnit: { type: Number, default: 7.5, min: 1 },
    avgDailyGenerationPerKw: { type: Number, default: 4.0, min: 1 },
    defaultSystemEfficiency: { type: Number, default: 0.85, min: 0.5, max: 1 },
    defaultPerformanceRatio: { type: Number, default: 0.78, min: 0.5, max: 1 },
    rooftopSqFtPerKw: { type: Number, default: 100, min: 40 },
    co2KgPerKwh: { type: Number, default: 0.82, min: 0.1 },
    treesPerTonCo2: { type: Number, default: 45, min: 1 },
    indicativeCostPerKw: {
      onGridInr: { type: Number, default: 0, min: 0 }, // 0 means "Requires customized quotation" unless admin enters verified benchmark
      offGridInr: { type: Number, default: 0, min: 0 },
      hybridInr: { type: Number, default: 0, min: 0 },
    },
    verifiedSubsidyEnabled: { type: Boolean, default: false },
    verifiedSubsidyNote: {
      type: String,
      default:
        'Subsidy eligibility and exact disbursement depend on official PM Surya Ghar / MNRE / DISCOM verification. Request a customized quotation for current applicable estimates.',
    },
    assumptionNotes: {
      type: String,
      default:
        'Estimates use configurable irradiation and performance ratio assumptions for Lucknow, Uttar Pradesh. Actual output varies with roof tilt, shading, weather, and grid availability.',
    },
  },
  { timestamps: true },
);

export const WebsiteSetting =
  mongoose.models.WebsiteSetting || mongoose.model('WebsiteSetting', websiteSettingSchema, 'websitesettings');
export const CalculatorSetting =
  mongoose.models.CalculatorSetting ||
  mongoose.model('CalculatorSetting', calculatorSettingSchema, 'calculatorsettings');
