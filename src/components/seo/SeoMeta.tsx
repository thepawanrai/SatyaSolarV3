import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BRAND_CONFIG } from '../../config/brand';

interface SeoMetaProps {
  title: string;
  description: string;
  canonicalPath?: string;
  noIndex?: boolean;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoMeta({ title, description, canonicalPath, noIndex = false }: SeoMetaProps) {
  const location = useLocation();

  useEffect(() => {
    const fullTitle = title.includes(BRAND_CONFIG.brandName)
      ? title
      : `${title} | ${BRAND_CONFIG.brandName}`;
    document.title = fullTitle;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);

    const path = canonicalPath ?? location.pathname;
    const canonicalUrl = `${window.location.origin}${path}`;
    upsertMeta('property', 'og:url', canonicalUrl);

    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonicalUrl);
  }, [title, description, canonicalPath, noIndex, location.pathname]);

  return null;
}
