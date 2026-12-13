import type { Locale } from '../config/site';

export const LOCALE_LABELS: Record<Locale, string> = {
  ja: '日本語',
  en: 'EN',
  zh: '中文',
};

export const LOCALE_HTML_LANG: Record<Locale, string> = {
  ja: 'ja',
  en: 'en',
  zh: 'zh-CN',
};

export const LOCALE_OG: Record<Locale, string> = {
  ja: 'ja_JP',
  en: 'en_US',
  zh: 'zh_CN',
};

export const PRODUCT_CATEGORIES = [
  {
    id: 'all',
    label: {
      ja: 'すべての作品',
      en: 'All Flowers',
      zh: '全部作品',
    },
  },
  {
    id: 'bouquets',
    label: {
      ja: '花束',
      en: 'Bouquets',
      zh: '手钩花束',
    },
  },
  {
    id: 'single-flowers',
    label: {
      ja: '一輪のお花',
      en: 'Single Flowers',
      zh: '单支花朵',
    },
  },
  {
    id: 'flower-baskets',
    label: {
      ja: 'フラワーバスケット',
      en: 'Flower Baskets',
      zh: '花篮花艺',
    },
  },
  {
    id: 'bridal',
    label: {
      ja: 'ブライダル',
      en: 'Bridal Collection',
      zh: '婚礼捧花',
    },
  },
  {
    id: 'seasonal',
    label: {
      ja: '季節のコレクション',
      en: 'Seasonal Collection',
      zh: '季节限定',
    },
  },
] as const;

export type ProductCategoryId = (typeof PRODUCT_CATEGORIES)[number]['id'];

export const JOURNAL_CATEGORIES = [
  {
    id: 'all',
    label: {
      ja: 'すべて',
      en: 'All Entries',
      zh: '全部记录',
    },
  },
  {
    id: 'behind-the-scenes',
    label: {
      ja: '制作の舞台裏',
      en: 'Behind the Scenes',
      zh: '幕后花絮',
    },
  },
  {
    id: 'crochet-process',
    label: {
      ja: '編み物の工程',
      en: 'Crochet Process',
      zh: '钩织过程',
    },
  },
  {
    id: 'flower-arrangements',
    label: {
      ja: '花の仕立て',
      en: 'Flower Arrangements',
      zh: '花艺搭配',
    },
  },
  {
    id: 'day-in-the-studio',
    label: {
      ja: 'アトリエの一日',
      en: 'A Day in the Studio',
      zh: '工作室日常',
    },
  },
  {
    id: 'life-with-dozy',
    label: {
      ja: 'Dozyとの暮らし',
      en: 'Life with Dozy',
      zh: '与 Dozy 的日常',
    },
  },
  {
    id: 'seasonal-inspirations',
    label: {
      ja: '季節のインスピレーション',
      en: 'Seasonal Inspirations',
      zh: '季节灵感',
    },
  },
  {
    id: 'gift-ideas',
    label: {
      ja: '贈り物のアイデア',
      en: 'Gift Ideas',
      zh: '赠礼灵感',
    },
  },
] as const;

export type JournalCategoryId = (typeof JOURNAL_CATEGORIES)[number]['id'];

