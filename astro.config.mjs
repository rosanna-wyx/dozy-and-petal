import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Centralized GitHub Pages repository base path resolution.
// On GitHub Actions, GITHUB_REPOSITORY="owner/repo-name" and SITE_URL can be auto-derived
// unless overridden by a custom domain (CNAME) or explicit SITE_BASE / SITE_URL env vars.
const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] || 'dozy-and-petal';
const repoOwner = process.env.GITHUB_REPOSITORY?.split('/')[0];

const defaultSite = repoOwner
  ? `https://${repoOwner}.github.io`
  : 'https://example.github.io';

const siteUrl = process.env.SITE_URL || defaultSite;

// Allow SITE_BASE="/" for custom domains or local root testing, defaulting to `/dozy-and-petal`
// in GitHub Actions project hosting (or when SITE_BASE is explicitly set).
const rawBase =
  process.env.SITE_BASE ??
  (process.env.GITHUB_ACTIONS === 'true' ? `/${repoName}` : `/${repoName}`);

const normalizedBase =
  rawBase === '/' ? '/' : `/${rawBase.replace(/^\/+|\/+$/g, '')}`;

export default defineConfig({
  site: siteUrl,
  base: normalizedBase,
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'ja',
        locales: {
          ja: 'ja-JP',
          en: 'en-US',
          zh: 'zh-CN',
        },
      },
    }),
  ],
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
});
