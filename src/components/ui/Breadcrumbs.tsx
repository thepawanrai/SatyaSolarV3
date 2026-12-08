import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#64748B] dark:text-[#CBD5E1]">
        <li>
          <Link
            to="/"
            className="inline-flex items-center gap-1 hover:text-[#217B3F] dark:hover:text-[#63A838] transition-colors"
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="hover:text-[#217B3F] dark:hover:text-[#63A838] transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="font-medium text-[#164059] dark:text-[#F9FAFB]" aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
