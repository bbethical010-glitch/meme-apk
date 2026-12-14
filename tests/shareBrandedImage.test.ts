import { describe, expect, it } from 'vitest';
import {
  computeBrandedFrameLayout,
  dataUrlToShareFile,
  BRAND_KIT,
  APP_LOGO_ASSET_PATH,
} from '../src/utils/shareBrandedImage';

describe('shareBrandedImage', () => {
  it('defines expected Meme Capsule Brand Kit palette, Anton font stack, and app logo asset', () => {
    expect(BRAND_KIT.background).toBe('#131313');
    expect(BRAND_KIT.primary).toBe('#9b30ff');
    expect(BRAND_KIT.onBackground).toBe('#e5e2e1');
    expect(BRAND_KIT.fontStack).toContain('Anton');
    expect(APP_LOGO_ASSET_PATH).toBe('/assets/meme_capsule_app_icon_design.png');
  });

  it('upscales small memes to minimum crisp width with slim header and zero footer/rails', () => {
    const layout = computeBrandedFrameLayout(320, 320);
    expect(layout.canvasWidth).toBe(720);
    expect(layout.headerHeight).toBe(Math.round(720 * 0.08));
    expect(layout.footerHeight).toBe(0);
    expect(layout.railWidth).toBe(0);
    expect(layout.memeX).toBe(0);
    expect(layout.memeWidth).toBe(720);
    expect(layout.memeHeight).toBe(720);
    expect(layout.canvasHeight).toBe(layout.headerHeight + layout.memeHeight);
  });

  it('caps large landscape images at 1080px width while preserving aspect ratio and omitting footer', () => {
    const layout = computeBrandedFrameLayout(2400, 1200);
    expect(layout.canvasWidth).toBe(1080);
    expect(layout.footerHeight).toBe(0);
    expect(Math.round(layout.memeWidth / 2)).toBe(layout.memeHeight);
  });

  it('caps extreme ultra-tall strips cleanly below 2200px total height', () => {
    const layout = computeBrandedFrameLayout(400, 4000);
    expect(layout.canvasHeight).toBeLessThanOrEqual(2200);
    expect(layout.canvasWidth).toBeGreaterThanOrEqual(540);
    expect(layout.headerHeight).toBeGreaterThan(40);
    expect(layout.footerHeight).toBe(0);
  });

  it('converts a JPEG data URL into a valid File for web navigator.share', () => {
    const sampleDataUrl = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/';
    const file = dataUrlToShareFile(sampleDataUrl, 'Spicy Drop! (v1)');
    expect(file).not.toBeNull();
    expect(file?.type).toBe('image/jpeg');
    expect(file?.name).toBe('Spicy-Drop---v1-.jpg');
    expect((file?.size ?? 0) > 0).toBe(true);
  });
});
