# Brag Plan: Meme Capsule

## What is this app?
Meme Capsule is an anti-algorithm Android meme delivery app — tap a single button, get exactly one hand-curated meme from a 5,000+ library, no feeds, no doomscrolling, no accounts, no tracking.

## The angle
A clean app-store-style reveal that treats Meme Capsule as the premium product it is. No startup parody, no irony — just the raw satisfying loop: press button, get meme, swipe, share. The video should make you feel the dopamine hit of tapping HIT ME.

## Hook (first 2-3 seconds)
Giant text slam: "ALGORITHMS WERE A MISTAKE." — a bold, opinionated statement that earns attention. The dark #131313 background with the purple glow makes it feel premium and different. Then the Meme Capsule name and pill emoji appear.

## Key moments (the middle)
- The HIT ME button in its full neo-brutalist glory — pulsing purple glow, arcade aesthetic, the moment before the tap.
- The hacker decryption sequence firing: terminal text flickering with "HARVESTING D1 SHARDS..." and "DECRYPTING CAPSULE..." — the theatrics of getting a meme.
- The 3D card stack with a meme loaded — the spring physics swipe right action, the satisfying gesture that says "keep."
- The Neo-Brutalist share sheet opening: 6 animated social SVG logos (WhatsApp, Instagram, X, Telegram, Discord, Facebook) with the "QUICK DISPATCH" label and live thumbnail.

## Outro / punchline
"One Tap. One Meme. Zero Fluff." — the actual tagline, slammed in full screen. Then the Meme Capsule logo with "Available on Google Play" — not a joke, just the product standing on its own.

## User flow worth showing
1. **Entry**: User sees the HIT ME button on the dark arcade screen
2. **Key action**: Tap → hacker decryption console fires → meme appears on 3D card stack → swipe right to keep
3. **Result**: Share sheet opens with 6 social dispatch buttons, meme dispatched to WhatsApp

## Tone
- Preset: app-store
- Creative direction: arcade-premium product film with personality
- Interpretation: Clean feature-card reveals, professional pacing, but with the app's own neo-brutalist energy — bold borders, hard shadows, electric purple accents. Not corporate-sterile. The product's personality IS the polish.

## Format: landscape — 1920x1080
## Duration: 30 seconds

## Visual identity (from the project)
- Background: #131313 (pitch dark)
- Accent: #9b30ff (high-voltage purple, primary-container)
- Secondary accent: #f4c300 (arcade gold, secondary-container)
- Tertiary accent: #dd0061 (hot magenta pink, tertiary-container)
- Text: #e5e2e1 (on-surface, warm off-white)
- Display font: Anton
- Body font: Chivo
- Label font: Oswald
- Strongest visual element: The pulsing HIT ME button with purple glow aura on the dark #131313 canvas, surrounded by neo-brutalist 3px solid borders and 4px offset drop shadows

## Share copy (draft)
5,000+ curated memes. Zero algorithms. One button. Meme Capsule — the arcade vending machine for internet humor. 💊

## Audio direction
- Role: warm upbeat bed with professional accents
- Music: happy-beats-business-moves-vol-1-by-ende-dot-app.mp3 (most energetic, 120 BPM, best for app-store)
- Music treatment: fade in from 0s at 0.35 volume, steady through body, gentle fade-out under final logo (last 2s)
- Music cue guidance: bundled preset at `assets/music/cues/happy-beats-business-moves-vol-1-by-ende-dot-app.music-cues.json`; tempo 120.19 BPM; strong cues at 5.03s (scene 2 HIT ME reveal), 10.02s (card stack swipe), 17.02s (share sheet pop); beat grid windows at 12.02-13.51s for sequential feature card reveals
- Audio-reactive treatment: subtle; use music RMS to make the HIT ME button glow pulse and card stack depth breathe gently. No waveform/equalizer visuals.
- SFX posture: moderate; professional but fun — UI taps, card slides, one announcement bell
- Audio-coupled moments:
  - Scene 1 hook text slam — impactSoft_medium for the text entrance
  - Scene 2 HIT ME button — interface/click for the simulated tap
  - Scene 3 hacker console — keyboard/keypress randomized for terminal text typing
  - Scene 4 card swipe — casino/card-slide for the swipe gesture
  - Scene 5 share sheet — casino/card-fan for the 6 social logos fanning in
  - Scene 6 outro logo — impactBell_heavy_000 for the final slam
- Restraint rule: SFX must never overpower the music bed. Keep it tasteful — this is app-store, not chaotic.

## Storyboard

### Scene 1 — Hook: The Problem — 3s
Full-dark #131313 screen. "ALGORITHMS WERE A MISTAKE." slams in, large Anton font, white (#e5e2e1) text, center frame. Hold 1.5s for read. Then it fades and "MEME CAPSULE 💊" appears below in purple (#9b30ff).
Sequential/interaction: none — single text slam with secondary reveal
Audio intent: dramatic opener, sets premium tone
Audio-coupled idea: impact hit on text slam, subtle bass swell
Music: upbeat bed fading in
Transition mood: clean → Scene 2

