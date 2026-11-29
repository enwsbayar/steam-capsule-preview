import React, { useState } from 'react';
import {
  WindowsLogo,
  AppleLogo,
  LinuxLogo,
  ThumbsUp,
  MagnifyingGlass,
  WarningCircle,
} from '@phosphor-icons/react';
import {
  CapsuleSlotId,
  COMPETITOR_GAMES,
  GameMetadata,
  UploadedAsset,
  VisualFilterMode,
} from '../../data/steamSpecs';
import { Locale, TRANSLATIONS } from '../../i18n/translations';
import { CapsuleMedia, getVisualFilterStyle } from '../CapsuleMedia';

interface SearchAndThumbnailsViewProps {
  locale: Locale;
  assets: Partial<Record<CapsuleSlotId, UploadedAsset>>;
  metadata: GameMetadata;
  visualFilter: VisualFilterMode;
  showSafeZones: boolean;
  showHighlightBadge: boolean;
  onRequestUpload: (slotId: CapsuleSlotId) => void;
}

export const SearchAndThumbnailsView: React.FC<SearchAndThumbnailsViewProps> = ({
  locale,
  assets,
  metadata,
  visualFilter,
  showSafeZones,
  showHighlightBadge,
  onRequestUpload,
}) => {
  const [userPosition, setUserPosition] = useState<number>(1);
  const t = TRANSLATIONS[locale].searchView;
  const reviewLabel = TRANSLATIONS[locale].reviewPresets[metadata.reviewPreset];

  const smallAsset = assets.small;
  const fallbackAsset = assets.header;

  const rows: Array<
    | { kind: 'user' }
    | { kind: 'competitor'; game: (typeof COMPETITOR_GAMES)[number] }
  > = COMPETITOR_GAMES.map((game) => ({ kind: 'competitor' as const, game }));
  rows.splice(userPosition, 0, { kind: 'user' });

  const microSizes = [
    { ...t.microSizes.list1x, w: 231, h: 87 },
    { ...t.microSizes.searchRow, w: 184, h: 69 },
    { ...t.microSizes.miniSuggest, w: 120, h: 45 },
  ];

  return (
    <div className="font-steam space-y-6">
      {/* Section 1: Exact 1:1 Pixel Downscale Legibility Test */}
      <div className="rounded-xl border border-[#243447] bg-[#141f2c] p-5 shadow-xl">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-[14px] font-semibold text-white">{t.downscaleHeading}</h3>
            <p className="mt-0.5 text-[12px] text-[#8fa4ba]">
              {t.downscaleBodyPrefix}
              <span className="font-mono text-[#66c0f4]">462×174 px</span>
              {t.downscaleBodyMid}
              <strong>{t.downscaleBodyHighlight}</strong>
              {t.downscaleBodySuffix}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded bg-amber-500/12 border border-amber-400/25 px-2.5 py-1 text-[11px] text-amber-200">
            <WarningCircle size={14} weight="fill" />
            {t.ctrBadge}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-end gap-6 overflow-x-auto pb-1">
          {microSizes.map((sz) => (
            <div key={sz.label} className="shrink-0">
              <div className="mb-1.5 flex items-baseline justify-between gap-2">
                <span className="text-[12px] font-medium text-[#dce8f5]">{sz.label}</span>
                <span className="font-mono text-[11px] text-[#66c0f4]">
                  {sz.w}×{sz.h} px
                </span>
              </div>
              <div
                style={{ width: `${sz.w}px`, height: `${sz.h}px` }}
                className="overflow-hidden border border-[#2c4259] bg-[#0c141d] shadow-md"
              >
                <CapsuleMedia
                  slotId="small"
                  asset={smallAsset}
                  fallbackAsset={fallbackAsset}
                  visualFilter={visualFilter}
                  showSafeZones={showSafeZones}
                  locale={locale}
                  onRequestUpload={onRequestUpload}
                  safeZoneVariant="small-list"
                  compactPlaceholder={sz.w <= 184}
                  className="h-full w-full"
                />
              </div>
              <div className="mt-1 text-[10px] text-[#788fa6]">{sz.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Authentic Steam Search Results & Top Sellers List */}
      <div className="overflow-hidden rounded-xl border border-[#243447] steam-store-canvas p-5 shadow-2xl">
        <div className="mx-auto max-w-[920px]">
          {/* Steam Search Controls Header */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-sm bg-[#101822]/90 px-3.5 py-2.5">
            <div className="flex items-center gap-2 text-[12px] text-[#c7d5e0]">
              <MagnifyingGlass size={15} className="text-[#66c0f4]" />
              <span className="font-medium">{t.searchCompareTitle}</span>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] text-[#8f98a0]">
              <span>{t.yourPosition}</span>
              {[0, 1, 2, 3].map((pos) => (
                <button
                  key={pos}
                  type="button"
                  onClick={() => setUserPosition(pos)}
                  className={`rounded px-2 py-0.5 font-mono transition-colors ${
                    userPosition === pos
                      ? 'bg-[#66c0f4] font-semibold text-[#101822]'
                      : 'bg-[#1c2a3a] text-[#b4c7da] hover:bg-[#273a4f]'
                  }`}
                >
                  #{pos + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Search rows */}
          <div className="space-y-1.5">
            {rows.map((row) => {
              if (row.kind === 'user') {
                return (
                  <div
                    key="user-game"
                    className={`group relative flex flex-col gap-3 bg-[#162333] p-1.5 pr-4 hover:bg-[#1e3147] transition-colors sm:flex-row sm:items-center ${
                      showHighlightBadge ? 'ring-1 ring-[#66c0f4]/55' : ''
                    }`}
                  >
                    <div className="h-[69px] w-[184px] shrink-0 overflow-hidden bg-[#0c141d]">
                      <CapsuleMedia
                        slotId="small"
                        asset={smallAsset}
                        fallbackAsset={fallbackAsset}
                        visualFilter={visualFilter}
                        showSafeZones={showSafeZones}
                        locale={locale}
                        onRequestUpload={onRequestUpload}
                        safeZoneVariant="small-list"
                        compactPlaceholder
                        className="h-full w-full"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-[14px] font-medium text-white">
                          {metadata.title}
                        </span>
                        {showHighlightBadge && (
                          <span className="rounded bg-[#38bdf8]/20 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#7dd3fc]">
                            {t.yourGameBadge}
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-[#8f98a0]">
                        <div className="flex items-center gap-1">
                          {metadata.platforms.windows && <WindowsLogo size={13} weight="fill" />}
                          {metadata.platforms.mac && <AppleLogo size={13} weight="fill" />}
                          {metadata.platforms.linux && <LinuxLogo size={13} weight="fill" />}
                        </div>
                        <span className="text-[11px] text-[#6d8296] truncate">
                          {metadata.tags.slice(0, 3).join(', ')}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <span className="text-[11px] text-[#4c6c8c] w-24 text-left sm:text-center">
                        {metadata.releaseDate}
                      </span>
                      <span title={reviewLabel} className="text-[#66c0f4]">
                        <ThumbsUp size={15} weight="fill" />
                      </span>
                      <div className="flex items-center justify-end min-w-[116px]">
                        {metadata.discountPercent > 0 && (
                          <span className="bg-[#4c6b22] px-1.5 py-1 text-[12px] font-bold text-[#beee11]">
                            -{metadata.discountPercent}%
                          </span>
                        )}
                        <div className="flex flex-col items-end bg-[#0f1924] px-2 py-0.5 leading-tight">
                          {metadata.discountPercent > 0 && (
                            <span className="text-[10px] text-[#738895] line-through">
                              {metadata.originalPrice}
                            </span>
                          )}
                          <span className="text-[12px] text-[#beee11]">{metadata.price}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              const comp = row.game;
              return (
                <div
                  key={comp.id}
                  className="flex flex-col gap-3 bg-[#101924]/90 p-1.5 pr-4 hover:bg-[#162333] transition-colors sm:flex-row sm:items-center"
                >
                  <div
                    className="h-[69px] w-[184px] shrink-0 overflow-hidden bg-[#0c141d]"
                    style={getVisualFilterStyle(visualFilter)}
                  >
                    <img
                      src={comp.image}
                      alt={comp.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[14px] text-[#c7d5e0]">{comp.title}</div>
                    <div className="mt-1 flex items-center gap-2 text-[#738596]">
                      <div className="flex items-center gap-1">
                        {comp.platforms.windows && <WindowsLogo size={13} weight="fill" />}
                        {comp.platforms.mac && <AppleLogo size={13} weight="fill" />}
                        {comp.platforms.linux && <LinuxLogo size={13} weight="fill" />}
                      </div>
                      <span className="text-[11px] text-[#5e7285] truncate">
                        {comp.tags[locale].join(', ')}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <span className="text-[11px] text-[#4c6c8c] w-24 text-left sm:text-center">
                      {comp.releaseDate[locale]}
                    </span>
                    <span title={comp.reviewText[locale]} className="text-[#66c0f4]">
                      <ThumbsUp size={15} weight="fill" />
                    </span>
                    <div className="flex items-center justify-end min-w-[116px]">
                      {comp.discountPercent && (
                        <span className="bg-[#4c6b22] px-1.5 py-1 text-[12px] font-bold text-[#beee11]">
                          -{comp.discountPercent}%
                        </span>
                      )}
                      <div className="flex flex-col items-end bg-[#0f1924] px-2 py-0.5 leading-tight">
                        {comp.originalPrice && (
                          <span className="text-[10px] text-[#738895] line-through">
                            {comp.originalPrice}
                          </span>
                        )}
                        <span className="text-[12px] text-[#c7d5e0]">{comp.price}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Steam Quick-Search Dropdown Simulation (120x45 px) */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded border border-[#2a3e54] bg-[#2f3b49] p-2.5 shadow-xl">
              <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5 text-[11px] text-[#c7d5e0]">
                <span>{t.quickSearchTitle}</span>
                <span className="font-mono text-[#66c0f4]">120×45 px</span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2.5 bg-[#1b2838] p-1.5">
                  <div className="h-[45px] w-[120px] shrink-0 overflow-hidden">
                    <CapsuleMedia
                      slotId="small"
                      asset={smallAsset}
                      fallbackAsset={fallbackAsset}
                      visualFilter={visualFilter}
                      showSafeZones={false}
                      locale={locale}
                      onRequestUpload={onRequestUpload}
                      compactPlaceholder
                      className="h-full w-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-medium text-white">
                      {metadata.title}
                    </div>
                    <div className="text-[11px] text-[#acdbf5]">{metadata.price}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 bg-[#233142]/75 p-1.5">
                  <div
                    className="h-[45px] w-[120px] shrink-0 overflow-hidden"
                    style={getVisualFilterStyle(visualFilter)}
                  >
                    <img
                      src={COMPETITOR_GAMES[1].image}
                      alt={COMPETITOR_GAMES[1].title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-[13px] text-[#c7d5e0]">
                      {COMPETITOR_GAMES[1].title}
                    </div>
                    <div className="text-[11px] text-[#9eb5c9]">
                      {COMPETITOR_GAMES[1].price}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center rounded border border-[#243447] bg-[#131e2b]/85 p-4 text-[12px] text-[#9eb2c4]">
              <p className="font-semibold text-white">{t.smallTipTitle}</p>
              <p className="mt-1.5 leading-relaxed">{t.smallTipBody}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
