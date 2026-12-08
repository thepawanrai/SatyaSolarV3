import { Link } from 'react-router-dom';
import { BRAND_CONFIG } from '../../config/brand';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';

export function BrandWordmark({
  variant = 'header',
  className = '',
}: {
  variant?: 'header' | 'footer';
  className?: string;
}) {
  const { settings } = useSiteSettings();
  const brandName = settings.brandName || BRAND_CONFIG.brandName;

  if (variant === 'footer') {
    return (
      <Link
        to="/"
        className={`inline-flex items-center rounded-xl bg-white px-3.5 py-2.5 shadow-sm border border-white/20 shrink-0 focus-visible:outline-2 focus-visible:outline-[#FBD40B] ${className}`}
      >
        <img
          src="/images/logo-footer.png"
          alt={`${brandName} - Satya Apnao, Bijli Bachao`}
          className="h-11 sm:h-12 w-auto object-contain"
        />
      </Link>
    );
  }

  const headerLogo = settings.logoPath || '/images/logo-header.png';

  return (
    <Link
      to="/"
      className={`inline-flex items-center shrink-0 max-w-[calc(100vw-5.5rem)] sm:max-w-none rounded-lg dark:bg-white dark:px-2.5 dark:py-1 focus-visible:outline-2 focus-visible:outline-[#FBD40B] ${className}`}
    >
      <img
        src={headerLogo}
        alt={brandName}
        className="h-8 sm:h-9 w-auto max-w-full object-contain"
      />
    </Link>
  );
}
