import { Locale } from '../i18n/translations';

export type CapsuleSlotId =
  | 'header'
  | 'small'
  | 'main'
  | 'vertical'
  | 'page_background'
  | 'library_capsule'
  | 'library_hero'
  | 'library_logo'
  | 'library_header';

export type CapsuleCategory = 'store' | 'library';

export interface CapsuleSpec {
  id: CapsuleSlotId;
  name: string;
  trName: string;
  category: CapsuleCategory;
  width: number;
  height: number;
  legacyWidth?: number;
  legacyHeight?: number;
  required: boolean;
  isFlexibleLogo?: boolean;
  usage: Record<Locale, string>;
  tip: Record<Locale, string>;
  keywords: string[];
}

export interface UploadedAsset {
  id: string;
  slotId: CapsuleSlotId;
  url: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  naturalWidth: number;
  naturalHeight: number;
  hasTransparency: boolean;
  isSample?: boolean;
}

export interface StoreScreenshot {
  id: string;
  url: string;
  fileName: string;
  fileSize: number;
  naturalWidth: number;
  naturalHeight: number;
  isSample?: boolean;
  objectPosition?: string;
}

export type SteamDeckStatus = 'none' | 'verified' | 'playable';
export type ReviewPresetKey =
  | 'overwhelminglyPositive'
  | 'veryPositive'
  | 'mostlyPositive'
  | 'mixed';

export interface GameMetadata {
  title: string;
  shortDescription: string;
  developer: string;
  publisher: string;
  releaseDate: string;
  price: string;
  originalPrice: string;
  discountPercent: number;
  reviewPreset: ReviewPresetKey;
  reviewCount: string;
  tags: string[];
  platforms: {
    windows: boolean;
    mac: boolean;
    linux: boolean;
  };
  wishlisted: boolean;
  following: boolean;
  steamDeck: SteamDeckStatus;
}

export type LogoAnchor = 'bottom-left' | 'bottom-center' | 'upper-center';

export interface LibraryLogoLayout {
  anchor: LogoAnchor;
  widthPercent: number; // 18 - 65
  offsetY: number; // px tweak
}

export type VisualFilterMode = 'none' | 'grayscale' | 'squint' | 'dark-check';