### Scene 2 — The Button — 5s
Recreate the HIT ME hero screen. Dark background, the massive neo-brutalist HIT ME button in center frame — purple (#9b30ff) background, 3px black border, 4px drop shadow, pulsing glow aura. Below: small "BONUS DROP" and "TRIPLE DROP" secondary buttons in gold (#f4c300) and magenta (#dd0061). Streak counter badge in top corner. Simulate a finger tap on HIT ME — the button depresses with a satisfying click.
Sequential/interaction: yes — simulate a tap on the HIT ME button, button depresses
Audio intent: anticipation building, then satisfying tap
Audio-coupled idea: simulated tap with interface/click_003
Music: steady upbeat
Transition mood: clean → Scene 3

### Scene 3 — Hacker Decryption — 4s
The arcade hacker console fires. Dark terminal with monospace text appearing line by line: "CHECKING REDDIT RELAY...", "HARVESTING D1 SHARDS...", "DECRYPTING CAPSULE...", erratic countdown numbers. Green-tinted text on dark background. A progress bar fills rapidly. The console conveys the theatrical absurdity of getting a meme.
Sequential/interaction: yes — terminal lines appear one by one with typing animation, 3-4 lines staggered ~0.8s apart
Audio intent: machine-like urgency, data processing excitement
Audio-coupled idea: keypress sounds per character typed, rapid staccato
Music: steady, slight build
Transition mood: clean → Scene 4

### Scene 4 — The Card Stack — 6s
The 3D perspective card stack appears. A meme card is visible on top of 3 stacked cards behind it (scale/offset conveying depth). The meme on the card is a recognizable meme format. Simulate a swipe-right gesture — the card flies off to the right with spring physics, revealing the next card underneath. Then simulate a swipe-left (skip). The motion is smooth and satisfying.
Sequential/interaction: yes — simulate right-swipe gesture on the top card, then the next card swipes left
Audio intent: satisfying physical motion, the tactile feel of swiping
Audio-coupled idea: casino/card-slide-1 on the swipe motion, casino/card-slide-3 on second swipe
Music: energetic section, beats align with swipe moments
Transition mood: smooth → Scene 5

### Scene 5 — Feature Cards — 5s
Three neo-brutalist feature cards appear one by one, centered. Each card has a bold icon/emoji, a short feature name in Oswald, and a one-line description in Chivo:
1. "💊 5,000+ CURATED MEMES" — "Hand-screened. Zero slop."
2. "🔒 ZERO TRACKING" — "No accounts. No algorithms."
3. "⚡ INSTANT SHARE" — "6 social apps. One tap."
Cards have the signature 3px border, 4px offset shadow, and colored accents (purple, gold, magenta respectively).
Sequential/interaction: yes — 3 feature cards arrive one by one, each holding ~1.2s for reading
Audio intent: confidence, each card is a claim landing
Audio-coupled idea: interface/drop_001 per card arrival, spaced to beat grid
Music: building energy
Transition mood: clean → Scene 6

### Scene 6 — Share Sheet — 5s
The Neo-Brutalist share bottom sheet slides up from the bottom. Shows the live meme thumbnail with "PAYLOAD ATTACHED" tag, the "QUICK DISPATCH" header, and the 6 animated social SVG logos arranged in a 3x2 grid: WhatsApp, Instagram, Facebook, X, Telegram, Discord. Each logo pulses/animates with its signature motion. Below: the tangerine #FF8C00 "MORE OPTIONS" button. Simulate tapping the WhatsApp logo — it highlights and the sheet begins to close.
Sequential/interaction: yes — sheet slides up, then 6 social logos appear one by one in a quick fan, then simulate a WhatsApp tap
Audio intent: social energy, the moment of sharing
Audio-coupled idea: casino/card-fan-1 for the social icons fanning in, interface/click_001 for the WhatsApp tap
Music: peak energy moment
Transition mood: smooth → Scene 7

### Scene 7 — Outro — 2s
Full dark screen. "ONE TAP. ONE MEME. ZERO FLUFF." in Anton, centered, large, white. Below in smaller Oswald: "MEME CAPSULE" with the 💊 pill emoji. "Available on Google Play" at the bottom in small Chivo text. Hold for reading.
Sequential/interaction: none — text slam and hold
Audio intent: final confident landing, the product speaks
Audio-coupled idea: impactBell_heavy_000 on the tagline slam, music fades out
Music: fading out under the final hit
Transition mood: end

**Music mood for this video:** upbeat, energetic, professional
**Audio summary:** Warm upbeat bed from fade-in to fade-out, punctuated by UI clicks on interactions, card slides on swipes, keyboard ticks on the hacker console, and a deep bell on the final logo — professional but with arcade personality.
