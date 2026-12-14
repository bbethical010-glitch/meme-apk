import React, { useState, useEffect } from 'react';
import { animated } from '@react-spring/web';
import {
  Download,
  Flag,
  Share2,
} from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import type { Meme } from '../types';
import { memeDimensionCache } from '../utils/dimensions';
import { fetchNativeImageDataUrl } from '../utils/nativeImage';
import { RedditIcon } from './RedditIcon';

interface MemeCardProps {
  meme: Meme;
  position: number;
  style: any;
  bind?: any;
  isDragging?: boolean;
  isLoading?: boolean;
  shakeCard?: boolean;
  shakeClass?: string;
  memeFeedback?: string | null;
  floatingReaction?: string | null;
  onDimensionsLoaded?: (dims: { width: number; height: number }) => void;
  // Action Handlers for active card (position 0)
  isLiked?: boolean;
  onToggleLike?: () => void;
  reactionEmoji?: string;
  onOpenReactionPicker?: () => void;
  onShare?: () => void;
  onDownload?: () => void;
  isFavorited?: boolean;
  onToggleFavorite?: () => void;
  onOpenBoardPicker?: () => void;
  isPinnedToBoard?: boolean;
  onOpenReport?: () => void;
  onOpenRedditInfo?: (meme: Meme) => void;
  onImagePointerDown?: () => void;
  onImagePointerUp?: () => void;
}

