import React from 'react';
import {
  Play,
  Clock,
  Trophy,
  Gear,
  Info,
  Star,
  UploadSimple,
  CalendarBlank,
  ArrowCounterClockwise,
} from '@phosphor-icons/react';
import {
  CapsuleSlotId,
  COMPETITOR_GAMES,
  GameMetadata,
  LibraryLogoLayout,
  LogoAnchor,
  UploadedAsset,
  VisualFilterMode,
} from '../../data/steamSpecs';
import { Locale, TRANSLATIONS } from '../../i18n/translations';
import { CapsuleMedia, getVisualFilterStyle } from '../CapsuleMedia';

interface LibraryViewProps {
  locale: Locale;
  assets: Partial<Record<CapsuleSlotId, UploadedAsset>>;
  metadata: GameMetadata;
  visualFilter: VisualFilterMode;
  showSafeZones: boolean;
  showHighlightBadge: boolean;
  logoLayout: LibraryLogoLayout;
  onChangeLogoLayout: (next: LibraryLogoLayout) => void;
  onRequestUpload: (slotId: CapsuleSlotId) => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  locale,
  assets,
  metadata,
  visualFilter,
  showSafeZones,
  showHighlightBadge,
  logoLayout,
  onChangeLogoLayout,
  onRequestUpload,
}) => {
  const t = TRANSLATIONS[locale].libraryView;

  const heroAsset = assets.library_hero;
  const logoAsset = assets.library_logo;
  const capsuleAsset = assets.library_capsule;
  const libraryHeaderAsset = assets.library_header ?? assets.header;

  const anchorOptions: { id: LogoAnchor; label: string }[] = [
    { id: 'bottom-left', label: t.anchors.bottomLeft },
    { id: 'bottom-center', label: t.anchors.bottomCenter },
    { id: 'upper-center', label: t.anchors.upperCenter },
  ];

  const getLogoPositionClass = (anchor: LogoAnchor): string => {
    switch (anchor) {
      case 'bottom-center':
        return 'items-end justify-center pb-8 text-center';
      case 'upper-center':
        return 'items-start justify-center pt-7 text-center';
      default:
        return 'items-end justify-start pb-7 pl-7';
    }
  };

  return (
    <div className="font-steam space-y-6">
      {/* Section 1: Steam Client Game Detail Hero + Interactive Logo Placement */}
      <div className="overflow-hidden rounded-xl border border-[#243447] bg-[#1b222c] shadow-2xl">
        {/* Hero Banner (3840x1240 -> aspect ~3.1:1) */}
        <div className="relative aspect-[3840/1240] min-h-[210px] w-full overflow-hidden bg-[#0e141c]">
          <div className="h-full w-full" style={getVisualFilterStyle(visualFilter)}>
            {heroAsset ? (
              <img
                src={heroAsset.url}
                alt="Library Hero"
                className="h-full w-full object-cover"
              />
            ) : (
              <button
                type="button"
                onClick={() => onRequestUpload('library_hero')}
                className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-[#121923] text-[#7f96ad] hover:bg-[#17202d] hover:text-white transition-colors"
              >
                <UploadSimple size={22} />
                <span className="text-[13px] font-medium">{t.uploadHeroTitle}</span>
                <span className="text-[11px] text-[#5c7288]">{t.uploadHeroSub}</span>
              </button>
            )}
          </div>

          {/* Steam bottom vignette gradient */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#1b222c] via-[#1b222c]/35 to-transparent" />

          {/* Positioned Transparent Library Logo */}
          <div
            className={`pointer-events-none absolute inset-0 flex ${getLogoPositionClass(
              logoLayout.anchor
            )}`}
            style={getVisualFilterStyle(visualFilter)}
          >
            {logoAsset ? (
              <img
                src={logoAsset.url}
                alt="Library Logo"
                style={{
                  width: `${logoLayout.widthPercent}%`,
                  transform: `translateY(${logoLayout.offsetY}px)`,
                }}
                className="max-h-[72%] object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.75)]"
              />
            ) : (
              <button
                type="button"
                onClick={() => onRequestUpload('library_logo')}
                className="pointer-events-auto rounded-lg border border-dashed border-white/35 bg-black/45 px-4 py-2 text-[12px] text-white/90 hover:border-[#66c0f4] hover:bg-black/65 transition-colors"
              >
                {t.uploadLogoBtn}
              </button>
            )}
          </div>

          {/* Safe zone overlay for Library Hero */}
          {showSafeZones && (
            <div className="pointer-events-none absolute inset-0 border-2 border-dashed border-cyan-300/50">
              <div className="absolute right-3 top-3 rounded bg-black/70 px-2 py-0.5 font-mono text-[10px] text-cyan-200">
                LIBRARY HERO • 3840 × 1240 px (3.1:1)
              </div>
            </div>
          )}
        </div>

        {/* Steam Client Play Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#28313d] bg-[#212936]/95 px-6 py-4">
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-[3px] bg-gradient-to-r from-[#58bf40] to-[#3fa030] px-7 py-2.5 text-[15px] font-semibold tracking-wide text-white shadow-lg"
            >
              <Play size={18} weight="fill" />
              {t.playBtn}
            </button>

            <div className="flex items-center gap-5 text-[12px]">
              <div className="flex items-center gap-2">
                <CalendarBlank size={18} className="text-[#7c8ea3]" />
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#7c8ea3]">
                    {t.lastPlayedLabel}
                  </div>
                  <div className="font-medium text-[#dce4ee]">{t.lastPlayedValue}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Clock size={18} className="text-[#7c8ea3]" />
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#7c8ea3]">
                    {t.playtimeLabel}
                  </div>
                  <div className="font-medium text-[#dce4ee]">{t.playtimeValue}</div>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-2">
                <Trophy size={18} className="text-[#7c8ea3]" />
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#7c8ea3]">
                    {t.achievementsLabel}
                  </div>
                  <div className="font-medium text-[#dce4ee]">18 / 32</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[#8a9ab0]">
            <span className="rounded bg-[#2d3745] p-2">
              <Gear size={16} />
            </span>
            <span className="rounded bg-[#2d3745] p-2">
              <Info size={16} />
            </span>
            <span className="rounded bg-[#2d3745] p-2">
              <Star size={16} />
            </span>
          </div>
        </div>

        {/* Interactive Steamworks Logo Placement Tool */}
        <div className="grid grid-cols-1 gap-4 bg-[#151b23] px-6 py-4 md:grid-cols-12 items-end">
          <div className="md:col-span-5">
            <div className="mb-1.5 text-[11px] font-medium text-[#8a9bb0]">
              {t.logoAnchorLabel}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {anchorOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeLogoLayout({ ...logoLayout, anchor: opt.id })}
                  className={`rounded px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    logoLayout.anchor === opt.id
                      ? 'bg-[#38bdf8]/20 text-[#7dd3fc] border border-[#38bdf8]/50'
                      : 'bg-[#1e2632] text-[#9aaabd] border border-[#2a3444] hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="mb-1.5 flex items-center justify-between text-[11px] text-[#8a9bb0]">
              <span>{t.logoWidthLabel}</span>
              <span className="font-mono text-[#d5e0ec]">{logoLayout.widthPercent}%</span>
            </div>
            <input
              type="range"
              min={18}
              max={65}
              value={logoLayout.widthPercent}
              onChange={(e) =>
                onChangeLogoLayout({ ...logoLayout, widthPercent: Number(e.target.value) })
              }
              className="w-full accent-[#38bdf8]"
            />
          </div>

          <div className="md:col-span-3">
            <div className="mb-1.5 flex items-center justify-between text-[11px] text-[#8a9bb0]">
              <span>{t.verticalOffsetLabel}</span>
              <span className="font-mono text-[#d5e0ec]">{logoLayout.offsetY} px</span>
            </div>
            <input
              type="range"
              min={-40}
              max={40}
              value={logoLayout.offsetY}
              onChange={(e) =>
                onChangeLogoLayout({ ...logoLayout, offsetY: Number(e.target.value) })
              }
              className="w-full accent-[#38bdf8]"
            />
          </div>

          <div className="md:col-span-1 flex justify-end">
            <button
              type="button"
              onClick={() =>
                onChangeLogoLayout({ anchor: 'bottom-left', widthPercent: 38, offsetY: 0 })
              }
              title={t.resetLogoBtn}
              className="inline-flex items-center gap-1 rounded border border-[#2a3444] bg-[#1e2632] px-2 py-1 text-[11px] text-[#9aaabd] hover:text-white transition-colors"
            >
              <ArrowCounterClockwise size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* Section 2: Steam Library Shelf (Library Capsule 600x900) & Recent Games (Library Header 920x430) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Library Shelf (8 cols) */}
        <div className="lg:col-span-8 rounded-xl border border-[#243447] bg-[#1b222c] p-5 shadow-xl">
          <div className="mb-3.5 flex items-center justify-between">
            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-wider text-[#dce4ee]">
                {t.shelfHeading}
              </h3>
              <p className="text-[11px] text-[#7f92a8]">{t.shelfSubtitle}</p>
            </div>
            <span className="font-mono text-[11px] text-[#66c0f4]">600 × 900 px</span>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {/* Competitor 1 */}
            <div className="steam-library-card aspect-[2/3] rounded-[3px] bg-[#10161e] shadow-lg">
              <img
                src={COMPETITOR_GAMES[0].image}
                alt={COMPETITOR_GAMES[0].title}
                style={getVisualFilterStyle(visualFilter)}
                className="h-full w-full object-cover"
              />
            </div>

            {/* USER'S GAME: Library Capsule 600x900 */}
            <div
              className={`steam-library-card relative aspect-[2/3] rounded-[3px] bg-[#10161e] shadow-xl ${
                showHighlightBadge ? 'ring-2 ring-[#38bdf8]/75' : ''
              }`}
            >
              {showHighlightBadge && (
                <div className="absolute right-1.5 top-1.5 z-30 rounded bg-[#0d1117]/85 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#38bdf8] border border-[#38bdf8]/40">
                  {t.yourGameBadge}
                </div>
              )}
              <CapsuleMedia
                slotId="library_capsule"
                asset={capsuleAsset}
                fallbackAsset={assets.vertical}
                visualFilter={visualFilter}
                showSafeZones={showSafeZones}
                locale={locale}
                onRequestUpload={onRequestUpload}
                safeZoneVariant="library-cover"
                className="h-full w-full"
              />
            </div>

            {/* Competitors 2 & 3 */}
            {COMPETITOR_GAMES.slice(1).map((comp) => (
              <div
                key={comp.id}
                className="steam-library-card aspect-[2/3] rounded-[3px] bg-[#10161e] shadow-lg"
              >
                <img
                  src={comp.image}
                  alt={comp.title}
                  style={getVisualFilterStyle(visualFilter)}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Recent Games Card (Library Header 920x430) (4 cols) */}
        <div className="lg:col-span-4 rounded-xl border border-[#243447] bg-[#1b222c] p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-[13px] font-semibold uppercase tracking-wider text-[#dce4ee]">
                {t.recentHeading}
              </h3>
              <span className="font-mono text-[11px] text-[#66c0f4]">920 × 430 px</span>
            </div>

            <div className="steam-library-card overflow-hidden rounded-[3px] bg-[#10161e] shadow-xl">
              <CapsuleMedia
                slotId="library_header"
                asset={libraryHeaderAsset}
                visualFilter={visualFilter}
                showSafeZones={showSafeZones}
                locale={locale}
                onRequestUpload={onRequestUpload}
                safeZoneVariant="library-cover"
                className="aspect-[920/430] w-full"
              />
              <div className="flex items-center justify-between bg-[#242e3c] px-3 py-2 text-[11px]">
                <span className="truncate font-medium text-[#dce4ee]">{metadata.title}</span>
                <span className="shrink-0 text-[#889bb0]">{t.playedToday}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded border border-[#273445] bg-[#151c25] p-3 text-[11px] leading-relaxed text-[#90a3b8]">
            <strong className="text-[#dce4ee]">{t.libraryHeaderNotePrefix}</strong>{' '}
            {t.libraryHeaderNoteMid}
            <span className="font-mono text-[#66c0f4]">Header Capsule</span>
            {t.libraryHeaderNoteSuffix}
          </div>
        </div>
      </div>
    </div>
  );
};
