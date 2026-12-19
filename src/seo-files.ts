import { environment } from './environments/environment';
import { publishedArticles, publishedCategories } from './app/core/data/articles.data';
import { EXERCISES } from './app/core/data/exercises.data';
import { PROGRAMS } from './app/core/data/programs.data';
import { SERVICES } from './app/core/data/services.data';
import { DEFAULT_LOCALE, SITE_LOCALES, SiteLocale } from './app/core/i18n/locales';
import { localeUrl } from './app/core/i18n/paths';

interface SitemapEntry {
  readonly path: string;
  readonly priority: number;
  readonly changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  readonly lastmod?: string;
}

const STATIC_ENTRIES: readonly SitemapEntry[] = [
  { path: '/', priority: 1.0, changefreq: 'weekly' },
  { path: '/about', priority: 0.8, changefreq: 'monthly' },
  { path: '/services', priority: 0.9, changefreq: 'monthly' },
  { path: '/programs', priority: 0.9, changefreq: 'weekly' },
  { path: '/pricing', priority: 0.9, changefreq: 'monthly' },
  { path: '/muscle-chart', priority: 0.8, changefreq: 'monthly' },
  { path: '/exercises', priority: 0.8, changefreq: 'weekly' },
  { path: '/workout-planner', priority: 0.6, changefreq: 'monthly' },
  { path: '/nutrition', priority: 0.7, changefreq: 'monthly' },
  { path: '/nutrition/calculators', priority: 0.7, changefreq: 'monthly' },
  { path: '/transformations', priority: 0.7, changefreq: 'weekly' },
  { path: '/blog', priority: 0.8, changefreq: 'daily' },
  { path: '/contact', priority: 0.8, changefreq: 'yearly' },
  { path: '/privacy', priority: 0.2, changefreq: 'yearly' },
  { path: '/terms', priority: 0.2, changefreq: 'yearly' },
  { path: '/disclaimer', priority: 0.2, changefreq: 'yearly' },
];

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const SITE_URL = environment.siteUrl.replace(/\/$/, '');

/** XML sitemap generated from the same content data the app renders — always in sync. */
export function buildSitemap(): string {
  const entries: SitemapEntry[] = [
    ...STATIC_ENTRIES,
    ...SERVICES.map((s) => ({
      path: `/services/${s.slug}`,
      priority: 0.8,
      changefreq: 'monthly' as const,
    })),
    ...PROGRAMS.map((p) => ({
      path: `/programs/${p.slug}`,
      priority: 0.8,
      changefreq: 'monthly' as const,
    })),
    ...EXERCISES.map((e) => ({
      path: `/exercises/${e.slug}`,
      priority: 0.6,
      changefreq: 'monthly' as const,
    })),
    ...publishedArticles().map((a) => ({
      path: `/blog/${a.slug}`,
      priority: 0.7,
      changefreq: 'monthly' as const,
      lastmod: a.updatedAt,
    })),
    ...publishedCategories().map((c) => ({
      path: `/blog/category/${c}`,
      priority: 0.5,
      changefreq: 'weekly' as const,
    })),
  ];

  // Every page exists in every language; each <url> lists all of its translations (hreflang).
  // Entry paths are canonical; each language gets its own translated URL.
  const href = (locale: SiteLocale, path: string) => escapeXml(SITE_URL + localeUrl(path, locale));
  const urls = entries
    .flatMap((e) => {
      const alternates = [
        ...SITE_LOCALES.map(
          (l) => `<xhtml:link rel="alternate" hreflang="${l.code}" href="${href(l, e.path)}"/>`,
        ),
        `<xhtml:link rel="alternate" hreflang="x-default" href="${href(DEFAULT_LOCALE, e.path)}"/>`,
      ].join('');
      return SITE_LOCALES.map(
        (l) =>
          `  <url><loc>${href(l, e.path)}</loc>${alternates}${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}<changefreq>${e.changefreq}</changefreq><priority>${e.priority.toFixed(1)}</priority></url>`,
      );
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
}

/**
 * Nothing is blocked: the sign-in, client and coach areas carry "noindex" instead, which search
 * engines only see when they may open the page (see app.routes.server.ts).
 */
export function buildRobots(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
}
