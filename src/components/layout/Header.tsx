import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Award,
  BatteryCharging,
  Briefcase,
  Building2,
  Calculator,
  ChevronDown,
  CreditCard,
  Factory,
  FileText,
  FolderKanban,
  Gauge,
  Gift,
  GraduationCap,
  Handshake,
  HeartPulse,
  Home,
  Hotel,
  Image,
  Info,
  Landmark,
  Layers,
  Menu,
  MessageSquare,
  Phone,
  Scale,
  ShieldCheck,
  Sun,
  TrendingUp,
  Users,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import {
  MAIN_NAVIGATION,
  type NavGroup,
  type NavIconKey,
  type NavItem,
  type NavSubItem,
} from '../../config/navigation';
import { useConsultation } from '../../contexts/ConsultationContext';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';
import { trackConversionEvent } from '../../utils/analytics';
import { BrandWordmark } from './BrandWordmark';
import { PrimaryButton } from '../ui/Button';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

const NAV_ICON_MAP: Record<NavIconKey, LucideIcon> = {
  sun: Sun,
  battery: BatteryCharging,
  zap: Zap,
  shield: ShieldCheck,
  trending: TrendingUp,
  calculator: Calculator,
  gauge: Gauge,
  factory: Factory,
  building: Building2,
  hotel: Hotel,
  heart: HeartPulse,
  graduation: GraduationCap,
  home: Home,
  landmark: Landmark,
  layers: Layers,
  gift: Gift,
  handshake: Handshake,
  users: Users,
  briefcase: Briefcase,
  scale: Scale,
  image: Image,
  folder: FolderKanban,
  quote: MessageSquare,
  info: Info,
  file: FileText,
  award: Award,
  card: CreditCard,
};

function getSubItemGroups(item: NavItem): NavGroup[] {
  if (item.groups && item.groups.length > 0) return item.groups;
  if (item.children && item.children.length > 0) {
    return [{ title: item.label, items: item.children }];
  }
  return [];
}

function getAllSubItems(item: NavItem): NavSubItem[] {
  if (item.groups && item.groups.length > 0) {
    return item.groups.flatMap((group) => group.items);
  }
  return item.children ?? [];
}

