import { GENERATED_ASSETS } from '../../data/siteContent';
import { type BreadcrumbItem } from '../ui/Breadcrumbs';

interface PageBannerProps {
  breadcrumbs?: BreadcrumbItem[];
  kicker?: string;
  title: string;
  subtitle?: string;
}

export function PageBanner({ title }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800 py-10 sm:py-14">
      <img
        src={GENERATED_ASSETS.heroSolarRooftop}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0A1E2B]/65 via-[#102F42]/50 to-[#0A1E2B]/70"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white drop-shadow-sm max-w-4xl mx-auto">
          {title}
        </h3>
      </div>
    </section>
  );
}
