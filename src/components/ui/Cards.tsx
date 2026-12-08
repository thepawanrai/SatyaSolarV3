import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Cpu,
  Headphones,
  HeartHandshake,
  ShieldCheck,
  Sliders,
  Wrench,
} from 'lucide-react';
import { SmartImage } from './SmartImage';

const ICON_MAP = {
  Sliders,
  Wrench,
  ShieldCheck,
  Cpu,
  Headphones,
  HeartHandshake,
};

interface FeatureCardProps {
  number: string;
  title: string;
  description: string;
  iconName: keyof typeof ICON_MAP;
}

export function FeatureCard({ number, title, description, iconName }: FeatureCardProps) {
  const Icon = ICON_MAP[iconName];
  return (
    <div className="group bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700/70 rounded-[24px] p-6 sm:p-7 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#FBD40B] hover:shadow-lg hover:shadow-slate-900/5">
      <div className="flex items-center justify-between mb-5">
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#EAF5EE] dark:bg-[#1F2937] text-[#217B3F] dark:text-[#63A838] transition-colors duration-300 group-hover:bg-[#FBD40B] group-hover:text-[#111827]">
          <Icon className="w-5 h-5" aria-hidden="true" />
        </span>
        <span className="font-mono-tabular text-xs font-bold text-[#64748B] dark:text-[#CBD5E1] group-hover:text-[#164059] dark:group-hover:text-[#FBD40B] transition-colors">
          {number}
        </span>
      </div>
      <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB] mb-2.5">{title}</h3>
      <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">{description}</p>
    </div>
  );
}

interface ServiceCardProps {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  image: string;
  to?: string;
}

