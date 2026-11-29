import React, { useState } from 'react';
import {
  WindowsLogo,
  AppleLogo,
  LinuxLogo,
  CaretLeft,
  CaretRight,
} from '@phosphor-icons/react';
import {
  CapsuleSlotId,
  COMPETITOR_GAMES,
  GameMetadata,
  StoreScreenshot,
  UploadedAsset,
  VisualFilterMode,
} from '../../data/steamSpecs';
import { Locale, TRANSLATIONS } from '../../i18n/translations';
import { CapsuleMedia, getVisualFilterStyle } from '../CapsuleMedia';

interface FeaturedHomeViewProps {
  locale: Locale;
  assets: Partial<Record<CapsuleSlotId, UploadedAsset>>;
  screenshots: StoreScreenshot[];
  metadata: GameMetadata;
  visualFilter: VisualFilterMode;
  showSafeZones: boolean;
  showHighlightBadge: boolean;
  onRequestUpload: (slotId: CapsuleSlotId) => void;
}

export const FeaturedHomeView: React.FC<FeaturedHomeViewProps> = ({
  locale,
  assets,
  screenshots,
  metadata,
  visualFilter,
  showSafeZones,
  showHighlightBadge,
  onRequestUpload,
}) => {
  const [hoveredThumbIdx, setHoveredThumbIdx] = useState<number | null>(null);
  const t = TRANSLATIONS[locale].featuredView;

  const mainAsset = assets.main;
  const verticalAsset = assets.vertical;
  const fallbackThumbUrl = assets.header?.url ?? mainAsset?.url;

  const fourThumbs = [0, 1, 2, 3].map((idx) => {
    const shot = screenshots[idx];
    if (shot) {
      return {
        url: shot.url,
        objectPosition: shot.objectPosition ?? 'center',
      };
    }
    return {
      url: fallbackThumbUrl,
      objectPosition:
        idx === 0
          ? 'left top'
          : idx === 1
          ? 'right center'
          : idx === 2
          ? 'center bottom'
          : 'center',
    };
  });

  const hoveredShot = hoveredThumbIdx !== null ? fourThumbs[hoveredThumbIdx] : null;

  return (
    <div className="font-steam space-y-6">
      <div className="overflow-hidden rounded-xl border border-[#243447] steam-store-canvas p-5 md:p-6 shadow-2xl">
        {/* Section 1: Featured & Recommended Carousel (Main Capsule 1232x706) */}
        <div className="mx-auto max-w-[960px]">
          <div className="mb-2.5 flex items-center justify-between">
            <h3 className="text-[13px] font-medium uppercase tracking-widest text-white">
              {t.featuredHeading}
            </h3>
            <span className="font-mono text-[11px] text-[#66c0f4]">
              MAIN CAPSULE • 1232 × 706 px
            </span>
          </div>

          <div className="relative flex items-center">
            <div className="hidden xl:flex h-24 w-9 -ml-10 items-center justify-center rounded-l bg-black/35 text-[#8f98a0]">
              <CaretLeft size={24} weight="bold" />
            </div>

            <div className="grid w-full grid-cols-1 overflow-hidden bg-[#0b131d] shadow-2xl lg:grid-cols-12">
              {/* Left: Main Capsule 1232x706 (or hovered screenshot preview like real Steam) */}
              <div className="relative lg:col-span-8">
                {hoveredShot?.url ? (
                  <div
                    className="aspect-[1232/706] w-full overflow-hidden bg-[#0e151f]"
                    style={getVisualFilterStyle(visualFilter)}
                  >
                    <img
                      src={hoveredShot.url}
                      alt="Screenshot hover preview"
                      style={{ objectPosition: hoveredShot.objectPosition }}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <CapsuleMedia
                    slotId="main"
                    asset={mainAsset}
                    visualFilter={visualFilter}
                    showSafeZones={showSafeZones}
                    wishlisted={metadata.wishlisted}
                    locale={locale}
                    onRequestUpload={onRequestUpload}
                    safeZoneVariant="store-bottom"
                    className="aspect-[1232/706] w-full"
                  />
                )}
              </div>

              {/* Right: Steam Featured Info Panel */}
              <div className="lg:col-span-4 flex flex-col justify-between bg-gradient-to-b from-[#101c2a] to-[#0a121b] p-4">
                <div>
                  <div className="text-[20px] font-light text-white leading-tight">
                    {metadata.title}
                  </div>

                  {/* Interactive 2x2 Mini screenshots */}
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {fourThumbs.map((thumb, idx) => (
                      <div
                        key={idx}
                        onMouseEnter={() => setHoveredThumbIdx(idx)}
                        onMouseLeave={() => setHoveredThumbIdx(null)}
                        className={`aspect-video overflow-hidden bg-[#182536] cursor-pointer transition-all ${
                          hoveredThumbIdx === idx ? 'ring-1 ring-[#66c0f4]' : ''
                        }`}
                      >
                        {thumb.url && (
                          <img
                            src={thumb.url}
                            alt=""
                            style={{
                              ...getVisualFilterStyle(visualFilter),
                              objectPosition: thumb.objectPosition,
                            }}
                            className="h-full w-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="mt-1.5 text-[10px] text-[#6d839a]">
                    {t.hoverScreenshotsHint}
                  </div>

                  <div className="mt-2.5 text-[14px] text-[#dce8f4]">{t.nowAvailable}</div>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {metadata.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[2px] bg-[#384959] px-1.5 py-0.5 text-[10px] text-[#c7d5e0]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom price & OS icons */}
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center">
                    {metadata.discountPercent > 0 && (
                      <span className="bg-[#4c6b22] px-1.5 py-0.5 text-[12px] font-bold text-[#beee11]">
                        -{metadata.discountPercent}%
                      </span>
                    )}
                    <span className="bg-[#1b2838] px-2 py-0.5 text-[12px] text-[#acdbf5]">
                      {metadata.price}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[#8f98a0]">
                    {metadata.platforms.windows && <WindowsLogo size={14} weight="fill" />}
                    {metadata.platforms.mac && <AppleLogo size={14} weight="fill" />}
                    {metadata.platforms.linux && <LinuxLogo size={14} weight="fill" />}
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden xl:flex h-24 w-9 -mr-10 items-center justify-center rounded-r bg-black/35 text-[#8f98a0]">
              <CaretRight size={24} weight="bold" />
            </div>
          </div>

          {/* Carousel pager dots */}
          <div className="mt-3 flex justify-center gap-1.5">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className={`h-2 w-4 rounded-[2px] ${
                  i === 0 ? 'bg-[#66c0f4]' : 'bg-white/15'
                }`}
              />
            ))}
          </div>

          {/* Section 2: Seasonal Sale / Special Offers (Vertical Capsule 748x896) */}
          <div className="mt-9">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-[13px] font-medium uppercase tracking-widest text-white">
                  {t.specialOffersHeading}
                </h3>
                <p className="text-[11px] text-[#8f98a0]">{t.specialOffersSubtitle}</p>
              </div>
              <span className="font-mono text-[11px] text-[#66c0f4]">
                VERTICAL CAPSULE • 748 × 896 px
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {/* Competitor 1 */}
              <div className="overflow-hidden bg-[#121f2e] shadow-lg">
                <div
                  className="aspect-[748/896] w-full overflow-hidden bg-[#0e151f]"
                  style={getVisualFilterStyle(visualFilter)}
                >
                  <img
                    src={COMPETITOR_GAMES[0].image}
                    alt={COMPETITOR_GAMES[0].title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-end bg-[#17283b] px-2 py-1.5">
                  <span className="bg-[#4c6b22] px-1.5 py-0.5 text-[11px] font-bold text-[#beee11]">
                    -{COMPETITOR_GAMES[0].discountPercent}%
                  </span>
                  <span className="bg-[#0e1926] px-2 py-0.5 text-[11px] text-[#beee11]">
                    {COMPETITOR_GAMES[0].price}
                  </span>
                </div>
              </div>

              {/* USER'S GAME: Vertical Capsule */}
              <div
                className={`relative overflow-hidden bg-[#121f2e] shadow-xl ${
                  showHighlightBadge ? 'ring-1 ring-[#66c0f4]/70' : ''
                }`}
              >
                {showHighlightBadge && (
                  <div className="absolute right-1.5 top-1.5 z-30 rounded bg-[#0d1117]/85 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#38bdf8] border border-[#38bdf8]/40">
                    {t.yourGameBadge}
                  </div>
                )}
                <CapsuleMedia
                  slotId="vertical"
                  asset={verticalAsset}
                  visualFilter={visualFilter}
                  showSafeZones={showSafeZones}
                  wishlisted={metadata.wishlisted}
                  locale={locale}
                  onRequestUpload={onRequestUpload}
                  safeZoneVariant="vertical-sale"
                  className="aspect-[748/896] w-full"
                />
                <div className="flex items-center justify-end bg-[#17283b] px-2 py-1.5">
                  {metadata.discountPercent > 0 && (
                    <span className="bg-[#4c6b22] px-1.5 py-0.5 text-[11px] font-bold text-[#beee11]">
                      -{metadata.discountPercent}%
                    </span>
                  )}
                  <span className="bg-[#0e1926] px-2 py-0.5 text-[11px] text-[#beee11]">
                    {metadata.price}
                  </span>
                </div>
              </div>

              {/* Competitor 2 & 3 */}
              {COMPETITOR_GAMES.slice(1).map((comp) => (
                <div key={comp.id} className="overflow-hidden bg-[#121f2e] shadow-lg">
                  <div
                    className="aspect-[748/896] w-full overflow-hidden bg-[#0e151f]"
                    style={getVisualFilterStyle(visualFilter)}
                  >
                    <img
                      src={comp.image}
                      alt={comp.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-end bg-[#17283b] px-2 py-1.5">
                    {comp.discountPercent && (
                      <span className="bg-[#4c6b22] px-1.5 py-0.5 text-[11px] font-bold text-[#beee11]">
                        -{comp.discountPercent}%
                      </span>
                    )}
                    <span className="bg-[#0e1926] px-2 py-0.5 text-[11px] text-[#acdbf5]">
                      {comp.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
