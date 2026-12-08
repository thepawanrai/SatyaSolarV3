export type NavIconKey =
  | 'sun'
  | 'battery'
  | 'zap'
  | 'shield'
  | 'trending'
  | 'calculator'
  | 'gauge'
  | 'factory'
  | 'building'
  | 'hotel'
  | 'heart'
  | 'graduation'
  | 'home'
  | 'landmark'
  | 'layers'
  | 'gift'
  | 'handshake'
  | 'users'
  | 'briefcase'
  | 'scale'
  | 'image'
  | 'folder'
  | 'quote'
  | 'info'
  | 'file'
  | 'award'
  | 'card';

export interface NavSubItem {
  label: string;
  to: string;
  description?: string;
  icon?: NavIconKey;
}

export interface NavGroup {
  title: string;
  items: NavSubItem[];
}

export interface NavItem {
  label: string;
  to: string;
  children?: NavSubItem[];
  groups?: NavGroup[];
}

export const MAIN_NAVIGATION: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Service', to: '/services' },
  {
    label: 'Solutions',
    to: '/solar-solutions',
    groups: [
      {
        title: 'Solar Architectures',
        items: [
          {
            label: 'On-Grid Solar',
            to: '/solar-solutions/on-grid',
            icon: 'sun',
            description: 'Grid-tied rooftop plants with net metering & subsidy.',
          },
          {
            label: 'Off-Grid Solar',
            to: '/solar-solutions/off-grid',
            icon: 'battery',
            description: 'Independent battery systems for remote sites and farms.',
          },
          {
            label: 'Hybrid Solar',
            to: '/solar-solutions/hybrid',
            icon: 'zap',
            description: 'Dual net-metering savings with automatic battery backup.',
          },
        ],
      },
      {
        title: 'Subsidy & Financing',
        items: [
          {
            label: 'PM Surya Ghar Yojana',
            to: '/pm-surya-ghar-yojana',
            icon: 'shield',
            description: 'Claim up to ₹78,000 DBT central residential subsidy.',
          },
          {
            label: 'Solar Finance & EMI',
            to: '/finance',
            icon: 'trending',
            description: 'Low-interest JanSamarth loans and monthly EMI plans.',
          },
        ],
      },
      {
        title: 'Solar Calculators',
        items: [
          {
            label: 'Solar Installation Calculator',
            to: '/calculators/solar-installation',
            icon: 'calculator',
            description: 'Estimate required kW capacity, roof space, and budget.',
          },
          {
            label: 'Solar Energy Calculator',
            to: '/calculators/solar-energy',
            icon: 'gauge',
            description: 'Forecast annual kWh generation and utility bill savings.',
          },
        ],
      },
    ],
  },
  {
    label: 'Industries',
    to: '/industries',
    groups: [
      {
        title: 'Commercial & Industrial',
        items: [
          {
            label: 'Manufacturing',
            to: '/industries/manufacturing',
            icon: 'factory',
            description: 'High-capacity C&I solar plants for factories and sheds.',
          },
          {
            label: 'Commercial Buildings',
            to: '/industries/commercial-buildings',
            icon: 'building',
            description: 'Cut daytime HVAC power costs for offices and malls.',
          },
          {
            label: 'Hotels',
            to: '/industries/hotels',
            icon: 'hotel',
            description: 'Quiet clean solar power for hospitality properties.',
          },
        ],
      },
      {
        title: 'Healthcare & Education',
        items: [
          {
            label: 'Hospitals',
            to: '/industries/hospitals',
            icon: 'heart',
            description: 'Reliable solar and hybrid backup for critical medical loads.',
          },
          {
            label: 'Educational Institutions',
            to: '/industries/educational-institutions',
            icon: 'graduation',
            description: 'Lower daytime electricity expenses across campuses.',
          },
        ],
      },
      {
        title: 'Housing & Public Sector',
        items: [
          {
            label: 'Housing',
            to: '/industries/housing',
            icon: 'home',
            description: 'Tailored rooftop solar for homes and housing societies.',
          },
          {
            label: 'Government & PSUs',
            to: '/industries/government-psus',
            icon: 'landmark',
            description: 'Compliant turnkey solar EPC for public buildings.',
          },
          {
            label: 'All Industries',
            to: '/industries',
            icon: 'layers',
            description: 'Compare sector metrics, challenges, and ROI timelines.',
          },
        ],
      },
    ],
  },
  {
    label: 'Resources',
    to: '#',
    groups: [
      {
        title: 'Programs & Partners',
        items: [
          {
            label: 'Refer & Earn',
            to: '/refer-and-earn',
            icon: 'gift',
            description: 'Earn rewards when friends and family install solar.',
          },
          {
            label: 'Channel Partner',
            to: '/become-a-channel-partner',
            icon: 'handshake',
            description: 'Collaborate with our EPC team across Uttar Pradesh.',
          },
          {
            label: 'Partner',
            to: '/partners',
            icon: 'users',
            description: 'Explore our technology, banking, and brand tie-ups.',
          },
        ],
      },
      {
        title: 'Finance & Projects',
        items: [
          {
            label: 'Finance',
            to: '/finance',
            icon: 'trending',
            description: 'Check JanSamarth solar loans, EMIs, and subsidy slabs.',
          },
          {
            label: 'Portfolio',
            to: '/portfolio',
            icon: 'folder',
            description: 'Inspect completed residential and commercial projects.',
          },
          {
            label: 'Gallery',
            to: '/gallery',
            icon: 'image',
            description: 'View real Lucknow rooftop mounting and wiring quality.',
          },
        ],
      },
      {
        title: 'Reviews, Careers & Legal',
        items: [
          {
            label: 'Testimonials',
            to: '/testimonials',
            icon: 'quote',
            description: 'Read verified feedback from Lucknow homeowners.',
          },
          {
            label: 'Careers',
            to: '/careers',
            icon: 'briefcase',
            description: 'Explore BDE, Relationship Manager, and Field openings.',
          },
          {
            label: 'Legal',
            to: '/legal',
            icon: 'scale',
            description: 'Review privacy policy, terms, and compliance guides.',
          },
        ],
      },
    ],
  },
  {
    label: 'About',
    to: '/about',
    groups: [
      {
        title: 'Who We Are',
        items: [
          {
            label: 'About',
            to: '/about',
            icon: 'info',
            description: 'Our mission, engineering standards, and Lucknow journey.',
          },
          {
            label: 'Company Profile',
            to: '/about/company-profile',
            icon: 'file',
            description: 'Turnkey EPC execution, quality checks, and credentials.',
          },
        ],
      },
      {
        title: 'People & Recognition',
        items: [
          {
            label: 'Leadership Team',
            to: '/about/leadership-team',
            icon: 'users',
            description: 'Meet the founders and solar engineers leading operations.',
          },
          {
            label: 'Awards',
            to: '/about/awards',
            icon: 'award',
            description: 'Industry milestones, certifications, and media features.',
          },
        ],
      },
      {
        title: 'Direct Connect',
        items: [
          {
            label: 'Digital Card',
            to: '/anand-yadav',
            icon: 'card',
            description: 'Save direct office contact, WhatsApp, and location details.',
          },
        ],
      },
    ],
  },
  { label: 'Contact', to: '/contact' },
];