export function Header() {
  const location = useLocation();
  const { openConsultation } = useConsultation();
  const { settings, getPhoneHref, getWhatsappHref } = useSiteSettings();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const handleToggleMobileExpand = (label: string) => {
    setMobileExpanded((prev) => (prev === label ? null : label));
  };

  const activeMegaMenuItem = MAIN_NAVIGATION.find(
    (item) => item.label === openDropdown && getSubItemGroups(item).length > 0,
  );
  const activeGroups = activeMegaMenuItem ? getSubItemGroups(activeMegaMenuItem) : [];

  const renderDesktopItem = (item: NavItem) => {
    const subItems = getAllSubItems(item);
    const hasSubmenu = subItems.length > 0;

    if (!hasSubmenu) {
      return (
        <NavLink
          key={item.to}
          to={item.to}
          onMouseEnter={() => setOpenDropdown(null)}
          className={({ isActive }) =>
            `text-[14px] font-medium whitespace-nowrap shrink-0 py-2 transition-colors border-b-2 ${
              isActive
                ? 'text-[#217B3F] dark:text-[#63A838] border-[#FBD40B]'
                : 'text-[#164059] dark:text-[#CBD5E1] border-transparent hover:text-[#217B3F] dark:hover:text-[#F9FAFB]'
            }`
          }
        >
          {item.label}
        </NavLink>
      );
    }

    const isChildActive = subItems.some(
      (sub) => location.pathname === sub.to || location.pathname.startsWith(`${sub.to}/`),
    );
    const isMenuOpen = openDropdown === item.label;
    const isLabelOnlyTrigger = item.to === '#';

    return (
      <div
        key={`${item.label}-${item.to}`}
        onMouseEnter={() => setOpenDropdown(item.label)}
        className="flex items-center"
      >
        {isLabelOnlyTrigger ? (
          <button
            type="button"
            onClick={() => setOpenDropdown((prev) => (prev === item.label ? null : item.label))}
            aria-expanded={isMenuOpen}
            className={`inline-flex items-center gap-1 text-[14px] font-medium whitespace-nowrap shrink-0 py-2 transition-colors border-b-2 cursor-pointer ${
              isMenuOpen || isChildActive
                ? 'text-[#217B3F] dark:text-[#63A838] border-[#217B3F] dark:border-[#FBD40B]'
                : 'text-[#164059] dark:text-[#CBD5E1] border-transparent hover:text-[#217B3F] dark:hover:text-[#F9FAFB]'
            }`}
          >
            <span>{item.label}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 opacity-75 transition-transform duration-200 ${
                isMenuOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        ) : (
          <NavLink
            to={item.to}
            onClick={() => setOpenDropdown(null)}
            className={({ isActive }) =>
              `inline-flex items-center gap-1 text-[14px] font-medium whitespace-nowrap shrink-0 py-2 transition-colors border-b-2 ${
                isMenuOpen || isActive || isChildActive
                  ? 'text-[#217B3F] dark:text-[#63A838] border-[#217B3F] dark:border-[#FBD40B]'
                  : 'text-[#164059] dark:text-[#CBD5E1] border-transparent hover:text-[#217B3F] dark:hover:text-[#F9FAFB]'
              }`
            }
          >
            <span>{item.label}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 opacity-75 transition-transform duration-200 ${
                isMenuOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </NavLink>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Top Contact Utility Bar - Call & WhatsApp Only (Desktop Only) */}
      <div className="hidden lg:block bg-[#102F42] dark:bg-[#0B111C] text-white border-b border-[#164059]/70 text-xs">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-2 sm:gap-4">
          <a
            href={getPhoneHref()}
            onClick={() => trackConversionEvent('phone_click', { location: 'top_header' })}
            className="inline-flex items-center gap-1.5 text-white hover:opacity-85 transition-opacity font-medium min-h-[28px] whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#FBD40B] shrink-0" aria-hidden="true" />
            <span className="text-white">Call:</span>
            <span className="font-mono-tabular font-semibold text-white">{settings.contactPhone}</span>
          </a>

          <a
            href={getWhatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversionEvent('whatsapp_click', { location: 'top_header' })}
            className="inline-flex items-center gap-1.5 text-white hover:opacity-85 transition-opacity font-medium min-h-[28px] whitespace-nowrap"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
            <span className="text-white">WhatsApp</span>
            <span className="hidden sm:inline font-mono-tabular font-semibold text-white">
              : {settings.contactPhone}
            </span>
          </a>
        </div>
      </div>

      <header
        onMouseLeave={() => setOpenDropdown(null)}
        className="sticky top-0 z-40 bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800"
      >
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 lg:gap-8">
          {/* Left: Brand Wordmark */}
          <div onMouseEnter={() => setOpenDropdown(null)}>
            <BrandWordmark />
          </div>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center justify-center gap-5 xl:gap-7"
          >
            {MAIN_NAVIGATION.map(renderDesktopItem)}
          </nav>

          {/* Right: Primary Consultation CTA (Desktop) & Mobile Menu Toggle */}
          <div
            onMouseEnter={() => setOpenDropdown(null)}
            className="flex items-center gap-2 sm:gap-3 shrink-0"
          >
            <div className="hidden lg:flex items-center">
              <PrimaryButton
                onClick={() => {
                  setOpenDropdown(null);
                  openConsultation('Residential Solar');
                }}
                className="text-xs px-4 py-2 min-h-[38px]"
              >
                Get Free Consultation
              </PrimaryButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 dark:border-slate-700 text-[#164059] dark:text-[#F9FAFB] hover:bg-[#EAF5EE]/50 dark:hover:bg-[#1F2937] transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Content-Sized Polar White Mega Menu Card (Desktop Hover / Toggle) */}
        {activeMegaMenuItem ? (
          <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-full pt-1.5 z-50 w-[min(920px,calc(100vw-2rem))]">
            <div className="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl p-5 lg:p-6">
              <div
                className={`grid gap-6 divide-x divide-slate-200/80 dark:divide-slate-700/80 ${
                  activeGroups.length >= 4
                    ? 'grid-cols-4'
                    : activeGroups.length === 3
                      ? 'grid-cols-3'
                      : activeGroups.length === 2
                        ? 'grid-cols-2'
                        : 'grid-cols-1'
                }`}
              >
                {activeGroups.map((group, groupIdx) => (
                  <div
                    key={group.title}
                    className={groupIdx > 0 ? 'pl-6' : ''}
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400 mb-3">
                      {group.title}
                    </p>
                    <div className="space-y-1.5">
                      {group.items.map((sub) => {
                        const Icon = sub.icon ? NAV_ICON_MAP[sub.icon] : Layers;
                        const isCurrent =
                          location.pathname === sub.to ||
                          location.pathname.startsWith(`${sub.to}/`);
                        return (
                          <Link
                            key={`${group.title}-${sub.to}-${sub.label}`}
                            to={sub.to}
                            onClick={() => setOpenDropdown(null)}
                            className={`group flex items-start gap-3 p-2 -mx-2 rounded-xl transition-colors ${
                              isCurrent
                                ? 'bg-[#EAF5EE]/70 dark:bg-[#263244]'
                                : 'hover:bg-[#EAF5EE]/50 dark:hover:bg-[#263244]'
                            }`}
                          >
                            <Icon
                              className={`w-[18px] h-[18px] shrink-0 mt-0.5 transition-colors ${
                                isCurrent
                                  ? 'text-[#217B3F] dark:text-[#FBD40B]'
                                  : 'text-[#164059] dark:text-[#CBD5E1] group-hover:text-[#217B3F] dark:group-hover:text-[#FBD40B]'
                              }`}
                              aria-hidden="true"
                            />
                            <div>
                              <span
                                className={`block text-sm font-bold leading-snug transition-colors ${
                                  isCurrent
                                    ? 'text-[#217B3F] dark:text-[#FBD40B]'
                                    : 'text-[#164059] dark:text-[#F9FAFB] group-hover:text-[#217B3F] dark:group-hover:text-[#FBD40B]'
                                }`}
                              >
                                {sub.label}
                              </span>
                              {sub.description ? (
                                <span className="block text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1] mt-0.5">
                                  {sub.description}
                                </span>
                              ) : null}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {/* Mobile Navigation Drawer */}
        {mobileOpen ? (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] max-h-[calc(100dvh-4rem)] overflow-y-auto shadow-xl">
            <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
              {MAIN_NAVIGATION.map((item) => {
                const groups = getSubItemGroups(item);
                const hasSubmenu = groups.length > 0;
                const isExpanded = mobileExpanded === item.label;

                if (!hasSubmenu) {
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `block px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                          isActive
                            ? 'bg-[#EAF5EE] dark:bg-[#1F2937] text-[#217B3F] dark:text-[#63A838]'
                            : 'text-[#164059] dark:text-[#F9FAFB] hover:bg-[#EAF5EE]/50 dark:hover:bg-[#1F2937]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  );
                }

                return (
                  <div key={`${item.label}-${item.to}`} className="rounded-lg overflow-hidden">
                    <div className="flex items-center justify-between">
                      {item.to === '#' ? (
                        <button
                          type="button"
                          onClick={() => handleToggleMobileExpand(item.label)}
                          className="flex-1 text-left px-3 py-2.5 text-sm font-semibold text-[#164059] dark:text-[#F9FAFB] cursor-pointer"
                        >
                          {item.label}
                        </button>
                      ) : (
                        <Link
                          to={item.to}
                          onClick={() => setMobileOpen(false)}
                          className="flex-1 px-3 py-2.5 text-sm font-semibold text-[#164059] dark:text-[#F9FAFB]"
                        >
                          {item.label}
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => handleToggleMobileExpand(item.label)}
                        aria-expanded={isExpanded}
                        aria-label={`Toggle ${item.label} submenu`}
                        className="p-2.5 text-[#64748B] dark:text-[#CBD5E1] cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    {isExpanded ? (
                      <div className="pl-4 pb-3 space-y-3 border-l border-slate-200 dark:border-slate-700 ml-3">
                        {groups.map((group) => (
                          <div key={group.title} className="space-y-1">
                            <p className="px-3 pt-1 text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                              {group.title}
                            </p>
                            {group.items.map((sub) => {
                              const Icon = sub.icon ? NAV_ICON_MAP[sub.icon] : Layers;
                              return (
                                <Link
                                  key={`${group.title}-${sub.to}-${sub.label}`}
                                  to={sub.to}
                                  onClick={() => setMobileOpen(false)}
                                  className="flex items-center gap-2.5 px-3 py-2 rounded-md text-xs font-semibold text-[#164059] dark:text-[#CBD5E1] hover:text-[#217B3F] dark:hover:text-[#63A838]"
                                >
                                  <Icon className="w-3.5 h-3.5 shrink-0 opacity-80" aria-hidden="true" />
                                  <span>{sub.label}</span>
                                </Link>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}

              <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={getPhoneHref()}
                    onClick={() => trackConversionEvent('phone_click', { location: 'mobile_drawer' })}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-bold text-[#164059] dark:text-[#F9FAFB]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#217B3F] dark:text-[#FBD40B]" aria-hidden="true" />
                    <span>Call Us</span>
                  </a>
                  <a
                    href={getWhatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversionEvent('whatsapp_click', { location: 'mobile_drawer' })}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-full bg-[#217B3F] text-white text-xs font-bold"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
                <PrimaryButton
                  onClick={() => {
                    setMobileOpen(false);
                    openConsultation('Residential Solar');
                  }}
                  className="w-full"
                >
                  Get Free Consultation
                </PrimaryButton>
              </div>
            </nav>
          </div>
        ) : null}
      </header>
    </>
  );
}
