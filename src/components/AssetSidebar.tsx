import React, { useRef, useState } from 'react';
import {
  CheckCircle,
  Warning,
  XCircle,
  UploadSimple,
  Trash,
  Image as ImageIcon,
  Sparkle,
  Stack,
  ArrowsClockwise,
  Images,
  Plus,
} from '@phosphor-icons/react';
import {
  CapsuleSlotId,
  STEAM_CAPSULE_SPECS,
  StoreScreenshot,
  UploadedAsset,
} from '../data/steamSpecs';
import { Locale, TRANSLATIONS } from '../i18n/translations';
import { validateAsset } from '../utils/assetMatcher';

interface AssetSidebarProps {
  locale: Locale;
  assets: Partial<Record<CapsuleSlotId, UploadedAsset>>;
  screenshots: StoreScreenshot[];
  activeScreenshotIndex: number;
  selectedSlot: CapsuleSlotId | null;
  onSelectSlot: (slotId: CapsuleSlotId) => void;
  onUploadFiles: (files: FileList | File[], targetSlot?: CapsuleSlotId) => void;
  onUploadScreenshots: (files: FileList | File[]) => void;
  onSelectScreenshot: (index: number) => void;
  onRemoveScreenshot: (id: string) => void;
  onRemoveAsset: (slotId: CapsuleSlotId) => void;
  onApplySingleToAll: (file: File) => void;
  onLoadDemo: () => void;
  onClearAll: () => void;
  recentToast: string | null;
}

