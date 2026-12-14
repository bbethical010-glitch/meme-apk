# Vault Preview Sheet — Surgical Fixing Prompt for Coding Agent

Copy and paste the entire prompt below directly into the coding agent:

---

```markdown
# TASK: Fix & Re-implement Meme Vault Gallery-Style Preview Bottom Sheet

## CONTEXT & CRITICAL FIX MANDATE
The previous implementation of the Meme Vault Preview was completely rejected due to 5 critical failures:
1. **FULLSCREEN DEFECT:** It rendered as a pitch-black fullscreen page (`fixed inset-0 bg-black`), hiding the underlying Meme Vault screen.
2. **METADATA CLUTTER DEFECT:** It injected unwanted text captions/subtitles (`DABCS8DB QW`, `@REVIEWED • R/EVERYDAY LIFE`) below the meme image.
3. **PILLARBOX DEFECT:** The card frame had giant black sidebars instead of tightly hugging the meme image's aspect ratio.
4. **BROKEN SWIPE DEFECT:** Horizontal swiping did NOT work like a native smartphone photo-gallery (Google Photos / iOS Photos) with smooth 1:1 image-to-image sliding.
5. **CTA PARITY DEFECT:** The action buttons lacked the exact Neo-Brutalist styling, colors, and 3-layer ink-burst animation of the Home screen.

You are to replace the existing preview with a dedicated, polished component: `src/components/VaultPreviewSheet.tsx` that strictly achieves 100% visual and behavioral parity with our approved Stitch demo units (`code.html` / `code01.html`).

---

## STRICT RULES (WHAT YOU MUST NOT DO)
- ❌ **DO NOT** render a fullscreen page or modal. It MUST be a slide-up bottom sheet!
- ❌ **DO NOT** hide the Meme Vault screen completely. The top ~12% (~100-120px) of the Meme Vault MUST remain visible behind a dimmed/blurred scrim (`bg-black/70 backdrop-blur-[4px]`).
- ❌ **DO NOT** put ANY text titles, author handles, or subreddit names between the meme image and the CTA row. Section B has **ZERO text**. The meme image is the hero!
- ❌ **DO NOT** allow black pillarbox/letterbox bars inside the card frame. The purple border (`border-[3px] border-[#9b30ff] shadow-[4px_4px_0px_#f4c300]`) MUST hug the image's actual aspect ratio tightly.
- ❌ **DO NOT** touch or alter `MemeStack.tsx`, `MemeCard.tsx`, `MainActivity.java`, or monetization/ad logic.

---

## 1. COMPONENT TO CREATE: `src/components/VaultPreviewSheet.tsx`

Implement `src/components/VaultPreviewSheet.tsx` with the following architecture:

### A. Spawn Origin & Bottom-Dock Physics (Mirroring `ShareModal.tsx`)
- Anchor bottom line:
  `const dockOffsetBottom = 'calc(60px + max(env(safe-area-inset-bottom, 0px), 16px))';`
- Scrim / Backdrop:
  `position: fixed; inset: 0; background-color: rgba(0, 0, 0, 0.72); backdrop-filter: blur(4px); z-index: 1040;`
  Fades in smoothly from `opacity: 0` to `1` over 300ms. Tapping the scrim closes the sheet.
- Sheet Shell:
  - `position: fixed; left: 0; right: 0; bottom: dockOffsetBottom; z-index: 1045;`
  - `width: 100%; max-width: 460px; margin: 0 auto;`
  - `max-height: calc(100vh - 104px); background-color: #18181b;`
  - Top border: `border-top: 4px solid #f4c300; border-left: 4px solid #000000; border-right: 4px solid #000000;`
  - Top shadow: `box-shadow: 0px -6px 0px 0px #9b30ff;`
  - Slide entrance: `transform: translate3d(0, ${sheetDragY}px, 0)` with `320ms cubic-bezier(0.16, 1, 0.3, 1)` transition.
  - Drag handle at top: `w-[56px] h-[6px] bg-[#f4c300] border-[1.5px] border-black shadow-[1px_1px_0px_#000000]`. Pulling down on this handle dismisses the sheet.

### B. Header Row (Section A)
- Left: Counter box `bg-[#1c1c1e] px-3 py-1.5 border-2 border-black shadow-[3px_3px_0px_#000] font-mono font-extrabold text-sm`:
  `<span class="text-[#f4c300]">{activeIndex + 1}</span><span class="text-neutral-500 mx-1">/</span><span class="text-white">{memes.length}</span>`
- Right Action Cluster:
  - If `meme.source === 'Reddit'`:
    Orange button `h-9 px-3 bg-[#FF4500] border-2 border-black shadow-[3px_3px_0px_#000] flex items-center space-x-1.5 active:translate-x-0.5 active:translate-y-0.5`:
    `<span class="w-3.5 h-3.5 border border-white flex items-center justify-center text-[10px] font-bold">i</span><span class="font-mono font-extrabold text-xs text-white">REDDIT</span>` (opens `RedditInfoModal`).
  - If `meme.source === 'Meme Capsule'` (or curated):
    Red button `h-9 px-3 bg-[#DC2626] border-2 border-black shadow-[3px_3px_0px_#000] flex items-center space-x-1.5 active:translate-x-0.5 active:translate-y-0.5`:
    Flag icon + `<span class="font-mono font-extrabold text-xs text-white">REPORT</span>` (opens `ReportModal`).
  - Close button:
    Square pink button `w-9 h-9 bg-[#FF2A85] border-2 border-black shadow-[3px_3px_0px_#000] flex items-center justify-center text-white font-impact text-xl active:translate-x-0.5 active:translate-y-0.5`:
    `×` (calls `onClose`).

### C. Main Meme Preview Stage (Section B) — ZERO TEXT & NATIVE HORIZONTAL GALLERY SWIPE
- **ZERO text**: NO titles, NO author names, NO subreddit tags. The stage contains ONLY the meme image frame!
- **Card Frame**:
  `border-[3px] border-[#9b30ff] shadow-[4px_4px_0px_#f4c300] bg-black p-0.5 inline-flex items-center justify-center`
  Sized dynamically so that it hugs the image's aspect ratio without black sidebars/letterboxing.
- **3-Slot Virtualized Horizontal Pager (`[prev, current, next]`):**
  - Track translates 1:1 with finger during swipe: `translateX(${swipeDeltaX}px)`.
  - Next meme is positioned at `calc(100% + 16px)`, previous meme at `calc(-100% - 16px)`. Both move smoothly with the active image during swipe.
  - **Commit Rule:** If `Math.abs(swipeDeltaX) > stageWidth * 0.2` or velocity `|vx| > 0.4px/ms`, animate to `-100%` (next) or `+100%` (prev) over `240ms cubic-bezier(0.16, 1, 0.3, 1)`, update `activeIndex`, and reset offset.
  - **Boundary Damping:** At `activeIndex === 0` (dragging right) or `activeIndex === memes.length - 1` (dragging left), apply `0.28x` rubber-band resistance.
  - **Gesture Axis-Locking:**
    On `touchMove`:
    - If `Math.abs(dx) > Math.abs(dy) + 5`: Lock to horizontal gallery swipe (`e.stopPropagation()`).
    - If `dy > Math.abs(dx) + 5`: Lock to vertical sheet pull-down dismiss (`sheetDragY = Math.max(0, dy)`).

### D. 4-Button Neo-Brutalist CTA Row (Section C) + Ink-Burst
`grid grid-cols-4 gap-2.5 w-full max-w-[356px] mx-auto px-4 py-2 select-none`
Each button is `h-[54px] border-[4px] border-black shadow-[4px_4px_0px_#000000] flex flex-col items-center justify-center relative active:translate-x-[2px] active:translate-y-[2px] active:shadow-none`:

1. **LIKE (`#FF2A85`):**
   - Active: `bg-[#FF2A85] text-black`, filled `Heart` icon, label `LIKED`.
   - Inactive: dark gradient `linear-gradient(180deg, #1e1318 0%, #151113 100%)`, border `#FF2A85`, outlined `Heart`, label `LIKE`.
   - Calls `onToggleLike(currentMeme)`.
2. **REMOVE (`#A855F7`):**
   - Solid `bg-[#A855F7] text-black`, filled `Bookmark` or `BookmarkX` icon, label `REMOVE` (since the meme is already in the Vault!).
   - Calls `onRemoveMeme(currentMeme)`.
3. **PIN (`#FACC15`):**
   - Active: `bg-[#FACC15] text-black`, filled `MapPin` icon, label `PINNED`.
   - Inactive: dark gradient `linear-gradient(180deg, #231e12 0%, #171510 100%)`, border `#FACC15`, outlined `MapPin`, label `PIN`.
   - Calls `onOpenPinModal(currentMeme)`.
4. **MORE (`#00E5FF`):**
   - Active/Open: `bg-[#00E5FF] text-black`, `MoreVertical` icon, label `MORE`.
   - Inactive: dark gradient `linear-gradient(180deg, #111a1f 0%, #0f1418 100%)`, border `#00E5FF`, `MoreVertical` icon, label `MORE`.
   - Toggles upward `#moreMenu` popover:
     ```tsx
     <div className="absolute right-0 bottom-full mb-3 w-44 bg-white border-4 border-black shadow-[4px_4px_0px_#000000] z-50 flex flex-col divide-y-4 divide-black animate-more-menu select-none">
       <button onClick={() => onShareMeme(currentMeme)} className="w-full h-10 bg-[#A855F7] px-3 flex items-center gap-2.5 active:opacity-90 font-mono font-bold text-[12px] text-black uppercase">
         <Share2 size={16} /> SHARE
       </button>
       <button onClick={() => onDownloadMeme(currentMeme)} className="w-full h-10 bg-[#FACC15] px-3 flex items-center gap-2.5 active:opacity-90 font-mono font-bold text-[12px] text-black uppercase">
         <Download size={16} /> DOWNLOAD
       </button>
       <button onClick={() => onOpenReportModal(currentMeme)} className="w-full h-10 bg-[#FF2A85] px-3 flex items-center gap-2.5 active:opacity-90 font-mono font-bold text-[12px] text-black uppercase">
         <Flag size={16} /> REPORT
       </button>
     </div>
     ```

- **Exact 3-Layer Ink-Burst on Tap:**
  When any CTA is pressed, trigger tap-origin coordinate calculation and render:
  - `.ink-ripple` spreading inside `.ink-layer` with matching color at 33% alpha (`accentHex + '55'`).
  - `.burst-wrapper` rendering the 6-tick radial SVG burst (`stroke={accentHex}`).
  - Icon neo-burst bounce animation (`animate-burst`).

### E. Bottom Horizontal Filmstrip (Section D)
- Scroll track: `w-full flex items-center space-x-1.5 overflow-x-auto no-scrollbar py-2 px-3`.
  Touch isolated (`touch-action: pan-x`, `e.stopPropagation()`).
- Active thumbnail:
  `w-[54px] h-[54px] border-[3px] border-[#f4c300] outline outline-2 outline-black bg-black flex-shrink-0 shadow-[2px_2px_0px_#000]`
  With a yellow indicator bar underneath: `<div className="w-5 h-[3px] bg-[#f4c300] mt-1.5 mx-auto" />`.
- Inactive thumbnails:
  `w-12 h-12 flex-shrink-0 opacity-55 border-[1.5px] border-[#302d38] overflow-hidden`.
- When `activeIndex` changes (via swipe or tap), auto-center the active thumbnail:
  `activeThumbRef.current?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });`
- Bottom gesture bar: `<div className="mt-2 w-[72px] h-1 bg-white/70 mx-auto" />`.

---

## 2. SURGICAL INTEGRATION IN `src/App.tsx`

1. **Delete old inline lightbox:** Remove lines `4400-4573` (the old `vaultLightboxIndex !== null && currentLightboxMeme` block).
2. **Mount `<VaultPreviewSheet />`:**
   ```tsx
   {vaultLightboxIndex !== null && (
     <VaultPreviewSheet
       isOpen={vaultLightboxIndex !== null}
       initialIndex={vaultLightboxIndex}
       memes={filteredFavorites}
       onClose={() => setVaultLightboxIndex(null)}
       onIndexChange={(newIdx) => setVaultLightboxIndex(newIdx)}
       likedMemes={likedMemes}
       onToggleLike={toggleLike}
       onRemoveMeme={handleDeleteCurrentInLightbox}
       onOpenPinModal={(meme) => {
         setBoardPickerTargetMeme(meme);
         setShowBoardPicker(true);
       }}
       onShareMeme={shareMeme}
       onDownloadMeme={downloadMeme}
       onOpenReportModal={(meme) => {
         setReportTargetMeme(meme);
         setIsReportOpen(true);
       }}
       onOpenRedditModal={(meme) => {
         setRedditInfoMeme(meme);
         setIsRedditInfoOpen(true);
       }}
     />
   )}
   ```
3. **Elevate Sub-Modal Z-Indices:**
   Ensure `RedditInfoModal`, `ReportModal`, and `BoardPicker` are set to `z-[1070]` so they open seamlessly above the preview sheet when triggered from its header or `#moreMenu`.
4. **Hide Share Ribbon when preview is open:**
   In `<ShareModal />`, set `showRibbon={activeTab !== 'settings' && vaultLightboxIndex === null}`.

---

## 3. VERIFICATION & QA
After implementing:
1. Run `npm run build` to verify clean TypeScript compilation and build.
2. Run `npx cap sync android` to ensure assets sync cleanly.
3. Test that the preview opens as a bottom sheet over the Meme Vault with the top 12% visible behind the dimmed/blurred scrim.
4. Verify ZERO text metadata below the meme image.
5. Verify smooth 1:1 horizontal gallery swiping with adjacent images peeking and clean snap-to-center.
6. Verify all 4 CTA buttons have matching colors, labels, and ink-burst animations.
```