export const STEAM_CAPSULE_SPECS: CapsuleSpec[] = [
  {
    id: 'header',
    name: 'Header Capsule',
    trName: 'Üst Bilgi Kapsülü',
    category: 'store',
    width: 920,
    height: 430,
    legacyWidth: 460,
    legacyHeight: 215,
    required: true,
    usage: {
      en: 'Store page top-right, Recommended cards, Daily Deals',
      tr: 'Mağaza sayfası sağ üst, Önerilenler, Günlük Fırsatlar',
    },
    tip: {
      en: 'Keep the logo and focal subject sharp. Never bake discount tags or review scores into the art.',
      tr: 'Logo ve ana karakter net olmalı. İndirim etiketi veya inceleme puanı eklemeyin.',
    },
    keywords: ['header', 'ust', 'banner'],
  },
  {
    id: 'small',
    name: 'Small Capsule',
    trName: 'Küçük Kapsül',
    category: 'store',
    width: 462,
    height: 174,
    legacyWidth: 231,
    legacyHeight: 87,
    required: true,
    usage: {
      en: 'Search rows, Top Sellers, 184×69 and 120×45 quick lists',
      tr: 'Arama sonuçları, Çok Satanlar, 184×69 ve 120×45 listeler',
    },
    tip: {
      en: 'Most critical capsule for CTR. Steam scales this down to 120×45 px, so the logo should dominate the frame.',
      tr: 'En kritik kapsül. Steam bunu 120×45 px kadar küçültür; logo kapsülün büyük kısmını kaplamalı.',
    },
    keywords: ['small', 'kucuk', 'mini', 'search', 'list'],
  },
  {
    id: 'main',
    name: 'Main Capsule',
    trName: 'Ana Kapsül',
    category: 'store',
    width: 1232,
    height: 706,
    legacyWidth: 616,
    legacyHeight: 353,
    required: true,
    usage: {
      en: 'Steam homepage Featured & Recommended carousel',
      tr: 'Steam ana sayfa Öne Çıkanlar ve Tavsiye Edilenler vitrini',
    },
    tip: {
      en: 'Your largest store showcase. Communicate genre and tone in the first second.',
      tr: 'Vitrinin en büyük görseli. Oyunun atmosferini ve türünü ilk saniyede anlatmalı.',
    },
    keywords: ['main', 'ana', 'featured', 'vitrin'],
  },
  {
    id: 'vertical',
    name: 'Vertical Capsule',
    trName: 'Dikey Kapsül',
    category: 'store',
    width: 748,
    height: 896,
    legacyWidth: 374,
    legacyHeight: 448,
    required: true,
    usage: {
      en: 'Seasonal sales, publisher events, and special offer shelves',
      tr: 'Mevsimsel indirim sayfaları ve özel etkinlik vitrinleri',
    },
    tip: {
      en: 'Steam overlays discount strips along the bottom edge. Keep key text well clear of the lower margin.',
      tr: 'Alt köşelere Steam indirim rozetleri biner. Önemli metinleri alt kenardan uzak tutun.',
    },
    keywords: ['vertical', 'dikey', 'sale', 'indirim'],
  },
  {
    id: 'page_background',
    name: 'Page Background',
    trName: 'Sayfa Arka Planı',
    category: 'store',
    width: 1438,
    height: 810,
    required: false,
    usage: {
      en: 'Optional atmospheric backdrop behind your Steam Store page',
      tr: 'Mağaza sayfasının arkasında görünen opsiyonel atmosferik arka plan',
    },
    tip: {
      en: 'Keep it subtle and dark around the center so store text and capsules remain legible.',
      tr: 'Mağaza metinlerinin okunması için orta kısmı koyu ve sade tutun.',
    },
    keywords: ['page_background', 'page-background', 'page_bg', '1438'],
  },
  {
    id: 'library_capsule',
    name: 'Library Capsule',
    trName: 'Kütüphane Kapağı',
    category: 'library',
    width: 600,
    height: 900,
    legacyWidth: 300,
    legacyHeight: 450,
    required: true,
    usage: {
      en: 'Player Steam Library shelf and collection grid',
      tr: 'Kullanıcı Steam kütüphanesi raf ve ızgara görünümü',
    },
    tip: {
      en: '2:3 vertical box-art aspect ratio. Design it like a book spine or poster that pops on a crowded shelf.',
      tr: '2:3 dikey poster oranı. Diğer oyun kapaklarının yanında rafta öne çıkmalı.',
    },
    keywords: ['library_capsule', 'library-capsule', 'cover', 'poster', 'boxart', 'kapak', '600x900'],
  },
  {
    id: 'library_hero',
    name: 'Library Hero',
    trName: 'Kütüphane Arka Planı',
    category: 'library',
    width: 3840,
    height: 1240,
    legacyWidth: 1920,
    legacyHeight: 620,
    required: true,
    usage: {
      en: 'Wide banner at the top of the game page inside Steam Client',
      tr: 'Kütüphane oyun detay sayfasının üst geniş arka planı',
    },
    tip: {
      en: 'Do NOT include text or logos here — your transparent Library Logo is composited over it.',
      tr: 'İçinde logo veya yazı OLMAMALI — şeffaf Kütüphane Logosu bunun üzerine yerleşir.',
    },
    keywords: ['hero', 'library_hero', 'library-hero', '3840'],
  },
  {
    id: 'library_logo',
    name: 'Library Logo',
    trName: 'Kütüphane Logosu',
    category: 'library',
    width: 1280,
    height: 720,
    required: true,
    isFlexibleLogo: true,
    usage: {
      en: 'Transparent PNG wordmark placed over the Library Hero',
      tr: 'Kütüphane arka planı üzerine yerleşen şeffaf PNG logo',
    },
    tip: {
      en: 'Use a transparent PNG with tight cropping (no excess empty margins around the lettering).',
      tr: 'Şeffaf arka planlı PNG olmalı, kenarlarda gereksiz boşluk (padding) kırpılmalı.',
    },
    keywords: ['logo', 'title', 'wordmark', 'transparent'],
  },
  {
    id: 'library_header',
    name: 'Library Header',
    trName: 'Kütüphane Üst Bilgisi',
    category: 'library',
    width: 920,
    height: 430,
    legacyWidth: 460,
    legacyHeight: 215,
    required: false,
    usage: {
      en: 'Recent Games card in Steam Library (falls back to Header Capsule)',
      tr: 'Kütüphanede Son Oynananlar kartı (boşsa Header Capsule kullanılır)',
    },
    tip: {
      en: 'Optional. If omitted, Steam automatically reuses your Store Header Capsule.',
      tr: 'İsteğe bağlıdır. Yüklenmezse Steam otomatik olarak Header Capsule görselini kullanır.',
    },
    keywords: ['library_header', 'library-header', 'recent'],
  },
];

