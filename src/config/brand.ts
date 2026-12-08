export interface SocialLink {
  label: string;
  href: string;
  platform: 'linkedin' | 'instagram' | 'facebook' | 'youtube';
  status: 'configured' | 'placeholder';
}

export const BRAND_CONFIG = {
  brandName: import.meta.env.VITE_BRAND_NAME || 'Satya Solar Solution',
  tagline: 'Powering a Greener Tomorrow.',
  alternativeTagline: 'Powering a Brighter Tomorrow.',
  positioning: 'Your Trusted Partner for Smarter Solar & Energy Solutions.',
  establishedYear: '2024',
  logoPath: '', // Replaceable image path; uses official header/footer logo assets by default
  founder: {
    name: 'Anand Yadav',
    designations: [
      'Founder',
      'Chairman & Managing Director (CMD)',
      'Chief Executive Officer (CEO)',
    ],
  },
  contact: {
    phoneDisplay: import.meta.env.VITE_CONTACT_PHONE || '+91 9889285285',
    phoneHref: 'tel:+919889285285',
    whatsappDisplay: '+91 9889285285',
    whatsappHref: 'https://wa.me/919889285285?text=Hello%20Satya%20Solar%20Solution%2C%20I%20would%20like%20a%20solar%20consultation%20in%20Lucknow.',
    email: 'support@satyasolarsolution.com',
    emailHref: 'mailto:support@satyasolarsolution.com',
  },
  office: {
    line1: 'SF 003, Parsvnath Plaza',
    line2: 'Vibhuti Khund, Near Summit Building',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    pin: '206010',
    country: 'India',
    fullAddress:
      'SF 003, Parsvnath Plaza, Vibhuti Khund, Lucknow, Near Summit Building, PIN 206010, Uttar Pradesh, India.',
  },
  market: 'Lucknow, Uttar Pradesh, India',
  industryScope: [
    'Solar Energy',
    'Renewable Energy',
    'New Energy Solutions',
  ],
  futureVision:
    'Starting with dedicated rooftop and ground-mounted solar infrastructure in Lucknow and Uttar Pradesh, structured to scale into energy storage, microgrids, and broader new-energy solutions.',
  socialLinks: [
    { label: 'LinkedIn', href: '#linkedin', platform: 'linkedin', status: 'placeholder' },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/satyasolarsolution',
      platform: 'instagram',
      status: 'configured',
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/satyasolarsolution/',
      platform: 'facebook',
      status: 'configured',
    },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/@SatyaSolarSolution',
      platform: 'youtube',
      status: 'configured',
    },
  ] as SocialLink[],
  copyrightYear: new Date().getFullYear(),
} as const;
