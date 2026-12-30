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
  keywords?: string[];
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

export const SITE_URL = SITE_CONFIG.url;
const DEFAULT_OG_IMAGE = SITE_CONFIG.assets.ogImage;
const SITE_HOSTNAME = (() => {
  try {
    return new URL(SITE_URL).hostname;
  } catch {
    return 'dsainfotech.com';
  }
})();

function upsertMeta(selector: string, attribute: string, value: string, content: string) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, value);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMeta(selector: string) {
  document.head.querySelector(selector)?.remove();
}

function upsertLink(selector: string, rel: string, href: string, extra?: Record<string, string>) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (extra) {
      for (const [k, v] of Object.entries(extra)) {
        el.setAttribute(k, v);
      }
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function clampMetaDescription(text: string, maxLength = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  const sliced = clean.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 100 ? sliced.slice(0, lastSpace) : sliced).replace(/[.,;:\-–—]+$/, '')}…`;
}

function normalizePath(path: string): string {
  const cleaned = path.split('?')[0].split('#')[0].trim();
  if (!cleaned || cleaned === '/') return '/';
  const withLeading = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  return withLeading.replace(/\/{2,}/g, '/').replace(/\/+$/, '');
}

function toAbsoluteUrl(urlOrPath: string): string {
  if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
  return `${SITE_URL}${urlOrPath.startsWith('/') ? '' : '/'}${urlOrPath}`;
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${normalizePath(item.path)}`,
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
  keywords,
  author = SITE_CONFIG.name,
  publishedTime,
  modifiedTime,
  schema,
}: SEOProps) {
  const location = useLocation();
  const fullTitle = title.includes(SITE_CONFIG.name) ? title : `${title} – ${SITE_CONFIG.name}`;
  const metaDescription = clampMetaDescription(description);
  const serializedSchema = schema ? JSON.stringify(schema) : '';
  const serializedKeywords = keywords?.filter(Boolean).join(', ') ?? '';

  useEffect(() => {
    const path = normalizePath(canonicalPath ?? location.pathname);
    const canonicalUrl = `${SITE_URL}${path}`;
    const resolvedImage = toAbsoluteUrl(image || DEFAULT_OG_IMAGE);
    const resolvedImageAlt = imageAlt || fullTitle;
    const robotsValue = noIndex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
    const simpleRobotsValue = noIndex ? 'noindex, nofollow' : 'index, follow';

    document.title = fullTitle;
    upsertMeta('meta[name="description"]', 'name', 'description', metaDescription);
    upsertMeta('meta[name="robots"]', 'name', 'robots', robotsValue);
    upsertMeta('meta[name="googlebot"]', 'name', 'googlebot', robotsValue);
    upsertMeta('meta[name="bingbot"]', 'name', 'bingbot', robotsValue);
    upsertMeta('meta[name="slurp"]', 'name', 'slurp', simpleRobotsValue);
    upsertMeta('meta[name="yandex"]', 'name', 'yandex', simpleRobotsValue);
    upsertMeta('meta[name="author"]', 'name', 'author', author);

    if (serializedKeywords) {
      upsertMeta('meta[name="keywords"]', 'name', 'keywords', serializedKeywords);
    }

    upsertMeta('meta[property="og:type"]', 'property', 'og:type', type);
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', SITE_CONFIG.defaultLocale);
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_CONFIG.name);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', metaDescription);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', resolvedImage);
    upsertMeta('meta[property="og:image:secure_url"]', 'property', 'og:image:secure_url', resolvedImage);
    upsertMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', resolvedImageAlt);

    if (!image) {
      upsertMeta('meta[property="og:image:type"]', 'property', 'og:image:type', 'image/jpeg');
      upsertMeta('meta[property="og:image:width"]', 'property', 'og:image:width', '1200');
      upsertMeta('meta[property="og:image:height"]', 'property', 'og:image:height', '630');
    } else {
      removeMeta('meta[property="og:image:type"]');
      removeMeta('meta[property="og:image:width"]');
      removeMeta('meta[property="og:image:height"]');
    }

    if (type === 'article' && publishedTime) {
      upsertMeta('meta[property="article:published_time"]', 'property', 'article:published_time', publishedTime);
    } else {
      removeMeta('meta[property="article:published_time"]');
    }

    if (type === 'article' && modifiedTime) {
      upsertMeta('meta[property="article:modified_time"]', 'property', 'article:modified_time', modifiedTime);
    } else {
      removeMeta('meta[property="article:modified_time"]');
    }

    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:domain"]', 'name', 'twitter:domain', SITE_HOSTNAME);
    upsertMeta('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', metaDescription);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedImage);
    upsertMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', resolvedImageAlt);

    upsertLink('link[rel="canonical"]', 'canonical', canonicalUrl);
    upsertLink('link[rel="alternate"][hreflang="en"]', 'alternate', canonicalUrl, { hreflang: 'en' });
    upsertLink('link[rel="alternate"][hreflang="x-default"]', 'alternate', canonicalUrl, { hreflang: 'x-default' });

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
  }, [
    fullTitle,
    metaDescription,
    canonicalPath,
    location.pathname,
    image,
    imageAlt,
    type,
    noIndex,
    serializedKeywords,
    author,
    publishedTime,
    modifiedTime,
    serializedSchema,
  ]);

  return null;
}
