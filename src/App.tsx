import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Storefront,
  Sparkle,
  MagnifyingGlass,
  Books,
  Sliders,
  UploadSimple,
  GameController,
  Translate,
} from '@phosphor-icons/react';
import {
  CapsuleSlotId,
  GameMetadata,
  getDefaultGameMetadata,
  LibraryLogoLayout,
  SPEC_MAP,
  STEAM_CAPSULE_SPECS,
  StoreScreenshot,
  UploadedAsset,
  VisualFilterMode,
} from './data/steamSpecs';
import { Locale, TRANSLATIONS } from './i18n/translations';
import {
  autoMatchCapsuleSlot,
  createDemoLogoDataUrl,
  inspectImageFile,
} from './utils/assetMatcher';
import { AssetSidebar } from './components/AssetSidebar';
import { InspectionToolbar } from './components/InspectionToolbar';
import { StorePageView } from './components/views/StorePageView';
import { FeaturedHomeView } from './components/views/FeaturedHomeView';
import { SearchAndThumbnailsView } from './components/views/SearchAndThumbnailsView';
import { LibraryView } from './components/views/LibraryView';
import { CompareAndSpecView } from './components/views/CompareAndSpecView';

type PreviewTab = 'store' | 'featured' | 'search' | 'library' | 'compare';

const LOCALE_STORAGE_KEY = 'capsulab.locale';

function getInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'en' || saved === 'tr') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

function buildDemoAssets(title: string): Partial<Record<CapsuleSlotId, UploadedAsset>> {
  const logoDataUrl = createDemoLogoDataUrl(title);
  return {
    header: {
      id: 'demo-header',
      slotId: 'header',
      url: `${import.meta.env.BASE_URL}samples/demo-wide.jpg`,
      fileName: 'ashfall_header_920x430.jpg',
      fileSize: 0,
      mimeType: 'image/jpeg',
      naturalWidth: 920,
      naturalHeight: 430,
      hasTransparency: false,
      isSample: true,
    },
    small: {
      id: 'demo-small',
      slotId: 'small',
      url: `${import.meta.env.BASE_URL}samples/demo-wide.jpg`,
      fileName: 'ashfall_small_462x174.jpg',
      fileSize: 0,
      mimeType: 'image/jpeg',
      naturalWidth: 462,
      naturalHeight: 174,
      hasTransparency: false,
      isSample: true,
    },
    main: {
      id: 'demo-main',
      slotId: 'main',
      url: `${import.meta.env.BASE_URL}samples/demo-wide.jpg`,
      fileName: 'ashfall_main_1232x706.jpg',
      fileSize: 0,
      mimeType: 'image/jpeg',
      naturalWidth: 1232,
      naturalHeight: 706,
      hasTransparency: false,
      isSample: true,
    },
    vertical: {
      id: 'demo-vertical',
      slotId: 'vertical',
      url: `${import.meta.env.BASE_URL}samples/demo-vertical.jpg`,
      fileName: 'ashfall_vertical_748x896.jpg',
      fileSize: 0,
      mimeType: 'image/jpeg',
      naturalWidth: 748,
      naturalHeight: 896,
      hasTransparency: false,
      isSample: true,
    },
    library_capsule: {
      id: 'demo-lib-cap',
      slotId: 'library_capsule',
      url: `${import.meta.env.BASE_URL}samples/demo-vertical.jpg`,
      fileName: 'ashfall_library_600x900.jpg',
      fileSize: 0,
      mimeType: 'image/jpeg',
      naturalWidth: 600,
      naturalHeight: 900,
      hasTransparency: false,
      isSample: true,
    },
    library_hero: {
      id: 'demo-lib-hero',
      slotId: 'library_hero',
      url: `${import.meta.env.BASE_URL}samples/demo-wide.jpg`,
      fileName: 'ashfall_hero_3840x1240.jpg',
      fileSize: 0,
      mimeType: 'image/jpeg',
      naturalWidth: 3840,
      naturalHeight: 1240,
      hasTransparency: false,
      isSample: true,
    },
    library_logo: {
      id: 'demo-lib-logo',
      slotId: 'library_logo',
      url: logoDataUrl,
      fileName: 'ashfall_logo_transparent.png',
      fileSize: 0,
      mimeType: 'image/png',
      naturalWidth: 960,
      naturalHeight: 280,
      hasTransparency: true,
      isSample: true,
    },
  };
}

