# Brag Plan: Meme Capsule (60s narrated cut)

## What is this app?
Meme Capsule (Android, v3.9) is an anti-algorithm meme dispenser: tap **HIT ME**, get exactly one hand-screened meme, then keep, react, vault, pin, or send it — no feed, no account.

## The angle
The anti-doomscroll product film. Every other app is engineered to keep you; this one is engineered to let you leave. The narrator is calm and a little wry; the visuals are the app's own neo-brutalist arcade UI captured from the current build, so the video doubles as a full v3.9 feature tour (vault gallery sheet, reactions dock, mood boards, store-free core loop).

## Hook (first 2-3 seconds)
A ticker of fake "infinite feed" post counts scrolling upward forever, then a hard stop: **"THE FEED NEVER ENDS."** → **"THIS ONE DOES."** The VO lands the premise: *"Every app wants you scrolling forever. This one gives you a single meme, and then it lets you leave."*

## Key moments
- The real HIT ME home screen, a simulated tap, the hacker console typing the app's actual logs (`HARVESTING CLOUDFLARE D1 SHARDS...`, `FILTERING CRINGE FREQUENCIES...`), then the meme drops.
- The gesture vocabulary as chips around the live card: SWIPE → KEEP, ← SKIP, DOUBLE-TAP → DANK!, HOLD → SAVED TO GALLERY.
- Reactions dock tiles (💀 🔥 😂 🗿 ❤️ 👑) + the (+) ADD custom tile.
- Vault: real 3-column gallery capture → the new gallery-style preview bottom sheet with 1/3 counter and filmstrip.
- Mood boards: Pin sheet → "3 AM THOUGHTS" board with the pinned meme.
- Share sheet with 6 dispatch tiles (WhatsApp, Instagram, Facebook, X, Telegram, Discord).

## Outro / punchline
"ZERO ALGORITHMS. ZERO ACCOUNTS." → logo + **ONE TAP. ONE MEME. ZERO FLUFF.** + "GET IT ON GOOGLE PLAY". VO: *"Meme Capsule. One tap, then go live your life."*

## User flow worth showing
Home (HIT ME) → tap → decrypt console → meme on card → gesture/react → saved to Vault → preview sheet → pin to board → share sheet.

## Tone
- Preset: app-store
- Creative direction: arcade-premium anti-doomscroll product film, narrated
- Interpretation: clean slide/scale reveals of real phone captures, hard neo-brutalist borders and offset shadows, measured pace set by the voice; personality from the copy and UI, not from glitch noise.

## Format: landscape — 1920x1080
## Duration: 60 seconds (user requested `--60secs`, overriding the 15–25s default)

## Visual identity (from the project)
- Background: #131313 · surfaces #1c1b1b / #222121
- Accent: #9b30ff (purple), #f4c300 (arcade gold), #dd0061 / #FF2A85 (hot pink), cyan #00e5ff (MORE tile)
- Text: #e5e2e1
- Display font: Anton · Labels: Oswald · Body: Chivo · Mono: JetBrains Mono
- Strongest visual: the purple HIT ME slab with gold offset shadow; 2–3px black borders + hard offset shadows everywhere.

## Share copy (draft)
Every app wants you scrolling forever. Meme Capsule gives you one hand-picked meme and lets you leave. One tap. One meme. Zero fluff.

## Audio direction
- Role: warm upbeat bed under continuous narration
- Music: `happy-beats-business-moves-vol-1-by-ende-dot-app.mp3` (120.19 BPM)
- Music treatment: open at 0.30 for the hook ticker, duck to ~0.12 under VO, swell back to 0.32 after the last line (56.4s), fade out by 60s.
- Music cue guidance: bundled preset (`assets/music/cues/…vol-1….music-cues.json`). Beat grid on x.02 / x.52. Scene boundaries snapped to beats; strong-cue lock at 17.02s (gesture scene) and the reveal at 7.02s; logo slam at 53.02s.
- Audio-reactive treatment: subtle — a deterministic beat-synced glow pulse on the background aura (no waveform visuals).
- SFX posture: moderate, motion-matched, at 0.5–0.75 under VO.
- Restraint rule: SFX never step on narration consonants; no repeated glitches.

