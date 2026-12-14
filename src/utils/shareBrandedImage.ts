import { Capacitor } from '@capacitor/core';
import { fetchNativeImageDataUrl } from './nativeImage';

export const BRAND_KIT = {
  background: '#131313',
  surface: '#1c1b1b',
  primary: '#9b30ff',
  primaryLight: '#dcb8ff',
  secondary: '#f4c300',
  tertiary: '#dd0061',
  onBackground: '#e5e2e1',
  outlineVariant: '#4d4355',
  black: '#000000',
  white: '#ffffff',
  fontStack: `'Anton', 'Impact', 'Arial Narrow', 'Roboto Condensed', sans-serif`,
} as const;

export const APP_LOGO_ASSET_PATH = '/assets/meme_capsule_app_icon_design.png';

export interface BrandedFrameLayout {
  canvasWidth: number;
  canvasHeight: number;
  headerHeight: number;
  footerHeight: number;
  railWidth: number;
  memeX: number;
  memeY: number;
  memeWidth: number;
  memeHeight: number;
}

const MIN_FRAME_WIDTH = 720;
const MAX_FRAME_WIDTH = 1080;
const MAX_FRAME_HEIGHT = 2200;

let cachedLogoImage: HTMLImageElement | null = null;

export function computeBrandedFrameLayout(srcWidth: number, srcHeight: number): BrandedFrameLayout {
  const safeSrcW = Math.max(1, Math.round(srcWidth || 720));
  const safeSrcH = Math.max(1, Math.round(srcHeight || 720));

  let canvasWidth = Math.max(MIN_FRAME_WIDTH, Math.min(MAX_FRAME_WIDTH, safeSrcW));
  let headerHeight = Math.round(canvasWidth * 0.08);
  const footerHeight = 0;
  const railWidth = 0;
  let memeWidth = canvasWidth;
  let memeHeight = Math.max(120, Math.round(safeSrcH * (memeWidth / safeSrcW)));

  if (headerHeight + memeHeight > MAX_FRAME_HEIGHT) {
    const scale = MAX_FRAME_HEIGHT / (headerHeight + memeHeight);
    canvasWidth = Math.max(540, Math.round(canvasWidth * scale));
    headerHeight = Math.round(canvasWidth * 0.08);
    memeWidth = canvasWidth;
    const maxMemeH = Math.max(180, MAX_FRAME_HEIGHT - headerHeight);
    memeHeight = Math.min(maxMemeH, Math.max(120, Math.round(safeSrcH * (memeWidth / safeSrcW))));
  }

  return {
    canvasWidth,
    canvasHeight: headerHeight + memeHeight,
    headerHeight,
    footerHeight,
    railWidth,
    memeX: 0,
    memeY: headerHeight,
    memeWidth,
    memeHeight,
  };
}

async function ensureBrandFontReady(timeoutMs = 1200): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) return;
  try {
    await Promise.race([
      Promise.all([
        document.fonts.ready,
        document.fonts.load('400 32px Anton').catch(() => []),
      ]),
      new Promise<void>((resolve) => setTimeout(resolve, timeoutMs)),
    ]);
  } catch {
    // Graceful fallback to condensed sans stack
  }
}

function loadImageElement(src: string, useCorsAnonymous: boolean, timeoutMs = 4500): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    let settled = false;

    const finish = (result: HTMLImageElement | null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(result);
    };

    const timer = setTimeout(() => finish(null), timeoutMs);
    if (useCorsAnonymous && !src.startsWith('data:') && !src.startsWith('blob:') && !src.startsWith('/')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        finish(img);
      } else {
        finish(null);
      }
    };
    img.onerror = () => finish(null);
    img.src = src;
  });
}

async function resolveBrandLogoImage(): Promise<HTMLImageElement | null> {
  if (cachedLogoImage && cachedLogoImage.naturalWidth > 0) {
    return cachedLogoImage;
  }
  const candidates = [APP_LOGO_ASSET_PATH, `.${APP_LOGO_ASSET_PATH}`];
  for (const src of candidates) {
    const loaded = await loadImageElement(src, false, 2000);
    if (loaded) {
      cachedLogoImage = loaded;
      return loaded;
    }
  }
  return null;
}

async function resolveDrawableImage(url: string): Promise<HTMLImageElement | null> {
  if (!url) return null;

  if (url.startsWith('data:') || url.startsWith('blob:')) {
    return loadImageElement(url, false);
  }

  if (Capacitor.isNativePlatform()) {
    const nativeDataUrl = await Promise.race([
      fetchNativeImageDataUrl(url),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 4500)),
    ]);
    if (nativeDataUrl) {
      const nativeImg = await loadImageElement(nativeDataUrl, false);
      if (nativeImg) return nativeImg;
    }
  }

  return loadImageElement(url, true);
}

