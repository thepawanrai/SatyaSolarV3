import { Link } from 'react-router-dom';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';
import { trackConversionEvent } from '../../utils/analytics';
import { WhatsAppIcon } from './WhatsAppIcon';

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

function GoogleBusinessIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.2 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C17 3.4 14.8 2.5 12.2 2.5 7 2.5 2.8 6.7 2.8 12s4.2 9.5 9.4 9.5c5.4 0 9-3.8 9-9.2 0-.6-.1-1.1-.2-1.6h-8.8Z" />
    </svg>
  );
}

const DEFAULT_GOOGLE_BUSINESS_URL = 'https://share.google/ZSp5bwl8pA0SdbkY3';

export function SocialLinksRow({
  variant = 'topbar',
}: {
  variant?: 'topbar' | 'footer';
}) {
  const { settings, getWhatsappHref } = useSiteSettings();

  const items = [
    {
      id: 'facebook',
      label: 'Facebook',
      url:
        settings.socialLinks.facebook?.trim() || 'https://www.facebook.com/satyasolarsolution/',
      icon: FacebookIcon,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: settings.socialLinks.instagram?.trim() || 'https://www.instagram.com/satyasolarsolution',
      icon: InstagramIcon,
    },
    {
      id: 'youtube',
      label: 'YouTube',
      url: settings.socialLinks.youtube?.trim() || 'https://www.youtube.com/@SatyaSolarSolution',
      icon: YouTubeIcon,
    },
    {
      id: 'google-business',
      label: 'Google My Business',
      url: settings.socialLinks.googleBusiness?.trim() || DEFAULT_GOOGLE_BUSINESS_URL,
      icon: GoogleBusinessIcon,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      url: getWhatsappHref(),
      icon: WhatsAppIcon,
      isWhatsapp: true,
    },
  ];

  const baseClass =
    variant === 'topbar'
      ? 'inline-flex items-center justify-center w-6 h-6 rounded-md text-slate-200 hover:bg-white/15 hover:text-[#FBD40B] transition-colors'
      : 'inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#164059] border border-slate-700/80 text-slate-200 hover:bg-[#FBD40B] hover:text-[#102F42] hover:border-[#FBD40B] transition-colors';

  const iconClass = variant === 'topbar' ? 'w-3.5 h-3.5' : 'w-4 h-4';

  return (
    <div
      className={variant === 'topbar' ? 'flex items-center gap-1' : 'flex flex-wrap items-center gap-2.5 pt-2'}
      aria-label="Social media channels"
    >
      {items.map((item) => {
        const Icon = item.icon;
        if (!item.url) {
          return (
            <Link
              key={item.id}
              to="/contact"
              aria-label={`${item.label} - Connect with Satya Solar Solution`}
              title={`${item.label} - Connect with Satya Solar Solution`}
              className={baseClass}
            >
              <Icon className={iconClass} />
            </Link>
          );
        }

        return (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              if (item.isWhatsapp) {
                trackConversionEvent('whatsapp_click', { location: variant });
              }
            }}
            aria-label={item.label}
            title={item.label}
            className={baseClass}
          >
            <Icon className={iconClass} />
          </a>
        );
      })}
    </div>
  );
}
