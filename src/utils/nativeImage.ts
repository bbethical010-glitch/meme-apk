import { Capacitor, CapacitorHttp } from '@capacitor/core';
import { memeDimensionCache } from './dimensions';

export const verifyDataUrlLoads = (dataUrl: string): Promise<boolean> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        memeDimensionCache.set(dataUrl, { width: img.naturalWidth, height: img.naturalHeight });
        resolve(true);
      } else {
        resolve(false);
      }
    };
    img.onerror = () => resolve(false);
    img.src = dataUrl;
  });
};

const inferMimeFromUrl = (url: string): string => {
  const cleanPath = url.toLowerCase().split('?')[0].split('#')[0];
  if (cleanPath.endsWith('.webp')) return 'image/webp';
  if (cleanPath.endsWith('.png')) return 'image/png';
  if (cleanPath.endsWith('.gif')) return 'image/gif';
  return 'image/jpeg';
};

const fetchNativeBase64Payload = async (
  url: string
): Promise<{ base64: string; mime: string } | null> => {
  if (!Capacitor.isNativePlatform() || !url.startsWith('https://')) return null;
  try {
    const response = await CapacitorHttp.get({
      url,
      responseType: 'blob',
      headers: { Accept: 'image/*,*/*;q=0.8' },
      connectTimeout: 10000,
      readTimeout: 12000,
    });
    if (response.status < 200 || response.status >= 300 || typeof response.data !== 'string' || response.data.length < 64) {
      return null;
    }

    const headers = response.headers || {};
    const contentTypeKey = Object.keys(headers).find((k) => k.toLowerCase() === 'content-type');
    const rawMime = contentTypeKey ? String(headers[contentTypeKey]).split(';')[0].trim().toLowerCase() : '';
    const isBinaryMime =
      !rawMime ||
      rawMime.startsWith('image/') ||
      rawMime === 'application/octet-stream' ||
      rawMime === 'binary/octet-stream';
    if (!isBinaryMime) {
      return null;
    }

    const mime = rawMime && rawMime.startsWith('image/') ? rawMime : inferMimeFromUrl(url);
    // Android Base64.DEFAULT inserts line breaks every 76 chars; strip whitespace before building data URIs
    const base64 = response.data.replace(/\s+/g, '');
    return { base64, mime };
  } catch {
    return null;
  }
};

export const fetchNativeImageDataUrl = async (url: string): Promise<string | null> => {
  const payload = await fetchNativeBase64Payload(url);
  if (!payload) return null;
  const dataUrl = payload.base64.startsWith('data:')
    ? payload.base64
    : `data:${payload.mime};base64,${payload.base64}`;
  const valid = await verifyDataUrlLoads(dataUrl);
  return valid ? dataUrl : null;
};

export const fetchNativeImageBlob = async (url: string): Promise<Blob | null> => {
  const payload = await fetchNativeBase64Payload(url);
  if (!payload) return null;
  try {
    const cleanB64 = payload.base64.includes(',') ? payload.base64.split(',')[1] : payload.base64;
    const binary = atob(cleanB64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new Blob([bytes], { type: payload.mime });
  } catch {
    return null;
  }
};
