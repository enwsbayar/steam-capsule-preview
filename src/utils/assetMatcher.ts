import {
  CapsuleSlotId,
  CapsuleSpec,
  SPEC_MAP,
  STEAM_CAPSULE_SPECS,
  UploadedAsset,
} from '../data/steamSpecs';
import { Locale, TRANSLATIONS } from '../i18n/translations';

export type ValidationSeverity = 'valid' | 'warning' | 'error' | 'empty';

export interface AssetValidation {
  severity: ValidationSeverity;
  headline: string;
  details: string[];
  aspectDiffPercent: number;
  isExact2x: boolean;
  isLegacy1x: boolean;
}

export function formatBytes(bytes: number): string {
  if (bytes <= 0) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export async function inspectImageFile(file: File): Promise<{
  url: string;
  naturalWidth: number;
  naturalHeight: number;
  hasTransparency: boolean;
}> {
  const url = URL.createObjectURL(file);
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Failed to decode image'));
    el.src = url;
  });

  let hasTransparency = false;
  if (file.type === 'image/png' || file.type === 'image/webp') {
    try {
      const sampleW = Math.min(img.naturalWidth, 128);
      const sampleH = Math.min(img.naturalHeight, 128);
      const canvas = document.createElement('canvas');
      canvas.width = sampleW;
      canvas.height = sampleH;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, sampleW, sampleH);
        const data = ctx.getImageData(0, 0, sampleW, sampleH).data;
        let transparentPixels = 0;
        const total = sampleW * sampleH;
        for (let i = 3; i < data.length; i += 4) {
          if (data[i] < 245) transparentPixels++;
        }
        hasTransparency = transparentPixels / total > 0.04;
      }
    } catch {
      hasTransparency = false;
    }
  }

  return {
    url,
    naturalWidth: img.naturalWidth,
    naturalHeight: img.naturalHeight,
    hasTransparency,
  };
}

export function autoMatchCapsuleSlot(
  width: number,
  height: number,
  fileName: string,
  hasTransparency: boolean,
  alreadyTaken: Set<CapsuleSlotId>
): CapsuleSlotId {
  const lower = fileName.toLowerCase();

  // 1. Transparent PNG -> almost certainly Library Logo unless filename explicitly points elsewhere
  if (hasTransparency && !lower.includes('header') && !lower.includes('main')) {
    if (!alreadyTaken.has('library_logo')) return 'library_logo';
  }

  // 2. Exact match on 2x high-DPI or legacy 1x dimensions
  const exactMatches = STEAM_CAPSULE_SPECS.filter(
    (s) =>
      !s.isFlexibleLogo &&
      ((s.width === width && s.height === height) ||
        (s.legacyWidth === width && s.legacyHeight === height))
  );

  if (exactMatches.length === 1) {
    return exactMatches[0].id;
  }
  if (exactMatches.length > 1) {
    if (lower.includes('library')) {
      const lib = exactMatches.find((m) => m.id === 'library_header');
      if (lib) return lib.id;
    }
    const free = exactMatches.find((m) => !alreadyTaken.has(m.id));
    return (free ?? exactMatches[0]).id;
  }

  // 3. Explicit filename keyword match
  for (const spec of STEAM_CAPSULE_SPECS) {
    if (spec.keywords.some((kw) => lower.includes(kw))) {
      return spec.id;
    }
  }

  // 4. Closest aspect ratio match (excluding optional slots unless explicitly named)
  const targetRatio = width / Math.max(height, 1);
  let bestSlot: CapsuleSlotId = 'header';
  let bestScore = Number.POSITIVE_INFINITY;

  for (const spec of STEAM_CAPSULE_SPECS) {
    if (spec.isFlexibleLogo || spec.id === 'library_header' || spec.id === 'page_background') {
      continue;
    }
    const specRatio = spec.width / spec.height;
    let diff = Math.abs(targetRatio - specRatio) / specRatio;
    if (alreadyTaken.has(spec.id)) diff += 0.12;
    if (diff < bestScore) {
      bestScore = diff;
      bestSlot = spec.id;
    }
  }

  return bestSlot;
}

