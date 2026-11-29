import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle,
  Warning,
  XCircle,
  UploadSimple,
  ArrowsLeftRight,
  Trash,
  ShieldCheck,
  DownloadSimple,
} from '@phosphor-icons/react';
import {
  CapsuleSlotId,
  GameMetadata,
  SPEC_MAP,
  STEAM_CAPSULE_SPECS,
  UploadedAsset,
  VisualFilterMode,
} from '../../data/steamSpecs';
import { Locale, TRANSLATIONS } from '../../i18n/translations';
import {
  exportExactSpecPng,
  formatBytes,
  inspectImageFile,
  validateAsset,
} from '../../utils/assetMatcher';
import { getVisualFilterStyle } from '../CapsuleMedia';

interface CompareAndSpecViewProps {
  locale: Locale;
  assets: Partial<Record<CapsuleSlotId, UploadedAsset>>;
  metadata: GameMetadata;
  visualFilter: VisualFilterMode;
  onRequestUpload: (slotId: CapsuleSlotId) => void;
  onExportSuccess: (fileName: string) => void;
}

const COMPARE_SLOTS: CapsuleSlotId[] = [
  'small',
  'header',
  'main',
  'vertical',
  'library_capsule',
];

export const CompareAndSpecView: React.FC<CompareAndSpecViewProps> = ({
  locale,
  assets,
  metadata,
  visualFilter,
  onRequestUpload,
  onExportSuccess,
}) => {
  const [compareSlot, setCompareSlot] = useState<CapsuleSlotId>('small');
  const [variantB, setVariantB] = useState<{
    url: string;
    name: string;
    w: number;
    h: number;
  } | null>(null);
  const [activeToggle, setActiveToggle] = useState<'A' | 'B'>('A');
  const variantBInputRef = useRef<HTMLInputElement>(null);

  const t = TRANSLATIONS[locale].compareView;
  const variantA = assets[compareSlot];
  const activeSpec = SPEC_MAP[compareSlot];

  // Keyboard A/B rapid flicker when both variants exist
  useEffect(() => {
    if (!variantA || !variantB) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.key === 'a' || e.key === 'A') setActiveToggle('A');
      if (e.key === 'b' || e.key === 'B') setActiveToggle('B');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [variantA, variantB]);

  const handleUploadVariantB = async (file: File) => {
    const info = await inspectImageFile(file);
    if (variantB?.url) URL.revokeObjectURL(variantB.url);
    setVariantB({
      url: info.url,
      name: file.name,
      w: info.naturalWidth,
      h: info.naturalHeight,
    });
    setActiveToggle('B');
  };

  const requiredSpecs = STEAM_CAPSULE_SPECS.filter((s) => s.required);
  const readyCount = requiredSpecs.filter(
    (s) => validateAsset(s.id, assets[s.id], locale).severity === 'valid'
  ).length;

  return (
    <div className="space-y-6">
      {/* Section 1: A/B Variant Comparison Lab */}
      <div className="rounded-xl border border-[#243447] bg-[#131922] p-5 shadow-xl">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 text-[15px] font-semibold text-white">
              <ArrowsLeftRight size={18} className="text-[#38bdf8]" />
              {t.abHeading}
            </h3>
            <p className="mt-0.5 text-[12px] text-[#8a9cb3]">{t.abSubtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {COMPARE_SLOTS.map((slotId) => (
              <button
                key={slotId}
                type="button"
                onClick={() => setCompareSlot(slotId)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  compareSlot === slotId
                    ? 'bg-[#38bdf8]/20 text-[#7dd3fc] border border-[#38bdf8]/50'
                    : 'bg-[#1a222e] text-[#8f9fb5] border border-[#263142] hover:text-white'
                }`}
              >
                {SPEC_MAP[slotId].name}
              </button>
            ))}
          </div>
        </div>

        {/* Side-by-side comparison grid */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Variant A */}
          <div className="rounded-lg border border-[#253142] bg-[#0f151d] p-3.5">
            <div className="mb-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="rounded bg-[#38bdf8]/20 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#7dd3fc]">
                  {t.variantA}
                </span>
                <span className="text-[12px] text-[#b4c4d8] truncate max-w-[180px]">
                  {variantA ? variantA.fileName : t.notUploaded}
                </span>
              </div>
              {variantA && (
                <span className="font-mono text-[11px] text-[#7b8fa6]">
                  {variantA.naturalWidth}×{variantA.naturalHeight}
                </span>
              )}
            </div>

            <div
              className="mx-auto overflow-hidden rounded bg-[#1b2838] p-4 flex items-center justify-center"
              style={getVisualFilterStyle(visualFilter)}
            >
              {variantA ? (
                <img
                  src={variantA.url}
                  alt="Variant A"
                  style={{ aspectRatio: `${activeSpec.width} / ${activeSpec.height}` }}
                  className="max-h-[260px] w-full object-cover shadow-lg"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => onRequestUpload(compareSlot)}
                  className="flex h-40 w-full flex-col items-center justify-center gap-1.5 rounded border border-dashed border-[#34465c] text-[12px] text-[#7f96b0] hover:border-[#38bdf8] hover:text-white"
                >
                  <UploadSimple size={20} />
                  <span>{t.uploadVariantA(activeSpec.name)}</span>
                </button>
              )}
            </div>
          </div>

          {/* Variant B */}
          <div className="rounded-lg border border-[#253142] bg-[#0f151d] p-3.5">
            <div className="mb-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="rounded bg-amber-500/20 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-300">
                  {t.variantB}
                </span>
                <span className="text-[12px] text-[#b4c4d8] truncate max-w-[160px]">
                  {variantB ? variantB.name : t.uploadAltPrompt}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {variantB && (
                  <>
                    <span className="font-mono text-[11px] text-[#7b8fa6]">
                      {variantB.w}×{variantB.h}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        URL.revokeObjectURL(variantB.url);
                        setVariantB(null);
                        setActiveToggle('A');
                      }}
                      className="rounded p-1 text-[#8495ab] hover:bg-rose-500/15 hover:text-rose-300"
                    >
                      <Trash size={14} />
                    </button>
                  </>
                )}
              </div>
            </div>

            <input
              ref={variantBInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  void handleUploadVariantB(file);
                  e.target.value = '';
                }
              }}
            />

            <div
              className="mx-auto overflow-hidden rounded bg-[#1b2838] p-4 flex items-center justify-center"
              style={getVisualFilterStyle(visualFilter)}
            >
              {variantB ? (
                <img
                  src={variantB.url}
                  alt="Variant B"
                  onClick={() => variantBInputRef.current?.click()}
                  title={t.replaceTitle}
                  style={{ aspectRatio: `${activeSpec.width} / ${activeSpec.height}` }}
                  className="max-h-[260px] w-full object-cover shadow-lg cursor-pointer"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => variantBInputRef.current?.click()}
                  className="flex h-40 w-full flex-col items-center justify-center gap-1.5 rounded border border-dashed border-[#34465c] text-[12px] text-[#7f96b0] hover:border-amber-400 hover:text-amber-200 transition-colors"
                >
                  <UploadSimple size={20} />
                  <span>{t.uploadVariantB}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Rapid A/B Flicker Toggle in Steam Context */}
        {variantA && variantB && (
          <div className="mt-4 rounded-lg border border-[#263547] bg-[#16202d] p-4 font-steam">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[12px] font-medium text-[#dce8f5]">{t.flickerHeading}</div>
                <div className="text-[10.5px] text-[#7c92a8]">{t.swapHint}</div>
              </div>
              <div className="inline-flex rounded-md border border-[#2c4057] bg-[#0e1621] p-0.5">
                <button
                  type="button"
                  onClick={() => setActiveToggle('A')}
                  className={`rounded px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    activeToggle === 'A'
                      ? 'bg-[#38bdf8] text-[#0b1017]'
                      : 'text-[#8ea3bc] hover:text-white'
                  }`}
                >
                  {t.variantA}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveToggle('B')}
                  className={`rounded px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    activeToggle === 'B'
                      ? 'bg-amber-400 text-[#0b1017]'
                      : 'text-[#8ea3bc] hover:text-white'
                  }`}
                >
                  {t.variantB}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 bg-[#101924] p-3">
              <div
                className="w-[231px] shrink-0 overflow-hidden bg-[#0a1018]"
                style={getVisualFilterStyle(visualFilter)}
              >
                <img
                  src={activeToggle === 'A' ? variantA.url : variantB.url}
                  alt="Active A/B"
                  style={{ aspectRatio: `${activeSpec.width} / ${activeSpec.height}` }}
                  className="w-full object-cover"
                />
              </div>
              <div>
                <div className="text-[15px] font-medium text-white">{metadata.title}</div>
                <div className="mt-1 text-[12px] text-[#8f98a0]">
                  {t.activePreview}{' '}
                  <strong className={activeToggle === 'A' ? 'text-[#7dd3fc]' : 'text-amber-300'}>
                    {activeToggle === 'A' ? t.variantA : t.variantB}
                  </strong>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  {metadata.discountPercent > 0 && (
                    <span className="bg-[#4c6b22] px-1.5 py-0.5 text-[12px] font-bold text-[#beee11]">
                      -{metadata.discountPercent}%
                    </span>
                  )}
                  <span className="text-[13px] text-[#acdbf5]">{metadata.price}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Section 2: Full Steamworks Spec & Guidelines Audit */}
      <div className="rounded-xl border border-[#243447] bg-[#131922] p-5 shadow-xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="flex items-center gap-2 text-[15px] font-semibold text-white">
              <ShieldCheck size={18} className="text-emerald-400" />
              {t.auditHeading}
            </h3>
            <p className="mt-0.5 text-[12px] text-[#8a9cb3]">{t.auditSubtitle}</p>
          </div>
          <div className="rounded-lg border border-[#263345] bg-[#0f151e] px-3 py-1.5 font-mono text-[11.5px] text-[#d5e0ec]">
            <span className="text-[#7c90a8]">{t.readinessScore}: </span>
            <span className={readyCount === requiredSpecs.length ? 'text-emerald-400 font-semibold' : 'text-amber-300 font-semibold'}>
              {readyCount}/{requiredSpecs.length}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {STEAM_CAPSULE_SPECS.map((spec) => {
            const asset = assets[spec.id];
            const val = validateAsset(spec.id, asset, locale);

            return (
              <div
                key={spec.id}
                className="flex flex-col justify-between rounded-lg border border-[#232d3c] bg-[#0f141c] p-3.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] font-semibold text-white">{spec.name}</span>
                      <span className="rounded bg-[#1a222f] px-1.5 py-0.5 text-[10px] text-[#8a9cb3]">
                        {spec.required ? t.requiredBadge : t.optionalBadge}
                      </span>
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#7c8fa6]">{spec.usage[locale]}</div>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium ${
                      val.severity === 'valid'
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : val.severity === 'warning'
                        ? 'bg-amber-500/15 text-amber-300'
                        : val.severity === 'error'
                        ? 'bg-rose-500/15 text-rose-300'
                        : 'bg-[#1b2330] text-[#7f91a8]'
                    }`}
                  >
                    {val.severity === 'valid' && <CheckCircle size={13} weight="fill" />}
                    {val.severity === 'warning' && <Warning size={13} weight="fill" />}
                    {val.severity === 'error' && <XCircle size={13} weight="fill" />}
                    {val.headline}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#1d2633] pt-2.5 text-[11px]">
                  <div className="font-mono text-[#90a4bc]">
                    {t.targetLabel}{' '}
                    <span className="text-[#dce6f2]">
                      {spec.width}×{spec.height}
                    </span>
                    {asset && (
                      <>
                        {' · '}
                        {t.yoursLabel}{' '}
                        <span className="text-[#7dd3fc]">
                          {asset.naturalWidth}×{asset.naturalHeight}
                        </span>
                        {asset.fileSize > 0 && ` (${formatBytes(asset.fileSize)})`}
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-2.5">
                    {asset && (
                      <button
                        type="button"
                        onClick={async () => {
                          const fileName = await exportExactSpecPng(asset, spec);
                          onExportSuccess(fileName);
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#9fb6cf] hover:text-white transition-colors"
                      >
                        <DownloadSimple size={13} />
                        {t.exportPngBtn}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onRequestUpload(spec.id)}
                      className="text-[11px] font-medium text-[#38bdf8] hover:underline"
                    >
                      {asset ? t.replaceBtn : t.uploadBtn}
                    </button>
                  </div>
                </div>

                <p className="mt-2 text-[11px] leading-relaxed text-[#76889e]">
                  {spec.tip[locale]}
                </p>
              </div>
            );
          })}
        </div>

        {/* Valve Strict Capsule Rules Box */}
        <div className="mt-4 rounded-lg border border-amber-500/25 bg-amber-500/8 p-3.5 text-[12px] text-amber-100/90">
          <div className="font-semibold text-amber-200">{t.valveRulesHeading}</div>
          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[11px] text-amber-100/80">
            <li>{t.valveRule1}</li>
            <li>{t.valveRule2}</li>
            <li>{t.valveRule3}</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
