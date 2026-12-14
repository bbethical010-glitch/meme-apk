#!/bin/bash
# Kokoro af_heart narration, one WAV per scene, via Hyperframes TTS.
set -e
cd "$(dirname "$0")/composition"
while IFS='|' read -r id text; do
  [ -z "$id" ] && continue
  f="assets/voice/$id.wav"
  [ -f "$f" ] || npx --yes hyperframes tts "$text" --voice af_heart --output "$f" >/dev/null 2>&1
  printf "%s %s\n" "$id" "$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")"
done <<'LINES'
v1|Every app wants you scrolling forever. This one gives you a single meme, and then it lets you leave.
v2|Meet Meme Capsule.
v3|There's no feed and no account. You press Hit Me, it decrypts one hand-picked meme, and that's your drop.
v4|Swipe right to keep it, left to skip. Double-tap if it's dank. Hold it down, and it's already in your gallery.
v5|React with a skull. Or bring your own emoji.
v6|Everything you save lands in the Vault. A real photo gallery, with a swipeable preview and a filmstrip underneath.
v7|Pin the good ones to mood boards, like three A M thoughts.
v8|And when a meme is too good to keep, send it straight to WhatsApp, Instagram, or the Discord.
v9|Every meme is screened by actual humans. Zero algorithms. Zero accounts.
v10|Meme Capsule. One tap, then go live your life.
LINES
