import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp, MessagesSquare, Moon, Phone, Sun, X } from 'lucide-react';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';
import { useTheme } from '../../hooks/useTheme';
import { trackConversionEvent } from '../../utils/analytics';
import { ChatbotWidget } from './ChatbotWidget';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingActions() {
  const { getPhoneHref, getWhatsappHref } = useSiteSettings();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [chatOpen, setChatOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const isAdmin = location.pathname.startsWith('/admin');

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 320);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (isAdmin) return null;

  return (
    <>
      {/* Bottom-left utility controls: Scroll to top + Theme switch */}
      <div
        className="fixed bottom-3 left-3 sm:bottom-4 sm:left-4 z-30 flex flex-col items-start gap-2 sm:gap-2.5"
        aria-label="Page utility controls"
      >
        {showScrollTop ? (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            title="Scroll to top"
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 text-[#164059] dark:text-[#F9FAFB] shadow-md hover:border-[#FBD40B] cursor-pointer transition-colors"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : null}

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 text-[#164059] dark:text-[#F9FAFB] shadow-md hover:border-[#FBD40B] cursor-pointer transition-colors"
        >
          {theme === 'light' ? (
            <Moon className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Sun className="w-4 h-4 text-[#FBD40B]" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Bottom-right circular communication CTAs: Call, WhatsApp, Chat */}
      <div
        className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-40 flex flex-col items-center gap-2 sm:gap-3"
        aria-label="Quick communication actions"
      >
        <a
          href={getPhoneHref()}
          onClick={() => trackConversionEvent('phone_click', { location: 'floating_right' })}
          aria-label="Call Satya Solar Solution"
          title="Call Satya Solar Solution"
          className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#164059] dark:bg-[#263244] border border-slate-700/40 dark:border-slate-600 text-white shadow-lg hover:scale-105 transition-transform"
        >
          <Phone className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
        </a>

        <a
          href={getWhatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversionEvent('whatsapp_click', { location: 'floating_right' })}
          aria-label="WhatsApp Satya Solar Solution"
          title="Chat on WhatsApp"
          className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#1FA855] hover:bg-[#198C46] text-white shadow-lg hover:scale-105 transition-all"
        >
          <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6" />
        </a>

        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-label={chatOpen ? 'Close Solar Chat Assistant' : 'Open Solar Chat Assistant'}
          title="Quick Solar Chat"
          aria-expanded={chatOpen}
          className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#FBD40B] hover:bg-[#E5BE00] text-[#111827] shadow-xl border border-[#E5BE00]/60 hover:scale-105 cursor-pointer transition-all"
        >
          {chatOpen ? (
            <X className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
          ) : (
            <span className="relative flex items-center justify-center">
              <MessagesSquare className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              <span
                className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#217B3F] ring-2 ring-[#FBD40B]"
                aria-hidden="true"
              />
            </span>
          )}
        </button>
      </div>

      <ChatbotWidget isOpen={chatOpen} onClose={() => setChatOpen(false)} />
    </>
  );
}
