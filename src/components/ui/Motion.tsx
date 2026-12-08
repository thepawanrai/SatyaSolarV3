import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right' | 'none';
  delayMs?: number;
}

export function Reveal({
  children,
  className = '',
  direction = 'up',
  delayMs = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    direction === 'up'
      ? 'translate-y-6'
      : direction === 'left'
        ? '-translate-x-6'
        : direction === 'right'
          ? 'translate-x-6'
          : '';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
        visible ? 'opacity-100 translate-x-0 translate-y-0' : `opacity-0 ${hiddenTransform}`
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function ImageReveal({ children, className = '', delayMs = 0 }: ImageRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`relative overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        revealed ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.97]'
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface CountUpMetricProps {
  target: number;
  suffix?: string;
  label: string;
}

export function CountUpMetric({ target, suffix = '', label }: CountUpMetricProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [value, setValue] = useState(target);
  const animatedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setValue(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !animatedRef.current) {
            animatedRef.current = true;
            const duration = 900;
            const startTime = performance.now();

            const tick = (now: number) => {
              const elapsed = now - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setValue(Math.max(1, Math.round(target * eased)));
              if (progress < 1) {
                requestAnimationFrame(tick);
              }
            };

            requestAnimationFrame(tick);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="space-y-1">
      <p className="font-display font-mono-tabular text-3xl sm:text-4xl font-extrabold text-[#164059] dark:text-[#F9FAFB] tracking-tight">
        {value}
        <span className="text-[#217B3F] dark:text-[#FBD40B]">{suffix}</span>
      </p>
      <p className="text-xs sm:text-sm font-medium text-[#64748B] dark:text-[#CBD5E1]">{label}</p>
    </div>
  );
}

interface RotatingSolarEmblemProps {
  onClick?: () => void;
  href?: string;
  label?: string;
  className?: string;
}

export function RotatingSolarEmblem({
  onClick,
  href,
  label = 'Explore Clean Solar Power',
  className = '',
}: RotatingSolarEmblemProps) {
  const content = (
    <div
      className={`group relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center rounded-full bg-[#102F42]/90 border border-white/20 backdrop-blur-md shadow-xl transition-transform duration-300 hover:scale-105 ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full animate-solor-spin p-1.5"
        aria-hidden="true"
      >
        <defs>
          <path
            id="solor-circle-text-path"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill="#FDE45C"
          fontSize="9.6"
          fontWeight="700"
          letterSpacing="2.6"
          className="font-display uppercase"
        >
          <textPath
            href="#solor-circle-text-path"
            textLength="266"
            lengthAdjust="spacing"
          >
            Satya Solar Solution, Lucknow •
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 m-auto w-11 h-11 rounded-full bg-[#FBD40B] group-hover:bg-[#E5BE00] text-[#111827] flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:rotate-45">
        <ArrowDownRight className="w-5 h-5" aria-hidden="true" />
      </span>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        aria-label={label}
        className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FBD40B] rounded-full"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="inline-block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FBD40B] rounded-full"
    >
      {content}
    </button>
  );
}
