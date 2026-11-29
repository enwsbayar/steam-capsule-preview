import React, { useRef, useState } from 'react';
import {
  WindowsLogo,
  AppleLogo,
  LinuxLogo,
  PlayCircle,
  Heart,
  Plus,
  ShoppingCart,
  Tag,
  CaretLeft,
  CaretRight,
  Trash,
  Images,
  CheckCircle,
  WarningCircle,
  ImageSquare,
} from '@phosphor-icons/react';
import {
  CapsuleSlotId,
  GameMetadata,
  StoreScreenshot,
  UploadedAsset,
  VisualFilterMode,
} from '../../data/steamSpecs';
import { Locale, TRANSLATIONS } from '../../i18n/translations';
import { CapsuleMedia, getVisualFilterStyle } from '../CapsuleMedia';

interface StorePageViewProps {
  locale: Locale;
  assets: Partial<Record<CapsuleSlotId, UploadedAsset>>;
  screenshots: StoreScreenshot[];
  activeScreenshotIndex: number;
  onSelectScreenshot: (index: number) => void;
  onUploadScreenshots: (files: FileList | File[]) => void;
  onRemoveScreenshot: (id: string) => void;
  metadata: GameMetadata;
  onChangeMetadata: (next: GameMetadata) => void;
  visualFilter: VisualFilterMode;
  showSafeZones: boolean;
  onRequestUpload: (slotId: CapsuleSlotId) => void;
}