function buildDemoScreenshots(): StoreScreenshot[] {
  return [
    {
      id: 'demo-shot-1',
      url: `${import.meta.env.BASE_URL}samples/demo-wide.jpg`,
      fileName: 'ashfall_gameplay_01.jpg',
      fileSize: 0,
      naturalWidth: 1920,
      naturalHeight: 1080,
      isSample: true,
      objectPosition: 'center center',
    },
    {
      id: 'demo-shot-2',
      url: `${import.meta.env.BASE_URL}samples/demo-wide.jpg`,
      fileName: 'ashfall_gameplay_02.jpg',
      fileSize: 0,
      naturalWidth: 1920,
      naturalHeight: 1080,
      isSample: true,
      objectPosition: 'left center',
    },
    {
      id: 'demo-shot-3',
      url: `${import.meta.env.BASE_URL}samples/demo-wide.jpg`,
      fileName: 'ashfall_gameplay_03.jpg',
      fileSize: 0,
      naturalWidth: 1920,
      naturalHeight: 1080,
      isSample: true,
      objectPosition: 'right center',
    },
    {
      id: 'demo-shot-4',
      url: `${import.meta.env.BASE_URL}samples/demo-vertical.jpg`,
      fileName: 'ashfall_gameplay_04.jpg',
      fileSize: 0,
      naturalWidth: 1920,
      naturalHeight: 1080,
      isSample: true,
      objectPosition: 'center top',
    },
  ];
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [activeTab, setActiveTab] = useState<PreviewTab>('store');
  const [assets, setAssets] = useState<Partial<Record<CapsuleSlotId, UploadedAsset>>>({});
  const [screenshots, setScreenshots] = useState<StoreScreenshot[]>(() =>
    buildDemoScreenshots()
  );
  const [activeScreenshotIndex, setActiveScreenshotIndex] = useState<number>(0);
  const [isDemoMode, setIsDemoMode] = useState<boolean>(true);
  const [hasCustomMeta, setHasCustomMeta] = useState<boolean>(false);
  const [selectedSlot, setSelectedSlot] = useState<CapsuleSlotId | null>('header');
  const [metadata, setMetadata] = useState<GameMetadata>(() =>
    getDefaultGameMetadata(getInitialLocale())
  );
  const [visualFilter, setVisualFilter] = useState<VisualFilterMode>('none');
  const [showSafeZones, setShowSafeZones] = useState<boolean>(false);
  const [showHighlightBadge, setShowHighlightBadge] = useState<boolean>(true);
  const [showMetaDrawer, setShowMetaDrawer] = useState<boolean>(false);
  const [logoLayout, setLogoLayout] = useState<LibraryLogoLayout>({
    anchor: 'bottom-left',
    widthPercent: 38,
    offsetY: 0,
  });
  const [recentToast, setRecentToast] = useState<string | null>(null);
  const [windowDragActive, setWindowDragActive] = useState<boolean>(false);

  const hiddenSlotUploadRef = useRef<HTMLInputElement>(null);
  const pendingUploadSlotRef = useRef<CapsuleSlotId | null>(null);

  const t = TRANSLATIONS[locale];

  // Sync HTML lang + document title + localStorage on locale change
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = TRANSLATIONS[locale].pageTitle;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage errors
    }
  }, [locale]);

  // Initialize demo artwork on mount
  useEffect(() => {
    setAssets(buildDemoAssets(metadata.title));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const flashToast = useCallback((msg: string) => {
    setRecentToast(msg);
  }, []);

  useEffect(() => {
    if (!recentToast) return;
    const timer = window.setTimeout(() => setRecentToast(null), 4500);
    return () => window.clearTimeout(timer);
  }, [recentToast]);

  const handleToggleLocale = useCallback(
    (nextLocale: Locale) => {
      setLocale(nextLocale);
      if (!hasCustomMeta) {
        setMetadata(getDefaultGameMetadata(nextLocale));
      }
    },
    [hasCustomMeta]
  );

  const handleChangeMetadata = useCallback((next: GameMetadata) => {
    setHasCustomMeta(true);
    setMetadata(next);
  }, []);

  const handleUploadFiles = useCallback(
    async (fileList: FileList | File[], targetSlot?: CapsuleSlotId) => {
      const files = Array.from(fileList).filter((f) => f.type.startsWith('image/'));
      if (files.length === 0) return;

      const baseAssets: Partial<Record<CapsuleSlotId, UploadedAsset>> = isDemoMode
        ? {}
        : { ...assets };

      const taken = new Set<CapsuleSlotId>(Object.keys(baseAssets) as CapsuleSlotId[]);
      const assignedNames: string[] = [];

      for (const file of files) {
        try {
          const info = await inspectImageFile(file);
          const slotId =
            targetSlot && files.length === 1
              ? targetSlot
              : autoMatchCapsuleSlot(
                  info.naturalWidth,
                  info.naturalHeight,
                  file.name,
                  info.hasTransparency,
                  taken
                );

          taken.add(slotId);
          const prev = baseAssets[slotId];
          if (prev && !prev.isSample && prev.url.startsWith('blob:')) {
            URL.revokeObjectURL(prev.url);
          }

          baseAssets[slotId] = {
            id: `${slotId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            slotId,
            url: info.url,
            fileName: file.name,
            fileSize: file.size,
            mimeType: file.type,
            naturalWidth: info.naturalWidth,
            naturalHeight: info.naturalHeight,
            hasTransparency: info.hasTransparency,
            isSample: false,
          };
          assignedNames.push(SPEC_MAP[slotId].name);
        } catch {
          // Ignore unreadable files
        }
      }

      setAssets(baseAssets);
      setIsDemoMode(false);
      const toasts = TRANSLATIONS[locale].toasts;
      if (assignedNames.length === 1) {
        flashToast(toasts.slotUploaded(assignedNames[0]));
      } else if (assignedNames.length > 1) {
        const preview = `${assignedNames.slice(0, 3).join(', ')}${
          assignedNames.length > 3 ? '...' : ''
        }`;
        flashToast(toasts.batchMatched(assignedNames.length, preview));
      }
    },
    [assets, isDemoMode, locale, flashToast]
  );

  const handleUploadScreenshots = useCallback(
    async (fileList: FileList | File[]) => {
      const files = Array.from(fileList).filter((f) => f.type.startsWith('image/'));
      if (files.length === 0) return;

      const added: StoreScreenshot[] = [];
      for (const file of files) {
        try {
          const info = await inspectImageFile(file);
          added.push({
            id: `shot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            url: info.url,
            fileName: file.name,
            fileSize: file.size,
            naturalWidth: info.naturalWidth,
            naturalHeight: info.naturalHeight,
            isSample: false,
          });
        } catch {
          // Skip unreadable files
        }
      }

      if (added.length === 0) return;

      setScreenshots((prev) => {
        const hadOnlySamples = prev.length > 0 && prev.every((s) => s.isSample);
        const next = hadOnlySamples ? added : [...prev, ...added];
        setActiveScreenshotIndex(hadOnlySamples ? 0 : prev.length);
        return next;
      });
      setActiveTab('store');
      flashToast(TRANSLATIONS[locale].toasts.screenshotsAdded(added.length));
    },
    [locale, flashToast]
  );

  const handleRemoveScreenshot = useCallback((id: string) => {
    setScreenshots((prev) => {
      const target = prev.find((s) => s.id === id);
      if (target && !target.isSample && target.url.startsWith('blob:')) {
        URL.revokeObjectURL(target.url);
      }
      const next = prev.filter((s) => s.id !== id);
      setActiveScreenshotIndex((idx) => Math.max(0, Math.min(idx, next.length - 1)));
      return next;
    });
  }, []);

  const handleApplySingleToAll = useCallback(
    async (file: File) => {
      try {
        const info = await inspectImageFile(file);
        const next: Partial<Record<CapsuleSlotId, UploadedAsset>> = {};
        for (const spec of STEAM_CAPSULE_SPECS) {
          if (spec.id === 'library_logo' || spec.id === 'page_background') continue;
          next[spec.id] = {
            id: `all-${spec.id}-${Date.now()}`,
            slotId: spec.id,
            url: info.url,
            fileName: file.name,
            fileSize: file.size,
            mimeType: file.type,
            naturalWidth: info.naturalWidth,
            naturalHeight: info.naturalHeight,
            hasTransparency: info.hasTransparency,
            isSample: false,
          };
        }
        setAssets(next);
        setIsDemoMode(false);
        flashToast(TRANSLATIONS[locale].toasts.appliedAll(file.name));
      } catch {
        flashToast(TRANSLATIONS[locale].toasts.loadError);
      }
    },
    [locale, flashToast]
  );

  const handleRemoveAsset = useCallback((slotId: CapsuleSlotId) => {
    setAssets((prev) => {
      const next = { ...prev };
      const existing = next[slotId];
      if (existing && !existing.isSample && existing.url.startsWith('blob:')) {
        URL.revokeObjectURL(existing.url);
      }
      delete next[slotId];
      return next;
    });
  }, []);

  const handleClearAll = useCallback(() => {
    Object.values(assets).forEach((a) => {
      if (a && !a.isSample && a.url.startsWith('blob:')) {
        URL.revokeObjectURL(a.url);
      }
    });
    setAssets({});
    setIsDemoMode(false);
    flashToast(TRANSLATIONS[locale].toasts.clearedAll);
  }, [assets, locale, flashToast]);

  const handleLoadDemo = useCallback(() => {
    setAssets(buildDemoAssets(metadata.title));
    setScreenshots(buildDemoScreenshots());
    setActiveScreenshotIndex(0);
    setIsDemoMode(true);
    flashToast(TRANSLATIONS[locale].toasts.demoLoaded);
  }, [metadata.title, locale, flashToast]);

  const handleRequestUploadForSlot = useCallback((slotId: CapsuleSlotId) => {
    pendingUploadSlotRef.current = slotId;
    setSelectedSlot(slotId);
    hiddenSlotUploadRef.current?.click();
  }, []);

  const handleSelectSlotFromSidebar = useCallback((slotId: CapsuleSlotId) => {
    setSelectedSlot(slotId);
    if (slotId === 'header' || slotId === 'page_background') setActiveTab('store');
    else if (slotId === 'main' || slotId === 'vertical') setActiveTab('featured');
    else if (slotId === 'small') setActiveTab('search');
    else setActiveTab('library');
  }, []);

  const handleSelectScreenshotFromSidebar = useCallback((index: number) => {
    setActiveScreenshotIndex(index);
    setActiveTab('store');
  }, []);

  const navItems: { id: PreviewTab; label: string; icon: React.ReactNode }[] = [
    { id: 'store', label: t.tabs.store, icon: <Storefront size={15} /> },
    { id: 'featured', label: t.tabs.featured, icon: <Sparkle size={15} /> },
    { id: 'search', label: t.tabs.search, icon: <MagnifyingGlass size={15} /> },
    { id: 'library', label: t.tabs.library, icon: <Books size={15} /> },
    { id: 'compare', label: t.tabs.compare, icon: <Sliders size={15} /> },
  ];

  return (
    <div
      className="flex min-h-[100dvh] flex-col bg-[#0d0f13] text-[#e6edf5]"
      onDragOver={(e) => {
        e.preventDefault();
        if (!windowDragActive) setWindowDragActive(true);
      }}
      onDragLeave={(e) => {
        if (e.currentTarget === e.target) setWindowDragActive(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setWindowDragActive(false);
        if (e.dataTransfer.files?.length) {
          void handleUploadFiles(e.dataTransfer.files);
        }
      }}
    >
      {/* Hidden targeted upload input triggered from inside preview placeholders */}
      <input
        ref={hiddenSlotUploadRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) {
            void handleUploadFiles(
              e.target.files,
              pendingUploadSlotRef.current ?? undefined
            );
            e.target.value = '';
          }
        }}
      />

      {/* Full-window drag overlay */}
      {windowDragActive && (
        <div
          onDragLeave={() => setWindowDragActive(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090c11]/85 backdrop-blur-sm"
        >
          <div className="rounded-2xl border-2 border-dashed border-[#38bdf8] bg-[#111923] px-10 py-8 text-center shadow-2xl">
            <UploadSimple size={38} className="mx-auto text-[#38bdf8]" weight="bold" />
            <p className="mt-3 text-[18px] font-semibold text-white">{t.dragOverlay.title}</p>
            <p className="mt-1 text-[13px] text-[#8fa3bb]">{t.dragOverlay.subtitle}</p>
          </div>
        </div>
      )}

      {/* Top Studio Navigation Bar */}
      <header className="sticky top-0 z-30 flex h-[60px] items-center justify-between gap-3 border-b border-[#212834] bg-[#0e1218]/95 px-4 backdrop-blur-md">
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#38bdf8]/15 border border-[#38bdf8]/35 text-[#38bdf8]">
            <GameController size={18} weight="fill" />
          </div>
          <div className="leading-tight">
            <div className="text-[14px] font-semibold tracking-tight text-white">Capsulab</div>
            <div className="hidden sm:block text-[10px] font-mono text-[#6e7f96]">
              {t.brandSubtitle}
            </div>
          </div>
        </div>

        {/* Center Preview Context Tabs */}
        <nav className="flex items-center gap-1 overflow-x-auto py-1">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-medium transition-colors ${
                  active
                    ? 'bg-[#1d2735] text-white border border-[#324359]'
                    : 'text-[#899bb1] border border-transparent hover:bg-[#151c26] hover:text-[#dce5f0]'
                }`}
              >
                <span className={active ? 'text-[#38bdf8]' : 'text-[#6c7e95]'}>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Status + Language Switcher */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden xl:flex items-center">
            {isDemoMode ? (
              <span className="rounded-md border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-[11px] font-medium text-amber-200">
                {t.status.demoPill}
              </span>
            ) : (
              <span className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                {t.status.customPill}
              </span>
            )}
          </div>

          <div
            className="inline-flex items-center rounded-lg border border-[#252e3c] bg-[#0b0f15] p-0.5"
            aria-label="Language switcher"
          >
            <span className="px-1.5 text-[#64758b]">
              <Translate size={13} />
            </span>
            {(['en', 'tr'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleToggleLocale(code)}
                className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold uppercase transition-colors ${
                  locale === code
                    ? 'bg-[#212c3b] text-white'
                    : 'text-[#7b8ca2] hover:text-[#dce5f0]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Split Studio Layout */}
      <div className="flex flex-1 flex-col lg:flex-row lg:overflow-hidden">
        {/* Left Asset Manager & Validator Sidebar */}
        <div className="lg:h-[calc(100dvh-60px)]">
          <AssetSidebar
            locale={locale}
            assets={assets}
            screenshots={screenshots}
            activeScreenshotIndex={activeScreenshotIndex}
            selectedSlot={selectedSlot}
            onSelectSlot={handleSelectSlotFromSidebar}
            onUploadFiles={handleUploadFiles}
            onUploadScreenshots={handleUploadScreenshots}
            onSelectScreenshot={handleSelectScreenshotFromSidebar}
            onRemoveScreenshot={handleRemoveScreenshot}
            onRemoveAsset={handleRemoveAsset}
            onApplySingleToAll={handleApplySingleToAll}
            onLoadDemo={handleLoadDemo}
            onClearAll={handleClearAll}
            recentToast={recentToast}
          />
        </div>

        {/* Right Interactive Steam Preview Workbench */}
        <main className="flex flex-1 flex-col lg:h-[calc(100dvh-60px)] lg:overflow-hidden">
          <InspectionToolbar
            locale={locale}
            visualFilter={visualFilter}
            onVisualFilterChange={setVisualFilter}
            showSafeZones={showSafeZones}
            onToggleSafeZones={() => setShowSafeZones((v) => !v)}
            showHighlightBadge={showHighlightBadge}
            onToggleHighlightBadge={() => setShowHighlightBadge((v) => !v)}
            showMetaDrawer={showMetaDrawer}
            onToggleMetaDrawer={() => setShowMetaDrawer((v) => !v)}
            metadata={metadata}
            onChangeMetadata={handleChangeMetadata}
          />

          <div className="flex-1 overflow-y-auto p-4 md:p-6">
            <div className="mx-auto max-w-[1060px]">
              {activeTab === 'store' && (
                <StorePageView
                  locale={locale}
                  assets={assets}
                  screenshots={screenshots}
                  activeScreenshotIndex={activeScreenshotIndex}
                  onSelectScreenshot={setActiveScreenshotIndex}
                  onUploadScreenshots={handleUploadScreenshots}
                  onRemoveScreenshot={handleRemoveScreenshot}
                  metadata={metadata}
                  onChangeMetadata={handleChangeMetadata}
                  visualFilter={visualFilter}
                  showSafeZones={showSafeZones}
                  onRequestUpload={handleRequestUploadForSlot}
                />
              )}

              {activeTab === 'featured' && (
                <FeaturedHomeView
                  locale={locale}
                  assets={assets}
                  screenshots={screenshots}
                  metadata={metadata}
                  visualFilter={visualFilter}
                  showSafeZones={showSafeZones}
                  showHighlightBadge={showHighlightBadge}
                  onRequestUpload={handleRequestUploadForSlot}
                />
              )}

              {activeTab === 'search' && (
                <SearchAndThumbnailsView
                  locale={locale}
                  assets={assets}
                  metadata={metadata}
                  visualFilter={visualFilter}
                  showSafeZones={showSafeZones}
                  showHighlightBadge={showHighlightBadge}
                  onRequestUpload={handleRequestUploadForSlot}
                />
              )}

              {activeTab === 'library' && (
                <LibraryView
                  locale={locale}
                  assets={assets}
                  metadata={metadata}
                  visualFilter={visualFilter}
                  showSafeZones={showSafeZones}
                  showHighlightBadge={showHighlightBadge}
                  logoLayout={logoLayout}
                  onChangeLogoLayout={setLogoLayout}
                  onRequestUpload={handleRequestUploadForSlot}
                />
              )}

              {activeTab === 'compare' && (
                <CompareAndSpecView
                  locale={locale}
                  assets={assets}
                  metadata={metadata}
                  visualFilter={visualFilter}
                  onRequestUpload={handleRequestUploadForSlot}
                  onExportSuccess={(fileName) =>
                    flashToast(TRANSLATIONS[locale].toasts.exportedPng(fileName))
                  }
                />
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
