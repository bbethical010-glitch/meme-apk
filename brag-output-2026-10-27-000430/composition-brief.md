# Hyperframes Composition Brief: Meme Capsule

## Objective
Create a 30-second app-store-style brag video for Meme Capsule — an anti-algorithm Android meme delivery app with a neo-brutalist arcade aesthetic.

## Output
- Composition directory: `brag-output-2026-10-27-000430/composition/`
- Rendered video: `brag-output-2026-10-27-000430/brag.mp4`
- Format: landscape — 1920x1080
- Duration: 30 seconds

## Source Material
- Project root: `/Users/prathampandey/Desktop/zip`
- Primary files read: `index.html`, `src/index.css`, `src/App.tsx`, `src/ShareModal.tsx`, `src/components/MemeStack.tsx`, `README.md`, `MEME_CAPSULE_KNOWLEDGE.md`
- Product name: Meme Capsule
- Tagline / strongest claim: "One Tap. One Meme. Zero Fluff."
- Key UI or visual moment to recreate: The pulsing HIT ME button, the 3D card stack swipe, the Neo-Brutalist share sheet with 6 animated social logos
- Copy that must appear verbatim:
  - "ALGORITHMS WERE A MISTAKE."
  - "HIT ME"
  - "One Tap. One Meme. Zero Fluff."
  - "MEME CAPSULE 💊"
  - "BONUS DROP"
  - "TRIPLE DROP"
  - "CHECKING REDDIT RELAY..."
  - "HARVESTING D1 SHARDS..."
  - "DECRYPTING CAPSULE..."
  - "PAYLOAD ATTACHED"
  - "QUICK DISPATCH"
  - "5,000+ CURATED MEMES"
  - "ZERO TRACKING"
  - "INSTANT SHARE"
  - "Available on Google Play"

## Creative Direction
- Tone preset: app-store
- Creative direction: arcade-premium product film with personality — neo-brutalist aesthetic, not corporate-sterile
- Interpretation: Clean feature-card reveals at professional pacing, but infused with the app's bold visual identity — electric purple (#9b30ff), arcade gold (#f4c300), hot magenta (#dd0061), 3px solid borders, 4px offset shadows. Transitions are smooth and confident. Typography is bold (Anton headlines, Oswald labels) but readable. The product's personality IS the polish.
- Angle: Meme Capsule is treated as a premium product reveal. The video shows the real user flow — not just marketing claims. From HIT ME to card swipe to share dispatch, each step is recreated as a working-app moment.
- Hook: "ALGORITHMS WERE A MISTAKE." — bold statement on dark screen, earns attention
- Outro / punchline: "ONE TAP. ONE MEME. ZERO FLUFF." tagline slam, then logo
- Avoid:
  - Generic SaaS language ("streamline", "revolutionize", "workflow")
  - Abstract filler visuals, gradients without purpose
  - Redesigning the app — use the actual neo-brutalist aesthetic

## Visual Identity
- Background: #131313 (pitch dark, from `:root` / `index.css`)
- Text: #e5e2e1 (on-surface warm off-white)
- Accent/Primary: #9b30ff (high-voltage purple, primary-container)
- Secondary: #f4c300 (arcade gold, secondary-container)
- Tertiary: #dd0061 (hot magenta pink, tertiary-container)
- Light text on accent: #fdf2ff (on-primary-container)
- Display font: Anton (Google Fonts — headlines, hook, tagline)
- Label font: Oswald (feature card names, labels)
- Body font: Chivo (descriptions, small text)
- Visual references from the project:
  - 3px solid black borders on all card/button elements
  - 4px offset drop shadows (geometric, not blurred)
  - Pulsing glow aura on HIT ME button
  - Dark terminal aesthetic for hacker console
  - 3D card stack with perspective offset and spring physics

## Storyboard
Use the storyboard in `brag-output-2026-10-27-000430/brag-plan.md` as the creative contract.

Scene summary:
1. Hook: The Problem — 3s — "ALGORITHMS WERE A MISTAKE." text slam, then "MEME CAPSULE 💊" in purple
2. The Button — 5s — HIT ME button recreation with pulsing glow, simulated tap
3. Hacker Decryption — 4s — Terminal console with typed lines appearing one by one
4. The Card Stack — 6s — 3D perspective card stack, simulate right-swipe then left-swipe
5. Feature Cards — 5s — 3 neo-brutalist cards arriving one by one (5000+ memes, zero tracking, instant share)
6. Share Sheet — 5s — Bottom sheet with 6 social logos, simulated WhatsApp tap
7. Outro — 2s — "ONE TAP. ONE MEME. ZERO FLUFF." tagline slam

