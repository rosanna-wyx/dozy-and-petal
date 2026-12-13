export type Locale = 'ja' | 'en' | 'zh';

export interface LocalizedText {
  ja: string;
  en: string;
  zh: string;
}

export interface SalesChannelConfig {
  id: 'instagram' | 'minne' | 'creema';
  name: string;
  accountName: string | null;
  /**
   * IMPORTANT: Only set `url` to a non-null string after confirming the exact live destination URL.
   * While `url` is `null`, the UI displays the confirmed account name (`dozypetal99`, `dozy&petal`, etc.)
   * with a refined "URL pending confirmation" indicator instead of rendering an invented or broken link.
   */
  url: string | null;
  confirmedUrl: boolean;
  roleLabel: LocalizedText;
  note: LocalizedText;
}

export const SITE_CONFIG = {
  brandName: 'Dozy & Petal',
  defaultLocale: 'ja' as Locale,
  supportedLocales: ['ja', 'en', 'zh'] as const,
  location: {
    ja: '東京・日本（アトリエ制作）',
    en: 'Tokyo, Japan (Independent Studio)',
    zh: '日本·东京（独立手作工作室）',
  },
  /**
   * Canonical URL control:
   * Set `confirmedCanonicalOrigin` once the final GitHub Pages username or custom domain is confirmed
   * (e.g. "https://dozypetal.com" or "https://<username>.github.io").
   * When null, `<link rel="canonical">` is omitted unless `PUBLIC_CONFIRMED_SITE_URL` is provided by CI.
   */
  confirmedCanonicalOrigin: (import.meta.env.PUBLIC_CONFIRMED_SITE_URL as string | undefined) || null,

  /**
   * Demo Asset Mode:
   * Set to `false` once all generated studio/floral visual stand-ins in `public/images/` and `public/videos/`
   * have been replaced with real photographs and videos of Dozy & Petal's handmade works and Dozy the cat.
   * When `true`, product galleries and pages clearly identify example visuals as atelier concept photography
   * rather than ready-to-ship stock items.
   */
  demoAssetMode: true,

  craftFacts: {
    signatureBouquetSizeCm: '40–50 cm',
    signatureCraftingHours: '5–8',
    customOrderLeadTime: {
      ja: '約1ヶ月（内容確認後に制作期間をご案内いたします）',
      en: 'Approx. 1 month (confirmed after design consultation)',
      zh: '约 1 个月（确认定制细节后告知具体工期）',
    },
    catInspiration: {
      name: 'Dozy',
      breed: {
        ja: 'ブリティッシュロングヘア',
        en: 'British Longhair',
        zh: '英国长毛猫',
      },
    },
  },

  /**
   * Sales & Contact Channels
   * Do NOT invent URLs or handles. Update `url` and set `confirmedUrl: true` when ready.
   */
  channels: {
    instagram: {
      id: 'instagram',
      name: 'Instagram',
      accountName: null, // Update with @handle when confirmed
      url: null, // e.g., 'https://www.instagram.com/...'
      confirmedUrl: false,
      roleLabel: {
        ja: 'ダイレクトメッセージ注文・制作風景リール',
        en: 'Direct Message Orders & Studio Reels',
        zh: '私信定制咨询与手作日常短视频',
      },
      note: {
        ja: 'InstagramのDMにてオーダー・カスタム相談を承っております（公式アカウントURL設定後にリンクが有効になります）。',
        en: 'Direct message orders and custom consultations via Instagram (link activates once handle URL is configured).',
        zh: '通过 Instagram 私信接受作品订购与定制咨询（配置确认官方账号链接后即可一键跳转）。',
      },
    },
    minne: {
      id: 'minne',
      name: 'minne',
      accountName: 'dozypetal99',
      url: null, // Set to exact confirmed Minne shop URL when verified
      confirmedUrl: false,
      roleLabel: {
        ja: '国内ハンドメイドマーケット（完成品・ギフト）',
        en: 'Japanese Handmade Marketplace (Ready-Made Pieces)',
        zh: '日本手作设计平台（现货花束与礼盒）',
      },
      note: {
        ja: 'アカウント名「dozypetal99」にて出品。ショップURL確認後に直接リンクが有効になります。',
        en: 'Listed under account name "dozypetal99". Direct link activates once exact shop URL is confirmed.',
        zh: '平台账号名称：dozypetal99。确认精确店铺链接后将开启直达跳转。',
      },
    },
    creema: {
      id: 'creema',
      name: 'Creema',
      accountName: 'dozy&petal',
      url: null, // Set to exact confirmed Creema shop URL when verified
      confirmedUrl: false,
      roleLabel: {
        ja: 'クラフトマーケットプレイス（花束・季節のアレンジ）',
        en: 'Craft Marketplace (Bouquets & Seasonal Works)',
        zh: '日本手作工艺市集（花束与季节限定花艺）',
      },
      note: {
        ja: 'アカウント名「dozy&petal」にて展開。ショップURL確認後に直接リンクが有効になります。',
        en: 'Listed under account name "dozy&petal". Direct link activates once exact shop URL is confirmed.',
        zh: '平台账号名称：dozy&petal。确认精确店铺链接后将开启直达跳转。',
      },
    },
  } satisfies Record<'instagram' | 'minne' | 'creema', SalesChannelConfig>,

  /**
   * Optional future direct email or e-commerce integration hooks (Stripe / Shopify Buy Button).
   * Keep null until confirmed.
   */
  contactEmail: null as string | null,
  futureCommerce: {
    provider: null as 'shopify' | 'stripe' | null,
    enabled: false,
  },
} as const;

export function tText(text: LocalizedText, locale: Locale): string {
  return text[locale] || text.ja;
}