export const SPEC_MAP: Record<CapsuleSlotId, CapsuleSpec> = STEAM_CAPSULE_SPECS.reduce(
  (acc, spec) => {
    acc[spec.id] = spec;
    return acc;
  },
  {} as Record<CapsuleSlotId, CapsuleSpec>
);

export function getDefaultGameMetadata(locale: Locale): GameMetadata {
  if (locale === 'tr') {
    return {
      title: 'Ashfall Drift',
      shortDescription:
        'Çökmüş bir yörünge halkasının gölgesinde hayatta kal. Volkanik fırtınalarda hurda topla, aracını geliştir ve bilinmeyen derinliklere doğru ilerle.',
      developer: 'Northstar Works',
      publisher: 'Northstar Works',
      releaseDate: '14 Eki 2026',
      price: '$14.99',
      originalPrice: '$19.99',
      discountPercent: 25,
      reviewPreset: 'veryPositive',
      reviewCount: '1,482',
      tags: ['Roguelike', 'Hayatta Kalma', 'Bilim Kurgu', 'Atmosferik', 'Bağımsız'],
      platforms: {
        windows: true,
        mac: false,
        linux: true,
      },
      wishlisted: false,
      following: false,
      steamDeck: 'verified',
    };
  }

  return {
    title: 'Ashfall Drift',
    shortDescription:
      'Survive beneath a shattered orbital ring. Scavenge volcanic storm zones, tune your rig between runs, and push deeper into the ash wastes.',
    developer: 'Northstar Works',
    publisher: 'Northstar Works',
    releaseDate: 'Oct 14, 2026',
    price: '$14.99',
    originalPrice: '$19.99',
    discountPercent: 25,
    reviewPreset: 'veryPositive',
    reviewCount: '1,482',
    tags: ['Roguelike', 'Survival', 'Sci-Fi', 'Atmospheric', 'Indie'],
    platforms: {
      windows: true,
      mac: false,
      linux: true,
    },
    wishlisted: false,
    following: false,
    steamDeck: 'verified',
  };
}

export interface CompetitorGame {
  id: string;
  title: string;
  image: string;
  releaseDate: Record<Locale, string>;
  price: string;
  originalPrice?: string;
  discountPercent?: number;
  reviewTone: 'positive' | 'mixed';
  reviewText: Record<Locale, string>;
  tags: Record<Locale, string[]>;
  platforms: { windows: boolean; mac?: boolean; linux?: boolean };
}

export const COMPETITOR_GAMES: CompetitorGame[] = [
  {
    id: 'comp-1',
    title: 'Veil of Thorns',
    image: `${import.meta.env.BASE_URL}samples/comp-1.jpg`,
    releaseDate: { en: 'Aug 22, 2026', tr: '22 Ağu 2026' },
    price: '$11.99',
    originalPrice: '$14.99',
    discountPercent: 20,
    reviewTone: 'positive',
    reviewText: { en: 'Overwhelmingly Positive', tr: 'Son Derece Olumlu' },
    tags: {
      en: ['Metroidvania', 'Dark Fantasy', '2D'],
      tr: ['Metroidvania', 'Karanlık Fantezi', '2D'],
    },
    platforms: { windows: true, mac: true, linux: true },
  },
  {
    id: 'comp-2',
    title: 'Sunroot Cafe',
    image: `${import.meta.env.BASE_URL}samples/comp-2.jpg`,
    releaseDate: { en: 'Sep 3, 2026', tr: '03 Eyl 2026' },
    price: '$12.49',
    reviewTone: 'positive',
    reviewText: { en: 'Very Positive', tr: 'Çok Olumlu' },
    tags: {
      en: ['Cozy', 'Simulation', 'Management'],
      tr: ['Rahatlatıcı', 'Simülasyon', 'Yönetim'],
    },
    platforms: { windows: true, mac: true },
  },
  {
    id: 'comp-3',
    title: 'Iron Protocol',
    image: `${import.meta.env.BASE_URL}samples/comp-3.jpg`,
    releaseDate: { en: 'Sep 19, 2026', tr: '19 Eyl 2026' },
    price: '$17.49',
    originalPrice: '$24.99',
    discountPercent: 30,
    reviewTone: 'positive',
    reviewText: { en: 'Very Positive', tr: 'Çok Olumlu' },
    tags: {
      en: ['Tactical', 'Mechs', 'Action'],
      tr: ['Taktiksel', 'Meka', 'Aksiyon'],
    },
    platforms: { windows: true, linux: true },
  },
];
