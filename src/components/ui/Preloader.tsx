import { useEffect, useState } from 'react';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';
import preloaderGif from '../../assets/images/preloader.gif';

export function Preloader() {
  const { settings } = useSiteSettings();
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 5000);
    const hideTimer = setTimeout(() => setVisible(false), 5400);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#faf8fb] p-6 transition-all duration-400 ease-out ${
        fading ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      <img
        src={preloaderGif}
        alt={`${settings.brandName} loading animation`}
        className="w-full max-w-[380px] sm:max-w-[440px] h-auto object-contain select-none"
      />
    </div>
  );
}
