import React from 'react';
import {
  Eye,
  EyeSlash,
  DropHalfBottom,
  BoundingBox,
  SlidersHorizontal,
  X,
  Tag,
  WindowsLogo,
  AppleLogo,
  LinuxLogo,
} from '@phosphor-icons/react';
import {
  GameMetadata,
  ReviewPresetKey,
  SteamDeckStatus,
  VisualFilterMode,
} from '../data/steamSpecs';
import { Locale, TRANSLATIONS } from '../i18n/translations';

interface InspectionToolbarProps {
  locale: Locale;
  visualFilter: VisualFilterMode;
  onVisualFilterChange: (mode: VisualFilterMode) => void;
  showSafeZones: boolean;
  onToggleSafeZones: () => void;
  showHighlightBadge: boolean;
  onToggleHighlightBadge: () => void;
  showMetaDrawer: boolean;
  onToggleMetaDrawer: () => void;
  metadata: GameMetadata;
  onChangeMetadata: (next: GameMetadata) => void;
}

export const InspectionToolbar: React.FC<InspectionToolbarProps> = ({
  locale,
  visualFilter,
  onVisualFilterChange,
  showSafeZones,
  onToggleSafeZones,
  showHighlightBadge,
  onToggleHighlightBadge,
  showMetaDrawer,
  onToggleMetaDrawer,
  metadata,
  onChangeMetadata,
}) => {
  const t = TRANSLATIONS[locale].toolbar;
  const reviews = TRANSLATIONS[locale].reviewPresets;

  const filterOptions: { id: VisualFilterMode; label: string; title: string }[] = [
    { id: 'none', ...t.filters.none },
    { id: 'grayscale', ...t.filters.grayscale },
    { id: 'squint', ...t.filters.squint },
    { id: 'dark-check', ...t.filters.darkCheck },
  ];

  const reviewOptions: ReviewPresetKey[] = [
    'overwhelminglyPositive',
    'veryPositive',
    'mostlyPositive',
    'mixed',
  ];

  const deckOptions: SteamDeckStatus[] = ['none', 'verified', 'playable'];

  return (
    <div className="border-b border-[#212834] bg-[#11161e]">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2">
        {/* Visual readability lab controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 flex items-center gap-1.5 text-[11px] font-medium text-[#7b8ba1]">
            <DropHalfBottom size={14} className="text-[#38bdf8]" />
            {t.visualTest}
          </span>
          <div className="inline-flex rounded-lg border border-[#252e3c] bg-[#0d1117] p-0.5">
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                title={opt.title}
                onClick={() => onVisualFilterChange(opt.id)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  visualFilter === opt.id
                    ? 'bg-[#212c3b] text-white'
                    : 'text-[#8494aa] hover:text-[#d5e0ec]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleSafeZones}
            className={`ml-1 inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              showSafeZones
                ? 'border-[#38bdf8]/60 bg-[#38bdf8]/15 text-[#7dd3fc]'
                : 'border-[#252e3c] bg-[#0d1117] text-[#8d9cb0] hover:text-white'
            }`}
          >
            <BoundingBox size={14} />
            <span>{t.safeZones}</span>
          </button>

          <button
            type="button"
            onClick={onToggleHighlightBadge}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              showHighlightBadge
                ? 'border-[#38bdf8]/45 bg-[#38bdf8]/10 text-[#9dd9f9]'
                : 'border-[#252e3c] bg-[#0d1117] text-[#7c8ba0] hover:text-white'
            }`}
          >
            <Tag size={13} />
            <span>{t.highlightGame}</span>
          </button>
        </div>

        {/* Metadata toggle */}
        <button
          type="button"
          onClick={onToggleMetaDrawer}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            showMetaDrawer
              ? 'border-[#38bdf8]/60 bg-[#38bdf8]/15 text-[#7dd3fc]'
              : 'border-[#252e3c] bg-[#0d1117] text-[#c3d0e0] hover:border-[#374457] hover:text-white'
          }`}
        >
          {showMetaDrawer ? <X size={13} /> : <SlidersHorizontal size={13} />}
          <span>{t.editMetadata}</span>
        </button>
      </div>

      {/* Collapsible game metadata editor */}
      {showMetaDrawer && (
        <div className="border-t border-[#212834] bg-[#0e131a] px-4 py-3.5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-medium text-[#8a99ae]">{t.meta.gameTitle}</label>
              <input
                type="text"
                value={metadata.title}
                onChange={(e) => onChangeMetadata({ ...metadata, title: e.target.value })}
                className="rounded-md border border-[#283241] bg-[#141b24] px-2.5 py-1.5 text-[13px] text-white outline-none focus:border-[#38bdf8]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-medium text-[#8a99ae]">{t.meta.developer}</label>
              <input
                type="text"
                value={metadata.developer}
                onChange={(e) =>
                  onChangeMetadata({
                    ...metadata,
                    developer: e.target.value,
                    publisher: e.target.value,
                  })
                }
                className="rounded-md border border-[#283241] bg-[#141b24] px-2.5 py-1.5 text-[13px] text-white outline-none focus:border-[#38bdf8]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-medium text-[#8a99ae]">{t.meta.releaseDate}</label>
              <input
                type="text"
                value={metadata.releaseDate}
                onChange={(e) => onChangeMetadata({ ...metadata, releaseDate: e.target.value })}
                className="rounded-md border border-[#283241] bg-[#141b24] px-2.5 py-1.5 text-[13px] text-white outline-none focus:border-[#38bdf8]"
              />
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-medium text-[#8a99ae]">{t.meta.price}</label>
                <input
                  type="text"
                  value={metadata.price}
                  onChange={(e) => onChangeMetadata({ ...metadata, price: e.target.value })}
                  className="rounded-md border border-[#283241] bg-[#141b24] px-2 py-1.5 text-[12px] font-mono text-white outline-none focus:border-[#38bdf8]"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-medium text-[#8a99ae]">
                  {t.meta.originalPrice}
                </label>
                <input
                  type="text"
                  value={metadata.originalPrice}
                  onChange={(e) =>
                    onChangeMetadata({ ...metadata, originalPrice: e.target.value })
                  }
                  className="rounded-md border border-[#283241] bg-[#141b24] px-2 py-1.5 text-[12px] font-mono text-white outline-none focus:border-[#38bdf8]"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-medium text-[#8a99ae]">
                  {t.meta.discount}
                </label>
                <input
                  type="number"
                  min={0}
                  max={95}
                  value={metadata.discountPercent}
                  onChange={(e) =>
                    onChangeMetadata({
                      ...metadata,
                      discountPercent: Math.max(0, Math.min(95, Number(e.target.value) || 0)),
                    })
                  }
                  className="rounded-md border border-[#283241] bg-[#141b24] px-2 py-1.5 text-[12px] font-mono text-white outline-none focus:border-[#38bdf8]"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-[11px] font-medium text-[#8a99ae]">
                {t.meta.shortDescription}
              </label>
              <input
                type="text"
                value={metadata.shortDescription}
                onChange={(e) =>
                  onChangeMetadata({ ...metadata, shortDescription: e.target.value })
                }
                className="rounded-md border border-[#283241] bg-[#141b24] px-2.5 py-1.5 text-[13px] text-white outline-none focus:border-[#38bdf8]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-medium text-[#8a99ae]">{t.meta.tags}</label>
              <input
                type="text"
                value={metadata.tags.join(', ')}
                onChange={(e) =>
                  onChangeMetadata({
                    ...metadata,
                    tags: e.target.value
                      .split(',')
                      .map((tag) => tag.trim())
                      .filter(Boolean)
                      .slice(0, 6),
                  })
                }
                className="rounded-md border border-[#283241] bg-[#141b24] px-2.5 py-1.5 text-[13px] text-white outline-none focus:border-[#38bdf8]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-medium text-[#8a99ae]">{t.meta.reviews}</label>
              <select
                value={metadata.reviewPreset}
                onChange={(e) =>
                  onChangeMetadata({
                    ...metadata,
                    reviewPreset: e.target.value as ReviewPresetKey,
                  })
                }
                className="rounded-md border border-[#283241] bg-[#141b24] px-2.5 py-1.5 text-[13px] text-white outline-none focus:border-[#38bdf8]"
              >
                {reviewOptions.map((key) => (
                  <option key={key} value={key}>
                    {reviews[key]}
                  </option>
                ))}
              </select>
            </div>

            {/* Bottom row: Platforms, Steam Deck, Wishlist */}
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-medium text-[#8a99ae]">{t.meta.platforms}</label>
              <div className="flex items-center gap-1.5">
                {(
                  [
                    { key: 'windows', label: 'Win', icon: <WindowsLogo size={13} weight="fill" /> },
                    { key: 'mac', label: 'Mac', icon: <AppleLogo size={13} weight="fill" /> },
                    { key: 'linux', label: 'Linux', icon: <LinuxLogo size={13} weight="fill" /> },
                  ] as const
                ).map((p) => {
                  const active = metadata.platforms[p.key];
                  return (
                    <button
                      key={p.key}
                      type="button"
                      onClick={() =>
                        onChangeMetadata({
                          ...metadata,
                          platforms: { ...metadata.platforms, [p.key]: !active },
                        })
                      }
                      className={`inline-flex flex-1 items-center justify-center gap-1 rounded-md border px-2 py-1.5 text-[11px] font-medium transition-colors ${
                        active
                          ? 'border-[#38bdf8]/60 bg-[#38bdf8]/15 text-[#7dd3fc]'
                          : 'border-[#283241] bg-[#141b24] text-[#78889d] hover:text-white'
                      }`}
                    >
                      {p.icon}
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-[11px] font-medium text-[#8a99ae]">{t.meta.steamDeck}</label>
              <div className="inline-flex rounded-md border border-[#283241] bg-[#141b24] p-0.5">
                {deckOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => onChangeMetadata({ ...metadata, steamDeck: opt })}
                    className={`flex-1 rounded px-2.5 py-1 text-[11.5px] font-medium transition-colors ${
                      metadata.steamDeck === opt
                        ? 'bg-[#212c3b] text-white'
                        : 'text-[#8494aa] hover:text-white'
                    }`}
                  >
                    {t.meta.deckOptions[opt]}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={() =>
                  onChangeMetadata({ ...metadata, wishlisted: !metadata.wishlisted })
                }
                className={`flex w-full items-center justify-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[12px] font-medium transition-colors ${
                  metadata.wishlisted
                    ? 'border-[#66c0f4]/60 bg-[#66c0f4]/15 text-[#9ad6f9]'
                    : 'border-[#283241] bg-[#141b24] text-[#9fb0c6] hover:text-white'
                }`}
              >
                {metadata.wishlisted ? <Eye size={14} /> : <EyeSlash size={14} />}
                <span>{metadata.wishlisted ? t.meta.wishlistedOn : t.meta.wishlistedOff}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
