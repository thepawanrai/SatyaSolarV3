import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { PORTFOLIO_TEMPLATES } from '../../data/siteContent';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { SmartImage } from '../../components/ui/SmartImage';
import { Reveal } from '../../components/ui/Motion';

export function PortfolioSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isMouseDownRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const dragMovedRef = useRef(false);

  const [isDragging, setIsDragging] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const updateScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < maxScroll - 4);
    setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0);
  };

  useEffect(() => {
    updateScrollState();
    const handleResize = () => updateScrollState();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const slideBy = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('article');
    const gap = 24;
    const step = firstCard ? firstCard.offsetWidth + gap : Math.max(300, el.clientWidth / 3);
    el.scrollBy({
      left: direction * step,
      behavior: 'smooth',
    });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    isMouseDownRef.current = true;
    dragMovedRef.current = false;
    startXRef.current = e.pageX;
    startScrollLeftRef.current = el.scrollLeft;
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || !isMouseDownRef.current) return;
    const dx = e.pageX - startXRef.current;
    if (Math.abs(dx) > 6) {
      dragMovedRef.current = true;
      el.scrollLeft = startScrollLeftRef.current - dx;
    }
  };

  const stopDragging = () => {
    if (!isMouseDownRef.current) return;
    isMouseDownRef.current = false;
    setIsDragging(false);
    setTimeout(() => {
      dragMovedRef.current = false;
    }, 0);
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragMovedRef.current) {
      e.preventDefault();
      e.stopPropagation();
      dragMovedRef.current = false;
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-white dark:bg-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              title="Portfolio"
              subtitle="Structured project gallery prepared for verified installations across residential, commercial, industrial, agricultural, institutional, and government sectors."
            />
            <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => slideBy(-1)}
                  disabled={!canScrollLeft}
                  aria-label="Slide to previous portfolio projects"
                  className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1F2937] text-[#164059] dark:text-[#F9FAFB] flex items-center justify-center transition-colors hover:border-[#217B3F] hover:text-[#217B3F] dark:hover:border-[#FBD40B] dark:hover:text-[#FBD40B] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => slideBy(1)}
                  disabled={!canScrollRight}
                  aria-label="Slide to next portfolio projects"
                  className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1F2937] text-[#164059] dark:text-[#F9FAFB] flex items-center justify-center transition-colors hover:border-[#217B3F] hover:text-[#217B3F] dark:hover:border-[#FBD40B] dark:hover:text-[#FBD40B] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#217B3F] dark:text-[#63A838] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Open Full Portfolio</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>

        <div
          ref={trackRef}
          onScroll={updateScrollState}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          onClickCapture={handleClickCapture}
          role="region"
          aria-label="Portfolio project slider"
          className={`mt-10 flex gap-6 overflow-x-auto pb-2 select-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] ${
            isDragging
              ? 'cursor-grabbing'
              : 'scroll-smooth snap-x snap-mandatory cursor-grab'
          }`}
        >
          {PORTFOLIO_TEMPLATES.map((project) => (
            <article
              key={project.id}
              className="group w-full md:w-[calc(50%-0.75rem)] lg:w-[calc((100%-3rem)/3)] shrink-0 snap-start bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700/70 rounded-[26px] overflow-hidden flex flex-col transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#FBD40B] hover:shadow-xl hover:shadow-slate-900/5"
            >
              <div className="solor-image-shine aspect-[4/3] w-full bg-[#EAF5EE] dark:bg-[#1F2937]">
                <SmartImage
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB] mb-2">
                  {project.title}
                </h3>
                <p className="text-xs text-[#64748B] dark:text-[#CBD5E1] flex items-center gap-1.5 mb-3">
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{project.location}</span>
                </p>
                <p className="text-sm text-[#64748B] dark:text-[#CBD5E1] mb-5 flex-1">
                  {project.statusNote}
                </p>
                <Link
                  to={`/portfolio/${project.id}`}
                  draggable={false}
                  className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700/60 text-sm font-bold text-[#164059] dark:text-[#FBD40B]"
                >
                  <span>View Template</span>
                  <span className="w-8 h-8 rounded-full bg-white border border-slate-200 dark:border-slate-700 dark:bg-[#1F2937] group-hover:bg-[#FBD40B] group-hover:border-[#FBD40B] text-[#164059] flex items-center justify-center transition-colors duration-300">
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Minimal Horizontal Scroll Indicator */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <div
            className="w-40 sm:w-56 h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="h-full rounded-full bg-[#102F42] dark:bg-[#FBD40B] transition-all duration-150"
              style={{
                width: '50%',
                transform: `translateX(${scrollProgress * 100}%)`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