export function validateAsset(
  slotId: CapsuleSlotId,
  asset?: UploadedAsset,
  locale: Locale = 'en'
): AssetValidation {
  const spec: CapsuleSpec = SPEC_MAP[slotId];
  const v = TRANSLATIONS[locale].validation;

  if (!asset) {
    return {
      severity: 'empty',
      headline: spec.required ? v.missing : v.optional,
      details: [v.recommendedSize(spec.width, spec.height)],
      aspectDiffPercent: 0,
      isExact2x: false,
      isLegacy1x: false,
    };
  }

  if (spec.isFlexibleLogo) {
    const details: string[] = [];
    let severity: ValidationSeverity = 'valid';

    if (asset.naturalWidth > spec.width || asset.naturalHeight > spec.height) {
      severity = 'warning';
      details.push(v.logoMaxSize(spec.width, spec.height, asset.naturalWidth, asset.naturalHeight));
    }
    if (!asset.hasTransparency && !asset.isSample) {
      severity = 'warning';
      details.push(v.logoNoAlpha);
    }
    if (details.length === 0) {
      details.push(v.logoOk(asset.naturalWidth, asset.naturalHeight));
    }

    return {
      severity,
      headline: severity === 'valid' ? v.steamCompliant : v.needsReview,
      details,
      aspectDiffPercent: 0,
      isExact2x: true,
      isLegacy1x: false,
    };
  }

  const isExact2x =
    asset.naturalWidth === spec.width && asset.naturalHeight === spec.height;
  const isLegacy1x =
    spec.legacyWidth === asset.naturalWidth &&
    spec.legacyHeight === asset.naturalHeight;

  const actualRatio = asset.naturalWidth / Math.max(asset.naturalHeight, 1);
  const expectedRatio = spec.width / spec.height;
  const aspectDiffPercent = Math.round(
    (Math.abs(actualRatio - expectedRatio) / expectedRatio) * 100
  );

  if (isExact2x) {
    return {
      severity: 'valid',
      headline: v.exact2x,
      details: [v.exact2xDetail(spec.width, spec.height)],
      aspectDiffPercent: 0,
      isExact2x: true,
      isLegacy1x: false,
    };
  }

  if (isLegacy1x) {
    return {
      severity: 'warning',
      headline: v.legacy1x,
      details: [
        v.legacy1xDetail1(spec.width, spec.height),
        v.legacy1xDetail2(asset.naturalWidth, asset.naturalHeight),
      ],
      aspectDiffPercent: 0,
      isExact2x: false,
      isLegacy1x: true,
    };
  }

  const details: string[] = [];
  let severity: ValidationSeverity = 'warning';

  if (aspectDiffPercent > 6) {
    severity = 'error';
    details.push(v.ratioOff(aspectDiffPercent));
  } else {
    details.push(v.ratioClose(aspectDiffPercent));
  }

  if (asset.naturalWidth < spec.width || asset.naturalHeight < spec.height) {
    details.push(
      v.lowRes(asset.naturalWidth, asset.naturalHeight, spec.width, spec.height)
    );
  } else {
    details.push(
      v.expectedSize(spec.width, spec.height, asset.naturalWidth, asset.naturalHeight)
    );
  }

  return {
    severity,
    headline: severity === 'error' ? v.ratioMismatch : v.sizeMismatch,
    details,
    aspectDiffPercent,
    isExact2x: false,
    isLegacy1x: false,
  };
}

/**
 * Exports an uploaded asset cropped/resized to the exact Steam 2x specification as PNG.
 */
export async function exportExactSpecPng(
  asset: UploadedAsset,
  spec: CapsuleSpec
): Promise<string> {
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.crossOrigin = 'anonymous';
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Could not load image for export'));
    el.src = asset.url;
  });

  const canvas = document.createElement('canvas');
  canvas.width = spec.width;
  canvas.height = spec.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (spec.isFlexibleLogo) {
    // Fit inside bounds while preserving aspect ratio and transparency
    const scale = Math.min(spec.width / img.naturalWidth, spec.height / img.naturalHeight, 1);
    const drawW = Math.round(img.naturalWidth * scale);
    const drawH = Math.round(img.naturalHeight * scale);
    canvas.width = drawW;
    canvas.height = drawH;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.clearRect(0, 0, drawW, drawH);
    ctx.drawImage(img, 0, 0, drawW, drawH);
  } else {
    // Center cover-crop to exact target dimensions
    const srcRatio = img.naturalWidth / img.naturalHeight;
    const dstRatio = spec.width / spec.height;
    let sx = 0;
    let sy = 0;
    let sw = img.naturalWidth;
    let sh = img.naturalHeight;

    if (srcRatio > dstRatio) {
      sw = img.naturalHeight * dstRatio;
      sx = (img.naturalWidth - sw) / 2;
    } else {
      sh = img.naturalWidth / dstRatio;
      sy = (img.naturalHeight - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, spec.width, spec.height);
  }

  const outName = `${spec.id}_${canvas.width}x${canvas.height}.png`;
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = outName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return outName;
}

/**
 * Generates a crisp transparent PNG data URL for the demo game's Library Logo
 * so the Library Hero + Logo placement preview works authentically out of the box.
 */
export function createDemoLogoDataUrl(title: string): string {
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 280;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
  ctx.shadowBlur = 20;
  ctx.shadowOffsetY = 6;

  const words = title.trim().toUpperCase().split(/\s+/);
  const firstLine = words.slice(0, Math.ceil(words.length / 2)).join(' ');
  const secondLine = words.slice(Math.ceil(words.length / 2)).join(' ');

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  const grad = ctx.createLinearGradient(0, 40, 520, 40);
  grad.addColorStop(0, '#f59e0b');
  grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(16, 28, 360, 5);

  if (secondLine) {
    ctx.font = '800 96px "Outfit", system-ui, sans-serif';
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(firstLine, 14, 134);

    ctx.font = '700 84px "Outfit", system-ui, sans-serif';
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(secondLine, 14, 224);
  } else {
    ctx.font = '800 108px "Outfit", system-ui, sans-serif';
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(firstLine || 'GAME TITLE', 14, 175);
  }

  return canvas.toDataURL('image/png');
}