export const UI_STRINGS = {
  ja: {
    meta: {
      siteTitle: 'Dozy & Petal — 手編みのお花と静かな日常 | 東京のかぎ針編みフラワーブランド',
      siteDescription:
        '東京を拠点とするハンドメイドのかぎ針編みフラワーブランド Dozy & Petal。愛猫Dozyと過ごす穏やかな日々から生まれた、いつまでも枯れない手編みの花束、一輪のお花、ブライダルブーケをお届けします。',
    },
    a11y: {
      skipToContent: 'メインコンテンツへ移動',
      openMenu: 'メニューを開く',
      closeMenu: 'メニューを閉じる',
      languageSwitcher: '表示言語の切り替え',
      mainNav: 'メインナビゲーション',
      footerNav: 'フッターナビゲーション',
      playVideo: '動画を再生',
      pauseVideo: '動画を一時停止',
      muteVideo: '音声をミュート',
      unmuteVideo: 'ミュートを解除',
    },
    demoBanner: {
      badge: 'Visual Preview Mode',
      message:
        '現在掲載されている写真・動画の一部はアトリエの世界観を示すビジュアルプレビューです（ブランドロゴを除く）。販売在庫・確定価格は各販売チャンネルにて順次公開いたします。',
    },
    nav: {
      home: 'ホーム',
      collection: '作品一覧',
      story: 'ブランドについて',
      journal: 'アトリエ日記',
      custom: 'オーダーメイド',
      shop: 'ご購入・お問い合わせ',
    },
    hero: {
      eyebrow: 'Tokyo Handmade Crochet Floral Studio',
      headline: '枯れない花に、想いを込めて。',
      englishWhisper: 'Flowers that never fade.',
      lead: 'ひと編み、ひと編みに想いを込めて。大切な日にも、何気ない日常にも、そっと寄り添う手編みのお花を。',
      factLabel: '手仕事の記録',
      factValue: '代表的な花束（約40〜50cm）は、一束ずつ5〜8時間かけて丁寧に編み上げています。',
      ctaPrimary: '作品を見る',
      ctaSecondary: 'ブランドについて',
    },
    home: {
      collectionEyebrow: '01 — Curated Collection',
      collectionTitle: '季節と記憶を編む、花々のコレクション',
      collectionLead:
        'すぐに贈れる完成品の花束から、空間にそっと佇む一輪のお花、バスケットアレンジ、特別な日のブライダルブーケまで。かぎ針編みならではの柔らかな陰影を大切にお仕立てしています。',
      viewAllCollection: 'すべての作品を見る',
      craftEyebrow: '02 — Quiet Craftsmanship',
      craftTitle: '5〜8時間の静かな手仕事から生まれる、毛糸の花束。',
      craftBody1:
        '花びら一枚ごとの緩やかな丸みや、茎や葉の自然な傾き。Dozy & Petalのシグネチャーブーケ（約40〜50cm）は、上質な糸を選び、5〜8時間かけてひと目ずつ手で編み上げています。',
      craftBody2:
        '水やりや枯れる心配がなく、贈った日のやさしい佇まいのまま、季節を越えて暮らしのそばに寄り添い続けます。',
      craftSpecs: [
        { label: 'シグネチャーサイズ', value: '約 40–50 cm（大判ブーケ）' },
        { label: '制作時間', value: '一束あたり 約 5–8 時間の手編み工程' },
        { label: 'お仕立て形式', value: '完成品（レディメイド）中心 ／ オーダーメイドは約1ヶ月' },
      ],
      storyEyebrow: '03 — Story & Muse',
      storyTitle: '愛猫Dozyと過ごす、穏やかな午後から。',
      storyBody:
        'ブリティッシュロングヘアの愛猫・Dozyが窓辺でまどろむ静かな時間。毛糸に触れる温もりと花への愛情が重なり、東京の小さなアトリエからDozy & Petalは始まりました。',
      readOurStory: 'ブランドの物語を読む',
      journalEyebrow: '04 — Studio & Journal',
      journalTitle: '手仕事のある、小さな日常。',
      journalSub: 'Little moments, made by hand.',
      journalLead:
        '糸を選ぶ朝、花びらを編む指先、Dozyと過ごすアトリエの風景をショートビデオと短い文章で綴っています。',
      viewAllJournal: 'アトリエ日記・動画一覧へ',
      channelsEyebrow: '05 — Where to Find Us',
      channelsTitle: '販売チャンネルとオーダーのご案内',
      channelsLead:
        '完成品のお迎えやカスタムオーダーのご相談は、Instagram DM・minne・Creemaにて承っております。',
      exploreChannels: 'ご購入方法・窓口を見る',
    },
    collection: {
      eyebrow: 'Collection Archive',
      title: '手編みのお花・作品コレクション',
      lead: 'かぎ針でひと目ずつ仕立てた花束、一輪挿し、フラワーバスケット、ブライダルブーケのアーカイブです。完成品を中心にご用意し、特別なご希望に合わせたカスタム制作も承ります。',
      filterLabel: 'カテゴリーで絞り込む',
      demoNotice:
        '※ 現在「ビジュアルプレビュー」表示中です。写真はアトリエのイメージ見本であり、実物の販売在庫を示すものではありません。実際の作品写真・価格が確定次第、各ページに反映されます。',
      statusReady: '完成品ラインナップ（在庫確認）',
      statusCustom: '受注・カスタム相談可（約1ヶ月）',
      statusPreview: 'アトリエ作品アーカイブ（詳細確認中）',
      pricePending: '価格：各販売チャンネルにてご案内',
      dimensionsPending: 'サイズ：仕様確認中',
      materialsPending: '素材：コットン・アクリル混紡糸ほか（作品ごとに記載）',
      viewDetail: '作品詳細を見る',
      backToCollection: '作品一覧へ戻る',
      specHeading: '作品の仕様・ご案内',
      specCategory: 'カテゴリー',
      specDimensions: 'サイズ目安',
      specCraftTime: '制作時間の目安',
      specMaterials: '素材',
      specAvailability: 'ご用意状況',
      specCustomization: 'カスタマイズ',
      inquireCustom: 'この雰囲気でオーダー相談する',
      purchaseChannelsHeading: 'お迎え・お問い合わせ窓口',
      purchaseChannelsNote:
        '当サイト上に決済機能はございません。在庫状況や価格の詳細は、以下の公式販売アカウントよりご確認ください。',
      emptyFilter: '選択されたカテゴリーの作品は現在準備中です。',
    },
    story: {
      eyebrow: 'Our Story',
      title: '枯れない花と、穏やかな時間の記憶。',
      introQuote:
        'Dozy & Petalは、愛猫Dozyと過ごす穏やかな日々から生まれた、手編みのお花のブランドです。\n\nひと編みずつ、時間をかけて形にするお花には、手仕事ならではの温かさがあります。\n\n大切な人への贈り物にも、自分自身への小さなご褒美にも。いつまでも咲き続けるお花をお届けします。',
      chapter1Eyebrow: '01 — Tokyo Atelier & Dozy',
      chapter1Title: 'ブリティッシュロングヘアのDozyと、糸のぬくもり',
      chapter1Body1:
        'ブランドの名前に込めた「Dozy（まどろみ）」は、いつも制作テーブルのそばで静かに丸くなっているブリティッシュロングヘアの愛猫・Dozyから生まれました。',
      chapter1Body2:
        '柔らかな被毛のような優しい色合いの毛糸を選び、朝の光が差し込む東京の部屋でかぎ針を動かす時間。急がず、穏やかな呼吸のまま編まれた花々が、受け取る方の暮らしにも静かな安らぎを運んでくれることを願っています。',
      chapter2Eyebrow: '02 — Flowers That Never Fade',
      chapter2Title: '記憶と想いを託す、枯れない手編みの花束',
      chapter2Body1:
        '生花の儚さも美しいものですが、大切な記念日やウェディング、遠く離れた人へ贈る花束が、何年経っても色褪せずそばに残っていたら——そんな想いから、ひとつひとつの花を立体的に編み上げています。',
      chapter2Body2:
        '40〜50cmほどの存在感のあるブーケは、完成までに5〜8時間ほど。花びらの重なりや葉の角度まで手作業で整えるため、同じ種類の花でも少しずつ表情が異なります。',
      chapter3Eyebrow: '03 — Slow & Sincere',
      chapter3Title: 'すぐに贈れる完成品と、ひと月かけて編む特別な一束',
      chapter3Body:
        '普段の贈り物にはすぐにお迎えいただける完成品（レディメイド）を中心に。ご結婚式のブーケやお相手をイメージした配色など、パーソナルなオーダーメイドには約1ヶ月のお時間をいただき、対話を重ねながらお仕立ていたします。',
      ctaCollection: '作品コレクションを見る',
      ctaCustom: 'オーダーメイドについて見る',
    },
    journal: {
      eyebrow: 'Studio & Journal',
      title: '手仕事のある、小さな日常。',
      englishSubtitle: 'Little moments, made by hand.',
      lead: 'かぎ針編みの制作工程、季節の花合わせ、ラッピングの風景、そして愛猫Dozyとの穏やかな日々。縦型ショートビデオ（9:16）と短いエッセイで綴るアトリエの記録です。',
      filterLabel: 'テーマで選ぶ',
      watchReel: 'リール動画を再生',
      readEntry: '記事と動画を見る',
      durationLabel: '再生時間',
      formatLabel: '9:16 ショートフィルム',
      backToJournal: 'アトリエ日記一覧へ戻る',
      relatedHeading: 'その他の小さな日常',
      videoFallbackNote: 'お使いのブラウザでは動画を再生できません。',
      externalVideoLink: '外部リンクで動画を見る',
    },
    custom: {
      eyebrow: 'Bespoke & Custom Orders',
      title: '想いに合わせて編む、オーダーメイドのご案内',
      lead: '贈るお相手の好きな色、記念日の季節、ウェディングドレスの佇まいに合わせて、世界にひとつだけの手編みフラワーをお仕立ていたします。',
      leadTimeTitle: '制作期間の目安：約1ヶ月',
      leadTimeBody:
        'カスタムオーダーは糸の手配から花びらの制作・組み立てまで丁寧に行うため、内容確定から約1ヶ月ほどお時間をいただいております（制作状況により前後する場合がございますので、余裕をもってご相談ください）。',
      possibilitiesHeading: 'カスタマイズできること',
      possibilities: [
        {
          title: 'お花の組み合わせ',
          desc: 'ローズ、チューリップ、デイジー、スズランなど、お好みのお花を中心に構成できます。',
        },
        {
          title: 'カラーパレット',
          desc: 'ダスティローズ、アイボリー、セージグリーンなど、空間やお相手の雰囲気に合わせた配色をご提案します。',
        },
        {
          title: 'サイズ・お仕立て形式',
          desc: '一輪のギフトから、40〜50cmのシグネチャー花束、バスケットアレンジまで対応可能です。',
        },
        {
          title: '贈り物のシーン',
          desc: 'お誕生日、卒業・入学、母の日、新築祝い、大切な方への記念日のギフトに。',
        },
        {
          title: 'ブライダルブーケ',
          desc: '前撮りや挙式後もそのままお部屋に飾れる、枯れないウェディングブーケをお作りします。',
        },
        {
          title: 'メッセージの添え書き',
          desc: '贈り物に添えるメッセージカードのご相談も承っております。',
        },
      ],
      formHeading: 'オーダー相談メッセージの作成',
      formIntro:
        '当サイトは静的ウェブサイトのため、入力内容がサーバーへ自動送信されることはありません。以下のフォームにご記入いただくと、InstagramのDM等へそのまま貼り付けて送れる「お問い合わせ用メッセージ」を作成・コピーできます。',
      fields: {
        name: 'お名前',
        namePlaceholder: '例：山田 花子…',
        email: 'メールアドレス（任意）',
        emailPlaceholder: '例：hanako@example.com…',
        occasion: 'ご用途・贈るシーン',
        occasionOptions: [
          '大切な方へのギフト（お誕生日・記念日）',
          'ブライダル・ウェディングブーケ',
          '季節のお祝い（卒業・母の日など）',
          'ご自宅用・インテリア',
          'その他・まずは相談したい',
        ],
        flowers: 'ご希望のお花の種類',
        flowersPlaceholder: '例：ローズとデイジーを中心に、小花を添えて…',
        colors: 'ご希望の色合い',
        colorsPlaceholder: '例：くすみピンク、アイボリー、落ち着いたグリーン…',
        size: 'ご希望のサイズ感',
        sizeOptions: [
          'シグネチャー花束（約40〜50cm）',
          'ミディアム花束（飾りやすいサイズ）',
          'ミニブーケ・一輪の組み合わせ',
          'フラワーバスケット仕立て',
          '相談して決めたい',
        ],
        budget: 'ご予算の目安（円 / JPY）',
        budgetPlaceholder: '例：10000…',
        deliveryDate: 'ご希望のお届け時期・お日にち',
        deliveryDatePlaceholder: '例：2027年2月中旬ごろ（約1ヶ月先以降）…',
        notes: 'その他のご要望・メッセージ',
        notesPlaceholder: 'ドレスの雰囲気やラッピングのご希望などがあればご記入ください…',
      },
      validation: {
        nameRequired: 'お名前をご入力ください。',
        flowersRequired: 'ご希望のお花またはイメージをご入力ください。',
      },
      generateBtn: 'お問い合わせメッセージを作成する',
      copyBtn: 'メッセージをコピーする',
      copiedFeedback: 'クリップボードにコピーしました。公式窓口のメッセージ欄に貼り付けてお送りください。',
      previewTitle: '作成されたお問い合わせメッセージ',
      nextStepHeading: 'メッセージ送信先のご案内',
      nextStepNote:
        '作成したメッセージをコピーのうえ、Instagramのダイレクトメッセージ、または各マーケットプレイスのメッセージ機能よりお送りください。',
    },
    shop: {
      eyebrow: 'Shopping & Contact',
      title: 'ご購入方法とお問い合わせ窓口',
      lead: 'Dozy & Petalでは現在、サイト上での直接カート決済は行っておらず、信頼できるハンドメイドマーケットプレイスおよびInstagram DMを通じて作品をお届けしております。',
      readyMadeTitle: '完成品（レディメイド）のお迎え',
      readyMadeBody:
        '多くの作品はすぐにお届けできる完成品として制作しております。出品中のラインナップや価格・配送条件は、minneおよびCreemaの公式アカウントにてご確認いただけます。',
      customOrderTitle: 'カスタムオーダー・個別のご相談',
      customOrderBody:
        '色違いのご相談やフルオーダーの花束（制作期間：約1ヶ月）は、Instagramのダイレクトメッセージにて承っております。事前にオーダー相談ページでメッセージを作成していただくとスムーズです。',
      accountLabel: 'アカウント名',
      openChannel: '公式ページを開く',
      channelPending: '公式URL確認中（アカウント名でご検索いただけます）',
      goToCustomComposer: 'オーダー相談メッセージを作成する',
      futureNoteTitle: '今後のオンラインストア展開について',
      futureNoteBody:
        '将来的に公式オンラインストア決済（Shopify / Stripe等）を導入する際も、本サイトからシームレスにご案内できるよう設計されています。',
    },
    footer: {
      closingJp: 'ゆっくりと、丁寧に。いつまでも愛されるお花を。',
      closingEn: 'Made slowly, loved forever.',
      navHeading: 'ページ案内',
      channelsHeading: '販売・SNS窓口',
      languageHeading: '表示言語',
      locationNote: '東京のアトリエより、ひと編みずつ心を込めて。',
      urlPendingShort: '（URL準備中）',
      copyright: '© Dozy & Petal. All rights reserved.',
    },
  },

  en: {
    meta: {
      siteTitle: 'Dozy & Petal — Flowers That Never Fade | Handmade Crochet Floral Studio Tokyo',
      siteDescription:
        'Dozy & Petal is an independent handmade crochet floral and lifestyle studio in Tokyo, inspired by peaceful days with Dozy, a British Longhair cat. Bouquets, single stems, baskets, and bridal florals crafted to last forever.',
    },
    a11y: {
      skipToContent: 'Skip to main content',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageSwitcher: 'Select language',
      mainNav: 'Main navigation',
      footerNav: 'Footer navigation',
      playVideo: 'Play video',
      pauseVideo: 'Pause video',
      muteVideo: 'Mute audio',
      unmuteVideo: 'Unmute audio',
    },
    demoBanner: {
      badge: 'Visual Preview Mode',
      message:
        'Selected photographs and videos are studio visual stand-ins illustrating our aesthetic (except the official brand emblem). Confirmed inventory and pricing are published directly on our official sales channels.',
    },
    nav: {
      home: 'Home',
      collection: 'Collection',
      story: 'Our Story',
      journal: 'Studio & Journal',
      custom: 'Custom Orders',
      shop: 'Shop & Contact',
    },
    hero: {
      eyebrow: 'Tokyo Handmade Crochet Floral Studio',
      headline: 'Flowers that never fade.',
      englishWhisper: '「枯れない花に、想いを込めて。」',
      lead: 'Thoughtfully crocheted stitch by stitch in Tokyo—quiet, enduring botanical arrangements made to accompany milestone celebrations and peaceful everyday rooms.',
      factLabel: 'Atelier Craft',
      factValue: 'Signature 40–50 cm bouquets require 5–8 hours of unhurried hand-crocheting.',
      ctaPrimary: 'Explore Collection',
      ctaSecondary: 'Our Story',
    },
    home: {
      collectionEyebrow: '01 — Curated Collection',
      collectionTitle: 'Botanical forms, shaped slowly in yarn',
      collectionLead:
        'From ready-made bouquets and single stems to woven flower baskets and heirloom bridal arrangements, every petal is shaped by hand for natural drape and lasting warmth.',
      viewAllCollection: 'Explore Full Collection',
      craftEyebrow: '02 — Quiet Craftsmanship',
      craftTitle: 'Five to eight hours of quiet handwork in every signature bouquet.',
      craftBody1:
        'The curve of an opening rose petal, the gentle tilt of a stem, the soft matte texture of fine cotton yarn. Our signature 40–50 cm bouquets take 5–8 hours of continuous hand-crocheting and assembly.',
      craftBody2:
        'Requiring neither water nor sunlight, these flowers preserve the affection of the day they were gifted—remaining unchanged across seasons.',
      craftSpecs: [
        { label: 'Signature Scale', value: 'Approx. 40–50 cm full bouquet' },
        { label: 'Handcrafting Time', value: '5–8 hours per signature arrangement' },
        { label: 'Availability', value: 'Primarily ready-made · Custom works ~1 month' },
      ],
      storyEyebrow: '03 — Story & Muse',
      storyTitle: 'Born from peaceful afternoons with Dozy.',
      storyBody:
        'Named after Dozy, a gentle British Longhair cat who naps beside the yarn basket, Dozy & Petal grew out of a love for crochet, botanicals, and slow everyday living in Tokyo.',
      readOurStory: 'Read Our Story',
      journalEyebrow: '04 — Studio & Journal',
      journalTitle: 'Little moments, made by hand.',
      journalSub: '手仕事のある、小さな日常。',
      journalLead:
        'Short vertical films and studio notes capturing yarn palettes, petal construction, seasonal arrangements, and quiet days with Dozy.',
      viewAllJournal: 'Visit Studio & Journal',
      channelsEyebrow: '05 — Where to Find Us',
      channelsTitle: 'Purchase Channels & Bespoke Inquiries',
      channelsLead:
        'Discover ready-made pieces or inquire about bespoke floral commissions through Instagram DM, Minne, and Creema.',
      exploreChannels: 'View Shopping & Contact',
    },
    collection: {
      eyebrow: 'Collection Archive',
      title: 'Handmade Crochet Floral Collection',
      lead: 'An editorial catalog of hand-crocheted flower bouquets, single stems, woven baskets, seasonal studies, and bridal florals. Most designs are crafted as ready-made pieces, alongside bespoke commissions.',
      filterLabel: 'Filter by category',
      demoNotice:
        'Note: Visual Preview Mode is active. Displayed imagery represents studio art-direction concepts rather than live stock for immediate checkout. Exact photographs and prices appear on confirmed channels.',
      statusReady: 'Ready-Made Lineup (Check Channel Stock)',
      statusCustom: 'Custom Commission Available (~1 Month)',
      statusPreview: 'Atelier Archive (Details Pending Confirmation)',
      pricePending: 'Price: Confirmed on official sales channels',
      dimensionsPending: 'Dimensions: Confirmed per piece',
      materialsPending: 'Materials: Selected cotton & blended yarns (specified per piece)',
      viewDetail: 'View Piece Details',
      backToCollection: 'Back to Collection',
      specHeading: 'Specifications & Notes',
      specCategory: 'Category',
      specDimensions: 'Approximate Size',
      specCraftTime: 'Crafting Time',
      specMaterials: 'Materials',
      specAvailability: 'Availability',
      specCustomization: 'Customization',
      inquireCustom: 'Inquire About a Custom Piece Like This',
      purchaseChannelsHeading: 'Where to Purchase & Inquire',
      purchaseChannelsNote:
        'We do not process automated payments on this website. Please check current availability and confirmed details through our official accounts below.',
      emptyFilter: 'No pieces are currently listed in this category.',
    },
    story: {
      eyebrow: 'Our Story',
      title: 'Flowers that hold time, warmth, and memory.',
      introQuote:
        'Dozy & Petal is a handmade crochet flower brand born from peaceful everyday moments spent with my beloved cat, Dozy.\n\nShaped slowly stitch by stitch, every flower carries the quiet warmth that only handcraft can hold.\n\nWhether chosen for someone dear or as a gentle gift to yourself, we create flowers that bloom forever.',
      chapter1Eyebrow: '01 — Tokyo Atelier & Dozy',
      chapter1Title: 'Afternoons with Dozy, our British Longhair muse',
      chapter1Body1:
        'Based in Tokyo, the studio takes its name from Dozy—a fluffy British Longhair cat whose unhurried presence sets the rhythm of every workday beside skeins of soft yarn.',
      chapter1Body2:
        'Working in natural window light, we choose muted botanical hues—warm ivory, dusty rose, soft cream, and sage—that harmonize quietly with lived-in interiors.',
      chapter2Eyebrow: '02 — Flowers That Never Fade',
      chapter2Title: 'Crafted petal by petal to outlast a single season',
      chapter2Body1:
        'Our flowers are never mass-produced ornaments. They are tangible keepsakes of affection and memory—bouquets that remain just as tender years after a wedding, graduation, or anniversary.',
      chapter2Body2:
        'Signature bouquets measure approximately 40–50 cm and require five to eight hours of focused crochet work and botanical shaping, giving every stem subtle organic character.',
      chapter3Eyebrow: '03 — Slow & Sincere',
      chapter3Title: 'Ready-made keepsakes and one-month bespoke commissions',
      chapter3Body:
        'Most of our collection is offered as ready-made pieces for thoughtful gifting. For bridal bouquets and personalized color stories, we welcome custom orders with approximately one month of crafting time.',
      ctaCollection: 'Explore the Collection',
      ctaCustom: 'Learn About Custom Orders',
    },
    journal: {
      eyebrow: 'Studio & Journal',
      title: 'Little moments, made by hand.',
      englishSubtitle: '手仕事のある、小さな日常。',
      lead: 'An editorial notebook and vertical short-film gallery documenting the crochet process, floral styling, studio mornings in Tokyo, and life with Dozy.',
      filterLabel: 'Browse by theme',
      watchReel: 'Play Vertical Film',
      readEntry: 'Read Story & Watch',
      durationLabel: 'Duration',
      formatLabel: '9:16 Vertical Film',
      backToJournal: 'Back to Studio & Journal',
      relatedHeading: 'More From the Studio',
      videoFallbackNote: 'Your browser does not support embedded video playback.',
      externalVideoLink: 'Watch on External Channel',
    },
    custom: {
      eyebrow: 'Bespoke & Custom Orders',
      title: 'Personalized floral arrangements, made to order',
      lead: 'Commission a custom crochet bouquet or bridal arrangement tailored to a meaningful palette, favorite flower varieties, or a special celebration.',
      leadTimeTitle: 'Estimated Crafting Time: Approx. 1 Month',
      leadTimeBody:
        'Because each petal and leaf is crocheted and assembled individually after yarn selection, custom commissions typically require approximately one month, subject to schedule confirmation.',
      possibilitiesHeading: 'What Can Be Customized',
      possibilities: [
        {
          title: 'Flower Varieties',
          desc: 'Combine garden roses, tulips, daisies, chamomile, lily-of-the-valley, or seasonal focal blooms.',
        },
        {
          title: 'Color Palettes',
          desc: 'Curate soft cream, dusty rose, muted sage, warm apricot, or bridal ivory tones to suit the recipient.',
        },
        {
          title: 'Bouquet Scale & Form',
          desc: 'From single-stem keepsakes and woven baskets to full 40–50 cm signature presentation bouquets.',
        },
        {
          title: 'Gift Occasions',
          desc: 'Thoughtfully wrapped for birthdays, anniversaries, graduations, housewarmings, or thank-you gifts.',
        },
        {
          title: 'Bridal Arrangements',
          desc: 'Heirloom wedding bouquets crafted to match your dress and remain as a keepsake long after the ceremony.',
        },
        {
          title: 'Personalized Messages',
          desc: 'Request an accompanying gift note card to pair your words with the arrangement.',
        },
      ],
      formHeading: 'Compose Your Custom Order Inquiry',
      formIntro:
        'Because this official site is statically hosted without background data tracking, nothing is silently transmitted to a server. Fill out the details below to generate a clean, structured inquiry message ready to copy and send via Instagram DM or our confirmed channels.',
      fields: {
        name: 'Your Name',
        namePlaceholder: 'e.g., Mei Tanaka…',
        email: 'Email Address (Optional)',
        emailPlaceholder: 'e.g., mei@example.com…',
        occasion: 'Occasion',
        occasionOptions: [
          'Personal Gift (Birthday / Anniversary)',
          'Bridal / Wedding Bouquet',
          'Seasonal Milestone (Graduation / Mother’s Day)',
          'Home Interior / Self-Gift',
          'Other / General Consultation',
        ],
        flowers: 'Preferred Flowers',
        flowersPlaceholder: 'e.g., Garden roses, chamomile, and soft eucalyptus leaves…',
        colors: 'Preferred Color Palette',
        colorsPlaceholder: 'e.g., Dusty rose, warm ivory, and muted sage…',
        size: 'Desired Size',
        sizeOptions: [
          'Signature Bouquet (approx. 40–50 cm)',
          'Medium Bouquet',
          'Petite Bouquet / Single-Stem Set',
          'Woven Flower Basket Arrangement',
          'Undecided — Open to Suggestion',
        ],
        budget: 'Estimated Budget (JPY)',
        budgetPlaceholder: 'e.g., 12000…',
        deliveryDate: 'Desired Delivery Timeframe',
        deliveryDatePlaceholder: 'e.g., Mid-February 2027 (allow ~1 month)…',
        notes: 'Additional Requirements or Message Note',
        notesPlaceholder: 'Share bridal styling notes, wrapping preferences, or card message requests…',
      },
      validation: {
        nameRequired: 'Please enter your name so we know how to address you.',
        flowersRequired: 'Please share your preferred flowers or overall mood.',
      },
      generateBtn: 'Generate Inquiry Message',
      copyBtn: 'Copy Formatted Message',
      copiedFeedback: 'Copied to clipboard. Paste directly into Instagram DM or your preferred confirmed channel.',
      previewTitle: 'Formatted Inquiry Message',
      nextStepHeading: 'Where to Send Your Inquiry',
      nextStepNote:
        'Copy the generated message above and send it via Instagram Direct Message or message us on our official marketplace accounts.',
    },
    shop: {
      eyebrow: 'Shopping & Contact',
      title: 'Where to Purchase & Connect',
      lead: 'Dozy & Petal operates as an independent Tokyo floral studio. Rather than using an automated checkout cart here, we offer our works personally through established Japanese craft marketplaces and Instagram Direct Message.',
      readyMadeTitle: 'Ready-Made Pieces (Minne & Creema)',
      readyMadeBody:
        'Most of our bouquets, single flowers, and baskets are available as ready-made pieces. Browse confirmed listings, pricing, and domestic shipping details through our Minne and Creema accounts.',
      customOrderTitle: 'Direct Orders & Custom Commissions (Instagram)',
      customOrderBody:
        'For direct message orders and bespoke arrangements (requiring approximately one month), connect with us on Instagram. Use our Custom Order Composer to prepare your inquiry details in advance.',
      accountLabel: 'Account Name',
      openChannel: 'Visit Official Channel',
      channelPending: 'Direct URL pending confirmation (searchable by account name)',
      goToCustomComposer: 'Open Custom Inquiry Composer',
      futureNoteTitle: 'Future Online Storefront Readiness',
      futureNoteBody:
        'Our catalog architecture is structured to support seamless direct checkout integration (such as Shopify or Stripe) in a future release.',
    },
    footer: {
      closingJp: 'ゆっくりと、丁寧に。いつまでも愛されるお花を。',
      closingEn: 'Made slowly, loved forever.',
      navHeading: 'Explore',
      channelsHeading: 'Channels',
      languageHeading: 'Language',
      locationNote: 'Handcrafted slowly in Tokyo, Japan.',
      urlPendingShort: '(URL pending)',
      copyright: '© Dozy & Petal. All rights reserved.',
    },
  },

  zh: {
    meta: {
      siteTitle: 'Dozy & Petal — 永不凋谢的手钩花束 | 日本东京独立手工钩织花艺品牌',
      siteDescription:
        'Dozy & Petal 是位于日本东京的独立手工钩织花艺与生活方式品牌，灵感源自与英国长毛猫 Dozy 共度的宁静日常。提供手钩花束、单支花朵、花篮、婚礼捧花与专属定制花礼。',
    },
    a11y: {
      skipToContent: '跳转至主要内容',
      openMenu: '打开导航菜单',
      closeMenu: '关闭导航菜单',
      languageSwitcher: '切换语言',
      mainNav: '主导航',
      footerNav: '页脚导航',
      playVideo: '播放视频',
      pauseVideo: '暂停视频',
      muteVideo: '静音',
      unmuteVideo: '取消静音',
    },
    demoBanner: {
      badge: '视觉预览模式',
      message:
        '当前展示的部分摄影与视频为工作室美学视觉示意（品牌官方徽标除外）。实际在售作品图片、库存与确认价格请以官方销售渠道公布为准。',
    },
    nav: {
      home: '首页',
      collection: '作品系列',
      story: '品牌故事',
      journal: '工作室与日常',
      custom: '专属定制',
      shop: '购买与联系',
    },
    hero: {
      eyebrow: 'Tokyo Handmade Crochet Floral Studio',
      headline: '永不凋谢的花，承载长久心意。',
      englishWhisper: 'Flowers that never fade. 「枯れない花に、想いを込めて。」',
      lead: '一针一线皆倾注心意。无论是值得铭记的重要时刻，还是安静平淡的日常角落，愿温和的手钩花朵长久相伴。',
      factLabel: '手作工序',
      factValue: '代表性大号花束（约 40–50 cm）需耗时 5–8 小时纯手工钩织与塑形。',
      ctaPrimary: '浏览作品系列',
      ctaSecondary: '了解品牌故事',
    },
    home: {
      collectionEyebrow: '01 — Curated Collection',
      collectionTitle: '以纱线凝住季节与记忆的花艺系列',
      collectionLead:
        '从可即刻赠礼的现货花束、安静伫立的单支花朵、藤编花篮，到珍藏一生的婚礼手捧花，每一片花瓣皆由手工钩织出柔和自然的弧度。',
      viewAllCollection: '查看全部作品',
      craftEyebrow: '02 — Quiet Craftsmanship',
      craftTitle: '5 至 8 小时的静心钩织，成就一束温暖花礼。',
      craftBody1:
        '每一片花瓣的舒展弧度、枝叶的自然微倾，都来自指尖与钩针的反复斟酌。Dozy & Petal 的代表性花束（约 40–50 cm）需历经 5–8 小时的细致钩织与手工组装。',
      craftBody2:
        '无需浇水亦不惧凋零，将赠礼当日的温柔姿态完好留存，跨越四季静静陪伴在生活空间之中。',
      craftSpecs: [
        { label: '代表花束尺寸', value: '约 40–50 cm（经典花束规格）' },
        { label: '手工耗时', value: '每束约 5–8 小时纯手工钩织' },
        { label: '供应方式', value: '以现货作品为主 · 专属定制约需 1 个月' },
      ],
      storyEyebrow: '03 — Story & Muse',
      storyTitle: '源于爱猫 Dozy 相伴的静谧午后。',
      storyBody:
        '英国长毛猫 Dozy 总是安静地蜷在工作台旁打盹。纱线的温润触感、对花草的热爱与慢节奏的生活美学交织，在东京孕育出 Dozy & Petal。',
      readOurStory: '阅读品牌故事',
      journalEyebrow: '04 — Studio & Journal',
      journalTitle: '有手作相伴的微小日常。',
      journalSub: 'Little moments, made by hand.',
      journalLead:
        '以 9:16 竖屏短片与工作室随笔，记录挑选纱线的清晨、钩织花瓣的过程，以及与 Dozy 共度的温暖时光。',
      viewAllJournal: '进入工作室与日常',
      channelsEyebrow: '05 — Where to Find Us',
      channelsTitle: '购买渠道与定制咨询',
      channelsLead:
        '欢迎通过 Instagram 私信、日本手作平台 minne 与 Creema 选购现货作品或预约专属花艺定制。',
      exploreChannels: '查看购买与联系方式',
    },
    collection: {
      eyebrow: 'Collection Archive',
      title: '手工钩织花艺作品集',
      lead: '收录手钩花束、单支花朵、藤编花篮、婚礼捧花与季节限定花艺。大部分作品提供现货，亦可根据您的心意提供专属定制。',
      filterLabel: '按类别筛选',
      demoNotice:
        '提示：当前处于“视觉预览模式”，展示图像为工作室艺术风格示意，并非直接可拍下的现货库存。真实作品照片与价格将在官方销售平台确认发布。',
      statusReady: '现货系列（请于销售平台确认库存）',
      statusCustom: '支持专属定制（工期约 1 个月）',
      statusPreview: '工作室作品档案（详情确认中）',
      pricePending: '价格：请以官方销售平台标示为准',
      dimensionsPending: '尺寸：按具体作品规格确认',
      materialsPending: '材质：精选棉线与混纺纱线（依具体作品标注）',
      viewDetail: '查看作品详情',
      backToCollection: '返回作品系列',
      specHeading: '作品规格与说明',
      specCategory: '作品类别',
      specDimensions: '参考尺寸',
      specCraftTime: '制作耗时',
      specMaterials: '主要材质',
      specAvailability: '供应状态',
      specCustomization: '定制说明',
      inquireCustom: '参考此风格预约定制',
      purchaseChannelsHeading: '购买与咨询渠道',
      purchaseChannelsNote:
        '本网站不设虚拟购物车或在线扣款。如需确认现货库存与价格，请前往以下官方账号查询或私信联系。',
      emptyFilter: '该分类下暂无展示作品。',
    },
    story: {
      eyebrow: 'Our Story',
      title: '留住时光与心意的永不凋谢之花。',
      introQuote:
        'Dozy & Petal，是诞生于与爱猫 Dozy 共度的温和日常中的手钩花艺品牌。\n\n一针一线倾注时间慢慢塑形的花朵，拥有唯有手工造物才具备的柔和温度。\n\n无论是赠予珍视之人的心意礼赠，还是犒赏自己的小小温柔，我们为您献上永远盛放的花朵。',
      chapter1Eyebrow: '01 — Tokyo Atelier & Dozy',
      chapter1Title: '英国长毛猫 Dozy 与纱线的柔和温度',
      chapter1Body1:
        '品牌名中的“Dozy（微醺小憩）”源自陪伴在东京工作室里的英国长毛猫 Dozy。每当阳光洒满木桌，它总在纱线篮旁安静酣睡。',
      chapter1Body2:
        '我们偏爱如同猫咪绒毛般柔和的自然色调——暖象牙白、柔奶油色、灰粉玫瑰与鼠尾草绿，让每一束花都能自然融入静谧的生活空间。',
      chapter2Eyebrow: '02 — Flowers That Never Fade',
      chapter2Title: '承载记忆、情感与匠心的手钩花艺',
      chapter2Body1:
        'Dozy & Petal 的花朵并非普通的装饰品，而是寄托记忆与深情的载体。无论是婚礼当日的手捧花，还是纪念日的惊喜，多年之后依然如初绽放。',
      chapter2Body2:
        '一束约 40–50 cm 的代表性花束，需要耗费 5 至 8 小时纯手工钩织与枝叶塑形，让每一朵花都拥有独一无二的自然神态。',
      chapter3Eyebrow: '03 — Slow & Sincere',
      chapter3Title: '温暖现货与耗时一月的专属定制',
      chapter3Body:
        '日常系列多数以现货作品形式呈现，方便您随时挑选心仪花礼；若您需要婚礼捧花或特定配色的个性化花束，我们提供约 1 个月工期的定制服务，细心雕琢您的专属心意。',
      ctaCollection: '浏览作品系列',
      ctaCustom: '了解专属定制流程',
    },
    journal: {
      eyebrow: 'Studio & Journal',
      title: '有手作相伴的微小日常。',
      englishSubtitle: 'Little moments, made by hand. 「手仕事のある、小さな日常。」',
      lead: '像翻阅一本慢生活画册般，通过 9:16 竖屏短片与工作室笔记，分享钩织花瓣的幕后工序、花束包装灵感以及与猫咪 Dozy 的东京日常。',
      filterLabel: '按主题浏览',
      watchReel: '播放竖屏短片',
      readEntry: '阅读笔记与短片',
      durationLabel: '时长',
      formatLabel: '9:16 竖屏短片',
      backToJournal: '返回工作室与日常',
      relatedHeading: '更多工作室日常',
      videoFallbackNote: '您的浏览器暂不支持内嵌视频播放。',
      externalVideoLink: '前往外部链接观看',
    },
    custom: {
      eyebrow: 'Bespoke & Custom Orders',
      title: '为您量身钩织的专属定制花礼',
      lead: '根据收礼人的色彩偏好、重要纪念日氛围或婚礼礼服风格，为您手工定制独一无二的钩织花束与花艺作品。',
      leadTimeTitle: '定制工期参考：约 1 个月',
      leadTimeBody:
        '由于定制作品需从纱线配色、逐片花瓣钩织到整体花艺塑形全程手工完成，确认方案后通常需要约 1 个月制作周期（具体排期将在沟通时与您确认，建议提前预约）。',
      possibilitiesHeading: '可定制的细节维度',
      possibilities: [
        {
          title: '花材品种搭配',
          desc: '可自由组合玫瑰、郁金香、雏菊、洋甘菊、铃兰等手工钩织主花与配叶。',
        },
        {
          title: '专属色彩方案',
          desc: '支持灰粉玫瑰、暖象牙白、柔和奶油色、鼠尾草绿或婚礼纯白等雅致配色。',
        },
        {
          title: '花束尺寸与形态',
          desc: '从单支花礼、藤编花篮到 40–50 cm 代表性大号花束皆可按需定制。',
        },
        {
          title: '赠礼纪念场合',
          desc: '适合生日、纪念日、毕业季、母亲节、乔迁之喜等温暖时刻。',
        },
        {
          title: '新娘婚礼捧花',
          desc: '定制可永久珍藏的婚礼与旅拍手捧花，仪式结束后依然可装点新居。',
        },
        {
          title: '心意贺卡寄语',
          desc: '可随花礼附上定制手写或印制寄语卡片，传递真挚祝福。',
        },
      ],
      formHeading: '生成定制咨询文案',
      formIntro:
        '本网站为纯静态架构，不会在后台收集或上传您的表单隐私。填写以下定制需求后，可一键生成排版清晰的咨询文案并复制，直接发送至 Instagram 私信或官方平台沟通。',
      fields: {
        name: '您的称呼',
        namePlaceholder: '例如：林小姐…',
        email: '电子邮箱（选填）',
        emailPlaceholder: '例如：lin@example.com…',
        occasion: '赠礼场合 / 用途',
        occasionOptions: [
          '赠予亲友（生日 / 纪念日）',
          '婚礼手捧花 / 婚纱摄影',
          '节日与毕业祝福（母亲节 / 毕业礼）',
          '家居空间陈设 / 悦己礼赠',
          '其他用途 / 先行咨询',
        ],
        flowers: '期望的花材种类',
        flowersPlaceholder: '例如：希望以玫瑰与洋甘菊为主，搭配尤加利叶…',
        colors: '偏好的色系',
        colorsPlaceholder: '例如：低饱和灰粉色、奶油白与柔和鼠尾草绿…',
        size: '期望尺寸规格',
        sizeOptions: [
          '代表性大号花束（约 40–50 cm）',
          '中等尺寸花束',
          '精致小花束 / 单支组合',
          '藤编花篮款式',
          '尚未确定，希望听取建议',
        ],
        budget: '预算范围（日元 JPY）',
        budgetPlaceholder: '例如：12000…',
        deliveryDate: '期望收货日期 / 时间段',
        deliveryDatePlaceholder: '例如：2027年2月中旬（建议预留约1个月工期）…',
        notes: '其他补充需求或贺卡寄语',
        notesPlaceholder: '可填写礼服风格、包装偏好或需要代写的卡片内容…',
      },
      validation: {
        nameRequired: '请填写您的称呼，以便我们与您沟通。',
        flowersRequired: '请填写期望的花材种类或大致风格想法。',
      },
      generateBtn: '生成定制咨询文案',
      copyBtn: '复制咨询文案',
      copiedFeedback: '已复制至剪贴板。请粘贴发送至 Instagram 私信或已确认的官方渠道。',
      previewTitle: '已生成的定制咨询文案',
      nextStepHeading: '发送咨询的方式',
      nextStepNote: '复制上方生成的文案后，欢迎通过 Instagram 私信或官方手作平台账号发送给我们。',
    },
    shop: {
      eyebrow: 'Shopping & Contact',
      title: '购买渠道与联系方式',
      lead: 'Dozy & Petal 目前作为精品品牌展示目录与视频画册运营，不在站内设置虚拟结账系统，所有作品均通过值得信赖的手作平台与 Instagram 私信为您提供服务。',
      readyMadeTitle: '选购现货作品（minne & Creema）',
      readyMadeBody:
        '我们的大部分花束、单支花朵与花篮均为现货作品。您可在 minne 与 Creema 官方账号查看在售款式、确认价格与配送详情。',
      customOrderTitle: '私信订购与专属定制（Instagram）',
      customOrderBody:
        '如需通过 Instagram 私信订购或预约个性化定制（工期约 1 个月），欢迎随时与我们联系。建议先使用“专属定制”页面的文案生成器整理您的需求。',
      accountLabel: '平台账号名',
      openChannel: '前往官方主页',
      channelPending: '官方直达链接确认中（可凭账号名在平台检索）',
      goToCustomComposer: '前往定制咨询文案生成器',
      futureNoteTitle: '未来在线商店扩展支持',
      futureNoteBody:
        '本站技术架构已预留扩展接口，未来接入 Shopify 或 Stripe 在线支付时可平滑升级。',
    },
    footer: {
      closingJp: 'ゆっくりと、丁寧に。いつまでも愛されるお花を。',
      closingEn: 'Made slowly, loved forever.',
      navHeading: '网站导航',
      channelsHeading: '销售与社交渠道',
      languageHeading: '语言选择',
      locationNote: '于日本东京工作室，一针一线慢工细作。',
      urlPendingShort: '（链接确认中）',
      copyright: '© Dozy & Petal. All rights reserved.',
    },
  },
} as const;

export function getUI(locale: Locale) {
  return UI_STRINGS[locale] ?? UI_STRINGS.ja;
}