export const FOOTER_LINKS = {
  companyAndSupport: [
    { label: 'Help Center', to: '/help-center' },
    { label: 'Legal', to: '/legal' },
    { label: 'Maintenance & Support', to: '/maintenance-support' },
    { label: 'Warranty & Guarantee', to: '/warranty-guarantee' },
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms & Conditions', to: '/terms-and-conditions' },
    { label: 'Cancellation Policy', to: '/cancellation-policy' },
  ],
  solutions: [
    { label: 'On-Grid Solar', to: '/solar-solutions/on-grid' },
    { label: 'Off-Grid Solar', to: '/solar-solutions/off-grid' },
    { label: 'Hybrid Solar', to: '/solar-solutions/hybrid' },
    { label: 'PM Surya Ghar Yojana', to: '/pm-surya-ghar-yojana' },
    { label: 'Solar Finance & EMI', to: '/finance' },
    { label: 'Installation Calculator', to: '/calculators/solar-installation' },
    { label: 'Energy Calculator', to: '/calculators/solar-energy' },
  ],
  quickLinks: [
    { label: 'Digital Card', to: '/anand-yadav' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Careers', to: '/careers' },
    { label: 'FAQs', to: '/faqs' },
    { label: 'Blog', to: '/blog' },
    { label: 'Portfolio', to: '/portfolio' },
    { label: 'Refer & Earn', to: '/refer-and-earn' },
    { label: 'Become a Channel Partner', to: '/become-a-channel-partner' },
  ],
  industries: [
    { label: 'Manufacturing', to: '/industries/manufacturing' },
    { label: 'Housing & Residential', to: '/industries/housing' },
    { label: 'Hospitals & Healthcare', to: '/industries/hospitals' },
    { label: 'Educational Institutions', to: '/industries/educational-institutions' },
    { label: 'Hotels & Hospitality', to: '/industries/hotels' },
    { label: 'Commercial Buildings', to: '/industries/commercial-buildings' },
    { label: 'Government & PSUs', to: '/industries/government-psus' },
  ],
};
