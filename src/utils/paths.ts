import type { Locale } from '../config/site';

/**
 * Prepends Astro's `import.meta.env.BASE_URL` safely so every route and public asset
 * works seamlessly under GitHub Pages project hosting (`/dozy-and-petal/`) as well as root (`/`).
 */
export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}

/**
 * Generates a localized page path with trailing slash.
 * Default locale ('ja') lives at root (`/`), while 'en' and 'zh' live at `/en/` and `/zh/`.
 */
export function localePath(locale: Locale, subPath = ''): string {
  const trimmed = subPath.replace(/^\/+|\/+$/g, '');
  const prefix = locale === 'ja' ? '' : `/${locale}`;
  const full = trimmed ? `${prefix}/${trimmed}/` : `${prefix || ''}/`;
  return withBase(full);
}

/**
 * Formats JPY currency cleanly using `Intl.NumberFormat` when a confirmed price is provided.
 */
export function formatJpy(amount: number, locale: Locale): string {
  const intlLocale = locale === 'ja' ? 'ja-JP' : locale === 'zh' ? 'zh-CN' : 'en-JP';
  return new Intl.NumberFormat(intlLocale, {
    style: 'currency',
    currency: 'JPY',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats ISO YYYY-MM-DD dates cleanly using `Intl.DateTimeFormat`.
 */
export function formatEditorialDate(isoDate: string, locale: Locale): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(Date.UTC(year, (month || 1) - 1, day || 1));
  const intlLocale = locale === 'ja' ? 'ja-JP' : locale === 'zh' ? 'zh-CN' : 'en-US';
  return new Intl.DateTimeFormat(intlLocale, {
    year: 'numeric',
    month: locale === 'en' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
