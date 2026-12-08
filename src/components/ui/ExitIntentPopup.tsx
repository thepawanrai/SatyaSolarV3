import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';
import { Modal } from './Modal';
import { ContactForm } from './ContactForm';

const EXIT_STORAGE_KEY = 'satya_exit_popup_last_shown';

export function ExitIntentPopup() {
  const { settings } = useSiteSettings();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const isAdminRoute = location.pathname.startsWith('/admin');

  useEffect(() => {
    if (!settings.exitIntentPopup.enabled || isAdminRoute) return;

    const cooldownMs = Math.max(1, settings.exitIntentPopup.cooldownHours || 24) * 60 * 60 * 1000;
    const canShow = () => {
      try {
        const last = Number(localStorage.getItem(EXIT_STORAGE_KEY) || 0);
        return Date.now() - last > cooldownMs;
      } catch {
        return true;
      }
    };

    const triggerPopup = () => {
      if (!canShow()) return;
      try {
        localStorage.setItem(EXIT_STORAGE_KEY, String(Date.now()));
      } catch {
        // Ignore
      }
      setIsOpen(true);
    };

    const handleMouseOut = (e: MouseEvent) => {
      if (e.clientY <= 8 && !e.relatedTarget) {
        triggerPopup();
      }
    };

    // Mobile-friendly gentle alternative after 35s dwell + user scroll past 55%
    let dwellReached = false;
    const dwellTimer = setTimeout(() => {
      dwellReached = true;
    }, 35000);

    const handleScroll = () => {
      if (!dwellReached || window.innerWidth >= 1024) return;
      const scrollRatio =
        (window.scrollY + window.innerHeight) / Math.max(1, document.documentElement.scrollHeight);
      if (scrollRatio > 0.65) {
        triggerPopup();
      }
    };

    document.addEventListener('mouseout', handleMouseOut);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearTimeout(dwellTimer);
      document.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [settings.exitIntentPopup.enabled, settings.exitIntentPopup.cooldownHours, isAdminRoute]);

  if (isAdminRoute) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      title={settings.exitIntentPopup.headline}
      subtitle={settings.exitIntentPopup.description}
    >
      <ContactForm
        defaultSegment="Residential Solar"
        source="exit_intent_popup"
        submitLabel={settings.exitIntentPopup.ctaLabel}
        compact
      />
    </Modal>
  );
}
