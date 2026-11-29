import React from 'react';
import { UploadSimple } from '@phosphor-icons/react';
import {
  CapsuleSlotId,
  SPEC_MAP,
  UploadedAsset,
  VisualFilterMode,
} from '../data/steamSpecs';
import { Locale, TRANSLATIONS } from '../i18n/translations';

export function getVisualFilterStyle(mode: VisualFilterMode): React.CSSProperties {
  switch (mode) {
    case 'grayscale':
      return { filter: 'grayscale(100%) contrast(1.04)' };
    case 'squint':
      return { filter: 'blur(2.4px) saturate(0.85)' };
    case 'dark-check':
      return { filter: 'brightness(0.58) contrast(1.08)' };
    default:
      return {};
  }
}

interface CapsuleMediaProps {
  slotId: CapsuleSlotId;
  asset?: UploadedAsset;
  fallbackAsset?: UploadedAsset;
  visualFilter: VisualFilterMode;
  showSafeZones: boolean;
  wishlisted?: boolean;
  locale: Locale;
  onRequestUpload?: (slotId: CapsuleSlotId) => void;
  className?: string;
  imgClassName?: string;
  compactPlaceholder?: boolean;
  safeZoneVariant?: 'store-bottom' | 'vertical-sale' | 'small-list' | 'library-cover' | 'none';
}

export const CapsuleMedia: React.FC<CapsuleMediaProps> = ({
  slotId,
  asset,
  fallbackAsset,
  visualFilter,
  showSafeZones,
  wishlisted,
  locale,
  onRequestUpload,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  compactPlaceholder = false,
  safeZoneVariant = 'none',
}) => {
  const activeAsset = asset ?? fallbackAsset;
  const spec = SPEC_MAP[slotId];
  const sz = TRANSLATIONS[locale].safeZones;

  return (
    <div
      className={`relative overflow-hidden bg-[#0e151f] select-none ${className}`}
      style={getVisualFilterStyle(visualFilter)}
    >
      {activeAsset ? (
        <img
          src={activeAsset.url}
          alt={spec.name}
          className={imgClassName}
          draggable={false}
        />
      ) : (
        <button
          type="button"
          onClick={() => onRequestUpload?.(slotId)}
          className="group flex h-full w-full flex-col items-center justify-center gap-1 border border-dashed border-[#34495e] bg-[#131e2b] text-center text-[#7f9bb5] hover:border-[#66c0f4] hover:bg-[#182636] hover:text-[#c7d5e0] transition-colors p-2"
        >
          <UploadSimple size={compactPlaceholder ? 14 : 20} />
          {!compactPlaceholder && (
            <>
              <span className="text-[12px] font-medium leading-tight">{spec.name}</span>
              <span className="font-mono text-[10px] text-[#5e7a94]">
                {spec.width}×{spec.height}
              </span>
            </>
          )}
        </button>
      )}

      {/* Optional Steam Wishlist ribbon */}
      {wishlisted && activeAsset && !compactPlaceholder && (
        <div className="pointer-events-none absolute left-0 top-2 z-10 flex items-center gap-1 bg-[#d8e8f5] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#1b2838] shadow-md">
          {sz.wishlistRibbon}
        </div>
      )}

      {/* Steam UI Safe Zone Overlay (shows where Steam places tags/discounts/ribbons) */}
      {showSafeZones && activeAsset && safeZoneVariant !== 'none' && (
        <div className="pointer-events-none absolute inset-0 z-20">
          <div className="absolute inset-[5%] border border-dashed border-cyan-300/60" />

          {safeZoneVariant === 'store-bottom' && (
            <>
              <div className="absolute bottom-0 right-0 h-[26%] w-[38%] border-l border-t border-amber-400/80 bg-amber-400/20 flex items-center justify-center">
                <span className="font-mono text-[9px] font-semibold text-amber-100 bg-black/60 px-1 rounded">
                  {sz.priceDiscount}
                </span>
              </div>
              <div className="absolute left-0 top-[10%] h-[18%] w-[36%] border-r border-y border-sky-400/70 bg-sky-400/20 flex items-center justify-center">
                <span className="font-mono text-[9px] font-semibold text-sky-100 bg-black/60 px-1 rounded">
                  {sz.wishlist}
                </span>
              </div>
            </>
          )}

          {safeZoneVariant === 'vertical-sale' && (
            <>
              <div className="absolute inset-x-0 bottom-0 h-[18%] border-t border-amber-400/85 bg-amber-400/22 flex items-center justify-center">
                <span className="font-mono text-[10px] font-semibold text-amber-100 bg-black/70 px-1.5 py-0.5 rounded">
                  {sz.saleStrip}
                </span>
              </div>
              <div className="absolute left-0 top-[8%] h-[10%] w-[55%] border-r border-y border-sky-400/70 bg-sky-400/20 flex items-center justify-center">
                <span className="font-mono text-[9px] font-semibold text-sky-100 bg-black/70 px-1 rounded">
                  {sz.badgeZone}
                </span>
              </div>
            </>
          )}

          {safeZoneVariant === 'small-list' && (
            <div className="absolute inset-[6%] border border-emerald-400/70 bg-emerald-400/5 flex items-end justify-end p-0.5">
              <span className="font-mono text-[8px] text-emerald-100 bg-black/70 px-1 rounded">
                {sz.logoZone}
              </span>
            </div>
          )}

          {safeZoneVariant === 'library-cover' && (
            <div className="absolute inset-x-0 bottom-0 h-[14%] border-t border-sky-400/75 bg-sky-400/18 flex items-center justify-center">
              <span className="font-mono text-[9px] font-semibold text-sky-100 bg-black/70 px-1 rounded">
                {sz.statusBar}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