export const AssetSidebar: React.FC<AssetSidebarProps> = ({
  locale,
  assets,
  screenshots,
  activeScreenshotIndex,
  selectedSlot,
  onSelectSlot,
  onUploadFiles,
  onUploadScreenshots,
  onSelectScreenshot,
  onRemoveScreenshot,
  onRemoveAsset,
  onApplySingleToAll,
  onLoadDemo,
  onClearAll,
  recentToast,
}) => {
  const [isDraggingGlobal, setIsDraggingGlobal] = useState(false);
  const [isDraggingScreenshots, setIsDraggingScreenshots] = useState(false);
  const [dragOverSlot, setDragOverSlot] = useState<CapsuleSlotId | null>(null);
  const batchInputRef = useRef<HTMLInputElement>(null);
  const quickAllInputRef = useRef<HTMLInputElement>(null);
  const screenshotInputRef = useRef<HTMLInputElement>(null);
  const slotInputRefs = useRef<Partial<Record<CapsuleSlotId, HTMLInputElement | null>>>({});

  const t = TRANSLATIONS[locale].sidebar;

  const uploadedCount = Object.keys(assets).length;
  const requiredSpecs = STEAM_CAPSULE_SPECS.filter((s) => s.required);
  const requiredUploaded = requiredSpecs.filter((s) => Boolean(assets[s.id])).length;

  const storeSpecs = STEAM_CAPSULE_SPECS.filter((s) => s.category === 'store');
  const librarySpecs = STEAM_CAPSULE_SPECS.filter((s) => s.category === 'library');

  const handleGlobalDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingGlobal(false);
    if (e.dataTransfer.files?.length) {
      onUploadFiles(e.dataTransfer.files);
    }
  };

  const renderSlotRow = (spec: (typeof STEAM_CAPSULE_SPECS)[number]) => {
    const asset = assets[spec.id];
    const validation = validateAsset(spec.id, asset, locale);
    const isSelected = selectedSlot === spec.id;
    const isDragOver = dragOverSlot === spec.id;

    return (
      <div
        key={spec.id}
        onClick={() => onSelectSlot(spec.id)}
        onDragOver={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setDragOverSlot(spec.id);
        }}
        onDragLeave={() => setDragOverSlot(null)}
        onDrop={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setDragOverSlot(null);
          if (e.dataTransfer.files?.length) {
            onUploadFiles(e.dataTransfer.files, spec.id);
          }
        }}
        className={`group relative rounded-lg border p-2.5 transition-all cursor-pointer ${
          isDragOver
            ? 'border-[#38bdf8] bg-[#38bdf8]/12'
            : isSelected
            ? 'border-[#38bdf8]/70 bg-[#1a222d]'
            : 'border-[#232b36] bg-[#141921] hover:border-[#344052] hover:bg-[#171d26]'
        }`}
      >
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          ref={(el) => {
            slotInputRefs.current[spec.id] = el;
          }}
          onChange={(e) => {
            if (e.target.files?.length) {
              onUploadFiles(e.target.files, spec.id);
              e.target.value = '';
            }
          }}
        />

        <div className="flex items-center gap-2.5">
          {/* Thumbnail preview box */}
          <div
            className={`relative h-11 w-16 shrink-0 overflow-hidden rounded border border-[#2a3442] flex items-center justify-center ${
              spec.isFlexibleLogo ? 'checkerboard-dark' : 'bg-[#0d1117]'
            }`}
          >
            {asset ? (
              <img
                src={asset.url}
                alt={spec.name}
                className={`h-full w-full ${
                  spec.isFlexibleLogo ? 'object-contain p-1' : 'object-cover'
                }`}
              />
            ) : (
              <ImageIcon size={18} className="text-[#4a5768]" weight="regular" />
            )}
          </div>

          {/* Labels & dimensions */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="truncate text-[13px] font-medium text-[#e6edf5]">
                  {spec.name}
                </span>
                {!spec.required && (
                  <span className="shrink-0 rounded bg-[#1d2532] px-1 py-0.2 text-[9px] text-[#73849b]">
                    {t.optionalTag}
                  </span>
                )}
              </div>
              {validation.severity === 'valid' && (
                <CheckCircle size={15} weight="fill" className="shrink-0 text-emerald-400" />
              )}
              {validation.severity === 'warning' && (
                <Warning size={15} weight="fill" className="shrink-0 text-amber-400" />
              )}
              {validation.severity === 'error' && (
                <XCircle size={15} weight="fill" className="shrink-0 text-rose-400" />
              )}
            </div>

            <div className="mt-0.5 flex items-center gap-1.5 text-[11px] font-mono text-[#7f8ea3]">
              <span>
                {spec.width}×{spec.height}
              </span>
              {asset && (
                <>
                  <span className="text-[#414e61]">•</span>
                  <span
                    className={
                      validation.severity === 'valid'
                        ? 'text-emerald-400/90'
                        : validation.severity === 'warning'
                        ? 'text-amber-300/90'
                        : 'text-rose-300/90'
                    }
                  >
                    {asset.naturalWidth}×{asset.naturalHeight}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Quick slot actions */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              title={t.uploadSlotTitle}
              onClick={(e) => {
                e.stopPropagation();
                slotInputRefs.current[spec.id]?.click();
              }}
              className="rounded p-1.5 text-[#8c9bb0] hover:bg-[#242e3c] hover:text-white transition-colors"
            >
              {asset ? <ArrowsClockwise size={14} /> : <UploadSimple size={14} />}
            </button>
            {asset && (
              <button
                type="button"
                title={t.removeAssetTitle}
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveAsset(spec.id);
                }}
                className="rounded p-1.5 text-[#8c9bb0] hover:bg-rose-500/15 hover:text-rose-300 transition-colors"
              >
                <Trash size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Inline warning/error note */}
        {asset && validation.severity !== 'valid' && (
          <div
            className={`mt-2 rounded px-2 py-1 text-[11px] leading-snug ${
              validation.severity === 'error'
                ? 'bg-rose-500/10 text-rose-200/90 border border-rose-500/20'
                : 'bg-amber-500/10 text-amber-200/90 border border-amber-500/20'
            }`}
          >
            {validation.headline}: {validation.details[0]}
          </div>
        )}
      </div>
    );
  };

  return (
    <aside className="flex h-full w-full lg:w-[332px] shrink-0 flex-col border-r border-[#212834] bg-[#10141b]">
      {/* Batch Dropzone */}
      <div className="border-b border-[#212834] p-3.5">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDraggingGlobal(true);
          }}
          onDragLeave={() => setIsDraggingGlobal(false)}
          onDrop={handleGlobalDrop}
          onClick={() => batchInputRef.current?.click()}
          className={`rounded-xl border border-dashed p-3.5 text-center transition-all cursor-pointer ${
            isDraggingGlobal
              ? 'border-[#38bdf8] bg-[#38bdf8]/12 scale-[0.99]'
              : 'border-[#2f3a4a] bg-[#141a23] hover:border-[#38bdf8]/60 hover:bg-[#17202b]'
          }`}
        >
          <input
            ref={batchInputRef}
            type="file"
            multiple
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.length) {
                onUploadFiles(e.target.files);
                e.target.value = '';
              }
            }}
          />
          <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-[#38bdf8]/12 text-[#38bdf8]">
            <UploadSimple size={19} weight="bold" />
          </div>
          <p className="text-[13px] font-medium text-[#edf2f7]">{t.dropTitle}</p>
          <p className="mt-0.5 text-[11px] text-[#7f8ea3]">{t.dropSubtitle}</p>
        </div>

        {/* Quick actions row */}
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          <input
            ref={quickAllInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                onApplySingleToAll(file);
                e.target.value = '';
              }
            }}
          />
          <button
            type="button"
            onClick={() => quickAllInputRef.current?.click()}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-[#293342] bg-[#161c26] px-2.5 py-2 text-[11.5px] font-medium text-[#d1dce8] hover:border-[#38bdf8]/50 hover:text-white active:scale-[0.98] transition-all"
          >
            <Stack size={14} className="text-[#38bdf8] shrink-0" />
            <span className="truncate">{t.trySingleImage}</span>
          </button>

          {uploadedCount > 0 ? (
            <button
              type="button"
              onClick={onClearAll}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-[#293342] bg-[#161c26] px-2.5 py-2 text-[11.5px] font-medium text-[#b5c2d1] hover:border-rose-500/40 hover:text-rose-200 active:scale-[0.98] transition-all"
            >
              <Trash size={14} className="shrink-0" />
              <span>{t.clearAll}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onLoadDemo}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-2.5 py-2 text-[11.5px] font-medium text-[#7dd3fc] hover:bg-[#38bdf8]/18 active:scale-[0.98] transition-all"
            >
              <Sparkle size={14} weight="fill" className="shrink-0" />
              <span>{t.loadDemo}</span>
            </button>
          )}
        </div>

        {recentToast && (
          <div className="mt-2.5 rounded-lg border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-2.5 py-1.5 text-[11px] text-[#bae6fd]">
            {recentToast}
          </div>
        )}
      </div>

      {/* Progress summary */}
      <div className="flex items-center justify-between border-b border-[#212834] px-3.5 py-2.5 text-[12px]">
        <span className="text-[#8b9bb0]">{t.requiredAssets}</span>
        <span className="font-mono font-medium text-[#e6edf5]">
          {requiredUploaded}/{requiredSpecs.length}
        </span>
      </div>

      {/* Slot list + Store Screenshots */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        <div>
          <div className="mb-2 flex items-center justify-between px-0.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6e7e94]">
              {t.storeCapsules}
            </span>
            <span className="text-[11px] font-mono text-[#5b697d]">2x High-DPI</span>
          </div>
          <div className="space-y-1.5">{storeSpecs.map(renderSlotRow)}</div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between px-0.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6e7e94]">
              {t.libraryAssets}
            </span>
            <span className="text-[11px] font-mono text-[#5b697d]">Steam Client</span>
          </div>
          <div className="space-y-1.5">{librarySpecs.map(renderSlotRow)}</div>
        </div>

        {/* Store Page Screenshots Manager */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDraggingScreenshots(true);
          }}
          onDragLeave={() => setIsDraggingScreenshots(false)}
          onDrop={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDraggingScreenshots(false);
            if (e.dataTransfer.files?.length) {
              onUploadScreenshots(e.dataTransfer.files);
            }
          }}
          className={`rounded-xl border p-2.5 transition-colors ${
            isDraggingScreenshots
              ? 'border-[#38bdf8] bg-[#38bdf8]/12'
              : 'border-[#232b36] bg-[#131820]'
          }`}
        >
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

          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#6e7e94]">
              <Images size={13} className="text-[#38bdf8]" />
              {t.storeScreenshots}
              <span className="font-mono text-[#9bb0c9]">({screenshots.length})</span>
            </span>
            <button
              type="button"
              onClick={() => screenshotInputRef.current?.click()}
              className="inline-flex items-center gap-1 rounded border border-[#2c384a] bg-[#18212d] px-2 py-0.5 text-[10.5px] font-medium text-[#b8cce0] hover:border-[#38bdf8]/60 hover:text-white transition-colors"
            >
              <Plus size={11} weight="bold" />
              {t.addScreenshots}
            </button>
          </div>

          {screenshots.length > 0 ? (
            <div className="grid grid-cols-3 gap-1.5">
              {screenshots.map((shot, idx) => (
                <div
                  key={shot.id}
                  onClick={() => onSelectScreenshot(idx)}
                  className={`group relative aspect-video overflow-hidden rounded border cursor-pointer bg-[#0d1117] ${
                    activeScreenshotIndex === idx
                      ? 'border-[#38bdf8] ring-1 ring-[#38bdf8]/60'
                      : 'border-[#263140] hover:border-[#4b5f78]'
                  }`}
                >
                  <img
                    src={shot.url}
                    alt={shot.fileName}
                    style={{ objectPosition: shot.objectPosition ?? 'center' }}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-0.5 left-0.5 rounded bg-black/70 px-1 font-mono text-[9px] text-white/90">
                    {idx + 1}
                  </span>
                  <button
                    type="button"
                    title={t.removeScreenshotTitle}
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveScreenshot(shot.id);
                    }}
                    className="absolute right-0.5 top-0.5 hidden group-hover:flex h-4 w-4 items-center justify-center rounded bg-black/75 text-rose-300 hover:bg-rose-600 hover:text-white"
                  >
                    <Trash size={10} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded border border-dashed border-[#2b3646] py-3 text-center text-[11px] text-[#6d7f96]">
              {t.screenshotsEmpty}
            </div>
          )}

          <p className="mt-2 text-[10.5px] leading-snug text-[#687a91]">{t.screenshotsHint}</p>
        </div>
      </div>
    </aside>
  );
};
