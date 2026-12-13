import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const localizedString = z.object({
  ja: z.string(),
  en: z.string(),
  zh: z.string(),
});

const products = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/products' }),
  schema: z.object({
    slug: z.string(),
    order: z.number(),
    featured: z.boolean().default(false),
    category: z.enum([
      'bouquets',
      'single-flowers',
      'flower-baskets',
      'bridal',
      'seasonal',
    ]),
    name: localizedString,
    subtitle: localizedString,
    description: localizedString,
    images: z
      .array(
        z.object({
          src: z.string(),
          width: z.number(),
          height: z.number(),
          alt: localizedString,
          isDemoStandIn: z.boolean().default(true),
        })
      )
      .min(1),
    video: z
      .object({
        mp4: z.string().optional(),
        webm: z.string().optional(),
        poster: z.string(),
        externalUrl: z.string().url().nullable().default(null),
      })
      .nullable()
      .default(null),
    dimensions: localizedString.nullable().default(null),
    craftingHours: localizedString.nullable().default(null),
    materials: localizedString.nullable().default(null),
    /**
     * Exact price in JPY. Keep `null` unless confirmed so we never display fabricated prices.
     */
    priceJpy: z.number().int().positive().nullable().default(null),
    priceNote: localizedString.nullable().default(null),
    availability: z.enum(['ready-made', 'custom-order', 'inquiry-only']),
    confirmedInventory: z.boolean().default(false),
    customizationInfo: localizedString,
    purchaseLinks: z
      .object({
        minne: z.string().url().nullable().default(null),
        creema: z.string().url().nullable().default(null),
        instagram: z.string().url().nullable().default(null),
      })
      .default({ minne: null, creema: null, instagram: null }),
  }),
});

const journal = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/journal' }),
  schema: z.object({
    slug: z.string(),
    order: z.number(),
    featured: z.boolean().default(false),
    publishedDate: z.string(), // YYYY-MM-DD
    category: z.enum([
      'behind-the-scenes',
      'crochet-process',
      'flower-arrangements',
      'day-in-the-studio',
      'life-with-dozy',
      'seasonal-inspirations',
      'gift-ideas',
    ]),
    title: localizedString,
    excerpt: localizedString,
    body: z.array(localizedString).min(1),
    poster: z.object({
      src: z.string(),
      width: z.number(),
      height: z.number(),
      alt: localizedString,
      isDemoStandIn: z.boolean().default(true),
    }),
    video: z
      .object({
        mp4: z.string().optional(),
        webm: z.string().optional(),
        durationSeconds: z.number().positive(),
        aspectRatio: z.enum(['9:16', '4:5', '16:9']).default('9:16'),
        externalUrl: z.string().url().nullable().default(null),
      })
      .nullable()
      .default(null),
  }),
});

export const collections = {
  products,
  journal,
};
