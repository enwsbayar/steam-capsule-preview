export type Locale = 'en' | 'tr';

export interface TranslationDictionary {
  pageTitle: string;
  brandSubtitle: string;
  tabs: {
    store: string;
    featured: string;
    search: string;
    library: string;
    compare: string;
  };
  status: {
    demoPill: string;
    customPill: string;
  };
  dragOverlay: {
    title: string;
    subtitle: string;
  };
  sidebar: {
    dropTitle: string;
    dropSubtitle: string;
    trySingleImage: string;
    clearAll: string;
    loadDemo: string;
    requiredAssets: string;
    storeCapsules: string;
    libraryAssets: string;
    storeScreenshots: string;
    addScreenshots: string;
    screenshotsEmpty: string;
    screenshotsHint: string;
    uploadSlotTitle: string;
    removeAssetTitle: string;
    removeScreenshotTitle: string;
    optionalTag: string;
  };
  toasts: {
    slotUploaded: (slotName: string) => string;
    batchMatched: (count: number, preview: string) => string;
    appliedAll: (fileName: string) => string;
    loadError: string;
    clearedAll: string;
    demoLoaded: string;
    screenshotsAdded: (count: number) => string;
    exportedPng: (fileName: string) => string;
  };
  toolbar: {
    visualTest: string;
    filters: {
      none: { label: string; title: string };
      grayscale: { label: string; title: string };
      squint: { label: string; title: string };
      darkCheck: { label: string; title: string };
    };
    safeZones: string;
    highlightGame: string;
    editMetadata: string;
    meta: {
      gameTitle: string;
      developer: string;
      releaseDate: string;
      price: string;
      originalPrice: string;
      discount: string;
      tags: string;
      shortDescription: string;
      reviews: string;
      platforms: string;
      steamDeck: string;
      wishlistedOn: string;
      wishlistedOff: string;
      deckOptions: {
        none: string;
        verified: string;
        playable: string;
      };
    };
  };
  safeZones: {
    priceDiscount: string;
    wishlist: string;
    wishlistRibbon: string;
    saleStrip: string;
    badgeZone: string;
    logoZone: string;
    statusBar: string;
  };
  storeView: {
    navStore: string;
    navCommunity: string;
    navAbout: string;
    navSupport: string;
    installSteam: string;
    previewMode: string;
    yourStore: string;
    newAndNoteworthy: string;
    categories: string;
    pointsShop: string;
    searchPlaceholder: string;
    allGames: string;
    communityHub: string;
    trailerBadge: string;
    trailerToggleOn: string;
    trailerToggleOff: string;
    addScreenshotsBtn: string;
    screenshotDropHint: string;
    noScreenshots: string;
    slideCounter: (current: number, total: number) => string;
    allReviews: string;
    releaseDate: string;
    developer: string;
    publisher: string;
    popularTags: string;
    wishlisted: string;
    addToWishlist: string;
    following: string;
    follow: string;
    ignore: string;
    buyTitle: (title: string) => string;
    addToCart: string;
    steamDeckCompat: string;
    deckVerified: string;
    deckPlayable: string;
    aboutThisGame: string;
    dailyDealHeading: string;
    visibleScale: string;
    dailyDealLabel: string;
    headerNoteTitle: string;
    headerNoteBody: string;
    pageBgActive: string;
    uploadPageBg: string;
  };
  featuredView: {
    featuredHeading: string;
    nowAvailable: string;
    hoverScreenshotsHint: string;
    specialOffersHeading: string;
    specialOffersSubtitle: string;
    yourGameBadge: string;
  };
  searchView: {
    downscaleHeading: string;
    downscaleBodyPrefix: string;
    downscaleBodyMid: string;
    downscaleBodyHighlight: string;
    downscaleBodySuffix: string;
    ctrBadge: string;
    microSizes: {
      list1x: { label: string; desc: string };
      searchRow: { label: string; desc: string };
      miniSuggest: { label: string; desc: string };
    };
    searchCompareTitle: string;
    yourPosition: string;
    yourGameBadge: string;
    quickSearchTitle: string;
    smallTipTitle: string;
    smallTipBody: string;
  };
  libraryView: {
    uploadHeroTitle: string;
    uploadHeroSub: string;
    uploadLogoBtn: string;
    playBtn: string;
    playtimeLabel: string;
    playtimeValue: string;
    lastPlayedLabel: string;
    lastPlayedValue: string;
    achievementsLabel: string;
    logoAnchorLabel: string;
    anchors: {
      bottomLeft: string;
      bottomCenter: string;
      upperCenter: string;
    };
    logoWidthLabel: string;
    verticalOffsetLabel: string;
    resetLogoBtn: string;
    shelfHeading: string;
    shelfSubtitle: string;
    yourGameBadge: string;
    recentHeading: string;
    playedToday: string;
    libraryHeaderNotePrefix: string;
    libraryHeaderNoteMid: string;
    libraryHeaderNoteSuffix: string;
  };
  compareView: {
    abHeading: string;
    abSubtitle: string;
    variantA: string;
    variantB: string;
    notUploaded: string;
    uploadAltPrompt: string;
    uploadVariantA: (slotName: string) => string;
    uploadVariantB: string;
    replaceTitle: string;
    flickerHeading: string;
    activePreview: string;
    swapHint: string;
    auditHeading: string;
    auditSubtitle: string;
    readinessScore: string;
    requiredBadge: string;
    optionalBadge: string;
    targetLabel: string;
    yoursLabel: string;
    replaceBtn: string;
    uploadBtn: string;
    exportPngBtn: string;
    valveRulesHeading: string;
    valveRule1: string;
    valveRule2: string;
    valveRule3: string;
  };
  validation: {
    missing: string;
    optional: string;
    recommendedSize: (w: number, h: number) => string;
    logoMaxSize: (maxW: number, maxH: number, w: number, h: number) => string;
    logoNoAlpha: string;
    logoOk: (w: number, h: number) => string;
    steamCompliant: string;
    needsReview: string;
    exact2x: string;
    exact2xDetail: (w: number, h: number) => string;
    legacy1x: string;
    legacy1xDetail1: (w: number, h: number) => string;
    legacy1xDetail2: (w: number, h: number) => string;
    ratioOff: (diff: number) => string;
    ratioClose: (diff: number) => string;
    lowRes: (w: number, h: number, expW: number, expH: number) => string;
    expectedSize: (expW: number, expH: number, w: number, h: number) => string;
    ratioMismatch: string;
    sizeMismatch: string;
  };
  reviewPresets: {
    overwhelminglyPositive: string;
    veryPositive: string;
    mostlyPositive: string;
    mixed: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en: {
    pageTitle: 'Capsulab — Steam Capsule & Store Page Preview Studio',
    brandSubtitle: 'STEAM CAPSULE STUDIO',
    tabs: {
      store: 'Store Page',
      featured: 'Featured & Sale',
      search: 'Search & Micro',
      library: 'Steam Library',
      compare: 'A/B & Spec Audit',
    },
    status: {
      demoPill: 'Sample Game Mode — Drop your capsules anywhere',
      customPill: 'Custom Assets Active',
    },
    dragOverlay: {
      title: 'Drop Steam Capsules or Screenshots',
      subtitle: 'Capsules auto-match by resolution; 16:9 images can be added to the store gallery',
    },
    sidebar: {
      dropTitle: 'Drag & drop Steam capsules here',
      dropSubtitle: 'Batch upload auto-matches slots by pixel dimensions',
      trySingleImage: 'Test 1 Image Everywhere',
      clearAll: 'Clear All',
      loadDemo: 'Load Sample',
      requiredAssets: 'Required Steam Assets',
      storeCapsules: 'Store Capsules',
      libraryAssets: 'Library Assets',
      storeScreenshots: 'Store Screenshots',
      addScreenshots: 'Add Screenshots',
      screenshotsEmpty: 'No custom screenshots yet',
      screenshotsHint: '1920×1080 (16:9) recommended. Shown in Store carousel & Featured 2×2.',
      uploadSlotTitle: 'Upload image to this slot',
      removeAssetTitle: 'Remove image',
      removeScreenshotTitle: 'Remove screenshot',
      optionalTag: 'Optional',
    },
    toasts: {
      slotUploaded: (slotName) => `${slotName} uploaded.`,
      batchMatched: (count, preview) => `${count} assets auto-matched: ${preview}`,
      appliedAll: (fileName) => `Applied "${fileName}" across all capsule slots for testing.`,
      loadError: 'Could not read image file.',
      clearedAll: 'Cleared all capsules. Drop your own files to preview.',
      demoLoaded: 'Loaded sample game capsules and screenshots.',
      screenshotsAdded: (count) =>
        count === 1 ? 'Added 1 store screenshot.' : `Added ${count} store screenshots.`,
      exportedPng: (fileName) => `Exported ${fileName}`,
    },
    toolbar: {
      visualTest: 'Visual Test:',
      filters: {
        none: { label: 'Normal', title: 'Original colors' },
        grayscale: { label: 'Grayscale', title: 'Value and contrast readability check' },
        squint: { label: 'Squint', title: 'Fast-scroll blur legibility check' },
        darkCheck: { label: 'Dim Screen', title: 'Low-brightness monitor contrast check' },
      },
      safeZones: 'Safe Zones',
      highlightGame: 'Your Game Tag',
      editMetadata: 'Edit Game Info',
      meta: {
        gameTitle: 'Game Title',
        developer: 'Developer',
        releaseDate: 'Release Date',
        price: 'Price',
        originalPrice: 'Base Price',
        discount: 'Discount (%)',
        tags: 'Tags (comma separated)',
        shortDescription: 'Short Description (Store Sidebar)',
        reviews: 'Review Summary',
        platforms: 'Platforms',
        steamDeck: 'Steam Deck',
        wishlistedOn: 'Wishlist Ribbon: On',
        wishlistedOff: 'Wishlist Ribbon: Off',
        deckOptions: {
          none: 'Hidden',
          verified: 'Verified',
          playable: 'Playable',
        },
      },
    },
    safeZones: {
      priceDiscount: 'PRICE / DISCOUNT',
      wishlist: 'WISHLIST',
      wishlistRibbon: 'IN WISHLIST',
      saleStrip: 'STEAM SALE STRIP',
      badgeZone: 'BADGE ZONE',
      logoZone: 'LOGO AREA',
      statusBar: 'STATUS / PLAYTIME BAR',
    },
    storeView: {
      navStore: 'STORE',
      navCommunity: 'COMMUNITY',
      navAbout: 'ABOUT',
      navSupport: 'SUPPORT',
      installSteam: 'Install Steam',
      previewMode: 'Preview Mode',
      yourStore: 'Your Store',
      newAndNoteworthy: 'New & Noteworthy',
      categories: 'Categories',
      pointsShop: 'Points Shop',
      searchPlaceholder: 'search',
      allGames: 'All Games',
      communityHub: 'Community Hub',
      trailerBadge: 'Gameplay Trailer Overlay',
      trailerToggleOn: 'Trailer Badge: On',
      trailerToggleOff: 'Trailer Badge: Off',
      addScreenshotsBtn: 'Add Screenshots',
      screenshotDropHint: 'Drop 16:9 screenshots here or click Add Screenshots',
      noScreenshots: 'Drop or add gameplay screenshots (1920×1080) to preview the store gallery',
      slideCounter: (current, total) => `${current} / ${total}`,
      allReviews: 'All Reviews:',
      releaseDate: 'Release Date:',
      developer: 'Developer:',
      publisher: 'Publisher:',
      popularTags: 'Popular user-defined tags for this product:',
      wishlisted: 'On Wishlist',
      addToWishlist: 'Add to your wishlist',
      following: 'Following',
      follow: 'Follow',
      ignore: 'Ignore',
      buyTitle: (title) => `Buy ${title}`,
      addToCart: 'Add to Cart',
      steamDeckCompat: 'Steam Deck Compatibility',
      deckVerified: 'Verified',
      deckPlayable: 'Playable',
      aboutThisGame: 'About This Game',
      dailyDealHeading: 'Daily Deal & Recommendation Card (Header Capsule)',
      visibleScale: '306×143 px visible scale',
      dailyDealLabel: 'Daily Deal',
      headerNoteTitle: 'Header Capsule Placement Notes',
      headerNoteBody:
        'Your Header Capsule appears both in the right column of your store page and inside 306 px recommendation and Daily Deal cards. Price tags can overlap the bottom-right corner and the wishlist ribbon sits near the top-left. Toggle Safe Zones above to verify clearance.',
      pageBgActive: 'Custom Page Background active',
      uploadPageBg: 'Set Page Background (1438×810)',
    },
    featuredView: {
      featuredHeading: 'Featured & Recommended',
      nowAvailable: 'Now Available',
      hoverScreenshotsHint: 'Hover thumbnails to preview in main frame',
      specialOffersHeading: 'Special Offers & Seasonal Sale Shelf',
      specialOffersSubtitle:
        'See how your Vertical Capsule competes next to other games with Steam discount strips.',
      yourGameBadge: 'YOUR GAME',
    },
    searchView: {
      downscaleHeading: 'True 1:1 Pixel Downscale Test (Small Capsule)',
      downscaleBodyPrefix: 'Steam automatically scales your ',
      downscaleBodyMid: ' asset down to the exact sizes below. Is your title still readable inside the ',
      downscaleBodyHighlight: '120×45 px',
      downscaleBodySuffix: ' slot on the right?',
      ctrBadge: 'Highest impact on search click-through rate',
      microSizes: {
        list1x: { label: 'List (1x)', desc: 'Top Sellers & New Releases' },
        searchRow: { label: 'Search Row', desc: 'Steam Store Search Results' },
        miniSuggest: { label: 'Quick Suggest (Critical)', desc: 'Search Dropdown & Wishlist Mail' },
      },
      searchCompareTitle: 'Steam Search & Top Sellers Comparison',
      yourPosition: 'Row position:',
      yourGameBadge: 'YOUR GAME',
      quickSearchTitle: 'Quick-Search Dropdown Simulation',
      smallTipTitle: 'Small Capsule Readability Tip',
      smallTipBody:
        'Turn on Squint and Grayscale in the toolbar above and scan the list. If your title melts into neighboring capsules, increase luminance contrast behind the logo and scale the wordmark larger.',
    },
    libraryView: {
      uploadHeroTitle: 'Upload Library Hero (3840 × 1240 px)',
      uploadHeroSub: 'Keep background free of text or logos — the transparent logo sits on top',
      uploadLogoBtn: '+ Upload Transparent Library Logo (PNG)',
      playBtn: 'PLAY',
      playtimeLabel: 'Play Time',
      playtimeValue: '24.6 hours',
      lastPlayedLabel: 'Last Played',
      lastPlayedValue: 'Today',
      achievementsLabel: 'Achievements',
      logoAnchorLabel: 'Logo Anchor (Steamworks Pin)',
      anchors: {
        bottomLeft: 'Bottom Left (Default)',
        bottomCenter: 'Bottom Center',
        upperCenter: 'Upper Center',
      },
      logoWidthLabel: 'Logo Width',
      verticalOffsetLabel: 'Vertical Fine-Tune',
      resetLogoBtn: 'Reset',
      shelfHeading: 'Library Shelf (All Games)',
      shelfSubtitle: 'Check how your 2:3 vertical cover stands out on a player shelf.',
      yourGameBadge: 'YOUR GAME',
      recentHeading: 'Recent Games',
      playedToday: 'Played today',
      libraryHeaderNotePrefix: 'Note:',
      libraryHeaderNoteMid: 'If you leave Library Header empty, Steam automatically falls back to your ',
      libraryHeaderNoteSuffix: ' asset here.',
    },
    compareView: {
      abHeading: 'A/B Capsule Comparison Lab',
      abSubtitle:
        'Compare two capsule variants side by side or flicker rapidly between A and B on Steam dark surfaces.',
      variantA: 'VARIANT A',
      variantB: 'VARIANT B',
      notUploaded: 'Not uploaded',
      uploadAltPrompt: 'Upload alternate design',
      uploadVariantA: (slotName) => `Upload Variant A (${slotName})`,
      uploadVariantB: 'Upload Variant B to compare',
      replaceTitle: 'Click to replace',
      flickerHeading: 'Rapid A / B Flicker Test (Steam Search Context)',
      activePreview: 'Showing:',
      swapHint: 'Tip: press A or B on your keyboard to flicker quickly',
      auditHeading: 'Steamworks Dimension & Spec Audit (2x High-DPI Standards)',
      auditSubtitle:
        'Pixel-dimension compliance, aspect-ratio checks, and one-click exact-size PNG export.',
      readinessScore: 'Required Ready',
      requiredBadge: 'Required',
      optionalBadge: 'Optional',
      targetLabel: 'Target:',
      yoursLabel: 'Yours:',
      replaceBtn: 'Replace',
      uploadBtn: 'Upload',
      exportPngBtn: 'Export PNG',
      valveRulesHeading: 'Valve Capsule Guidelines Reminder',
      valveRule1:
        'Core store capsules may only contain game artwork, the game logo/title, and official subtitles.',
      valveRule2:
        'Review scores, award laurels, discount callouts ("On Sale Now"), or marketing quotes will fail Valve review.',
      valveRule3:
        'Library Hero (3840×1240) must contain no text or logo; upload the game wordmark separately as a transparent PNG in Library Logo.',
    },
    validation: {
      missing: 'Missing',
      optional: 'Optional',
      recommendedSize: (w, h) => `Recommended size: ${w} × ${h} px`,
      logoMaxSize: (maxW, maxH, w, h) =>
        `Maximum is ${maxW}×${maxH} px (yours is ${w}×${h}).`,
      logoNoAlpha: 'No transparency detected — Steam recommends a transparent PNG logo.',
      logoOk: (w, h) => `Valid dimensions (${w} × ${h} px)`,
      steamCompliant: 'Steam Ready',
      needsReview: 'Needs Review',
      exact2x: 'Exact 2x Match',
      exact2xDetail: (w, h) =>
        `Matches current Steam high-DPI specification exactly (${w}×${h}).`,
      legacy1x: 'Legacy 1x Size',
      legacy1xDetail1: (w, h) => `Steam now requires ${w}×${h} px (2x) dimensions.`,
      legacy1xDetail2: (w, h) =>
        `Your file is ${w}×${h} px and may look soft on high-DPI displays.`,
      ratioOff: (diff) =>
        `Aspect ratio differs by ${diff}%. Steam will reject or crop edges on upload.`,
      ratioClose: (diff) =>
        `Aspect ratio is close (${diff}% off), but exact pixel dimensions differ.`,
      lowRes: (w, h, expW, expH) =>
        `Resolution is low: ${w}×${h} px instead of ${expW}×${expH} px.`,
      expectedSize: (expW, expH, w, h) =>
        `Expected ${expW}×${expH} px (current: ${w}×${h} px).`,
      ratioMismatch: 'Ratio Mismatch',
      sizeMismatch: 'Size Mismatch',
    },
    reviewPresets: {
      overwhelminglyPositive: 'Overwhelmingly Positive',
      veryPositive: 'Very Positive',
      mostlyPositive: 'Mostly Positive',
      mixed: 'Mixed',
    },
  },
  tr: {
    pageTitle: 'Capsulab — Steam Capsule & Mağaza Önizleme Stüdyosu',
    brandSubtitle: 'STEAM CAPSULE STUDIO',
    tabs: {
      store: 'Mağaza Sayfası',
      featured: 'Ana Sayfa & İndirim',
      search: 'Arama & Küçük Boyut',
      library: 'Steam Kütüphanesi',
      compare: 'A/B Test & Denetim',
    },
    status: {
      demoPill: 'Örnek Oyun Modu — Kendi görsellerinizi sürükleyin',
      customPill: 'Özel Kapsülleriniz Aktif',
    },
    dragOverlay: {
      title: 'Steam Kapsüllerini Bırakın',
      subtitle: 'Çözünürlüğe göre doğru Steam alanlarına otomatik yerleştirilecek',
    },
    sidebar: {
      dropTitle: 'Kapsülleri buraya sürükle & bırak',
      dropSubtitle: 'Toplu yüklemede piksel boyutundan otomatik eşleştirir',
      trySingleImage: 'Tek Görselle Dene',
      clearAll: 'Temizle',
      loadDemo: 'Örnek Yükle',
      requiredAssets: 'Zorunlu Steam Varlıkları',
      storeCapsules: 'Mağaza Kapsülleri',
      libraryAssets: 'Kütüphane Varlıkları',
      storeScreenshots: 'Mağaza Ekran Görüntüleri',
      addScreenshots: 'Ekran Görüntüsü Ekle',
      screenshotsEmpty: 'Henüz özel ekran görüntüsü yok',
      screenshotsHint: '1920×1080 (16:9) önerilir. Mağaza galerisi ve Öne Çıkanlar 2×2 alanında görünür.',
      uploadSlotTitle: 'Bu slota görsel yükle',
      removeAssetTitle: 'Görseli kaldır',
      removeScreenshotTitle: 'Ekran görüntüsünü kaldır',
      optionalTag: 'Opsiyonel',
    },
    toasts: {
      slotUploaded: (slotName) => `${slotName} yüklendi.`,
      batchMatched: (count, preview) => `${count} görsel otomatik eşleştirildi: ${preview}`,
      appliedAll: (fileName) => `"${fileName}" tüm kapsül alanlarına test için uygulandı.`,
      loadError: 'Görsel yüklenemedi.',
      clearedAll: 'Tüm kapsüller temizlendi. Kendi dosyalarınızı sürükleyebilirsiniz.',
      demoLoaded: 'Örnek oyun kapsülleri ve ekran görüntüleri yüklendi.',
      screenshotsAdded: (count) => `${count} mağaza ekran görüntüsü eklendi.`,
      exportedPng: (fileName) => `${fileName} indirildi`,
    },
    toolbar: {
      visualTest: 'Görsel Test:',
      filters: {
        none: { label: 'Normal', title: 'Orijinal renkler' },
        grayscale: { label: 'Gri Ton', title: 'Değer ve kontrast kontrolü (Grayscale)' },
        squint: { label: 'Kısık Göz', title: 'Hızlı kaydırma / odak dışı okunabilirlik testi' },
        darkCheck: { label: 'Düşük Parlaklık', title: 'Karanlık monitör kontrast testi' },
      },
      safeZones: 'Rozet Bölgeleri',
      highlightGame: 'Oyun Etiketi',
      editMetadata: 'Oyun Bilgileri',
      meta: {
        gameTitle: 'Oyun Adı',
        developer: 'Geliştirici',
        releaseDate: 'Çıkış Tarihi',
        price: 'Fiyat',
        originalPrice: 'Normal Fiyat',
        discount: 'İndirim (%)',
        tags: 'Etiketler (virgülle ayır)',
        shortDescription: 'Kısa Açıklama (Mağaza Sayfası)',
        reviews: 'İnceleme Durumu',
        platforms: 'Platformlar',
        steamDeck: 'Steam Deck',
        wishlistedOn: 'İstek Listesi Rozeti: Açık',
        wishlistedOff: 'İstek Listesi Rozeti: Kapalı',
        deckOptions: {
          none: 'Gizli',
          verified: 'Onaylı',
          playable: 'Oynanabilir',
        },
      },
    },
    safeZones: {
      priceDiscount: 'FİYAT / İNDİRİM',
      wishlist: 'İSTEK LİSTESİ',
      wishlistRibbon: 'İSTEK LİSTESİNDE',
      saleStrip: 'STEAM İNDİRİM ŞERİDİ',
      badgeZone: 'ROZET ALANI',
      logoZone: 'LOGO ALANI',
      statusBar: 'DURUM / SAAT ÇUBUĞU',
    },
    storeView: {
      navStore: 'MAĞAZA',
      navCommunity: 'TOPLULUK',
      navAbout: 'HAKKINDA',
      navSupport: 'DESTEK',
      installSteam: "Steam'i Yükle",
      previewMode: 'Önizleme Modu',
      yourStore: 'Mağazanız',
      newAndNoteworthy: 'Yeni ve Kayda Değer',
      categories: 'Kategoriler',
      pointsShop: 'Puan Dükkânı',
      searchPlaceholder: 'ara...',
      allGames: 'Tüm Oyunlar',
      communityHub: 'Topluluk Merkezi',
      trailerBadge: 'Oynanış Fragmanı Katmanı',
      trailerToggleOn: 'Fragman Rozeti: Açık',
      trailerToggleOff: 'Fragman Rozeti: Kapalı',
      addScreenshotsBtn: 'Ekran Görüntüsü Ekle',
      screenshotDropHint: '16:9 ekran görüntülerini buraya bırakın veya yukarıdan ekleyin',
      noScreenshots: 'Mağaza galerisini test etmek için 1920×1080 ekran görüntüleri ekleyin',
      slideCounter: (current, total) => `${current} / ${total}`,
      allReviews: 'Tüm İncelemeler:',
      releaseDate: 'Çıkış Tarihi:',
      developer: 'Geliştirici:',
      publisher: 'Yayıncı:',
      popularTags: 'Bu ürün için popüler kullanıcı etiketleri:',
      wishlisted: 'İstek Listesinde',
      addToWishlist: 'İstek Listesine Ekle',
      following: 'Takip Ediliyor',
      follow: 'Takip Et',
      ignore: 'Yok Say',
      buyTitle: (title) => `${title} Satın Alın`,
      addToCart: 'Sepete Ekle',
      steamDeckCompat: 'Steam Deck Uyumluluğu',
      deckVerified: 'Onaylı',
      deckPlayable: 'Oynanabilir',
      aboutThisGame: 'Bu Oyun Hakkında',
      dailyDealHeading: 'Günlük Fırsat & Tavsiye Kartı Önizlemesi (Header Capsule)',
      visibleScale: '306×143 px görünür ölçek',
      dailyDealLabel: 'Günün Fırsatı',
      headerNoteTitle: 'Header Capsule Kontrol Notu',
      headerNoteBody:
        'Header Capsule hem mağaza sayfanızın sağ sütununda hem de 306 px genişliğindeki Önerilenler ve Günün Fırsatı kartlarında görünür. Sağ alt köşeye fiyat şeridi, sol üst köşeye İSTEK LİSTESİNDE bandı biner. Üstteki Rozet Bölgeleri düğmesiyle çakışma kontrolü yapabilirsiniz.',
      pageBgActive: 'Özel Sayfa Arka Planı aktif',
      uploadPageBg: 'Sayfa Arka Planı Ekle (1438×810)',
    },
    featuredView: {
      featuredHeading: 'Öne Çıkanlar ve Tavsiye Edilenler',
      nowAvailable: 'Şimdi Mevcut',
      hoverScreenshotsHint: 'Ana görselde görmek için küçük görsellerin üzerine gelin',
      specialOffersHeading: 'Özel Fırsatlar & Mevsimsel İndirim Vitrini',
      specialOffersSubtitle:
        'Dikey Kapsülünüz diğer oyunların arasında indirim rozetleriyle nasıl duruyor?',
      yourGameBadge: 'SİZİN OYUNUNUZ',
    },
    searchView: {
      downscaleHeading: 'Gerçek 1:1 Piksel Küçültme Testi (Small Capsule)',
      downscaleBodyPrefix: 'Steam, yüklediğiniz ',
      downscaleBodyMid: ' görseli otomatik olarak aşağıdaki gerçek boyutlara küçültür. Oyun adınız en sağdaki ',
      downscaleBodyHighlight: '120×45 px',
      downscaleBodySuffix: ' kutuda hâlâ rahat okunabiliyor mu?',
      ctrBadge: 'Tıklama oranını en çok belirleyen kapsül',
      microSizes: {
        list1x: { label: 'Liste (1x)', desc: 'Çok Satanlar & Yeni Çıkanlar' },
        searchRow: { label: 'Arama Satırı', desc: 'Steam Mağaza Arama Sonucu' },
        miniSuggest: { label: 'Mini Öneri (Kritik)', desc: 'Hızlı Arama & İstek Listesi Bildirimi' },
      },
      searchCompareTitle: 'Steam Arama & Çok Satanlar Karşılaştırması',
      yourPosition: 'Oyununuzun sırası:',
      yourGameBadge: 'SİZİN OYUNUNUZ',
      quickSearchTitle: 'Hızlı Arama Açılır Menüsü Önizlemesi',
      smallTipTitle: 'Small Capsule İpucu',
      smallTipBody:
        'Üst çubuktan Kısık Göz ve Gri Ton testlerini açıp listenin içindeki kendi kapsülünüze bakın. Eğer logonuz rakiplerin yanında eriyorsa, arka planla logo arasındaki kontrastı artırın ve logoyu büyütün.',
    },
    libraryView: {
      uploadHeroTitle: 'Library Hero Yükle (3840 × 1240 px)',
      uploadHeroSub: 'Arka planda yazı/logo olmamalı — şeffaf logo bunun üzerine oturur',
      uploadLogoBtn: '+ Şeffaf Library Logo Yükle (PNG)',
      playBtn: 'OYNA',
      playtimeLabel: 'Oynama Süresi',
      playtimeValue: '24,6 saat',
      lastPlayedLabel: 'Son Oynama',
      lastPlayedValue: 'Bugün',
      achievementsLabel: 'Başarımlar',
      logoAnchorLabel: 'Logo Hizalama (Steamworks Konumu)',
      anchors: {
        bottomLeft: 'Sol Alt (Varsayılan)',
        bottomCenter: 'Orta Alt',
        upperCenter: 'Üst Orta',
      },
      logoWidthLabel: 'Logo Genişliği',
      verticalOffsetLabel: 'Dikey İnce Ayar',
      resetLogoBtn: 'Sıfırla',
      shelfHeading: 'Kütüphane Rafı (Tüm Oyunlar)',
      shelfSubtitle: '2:3 poster oranındaki kapağınız diğer oyun kapaklarının yanında nasıl görünüyor?',
      yourGameBadge: 'SİZİN OYUNUNUZ',
      recentHeading: 'Son Oynananlar',
      playedToday: 'Bugün oynandı',
      libraryHeaderNotePrefix: 'Not:',
      libraryHeaderNoteMid: 'Ayrı bir Library Header yüklemezseniz, Steam otomatik olarak ',
      libraryHeaderNoteSuffix: ' görselinizi burada kullanır.',
    },
    compareView: {
      abHeading: 'A/B Kapsül Karşılaştırma Laboratuvarı',
      abSubtitle:
        'Aynı kapsülün iki farklı tasarımını yan yana kıyaslayın veya tek tıkla A / B geçişiyle hangisinin daha çabuk dikkat çektiğini test edin.',
      variantA: 'VARYANT A',
      variantB: 'VARYANT B',
      notUploaded: 'Yüklü değil',
      uploadAltPrompt: 'Alternatif tasarım yükle',
      uploadVariantA: (slotName) => `Varyant A (${slotName}) yükle`,
      uploadVariantB: 'Karşılaştırmak için Varyant B yükle',
      replaceTitle: 'Değiştirmek için tıklayın',
      flickerHeading: 'Hızlı A / B Geçiş Testi (Steam Koyu Arka Planında)',
      activePreview: 'Aktif gösterim:',
      swapHint: 'İpucu: Hızlı geçiş için klavyede A veya B tuşlarına basabilirsiniz',
      auditHeading: 'Steamworks Boyut & Kural Denetçisi (2x Standartları)',
      auditSubtitle:
        'Tüm mağaza ve kütüphane kapsüllerinizin piksel uyumluluğu ve tek tıkla tam boyut PNG dışa aktarımı.',
      readinessScore: 'Zorunlu Hazır',
      requiredBadge: 'Zorunlu',
      optionalBadge: 'Opsiyonel',
      targetLabel: 'Hedef:',
      yoursLabel: 'Sizinki:',
      replaceBtn: 'Değiştir',
      uploadBtn: 'Yükle',
      exportPngBtn: 'PNG İndir',
      valveRulesHeading: 'Valve Kapsül Kuralları Hatırlatması (Reddedilmemek İçin)',
      valveRule1:
        'Temel mağaza kapsüllerinde yalnızca oyun sanatı, oyun adı ve resmi alt başlık yer alabilir.',
      valveRule2:
        'İnceleme puanları, ödül defneleri, indirim metinleri veya "İstek Listesine Ekle" ifadeleri Valve incelemesinden reddedilir.',
      valveRule3:
        'Library Hero (3840×1240) görselinin içinde metin/logo olmamalıdır; oyun logosu ayrı şeffaf PNG olarak Library Logo alanına yüklenmelidir.',
    },
    validation: {
      missing: 'Yüklenmedi',
      optional: 'İsteğe Bağlı',
      recommendedSize: (w, h) => `Önerilen boyut: ${w} × ${h} px`,
      logoMaxSize: (maxW, maxH, w, h) =>
        `Maksimum ${maxW}×${maxH} px olmalı (sizinki ${w}×${h}).`,
      logoNoAlpha: 'Şeffaf arka plan tespit edilmedi — Steam PNG şeffaf logo önerir.',
      logoOk: (w, h) => `Uygun boyut (${w} × ${h} px)`,
      steamCompliant: 'Steam Uyumlu',
      needsReview: 'Kontrol Gerekli',
      exact2x: 'Tam 2x Uyumlu',
      exact2xDetail: (w, h) =>
        `Güncel Steam yüksek çözünürlük standardına birebir uygun (${w}×${h}).`,
      legacy1x: 'Eski 1x Çözünürlük',
      legacy1xDetail1: (w, h) => `Steam artık ${w}×${h} px (2x) boyutunu zorunlu tutuyor.`,
      legacy1xDetail2: (w, h) =>
        `Mevcut dosyanız ${w}×${h} px — yüksek DPI ekranlarda bulanık görünebilir.`,
      ratioOff: (diff) =>
        `En-boy oranı %${diff} sapıyor. Steam yüklemede reddeder veya kenarlardan kırpar.`,
      ratioClose: (diff) =>
        `En-boy oranı yakın (%${diff} fark), ancak piksel boyutu tam değil.`,
      lowRes: (w, h, expW, expH) =>
        `Çözünürlük düşük: ${w}×${h} px yerine ${expW}×${expH} px olmalı.`,
      expectedSize: (expW, expH, w, h) =>
        `Beklenen boyut: ${expW}×${expH} px (mevcut: ${w}×${h} px).`,
      ratioMismatch: 'Oran Uyuşmuyor',
      sizeMismatch: 'Boyut Farklı',
    },
    reviewPresets: {
      overwhelminglyPositive: 'Son Derece Olumlu',
      veryPositive: 'Çok Olumlu',
      mostlyPositive: 'Çoğunlukla Olumlu',
      mixed: 'Karışık',
    },
  },
};
