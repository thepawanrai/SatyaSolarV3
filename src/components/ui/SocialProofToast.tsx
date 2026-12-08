import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Sun, X } from 'lucide-react';

interface SocialProofItem {
  id: string;
  headline: string;
  detail: string;
  tag: string;
  image?: string;
}

const DEFAULT_SOCIAL_PROOF: SocialProofItem[] = [
  {
    id: 'sp-anita-devi',
    headline: 'Anita Devi · Gomti Nagar',
    detail: 'Residential Rooftop Solar',
    tag: 'Happy Customer · Lucknow',
    image: 'https://plain-apac-prod-public.komododecks.com/202611/20/LM4fSkznmgWZjldSEE2Z/image.png',
  },
  {
    id: 'sp-rajesh-sharma',
    headline: 'Rajesh Sharma · Vibhuti Khand',
    detail: 'Commercial Rooftop Solar',
    tag: 'Happy Customer · Lucknow',
    image: 'https://plain-apac-prod-public.komododecks.com/202611/20/hu0AsyJjWpmFAK2yGW1P/image.png',
  },
  {
    id: 'sp-ankit-singh',
    headline: 'Ankit Singh · Indira Nagar',
    detail: 'Hybrid Solar System',
    tag: 'Happy Customer · Lucknow',
    image: 'https://plain-apac-prod-public.komododecks.com/202611/20/O86bhH3wRf1lxufHesnj/image.png',
  },
  {
    id: 'sp-mahesh-agarwal',
    headline: 'Mahesh Agarwal · Lucknow',
    detail: 'Commercial & Industrial Solar',
    tag: 'Happy Customer · UP',
    image: 'https://plain-apac-prod-public.komododecks.com/202611/20/TGZfFW7JOaFGQoJxkdzE/image.png',
  },
  {
    id: 'sp-sunita-mishra',
    headline: 'Sunita Mishra · Aliganj',
    detail: 'PM Surya Ghar Consultation',
    tag: 'Happy Customer · Lucknow',
    image: 'https://plain-apac-prod-public.komododecks.com/202611/20/RY6HYnFJMehPJqRXyvDQ/image.png',
  },
];

const DISPLAY_DURATION_MS = 4000;
const GAP_DURATION_MS = 3000;
const INITIAL_DELAY_MS = 5900;
const ACTIVE_WINDOW_MS = 60000;

export function SocialProofToast() {
  const location = useLocation();
  const openedAtRef = useRef<number>(Date.now());
  const [items, setItems] = useState<SocialProofItem[]>(DEFAULT_SOCIAL_PROOF);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [hasExpired, setHasExpired] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const isAdmin = location.pathname.startsWith('/admin');

  useEffect(() => {
    fetch('/api/v1/testimonials')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.items) && data.items.length > 0) {
          const mapped: SocialProofItem[] = data.items.slice(0, 8).map(
            (t: {
              _id: string;
              clientName: string;
              roleOrLocality?: string;
              segment?: string;
              quote?: string;
            }) => ({
              id: t._id,
              headline: `${t.clientName}${t.roleOrLocality ? ` · ${t.roleOrLocality}` : ''}`,
              detail: t.quote ? t.quote.slice(0, 60) + (t.quote.length > 60 ? '…' : '') : 'Satya Solar Solution Client',
              tag: `Happy Customer · ${t.segment || 'Lucknow'}`,
            }),
          );
          setItems(mapped);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (isAdmin || dismissed || hasExpired) return;
    const remainingMs = Math.max(0, ACTIVE_WINDOW_MS - (Date.now() - openedAtRef.current));
    const expiryTimer = setTimeout(() => {
      setHasExpired(true);
      setIsVisible(false);
    }, remainingMs);
    return () => clearTimeout(expiryTimer);
  }, [isAdmin, dismissed, hasExpired]);

  useEffect(() => {
    if (isAdmin || dismissed || hasStarted || hasExpired) return;
    const starter = setTimeout(() => {
      if (Date.now() - openedAtRef.current >= ACTIVE_WINDOW_MS) {
        setHasExpired(true);
        setIsVisible(false);
        return;
      }
      setHasStarted(true);
      setIsVisible(true);
    }, INITIAL_DELAY_MS);
    return () => clearTimeout(starter);
  }, [isAdmin, dismissed, hasStarted, hasExpired]);

  useEffect(() => {
    if (isAdmin || dismissed || isPaused || !hasStarted || hasExpired) return;

    if (isVisible) {
      const hideTimer = setTimeout(() => {
        setIsVisible(false);
      }, DISPLAY_DURATION_MS);
      return () => clearTimeout(hideTimer);
    }

    const nextTimer = setTimeout(() => {
      if (Date.now() - openedAtRef.current >= ACTIVE_WINDOW_MS) {
        setHasExpired(true);
        setIsVisible(false);
        return;
      }
      setCurrentIndex((prev) => (prev + 1) % items.length);
      setIsVisible(true);
    }, GAP_DURATION_MS);
    return () => clearTimeout(nextTimer);
  }, [isVisible, isPaused, dismissed, isAdmin, hasStarted, hasExpired, items.length]);

  if (isAdmin || dismissed || hasExpired || items.length === 0) return null;

  const activeItem = items[currentIndex % items.length];

  return (
    <div
      className="fixed bottom-3 left-14 sm:bottom-4 sm:left-[72px] z-30 pointer-events-none w-[215px] sm:w-[255px] max-w-[calc(100vw-7.25rem)]"
      aria-live="polite"
    >
      <AnimatePresence mode="wait">
        {isVisible ? (
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="pointer-events-auto relative overflow-hidden rounded-xl bg-white border border-slate-200 shadow-lg p-2.5 pr-7"
          >
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss customer highlight"
              className="absolute top-2 right-2 p-0.5 rounded text-[#64748B] hover:text-[#164059] cursor-pointer transition-colors"
            >
              <X className="w-3 h-3" aria-hidden="true" />
            </button>

            <Link to="/testimonials" className="flex items-center gap-2.5 group">
              {activeItem.image ? (
                <span className="w-9 h-9 rounded-full overflow-hidden border-[1.5px] border-[#FBD40B] bg-[#EAF5EE] shrink-0 shadow-sm">
                  <img
                    src={activeItem.image}
                    alt={activeItem.headline}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </span>
              ) : (
                <span className="w-9 h-9 rounded-full bg-[#EAF5EE] border border-[#217B3F]/20 flex items-center justify-center shrink-0">
                  <Sun className="w-4 h-4 text-[#FBD40B]" aria-hidden="true" />
                </span>
              )}

              <div className="min-w-0 flex-1">
                <p className="inline-flex items-center gap-1 text-[10px] font-bold text-[#217B3F] leading-tight">
                  <CheckCircle2 className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{activeItem.tag}</span>
                </p>
                <p className="text-[11px] font-bold text-[#164059] mt-0.5 group-hover:text-[#217B3F] transition-colors truncate leading-tight">
                  {activeItem.headline}
                </p>
                <p className="text-[10px] leading-tight text-[#64748B] mt-0.5 truncate">
                  {activeItem.detail}
                </p>
              </div>
            </Link>

            {/* 4-second countdown indicator */}
            {!isPaused ? (
              <motion.div
                key={`bar-${activeItem.id}`}
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: DISPLAY_DURATION_MS / 1000, ease: 'linear' }}
                style={{ transformOrigin: 'left' }}
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FBD40B] to-[#217B3F]"
              />
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