export const MemeCard: React.FC<MemeCardProps> = ({
  meme,
  position,
  style,
  bind,
  isDragging = false,
  isLoading = false,
  shakeCard = false,
  shakeClass = 'animate-shake',
  memeFeedback = null,
  floatingReaction = null,
  onDimensionsLoaded,
  isLiked = false,
  onToggleLike,
  reactionEmoji,
  onOpenReactionPicker,
  onShare,
  onDownload,
  isFavorited = false,
  onToggleFavorite,
  onOpenBoardPicker,
  isPinnedToBoard = false,
  onOpenReport,
  onOpenRedditInfo,
  onImagePointerDown,
  onImagePointerUp,
}) => {
  const imgRef = React.useRef<HTMLImageElement>(null);
  const retryCountRef = React.useRef<number>(0);
  const rescueAttemptedRef = React.useRef<boolean>(false);
  const activeUrlRef = React.useRef<string>(meme.url);
  const [displayUrl, setDisplayUrl] = useState<string>(meme.url);
  const displayUrlRef = React.useRef<string>(meme.url);
  displayUrlRef.current = displayUrl;
  const [imageLoaded, setImageLoaded] = useState<boolean>(() => {
    return Boolean(meme.url && memeDimensionCache.has(meme.url));
  });
  const [imageError, setImageError] = useState(false);
  const [memeDimensions, setMemeDimensions] = useState<{ width: number; height: number } | null>(() => {
    return meme.url ? memeDimensionCache.get(meme.url) || null : null;
  });
  const isActive = position === 0;

  const handleImageSuccess = React.useCallback((naturalWidth: number, naturalHeight: number) => {
    retryCountRef.current = 0;
    setImageLoaded(true);
    setImageError(false);
    if (naturalWidth && naturalHeight) {
      const dims = { width: naturalWidth, height: naturalHeight };
      setMemeDimensions(dims);
      if (meme.url) {
        memeDimensionCache.set(meme.url, dims);
      }
      if (displayUrlRef.current && displayUrlRef.current !== meme.url) {
        memeDimensionCache.set(displayUrlRef.current, dims);
      }
      if (isActive && onDimensionsLoaded) {
        onDimensionsLoaded(dims);
      }
    }
  }, [isActive, onDimensionsLoaded, meme.url]);

  useEffect(() => {
    retryCountRef.current = 0;
    rescueAttemptedRef.current = false;
    activeUrlRef.current = meme.url;
    displayUrlRef.current = meme.url;
    setDisplayUrl(meme.url);
    const cached = meme.url ? memeDimensionCache.get(meme.url) : null;
    if (cached) {
      setMemeDimensions(cached);
      setImageLoaded(true);
    } else if (imgRef.current?.complete && imgRef.current?.naturalWidth > 0) {
      handleImageSuccess(imgRef.current.naturalWidth, imgRef.current.naturalHeight);
    } else {
      setMemeDimensions(null);
      setImageLoaded(false);
    }
    setImageError(false);
    // Reset only when meme.url changes so swiping an already-rescued card to active doesn't discard its data URI
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meme.url]);

  // Recover seamlessly when returning to the app from an external share intent or background
  useEffect(() => {
    const handleVisibilityResume = () => {
      if (document.visibilityState !== 'visible' || !displayUrl) return;
      const imgEl = imgRef.current;
      if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
        handleImageSuccess(imgEl.naturalWidth, imgEl.naturalHeight);
      } else if (imageError || (imgEl && !imgEl.complete)) {
        setImageError(false);
        if (imgEl) {
          imgEl.src = displayUrl;
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityResume);
    window.addEventListener('focus', handleVisibilityResume);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityResume);
      window.removeEventListener('focus', handleVisibilityResume);
    };
  }, [displayUrl, imageError, handleImageSuccess]);

  // When card transitions to active position (position 0), report dimensions if available
  useEffect(() => {
    if (isActive) {
      const cached = meme.url ? memeDimensionCache.get(meme.url) : null;
      if (cached && onDimensionsLoaded) {
        onDimensionsLoaded(cached);
      } else if (imgRef.current?.complete && imgRef.current?.naturalWidth > 0) {
        handleImageSuccess(imgRef.current.naturalWidth, imgRef.current.naturalHeight);
      }
    }
  }, [isActive, meme.url, onDimensionsLoaded, handleImageSuccess]);

  // Safety timer: Never leave user stuck on DECRYPTING... for more than 2.5s if card is active
  useEffect(() => {
    if (isActive && !imageLoaded && !imageError) {
      const timer = setTimeout(() => {
        if (imgRef.current?.complete && imgRef.current?.naturalWidth > 0) {
          handleImageSuccess(imgRef.current.naturalWidth, imgRef.current.naturalHeight);
        } else {
          // Dismiss shimmer so whatever bytes arrived or browser rendering can be seen
          setImageLoaded(true);
        }
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isActive, imageLoaded, imageError, handleImageSuccess]);

  // Bind handlers only on the active front card
  const gestureBindings = isActive && bind ? bind() : {};

  const lastActionTimeRef = React.useRef<number>(0);

  // Instant, single-try touch/click trigger for mobile WebView & desktop
  const createTapProps = (action: () => void) => {
    const execute = (e: React.SyntheticEvent) => {
      e.stopPropagation();
      if ('preventDefault' in e && e.type !== 'touchstart') {
        e.preventDefault();
      }
      const now = Date.now();
      if (now - lastActionTimeRef.current < 400) return;
      lastActionTimeRef.current = now;
      action();
    };

    return {
      onPointerDown: (e: React.PointerEvent) => execute(e),
      onTouchStart: (e: React.TouchEvent) => execute(e),
      onClick: (e: React.MouseEvent) => execute(e),
      onPointerUp: (e: React.PointerEvent) => {
        e.stopPropagation();
      },
      onTouchEnd: (e: React.TouchEvent) => {
        e.stopPropagation();
      },
    };
  };

  return (
    <animated.div
      {...gestureBindings}
      style={{
        ...style,
        border: '3px solid #9b30ff',
        borderRadius: '0px',
        background: '#1c1b1b',
        overflow: 'hidden',
        width: '100%',
        height: '100%',
        position: 'absolute',
        pointerEvents: isActive ? 'auto' : 'none',
        cursor: isActive ? (isDragging ? 'grabbing' : 'grab') : 'default',
        touchAction: isActive ? 'none' : 'auto',
        userSelect: 'none',
        WebkitUserSelect: 'none',
      }}
      className={`select-none ${isActive && shakeCard ? shakeClass : ''}`}
    >
      {/* Image Area */}
      <div
        className="w-full h-full relative overflow-hidden bg-[#131313] flex items-center justify-center"
        onPointerDown={isActive ? onImagePointerDown : undefined}
        onPointerUp={isActive ? onImagePointerUp : undefined}
        onPointerCancel={isActive ? onImagePointerUp : undefined}
        onPointerMove={isActive ? onImagePointerUp : undefined}
      >
        {displayUrl ? (
          <img
            ref={imgRef}
            src={displayUrl}
            alt={meme.title || 'Meme'}
            referrerPolicy="no-referrer"
            onLoad={(e) => {
              const target = e.currentTarget;
              handleImageSuccess(target.naturalWidth, target.naturalHeight);
            }}
            onError={() => {
              if (document.visibilityState === 'hidden') {
                // Ignore background socket cancellation; visibilitychange listener will recover on resume
                return;
              }
              if (retryCountRef.current < 2 && displayUrl) {
                retryCountRef.current += 1;
                const retryTarget = displayUrl;
                setTimeout(() => {
                  if (imgRef.current && activeUrlRef.current === meme.url) {
                    imgRef.current.src = retryTarget;
                  }
                }, 400 * retryCountRef.current);
                return;
              }
              if (
                !rescueAttemptedRef.current &&
                Capacitor.isNativePlatform() &&
                meme.url?.startsWith('https://')
              ) {
                rescueAttemptedRef.current = true;
                const targetMemeUrl = meme.url;
                void fetchNativeImageDataUrl(targetMemeUrl).then((rescuedDataUrl) => {
                  if (activeUrlRef.current !== targetMemeUrl) return;
                  if (rescuedDataUrl) {
                    setImageError(false);
                    setDisplayUrl(rescuedDataUrl);
                  } else {
                    console.warn('Image load error (native rescue failed) for meme:', targetMemeUrl);
                    setImageError(true);
                    setImageLoaded(true);
                  }
                });
                return;
              }
              console.warn('Image load error for meme:', meme.url);
              setImageError(true);
              setImageLoaded(true);
            }}
            className="w-full h-full object-contain pointer-events-none select-none"
            loading={isActive || position === 1 ? 'eager' : 'lazy'}
            draggable={false}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#988ca1] font-label-md text-[12px] uppercase">
            MEME READY
          </div>
        )}

        {/* Loading Shimmer Overlay (Active Card Only) */}
        {isActive && !imageError && (isLoading || !imageLoaded) && (
          <div className="absolute inset-0 z-30 loading-shimmer opacity-90 flex flex-col items-center justify-center">
            <span className="font-label-xl text-[14px] text-white tracking-widest uppercase bg-black/60 px-3 py-1 border border-primary-container">
              DECRYPTING...
            </span>
          </div>
        )}

        {/* Broken / Corrupted Image State */}
        {imageError && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-surface-container-highest p-4 text-center">
            <span className="font-label-xl text-[13px] text-tertiary uppercase tracking-wider mb-2">
              SIGNAL CORRUPTED
            </span>
            <span className="font-body-md text-[11px] text-outline uppercase">
              SWIPE TO SKIP TO NEXT MEME
            </span>
          </div>
        )}

        {/* Reaction badge (if user assigned emoji reaction to this meme) */}
        {reactionEmoji && (
          <div className={`absolute top-[12px] ${isActive && meme.source === 'Reddit' ? 'right-[48px]' : 'right-[12px]'} z-20 bg-background/90 border-[2px] border-outline px-1.5 py-0.5 text-[18px] leading-none pointer-events-none shadow-[2px_2px_0px_0px_#000]`}>
            {reactionEmoji}
          </div>
        )}

        {/* Floating Reaction Animation Overlay (e.g. 💀, 🔥 floating up) */}
        {isActive && floatingReaction && (
          <div className="absolute inset-0 z-35 flex items-center justify-center pointer-events-none">
            <span className="text-[70px] animate-reaction-float select-none">{floatingReaction}</span>
          </div>
        )}

        {/* Double-Tap Reaction Overlay (DANK!, CRINGE!, etc.) */}
        {isActive && memeFeedback && (
          <div className="absolute inset-0 z-25 flex items-center justify-center pointer-events-none">
            <span className="font-headline-xl text-[48px] text-secondary-container text-stroke-yellow -rotate-[12deg] skew-x-[-10deg] neo-shadow-pink uppercase select-none animate-ping">
              {memeFeedback}
            </span>
          </div>
        )}
      </div>

      {/* Top-Right Circular Reddit Badge (Active Card Only) */}
      {isActive && meme.source === 'Reddit' && (
        <button
          type="button"
          {...createTapProps(() => {
            if (onOpenRedditInfo) {
              onOpenRedditInfo(meme);
            }
          })}
          className="absolute top-[10px] right-[10px] z-30 pointer-events-auto w-7 h-7 rounded-full bg-white border-[2px] border-black flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.65)] active:scale-95 transition-transform cursor-pointer select-none overflow-hidden"
          title="View Reddit info"
          aria-label="View Reddit meme information"
        >
          <RedditIcon size={24} fill="#FF4500" />
        </button>
      )}
    </animated.div>
  );
};
