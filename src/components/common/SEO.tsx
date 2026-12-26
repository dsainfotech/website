import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../../data';

interface SEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

export const SITE_URL = SITE_CONFIG.url;
const DEFAULT_OG_IMAGE = SITE_CONFIG.assets.ogImage;

function upsertMeta(selector: string, attribute: string, value: string, content: string) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, value);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function clampMetaDescription(text: string, maxLength = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  const sliced = clean.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 100 ? sliced.slice(0, lastSpace) : sliced).replace(/[.,;:\-–—]+$/, '')}…`;
}

function toAbsoluteUrl(urlOrPath: string, origin: string): string {
  if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
  return `${origin}${urlOrPath.startsWith('/') ? '' : '/'}${urlOrPath}`;
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function SEO({
  title,
  description,
  canonicalPath,
  image,
  imageAlt,
  type = 'website',
  noIndex = false,
  schema,
}: SEOProps) {
  const location = useLocation();
  const fullTitle = title.includes(SITE_CONFIG.name) ? title : `${title} – ${SITE_CONFIG.name}`;
  const metaDescription = clampMetaDescription(description);
  const serializedSchema = schema ? JSON.stringify(schema) : '';

  useEffect(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : SITE_URL;
    const path = canonicalPath ?? location.pathname;
    const canonicalUrl = `${origin}${path}`;
    const resolvedImage = toAbsoluteUrl(image || DEFAULT_OG_IMAGE, origin);
    const resolvedImageAlt = imageAlt || fullTitle;

    document.title = fullTitle;
    upsertMeta('meta[name="description"]', 'name', 'description', metaDescription);
    upsertMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      noIndex ? 'noindex, nofollow' : 'index, follow'
    );

    upsertMeta('meta[property="og:type"]', 'property', 'og:type', type);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', metaDescription);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', resolvedImage);
    upsertMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', resolvedImageAlt);
    if (!image) {
      upsertMeta('meta[property="og:image:type"]', 'property', 'og:image:type', 'image/jpeg');
      upsertMeta('meta[property="og:image:width"]', 'property', 'og:image:width', '1200');
      upsertMeta('meta[property="og:image:height"]', 'property', 'og:image:height', '630');
    } else {
      document.head.querySelector('meta[property="og:image:type"]')?.remove();
      document.head.querySelector('meta[property="og:image:width"]')?.remove();
      document.head.querySelector('meta[property="og:image:height"]')?.remove();
    }

    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', metaDescription);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedImage);
    upsertMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', resolvedImageAlt);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const existingScript = document.head.querySelector('script[data-dsa-schema="dynamic"]');
    if (existingScript) {
      existingScript.remove();
    }

    if (serializedSchema) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-dsa-schema', 'dynamic');
      script.textContent = serializedSchema;
      document.head.appendChild(script);
    }

    return () => {
      const s = document.head.querySelector('script[data-dsa-schema="dynamic"]');
      if (s) s.remove();
    };
  }, [fullTitle, metaDescription, canonicalPath, location.pathname, image, imageAlt, type, noIndex, serializedSchema]);

  return null;
}