function setLetterSpacingIfSupported(ctx: CanvasRenderingContext2D, spacing: string) {
  const anyCtx = ctx as unknown as { letterSpacing?: string };
  if ('letterSpacing' in anyCtx) {
    try {
      anyCtx.letterSpacing = spacing;
    } catch {
      // Ignore on runtimes without canvas letterSpacing support
    }
  }
}

export function paintBrandedMemeOnCanvas(
  canvas: HTMLCanvasElement,
  sourceImage: HTMLImageElement | HTMLCanvasElement,
  logoImage: HTMLImageElement | HTMLCanvasElement | null = null
): void {
  const srcW = sourceImage instanceof HTMLImageElement ? sourceImage.naturalWidth : sourceImage.width;
  const srcH = sourceImage instanceof HTMLImageElement ? sourceImage.naturalHeight : sourceImage.height;
  const layout = computeBrandedFrameLayout(srcW, srcH);

  canvas.width = layout.canvasWidth;
  canvas.height = layout.canvasHeight;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize 2D canvas context');
  }

  const { canvasWidth: W, canvasHeight: H, headerHeight, memeX, memeY, memeWidth, memeHeight } = layout;

  // 1. Matte dark Brand Kit backdrop + full-bleed meme image (no footer, no loud borders)
  ctx.fillStyle = BRAND_KIT.background;
  ctx.fillRect(0, 0, W, H);

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(sourceImage, memeX, memeY, memeWidth, memeHeight);

  // 2. Slim subtle Brand Kit Header (no drop shadows, no flashy banners)
  ctx.fillStyle = BRAND_KIT.background;
  ctx.fillRect(0, 0, W, headerHeight);

  // Subtle 2px purple-tinted hairline divider at bottom of header
  const dividerH = Math.max(2, Math.round(W * 0.0025));
  ctx.fillStyle = 'rgba(155, 48, 255, 0.55)';
  ctx.fillRect(0, headerHeight - dividerH, W, dividerH);

  // Centered lockup: [App Logo] + MEME CAPSULE
  const headerCenterY = (headerHeight - dividerH) / 2;
  const fontSize = Math.round(headerHeight * 0.44);
  const logoSize = Math.round(headerHeight * 0.62);
  const gap = Math.round(W * 0.015);
  const titleText = 'MEME CAPSULE';

  ctx.font = `400 ${fontSize}px ${BRAND_KIT.fontStack}`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  setLetterSpacingIfSupported(ctx, `${Math.max(1, Math.round(W * 0.0015))}px`);

  const titleWidth = ctx.measureText(titleText).width;
  const hasLogo = Boolean(logoImage);
  const lockupWidth = hasLogo ? logoSize + gap + titleWidth : titleWidth;
  const lockupStartX = Math.max(Math.round(W * 0.03), (W - lockupWidth) / 2);

  if (logoImage) {
    const logoX = lockupStartX;
    const logoY = headerCenterY - logoSize / 2;
    const cornerRadius = Math.max(4, Math.round(logoSize * 0.22));

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(logoX, logoY, logoSize, logoSize, cornerRadius);
    ctx.clip();
    ctx.drawImage(logoImage, logoX, logoY, logoSize, logoSize);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(logoX, logoY, logoSize, logoSize, cornerRadius);
    ctx.lineWidth = Math.max(1, Math.round(W * 0.0015));
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.stroke();
    ctx.restore();
  }

  const titleX = hasLogo ? lockupStartX + logoSize + gap : lockupStartX;
  ctx.fillStyle = BRAND_KIT.onBackground;
  ctx.fillText(titleText, titleX, headerCenterY + 1);
}

export async function composeBrandedMemeDataUrl(imageUrl: string): Promise<string | null> {
  if (typeof document === 'undefined' || !imageUrl) return null;
  try {
    await ensureBrandFontReady();
    const [img, logoImg] = await Promise.all([
      resolveDrawableImage(imageUrl),
      resolveBrandLogoImage(),
    ]);
    if (!img) return null;

    const canvas = document.createElement('canvas');
    paintBrandedMemeOnCanvas(canvas, img, logoImg);
    return canvas.toDataURL('image/jpeg', 0.9);
  } catch (err) {
    console.warn('Branded meme composition failed, falling back cleanly:', err);
    return null;
  }
}

export function dataUrlToShareFile(dataUrl: string, baseFileName = 'meme-capsule-drop'): File | null {
  try {
    const commaIdx = dataUrl.indexOf(',');
    if (commaIdx <= 0) return null;
    const header = dataUrl.slice(0, commaIdx);
    const base64 = dataUrl.slice(commaIdx + 1);
    const mimeMatch = header.match(/data:([^;]+);base64/i);
    const mime = mimeMatch ? mimeMatch[1] : 'image/jpeg';
    const ext = mime.includes('png') ? 'png' : 'jpg';
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const cleanName = baseFileName.replace(/[^A-Za-z0-9._-]/g, '-').replace(/\.[^.]+$/, '') || 'meme-capsule-drop';
    return new File([bytes], `${cleanName}.${ext}`, { type: mime });
  } catch {
    return null;
  }
}
