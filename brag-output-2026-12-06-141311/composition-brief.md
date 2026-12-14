# Hyperframes Composition Brief: Meme Capsule (60s, narrated)

## Objective
A 60-second narrated launch film for Meme Capsule v3.9 that tours the real current UI.

## Output
- Composition: `brag-output-2026-12-06-141311/composition/` → `brag.mp4`, 1920x1080, 60s, 30fps

## Source material
- Project root: `/Users/prathampandey/Desktop/zip` (Capacitor + React 19 app `com.meme.capsule`)
- Read: `src/App.tsx` (HACKER_LOGS, CTA row, reactions dock, vault, boards), `src/components/VaultPreviewSheet.tsx`, `src/ShareModal.tsx`, `.knowledge/MEME_CAPSULE_KNOWLEDGE.md`
- Real UI captures (Playwright on the current build, frozen API, `capture-product.mjs`): home, drop, reactions, share, vault, vault-preview, pin-sheet, boards, store
- Verbatim copy: "HIT ME", "TAKE THE RISK.", "ONE TAP. ONE MEME. ZERO FLUFF.", hacker logs, "MEME VAULT", "3 AM THOUGHTS", share targets.

## Creative direction
app-store preset; arcade-premium anti-doomscroll film. Avoid generic SaaS copy, abstract filler, glitch overload.

## Visual identity
#131313 bg, #9b30ff / #f4c300 / #dd0061 accents, #e5e2e1 text; Anton / Oswald / Chivo / JetBrains Mono (local woff2); 2–3px black borders, hard offset shadows.

## Storyboard
See `brag-plan.md` (10 scenes, beat-snapped boundaries 0 / 7.02 / 10.02 / 17.02 / 24.52 / 28.52 / 36.52 / 40.52 / 46.52 / 53.02 / 60).

## Audio
- Music: `assets/music/happy-beats-business-moves-vol-1-by-ende-dot-app.mp3`, volume automation lane (0.30 hook → 0.12 under VO → 0.32 swell → 0 fade).
- Voice: `assets/voice/v1..v10.wav` (Kokoro af_heart) on their own tracks at the plan's start times.
- Cues: `assets/music/cues/…vol-1….music-cues.json` (120.19 BPM, beats at x.02/x.52).
- SFX (copied): impactSoft_medium, impactBell_heavy_000, click_003, mouseclick1, drop_001/002, card-slide/place/fan, chips-collide, keypress set. 0.45–0.75 volume.
- Audio-reactive: deterministic beat-pulse on background aura (computed from the beat grid, not live analysis).