## Voiceover script (Kokoro `af_heart`, one WAV per scene)
| id | start | dur | line |
|---|---|---|---|
| v1 | 0.50 | 5.53 | Every app wants you scrolling forever. This one gives you a single meme, and then it lets you leave. |
| v2 | 7.30 | 1.32 | Meet Meme Capsule. |
| v3 | 10.30 | 6.14 | There's no feed and no account. You press Hit Me, it decrypts one hand-picked meme, and that's your drop. |
| v4 | 17.40 | 6.27 | Swipe right to keep it, left to skip. Double-tap if it's dank. Hold it down, and it's already in your gallery. |
| v5 | 24.80 | 2.62 | React with a skull. Or bring your own emoji. |
| v6 | 28.80 | 6.93 | Everything you save lands in the Vault. A real photo gallery, with a swipeable preview and a filmstrip underneath. |
| v7 | 36.80 | 3.14 | Pin the good ones to mood boards, like three A M thoughts. |
| v8 | 40.80 | 4.99 | And when a meme is too good to keep, send it straight to WhatsApp, Instagram, or the Discord. |
| v9 | 46.80 | 5.14 | Every meme is screened by actual humans. Zero algorithms. Zero accounts. |
| v10 | 53.40 | 2.94 | Meme Capsule. One tap, then go live your life. |

Claims check: "hand-picked / screened by humans" is true (only `curation_status = 'keep'` memes are served). Library size is NOT claimed (active corpus is small; backlog is uncurated). Ads exist, so "no ads" is not claimed.

## Storyboard (scene boundaries beat-snapped)

### Scene 1 — Infinite feed hook — 0.00–7.02 (7.02s)
Columns of grey "post" rows scroll upward endlessly with a climbing counter "POSTS SEEN: 1,204 → 9,999+". At 2.6s everything freezes and dims; "THE FEED NEVER ENDS." slams in (Anton, off-white). At 4.6s gold "THIS ONE DOES." lands under it.
Audio: music up front, soft impact on each slam. Transition: hard cut on beat.

### Scene 2 — Reveal — 7.02–10.02 (3.0s)
App icon pops with purple aura, "MEME CAPSULE" + "ONE TAP. ONE MEME. ZERO FLUFF." pill. Beat-locked 7.02. Bell-free soft impact.

### Scene 3 — HIT ME → drop — 10.02–17.02 (7.0s)
Phone (home capture) left; right column caption "NO FEED. NO ACCOUNT." Cursor taps HIT ME (click SFX) → phone screen swaps to recreated hacker console typing 4 real logs (key ticks) with progress bar → drop capture slides in (card-place). Caption becomes "ONE DROP."

### Scene 4 — Gestures — 17.02–24.52 (7.5s)
Close drop card centered; four gesture chips arrive on alternate beats around it and hold: "→ SWIPE · KEEP", "← SWIPE · SKIP", "2× TAP · DANK!", "HOLD · SAVED TO GALLERY". Card nudges right, wiggles on DANK (stamp 💀 DANK!), and shows "SAVED" toast on hold. Strong cue lock 17.02.

### Scene 5 — Reactions — 24.52–28.52 (4.0s)
Recreated reactions dock (46×52 neo tiles) slides up over the dimmed card capture; tiles pop in sequence; 💀 tile highlights pink; (+) ADD tile pulses. Drop SFX on first/last.

### Scene 6 — Vault — 28.52–36.52 (8.0s)
Phone with vault grid capture; "THE VAULT" caption. At ~31.8 the preview-sheet capture rises from bottom (card-slide) with callouts "1 / 3 COUNTER", "SWIPE TO BROWSE", "FILMSTRIP".

### Scene 7 — Mood boards — 36.52–40.52 (4.0s)
Two phones: pin sheet capture → board capture; caption "MOOD BOARDS" / "3 AM THOUGHTS".

### Scene 8 — Share — 40.52–46.52 (6.0s)
Share capture in phone; 6 dispatch tiles recreated large on the right, fanning in (card-fan), WhatsApp/Instagram/Discord highlight when named.

### Scene 9 — Proof — 46.52–53.02 (6.5s)
Three stacked neo slabs: "SCREENED BY HUMANS" (gold), "0 ALGORITHMS" (purple), "0 ACCOUNTS" (pink), arriving every other beat and holding.

### Scene 10 — Outro — 53.02–60.00 (6.98s)
Logo slam (bell, 53.02), tagline, "GET IT ON GOOGLE PLAY" badge; music swell then fade.

**Audio summary:** an upbeat bed that steps back for a calm narrator, punctuated by UI-true clicks, card sounds and two impacts, swelling for the logo.