## Audio
- Audio role: warm upbeat bed with professional UI accents
- Audio arc: music fades in with the hook, builds through the product demo, peaks at the share sheet social energy moment, fades out under the final tagline slam
- Music: `happy-beats-business-moves-vol-1-by-ende-dot-app.mp3` (120 BPM, most energetic)
- Music treatment: fade in from 0.0s at 0.35 volume; steady through body; begin fade-out at ~28s; fully faded by 30s
- Music cue guidance: bundled preset at `assets/music/cues/happy-beats-business-moves-vol-1-by-ende-dot-app.music-cues.json`; 120.19 BPM; strong cues at 5.03s, 10.02s, 17.02s for major reveals; beat grid at 12.02-13.51s for sequential feature card reveals
- Audio-reactive treatment: subtle; use music RMS/bass energy to modulate:
  - HIT ME button glow pulse intensity (scenes 2)
  - Card stack depth/shadow presence (scene 4)
  - Feature card border shadow depth (scene 5)
  No waveform, equalizer, or particle visuals.
- Audio-coupled moments:
  - Scene 1 "ALGORITHMS" text slam — impact/impactSoft_medium_001 at entrance
  - Scene 2 HIT ME tap — interface/click_003 on simulated tap
  - Scene 3 terminal typing — keyboard/keypress-*.wav randomized per character
  - Scene 4 card swipe right — casino/card-slide-1 on swipe gesture
  - Scene 4 card swipe left — casino/card-slide-3 on second swipe
  - Scene 5 feature cards — interface/drop_001 per card arrival, snapped to beat grid
  - Scene 6 share logos fan — casino/card-fan-1 when social logos appear
  - Scene 6 WhatsApp tap — interface/click_001 on simulated tap
  - Scene 7 tagline slam — impact/impactBell_heavy_000 on final text entrance
- SFX selection guidance: match sounds to the neo-brutalist UI aesthetic — UI taps should sound crisp and digital, card motions should sound physical and satisfying, the final bell should ring with authority. Use the keyboard set with randomized selection for the typing sequence.
- SFX analysis guidance: `~/.claude/skills/brag/assets/sfx/sfx-analysis.md` — prefer low/medium high-frequency-risk files for the repeated keyboard taps and the interface drops
- Exact SFX choice: Hyperframes should choose filenames, timestamps, density, and volume based on the implemented animation.
- Audio files: copy the chosen music and any Hyperframes-selected SFX into `brag-output-2026-10-27-000430/composition/assets/`

## Hyperframes Instructions
Load the composition-building Hyperframes domain skills — `hyperframes-core` (composition contract + `data-*` timing), `hyperframes-animation` (motion), `hyperframes-creative` (design spec, beats, audio-reactive), `hyperframes-keyframes` (seek-safe keyframes), and `hyperframes-cli` (lint/check/render). /brag is its own workflow: do not enter the `hyperframes` entry-point intent interview and do not route into its generic promo / launch-video workflow. Prefer native Hyperframes conventions over anything in `/brag`.

Requirements:
- Show at least one real UI, copy, or visual element from the source project.
- Keep all text readable in the final render.
- Keep the video within 30 seconds.
- Include the planned music/SFX layer unless audio was explicitly disabled or documented as intentionally silent.
- Treat `/brag` audio notes as guidance, not a fixed cue sheet. Choose SFX after the visual animation exists.
- Treat music cue metadata as optional timing hints. Hyperframes decides exact animation timing and should ignore cues that hurt readability, scene pacing, or the product story.
- Major reveals may move toward nearby strong cues within about 0.15s. Smaller entrances may align to nearby beat points within about 0.10s. Use only 1-3 strong cue locks in a 30s video unless the edit clearly benefits from more.
- Use SFX to support motion and interaction: card sounds for card-like reveals, short announcement cues for major payoffs, key/click sounds for text or user actions, and restraint when the edit is already busy.
- Honor planned music treatment such as fade-outs, ducking, beat-aligned reveals, or letting a final SFX ring over the music, using the best Hyperframes-supported implementation.
- When music is present and the treatment is not `none`, consider Hyperframes audio-reactive workflow: extract audio data and use RMS/frequency bands for subtle, brand-specific motion. Good targets are glow, depth, background warmth, card presence, title emphasis, or other existing visual elements. Avoid waveform/equalizer visuals, musical-note graphics, generic particle systems, strobing, or heavy pulsing.
- Use local assets for audio and any required runtime/media dependencies when possible.
- Run `hyperframes check` before render — it is brag's single gate.