export function ServiceCard({
  number: _number,
  title,
  summary,
  deliverables,
  image,
  to = '/contact',
}: ServiceCardProps) {
  return (
    <article className="group bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700/70 rounded-[26px] overflow-hidden flex flex-col transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#217B3F]/40 hover:shadow-xl hover:shadow-slate-900/5">
      <div className="solor-image-shine aspect-[16/9] w-full bg-[#EAF5EE] dark:bg-[#1F2937] relative">
        <SmartImage
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
      </div>
      <div className="p-6 sm:p-7 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB] mb-2.5">{title}</h3>
        <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1] mb-4">{summary}</p>
        <ul className="space-y-2 mb-6 flex-1">
          {deliverables.map((item) => (
            <li key={item} className="text-sm text-[#164059] dark:text-slate-200 flex items-start gap-2">
              <span className="text-[#217B3F] dark:text-[#63A838] mt-0.5" aria-hidden="true">
                -
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <Link
          to={to}
          className="inline-flex items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-700/70 text-sm font-bold text-[#164059] dark:text-[#FBD40B]"
        >
          <span>Request Consultation</span>
          <span className="w-9 h-9 rounded-full bg-white border border-slate-200 dark:border-slate-700 dark:bg-[#1F2937] group-hover:bg-[#FBD40B] group-hover:border-[#FBD40B] text-[#164059] flex items-center justify-center transition-all duration-300">
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45"
              aria-hidden="true"
            />
          </span>
        </Link>
      </div>
    </article>
  );
}

interface IndustryCardProps {
  name: string;
  summary: string;
  image: string;
  to: string;
}

export function IndustryCard({ name, summary, image, to }: IndustryCardProps) {
  return (
    <Link
      to={to}
      className="group bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700/70 rounded-[24px] overflow-hidden flex flex-col transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#FBD40B] hover:shadow-lg hover:shadow-slate-900/5"
    >
      <div className="solor-image-shine aspect-[4/3] w-full bg-[#EAF5EE] dark:bg-[#1F2937]">
        <SmartImage
          src={image}
          alt={`${name} solar installations`}
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB] mb-2 group-hover:text-[#217B3F] dark:group-hover:text-[#63A838] transition-colors">
          {name}
        </h3>
        <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1] mb-5 flex-1">
          {summary}
        </p>
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-700/60">
          <span className="text-sm font-bold text-[#164059] dark:text-[#FBD40B]">Explore Sector</span>
          <span className="w-8 h-8 rounded-full bg-white border border-slate-200 dark:border-slate-700 dark:bg-[#1F2937] group-hover:bg-[#FBD40B] group-hover:border-[#FBD40B] text-[#164059] flex items-center justify-center transition-colors duration-300">
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

interface TestimonialCardProps {
  slotTitle?: string;
  segment: string;
  quotePlaceholder: string;
  attributionPlaceholder: string;
  badgeLabel?: string;
  clientName?: string;
  image?: string;
}

export function TestimonialCard({
  slotTitle,
  segment,
  quotePlaceholder,
  attributionPlaceholder,
  badgeLabel = 'Happy Customer',
  clientName,
  image,
}: TestimonialCardProps) {
  return (
    <article className="group h-full w-full bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700/70 rounded-[26px] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#217B3F]/40 hover:shadow-lg hover:shadow-slate-900/5">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2 text-xs text-[#217B3F] dark:text-[#63A838] font-semibold">
            <span>{badgeLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{segment}</span>
          </div>
          <span
            className="font-display text-3xl leading-none font-black text-[#FBD40B] select-none"
            aria-hidden="true"
          >
            “
          </span>
        </div>
        {slotTitle ? (
          <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB] mb-2.5">{slotTitle}</h3>
        ) : null}
        <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
          “{quotePlaceholder}”
        </p>
      </div>
      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center gap-3.5">
        {image ? (
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#FBD40B] bg-[#EAF5EE] dark:bg-[#1F2937] shrink-0">
            <SmartImage
              src={image}
              alt={clientName || attributionPlaceholder}
              className="w-full h-full object-cover object-top"
            />
          </div>
        ) : null}
        <div className="min-w-0">
          {clientName ? (
            <p className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB] truncate">
              {clientName}
            </p>
          ) : null}
          <p className="text-xs font-medium text-[#64748B] dark:text-[#CBD5E1] leading-snug">
            {attributionPlaceholder}
          </p>
        </div>
      </div>
    </article>
  );
}

interface BlogCardProps {
  slug: string;
  title: string;
  titleNote?: string;
  category: string;
  status: string;
  readTime: string;
  excerpt: string;
  image: string;
}

export function BlogCard({
  slug,
  title,
  titleNote,
  category,
  status,
  readTime,
  excerpt,
  image,
}: BlogCardProps) {
  return (
    <article className="group bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700/70 rounded-[26px] overflow-hidden flex flex-col transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#217B3F]/40 hover:shadow-lg hover:shadow-slate-900/5">
      <div className="solor-image-shine aspect-[4/3] w-full bg-white dark:bg-[#1F2937]">
        <SmartImage
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#CBD5E1] mb-2.5">
          <span className="font-bold text-[#217B3F] dark:text-[#63A838]">{category}</span>
          <span aria-hidden="true">·</span>
          <span>{readTime}</span>
        </div>
        <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB] mb-2 leading-snug">
          <Link
            to={`/blog/${slug}`}
            className="hover:text-[#217B3F] dark:hover:text-[#63A838] transition-colors"
          >
            {title}
          </Link>
        </h3>
        {titleNote ? (
          <p className="text-xs font-medium text-[#E5BE00] dark:text-[#FDE45C] mb-2">{titleNote}</p>
        ) : null}
        <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1] mb-4 flex-1">
          {excerpt}
        </p>
        <div className="pt-3.5 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between gap-3">
          <span className="text-xs text-[#64748B] dark:text-[#CBD5E1] truncate">{status}</span>
          <Link
            to={`/blog/${slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#164059] dark:text-[#FBD40B] whitespace-nowrap shrink-0"
          >
            <span>Read</span>
            <span className="w-7 h-7 rounded-full bg-white border border-slate-200 dark:border-slate-700 dark:bg-[#1F2937] group-hover:bg-[#FBD40B] group-hover:border-[#FBD40B] text-[#164059] flex items-center justify-center transition-colors duration-300">
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-45"
                aria-hidden="true"
              />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