export const StorePageView: React.FC<StorePageViewProps> = ({
  locale,
  assets,
  screenshots,
  activeScreenshotIndex,
  onSelectScreenshot,
  onUploadScreenshots,
  onRemoveScreenshot,
  metadata,
  onChangeMetadata,
  visualFilter,
  showSafeZones,
  onRequestUpload,
}) => {
  const [showTrailerOverlay, setShowTrailerOverlay] = useState<boolean>(true);
  const [isDraggingShots, setIsDraggingShots] = useState<boolean>(false);
  const screenshotInputRef = useRef<HTMLInputElement>(null);

  const t = TRANSLATIONS[locale].storeView;
  const reviewLabel = TRANSLATIONS[locale].reviewPresets[metadata.reviewPreset];

  const headerAsset = assets.header;
  const pageBgAsset = assets.page_background;
  const safeIndex =
    screenshots.length > 0
      ? Math.min(activeScreenshotIndex, screenshots.length - 1)
      : 0;
  const activeShot = screenshots[safeIndex];

  const handlePrev = () => {
    if (screenshots.length <= 1) return;
    onSelectScreenshot((safeIndex - 1 + screenshots.length) % screenshots.length);
  };

  const handleNext = () => {
    if (screenshots.length <= 1) return;
    onSelectScreenshot((safeIndex + 1) % screenshots.length);
  };

  return (
    <div className="font-steam space-y-6">
      <input
        ref={screenshotInputRef}
        type="file"
        multiple
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) {
            onUploadScreenshots(e.target.files);
            e.target.value = '';
          }
        }}
      />

      {/* Authentic Steam Store Page Frame */}
      <div className="relative overflow-hidden rounded-xl border border-[#243447] steam-store-canvas shadow-2xl">
        {/* Optional Steam Page Background (1438x810) */}
        {pageBgAsset && (
          <div className="pointer-events-none absolute inset-x-0 top-[40px] h-[520px] overflow-hidden opacity-35">
            <img
              src={pageBgAsset.url}
              alt="Store Page Background"
              style={getVisualFilterStyle(visualFilter)}
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1b2838]/30 via-[#1b2838]/65 to-[#141e2a]" />
          </div>
        )}

        {/* Top Steam Global Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 bg-[#171a21] px-5 py-2.5 text-[12px] text-[#b8b6b4]">
          <div className="flex items-center gap-5">
            <span className="font-bold tracking-wider text-[#e5e7eb]">STEAM</span>
            <span className="text-[#1a9fff] font-semibold border-b-2 border-[#1a9fff] pb-0.5">
              {t.navStore}
            </span>
            <span className="hidden sm:inline hover:text-white cursor-default">
              {t.navCommunity}
            </span>
            <span className="hidden sm:inline hover:text-white cursor-default">
              {t.navAbout}
            </span>
            <span className="hidden sm:inline hover:text-white cursor-default">
              {t.navSupport}
            </span>
          </div>
          <div className="flex items-center gap-2 text-[11px]">
            <button
              type="button"
              onClick={() => onRequestUpload('page_background')}
              className="inline-flex items-center gap-1 rounded bg-[#232b36] px-2 py-0.5 text-[#a9c2d9] hover:bg-[#2d3847] hover:text-white transition-colors"
            >
              <ImageSquare size={12} />
              <span>{pageBgAsset ? t.pageBgActive : t.uploadPageBg}</span>
            </button>
            <span className="hidden sm:inline rounded bg-[#5c7e10] px-2 py-0.5 font-medium text-white">
              {t.installSteam}
            </span>
          </div>
        </div>

        {/* Store Sub-Navigation Bar */}
        <div className="relative z-10 mx-auto max-w-[960px] px-4 pt-4 pb-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-sm bg-gradient-to-r from-[#2c4f78]/90 via-[#254266]/90 to-[#1c3252]/90 px-3 py-1.5 text-[12px] text-[#dce8f5] shadow">
            <div className="flex items-center gap-4 font-medium">
              <span>{t.yourStore}</span>
              <span className="hidden sm:inline">{t.newAndNoteworthy}</span>
              <span className="hidden sm:inline">{t.categories}</span>
              <span className="hidden md:inline">{t.pointsShop}</span>
            </div>
            <div className="rounded-sm bg-[#316282]/70 px-3 py-0.5 text-[11px] text-[#b8d4e8]">
              {t.searchPlaceholder}
            </div>
          </div>

          {/* Breadcrumb & Game Title */}
          <div className="mb-3">
            <div className="text-[11px] text-[#8f98a0]">
              {t.allGames} &gt; {metadata.tags[0] || 'Indie'} &gt; {metadata.title}
            </div>
            <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[24px] font-normal tracking-tight text-white">
                {metadata.title}
              </h2>
              <span className="rounded-sm bg-[#67c1f5]/20 px-3 py-1 text-[12px] text-[#67c1f5]">
                {t.communityHub}
              </span>
            </div>
          </div>

          {/* Hero Grid: Left Interactive Screenshot/Trailer Carousel + Right Header Capsule Sidebar */}
          <div className="grid grid-cols-1 gap-4 bg-[#0d1620]/82 p-3 lg:grid-cols-12">
            {/* Left Media Player & Screenshot Carousel (7 cols) */}
            <div
              className={`lg:col-span-7 flex flex-col gap-2 rounded transition-all ${
                isDraggingShots ? 'ring-2 ring-[#38bdf8] bg-[#38bdf8]/10 p-1' : ''
              }`}
              onDragOver={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsDraggingShots(true);
              }}
              onDragLeave={() => setIsDraggingShots(false)}
              onDrop={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsDraggingShots(false);
                if (e.dataTransfer.files?.length) {
                  onUploadScreenshots(e.dataTransfer.files);
                }
              }}
            >
              {/* Main 16:9 Stage */}
              <div className="group relative aspect-video w-full overflow-hidden bg-[#080d14]">
                {activeShot ? (
                  <>
                    <img
                      src={activeShot.url}
                      alt={activeShot.fileName}
                      style={{
                        ...getVisualFilterStyle(visualFilter),
                        objectPosition: activeShot.objectPosition ?? 'center',
                      }}
                      className="h-full w-full object-cover"
                    />
                    {safeIndex === 0 && showTrailerOverlay && (
                      <>
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15" />
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                          <div className="flex items-center gap-2 rounded-full bg-black/65 px-4 py-2 text-[12px] text-[#dbe8f4] border border-white/15">
                            <PlayCircle size={22} weight="fill" className="text-[#66c0f4]" />
                            <span>{t.trailerBadge}</span>
                          </div>
                        </div>
                      </>
                    )}

                    {/* Top-right resolution & counter pill */}
                    <div className="absolute right-2 top-2 flex items-center gap-1.5 rounded bg-black/65 px-2 py-0.5 font-mono text-[10px] text-[#c7d5e0]">
                      <span>{t.slideCounter(safeIndex + 1, screenshots.length)}</span>
                      {activeShot.naturalWidth > 0 && (
                        <>
                          <span className="text-white/30">•</span>
                          <span className="text-[#7dd3fc]">
                            {activeShot.naturalWidth}×{activeShot.naturalHeight}
                          </span>
                        </>
                      )}
                    </div>

                    {/* Prev / Next arrows */}
                    {screenshots.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={handlePrev}
                          aria-label="Previous screenshot"
                          className="absolute left-2 top-1/2 -translate-y-1/2 flex h-9 w-8 items-center justify-center rounded bg-black/55 text-white/85 opacity-80 hover:opacity-100 hover:bg-black/80 transition-all"
                        >
                          <CaretLeft size={18} weight="bold" />
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          aria-label="Next screenshot"
                          className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-8 items-center justify-center rounded bg-black/55 text-white/85 opacity-80 hover:opacity-100 hover:bg-black/80 transition-all"
                        >
                          <CaretRight size={18} weight="bold" />
                        </button>
                      </>
                    )}
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => screenshotInputRef.current?.click()}
                    className="flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed border-[#2b3f54] bg-[#0e1722] px-6 text-center text-[#7f9bb5] hover:border-[#66c0f4] hover:text-white transition-colors"
                  >
                    <Images size={28} />
                    <span className="text-[12px] max-w-[320px]">{t.noScreenshots}</span>
                  </button>
                )}
              </div>

              {/* Interactive Thumbnail Strip */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {screenshots.map((shot, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <div
                      key={shot.id}
                      onClick={() => onSelectScreenshot(idx)}
                      className={`group relative h-[54px] w-[96px] shrink-0 overflow-hidden rounded-[2px] bg-[#162333] cursor-pointer transition-all ${
                        isActive
                          ? 'ring-2 ring-[#c7d5e0] opacity-100'
                          : 'opacity-65 hover:opacity-95'
                      }`}
                    >
                      <img
                        src={shot.url}
                        alt={shot.fileName}
                        style={{
                          ...getVisualFilterStyle(visualFilter),
                          objectPosition: shot.objectPosition ?? 'center',
                        }}
                        className="h-full w-full object-cover"
                      />
                      {idx === 0 && showTrailerOverlay && (
                        <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/30">
                          <PlayCircle size={16} weight="fill" className="text-white/90" />
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemoveScreenshot(shot.id);
                        }}
                        aria-label="Remove screenshot"
                        className="absolute right-0.5 top-0.5 hidden group-hover:flex h-4 w-4 items-center justify-center rounded bg-black/80 text-rose-300 hover:bg-rose-600 hover:text-white"
                      >
                        <Trash size={10} />
                      </button>
                    </div>
                  );
                })}

                {/* Add Screenshots Tile */}
                <button
                  type="button"
                  onClick={() => screenshotInputRef.current?.click()}
                  className="flex h-[54px] w-[96px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-[2px] border border-dashed border-[#344c66] bg-[#121e2b] text-[#7ea6c9] hover:border-[#66c0f4] hover:bg-[#19293b] hover:text-white transition-colors"
                >
                  <Plus size={15} weight="bold" />
                  <span className="text-[9.5px] font-medium px-1 truncate max-w-full">
                    {t.addScreenshotsBtn}
                  </span>
                </button>
              </div>

              {/* Carousel Utility Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px] text-[#7e95ab]">
                <span>{t.screenshotDropHint}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowTrailerOverlay((v) => !v)}
                    className={`rounded px-2 py-0.5 text-[10.5px] font-medium transition-colors ${
                      showTrailerOverlay
                        ? 'bg-[#21354a] text-[#9bd6f8]'
                        : 'bg-[#162230] text-[#7e95ab] hover:text-white'
                    }`}
                  >
                    {showTrailerOverlay ? t.trailerToggleOn : t.trailerToggleOff}
                  </button>
                  <button
                    type="button"
                    onClick={() => screenshotInputRef.current?.click()}
                    className="inline-flex items-center gap-1 rounded bg-[#67c1f5]/20 px-2 py-0.5 text-[10.5px] font-medium text-[#67c1f5] hover:bg-[#67c1f5]/30 transition-colors"
                  >
                    <Images size={12} />
                    {t.addScreenshotsBtn}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Sidebar: HEADER CAPSULE (920x430) (5 cols) */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative">
                <div className="mb-1 flex items-center justify-between text-[10px] font-mono text-[#66c0f4]">
                  <span>HEADER CAPSULE</span>
                  <span>920 × 430 px</span>
                </div>
                <CapsuleMedia
                  slotId="header"
                  asset={headerAsset}
                  visualFilter={visualFilter}
                  showSafeZones={showSafeZones}
                  wishlisted={metadata.wishlisted}
                  locale={locale}
                  onRequestUpload={onRequestUpload}
                  safeZoneVariant="store-bottom"
                  className="aspect-[920/430] w-full shadow-lg"
                />
              </div>

              <p className="mt-3 text-[13px] leading-[1.45] text-[#c6d4df]">
                {metadata.shortDescription}
              </p>

              {/* Meta rows */}
              <div className="mt-3 space-y-1.5 text-[11px]">
                <div className="flex gap-3">
                  <span className="w-28 shrink-0 uppercase text-[#556772]">{t.allReviews}</span>
                  <span className="text-[#66c0f4]">
                    {reviewLabel}{' '}
                    <span className="text-[#556772]">({metadata.reviewCount})</span>
                  </span>
                </div>
                <div className="flex gap-3">
                  <span className="w-28 shrink-0 uppercase text-[#556772]">{t.releaseDate}</span>
                  <span className="text-[#8f98a0]">{metadata.releaseDate}</span>
                </div>
                <div className="flex gap-3">
                  <span className="w-28 shrink-0 uppercase text-[#556772]">{t.developer}</span>
                  <span className="text-[#66c0f4]">{metadata.developer}</span>
                </div>
                <div className="flex gap-3">
                  <span className="w-28 shrink-0 uppercase text-[#556772]">{t.publisher}</span>
                  <span className="text-[#66c0f4]">{metadata.publisher}</span>
                </div>
              </div>

              {/* Popular user tags */}
              <div className="mt-3">
                <div className="mb-1 text-[11px] text-[#556772]">{t.popularTags}</div>
                <div className="flex flex-wrap gap-1">
                  {metadata.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[2px] bg-[#67c1f5]/20 px-2 py-0.5 text-[11px] text-[#67c1f5]"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="rounded-[2px] bg-[#67c1f5]/15 px-1.5 py-0.5 text-[11px] text-[#67c1f5]">
                    +
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Wishlist & Follow Bar */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 bg-[#16202d]/90 px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onChangeMetadata({ ...metadata, wishlisted: !metadata.wishlisted })
                }
                className={`inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1.5 text-[12px] transition-colors ${
                  metadata.wishlisted
                    ? 'bg-[#67c1f5] font-semibold text-[#101822]'
                    : 'bg-[#67c1f5]/20 text-[#67c1f5] hover:bg-[#67c1f5]/30'
                }`}
              >
                <Heart size={14} weight={metadata.wishlisted ? 'fill' : 'regular'} />
                {metadata.wishlisted ? t.wishlisted : t.addToWishlist}
              </button>
              <button
                type="button"
                onClick={() =>
                  onChangeMetadata({ ...metadata, following: !metadata.following })
                }
                className={`inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1.5 text-[12px] transition-colors ${
                  metadata.following
                    ? 'bg-[#67c1f5]/35 text-white'
                    : 'bg-[#67c1f5]/15 text-[#67c1f5] hover:bg-[#67c1f5]/25'
                }`}
              >
                <Plus size={14} />
                {metadata.following ? t.following : t.follow}
              </button>
              <span className="inline-flex items-center rounded-[2px] bg-[#67c1f5]/10 px-3 py-1.5 text-[12px] text-[#67c1f5]/80">
                {t.ignore}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-[#8f98a0]">
              {metadata.platforms.windows && <WindowsLogo size={15} weight="fill" />}
              {metadata.platforms.mac && <AppleLogo size={15} weight="fill" />}
              {metadata.platforms.linux && <LinuxLogo size={15} weight="fill" />}
            </div>
          </div>

          {/* Authentic Steam Purchase Box + Steam Deck Compatibility */}
          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="relative rounded-[3px] bg-gradient-to-r from-[#2c3b4c]/90 to-[#202d3b]/90 px-4 py-4 shadow">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[18px] font-medium text-white">
                    {t.buyTitle(metadata.title)}
                  </div>
                  <div className="flex items-center gap-1 text-[#9fb2c5]">
                    {metadata.platforms.windows && <WindowsLogo size={16} weight="fill" />}
                    {metadata.platforms.mac && <AppleLogo size={16} weight="fill" />}
                    {metadata.platforms.linux && <LinuxLogo size={16} weight="fill" />}
                  </div>
                </div>

                <div className="mt-3 flex justify-end">
                  <div className="flex items-center rounded-[2px] bg-[#000000] p-0.5">
                    {metadata.discountPercent > 0 && (
                      <span className="bg-[#4c6b22] px-2.5 py-1 text-[15px] font-bold text-[#beee11]">
                        -{metadata.discountPercent}%
                      </span>
                    )}
                    <div className="flex flex-col px-2.5 py-0.5 text-right leading-none">
                      {metadata.discountPercent > 0 && (
                        <span className="text-[10px] text-[#738895] line-through">
                          {metadata.originalPrice}
                        </span>
                      )}
                      <span className="text-[13px] font-medium text-[#beee11]">
                        {metadata.price}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-gradient-to-r from-[#75b022] to-[#588a1b] px-3.5 py-1.5 text-[12px] font-medium text-[#d2efa9]">
                      <ShoppingCart size={14} weight="fill" />
                      {t.addToCart}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right mini card: Steam Deck Compatibility */}
            <div className="lg:col-span-4">
              {metadata.steamDeck !== 'none' ? (
                <div className="flex h-full flex-col justify-center rounded-[3px] bg-[#101822]/90 px-4 py-3 border border-[#213245]">
                  <div className="text-[10px] uppercase tracking-wider text-[#7e95ab]">
                    {t.steamDeckCompat}
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    {metadata.steamDeck === 'verified' ? (
                      <CheckCircle size={20} weight="fill" className="text-[#59bf40]" />
                    ) : (
                      <WarningCircle size={20} weight="fill" className="text-[#eab308]" />
                    )}
                    <span className="text-[14px] font-semibold text-white">
                      {metadata.steamDeck === 'verified' ? t.deckVerified : t.deckPlayable}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex h-full flex-col justify-center rounded-[3px] bg-[#101822]/65 px-4 py-3 border border-[#1d2b3a] text-[11px] text-[#6d8299]">
                  {t.aboutThisGame}: {metadata.tags.slice(0, 3).join(' · ')}
                </div>
              )}
            </div>
          </div>

          {/* Secondary Placement: Daily Deal / Recommended Card using Header Capsule */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[12px] font-semibold uppercase tracking-wider text-white">
                {t.dailyDealHeading}
              </span>
              <span className="font-mono text-[11px] text-[#7f9bb5]">{t.visibleScale}</span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="overflow-hidden bg-[#16202d] shadow-md">
                <CapsuleMedia
                  slotId="header"
                  asset={headerAsset}
                  visualFilter={visualFilter}
                  showSafeZones={showSafeZones}
                  wishlisted={metadata.wishlisted}
                  locale={locale}
                  onRequestUpload={onRequestUpload}
                  safeZoneVariant="store-bottom"
                  className="aspect-[920/430] w-full"
                />
                <div className="flex items-center justify-between bg-gradient-to-r from-[#1a334a] to-[#132538] px-3 py-2">
                  <div className="flex items-center gap-1 text-[11px] text-[#acdbf5]">
                    <Tag size={13} />
                    <span>{t.dailyDealLabel}</span>
                  </div>
                  <div className="flex items-center bg-[#344654]">
                    {metadata.discountPercent > 0 && (
                      <span className="bg-[#4c6b22] px-1.5 py-0.5 text-[12px] font-bold text-[#beee11]">
                        -{metadata.discountPercent}%
                      </span>
                    )}
                    <span className="px-2 py-0.5 text-[12px] text-[#acdbf5]">
                      {metadata.price}
                    </span>
                  </div>
                </div>
              </div>
              <div className="sm:col-span-2 flex flex-col justify-center rounded border border-[#223548] bg-[#131e2c]/70 p-4 text-[12px] text-[#9eb2c4]">
                <p className="font-semibold text-[#dce8f4]">{t.headerNoteTitle}</p>
                <p className="mt-1 leading-relaxed">{t.headerNoteBody}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
