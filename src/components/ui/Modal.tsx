import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brand';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, subtitle, children }: ModalProps) {
  const { settings } = useSiteSettings();
  const brandName = settings.brandName || BRAND_CONFIG.brandName;
  const headerLogo = settings.logoPath || '/images/logo-header.png';

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#111827]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
    >
      <div className="relative w-full max-w-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl overflow-hidden max-h-[90dvh] flex flex-col">
        <div className="relative px-4 sm:px-6 pt-5 sm:pt-6 pb-4 sm:pb-5 border-b border-slate-100 dark:border-slate-700 text-center">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-3 right-3 sm:top-3.5 sm:right-3.5 p-2 rounded-lg text-[#64748B] hover:text-[#164059] dark:text-[#CBD5E1] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="flex flex-col items-center">
            <div className="inline-flex items-center justify-center rounded-lg dark:bg-white dark:px-2.5 dark:py-1 mb-2.5 sm:mb-3">
              <img
                src={headerLogo}
                alt={brandName}
                className="h-7 sm:h-9 w-auto object-contain"
              />
            </div>
            <h3
              id="modal-heading"
              className="text-base sm:text-xl font-bold text-[#164059] dark:text-[#F9FAFB] leading-snug px-8 text-balance"
            >
              {title}
            </h3>
            {subtitle ? (
              <p className="mt-1.5 text-xs sm:text-sm text-[#64748B] dark:text-[#CBD5E1] max-w-md mx-auto">
                {subtitle}
              </p>
            ) : null}
          </div>
        </div>
        <div className="p-4 sm:p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
