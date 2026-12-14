# Vault Preview Sheet — Master Fixing Plan & Coding Agent Specification (v3)

> [!IMPORTANT]
> **REVISION GOAL (POST-TESTING FIXING SPECIFICATION):**  
> The previous implementation attempt failed user acceptance because it opened as a pitch-black fullscreen page, cluttered the canvas with unwanted text metadata (`DABCS8DB QW`, `@REVIEWED`), introduced large black pillarboxes inside the card frame, and failed to implement native photo-gallery-style horizontal swiping.  
> This document provides the **authoritative, surgical fixing blueprint and ready-to-run prompt** to achieve 100% visual and behavioral fidelity with the approved Stitch mockups ([code.html](file:///C:/Users/avspn/.gemini/antigravity/brain/a96f96ed-b64c-4d63-8476-da5d11b13e7b/scratch/stitch_zip/code.html) & [code01.html](file:///C:/Users/avspn/.gemini/antigravity/brain/a96f96ed-b64c-4d63-8476-da5d11b13e7b/scratch/stitch_zip/code01.html)).

---

## 1. Root Cause Analysis — What Broke & What Is Banned

| Defect Observed in Bad Build | Root Cause in Code | Required Fix & Enforcement |
| :--- | :--- | :--- |
| **1. Fullscreen Pitch-Black Page** | Handled with `fixed inset-0 bg-[#07060a]/98`, completely covering the viewport and hiding the Meme Vault screen. | **BANNED: Fullscreen overlays.** Must be a **pop-up temporary bottom sheet** rising from `dockOffsetBottom = 'calc(60px + max(env(safe-area-inset-bottom, 0px), 16px))'` over 320ms, leaving the top ~12% of the Meme Vault screen visible behind a dimmed/blurred scrim (`bg-black/70 backdrop-blur-[4px]`). |
| **2. Text Metadata Clutter Under Image** | The agent injected `<h3 className="font-label-xl">...</h3>` and `<p className="font-mono">@{meme.author} • r/{meme.subreddit}</p>` between the meme and the CTAs. | **BANNED: Text titles/captions/authors below the meme.** Section B has **ZERO text**. The meme image is the hero. The 4 CTA buttons sit directly underneath the card frame. |
| **3. Black Pillarbox Bars Inside Card** | Used fixed `max-w-[350px] w-full` with `object-contain`, leaving empty black letterboxing between the image and the purple border. | **BANNED: Fixed-width black sidebars.** The purple border (`border-[3px] border-[#9b30ff] shadow-[4px_4px_0px_#f4c300]`) MUST hug the natural aspect ratio of the active meme tightly (using `memeDimensionCache` or natural image sizing). |
| **4. Broken / Static Swiping** | The agent either didn't implement horizontal swipe or used home-deck physics, causing gestures to stutter, lock up, or conflict with vertical dragging. | **BANNED: Broken / non-gallery swiping.** Implement a true **3-slot smartphone photo-gallery horizontal carousel** (`[prev, current, next]`) with 1:1 finger tracking, velocity commit, rubber-band boundary damping, and strict gesture axis-locking. |
| **5. Non-Matching CTAs & Missing Ink-Burst** | Generic 3-button row (`SAVE`, `SHARE`, `REMOVE`) instead of the Home Feed's 4-button Neo-Brutalist row with ink-burst. | **MANDATORY: 100% Home Feed parity.** 4 buttons (`LIKE`, `REMOVE`, `PIN`, `MORE`), `54px` height, `4px` black borders, `4px 4px` offset shadow, and the exact 3-layer ink-burst (`.ink-ripple` + radial 6-tick SVG `.burst-wrapper` + icon bounce). |

---

## 2. Visual Architecture & Layout Geometry (From Stitch HTML)

The entire preview is encapsulated inside a single modal component: `src/components/VaultPreviewSheet.tsx`.

```
+-----------------------------------------------------------+  0px (Top of screen)
| [TOP 12% PEEKING MEME VAULT BEHIND SCRIM]                 |
| Status bar + MEME CAPSULE + STORE + MEME VAULT [13/100]   |
| (Covered by: fixed inset-0 bg-black/70 backdrop-blur-[4px]|
+===========================================================+  ~100px - 120px
| [SLIDE-UP BOTTOM SHEET] (bg-[#18181b], border-t-[4px] #f4c300) |
|                                                           |
| 1. DRAG HANDLE: w-[56px] h-[6px] bg-[#f4c300] border-black|
|                                                           |
| 2. SECTION A (HEADER ROW):                                |
|    [ 7 / 13 ]                    [ REDDIT / REPORT ] [ X ]|
|                                                           |
| 3. SECTION B (MAIN MEME PREVIEW STAGE — ZERO TEXT):       |
|    +-------------------------------------------------+    |
|    |  Image hugs border tightly (NO BLACK SIDEBARS)  |    |
|    |  border-[3px] border-[#9b30ff]                  |    |
|    |  shadow-[4px_4px_0px_#f4c300]                   |    |
|    +-------------------------------------------------+    |
|                                                           |
| 4. SECTION C (4 HOME-SCREEN-MATCHED CTA BUTTONS):         |
|    [ LIKED ]      [ REMOVE ]     [ PIN ]      [ MORE ]    |
|    (Pink #FF2A85) (Purple #A855F7)(Yellow #FACC15)(Cyan #00E5FF)|
|    (Each with exact .ink-ripple & 6-tick SVG burst)       |
|                                                           |
| 5. SECTION D (HORIZONTAL THUMBNAIL FILMSTRIP):            |
|    [thumb] [thumb] [thumb] [ACTIVE] [thumb] [thumb]       |
|                             ====== (yellow bar)           |
|    ---------------- [gesture bar] ----------------        |
+===========================================================+  Bottom Dock Line
| [BOTTOM 3-TAB NAVIGATION DOCK] (Home / Vault / Boards)    |  calc(60px + safe-area)
+-----------------------------------------------------------+  Screen Bottom
```

### 2.1 Spawn Coordinates & Sheet Physics (Mirroring `ShareModal.tsx`)
- **Dock line coordinate:** `const dockOffsetBottom = 'calc(60px + max(env(safe-area-inset-bottom, 0px), 16px))'`
- **Backdrop Scrim:**
  ```tsx
  <div
    onClick={onClose}
    className="fixed inset-0 bg-black/70 backdrop-blur-[4px] z-[1040]"
    style={{
      opacity: isOpen ? Math.max(0, 1 - sheetDragY / 300) : 0,
      pointerEvents: isOpen ? 'auto' : 'none',
      transition: isDraggingSheet ? 'none' : 'opacity 300ms cubic-bezier(0.16, 1, 0.3, 1)',
    }}
  />
  ```
- **Sheet Shell:**
  ```tsx
  <div
    style={{
      position: 'fixed',
      left: 0,
      right: 0,
      bottom: dockOffsetBottom,
      zIndex: 1045,
      display: 'flex',
      justifyContent: 'center',
      pointerEvents: isOpen ? 'auto' : 'none',
    }}
  >
    <section
      style={{
        width: '100%',
        maxWidth: '460px',
        maxHeight: 'calc(100vh - 104px)',
        backgroundColor: '#18181b',
        borderTop: '4px solid #f4c300',
        borderLeft: '4px solid #000000',
        borderRight: '4px solid #000000',
        boxShadow: '0px -6px 0px 0px #9b30ff',
        display: 'flex',
        flexDirection: 'column',
        transform: isOpen ? `translate3d(0, ${sheetDragY}px, 0)` : 'translate3d(0, 100%, 0)',
        transition: isDraggingSheet ? 'none' : 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'transform',
      }}
    >
  ```

---

## 3. Smartphone Photo-Gallery Swiping Engine (Section B)

### 3.1 3-Slot Virtualized Sliding Carousel
To provide true native smartphone gallery physics without loading hundreds of heavy DOM nodes, render a 3-slot virtualized track: `[prevMeme, currentMeme, nextMeme]`.

- **Stage dimensions:** Measured via `useRef` + `getBoundingClientRect()` or `ResizeObserver`.
- **Slide Width:** `stageWidth`.
- **Slide Gap:** `16px`.
- **Offset calculation during drag:**
  - Dragging left (`dx < 0`): `translateX(${dx}px)` moves current meme left while `nextMeme` enters from `calc(100% + 16px)`.
  - Dragging right (`dx > 0`): `translateX(${dx}px)` moves current meme right while `prevMeme` enters from `calc(-100% - 16px)`.
  - At boundaries (`activeIndex === 0` and `dx > 0`, or `activeIndex === total - 1` and `dx < 0`): apply rubber-band damping (`dx * 0.28`).

### 3.2 Commit & Snap Transition
- **Commit Threshold:** `Math.abs(dx) > stageWidth * 0.2` OR velocity `|vx| > 0.4px/ms`.
- **Animation on commit:**
  - Advance to next: animate track to `-(stageWidth + 16)px` over `240ms cubic-bezier(0.16, 1, 0.3, 1)`.
  - Revert to prev: animate track to `+(stageWidth + 16)px` over `240ms cubic-bezier(0.16, 1, 0.3, 1)`.
  - Snap back (threshold not reached): animate track back to `0px` over `200ms cubic-bezier(0.16, 1, 0.3, 1)`.
- When commit animation completes: update `activeIndex` in parent state, immediately reset track to `0px` with `transition: none`.

### 3.3 Strict Gesture Axis-Locking (Zero Conflicts with Sheet Drag)
```ts
// In onTouchMove:
const dx = touch.clientX - startX;
const dy = touch.clientY - startY;

if (!gestureDirection) {
  if (Math.abs(dx) > 7 && Math.abs(dx) > Math.abs(dy)) {
    gestureDirection = 'horizontal'; // Lock to Gallery Swipe
  } else if (dy > 7 && dy > Math.abs(dx)) {
    gestureDirection = 'vertical'; // Lock to Sheet Pull-Down Dismiss
  }
}

if (gestureDirection === 'horizontal') {
  e.stopPropagation();
  // Update swipe offset with 1:1 finger tracking
} else if (gestureDirection === 'vertical') {
  e.stopPropagation();
  // Update sheetDragY (clamped at >= 0)
}
```

---

## 4. Exact CTA Row & Ink-Burst Implementation (Section C)

### 4.1 The 4 Buttons (Home-Screen Matched)
1. **LIKE (`#FF2A85`):**
   - Active: `background: #FF2A85`, `borderColor: #000000`, filled `Heart` icon, label `LIKED`.
   - Inactive: dark gradient, `borderColor: #FF2A85`, outlined `Heart` icon, label `LIKE`.
   - Action: calls `toggleLike(currentMeme)`.
2. **REMOVE (`#A855F7`):**
   - Background: `#A855F7`, `borderColor: #000000`.
   - Icon: `BookmarkX` or `Bookmark` filled black.
   - Label: `REMOVE`.
   - Action: calls `handleRemoveFromVault(currentMeme)`.
3. **PIN (`#FACC15`):**
   - Active: `background: #FACC15`, `borderColor: #000000`, filled `MapPin` icon, label `PINNED`.
   - Inactive: dark gradient, `borderColor: #FACC15`, outlined `MapPin`, label `PIN`.
   - Action: opens `BoardPicker` bottom sheet.
4. **MORE (`#00E5FF`):**
   - Background: `#00E5FF` (when open) or dark gradient.
   - Icon: `MoreVertical` (`size={22}`).
   - Label: `MORE`.
   - Action: toggles upward `#moreMenu` popover.

### 4.2 Exact Ink-Burst Effect Structure
```tsx
const renderBurstAndInk = (btnKey: string, accentHex: string) => {
  const isCurrent = ctaEffect.key === btnKey && Date.now() - ctaEffect.tick < 500;
  return (
    <>
      <div className="ink-layer">
        {isCurrent && (
          <span
            key={`ink-${ctaEffect.tick}`}
            className="ink-ripple"
            style={{
              width: `${ctaEffect.size}px`,
              height: `${ctaEffect.size}px`,
              left: `${ctaEffect.x}px`,
              top: `${ctaEffect.y}px`,
              backgroundColor: `${accentHex}55`,
            }}
          />
        )}
      </div>
      {isCurrent && (
        <div key={`burst-${ctaEffect.tick}`} className="burst-wrapper">
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full animate-burst-ticks"
            fill="none"
            stroke={accentHex}
            strokeWidth="4"
            strokeLinecap="square"
          >
            <line x1="50" y1="2" x2="50" y2="14" />
            <line x1="50" y1="86" x2="50" y2="98" />
            <line x1="6" y1="24" x2="17" y2="31" />
            <line x1="83" y1="69" x2="94" y2="76" />
            <line x1="6" y1="76" x2="17" y2="69" />
            <line x1="83" y1="31" x2="94" y2="24" />
          </svg>
        </div>
      )}
    </>
  );
};
```

---

## 5. Coding Agent Execution Instructions

To execute this fix cleanly and safely:
1. Create `src/components/VaultPreviewSheet.tsx` containing the complete bottom sheet component, swipe engine, CTA row, and filmstrip.
2. In `src/App.tsx`, remove the old inline fullscreen lightbox (`lines 4400–4573`) and replace it with:
   ```tsx
   <VaultPreviewSheet
     isOpen={vaultLightboxIndex !== null}
     initialIndex={vaultLightboxIndex ?? 0}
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
   ```
3. Lift `BoardPicker`, `RedditInfoModal`, and `ReportModal` to root z-indices (`z-[1070]`) so they open on top of the sheet without z-index collisions.
4. Verify build with `npm run build`.
5. Update `.knowledge/MEME_CAPSULE_KNOWLEDGE.md` and push via `.knowledge/update-knowledge.ps1`.
