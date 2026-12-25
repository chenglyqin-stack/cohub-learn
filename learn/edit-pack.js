/* coHub Learn · AI Edit Pack：12 种风格的成片视频、完整 Prompt（Style spec）、练习素材下载。新的高棉文请母语者检查。 */
window.EDITPACK = {
 "flow": [
  {
   "h": "ផ្ញើវីដេអូទៅ Claude",
   "d": "ភ្ជាប់វីដេអូ B-roll ដើម (និង .SRT បើមាន) ហើយវាយ /cohub-editing-skill",
   "clip": "../media/edit-pack/flow-1-raw.mp4",
   "poster": "../media/edit-pack/flow-1-raw.jpg",
   "tag": "RAW",
   "step": -1
  },
  {
   "h": "Skill សួរតែម្តង",
   "d": "ឆ្លើយកាតតែមួយ៖ .SRT (① Gemini Key ② .SRT របស់អ្នក ③ Claude កាត់ខ្លួនឯង មិនត្រូវ ១០០%) ស្ទីល (ជ្រើស ឬឱ្យ Claude ណែនាំ) និង Brand Kit (ប្រើ ឬមិនប្រើ)",
   "tag": "Claude",
   "step": 0,
   "demo": "ask"
  },
  {
   "h": "មើលរូប ៣–៤ មុន Render",
   "d": "ពេញចិត្ត ចុច OK។ មិនពេញចិត្ត ប្រាប់លេខរូប ហើយកែមុន Render",
   "img": "../media/edit-pack/flow-3-preview.jpg",
   "tag": "Preview",
   "step": 1
  },
  {
   "h": "Render ហើយពិនិត្យ",
   "d": "Claude Render វីដេអូពេញ ហើយពិនិត្យ ៥ ចំណុចមុនផ្ញើ MP4 មកវិញ។ ឃើញអ្វីខុស សុំកែម្តងមួយចំណុច",
   "clip": "../media/edit-pack/flow-4-result.mp4",
   "poster": "../media/edit-pack/flow-4-result.jpg",
   "tag": "Dark Glass HUD",
   "checks": [
    "Trim",
    "Effect · Motion",
    "SFX · BGM",
    "អក្សររត់ខ្មែរ",
    "មុខមិនត្រូវបាំង"
   ],
   "step": 2
  }
 ],
 "raw": {
  "video": "../media/edit-pack/00-raw.mp4",
  "poster": "../media/edit-pack/00-raw.jpg"
 },
 "showreel": {
  "video": "../media/edit-pack/showreel.mp4",
  "poster": "../media/edit-pack/showreel.jpg"
 },
 "files": [],
 "styles": {
  "s01": {
   "video": "../media/edit-pack/01-dark-hud.mp4",
   "poster": "../media/edit-pack/01-dark-hud.jpg",
   "wide": false,
   "spec": "# PROMPT 01 — Dark Glass HUD  (style id: 01-dark-hud)\n# Output: videos/01_01-dark-hud.mp4   |   Canvas 1080x1920, 30 fps, H.264 + AAC\n\nEdit the talking-head B-roll \"00_BROLL_original_hhh.mp4\" in the \"Dark Glass HUD\" style.\nKeep the speaker's face clean and never covered. Use one consistent look for the whole video.\n\nFAST PATH (with the video-edit skill from this pack installed: gives an identical result; run from the skill folder)\n  ffmpeg -i 00_BROLL_original_hhh.mp4 -vf scale=1080:1920:flags=lanczos,fps=30 -c:v libx264 -crf 16 -c:a aac seg.mp4\n  python3 scripts/sync_captions.py seg.mp4 content/ai-on-mobile.json   (your own clip: always; this clip is already measured)\n  python3 scripts/make_matte.py seg.mp4 mask/\n  mkdir -p fr ov\n  python3 scripts/framing.py mask --style 01-dark-hud --footage seg.mp4 --out fr/01-dark-hud.json\n  node scripts/render_overlay.js content/ai-on-mobile.json 01-dark-hud ov/01-dark-hud --framing fr/01-dark-hud.json\n  python3 scripts/compose.py --style 01-dark-hud --footage seg.mp4 --overlay ov/01-dark-hud --matte mask --framing fr/01-dark-hud.json --content content/ai-on-mobile.json --out 01_01-dark-hud.mp4\n  python3 scripts/sync_captions.py 01_01-dark-hud.mp4 content/ai-on-mobile.json --check   (every caption on its words)\n  python3 scripts/check_face_safety.py --overlay ov/01-dark-hud --framing fr/01-dark-hud.json --style 01-dark-hud   (must PASS)\n\nSTYLE SPEC (when rebuilding by hand)\n- Look: full-bleed + top glass cards. Best for: Checklists, rules, quick tips.\n- Feel of the motion: rise + blur, progress bar.\n- Layout \"full\": speaker footage at x0 y0 1080x1920, base zoom 1.0, hair line target 0.36 of the footage height.\n- Palette: bg #07090A · surface #10151A · line #1F2A30 · text #F2F5F3 · muted #8A9A94 · ACCENT #00E599 · warn #FF5A5F.\n- Fonts: Kantumruy Pro (Khmer), Inter (Latin), Instrument Serif italic (accent words), JetBrains Mono (labels and numbers).\n- Content zone x72 y190 936x700. Caption baseline y1688.\n- Decor: scrim-top, scrim-bottom, progress.\n- Motion: entrance \"rise\", cards \"rise\", captions \"pop\". Use easeOutCubic, no bounce unless the kind is sticker.\n- Colour grade: eq=contrast=1.06:saturation=0.95.\n- Wall recolour (background only, through the matte): tint #0E3B2E, mix 0.6, saturation 0.25, lift -0.02.\n- Sound world: control room with a steel door. Real recordings only: new scene = drawer (low), latch (low); list item = switch (low); last card = latch (low). Nothing that does not fit this place.\n\nSOURCE\n- B-roll: 00_BROLL_original_hhh.mp4 (720x1280, 48.5 s, Khmer voice talking head). Upscale it to 1080x1920 at 30 fps (lanczos) before editing.\n- Captions: source/video_subtitles.srt (14 cues). Spell the brand \"coHub\" (the ASR wrote KOHUB).\n- Scene/caption plan: content/ai-on-mobile.json in the Skill (12 scenes, 43 Khmer caption chunks, times already measured on this clip).\n\nSCENES (same for every style; every time is measured on the voice, a line or item appears when it is said)\n  - 0–1.6s  title: {\"kicker\": \"AI · MOBILE\", \"text\": \"AI ប្រើបានតែលើ\\n*កុំព្យូទ័រ* មែន?\"}\n  - 1.6–3.96s  title: {\"kicker\": \"ចម្លើយ\", \"text\": \"*មិនមែនទេ*!\\nទូរស័ព្ទដៃក៏បាន\"}\n  - 3.96–6.6s  title: {\"kicker\": \"សមត្ថភាព AI\", \"text\": \"*អភិវឌ្ឍ* ពីមួយជំនាន់\\nទៅមួយជំនាន់\"}\n  - 6.6–10.24s  title: {\"kicker\": \"ឥឡូវនេះ\", \"text\": \"AI ធ្វើការលើ\\n*ទូរស័ព្ទដៃ* បាន\"}\n  - 10.24–14.44s  checklist: {\"title\": \"មុខងារ *AI* លើទូរស័ព្ទ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"បង្កើត *Poster*\", \"សរសេរ *Coding*\"], \"active\": [11.2, 12.34, 13.36]}\n  - 14.44–18.66s  title: {\"kicker\": \"សូម្បីតែ\", \"text\": \"បង្កើត *Game*\\nលើទូរស័ព្ទដៃ\"}\n  - 18.66–22.7s  checklist: {\"title\": \"AI ដែលយើងប្រើ\", \"items\": [\"*Claude*\", \"*ChatGPT*\", \"*Gemini*\"], \"active\": [19.18, 19.62, 20.64]}\n  - 22.7–28.58s  checklist: {\"title\": \"*ពីមុន* ត្រូវប្រើកុំព្យូទ័រ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"សរសេរ *កូដ*\", \"លើ *កុំព្យូទ័រ*\"], \"active\": [23.62, 24.8, 28.0]}\n  - 28.58–33.22s  vs: {\"title\": \"*បច្ចុប្បន្ន* AI បានវិវត្ត\", \"left\": {\"tag\": \"ពីមុន\", \"text\": \"*Chatbot*\\nទទេ\", \"tone\": \"bad\", \"at\": 30.2}, \"right\": {\"tag\": \"ឥឡូវ\", \"text\": \"*Cowork*\\nលើទូរស័ព្ទដៃ\", \"tone\": \"good\", \"at\": 31.3}}\n  - 33.22–40.74s  checklist: {\"title\": \"អត្ថប្រយោជន៍\", \"items\": [\"*ងាយស្រួល*\", \"សន្សំ *ពេលវេលា*\", \"គ្រប់ *ទីកន្លែង*\"], \"active\": [34.2, 38.2, 40.1]}\n  - 40.74–44.34s  title: {\"kicker\": \"មានសំណួរចម្ងល់?\", \"text\": \"*ខមិន* នៅ\\nខាងក្រោម\"}\n  - 44.34–48.5s  cta: {\"text\": \"ចំណេះដឹង *AI*\\nបែបនេះ\", \"keyword\": \"coHub\", \"verb\": \"Follow\"}\n\nKHMER CAPTIONS\n- Split words with Intl.Segmenter(\"km\", granularity word). Every chunk and every word is timed on the voice itself (scripts/sync_captions.py), never spread over the SRT line by length. Captions = script = what is said.\n- *word* = accent colour highlight.\n\nFACE-SAFE RULES (measured per clip, not fixed)\n- Person matte: scripts/make_matte.py (MediaPipe, the chair stays out).\n- Measure hair top (3rd percentile), head centre/width and chin (shoulder line + 0.15 x head width).\n- Solve zoom (max 1.32x) and crop so the hair line sits at hair_target.\n- No graphic may cover the eyes or face. The content zone ends at least 60 px above the hair line.\n- Scale any card that doesn't fit; never overflow it.\n- Captions go under the chin when there's room above the platform UI, otherwise above the head.\n- Scrims and grids stop 40 px below the hair line. Pills and tags never wrap.\n\nAUDIO\n- Voice: highpass 80 Hz, then loudnorm I=-14 TP=-1.5 LRA=11.\n- SFX: the real recordings of this style (assets/sfx/real-sfx.flac, scripts/real_sfx.py), placed on the scene and item times, then aresample 48k and alimiter. Final peak at most -1 dBTP.\n- Punch-in zoom (about 6–8 %) on alternate caption lines.\n- Skin lift only if the face is dark (brightness 1.0–1.2x, contrast +4 %, ivory warm).\n- Wall recolour through the matte (the person stays untouched)."
  },
  "s02": {
   "video": "../media/edit-pack/02-clean-editorial.mp4",
   "poster": "../media/edit-pack/02-clean-editorial.jpg",
   "wide": false,
   "spec": "# PROMPT 02 — Clean Editorial  (style id: 02-clean-editorial)\n# Output: videos/02_02-clean-editorial.mp4   |   Canvas 1080x1920, 30 fps, H.264 + AAC\n\nEdit the talking-head B-roll \"00_BROLL_original_hhh.mp4\" in the \"Clean Editorial\" style.\nKeep the speaker's face clean and never covered. Use one consistent look for the whole video.\n\nFAST PATH (with the video-edit skill from this pack installed: gives an identical result; run from the skill folder)\n  ffmpeg -i 00_BROLL_original_hhh.mp4 -vf scale=1080:1920:flags=lanczos,fps=30 -c:v libx264 -crf 16 -c:a aac seg.mp4\n  python3 scripts/sync_captions.py seg.mp4 content/ai-on-mobile.json   (your own clip: always; this clip is already measured)\n  python3 scripts/make_matte.py seg.mp4 mask/\n  mkdir -p fr ov\n  python3 scripts/framing.py mask --style 02-clean-editorial --footage seg.mp4 --out fr/02-clean-editorial.json\n  node scripts/render_overlay.js content/ai-on-mobile.json 02-clean-editorial ov/02-clean-editorial --framing fr/02-clean-editorial.json\n  python3 scripts/compose.py --style 02-clean-editorial --footage seg.mp4 --overlay ov/02-clean-editorial --matte mask --framing fr/02-clean-editorial.json --content content/ai-on-mobile.json --out 02_02-clean-editorial.mp4\n  python3 scripts/sync_captions.py 02_02-clean-editorial.mp4 content/ai-on-mobile.json --check   (every caption on its words)\n  python3 scripts/check_face_safety.py --overlay ov/02-clean-editorial --framing fr/02-clean-editorial.json --style 02-clean-editorial   (must PASS)\n\nSTYLE SPEC (when rebuilding by hand)\n- Look: full-bleed, left-aligned type, no boxes. Best for: Talking-head stories, opinion, any niche.\n- Feel of the motion: slow fade-rise, fade captions.\n- Layout \"full\": speaker footage at x0 y0 1080x1920, base zoom 1.0, hair line target 0.36 of the footage height.\n- Palette: bg #0C0B0A · surface #16140F · line #2E2A24 · text #FAF7F2 · muted #B3ACA1 · ACCENT #F2C14E · warn #FF6B5B.\n- Fonts: Kantumruy Pro (Khmer), Inter (Latin), Instrument Serif italic (accent words), JetBrains Mono (labels and numbers).\n- Content zone x72 y230 936x640. Caption baseline y1688.\n- Decor: scrim-top, scrim-bottom, handle.\n- Motion: entrance \"rise\", cards \"fade\", captions \"fade\", enter 0.6 s, rise 16 px, blur 4 px, stagger 0.1 s. Use easeOutCubic, no bounce unless the kind is sticker.\n- Colour grade: eq=contrast=1.04:saturation=0.97,colorbalance=rh=0.03:bh=-0.03.\n- Wall recolour (background only, through the matte): tint #4A3424, mix 0.35, saturation 0.45, lift 0.0.\n- Sound world: quiet writing desk. Real recordings only: new scene = page-turn; list items stay silent; last card = paper-sheet (soft). Nothing that does not fit this place.\n\nSOURCE\n- B-roll: 00_BROLL_original_hhh.mp4 (720x1280, 48.5 s, Khmer voice talking head). Upscale it to 1080x1920 at 30 fps (lanczos) before editing.\n- Captions: source/video_subtitles.srt (14 cues). Spell the brand \"coHub\" (the ASR wrote KOHUB).\n- Scene/caption plan: content/ai-on-mobile.json in the Skill (12 scenes, 43 Khmer caption chunks, times already measured on this clip).\n\nSCENES (same for every style; every time is measured on the voice, a line or item appears when it is said)\n  - 0–1.6s  title: {\"kicker\": \"AI · MOBILE\", \"text\": \"AI ប្រើបានតែលើ\\n*កុំព្យូទ័រ* មែន?\"}\n  - 1.6–3.96s  title: {\"kicker\": \"ចម្លើយ\", \"text\": \"*មិនមែនទេ*!\\nទូរស័ព្ទដៃក៏បាន\"}\n  - 3.96–6.6s  title: {\"kicker\": \"សមត្ថភាព AI\", \"text\": \"*អភិវឌ្ឍ* ពីមួយជំនាន់\\nទៅមួយជំនាន់\"}\n  - 6.6–10.24s  title: {\"kicker\": \"ឥឡូវនេះ\", \"text\": \"AI ធ្វើការលើ\\n*ទូរស័ព្ទដៃ* បាន\"}\n  - 10.24–14.44s  checklist: {\"title\": \"មុខងារ *AI* លើទូរស័ព្ទ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"បង្កើត *Poster*\", \"សរសេរ *Coding*\"], \"active\": [11.2, 12.34, 13.36]}\n  - 14.44–18.66s  title: {\"kicker\": \"សូម្បីតែ\", \"text\": \"បង្កើត *Game*\\nលើទូរស័ព្ទដៃ\"}\n  - 18.66–22.7s  checklist: {\"title\": \"AI ដែលយើងប្រើ\", \"items\": [\"*Claude*\", \"*ChatGPT*\", \"*Gemini*\"], \"active\": [19.18, 19.62, 20.64]}\n  - 22.7–28.58s  checklist: {\"title\": \"*ពីមុន* ត្រូវប្រើកុំព្យូទ័រ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"សរសេរ *កូដ*\", \"លើ *កុំព្យូទ័រ*\"], \"active\": [23.62, 24.8, 28.0]}\n  - 28.58–33.22s  vs: {\"title\": \"*បច្ចុប្បន្ន* AI បានវិវត្ត\", \"left\": {\"tag\": \"ពីមុន\", \"text\": \"*Chatbot*\\nទទេ\", \"tone\": \"bad\", \"at\": 30.2}, \"right\": {\"tag\": \"ឥឡូវ\", \"text\": \"*Cowork*\\nលើទូរស័ព្ទដៃ\", \"tone\": \"good\", \"at\": 31.3}}\n  - 33.22–40.74s  checklist: {\"title\": \"អត្ថប្រយោជន៍\", \"items\": [\"*ងាយស្រួល*\", \"សន្សំ *ពេលវេលា*\", \"គ្រប់ *ទីកន្លែង*\"], \"active\": [34.2, 38.2, 40.1]}\n  - 40.74–44.34s  title: {\"kicker\": \"មានសំណួរចម្ងល់?\", \"text\": \"*ខមិន* នៅ\\nខាងក្រោម\"}\n  - 44.34–48.5s  cta: {\"text\": \"ចំណេះដឹង *AI*\\nបែបនេះ\", \"keyword\": \"coHub\", \"verb\": \"Follow\"}\n\nKHMER CAPTIONS\n- Split words with Intl.Segmenter(\"km\", granularity word). Every chunk and every word is timed on the voice itself (scripts/sync_captions.py), never spread over the SRT line by length. Captions = script = what is said.\n- *word* = accent colour highlight.\n\nFACE-SAFE RULES (measured per clip, not fixed)\n- Person matte: scripts/make_matte.py (MediaPipe, the chair stays out).\n- Measure hair top (3rd percentile), head centre/width and chin (shoulder line + 0.15 x head width).\n- Solve zoom (max 1.32x) and crop so the hair line sits at hair_target.\n- No graphic may cover the eyes or face. The content zone ends at least 60 px above the hair line.\n- Scale any card that doesn't fit; never overflow it.\n- Captions go under the chin when there's room above the platform UI, otherwise above the head.\n- Scrims and grids stop 40 px below the hair line. Pills and tags never wrap.\n\nAUDIO\n- Voice: highpass 80 Hz, then loudnorm I=-14 TP=-1.5 LRA=11.\n- SFX: the real recordings of this style (assets/sfx/real-sfx.flac, scripts/real_sfx.py), placed on the scene and item times, then aresample 48k and alimiter. Final peak at most -1 dBTP.\n- Punch-in zoom (about 6–8 %) on alternate caption lines.\n- Skin lift only if the face is dark (brightness 1.0–1.2x, contrast +4 %, ivory warm).\n- Wall recolour through the matte (the person stays untouched)."
  },
  "s03": {
   "video": "../media/edit-pack/03-mist-sticker.mp4",
   "poster": "../media/edit-pack/03-mist-sticker.jpg",
   "wide": false,
   "spec": "# PROMPT 03 — Light Mist + Stickers  (style id: 03-mist-sticker)\n# Output: videos/03_03-mist-sticker.mp4   |   Canvas 1080x1920, 30 fps, H.264 + AAC\n\nEdit the talking-head B-roll \"00_BROLL_original_hhh.mp4\" in the \"Light Mist + Stickers\" style.\nKeep the speaker's face clean and never covered. Use one consistent look for the whole video.\n\nFAST PATH (with the video-edit skill from this pack installed: gives an identical result; run from the skill folder)\n  ffmpeg -i 00_BROLL_original_hhh.mp4 -vf scale=1080:1920:flags=lanczos,fps=30 -c:v libx264 -crf 16 -c:a aac seg.mp4\n  python3 scripts/sync_captions.py seg.mp4 content/ai-on-mobile.json   (your own clip: always; this clip is already measured)\n  python3 scripts/make_matte.py seg.mp4 mask/\n  mkdir -p fr ov\n  python3 scripts/framing.py mask --style 03-mist-sticker --footage seg.mp4 --out fr/03-mist-sticker.json\n  node scripts/render_overlay.js content/ai-on-mobile.json 03-mist-sticker ov/03-mist-sticker --framing fr/03-mist-sticker.json\n  python3 scripts/compose.py --style 03-mist-sticker --footage seg.mp4 --overlay ov/03-mist-sticker --matte mask --framing fr/03-mist-sticker.json --content content/ai-on-mobile.json --out 03_03-mist-sticker.mp4\n  python3 scripts/sync_captions.py 03_03-mist-sticker.mp4 content/ai-on-mobile.json --check   (every caption on its words)\n  python3 scripts/check_face_safety.py --overlay ov/03-mist-sticker --framing fr/03-mist-sticker.json --style 03-mist-sticker   (must PASS)\n\nSTYLE SPEC (when rebuilding by hand)\n- Look: light top stage fading into speaker. Best for: Tutorials, apps, friendly education.\n- Feel of the motion: sticker slap, label tags.\n- Layout \"mist\": speaker footage at x0 y760 1080x1160, base zoom 1.0, hair line target 0.06 of the footage height.\n- Palette: bg #EFEFEA · surface #FFFFFF · line #D9D7CF · text #121212 · muted #6E6C66 · ACCENT #FF5A36 · warn #E5484D.\n- Fonts: Kantumruy Pro (Khmer), Inter (Latin), Instrument Serif italic (accent words), JetBrains Mono (labels and numbers).\n- Content zone x72 y120 936x660. Caption baseline y1688.\n- Decor: mist, tape-label.\n- Motion: entrance \"sticker\", cards \"sticker\", captions \"pop\", enter 0.38 s, stagger 0.12 s, spring 9. Use easeOutCubic, no bounce unless the kind is sticker.\n- Colour grade: eq=contrast=1.02:brightness=0.03:saturation=0.97.\n- Wall recolour (background only, through the matte): tint #F2E6D6, mix 0.6, saturation 0.3, lift 0.12.\n- Sound world: sticker table. Real recordings only: new scene = paper-rip (high), paper-crumple (high); list item = slap (high); last card = cork. Nothing that does not fit this place.\n\nSOURCE\n- B-roll: 00_BROLL_original_hhh.mp4 (720x1280, 48.5 s, Khmer voice talking head). Upscale it to 1080x1920 at 30 fps (lanczos) before editing.\n- Captions: source/video_subtitles.srt (14 cues). Spell the brand \"coHub\" (the ASR wrote KOHUB).\n- Scene/caption plan: content/ai-on-mobile.json in the Skill (12 scenes, 43 Khmer caption chunks, times already measured on this clip).\n\nSCENES (same for every style; every time is measured on the voice, a line or item appears when it is said)\n  - 0–1.6s  title: {\"kicker\": \"AI · MOBILE\", \"text\": \"AI ប្រើបានតែលើ\\n*កុំព្យូទ័រ* មែន?\"}\n  - 1.6–3.96s  title: {\"kicker\": \"ចម្លើយ\", \"text\": \"*មិនមែនទេ*!\\nទូរស័ព្ទដៃក៏បាន\"}\n  - 3.96–6.6s  title: {\"kicker\": \"សមត្ថភាព AI\", \"text\": \"*អភិវឌ្ឍ* ពីមួយជំនាន់\\nទៅមួយជំនាន់\"}\n  - 6.6–10.24s  title: {\"kicker\": \"ឥឡូវនេះ\", \"text\": \"AI ធ្វើការលើ\\n*ទូរស័ព្ទដៃ* បាន\"}\n  - 10.24–14.44s  checklist: {\"title\": \"មុខងារ *AI* លើទូរស័ព្ទ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"បង្កើត *Poster*\", \"សរសេរ *Coding*\"], \"active\": [11.2, 12.34, 13.36]}\n  - 14.44–18.66s  title: {\"kicker\": \"សូម្បីតែ\", \"text\": \"បង្កើត *Game*\\nលើទូរស័ព្ទដៃ\"}\n  - 18.66–22.7s  checklist: {\"title\": \"AI ដែលយើងប្រើ\", \"items\": [\"*Claude*\", \"*ChatGPT*\", \"*Gemini*\"], \"active\": [19.18, 19.62, 20.64]}\n  - 22.7–28.58s  checklist: {\"title\": \"*ពីមុន* ត្រូវប្រើកុំព្យូទ័រ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"សរសេរ *កូដ*\", \"លើ *កុំព្យូទ័រ*\"], \"active\": [23.62, 24.8, 28.0]}\n  - 28.58–33.22s  vs: {\"title\": \"*បច្ចុប្បន្ន* AI បានវិវត្ត\", \"left\": {\"tag\": \"ពីមុន\", \"text\": \"*Chatbot*\\nទទេ\", \"tone\": \"bad\", \"at\": 30.2}, \"right\": {\"tag\": \"ឥឡូវ\", \"text\": \"*Cowork*\\nលើទូរស័ព្ទដៃ\", \"tone\": \"good\", \"at\": 31.3}}\n  - 33.22–40.74s  checklist: {\"title\": \"អត្ថប្រយោជន៍\", \"items\": [\"*ងាយស្រួល*\", \"សន្សំ *ពេលវេលា*\", \"គ្រប់ *ទីកន្លែង*\"], \"active\": [34.2, 38.2, 40.1]}\n  - 40.74–44.34s  title: {\"kicker\": \"មានសំណួរចម្ងល់?\", \"text\": \"*ខមិន* នៅ\\nខាងក្រោម\"}\n  - 44.34–48.5s  cta: {\"text\": \"ចំណេះដឹង *AI*\\nបែបនេះ\", \"keyword\": \"coHub\", \"verb\": \"Follow\"}\n\nKHMER CAPTIONS\n- Split words with Intl.Segmenter(\"km\", granularity word). Every chunk and every word is timed on the voice itself (scripts/sync_captions.py), never spread over the SRT line by length. Captions = script = what is said.\n- *word* = accent colour highlight.\n\nFACE-SAFE RULES (measured per clip, not fixed)\n- Person matte: scripts/make_matte.py (MediaPipe, the chair stays out).\n- Measure hair top (3rd percentile), head centre/width and chin (shoulder line + 0.15 x head width).\n- Solve zoom (max 1.32x) and crop so the hair line sits at hair_target.\n- No graphic may cover the eyes or face. The content zone ends at least 60 px above the hair line.\n- Scale any card that doesn't fit; never overflow it.\n- Captions go under the chin when there's room above the platform UI, otherwise above the head.\n- Scrims and grids stop 40 px below the hair line. Pills and tags never wrap.\n\nAUDIO\n- Voice: highpass 80 Hz, then loudnorm I=-14 TP=-1.5 LRA=11.\n- SFX: the real recordings of this style (assets/sfx/real-sfx.flac, scripts/real_sfx.py), placed on the scene and item times, then aresample 48k and alimiter. Final peak at most -1 dBTP.\n- Punch-in zoom (about 6–8 %) on alternate caption lines.\n- Skin lift only if the face is dark (brightness 1.0–1.2x, contrast +4 %, ivory warm).\n- Wall recolour through the matte (the person stays untouched)."
  },
  "s04": {
   "video": "../media/edit-pack/04-cream-quote.mp4",
   "poster": "../media/edit-pack/04-cream-quote.jpg",
   "wide": false,
   "spec": "# PROMPT 04 — Cream Minimal  (style id: 04-cream-quote)\n# Output: videos/04_04-cream-quote.mp4   |   Canvas 1080x1920, 30 fps, H.264 + AAC\n\nEdit the talking-head B-roll \"00_BROLL_original_hhh.mp4\" in the \"Cream Minimal\" style.\nKeep the speaker's face clean and never covered. Use one consistent look for the whole video.\n\nFAST PATH (with the video-edit skill from this pack installed: gives an identical result; run from the skill folder)\n  ffmpeg -i 00_BROLL_original_hhh.mp4 -vf scale=1080:1920:flags=lanczos,fps=30 -c:v libx264 -crf 16 -c:a aac seg.mp4\n  python3 scripts/sync_captions.py seg.mp4 content/ai-on-mobile.json   (your own clip: always; this clip is already measured)\n  python3 scripts/make_matte.py seg.mp4 mask/\n  mkdir -p fr ov\n  python3 scripts/framing.py mask --style 04-cream-quote --footage seg.mp4 --out fr/04-cream-quote.json\n  node scripts/render_overlay.js content/ai-on-mobile.json 04-cream-quote ov/04-cream-quote --framing fr/04-cream-quote.json\n  python3 scripts/compose.py --style 04-cream-quote --footage seg.mp4 --overlay ov/04-cream-quote --matte mask --framing fr/04-cream-quote.json --content content/ai-on-mobile.json --out 04_04-cream-quote.mp4\n  python3 scripts/sync_captions.py 04_04-cream-quote.mp4 content/ai-on-mobile.json --check   (every caption on its words)\n  python3 scripts/check_face_safety.py --overlay ov/04-cream-quote --framing fr/04-cream-quote.json --style 04-cream-quote   (must PASS)\n\nSTYLE SPEC (when rebuilding by hand)\n- Look: cream card over footage, serif italic accent. Best for: Mindset, quotes, calm premium.\n- Feel of the motion: slow fade.\n- Layout \"full\": speaker footage at x0 y0 1080x1920, base zoom 1.0, hair line target 0.36 of the footage height.\n- Palette: bg #F4EFE6 · surface #F8F4EC · line #E2D9C9 · text #1B1A17 · muted #7A7266 · ACCENT #2F6F4F · warn #B5472E.\n- Fonts: Kantumruy Pro (Khmer), Inter (Latin), Instrument Serif italic (accent words), JetBrains Mono (labels and numbers).\n- Content zone x96 y200 888x700. Caption baseline y1688.\n- Decor: scrim-bottom.\n- Motion: entrance \"rise\", cards \"fade\", captions \"fade\", enter 0.7 s, rise 18 px, blur 0 px, stagger 0.12 s. Use easeOutCubic, no bounce unless the kind is sticker.\n- Colour grade: eq=contrast=1.02:brightness=0.02:saturation=0.9,colorbalance=rh=0.02:bh=-0.02.\n- Wall recolour (background only, through the matte): tint #E8D9C0, mix 0.55, saturation 0.3, lift 0.08.\n- Sound world: tea room. Real recordings only: new scene = cloth-move (soft); list items stay silent; last card = glass-bell (soft). Nothing that does not fit this place.\n\nSOURCE\n- B-roll: 00_BROLL_original_hhh.mp4 (720x1280, 48.5 s, Khmer voice talking head). Upscale it to 1080x1920 at 30 fps (lanczos) before editing.\n- Captions: source/video_subtitles.srt (14 cues). Spell the brand \"coHub\" (the ASR wrote KOHUB).\n- Scene/caption plan: content/ai-on-mobile.json in the Skill (12 scenes, 43 Khmer caption chunks, times already measured on this clip).\n\nSCENES (same for every style; every time is measured on the voice, a line or item appears when it is said)\n  - 0–1.6s  title: {\"kicker\": \"AI · MOBILE\", \"text\": \"AI ប្រើបានតែលើ\\n*កុំព្យូទ័រ* មែន?\"}\n  - 1.6–3.96s  title: {\"kicker\": \"ចម្លើយ\", \"text\": \"*មិនមែនទេ*!\\nទូរស័ព្ទដៃក៏បាន\"}\n  - 3.96–6.6s  title: {\"kicker\": \"សមត្ថភាព AI\", \"text\": \"*អភិវឌ្ឍ* ពីមួយជំនាន់\\nទៅមួយជំនាន់\"}\n  - 6.6–10.24s  title: {\"kicker\": \"ឥឡូវនេះ\", \"text\": \"AI ធ្វើការលើ\\n*ទូរស័ព្ទដៃ* បាន\"}\n  - 10.24–14.44s  checklist: {\"title\": \"មុខងារ *AI* លើទូរស័ព្ទ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"បង្កើត *Poster*\", \"សរសេរ *Coding*\"], \"active\": [11.2, 12.34, 13.36]}\n  - 14.44–18.66s  title: {\"kicker\": \"សូម្បីតែ\", \"text\": \"បង្កើត *Game*\\nលើទូរស័ព្ទដៃ\"}\n  - 18.66–22.7s  checklist: {\"title\": \"AI ដែលយើងប្រើ\", \"items\": [\"*Claude*\", \"*ChatGPT*\", \"*Gemini*\"], \"active\": [19.18, 19.62, 20.64]}\n  - 22.7–28.58s  checklist: {\"title\": \"*ពីមុន* ត្រូវប្រើកុំព្យូទ័រ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"សរសេរ *កូដ*\", \"លើ *កុំព្យូទ័រ*\"], \"active\": [23.62, 24.8, 28.0]}\n  - 28.58–33.22s  vs: {\"title\": \"*បច្ចុប្បន្ន* AI បានវិវត្ត\", \"left\": {\"tag\": \"ពីមុន\", \"text\": \"*Chatbot*\\nទទេ\", \"tone\": \"bad\", \"at\": 30.2}, \"right\": {\"tag\": \"ឥឡូវ\", \"text\": \"*Cowork*\\nលើទូរស័ព្ទដៃ\", \"tone\": \"good\", \"at\": 31.3}}\n  - 33.22–40.74s  checklist: {\"title\": \"អត្ថប្រយោជន៍\", \"items\": [\"*ងាយស្រួល*\", \"សន្សំ *ពេលវេលា*\", \"គ្រប់ *ទីកន្លែង*\"], \"active\": [34.2, 38.2, 40.1]}\n  - 40.74–44.34s  title: {\"kicker\": \"មានសំណួរចម្ងល់?\", \"text\": \"*ខមិន* នៅ\\nខាងក្រោម\"}\n  - 44.34–48.5s  cta: {\"text\": \"ចំណេះដឹង *AI*\\nបែបនេះ\", \"keyword\": \"coHub\", \"verb\": \"Follow\"}\n\nKHMER CAPTIONS\n- Split words with Intl.Segmenter(\"km\", granularity word). Every chunk and every word is timed on the voice itself (scripts/sync_captions.py), never spread over the SRT line by length. Captions = script = what is said.\n- *word* = accent colour highlight.\n\nFACE-SAFE RULES (measured per clip, not fixed)\n- Person matte: scripts/make_matte.py (MediaPipe, the chair stays out).\n- Measure hair top (3rd percentile), head centre/width and chin (shoulder line + 0.15 x head width).\n- Solve zoom (max 1.32x) and crop so the hair line sits at hair_target.\n- No graphic may cover the eyes or face. The content zone ends at least 60 px above the hair line.\n- Scale any card that doesn't fit; never overflow it.\n- Captions go under the chin when there's room above the platform UI, otherwise above the head.\n- Scrims and grids stop 40 px below the hair line. Pills and tags never wrap.\n\nAUDIO\n- Voice: highpass 80 Hz, then loudnorm I=-14 TP=-1.5 LRA=11.\n- SFX: the real recordings of this style (assets/sfx/real-sfx.flac, scripts/real_sfx.py), placed on the scene and item times, then aresample 48k and alimiter. Final peak at most -1 dBTP.\n- Punch-in zoom (about 6–8 %) on alternate caption lines.\n- Skin lift only if the face is dark (brightness 1.0–1.2x, contrast +4 %, ivory warm).\n- Wall recolour through the matte (the person stays untouched)."
  },
  "s05": {
   "video": "../media/edit-pack/05-dark-split.mp4",
   "poster": "../media/edit-pack/05-dark-split.jpg",
   "wide": false,
   "spec": "# PROMPT 05 — Dark Split 50/50  (style id: 05-dark-split)\n# Output: videos/05_05-dark-split.mp4   |   Canvas 1080x1920, 30 fps, H.264 + AAC\n\nEdit the talking-head B-roll \"00_BROLL_original_hhh.mp4\" in the \"Dark Split 50/50\" style.\nKeep the speaker's face clean and never covered. Use one consistent look for the whole video.\n\nFAST PATH (with the video-edit skill from this pack installed: gives an identical result; run from the skill folder)\n  ffmpeg -i 00_BROLL_original_hhh.mp4 -vf scale=1080:1920:flags=lanczos,fps=30 -c:v libx264 -crf 16 -c:a aac seg.mp4\n  python3 scripts/sync_captions.py seg.mp4 content/ai-on-mobile.json   (your own clip: always; this clip is already measured)\n  python3 scripts/make_matte.py seg.mp4 mask/\n  mkdir -p fr ov\n  python3 scripts/framing.py mask --style 05-dark-split --footage seg.mp4 --out fr/05-dark-split.json\n  node scripts/render_overlay.js content/ai-on-mobile.json 05-dark-split ov/05-dark-split --framing fr/05-dark-split.json\n  python3 scripts/compose.py --style 05-dark-split --footage seg.mp4 --overlay ov/05-dark-split --matte mask --framing fr/05-dark-split.json --content content/ai-on-mobile.json --out 05_05-dark-split.mp4\n  python3 scripts/sync_captions.py 05_05-dark-split.mp4 content/ai-on-mobile.json --check   (every caption on its words)\n  python3 scripts/check_face_safety.py --overlay ov/05-dark-split --framing fr/05-dark-split.json --style 05-dark-split   (must PASS)\n\nSTYLE SPEC (when rebuilding by hand)\n- Look: top half stage, speaker bottom half. Best for: Step-by-step teaching, comparisons.\n- Feel of the motion: rise, glowing active row.\n- Layout \"split\": speaker footage at x0 y960 1080x960, base zoom 1.15, hair line target 0.07 of the footage height.\n- Palette: bg #08080A · surface #121217 · line #23232B · text #F3F4F8 · muted #8C8F9C · ACCENT #4CC2FF · warn #FF5A5F.\n- Fonts: Kantumruy Pro (Khmer), Inter (Latin), Instrument Serif italic (accent words), JetBrains Mono (labels and numbers).\n- Content zone x72 y100 936x760. Caption baseline y950.\n- Decor: stage-split.\n- Motion: entrance \"rise\", cards \"rise\", captions \"pop\". Use easeOutCubic, no bounce unless the kind is sticker.\n- Colour grade: eq=contrast=1.05:saturation=0.95.\n- Wall recolour (background only, through the matte): tint #0B1E2B, mix 0.65, saturation 0.2, lift 0.0.\n- Sound world: theatre: curtain and light board. Real recordings only: new scene = cloth-shake (hall); list item = switch (hall); last card = cloth-shake (hall). Nothing that does not fit this place.\n\nSOURCE\n- B-roll: 00_BROLL_original_hhh.mp4 (720x1280, 48.5 s, Khmer voice talking head). Upscale it to 1080x1920 at 30 fps (lanczos) before editing.\n- Captions: source/video_subtitles.srt (14 cues). Spell the brand \"coHub\" (the ASR wrote KOHUB).\n- Scene/caption plan: content/ai-on-mobile.json in the Skill (12 scenes, 43 Khmer caption chunks, times already measured on this clip).\n\nSCENES (same for every style; every time is measured on the voice, a line or item appears when it is said)\n  - 0–1.6s  title: {\"kicker\": \"AI · MOBILE\", \"text\": \"AI ប្រើបានតែលើ\\n*កុំព្យូទ័រ* មែន?\"}\n  - 1.6–3.96s  title: {\"kicker\": \"ចម្លើយ\", \"text\": \"*មិនមែនទេ*!\\nទូរស័ព្ទដៃក៏បាន\"}\n  - 3.96–6.6s  title: {\"kicker\": \"សមត្ថភាព AI\", \"text\": \"*អភិវឌ្ឍ* ពីមួយជំនាន់\\nទៅមួយជំនាន់\"}\n  - 6.6–10.24s  title: {\"kicker\": \"ឥឡូវនេះ\", \"text\": \"AI ធ្វើការលើ\\n*ទូរស័ព្ទដៃ* បាន\"}\n  - 10.24–14.44s  checklist: {\"title\": \"មុខងារ *AI* លើទូរស័ព្ទ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"បង្កើត *Poster*\", \"សរសេរ *Coding*\"], \"active\": [11.2, 12.34, 13.36]}\n  - 14.44–18.66s  title: {\"kicker\": \"សូម្បីតែ\", \"text\": \"បង្កើត *Game*\\nលើទូរស័ព្ទដៃ\"}\n  - 18.66–22.7s  checklist: {\"title\": \"AI ដែលយើងប្រើ\", \"items\": [\"*Claude*\", \"*ChatGPT*\", \"*Gemini*\"], \"active\": [19.18, 19.62, 20.64]}\n  - 22.7–28.58s  checklist: {\"title\": \"*ពីមុន* ត្រូវប្រើកុំព្យូទ័រ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"សរសេរ *កូដ*\", \"លើ *កុំព្យូទ័រ*\"], \"active\": [23.62, 24.8, 28.0]}\n  - 28.58–33.22s  vs: {\"title\": \"*បច្ចុប្បន្ន* AI បានវិវត្ត\", \"left\": {\"tag\": \"ពីមុន\", \"text\": \"*Chatbot*\\nទទេ\", \"tone\": \"bad\", \"at\": 30.2}, \"right\": {\"tag\": \"ឥឡូវ\", \"text\": \"*Cowork*\\nលើទូរស័ព្ទដៃ\", \"tone\": \"good\", \"at\": 31.3}}\n  - 33.22–40.74s  checklist: {\"title\": \"អត្ថប្រយោជន៍\", \"items\": [\"*ងាយស្រួល*\", \"សន្សំ *ពេលវេលា*\", \"គ្រប់ *ទីកន្លែង*\"], \"active\": [34.2, 38.2, 40.1]}\n  - 40.74–44.34s  title: {\"kicker\": \"មានសំណួរចម្ងល់?\", \"text\": \"*ខមិន* នៅ\\nខាងក្រោម\"}\n  - 44.34–48.5s  cta: {\"text\": \"ចំណេះដឹង *AI*\\nបែបនេះ\", \"keyword\": \"coHub\", \"verb\": \"Follow\"}\n\nKHMER CAPTIONS\n- Split words with Intl.Segmenter(\"km\", granularity word). Every chunk and every word is timed on the voice itself (scripts/sync_captions.py), never spread over the SRT line by length. Captions = script = what is said.\n- *word* = accent colour highlight.\n\nFACE-SAFE RULES (measured per clip, not fixed)\n- Person matte: scripts/make_matte.py (MediaPipe, the chair stays out).\n- Measure hair top (3rd percentile), head centre/width and chin (shoulder line + 0.15 x head width).\n- Solve zoom (max 1.32x) and crop so the hair line sits at hair_target.\n- No graphic may cover the eyes or face. The content zone ends at least 60 px above the hair line.\n- Scale any card that doesn't fit; never overflow it.\n- Captions go under the chin when there's room above the platform UI, otherwise above the head.\n- Scrims and grids stop 40 px below the hair line. Pills and tags never wrap.\n\nAUDIO\n- Voice: highpass 80 Hz, then loudnorm I=-14 TP=-1.5 LRA=11.\n- SFX: the real recordings of this style (assets/sfx/real-sfx.flac, scripts/real_sfx.py), placed on the scene and item times, then aresample 48k and alimiter. Final peak at most -1 dBTP.\n- Punch-in zoom (about 6–8 %) on alternate caption lines.\n- Skin lift only if the face is dark (brightness 1.0–1.2x, contrast +4 %, ivory warm).\n- Wall recolour through the matte (the person stays untouched)."
  },
  "s06": {
   "video": "../media/edit-pack/06-caution-tape.mp4",
   "poster": "../media/edit-pack/06-caution-tape.jpg",
   "wide": false,
   "spec": "# PROMPT 06 — Caution Tape Grid  (style id: 06-caution-tape)\n# Output: videos/06_06-caution-tape.mp4   |   Canvas 1080x1920, 30 fps, H.264 + AAC\n\nEdit the talking-head B-roll \"00_BROLL_original_hhh.mp4\" in the \"Caution Tape Grid\" style.\nKeep the speaker's face clean and never covered. Use one consistent look for the whole video.\n\nFAST PATH (with the video-edit skill from this pack installed: gives an identical result; run from the skill folder)\n  ffmpeg -i 00_BROLL_original_hhh.mp4 -vf scale=1080:1920:flags=lanczos,fps=30 -c:v libx264 -crf 16 -c:a aac seg.mp4\n  python3 scripts/sync_captions.py seg.mp4 content/ai-on-mobile.json   (your own clip: always; this clip is already measured)\n  python3 scripts/make_matte.py seg.mp4 mask/\n  mkdir -p fr ov\n  python3 scripts/framing.py mask --style 06-caution-tape --footage seg.mp4 --out fr/06-caution-tape.json\n  node scripts/render_overlay.js content/ai-on-mobile.json 06-caution-tape ov/06-caution-tape --framing fr/06-caution-tape.json\n  python3 scripts/compose.py --style 06-caution-tape --footage seg.mp4 --overlay ov/06-caution-tape --matte mask --framing fr/06-caution-tape.json --content content/ai-on-mobile.json --out 06_06-caution-tape.mp4\n  python3 scripts/sync_captions.py 06_06-caution-tape.mp4 content/ai-on-mobile.json --check   (every caption on its words)\n  python3 scripts/check_face_safety.py --overlay ov/06-caution-tape --framing fr/06-caution-tape.json --style 06-caution-tape   (must PASS)\n\nSTYLE SPEC (when rebuilding by hand)\n- Look: full-bleed, grid + hazard tape. Best for: Warnings, mistakes, 'don't do this'.\n- Feel of the motion: side slides, boxed captions.\n- Layout \"full\": speaker footage at x0 y0 1080x1920, base zoom 1.0, hair line target 0.37 of the footage height.\n- Palette: bg #0B0B0B · surface #151515 · line #2A2A2A · text #F5F5F5 · muted #8F8F8F · ACCENT #FFC21A · warn #FF4D4D.\n- Fonts: Kantumruy Pro (Khmer), Inter (Latin), Instrument Serif italic (accent words), JetBrains Mono (labels and numbers).\n- Content zone x72 y250 936x640. Caption baseline y1688.\n- Decor: grid-top, tape.\n- Motion: entrance \"slide\", cards \"slide\", captions \"box\", enter 0.34 s, stagger 0.08 s. Use easeOutCubic, no bounce unless the kind is sticker.\n- Colour grade: eq=contrast=1.08:saturation=0.92.\n- Wall recolour (background only, through the matte): tint #2A2412, mix 0.55, saturation 0.2, lift -0.03.\n- Sound world: building site. Real recordings only: new scene = tarp-whoosh; list item = metal-clank; last card = anvil (low). Nothing that does not fit this place.\n\nSOURCE\n- B-roll: 00_BROLL_original_hhh.mp4 (720x1280, 48.5 s, Khmer voice talking head). Upscale it to 1080x1920 at 30 fps (lanczos) before editing.\n- Captions: source/video_subtitles.srt (14 cues). Spell the brand \"coHub\" (the ASR wrote KOHUB).\n- Scene/caption plan: content/ai-on-mobile.json in the Skill (12 scenes, 43 Khmer caption chunks, times already measured on this clip).\n\nSCENES (same for every style; every time is measured on the voice, a line or item appears when it is said)\n  - 0–1.6s  title: {\"kicker\": \"AI · MOBILE\", \"text\": \"AI ប្រើបានតែលើ\\n*កុំព្យូទ័រ* មែន?\"}\n  - 1.6–3.96s  title: {\"kicker\": \"ចម្លើយ\", \"text\": \"*មិនមែនទេ*!\\nទូរស័ព្ទដៃក៏បាន\"}\n  - 3.96–6.6s  title: {\"kicker\": \"សមត្ថភាព AI\", \"text\": \"*អភិវឌ្ឍ* ពីមួយជំនាន់\\nទៅមួយជំនាន់\"}\n  - 6.6–10.24s  title: {\"kicker\": \"ឥឡូវនេះ\", \"text\": \"AI ធ្វើការលើ\\n*ទូរស័ព្ទដៃ* បាន\"}\n  - 10.24–14.44s  checklist: {\"title\": \"មុខងារ *AI* លើទូរស័ព្ទ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"បង្កើត *Poster*\", \"សរសេរ *Coding*\"], \"active\": [11.2, 12.34, 13.36]}\n  - 14.44–18.66s  title: {\"kicker\": \"សូម្បីតែ\", \"text\": \"បង្កើត *Game*\\nលើទូរស័ព្ទដៃ\"}\n  - 18.66–22.7s  checklist: {\"title\": \"AI ដែលយើងប្រើ\", \"items\": [\"*Claude*\", \"*ChatGPT*\", \"*Gemini*\"], \"active\": [19.18, 19.62, 20.64]}\n  - 22.7–28.58s  checklist: {\"title\": \"*ពីមុន* ត្រូវប្រើកុំព្យូទ័រ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"សរសេរ *កូដ*\", \"លើ *កុំព្យូទ័រ*\"], \"active\": [23.62, 24.8, 28.0]}\n  - 28.58–33.22s  vs: {\"title\": \"*បច្ចុប្បន្ន* AI បានវិវត្ត\", \"left\": {\"tag\": \"ពីមុន\", \"text\": \"*Chatbot*\\nទទេ\", \"tone\": \"bad\", \"at\": 30.2}, \"right\": {\"tag\": \"ឥឡូវ\", \"text\": \"*Cowork*\\nលើទូរស័ព្ទដៃ\", \"tone\": \"good\", \"at\": 31.3}}\n  - 33.22–40.74s  checklist: {\"title\": \"អត្ថប្រយោជន៍\", \"items\": [\"*ងាយស្រួល*\", \"សន្សំ *ពេលវេលា*\", \"គ្រប់ *ទីកន្លែង*\"], \"active\": [34.2, 38.2, 40.1]}\n  - 40.74–44.34s  title: {\"kicker\": \"មានសំណួរចម្ងល់?\", \"text\": \"*ខមិន* នៅ\\nខាងក្រោម\"}\n  - 44.34–48.5s  cta: {\"text\": \"ចំណេះដឹង *AI*\\nបែបនេះ\", \"keyword\": \"coHub\", \"verb\": \"Follow\"}\n\nKHMER CAPTIONS\n- Split words with Intl.Segmenter(\"km\", granularity word). Every chunk and every word is timed on the voice itself (scripts/sync_captions.py), never spread over the SRT line by length. Captions = script = what is said.\n- *word* = accent colour highlight.\n\nFACE-SAFE RULES (measured per clip, not fixed)\n- Person matte: scripts/make_matte.py (MediaPipe, the chair stays out).\n- Measure hair top (3rd percentile), head centre/width and chin (shoulder line + 0.15 x head width).\n- Solve zoom (max 1.32x) and crop so the hair line sits at hair_target.\n- No graphic may cover the eyes or face. The content zone ends at least 60 px above the hair line.\n- Scale any card that doesn't fit; never overflow it.\n- Captions go under the chin when there's room above the platform UI, otherwise above the head.\n- Scrims and grids stop 40 px below the hair line. Pills and tags never wrap.\n\nAUDIO\n- Voice: highpass 80 Hz, then loudnorm I=-14 TP=-1.5 LRA=11.\n- SFX: the real recordings of this style (assets/sfx/real-sfx.flac, scripts/real_sfx.py), placed on the scene and item times, then aresample 48k and alimiter. Final peak at most -1 dBTP.\n- Punch-in zoom (about 6–8 %) on alternate caption lines.\n- Skin lift only if the face is dark (brightness 1.0–1.2x, contrast +4 %, ivory warm).\n- Wall recolour through the matte (the person stays untouched)."
  },
  "s07": {
   "video": "../media/edit-pack/07-behind-matte.mp4",
   "poster": "../media/edit-pack/07-behind-matte.jpg",
   "wide": false,
   "spec": "# PROMPT 07 — Behind-Speaker Matte  (style id: 07-behind-matte)\n# Output: videos/07_07-behind-matte.mp4   |   Canvas 1080x1920, 30 fps, H.264 + AAC\n\nEdit the talking-head B-roll \"00_BROLL_original_hhh.mp4\" in the \"Behind-Speaker Matte\" style.\nKeep the speaker's face clean and never covered. Use one consistent look for the whole video.\n\nFAST PATH (with the video-edit skill from this pack installed: gives an identical result; run from the skill folder)\n  ffmpeg -i 00_BROLL_original_hhh.mp4 -vf scale=1080:1920:flags=lanczos,fps=30 -c:v libx264 -crf 16 -c:a aac seg.mp4\n  python3 scripts/sync_captions.py seg.mp4 content/ai-on-mobile.json   (your own clip: always; this clip is already measured)\n  python3 scripts/make_matte.py seg.mp4 mask/\n  mkdir -p fr ov\n  python3 scripts/framing.py mask --style 07-behind-matte --footage seg.mp4 --out fr/07-behind-matte.json\n  node scripts/render_overlay.js content/ai-on-mobile.json 07-behind-matte ov/07-behind-matte --framing fr/07-behind-matte.json\n  python3 scripts/compose.py --style 07-behind-matte --footage seg.mp4 --overlay ov/07-behind-matte --matte mask --framing fr/07-behind-matte.json --content content/ai-on-mobile.json --out 07_07-behind-matte.mp4\n  python3 scripts/sync_captions.py 07_07-behind-matte.mp4 content/ai-on-mobile.json --check   (every caption on its words)\n  python3 scripts/check_face_safety.py --overlay ov/07-behind-matte --framing fr/07-behind-matte.json --style 07-behind-matte   (must PASS)\n\nSTYLE SPEC (when rebuilding by hand)\n- Look: cards BEHIND the speaker (cutout). Best for: Proof, case studies, premium explainers.\n- Feel of the motion: 3D tilt-up.\n- Layout \"matte\": speaker footage at x0 y0 1080x1920, CUTOUT from the matte: graphics render in two layers (back layer behind the person, captions in front); hair line target 0.33 of the footage height.\n- Palette: bg #0A0C0B · surface #121614 · line #26302B · text #F3F1EA · muted #9A9F98 · ACCENT #E9B949 · warn #FF5A5F.\n- Fonts: Kantumruy Pro (Khmer), Inter (Latin), Instrument Serif italic (accent words), JetBrains Mono (labels and numbers).\n- Content zone x72 y150 936x900. Caption baseline y1688.\n- Decor: depth-grid, diag.\n- Motion: entrance \"tilt\", cards \"tilt\", captions \"pop\", enter 0.5 s. Use easeOutCubic, no bounce unless the kind is sticker.\n- Colour grade: eq=contrast=1.07:saturation=0.95.\n- Wall recolour (background only, through the matte): tint #163024, mix 0.75, saturation 0.15, lift -0.06.\n- Sound world: photo studio. Real recordings only: new scene = camera-flash, camera-flash (low); list item = zipper (high); last card = camera-flash. Nothing that does not fit this place.\n\nSOURCE\n- B-roll: 00_BROLL_original_hhh.mp4 (720x1280, 48.5 s, Khmer voice talking head). Upscale it to 1080x1920 at 30 fps (lanczos) before editing.\n- Captions: source/video_subtitles.srt (14 cues). Spell the brand \"coHub\" (the ASR wrote KOHUB).\n- Scene/caption plan: content/ai-on-mobile.json in the Skill (12 scenes, 43 Khmer caption chunks, times already measured on this clip).\n\nSCENES (same for every style; every time is measured on the voice, a line or item appears when it is said)\n  - 0–1.6s  title: {\"kicker\": \"AI · MOBILE\", \"text\": \"AI ប្រើបានតែលើ\\n*កុំព្យូទ័រ* មែន?\"}\n  - 1.6–3.96s  title: {\"kicker\": \"ចម្លើយ\", \"text\": \"*មិនមែនទេ*!\\nទូរស័ព្ទដៃក៏បាន\"}\n  - 3.96–6.6s  title: {\"kicker\": \"សមត្ថភាព AI\", \"text\": \"*អភិវឌ្ឍ* ពីមួយជំនាន់\\nទៅមួយជំនាន់\"}\n  - 6.6–10.24s  title: {\"kicker\": \"ឥឡូវនេះ\", \"text\": \"AI ធ្វើការលើ\\n*ទូរស័ព្ទដៃ* បាន\"}\n  - 10.24–14.44s  checklist: {\"title\": \"មុខងារ *AI* លើទូរស័ព្ទ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"បង្កើត *Poster*\", \"សរសេរ *Coding*\"], \"active\": [11.2, 12.34, 13.36]}\n  - 14.44–18.66s  title: {\"kicker\": \"សូម្បីតែ\", \"text\": \"បង្កើត *Game*\\nលើទូរស័ព្ទដៃ\"}\n  - 18.66–22.7s  checklist: {\"title\": \"AI ដែលយើងប្រើ\", \"items\": [\"*Claude*\", \"*ChatGPT*\", \"*Gemini*\"], \"active\": [19.18, 19.62, 20.64]}\n  - 22.7–28.58s  checklist: {\"title\": \"*ពីមុន* ត្រូវប្រើកុំព្យូទ័រ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"សរសេរ *កូដ*\", \"លើ *កុំព្យូទ័រ*\"], \"active\": [23.62, 24.8, 28.0]}\n  - 28.58–33.22s  vs: {\"title\": \"*បច្ចុប្បន្ន* AI បានវិវត្ត\", \"left\": {\"tag\": \"ពីមុន\", \"text\": \"*Chatbot*\\nទទេ\", \"tone\": \"bad\", \"at\": 30.2}, \"right\": {\"tag\": \"ឥឡូវ\", \"text\": \"*Cowork*\\nលើទូរស័ព្ទដៃ\", \"tone\": \"good\", \"at\": 31.3}}\n  - 33.22–40.74s  checklist: {\"title\": \"អត្ថប្រយោជន៍\", \"items\": [\"*ងាយស្រួល*\", \"សន្សំ *ពេលវេលា*\", \"គ្រប់ *ទីកន្លែង*\"], \"active\": [34.2, 38.2, 40.1]}\n  - 40.74–44.34s  title: {\"kicker\": \"មានសំណួរចម្ងល់?\", \"text\": \"*ខមិន* នៅ\\nខាងក្រោម\"}\n  - 44.34–48.5s  cta: {\"text\": \"ចំណេះដឹង *AI*\\nបែបនេះ\", \"keyword\": \"coHub\", \"verb\": \"Follow\"}\n\nKHMER CAPTIONS\n- Split words with Intl.Segmenter(\"km\", granularity word). Every chunk and every word is timed on the voice itself (scripts/sync_captions.py), never spread over the SRT line by length. Captions = script = what is said.\n- *word* = accent colour highlight.\n\nFACE-SAFE RULES (measured per clip, not fixed)\n- Person matte: scripts/make_matte.py (MediaPipe, the chair stays out).\n- Measure hair top (3rd percentile), head centre/width and chin (shoulder line + 0.15 x head width).\n- Solve zoom (max 1.32x) and crop so the hair line sits at hair_target.\n- No graphic may cover the eyes or face. The content zone ends at least 60 px above the hair line.\n- Scale any card that doesn't fit; never overflow it.\n- Captions go under the chin when there's room above the platform UI, otherwise above the head.\n- Scrims and grids stop 40 px below the hair line. Pills and tags never wrap.\n\nAUDIO\n- Voice: highpass 80 Hz, then loudnorm I=-14 TP=-1.5 LRA=11.\n- SFX: the real recordings of this style (assets/sfx/real-sfx.flac, scripts/real_sfx.py), placed on the scene and item times, then aresample 48k and alimiter. Final peak at most -1 dBTP.\n- Punch-in zoom (about 6–8 %) on alternate caption lines.\n- Skin lift only if the face is dark (brightness 1.0–1.2x, contrast +4 %, ivory warm).\n- Wall recolour through the matte (the person stays untouched)."
  },
  "s08": {
   "video": "../media/edit-pack/08-news-frame.mp4",
   "poster": "../media/edit-pack/08-news-frame.jpg",
   "wide": false,
   "spec": "# PROMPT 08 — Black-Gold News Frame  (style id: 08-news-frame)\n# Output: videos/08_08-news-frame.mp4   |   Canvas 1080x1920, 30 fps, H.264 + AAC\n\nEdit the talking-head B-roll \"00_BROLL_original_hhh.mp4\" in the \"Black-Gold News Frame\" style.\nKeep the speaker's face clean and never covered. Use one consistent look for the whole video.\n\nFAST PATH (with the video-edit skill from this pack installed: gives an identical result; run from the skill folder)\n  ffmpeg -i 00_BROLL_original_hhh.mp4 -vf scale=1080:1920:flags=lanczos,fps=30 -c:v libx264 -crf 16 -c:a aac seg.mp4\n  python3 scripts/sync_captions.py seg.mp4 content/ai-on-mobile.json   (your own clip: always; this clip is already measured)\n  python3 scripts/make_matte.py seg.mp4 mask/\n  mkdir -p fr ov\n  python3 scripts/framing.py mask --style 08-news-frame --footage seg.mp4 --out fr/08-news-frame.json\n  node scripts/render_overlay.js content/ai-on-mobile.json 08-news-frame ov/08-news-frame --framing fr/08-news-frame.json\n  python3 scripts/compose.py --style 08-news-frame --footage seg.mp4 --overlay ov/08-news-frame --matte mask --framing fr/08-news-frame.json --content content/ai-on-mobile.json --out 08_08-news-frame.mp4\n  python3 scripts/sync_captions.py 08_08-news-frame.mp4 content/ai-on-mobile.json --check   (every caption on its words)\n  python3 scripts/check_face_safety.py --overlay ov/08-news-frame --framing fr/08-news-frame.json --style 08-news-frame   (must PASS)\n\nSTYLE SPEC (when rebuilding by hand)\n- Look: dot stage, framed footage, head breaks out, ticker. Best for: News, market updates, breaking info.\n- Feel of the motion: wipe, boxed captions.\n- Layout \"frame\": speaker footage at x72 y760 936x800, CUTOUT from the matte: graphics render in two layers (back layer behind the person, captions in front); hair line target 0.06 of the footage height.\n- Palette: bg #070709 · surface #121216 · line #2A2A30 · text #F6F3EC · muted #9A958A · ACCENT #F59E0B · warn #EF4444.\n- Fonts: Kantumruy Pro (Khmer), Inter (Latin), Instrument Serif italic (accent words), JetBrains Mono (labels and numbers).\n- Content zone x72 y200 936x900. Caption baseline y1540.\n- Decor: dots-top, frame, ticker.\n- Motion: entrance \"wipe\", cards \"wipe\", captions \"box\", enter 0.4 s. Use easeOutCubic, no bounce unless the kind is sticker.\n- Colour grade: eq=contrast=1.06:saturation=0.92,colorbalance=rh=0.02:bh=-0.03.\n- Wall recolour (background only, through the matte): tint #3A2A10, mix 0.5, saturation 0.25, lift -0.04.\n- Sound world: newsroom. Real recordings only: new scene = teletype; list item = typewriter-roll (high); last card = phone-pickup. Nothing that does not fit this place.\n\nSOURCE\n- B-roll: 00_BROLL_original_hhh.mp4 (720x1280, 48.5 s, Khmer voice talking head). Upscale it to 1080x1920 at 30 fps (lanczos) before editing.\n- Captions: source/video_subtitles.srt (14 cues). Spell the brand \"coHub\" (the ASR wrote KOHUB).\n- Scene/caption plan: content/ai-on-mobile.json in the Skill (12 scenes, 43 Khmer caption chunks, times already measured on this clip).\n\nSCENES (same for every style; every time is measured on the voice, a line or item appears when it is said)\n  - 0–1.6s  title: {\"kicker\": \"AI · MOBILE\", \"text\": \"AI ប្រើបានតែលើ\\n*កុំព្យូទ័រ* មែន?\"}\n  - 1.6–3.96s  title: {\"kicker\": \"ចម្លើយ\", \"text\": \"*មិនមែនទេ*!\\nទូរស័ព្ទដៃក៏បាន\"}\n  - 3.96–6.6s  title: {\"kicker\": \"សមត្ថភាព AI\", \"text\": \"*អភិវឌ្ឍ* ពីមួយជំនាន់\\nទៅមួយជំនាន់\"}\n  - 6.6–10.24s  title: {\"kicker\": \"ឥឡូវនេះ\", \"text\": \"AI ធ្វើការលើ\\n*ទូរស័ព្ទដៃ* បាន\"}\n  - 10.24–14.44s  checklist: {\"title\": \"មុខងារ *AI* លើទូរស័ព្ទ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"បង្កើត *Poster*\", \"សរសេរ *Coding*\"], \"active\": [11.2, 12.34, 13.36]}\n  - 14.44–18.66s  title: {\"kicker\": \"សូម្បីតែ\", \"text\": \"បង្កើត *Game*\\nលើទូរស័ព្ទដៃ\"}\n  - 18.66–22.7s  checklist: {\"title\": \"AI ដែលយើងប្រើ\", \"items\": [\"*Claude*\", \"*ChatGPT*\", \"*Gemini*\"], \"active\": [19.18, 19.62, 20.64]}\n  - 22.7–28.58s  checklist: {\"title\": \"*ពីមុន* ត្រូវប្រើកុំព្យូទ័រ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"សរសេរ *កូដ*\", \"លើ *កុំព្យូទ័រ*\"], \"active\": [23.62, 24.8, 28.0]}\n  - 28.58–33.22s  vs: {\"title\": \"*បច្ចុប្បន្ន* AI បានវិវត្ត\", \"left\": {\"tag\": \"ពីមុន\", \"text\": \"*Chatbot*\\nទទេ\", \"tone\": \"bad\", \"at\": 30.2}, \"right\": {\"tag\": \"ឥឡូវ\", \"text\": \"*Cowork*\\nលើទូរស័ព្ទដៃ\", \"tone\": \"good\", \"at\": 31.3}}\n  - 33.22–40.74s  checklist: {\"title\": \"អត្ថប្រយោជន៍\", \"items\": [\"*ងាយស្រួល*\", \"សន្សំ *ពេលវេលា*\", \"គ្រប់ *ទីកន្លែង*\"], \"active\": [34.2, 38.2, 40.1]}\n  - 40.74–44.34s  title: {\"kicker\": \"មានសំណួរចម្ងល់?\", \"text\": \"*ខមិន* នៅ\\nខាងក្រោម\"}\n  - 44.34–48.5s  cta: {\"text\": \"ចំណេះដឹង *AI*\\nបែបនេះ\", \"keyword\": \"coHub\", \"verb\": \"Follow\"}\n\nKHMER CAPTIONS\n- Split words with Intl.Segmenter(\"km\", granularity word). Every chunk and every word is timed on the voice itself (scripts/sync_captions.py), never spread over the SRT line by length. Captions = script = what is said.\n- *word* = accent colour highlight.\n\nFACE-SAFE RULES (measured per clip, not fixed)\n- Person matte: scripts/make_matte.py (MediaPipe, the chair stays out).\n- Measure hair top (3rd percentile), head centre/width and chin (shoulder line + 0.15 x head width).\n- Solve zoom (max 1.32x) and crop so the hair line sits at hair_target.\n- No graphic may cover the eyes or face. The content zone ends at least 60 px above the hair line.\n- Scale any card that doesn't fit; never overflow it.\n- Captions go under the chin when there's room above the platform UI, otherwise above the head.\n- Scrims and grids stop 40 px below the hair line. Pills and tags never wrap.\n\nAUDIO\n- Voice: highpass 80 Hz, then loudnorm I=-14 TP=-1.5 LRA=11.\n- SFX: the real recordings of this style (assets/sfx/real-sfx.flac, scripts/real_sfx.py), placed on the scene and item times, then aresample 48k and alimiter. Final peak at most -1 dBTP.\n- Punch-in zoom (about 6–8 %) on alternate caption lines.\n- Skin lift only if the face is dark (brightness 1.0–1.2x, contrast +4 %, ivory warm).\n- Wall recolour through the matte (the person stays untouched)."
  },
  "s09": {
   "video": "../media/edit-pack/09-above-kinetic.mp4",
   "poster": "../media/edit-pack/09-above-kinetic.jpg",
   "wide": false,
   "spec": "# PROMPT 09 — Above-Head Kinetic  (style id: 09-above-kinetic)\n# Output: videos/09_09-above-kinetic.mp4   |   Canvas 1080x1920, 30 fps, H.264 + AAC\n\nEdit the talking-head B-roll \"00_BROLL_original_hhh.mp4\" in the \"Above-Head Kinetic\" style.\nKeep the speaker's face clean and never covered. Use one consistent look for the whole video.\n\nFAST PATH (with the video-edit skill from this pack installed: gives an identical result; run from the skill folder)\n  ffmpeg -i 00_BROLL_original_hhh.mp4 -vf scale=1080:1920:flags=lanczos,fps=30 -c:v libx264 -crf 16 -c:a aac seg.mp4\n  python3 scripts/sync_captions.py seg.mp4 content/ai-on-mobile.json   (your own clip: always; this clip is already measured)\n  python3 scripts/make_matte.py seg.mp4 mask/\n  mkdir -p fr ov\n  python3 scripts/framing.py mask --style 09-above-kinetic --footage seg.mp4 --out fr/09-above-kinetic.json\n  node scripts/render_overlay.js content/ai-on-mobile.json 09-above-kinetic ov/09-above-kinetic --framing fr/09-above-kinetic.json\n  python3 scripts/compose.py --style 09-above-kinetic --footage seg.mp4 --overlay ov/09-above-kinetic --matte mask --framing fr/09-above-kinetic.json --content content/ai-on-mobile.json --out 09_09-above-kinetic.mp4\n  python3 scripts/sync_captions.py 09_09-above-kinetic.mp4 content/ai-on-mobile.json --check   (every caption on its words)\n  python3 scripts/check_face_safety.py --overlay ov/09-above-kinetic --framing fr/09-above-kinetic.json --style 09-above-kinetic   (must PASS)\n\nSTYLE SPEC (when rebuilding by hand)\n- Look: content above hair, step strip. Best for: Promos, energetic stories, lists.\n- Feel of the motion: slide + wipe title.\n- Layout \"above\": speaker footage at x0 y0 1080x1920, base zoom 1.15, hair line target 0.27 of the footage height.\n- Palette: bg #0B0B0D · surface #16161A · line #2B2B31 · text #FFFFFF · muted #9B9BA3 · ACCENT #FF5C39 · warn #FFB020.\n- Fonts: Kantumruy Pro (Khmer), Inter (Latin), Instrument Serif italic (accent words), JetBrains Mono (labels and numbers).\n- Content zone x72 y150 936x420. Caption baseline y1688.\n- Decor: scrim-top, steps.\n- Motion: entrance \"slide\", cards \"slide\", captions \"pop\", title \"wipe\", enter 0.34 s. Use easeOutCubic, no bounce unless the kind is sticker.\n- Colour grade: eq=contrast=1.06:saturation=1.0.\n- Wall recolour (background only, through the matte): tint #C8321E, mix 0.2, saturation 0.85, lift 0.0.\n- Sound world: sports hall. Real recordings only: new scene = air-swish (hall); list item = slap (hall); last card = applause. Nothing that does not fit this place.\n\nSOURCE\n- B-roll: 00_BROLL_original_hhh.mp4 (720x1280, 48.5 s, Khmer voice talking head). Upscale it to 1080x1920 at 30 fps (lanczos) before editing.\n- Captions: source/video_subtitles.srt (14 cues). Spell the brand \"coHub\" (the ASR wrote KOHUB).\n- Scene/caption plan: content/ai-on-mobile.json in the Skill (12 scenes, 43 Khmer caption chunks, times already measured on this clip).\n\nSCENES (same for every style; every time is measured on the voice, a line or item appears when it is said)\n  - 0–1.6s  title: {\"kicker\": \"AI · MOBILE\", \"text\": \"AI ប្រើបានតែលើ\\n*កុំព្យូទ័រ* មែន?\"}\n  - 1.6–3.96s  title: {\"kicker\": \"ចម្លើយ\", \"text\": \"*មិនមែនទេ*!\\nទូរស័ព្ទដៃក៏បាន\"}\n  - 3.96–6.6s  title: {\"kicker\": \"សមត្ថភាព AI\", \"text\": \"*អភិវឌ្ឍ* ពីមួយជំនាន់\\nទៅមួយជំនាន់\"}\n  - 6.6–10.24s  title: {\"kicker\": \"ឥឡូវនេះ\", \"text\": \"AI ធ្វើការលើ\\n*ទូរស័ព្ទដៃ* បាន\"}\n  - 10.24–14.44s  checklist: {\"title\": \"មុខងារ *AI* លើទូរស័ព្ទ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"បង្កើត *Poster*\", \"សរសេរ *Coding*\"], \"active\": [11.2, 12.34, 13.36]}\n  - 14.44–18.66s  title: {\"kicker\": \"សូម្បីតែ\", \"text\": \"បង្កើត *Game*\\nលើទូរស័ព្ទដៃ\"}\n  - 18.66–22.7s  checklist: {\"title\": \"AI ដែលយើងប្រើ\", \"items\": [\"*Claude*\", \"*ChatGPT*\", \"*Gemini*\"], \"active\": [19.18, 19.62, 20.64]}\n  - 22.7–28.58s  checklist: {\"title\": \"*ពីមុន* ត្រូវប្រើកុំព្យូទ័រ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"សរសេរ *កូដ*\", \"លើ *កុំព្យូទ័រ*\"], \"active\": [23.62, 24.8, 28.0]}\n  - 28.58–33.22s  vs: {\"title\": \"*បច្ចុប្បន្ន* AI បានវិវត្ត\", \"left\": {\"tag\": \"ពីមុន\", \"text\": \"*Chatbot*\\nទទេ\", \"tone\": \"bad\", \"at\": 30.2}, \"right\": {\"tag\": \"ឥឡូវ\", \"text\": \"*Cowork*\\nលើទូរស័ព្ទដៃ\", \"tone\": \"good\", \"at\": 31.3}}\n  - 33.22–40.74s  checklist: {\"title\": \"អត្ថប្រយោជន៍\", \"items\": [\"*ងាយស្រួល*\", \"សន្សំ *ពេលវេលា*\", \"គ្រប់ *ទីកន្លែង*\"], \"active\": [34.2, 38.2, 40.1]}\n  - 40.74–44.34s  title: {\"kicker\": \"មានសំណួរចម្ងល់?\", \"text\": \"*ខមិន* នៅ\\nខាងក្រោម\"}\n  - 44.34–48.5s  cta: {\"text\": \"ចំណេះដឹង *AI*\\nបែបនេះ\", \"keyword\": \"coHub\", \"verb\": \"Follow\"}\n\nKHMER CAPTIONS\n- Split words with Intl.Segmenter(\"km\", granularity word). Every chunk and every word is timed on the voice itself (scripts/sync_captions.py), never spread over the SRT line by length. Captions = script = what is said.\n- *word* = accent colour highlight.\n\nFACE-SAFE RULES (measured per clip, not fixed)\n- Person matte: scripts/make_matte.py (MediaPipe, the chair stays out).\n- Measure hair top (3rd percentile), head centre/width and chin (shoulder line + 0.15 x head width).\n- Solve zoom (max 1.32x) and crop so the hair line sits at hair_target.\n- No graphic may cover the eyes or face. The content zone ends at least 60 px above the hair line.\n- Scale any card that doesn't fit; never overflow it.\n- Captions go under the chin when there's room above the platform UI, otherwise above the head.\n- Scrims and grids stop 40 px below the hair line. Pills and tags never wrap.\n\nAUDIO\n- Voice: highpass 80 Hz, then loudnorm I=-14 TP=-1.5 LRA=11.\n- SFX: the real recordings of this style (assets/sfx/real-sfx.flac, scripts/real_sfx.py), placed on the scene and item times, then aresample 48k and alimiter. Final peak at most -1 dBTP.\n- Punch-in zoom (about 6–8 %) on alternate caption lines.\n- Skin lift only if the face is dark (brightness 1.0–1.2x, contrast +4 %, ivory warm).\n- Wall recolour through the matte (the person stays untouched)."
  },
  "s10": {
   "video": "../media/edit-pack/10-geek-stage.mp4",
   "poster": "../media/edit-pack/10-geek-stage.jpg",
   "wide": false,
   "spec": "# PROMPT 10 — Geek UI Stage  (style id: 10-geek-stage)\n# Output: videos/10_10-geek-stage.mp4   |   Canvas 1080x1920, 30 fps, H.264 + AAC\n\nEdit the talking-head B-roll \"00_BROLL_original_hhh.mp4\" in the \"Geek UI Stage\" style.\nKeep the speaker's face clean and never covered. Use one consistent look for the whole video.\n\nFAST PATH (with the video-edit skill from this pack installed: gives an identical result; run from the skill folder)\n  ffmpeg -i 00_BROLL_original_hhh.mp4 -vf scale=1080:1920:flags=lanczos,fps=30 -c:v libx264 -crf 16 -c:a aac seg.mp4\n  python3 scripts/sync_captions.py seg.mp4 content/ai-on-mobile.json   (your own clip: always; this clip is already measured)\n  python3 scripts/make_matte.py seg.mp4 mask/\n  mkdir -p fr ov\n  python3 scripts/framing.py mask --style 10-geek-stage --footage seg.mp4 --out fr/10-geek-stage.json\n  node scripts/render_overlay.js content/ai-on-mobile.json 10-geek-stage ov/10-geek-stage --framing fr/10-geek-stage.json\n  python3 scripts/compose.py --style 10-geek-stage --footage seg.mp4 --overlay ov/10-geek-stage --matte mask --framing fr/10-geek-stage.json --content content/ai-on-mobile.json --out 10_10-geek-stage.mp4\n  python3 scripts/sync_captions.py 10_10-geek-stage.mp4 content/ai-on-mobile.json --check   (every caption on its words)\n  python3 scripts/check_face_safety.py --overlay ov/10-geek-stage --framing fr/10-geek-stage.json --style 10-geek-stage   (must PASS)\n\nSTYLE SPEC (when rebuilding by hand)\n- Look: full motion UI, round PiP speaker. Best for: Deep explainers, systems, data.\n- Feel of the motion: typewriter title, karaoke captions.\n- Layout \"stage\": speaker in a CIRCLE PiP at x330 y1170 420x420, drawn ON TOP of all graphics, head = 45% of the window height, headroom 14%, glowing ring.\n- Palette: bg #050807 · surface #0C1210 · line #18231F · text #E8F5EE · muted #6F8A7F · ACCENT #39FF88 · warn #FF5A5F.\n- Fonts: Kantumruy Pro (Khmer), Inter (Latin), Instrument Serif italic (accent words), JetBrains Mono (labels and numbers).\n- Content zone x72 y190 936x760. Caption baseline y985.\n- Decor: stage-grid, scan, term-bar, pip-ring.\n- Motion: entrance \"tilt\", cards \"tilt\", captions \"karaoke\", title \"type\", type speed 42 cps. Use easeOutCubic, no bounce unless the kind is sticker.\n- Colour grade: eq=contrast=1.05:saturation=0.95.\n- Wall recolour (background only, through the matte): tint #0A2A1A, mix 0.7, saturation 0.15, lift -0.05.\n- Sound world: old computer lab. Real recordings only: new scene = tape-button (low); list item = typing-fast; last card = spark. Nothing that does not fit this place.\n\nSOURCE\n- B-roll: 00_BROLL_original_hhh.mp4 (720x1280, 48.5 s, Khmer voice talking head). Upscale it to 1080x1920 at 30 fps (lanczos) before editing.\n- Captions: source/video_subtitles.srt (14 cues). Spell the brand \"coHub\" (the ASR wrote KOHUB).\n- Scene/caption plan: content/ai-on-mobile.json in the Skill (12 scenes, 43 Khmer caption chunks, times already measured on this clip).\n\nSCENES (same for every style; every time is measured on the voice, a line or item appears when it is said)\n  - 0–1.6s  title: {\"kicker\": \"AI · MOBILE\", \"text\": \"AI ប្រើបានតែលើ\\n*កុំព្យូទ័រ* មែន?\"}\n  - 1.6–3.96s  title: {\"kicker\": \"ចម្លើយ\", \"text\": \"*មិនមែនទេ*!\\nទូរស័ព្ទដៃក៏បាន\"}\n  - 3.96–6.6s  title: {\"kicker\": \"សមត្ថភាព AI\", \"text\": \"*អភិវឌ្ឍ* ពីមួយជំនាន់\\nទៅមួយជំនាន់\"}\n  - 6.6–10.24s  title: {\"kicker\": \"ឥឡូវនេះ\", \"text\": \"AI ធ្វើការលើ\\n*ទូរស័ព្ទដៃ* បាន\"}\n  - 10.24–14.44s  checklist: {\"title\": \"មុខងារ *AI* លើទូរស័ព្ទ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"បង្កើត *Poster*\", \"សរសេរ *Coding*\"], \"active\": [11.2, 12.34, 13.36]}\n  - 14.44–18.66s  title: {\"kicker\": \"សូម្បីតែ\", \"text\": \"បង្កើត *Game*\\nលើទូរស័ព្ទដៃ\"}\n  - 18.66–22.7s  checklist: {\"title\": \"AI ដែលយើងប្រើ\", \"items\": [\"*Claude*\", \"*ChatGPT*\", \"*Gemini*\"], \"active\": [19.18, 19.62, 20.64]}\n  - 22.7–28.58s  checklist: {\"title\": \"*ពីមុន* ត្រូវប្រើកុំព្យូទ័រ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"សរសេរ *កូដ*\", \"លើ *កុំព្យូទ័រ*\"], \"active\": [23.62, 24.8, 28.0]}\n  - 28.58–33.22s  vs: {\"title\": \"*បច្ចុប្បន្ន* AI បានវិវត្ត\", \"left\": {\"tag\": \"ពីមុន\", \"text\": \"*Chatbot*\\nទទេ\", \"tone\": \"bad\", \"at\": 30.2}, \"right\": {\"tag\": \"ឥឡូវ\", \"text\": \"*Cowork*\\nលើទូរស័ព្ទដៃ\", \"tone\": \"good\", \"at\": 31.3}}\n  - 33.22–40.74s  checklist: {\"title\": \"អត្ថប្រយោជន៍\", \"items\": [\"*ងាយស្រួល*\", \"សន្សំ *ពេលវេលា*\", \"គ្រប់ *ទីកន្លែង*\"], \"active\": [34.2, 38.2, 40.1]}\n  - 40.74–44.34s  title: {\"kicker\": \"មានសំណួរចម្ងល់?\", \"text\": \"*ខមិន* នៅ\\nខាងក្រោម\"}\n  - 44.34–48.5s  cta: {\"text\": \"ចំណេះដឹង *AI*\\nបែបនេះ\", \"keyword\": \"coHub\", \"verb\": \"Follow\"}\n\nKHMER CAPTIONS\n- Split words with Intl.Segmenter(\"km\", granularity word). Every chunk and every word is timed on the voice itself (scripts/sync_captions.py), never spread over the SRT line by length. Captions = script = what is said.\n- *word* = accent colour highlight.\n\nFACE-SAFE RULES (measured per clip, not fixed)\n- Person matte: scripts/make_matte.py (MediaPipe, the chair stays out).\n- Measure hair top (3rd percentile), head centre/width and chin (shoulder line + 0.15 x head width).\n- Solve zoom (max 1.32x) and crop so the hair line sits at hair_target.\n- No graphic may cover the eyes or face. The content zone ends at least 60 px above the hair line.\n- Scale any card that doesn't fit; never overflow it.\n- Captions go under the chin when there's room above the platform UI, otherwise above the head.\n- Scrims and grids stop 40 px below the hair line. Pills and tags never wrap.\n\nAUDIO\n- Voice: highpass 80 Hz, then loudnorm I=-14 TP=-1.5 LRA=11.\n- SFX: the real recordings of this style (assets/sfx/real-sfx.flac, scripts/real_sfx.py), placed on the scene and item times, then aresample 48k and alimiter. Final peak at most -1 dBTP.\n- Punch-in zoom (about 6–8 %) on alternate caption lines.\n- Skin lift only if the face is dark (brightness 1.0–1.2x, contrast +4 %, ivory warm).\n- Wall recolour through the matte (the person stays untouched)."
  },
  "s11": {
   "video": "../media/edit-pack/11-halftone-sky.mp4",
   "poster": "../media/edit-pack/11-halftone-sky.jpg",
   "wide": false,
   "spec": "# PROMPT 11 — Halftone Sky  (style id: 11-halftone-sky)\n# Output: videos/11_11-halftone-sky.mp4   |   Canvas 1080x1920, 30 fps, H.264 + AAC\n\nEdit the talking-head B-roll \"00_BROLL_original_hhh.mp4\" in the \"Halftone Sky\" style.\nKeep the speaker's face clean and never covered. Use one consistent look for the whole video.\n\nFAST PATH (with the video-edit skill from this pack installed: gives an identical result; run from the skill folder)\n  ffmpeg -i 00_BROLL_original_hhh.mp4 -vf scale=1080:1920:flags=lanczos,fps=30 -c:v libx264 -crf 16 -c:a aac seg.mp4\n  python3 scripts/sync_captions.py seg.mp4 content/ai-on-mobile.json   (your own clip: always; this clip is already measured)\n  python3 scripts/make_matte.py seg.mp4 mask/\n  mkdir -p fr ov\n  python3 scripts/framing.py mask --style 11-halftone-sky --footage seg.mp4 --out fr/11-halftone-sky.json\n  node scripts/render_overlay.js content/ai-on-mobile.json 11-halftone-sky ov/11-halftone-sky --framing fr/11-halftone-sky.json\n  python3 scripts/compose.py --style 11-halftone-sky --footage seg.mp4 --overlay ov/11-halftone-sky --matte mask --framing fr/11-halftone-sky.json --content content/ai-on-mobile.json --out 11_11-halftone-sky.mp4\n  python3 scripts/sync_captions.py 11_11-halftone-sky.mp4 content/ai-on-mobile.json --check   (every caption on its words)\n  python3 scripts/check_face_safety.py --overlay ov/11-halftone-sky --framing fr/11-halftone-sky.json --style 11-halftone-sky   (must PASS)\n\nSTYLE SPEC (when rebuilding by hand)\n- Look: pastel sky stage, glass cards, rounded PiP. Best for: Dreamy premium tutorials, AI, creative.\n- Feel of the motion: soft blur-rise.\n- Layout \"stage\": speaker in a rounded window (radius 90) at x320 y1080 440x500, drawn ON TOP of all graphics, head = 42% of the window height, headroom 12%.\n- Palette: bg #DCE8F2 · surface #FFFFFF · line #C9D6E2 · text #14181E · muted #5B6672 · ACCENT #E06B55 · warn #D9534F.\n- Fonts: Kantumruy Pro (Khmer), Inter (Latin), Instrument Serif italic (accent words), JetBrains Mono (labels and numbers).\n- Content zone x72 y180 936x700. Caption baseline y900.\n- Decor: sky, halftone, pip-ring.\n- Motion: entrance \"rise\", cards \"rise\", captions \"fade\", enter 0.6 s, rise 24 px, blur 16 px, stagger 0.1 s. Use easeOutCubic, no bounce unless the kind is sticker.\n- Colour grade: eq=contrast=1.02:brightness=0.02:saturation=0.95.\n- Wall recolour (background only, through the matte): tint #CFE0F0, mix 0.6, saturation 0.3, lift 0.12.\n- Sound world: open sky. Real recordings only: new scene = wind-soft; list items stay silent; last card = birds. Nothing that does not fit this place.\n\nSOURCE\n- B-roll: 00_BROLL_original_hhh.mp4 (720x1280, 48.5 s, Khmer voice talking head). Upscale it to 1080x1920 at 30 fps (lanczos) before editing.\n- Captions: source/video_subtitles.srt (14 cues). Spell the brand \"coHub\" (the ASR wrote KOHUB).\n- Scene/caption plan: content/ai-on-mobile.json in the Skill (12 scenes, 43 Khmer caption chunks, times already measured on this clip).\n\nSCENES (same for every style; every time is measured on the voice, a line or item appears when it is said)\n  - 0–1.6s  title: {\"kicker\": \"AI · MOBILE\", \"text\": \"AI ប្រើបានតែលើ\\n*កុំព្យូទ័រ* មែន?\"}\n  - 1.6–3.96s  title: {\"kicker\": \"ចម្លើយ\", \"text\": \"*មិនមែនទេ*!\\nទូរស័ព្ទដៃក៏បាន\"}\n  - 3.96–6.6s  title: {\"kicker\": \"សមត្ថភាព AI\", \"text\": \"*អភិវឌ្ឍ* ពីមួយជំនាន់\\nទៅមួយជំនាន់\"}\n  - 6.6–10.24s  title: {\"kicker\": \"ឥឡូវនេះ\", \"text\": \"AI ធ្វើការលើ\\n*ទូរស័ព្ទដៃ* បាន\"}\n  - 10.24–14.44s  checklist: {\"title\": \"មុខងារ *AI* លើទូរស័ព្ទ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"បង្កើត *Poster*\", \"សរសេរ *Coding*\"], \"active\": [11.2, 12.34, 13.36]}\n  - 14.44–18.66s  title: {\"kicker\": \"សូម្បីតែ\", \"text\": \"បង្កើត *Game*\\nលើទូរស័ព្ទដៃ\"}\n  - 18.66–22.7s  checklist: {\"title\": \"AI ដែលយើងប្រើ\", \"items\": [\"*Claude*\", \"*ChatGPT*\", \"*Gemini*\"], \"active\": [19.18, 19.62, 20.64]}\n  - 22.7–28.58s  checklist: {\"title\": \"*ពីមុន* ត្រូវប្រើកុំព្យូទ័រ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"សរសេរ *កូដ*\", \"លើ *កុំព្យូទ័រ*\"], \"active\": [23.62, 24.8, 28.0]}\n  - 28.58–33.22s  vs: {\"title\": \"*បច្ចុប្បន្ន* AI បានវិវត្ត\", \"left\": {\"tag\": \"ពីមុន\", \"text\": \"*Chatbot*\\nទទេ\", \"tone\": \"bad\", \"at\": 30.2}, \"right\": {\"tag\": \"ឥឡូវ\", \"text\": \"*Cowork*\\nលើទូរស័ព្ទដៃ\", \"tone\": \"good\", \"at\": 31.3}}\n  - 33.22–40.74s  checklist: {\"title\": \"អត្ថប្រយោជន៍\", \"items\": [\"*ងាយស្រួល*\", \"សន្សំ *ពេលវេលា*\", \"គ្រប់ *ទីកន្លែង*\"], \"active\": [34.2, 38.2, 40.1]}\n  - 40.74–44.34s  title: {\"kicker\": \"មានសំណួរចម្ងល់?\", \"text\": \"*ខមិន* នៅ\\nខាងក្រោម\"}\n  - 44.34–48.5s  cta: {\"text\": \"ចំណេះដឹង *AI*\\nបែបនេះ\", \"keyword\": \"coHub\", \"verb\": \"Follow\"}\n\nKHMER CAPTIONS\n- Split words with Intl.Segmenter(\"km\", granularity word). Every chunk and every word is timed on the voice itself (scripts/sync_captions.py), never spread over the SRT line by length. Captions = script = what is said.\n- *word* = accent colour highlight.\n\nFACE-SAFE RULES (measured per clip, not fixed)\n- Person matte: scripts/make_matte.py (MediaPipe, the chair stays out).\n- Measure hair top (3rd percentile), head centre/width and chin (shoulder line + 0.15 x head width).\n- Solve zoom (max 1.32x) and crop so the hair line sits at hair_target.\n- No graphic may cover the eyes or face. The content zone ends at least 60 px above the hair line.\n- Scale any card that doesn't fit; never overflow it.\n- Captions go under the chin when there's room above the platform UI, otherwise above the head.\n- Scrims and grids stop 40 px below the hair line. Pills and tags never wrap.\n\nAUDIO\n- Voice: highpass 80 Hz, then loudnorm I=-14 TP=-1.5 LRA=11.\n- SFX: the real recordings of this style (assets/sfx/real-sfx.flac, scripts/real_sfx.py), placed on the scene and item times, then aresample 48k and alimiter. Final peak at most -1 dBTP.\n- Punch-in zoom (about 6–8 %) on alternate caption lines.\n- Skin lift only if the face is dark (brightness 1.0–1.2x, contrast +4 %, ivory warm).\n- Wall recolour through the matte (the person stays untouched)."
  },
  "s12": {
   "video": "../media/edit-pack/12-lesson-16x9.mp4",
   "poster": "../media/edit-pack/12-lesson-16x9.jpg",
   "wide": true,
   "spec": "# PROMPT 12 — Lesson Slides 16:9  (style id: 12-lesson-16x9)\n# Output: videos/12_12-lesson-16x9.mp4   |   Canvas 1920x1080, 30 fps, H.264 + AAC\n\nEdit the talking-head B-roll \"00_BROLL_original_hhh.mp4\" in the \"Lesson Slides 16:9\" style.\nKeep the speaker's face clean and never covered. Use one consistent look for the whole video.\n\nFAST PATH (with the video-edit skill from this pack installed: gives an identical result; run from the skill folder)\n  ffmpeg -i 00_BROLL_original_hhh.mp4 -vf scale=1080:1920:flags=lanczos,fps=30 -c:v libx264 -crf 16 -c:a aac seg.mp4\n  python3 scripts/sync_captions.py seg.mp4 content/ai-on-mobile.json   (your own clip: always; this clip is already measured)\n  python3 scripts/make_matte.py seg.mp4 mask/\n  mkdir -p fr ov\n  python3 scripts/framing.py mask --style 12-lesson-16x9 --footage seg.mp4 --out fr/12-lesson-16x9.json\n  node scripts/render_overlay.js content/ai-on-mobile.json 12-lesson-16x9 ov/12-lesson-16x9 --framing fr/12-lesson-16x9.json\n  python3 scripts/compose.py --style 12-lesson-16x9 --footage seg.mp4 --overlay ov/12-lesson-16x9 --matte mask --framing fr/12-lesson-16x9.json --content content/ai-on-mobile.json --out 12_12-lesson-16x9.mp4\n  python3 scripts/sync_captions.py 12_12-lesson-16x9.mp4 content/ai-on-mobile.json --check   (every caption on its words)\n  python3 scripts/check_face_safety.py --overlay ov/12-lesson-16x9 --framing fr/12-lesson-16x9.json --style 12-lesson-16x9   (must PASS)\n\nSTYLE SPEC (when rebuilding by hand)\n- Look: 1920x1080 slide + speaker window. Best for: Long lessons, YouTube, courses.\n- Feel of the motion: rise.\n- Layout \"landscape\": speaker in a rounded window (radius 36) at x1250 y90 580x900, drawn ON TOP of all graphics.\n- Palette: bg #0E1116 · surface #161B22 · line #262D37 · text #F0F3F6 · muted #8B96A3 · ACCENT #F5B83D · warn #F25C54.\n- Fonts: Kantumruy Pro (Khmer), Inter (Latin), Instrument Serif italic (accent words), JetBrains Mono (labels and numbers).\n- Content zone x90 y150 1080x700. Caption baseline y905.\n- Decor: slide, slide-head, progress.\n- Motion: entrance \"rise\", cards \"rise\", captions \"pop\". Use easeOutCubic, no bounce unless the kind is sticker.\n- Colour grade: eq=contrast=1.05:saturation=0.95.\n- Wall recolour (background only, through the matte): tint #1C2430, mix 0.5, saturation 0.3, lift 0.0.\n- Sound world: classroom. Real recordings only: new scene = wood-knock (hall); list item = paper-sheet (hall); last card = small-bell (hall). Nothing that does not fit this place.\n\nSOURCE\n- B-roll: 00_BROLL_original_hhh.mp4 (720x1280, 48.5 s, Khmer voice talking head). Upscale it to 1080x1920 at 30 fps (lanczos) before editing.\n- Captions: source/video_subtitles.srt (14 cues). Spell the brand \"coHub\" (the ASR wrote KOHUB).\n- Scene/caption plan: content/ai-on-mobile.json in the Skill (12 scenes, 43 Khmer caption chunks, times already measured on this clip).\n\nSCENES (same for every style; every time is measured on the voice, a line or item appears when it is said)\n  - 0–1.6s  title: {\"kicker\": \"AI · MOBILE\", \"text\": \"AI ប្រើបានតែលើ\\n*កុំព្យូទ័រ* មែន?\"}\n  - 1.6–3.96s  title: {\"kicker\": \"ចម្លើយ\", \"text\": \"*មិនមែនទេ*!\\nទូរស័ព្ទដៃក៏បាន\"}\n  - 3.96–6.6s  title: {\"kicker\": \"សមត្ថភាព AI\", \"text\": \"*អភិវឌ្ឍ* ពីមួយជំនាន់\\nទៅមួយជំនាន់\"}\n  - 6.6–10.24s  title: {\"kicker\": \"ឥឡូវនេះ\", \"text\": \"AI ធ្វើការលើ\\n*ទូរស័ព្ទដៃ* បាន\"}\n  - 10.24–14.44s  checklist: {\"title\": \"មុខងារ *AI* លើទូរស័ព្ទ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"បង្កើត *Poster*\", \"សរសេរ *Coding*\"], \"active\": [11.2, 12.34, 13.36]}\n  - 14.44–18.66s  title: {\"kicker\": \"សូម្បីតែ\", \"text\": \"បង្កើត *Game*\\nលើទូរស័ព្ទដៃ\"}\n  - 18.66–22.7s  checklist: {\"title\": \"AI ដែលយើងប្រើ\", \"items\": [\"*Claude*\", \"*ChatGPT*\", \"*Gemini*\"], \"active\": [19.18, 19.62, 20.64]}\n  - 22.7–28.58s  checklist: {\"title\": \"*ពីមុន* ត្រូវប្រើកុំព្យូទ័រ\", \"items\": [\"កាត់ត *វីដេអូ*\", \"សរសេរ *កូដ*\", \"លើ *កុំព្យូទ័រ*\"], \"active\": [23.62, 24.8, 28.0]}\n  - 28.58–33.22s  vs: {\"title\": \"*បច្ចុប្បន្ន* AI បានវិវត្ត\", \"left\": {\"tag\": \"ពីមុន\", \"text\": \"*Chatbot*\\nទទេ\", \"tone\": \"bad\", \"at\": 30.2}, \"right\": {\"tag\": \"ឥឡូវ\", \"text\": \"*Cowork*\\nលើទូរស័ព្ទដៃ\", \"tone\": \"good\", \"at\": 31.3}}\n  - 33.22–40.74s  checklist: {\"title\": \"អត្ថប្រយោជន៍\", \"items\": [\"*ងាយស្រួល*\", \"សន្សំ *ពេលវេលា*\", \"គ្រប់ *ទីកន្លែង*\"], \"active\": [34.2, 38.2, 40.1]}\n  - 40.74–44.34s  title: {\"kicker\": \"មានសំណួរចម្ងល់?\", \"text\": \"*ខមិន* នៅ\\nខាងក្រោម\"}\n  - 44.34–48.5s  cta: {\"text\": \"ចំណេះដឹង *AI*\\nបែបនេះ\", \"keyword\": \"coHub\", \"verb\": \"Follow\"}\n\nKHMER CAPTIONS\n- Split words with Intl.Segmenter(\"km\", granularity word). Every chunk and every word is timed on the voice itself (scripts/sync_captions.py), never spread over the SRT line by length. Captions = script = what is said.\n- *word* = accent colour highlight.\n\nFACE-SAFE RULES (measured per clip, not fixed)\n- Person matte: scripts/make_matte.py (MediaPipe, the chair stays out).\n- Measure hair top (3rd percentile), head centre/width and chin (shoulder line + 0.15 x head width).\n- Solve zoom (max 1.32x) and crop so the hair line sits at hair_target.\n- No graphic may cover the eyes or face. The content zone ends at least 60 px above the hair line.\n- Scale any card that doesn't fit; never overflow it.\n- Captions go under the chin when there's room above the platform UI, otherwise above the head.\n- Scrims and grids stop 40 px below the hair line. Pills and tags never wrap.\n\nAUDIO\n- Voice: highpass 80 Hz, then loudnorm I=-14 TP=-1.5 LRA=11.\n- SFX: the real recordings of this style (assets/sfx/real-sfx.flac, scripts/real_sfx.py), placed on the scene and item times, then aresample 48k and alimiter. Final peak at most -1 dBTP.\n- Punch-in zoom (about 6–8 %) on alternate caption lines.\n- Skin lift only if the face is dark (brightness 1.0–1.2x, contrast +4 %, ivory warm).\n- Wall recolour through the matte (the person stays untouched)."
  },
  "s13": {"video": "../media/edit-pack/13-tech-board.mp4", "poster": "../media/edit-pack/13-tech-board.jpg", "wide": false, "note": "វីដេអូដើមដូចគ្នា ៤៨ វិនាទី កាត់តដោយ Skill v3.6 របស់ coHub។"},
  "s14": {"video": "../media/edit-pack/14-ui-countdown.mp4", "poster": "../media/edit-pack/14-ui-countdown.jpg", "wide": false, "note": "វីដេអូដើមដូចគ្នា ៤៨ វិនាទី កាត់តដោយ Skill v3.6 របស់ coHub។"},
  "s15": {"video": "../media/edit-pack/15-faceless-ui.mp4", "poster": "../media/edit-pack/15-faceless-ui.jpg", "wide": false, "note": "វីដេអូដើមដូចគ្នា ៤៨ វិនាទី កាត់តដោយ Skill v3.6 របស់ coHub។"},
  "s16": {"video": "../media/edit-pack/16-big-text.mp4", "poster": "../media/edit-pack/16-big-text.jpg", "wide": false, "note": "វីដេអូដើមដូចគ្នា ៤៨ វិនាទី កាត់តដោយ Skill v3.6 របស់ coHub។"},
  "s17": {"video": "../media/edit-pack/17-text-motion.mp4", "poster": "../media/edit-pack/17-text-motion.jpg", "wide": false, "note": "វីដេអូដើមដូចគ្នា ៤៨ វិនាទី កាត់តដោយ Skill v3.6 របស់ coHub។"},
  "s18": {"video": "../media/edit-pack/18-tracking.mp4", "poster": "../media/edit-pack/18-tracking.jpg", "wide": false, "note": "វីដេអូដើមដូចគ្នា ៤៨ វិនាទី កាត់តដោយ Skill v3.6 របស់ coHub។"},
  "s19": {"video": "../media/edit-pack/19-glass.mp4", "poster": "../media/edit-pack/19-glass.jpg", "wide": false, "note": "វីដេអូដើមដូចគ្នា ៤៨ វិនាទី កាត់តដោយ Skill v3.6 របស់ coHub។"},
  "s20": {"video": "../media/edit-pack/20-liquid-glass.mp4", "poster": "../media/edit-pack/20-liquid-glass.jpg", "wide": false, "note": "វីដេអូដើមដូចគ្នា ៤៨ វិនាទី កាត់តដោយ Skill v3.6 របស់ coHub។"},
  "s21": {"video": "../media/edit-pack/21-liquid-shine.mp4", "poster": "../media/edit-pack/21-liquid-shine.jpg", "wide": false, "note": "វីដេអូដើមដូចគ្នា ៤៨ វិនាទី កាត់តដោយ Skill v3.6 របស់ coHub។"},
  "s22": {"video": "../media/edit-pack/22-split-board.mp4", "poster": "../media/edit-pack/22-split-board.jpg", "wide": false, "note": "វីដេអូដើមដូចគ្នា ៤៨ វិនាទី កាត់តដោយ Skill v3.6 របស់ coHub។"},
  "s23": {"video": "../media/edit-pack/23-claude-frame.mp4", "poster": "../media/edit-pack/23-claude-frame.jpg", "wide": false, "note": "វីដេអូដើមដូចគ្នា ៤៨ វិនាទី កាត់តដោយ Skill v3.6 របស់ coHub។"},
  "s24": {"video": "../media/edit-pack/24-orbit-cards.mp4", "poster": "../media/edit-pack/24-orbit-cards.jpg", "wide": false, "note": "វីដេអូដើមដូចគ្នា ៤៨ វិនាទី កាត់តដោយ Skill v3.6 របស់ coHub។"},
  "s25": {"video": "../media/edit-pack/25-screen-split.mp4", "poster": "../media/edit-pack/25-screen-split.jpg", "wide": false, "note": "វីដេអូដើមដូចគ្នា ៤៨ វិនាទី កាត់តដោយ Skill v3.6 របស់ coHub។"},
  "s26": {"video": "../media/edit-pack/26-premium.mp4", "poster": "../media/edit-pack/26-premium.jpg", "wide": false, "note": "វីដេអូដើមដូចគ្នា ៤៨ វិនាទី កាត់តដោយ Skill v3.6 របស់ coHub។"},
  "s27": {"video": "../media/edit-pack/27-real-talk.mp4", "poster": "../media/edit-pack/27-real-talk.jpg", "wide": false, "note": "វីដេអូដើមដូចគ្នា ៤៨ វិនាទី កាត់តដោយ Skill v3.6 របស់ coHub។"},
  "s28": {"video": "../media/edit-pack/28-mascot-mix.mp4", "poster": "../media/edit-pack/28-mascot-mix.jpg", "wide": false, "note": "វីដេអូដើមដូចគ្នា ៤៨ វិនាទី កាត់តដោយ Skill v3.6 របស់ coHub។"},
  "s29": {"video": "../media/edit-pack/29-raw-vs-edited.mp4", "poster": "../media/edit-pack/29-raw-vs-edited.jpg", "wide": false, "note": "វីដេអូដើមដូចគ្នា ៤៨ វិនាទី កាត់តដោយ Skill v3.6 របស់ coHub។"},
  "s30": {"video": "../media/edit-pack/30-black-clay.mp4", "poster": "../media/edit-pack/30-black-clay.jpg", "wide": false, "note": "ផ្ទាំងខ្មៅ និងផ្ទាំងភ្លឺ មានវត្ថុ 3D ពណ៌ប្រផេះ ពាក្យលេចតាមសំឡេង។ វីដេអូដើមដូចគ្នា ៤៨ វិនាទី។"},
  "s31": {"video": "../media/edit-pack/31-ui-depth.mp4", "poster": "../media/edit-pack/31-ui-depth.jpg", "wide": false, "note": "ពាក្យធំនៅខាងក្រោយក្បាល កាតកញ្ចក់ និងវត្ថុ 3D អណ្តែតខាងលើ។ វីដេអូដើមដូចគ្នា ៤៨ វិនាទី។"},
  "s32": {"video": "../media/edit-pack/32-swiss-grid.mp4", "poster": "../media/edit-pack/32-swiss-grid.jpg", "wide": false, "note": "ក្រឡាបន្ទាត់ខ្មៅ ប្លុកក្រហម លេខធំ និងរូបអ្នកនិយាយស ខ្មៅ។ វីដេអូដើមដូចគ្នា ៤៨ វិនាទី។"},
  "s33": {"video": "../media/edit-pack/33-keynote.mp4", "poster": "../media/edit-pack/33-keynote.jpg", "wide": false, "note": "ឆាកខ្មៅ អក្សរពណ៌ជម្រាល និងវីដេអូក្នុងកាតមានស្រមោលឆ្លុះ។ វីដេអូដើមដូចគ្នា ៤៨ វិនាទី។"},
  "s34": {"video": "../media/edit-pack/34-podcast-split.mp4", "poster": "../media/edit-pack/34-podcast-split.jpg", "wide": false, "note": "កាមេរ៉ាពីរ មានរលកសំឡេង និងស្លាកឈ្មោះ ដូច Podcast។ វីដេអូដើមដូចគ្នា ៤៨ វិនាទី។"},
  "s35": {"video": "../media/edit-pack/35-news-broadcast.mp4", "poster": "../media/edit-pack/35-news-broadcast.jpg", "wide": false, "note": "ស្ទូឌីយោព័ត៌មាន មានភូគោលវិល របារចំណងជើង និងអក្សររត់។ វីដេអូដើមដូចគ្នា ៤៨ វិនាទី។"},
  "s36": {"video": "../media/edit-pack/36-cinematic-trailer.mp4", "poster": "../media/edit-pack/36-cinematic-trailer.jpg", "wide": false, "note": "របារខ្មៅ ពណ៌បែបភាពយន្ត និងចំណងជើងអក្សរមានជើង។ វីដេអូដើមដូចគ្នា ៤៨ វិនាទី។"},
  "s37": {"video": "../media/edit-pack/37-whiteboard.mp4", "poster": "../media/edit-pack/37-whiteboard.jpg", "wide": false, "note": "ហ្វឺតសរសេរ និងគូរលើក្រដាសក្រឡា អ្នកនិយាយក្នុងរង្វង់។ វីដេអូដើមដូចគ្នា ៤៨ វិនាទី។"},
  "s38": {"video": "../media/edit-pack/38-glitch-hud.mp4", "poster": "../media/edit-pack/38-glitch-hud.jpg", "wide": false, "note": "អេក្រង់ស្កេនពណ៌បៃតង ចាប់មុខ និងវាយអក្សរដូច Terminal។ វីដេអូដើមដូចគ្នា ៤៨ វិនាទី។"},
  "s39": {"video": "../media/edit-pack/39-retro-vhs.mp4", "poster": "../media/edit-pack/39-retro-vhs.jpg", "wide": false, "note": "កាសែតវីដេអូចាស់ មាន PLAY បន្ទាត់រំខាន និងកាលបរិច្ឆេទ។ វីដេអូដើមដូចគ្នា ៤៨ វិនាទី។"}
 },
 "anim": [
  {
   "id": "a1",
   "t": "រឿងរូបគំនូរ AI",
   "en": "AI Picture Story",
   "v": "../media/anim/angkor-a1.mp4",
   "poster": "../media/anim/angkor-a1.jpg",
   "file": "style1-scene.html",
   "d": "រូប Gemini បែបគំនូរភាពយន្ត ១១ សន្លឹក កាមេរ៉ារំកិលយឺតៗ និងអក្សររត់ខ្មែរ កាត់តដោយ Claude។ ប្រធានបទគំរូ៖ តើនរណាជាអ្នកកសាងអង្គរវត្ត?",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"AI Story\"។ Topic: តើនរណាជាអ្នកកសាងអង្គរវត្ត?\n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "AI Story",
   "img": true
  },
  {
   "id": "a3",
   "t": "រូបតំណាង 3D ពន្យល់",
   "en": "3D Icon Explainer",
   "v": "../media/anim/angkor-a3.mp4",
   "poster": "../media/anim/angkor-a3.jpg",
   "file": "style3-scene.html",
   "d": "រូបតំណាង 3D ពី Gemini ៩ មួយឈុតមួយ ចំណងជើងខ្មែរធំ ផ្ទៃខ្មៅ កាត់តដោយ Claude។ ប្រធានបទគំរូ៖ តើនរណាជាអ្នកកសាងអង្គរវត្ត?",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"3D Icons\"។ Topic: តើនរណាជាអ្នកកសាងអង្គរវត្ត?\n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "3D Icons",
   "img": true
  },
  {
   "id": "a4",
   "t": "តួអង្គគំនូរជីវចលបែបរាបស្មើ",
   "en": "Flat Cartoon Character",
   "v": "../media/anim/angkor-a4.mp4",
   "poster": "../media/anim/angkor-a4.jpg",
   "d": "អ្នកណែនាំគំនូររាបស្មើពី Gemini ៥ ឥរិយាបថ ឈរមុខអង្គរវត្ត កាតឆ្នាំ ផែនទី និងចម្ងាយ ហើយអក្សររត់ខ្មែរ។ ប្រធានបទគំរូ៖ តើនរណាជាអ្នកកសាងអង្គរវត្ត?",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Flat Cartoon\"។ Topic: តើនរណាជាអ្នកកសាងអង្គរវត្ត?\n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "Flat Cartoon",
   "img": true
  },
  {
   "id": "a2",
   "t": "ចលនាខ្សែបន្ទាត់",
   "en": "Simple Line Animation",
   "v": "../media/anim/angkor-a2.mp4",
   "poster": "../media/anim/angkor-a2.jpg",
   "file": "style2-scene.html",
   "d": "ខ្សែពន្លឺមួយបត់ខ្លួនជារូបគ្រប់ឈុត៖ ផ្លូវ ខ្សែកោង និងជណ្តើរ។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Line Stairs\"។ Topic: \n(១ នាទី · 9:16)",
   "ratio": "9:16",
   "sk": "Line Stairs",
   "img": false
  },
  {
   "id": "a5",
   "t": "តួ Mascot + ចំណងជើងធំ",
   "en": "Mascot + Big Headline",
   "v": "../media/anim/angkor-a5.mp4",
   "poster": "../media/anim/angkor-a5.jpg",
   "d": "Mascot ពី Gemini នៅខាងក្រោម ចំណងជើងធំលេចម្តងមួយពាក្យ និងកាតរូបនៅកណ្តាល។ ប្រធានបទគំរូ៖ តើនរណាជាអ្នកកសាងអង្គរវត្ត?",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Mascot\"។ Topic: តើនរណាជាអ្នកកសាងអង្គរវត្ត?\n(១ នាទី · 9:16)",
   "ratio": "9:16",
   "sk": "Mascot",
   "img": true
  },
  {
   "id": "a6",
   "t": "ល្ខោនស្បែក",
   "en": "Shadow Puppet",
   "v": "../media/anim/angkor-a6.mp4",
   "poster": "../media/anim/angkor-a6.jpg",
   "d": "តួស្បែកឆ្លាក់ពីក្រោយក្រណាត់ភ្លឺ ដូចល្ខោនស្បែកខ្មែរ។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Shadow Puppet\"។ Topic: \n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "Shadow Puppet",
   "img": false
  },
  {
   "id": "a8",
   "t": "ក្រដាសឆ្លាក់ភ្លឺ",
   "en": "Paper-cut Lightbox",
   "v": "../media/anim/angkor-a8.mp4",
   "poster": "../media/anim/angkor-a8.jpg",
   "d": "ក្រដាសកាត់ច្រើនស្រទាប់ក្នុងប្រអប់ឈើ មានពន្លឺចង្កៀងពីក្រោយ។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Paper-cut Lightbox\"។ Topic: \n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "Paper-cut Lightbox",
   "img": false
  },
  {
   "id": "a9",
   "t": "ផែនទី 3D ពន្យល់",
   "en": "3D Map Explainer",
   "v": "../media/anim/angkor-a9.mp4",
   "poster": "../media/anim/angkor-a9.jpg",
   "d": "កាមេរ៉ាហោះលើគំរូដី 3D បង្ហាញទីតាំង ផ្លូវ និងចម្ងាយ។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"3D Map\"។ Topic: \n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "3D Map",
   "img": false
  },
  {
   "id": "a10",
   "t": "គូរលើក្តារស",
   "en": "Whiteboard",
   "v": "../media/anim/angkor-a10.mp4",
   "poster": "../media/anim/angkor-a10.jpg",
   "d": "ប៊ិចពិតគូរម្តងមួយបន្ទាត់លើក្តារស រួចបង្ហាញក្តារទាំងមូល។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Whiteboard\"។ Topic: \n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "Whiteboard",
   "img": false
  },
  {
   "id": "a11",
   "t": "រឿងភូមិ 3D",
   "en": "3D Village Story",
   "v": "../media/anim/angkor-a11.mp4",
   "poster": "../media/anim/angkor-a11.jpg",
   "d": "តួអង្គ 3D ក្នុងភូមិខ្មែរ ដើមឈើ ផ្ទះ និងវាលស្រែ មានសំឡេងពីរ។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"3D Village\"។ Topic: \n(១ នាទី · 9:16)",
   "ratio": "9:16",
   "sk": "3D Village",
   "img": false
  },
  {
   "id": "a12",
   "t": "ព័ត៌មានភាពយន្តឆ្នាំ ១៩២០",
   "en": "1920s Newsreel",
   "v": "../media/anim/angkor-a12.mp4",
   "poster": "../media/anim/angkor-a12.jpg",
   "d": "ដូចព័ត៌មានភាពយន្តចាស់ៗ៖ រូប Gemini ប្រែជាខ្មៅស ស្នាមខ្សែភាពយន្ត ស៊ុមរាងការ៉េ និងកាតចំណងជើងធំ។ ប្រធានបទគំរូ៖ តើនរណាជាអ្នកកសាងអង្គរវត្ត?",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"1920s Newsreel\"។ Topic: តើនរណាជាអ្នកកសាងអង្គរវត្ត?\n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "1920s Newsreel",
   "img": true
  },
  {
   "id": "a12b",
   "t": "គំនូរពុម្ពឈើជប៉ុន",
   "en": "Ukiyo-e Woodblock",
   "v": "../media/anim/ukiyoe-tonlesap.mp4",
   "poster": "../media/anim/ukiyoe-tonlesap.jpg",
   "d": "ខ្សែបន្ទាត់ក្រាស់ ពណ៌ស្រាល និងរលកទឹក ដូចគំនូរពុម្ពឈើជប៉ុនបុរាណ។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Ukiyo-e Woodblock\"។ Topic: \n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "Ukiyo-e Woodblock",
   "img": false
  },
  {
   "id": "a13",
   "t": "គំនូរទឹកពណ៌",
   "en": "Watercolor Wash",
   "v": "../media/anim/watercolor-rainy.mp4",
   "poster": "../media/anim/watercolor-rainy.jpg",
   "d": "ពណ៌ទឹកហូររាយលើក្រដាស ទន់ៗ ស្ងប់ស្ងាត់។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Watercolor Wash\"។ Topic: \n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "Watercolor Wash",
   "img": false
  },
  {
   "id": "a14",
   "t": "គំនូរប្លង់",
   "en": "Blueprint",
   "v": "../media/anim/blueprint-stilthouse.mp4",
   "poster": "../media/anim/blueprint-stilthouse.jpg",
   "d": "ខ្សែសលើផ្ទៃខៀវ ដូចប្លង់សំណង់ គូរចេញម្តងមួយផ្នែក។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Blueprint\"។ Topic: \n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "Blueprint",
   "img": false
  },
  {
   "id": "a15",
   "t": "កញ្ចក់ពណ៌",
   "en": "Stained Glass",
   "v": "../media/anim/stainedglass-lotus.mp4",
   "poster": "../media/anim/stainedglass-lotus.jpg",
   "d": "ផ្ទាំងកញ្ចក់ពណ៌ ភ្លឺឆ្លុះពន្លឺ មានស៊ុមខ្មៅ។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Stained Glass\"។ Topic: \n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "Stained Glass",
   "img": false
  },
  {
   "id": "a16",
   "t": "ក្តារខៀនដីស",
   "en": "Chalkboard",
   "v": "../media/anim/chalkboard-ai.mp4",
   "poster": "../media/anim/chalkboard-ai.jpg",
   "d": "សរសេរ និងគូរដោយដីសលើក្តារខៀន ដូចគ្រូបង្រៀន។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Chalkboard\"។ Topic: \n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "Chalkboard",
   "img": false
  },
  {
   "id": "a17",
   "t": "ព័ត៌មានក្រាហ្វិក Isometric",
   "en": "Isometric Infographic",
   "v": "../media/anim/iso-website.mp4",
   "poster": "../media/anim/iso-website.jpg",
   "d": "រូប 3D ផ្តិតមុំ ពន្យល់ជាជំហានៗ ស្អាត និងច្បាស់។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Isometric Infographic\"។ Topic: \n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "Isometric Infographic",
   "img": false
  },
  {
   "id": "a18",
   "t": "ហ្គេម Pixel",
   "en": "Pixel RPG",
   "v": "../media/anim/pixel-rpg-skills.mp4",
   "poster": "../media/anim/pixel-rpg-skills.jpg",
   "d": "តួអង្គ Pixel ដូចហ្គេមចាស់ៗ មានកម្រិត ពិន្ទុ និងប្រអប់សន្ទនា។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Pixel RPG\"។ Topic: \n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "Pixel RPG",
   "img": false
  },
  {
   "id": "a19",
   "t": "អក្សរ Swiss Grid",
   "en": "Swiss Grid",
   "v": "../media/anim/swiss-typography.mp4",
   "poster": "../media/anim/swiss-typography.jpg",
   "d": "អក្សរធំ បន្ទាត់ត្រង់ និងក្រឡាចត្រង្គ សាមញ្ញ និងស្អាត។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Swiss Grid\"។ Topic: \n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "Swiss Grid",
   "img": false
  },
  {
   "id": "a20",
   "t": "រលកសំឡេង",
   "en": "Oscilloscope",
   "v": "../media/anim/oscilloscope-sound.mp4",
   "poster": "../media/anim/oscilloscope-sound.jpg",
   "d": "ខ្សែពន្លឺបៃតងលើអេក្រង់ខ្មៅ រលកតាមសំឡេង។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Oscilloscope\"។ Topic: \n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "Oscilloscope",
   "img": false
  },
  {
   "id": "a21",
   "t": "ផែនទីរថភ្លើង",
   "en": "Transit Map",
   "v": "../media/anim/transit-mekong.mp4",
   "poster": "../media/anim/transit-mekong.jpg",
   "d": "ខ្សែពណ៌ និងស្ថានីយ ដូចផែនទីរថភ្លើង បង្ហាញជាជំហាន។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Transit Map\"។ Topic: \n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "Transit Map",
   "img": false
  },
  {
   "id": "a22",
   "t": "គំនូរជីវចលចាស់",
   "en": "Rubber-hose Cartoon",
   "v": "../media/anim/rubberhose-water.mp4",
   "poster": "../media/anim/rubberhose-water.jpg",
   "d": "តួអង្គដៃជើងបត់បែន ខ្មៅស ដូចគំនូរជីវចលឆ្នាំ ១៩៣០។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Rubber-hose Cartoon\"។ Topic: \n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "Rubber-hose Cartoon",
   "img": false
  },
  {
   "id": "a23",
   "t": "គំនូរខ្សែប៊ិច",
   "en": "Pen Plotter",
   "v": "../media/anim/penplotter-plants.mp4",
   "poster": "../media/anim/penplotter-plants.jpg",
   "d": "ខ្សែប៊ិចស្តើងៗ គូរចេញម្តងបន្តិចៗ លើក្រដាស។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Pen Plotter\"។ Topic: \n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "Pen Plotter",
   "img": false
  },
  {
   "id": "a24",
   "t": "កាមេរ៉ាកម្តៅ",
   "en": "Thermal Camera",
   "v": "../media/anim/thermal-roof.mp4",
   "poster": "../media/anim/thermal-roof.jpg",
   "d": "ពណ៌ក្តៅត្រជាក់ ដូចមើលតាមកាមេរ៉ាកម្តៅ។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Thermal Camera\"។ Topic: \n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "Thermal Camera",
   "img": false
  },
  {
   "id": "a25",
   "t": "ចំណងជើងភាពយន្តចារកម្ម",
   "en": "Spy Title",
   "v": "../media/anim/spy-password.mp4",
   "poster": "../media/anim/spy-password.jpg",
   "d": "រាងមូល ពណ៌ក្រហម និងអក្សរធំ ដូចចំណងជើងភាពយន្តចារកម្មចាស់ៗ។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Spy Title\"។ Topic: \n(១ នាទី · 16:9)",
   "ratio": "16:9",
   "sk": "Spy Title",
   "img": false
  },
  {
   "id": "a26",
   "t": "គំនូរទឹកខ្មៅ",
   "en": "Ink Wash",
   "v": "../media/anim/inkwash-pepper.mp4",
   "poster": "../media/anim/inkwash-pepper.jpg",
   "d": "ទឹកខ្មៅលាយទឹក ចន្លោះទទេច្រើន ស្ងប់ស្ងាត់។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Ink Wash\"។ Topic: \n(១ នាទី · 9:16)",
   "ratio": "9:16",
   "sk": "Ink Wash",
   "img": false
  },
  {
   "id": "a27",
   "t": "ពុម្ព Risograph",
   "en": "Risograph",
   "v": "../media/anim/riso-ai-poster.mp4",
   "poster": "../media/anim/riso-ai-poster.jpg",
   "d": "ពណ៌ពីរបីពណ៌ជាន់គ្នា មានគ្រាប់ ដូចផ្ទាំងបោះពុម្ព Riso។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Risograph\"។ Topic: \n(១ នាទី · 9:16)",
   "ratio": "9:16",
   "sk": "Risograph",
   "img": false
  },
  {
   "id": "a28",
   "t": "Pop Art",
   "en": "Pop Art",
   "v": "../media/anim/popart-icedcoffee.mp4",
   "poster": "../media/anim/popart-icedcoffee.jpg",
   "d": "ចំណុចពណ៌ បន្ទាត់ក្រាស់ និងពណ៌ភ្លឺ ដូចសៀវភៅរឿងគំនូរ។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Pop Art\"។ Topic: \n(១ នាទី · 9:16)",
   "ratio": "9:16",
   "sk": "Pop Art",
   "img": false
  },
  {
   "id": "a29",
   "t": "ភ្លើងនីអុងពេលយប់",
   "en": "Neon Night",
   "v": "../media/anim/neon-nightmarket.mp4",
   "poster": "../media/anim/neon-nightmarket.jpg",
   "d": "ភ្លើងនីអុងភ្លឺលើផ្ទៃងងឹត ដូចផ្សារពេលយប់។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Neon Night\"។ Topic: \n(១ នាទី · 9:16)",
   "ratio": "9:16",
   "sk": "Neon Night",
   "img": false
  },
  {
   "id": "a30",
   "t": "អេក្រង់ Hologram",
   "en": "Hologram UI",
   "v": "../media/anim/holo-prompt.mp4",
   "poster": "../media/anim/holo-prompt.jpg",
   "d": "ផ្ទាំងពន្លឺថ្លា ដូចអេក្រង់អនាគត។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Hologram UI\"។ Topic: \n(១ នាទី · 9:16)",
   "ratio": "9:16",
   "sk": "Hologram UI",
   "img": false
  },
  {
   "id": "a31",
   "t": "Bauhaus",
   "en": "Bauhaus",
   "v": "../media/anim/bauhaus-color.mp4",
   "poster": "../media/anim/bauhaus-color.jpg",
   "d": "រាងធរណីមាត្រ និងពណ៌មូលដ្ឋាន ក្រហម លឿង ខៀវ។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Bauhaus\"។ Topic: \n(១ នាទី · 9:16)",
   "ratio": "9:16",
   "sk": "Bauhaus",
   "img": false
  },
  {
   "id": "a32",
   "t": "គំនូរមនុស្សឈើ",
   "en": "Stick Figure Doodle",
   "v": "../media/anim/stick-pomodoro.mp4",
   "poster": "../media/anim/stick-pomodoro.jpg",
   "d": "មនុស្សឈើគូរដោយដៃ សាមញ្ញ និងកំប្លែង។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Stick Figure Doodle\"។ Topic: \n(១ នាទី · 9:16)",
   "ratio": "9:16",
   "sk": "Stick Figure Doodle",
   "img": false
  },
  {
   "id": "a33",
   "t": "3D Low Poly",
   "en": "Low Poly",
   "v": "../media/anim/lowpoly-kohrong.mp4",
   "poster": "../media/anim/lowpoly-kohrong.jpg",
   "d": "រូប 3D ជាផ្ទៃត្រីកោណ ពណ៌ស្រស់។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Low Poly\"។ Topic: \n(១ នាទី · 9:16)",
   "ratio": "9:16",
   "sk": "Low Poly",
   "img": false
  },
  {
   "id": "a34",
   "t": "ពុម្ព Silkscreen",
   "en": "Silkscreen Print",
   "v": "../media/anim/silkscreen-recycle.mp4",
   "poster": "../media/anim/silkscreen-recycle.jpg",
   "d": "ពណ៌ពុម្ពជាន់គ្នា មិនត្រង់ល្អ ដូចពុម្ពលើក្រណាត់។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Silkscreen Print\"។ Topic: \n(១ នាទី · 9:16)",
   "ratio": "9:16",
   "sk": "Silkscreen Print",
   "img": false
  },
  {
   "id": "a35",
   "t": "រាប់ថយក្រោយ",
   "en": "Countdown",
   "v": "../media/anim/countdown-aitools.mp4",
   "poster": "../media/anim/countdown-aitools.jpg",
   "d": "លេខធំរាប់ថយក្រោយ ពីលេខ ៥ ដល់ ១ ម្តងមួយ។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Countdown\"។ Topic: \n(១ នាទី · 9:16)",
   "ratio": "9:16",
   "sk": "Countdown",
   "img": false
  },
  {
   "id": "a36",
   "t": "អំពិលអំពែកពេលយប់",
   "en": "Firefly Night",
   "v": "../media/anim/firefly-mangrove.mp4",
   "poster": "../media/anim/firefly-mangrove.jpg",
   "d": "ពន្លឺអំពិលអំពែកតូចៗ ក្នុងព្រៃពេលយប់។",
   "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Firefly Night\"។ Topic: \n(១ នាទី · 9:16)",
   "ratio": "9:16",
   "sk": "Firefly Night",
   "img": false
  },
  {"id": "a37", "t": "អក្សរលោតតាមចង្វាក់", "en": "Pop Kinetic", "v": "../media/anim/pop-kinetic-krolan.mp4", "poster": "../media/anim/pop-kinetic-krolan.jpg", "d": "អក្សរ 3D រលោងធំពេញអេក្រង់ យឺត ធ្លាក់ និងមានទម្ងន់ សម្រាប់ម្ហូប និងផលិតផលថ្មី។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Pop Kinetic\"។ Topic: \n(១ នាទី · 9:16)", "ratio": "9:16", "sk": "Pop Kinetic", "img": false},
  {"id": "a38", "t": "បដាបញ្ចុះតម្លៃ", "en": "Offer Banner", "v": "../media/anim/offer-banner-case.mp4", "poster": "../media/anim/offer-banner-case.jpg", "d": "ផ្ទាំងក្រហម ស្លាកតម្លៃលោត ម៉ោងរាប់ថយក្រោយ និងប៊ូតុងឆាត សម្រាប់ប្រូម៉ូសិន។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Offer Banner\"។ Topic: \n(១ នាទី · 9:16)", "ratio": "9:16", "sk": "Offer Banner", "img": false},
  {"id": "a39", "t": "ស្អាតស្រាល", "en": "Soft Clean", "v": "../media/anim/soft-clean-sunscreen.mp4", "poster": "../media/anim/soft-clean-sunscreen.jpg", "d": "ពណ៌ស្រាល ម្តងមួយចំណុច ផលិតផលលេចចេញយឺតៗ សម្រាប់ការថែរក្សាខ្លួន។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Soft Clean\"។ Topic: \n(១ នាទី · 9:16)", "ratio": "9:16", "sk": "Soft Clean", "img": false},
  {"id": "a40", "t": "ប្រណីតបែបទស្សនាវដ្តី", "en": "Luxe Editorial", "v": "../media/anim/luxe-editorial-silk.mp4", "poster": "../media/anim/luxe-editorial-silk.jpg", "d": "ផ្ទៃខ្មៅ ពន្លឺរំកិលលើវត្ថុ ខ្សែមាស សម្រាប់ផលិតផលពិសេស និងអំណោយ។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Luxe Editorial\"។ Topic: \n(១ នាទី · 9:16)", "ratio": "9:16", "sk": "Luxe Editorial", "img": false},
  {"id": "a41", "t": "ពន្យល់ ៣ ជំហាន", "en": "Clear Explainer", "v": "../media/anim/clear-explainer-qr.mp4", "poster": "../media/anim/clear-explainer-qr.jpg", "d": "កាតលេខជំហានរុញចូលម្តងមួយ មានបន្ទាត់ភ្ជាប់ និងរូបតំណាងគ្រប់ជំហាន។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Clear Explainer\"។ Topic: \n(១ នាទី · 16:9)", "ratio": "16:9", "sk": "Clear Explainer", "img": false},
  {"id": "a42", "t": "កំណត់ចំណាំទូរស័ព្ទ", "en": "Native Notes", "v": "../media/anim/native-notes-exam.mp4", "poster": "../media/anim/native-notes-exam.jpg", "d": "ដូចកំណត់ចំណាំក្នុងទូរស័ព្ទ៖ វាយអក្សរ គូសធីក និងអក្សរដៃ សម្រាប់បញ្ជីគន្លឹះ។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Native Notes\"។ Topic: \n(១ នាទី · 9:16)", "ratio": "9:16", "sk": "Native Notes", "img": false},
  {"id": "a43", "t": "បេតិកភណ្ឌខ្មែរ", "en": "Khmer Heritage", "v": "../media/anim/khmer-heritage-newyear.mp4", "poster": "../media/anim/khmer-heritage-newyear.jpg", "d": "ពណ៌មាសលើក្រហម ស៊ុមក្បាច់ ផ្កាឈូករីក សម្រាប់ពិធីបុណ្យ និងការជូនពរ។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Khmer Heritage\"។ Topic: \n(១ នាទី · 9:16)", "ratio": "9:16", "sk": "Khmer Heritage", "img": false},
  {"id": "a44", "t": "រឿងតួ Mascot", "en": "Mascot Story", "v": "../media/anim/mascot-story-coco.mp4", "poster": "../media/anim/mascot-story-coco.jpg", "d": "តួឆ្មាសម្តែងរឿងខ្លី បញ្ហា → ដំណោះស្រាយ មានសំឡេងពីរ។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Mascot Story\"។ Topic: \n(១ នាទី · 16:9)", "ratio": "16:9", "sk": "Mascot Story", "img": false},
  {"id": "a45", "t": "បង្ហាញលើអេក្រង់", "en": "Screen Walkthrough", "v": "../media/anim/screen-walkthrough-reply.mp4", "poster": "../media/anim/screen-walkthrough-reply.jpg", "d": "បង្ហាញម្តងមួយជំហាន ក្នុងផ្ទាំងកម្មវិធី Chat និង AI ពង្រីកលើចំណុចសំខាន់។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Screen Walkthrough\"។ Topic: \n(១ នាទី · 16:9)", "ratio": "16:9", "sk": "Screen Walkthrough", "img": false},
  {"id": "a46", "t": "ស្ទីកឃ័រក្រដាស", "en": "Paper Sticker", "v": "../media/anim/paper-sticker-saving.mp4", "poster": "../media/anim/paper-sticker-saving.jpg", "d": "រូបកាត់គែមស ធ្លាក់លើផ្ទៃពណ៌ដិត ដូចបិទស្ទីកឃ័រ មានអក្សរធំៗ។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Paper Sticker\"។ Topic: \n(១ នាទី · 9:16)", "ratio": "9:16", "sk": "Paper Sticker", "img": false},
  {"id": "a47", "t": "ព័ត៌មានក្រាហ្វិកបៃតងមាស", "en": "Green Gold Infographic", "v": "../media/anim/green-gold-rice.mp4", "poster": "../media/anim/green-gold-rice.jpg", "d": "ផ្ទៃបៃតងចាស់ អក្សរមាស បង្ហាញដំណើរការម្តងមួយជំហានយ៉ាងស្អាត។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Green Gold Infographic\"។ Topic: \n(១ នាទី · 16:9)", "ratio": "16:9", "sk": "Green Gold Infographic", "img": false},
  {"id": "a48", "t": "ទេវកថា 3D", "en": "3D Myth", "v": "../media/anim/myth-3d-naga.mp4", "poster": "../media/anim/myth-3d-naga.jpg", "d": "ពិភពលោក 3D ពណ៌មាស មានតួអង្គគំនូរ និងនាគធំ សម្រាប់រឿងព្រេង។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"3D Myth\"។ Topic: \n(១ នាទី · 9:16)", "ratio": "9:16", "sk": "3D Myth", "img": false},
  {"id": "a49", "t": "ដីឥដ្ឋ 3D", "en": "Clay 3D", "v": "../media/anim/clay-chick.mp4", "poster": "../media/anim/clay-chick.jpg", "d": "តួអង្គ 3D ដូចសូនពីដីឥដ្ឋ មានស្នាមម្រាមដៃ ពណ៌ទន់ គួរឱ្យស្រឡាញ់។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Clay 3D\"។ Topic: \n(១ នាទី · 9:16)", "ratio": "9:16", "sk": "Clay 3D", "img": false},
  {"id": "a50", "t": "ប៉ាក់ខ្មែរ", "en": "Khmer Stitch", "v": "../media/anim/khmer-stitch-silk.mp4", "poster": "../media/anim/khmer-stitch-silk.jpg", "d": "រូបប៉ាក់ដោយអំបោះលើក្រណាត់ ឃើញម្ជុលដេរម្តងមួយថ្នេរ។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Khmer Stitch\"។ Topic: \n(១ នាទី · 16:9)", "ratio": "16:9", "sk": "Khmer Stitch", "img": false},
  {"id": "a51", "t": "ម៉ាងហ្គា", "en": "Manga Ink", "v": "../media/anim/manga-bokator.mp4", "poster": "../media/anim/manga-bokator.jpg", "d": "ផ្ទាំងរឿងកំប្លែងស ខ្មៅ ក្រហម មានបន្ទាត់ល្បឿន និងការវាយប្រហារ។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Manga Ink\"។ Topic: \n(១ នាទី · 9:16)", "ratio": "9:16", "sk": "Manga Ink", "img": false},
  {"id": "a52", "t": "កាំរស្មី X", "en": "X-ray Hologram", "v": "../media/anim/xray-nosleep.mp4", "poster": "../media/anim/xray-nosleep.jpg", "d": "រាងកាយភ្លឺពណ៌ខៀវ ដូចរូបថតកាំរស្មី X បង្ហាញអ្វីដែលកើតឡើងខាងក្នុង។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"X-ray Hologram\"។ Topic: \n(១ នាទី · 9:16)", "ratio": "9:16", "sk": "X-ray Hologram", "img": false},
  {"id": "a53", "t": "អូរីហ្គាមី", "en": "Origami", "v": "../media/anim/origami-crane.mp4", "poster": "../media/anim/origami-crane.jpg", "d": "ក្រដាសបត់ជាសត្វ ភ្នំ និងទឹក ផ្ទាំងបើកដូចទំព័រសៀវភៅ។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Origami\"។ Topic: \n(១ នាទី · 16:9)", "ratio": "16:9", "sk": "Origami", "img": false},
  {"id": "a54", "t": "ប្លុកលេង", "en": "Toy Bricks", "v": "../media/anim/brick-bridge.mp4", "poster": "../media/anim/brick-bridge.jpg", "d": "សាងសង់ម្តងមួយប្លុកក្នុងពិភពលេង 3D ពណ៌ភ្លឺ។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Toy Bricks\"។ Topic: \n(១ នាទី · 16:9)", "ratio": "16:9", "sk": "Toy Bricks", "img": false},
  {"id": "a55", "t": "ជ្រមុជបាតសមុទ្រ", "en": "Deep Dive", "v": "../media/anim/deepdive-ocean.mp4", "poster": "../media/anim/deepdive-ocean.jpg", "d": "កាមេរ៉ាចុះជ្រៅមិនឈប់ មានម៉ែត្រវាស់ពីផ្ទៃទឹកដល់បាត។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Deep Dive\"។ Topic: \n(១ នាទី · 9:16)", "ratio": "9:16", "sk": "Deep Dive", "img": false},
  {"id": "a56", "t": "ដំណើរទៅអវកាស", "en": "Space Journey", "v": "../media/anim/space-moon.mp4", "poster": "../media/anim/space-moon.jpg", "d": "ផែនដី ព្រះចន្ទ និងយានអវកាស 3D មានលេខចម្ងាយពិត។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Space Journey\"។ Topic: \n(១ នាទី · 16:9)", "ratio": "16:9", "sk": "Space Journey", "img": false},
  {"id": "a57", "t": "ផ្ទាំងរូបភាព Art Deco", "en": "Art Deco Poster", "v": "../media/anim/artdeco-market.mp4", "poster": "../media/anim/artdeco-market.jpg", "d": "ផ្ទាំងរូបភាពបែបឆ្នាំ ១៩៣០ បន្ទាត់មាស កាំរស្មី និងអគារស៊ីមេទ្រី។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Art Deco Poster\"។ Topic: \n(១ នាទី · 9:16)", "ratio": "9:16", "sk": "Art Deco Poster", "img": false},
  {"id": "a58", "t": "គំនូរខ្សាច់", "en": "Sand Art", "v": "../media/anim/sandart-turtle.mp4", "poster": "../media/anim/sandart-turtle.jpg", "d": "គំនូរខ្សាច់លើតុភ្លើង រូបមួយក្លាយជារូបមួយទៀត។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Sand Art\"។ Topic: \n(១ នាទី · 16:9)", "ratio": "16:9", "sk": "Sand Art", "img": false},
  {"id": "a59", "t": "កញ្ចក់ 3D", "en": "Glass 3D", "v": "../media/anim/glass-battery.mp4", "poster": "../media/anim/glass-battery.jpg", "d": "វត្ថុកញ្ចក់ថ្លា 3D មើលឃើញខាងក្នុង ពន្លឺពណ៌ស្វាយ និងផ្កាឈូក។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Glass 3D\"។ Topic: \n(១ នាទី · 9:16)", "ratio": "9:16", "sk": "Glass 3D", "img": false},
  {"id": "a60", "t": "ប្រណាំងទិន្នន័យ", "en": "Data Race", "v": "../media/anim/datarace-population.mp4", "poster": "../media/anim/datarace-population.jpg", "d": "ក្រាហ្វប្រណាំងតាមឆ្នាំ បង្ហាញអ្នកណាឡើងលេខ ១ មានប្រភពទិន្នន័យ។", "p": "ប្រើ coHub Animation Skill ធ្វើវីដេអូស្ទីល \"Data Race\"។ Topic: \n(១ នាទី · 16:9)", "ratio": "16:9", "sk": "Data Race", "img": false}
 ],
 "kit": [
  {"id": "kit-big-text", "g": "talk", "en": "Big text", "t": "អក្សរធំ", "d": "ពាក្យគន្លឹះធំៗលេចឡើងតាមសម្តី ហើយអាចនៅពីក្រោយក្បាល", "v": "../media/class-kit/big-text.mp4", "poster": "../media/class-kit/big-text.jpg", "p": "/cohub-editing-skill edit my reel in Big text"},
  {"id": "kit-tracking", "g": "talk", "en": "Tracking", "t": "តាមមុខ", "d": "មុខនៅមួយកន្លែង រូបភាពពង្រីកយឺតៗ ពាក្យគន្លឹះនៅពីក្រោយក្បាល", "v": "../media/class-kit/tracking.mp4", "poster": "../media/class-kit/tracking.jpg", "p": "/cohub-editing-skill edit my reel in Tracking"},
  {"id": "kit-screen-split", "g": "talk", "en": "Screen Split", "t": "អេក្រង់ពីលើ", "d": "រូប ឬអេក្រង់របស់អ្នកនៅលើ អ្នកនិយាយនៅក្រោម", "v": "../media/class-kit/screen-split.mp4", "poster": "../media/class-kit/screen-split.jpg", "p": "/cohub-editing-skill edit my reel in Screen Split"},
  {"id": "kit-split-hybrid", "g": "talk", "en": "Split Hybrid", "t": "អេក្រង់ចម្រុះ", "d": "ប្តូរវេនរវាងអេក្រង់ពាក់កណ្តាល និងមុខពេញអេក្រង់", "v": "../media/class-kit/split-hybrid.mp4", "poster": "../media/class-kit/split-hybrid.jpg", "p": "/cohub-editing-skill edit my reel in Split Hybrid"},
  {"id": "kit-liquid-glass", "g": "talk", "en": "Liquid Glass", "t": "កញ្ចក់រាវ", "d": "ប្រអប់កញ្ចក់ថ្លា ពណ៌តាម Brand របស់អ្នក", "v": "../media/class-kit/liquid-glass.mp4", "poster": "../media/class-kit/liquid-glass.jpg", "p": "/cohub-editing-skill edit my reel in Liquid Glass"},
  {"id": "kit-liquid-shine", "g": "talk", "en": "Liquid Shine", "t": "កញ្ចក់ភ្លឺ", "d": "ប្រអប់កញ្ចក់មានពន្លឺរត់ជុំវិញគែម", "v": "../media/class-kit/liquid-shine.mp4", "poster": "../media/class-kit/liquid-shine.jpg", "p": "/cohub-editing-skill edit my reel in Liquid Shine"},
  {"id": "kit-hype-relay", "g": "talk", "en": "Hype Relay", "t": "កញ្ចក់ប្ដូរវេន", "d": "ពាក្យធំ ផ្ទាំងងងឹតភ្លឺ និងស្ទីកឃ័រ ប្តូរវេនគ្នា", "v": "../media/class-kit/hype-relay.mp4", "poster": "../media/class-kit/hype-relay.jpg", "p": "/cohub-editing-skill edit my reel in Hype Relay"},
  {"id": "kit-hype-stack", "g": "talk", "en": "Hype Stack", "t": "កញ្ចក់ត្រួតជាន់", "d": "ពាក្យគន្លឹះធំពីក្រោយក្បាល មានរូបតំណាងគ្រប់ឃ្លា", "v": "../media/class-kit/hype-stack.mp4", "poster": "../media/class-kit/hype-stack.jpg", "p": "/cohub-editing-skill edit my reel in Hype Stack"},
  {"id": "kit-split-board", "g": "talk", "en": "Split Board", "t": "ក្តារពន្យល់", "d": "Logo និងរូបតំណាងភ្ជាប់គ្នានៅលើ អ្នកនិយាយនៅក្រោម", "v": "../media/class-kit/split-board.mp4", "poster": "../media/class-kit/split-board.jpg", "p": "/cohub-editing-skill edit my reel in Split Board"},
  {"id": "kit-claude-frame", "g": "talk", "en": "Claude Frame", "t": "ផ្ទាំង Claude", "d": "បង្ហាញ Chat ជាមួយ Claude នៅលើ អ្នកនិយាយនៅក្រោម", "v": "../media/class-kit/claude-frame.mp4", "poster": "../media/class-kit/claude-frame.jpg", "p": "/cohub-editing-skill edit my reel in Claude Frame"},
  {"id": "kit-orbit", "g": "talk", "en": "Orbit", "t": "កាតវិលជុំវិញ", "d": "កាតរូបតំណាងវិលជុំវិញខ្លួនអ្នក", "v": "../media/class-kit/orbit.mp4", "poster": "../media/class-kit/orbit.jpg", "p": "/cohub-editing-skill edit my reel in Orbit"},
  {"id": "kit-sell-hero", "g": "sell", "en": "Selling: Product hero opener", "t": "បើកដោយផលិតផល", "d": "ផលិតផលលេចឡើងមុនគេ មានឈ្មោះ និងឃ្លាខ្លី", "v": "../media/class-kit/sell-hero.mp4", "poster": "../media/class-kit/sell-hero.jpg", "p": "/cohub-editing-skill selling template hero\n\nVideo: [វីដេអូរបស់អ្នក]\nProduct photos: [រូបផលិតផល]\nName, price, call to action: [ឈ្មោះ តម្លៃ និងឃ្លាហៅឱ្យទិញ]"},
  {"id": "kit-sell-behind", "g": "sell", "en": "Selling: Big word behind you + 3 cards", "t": "ពាក្យធំ + កាត ៣", "d": "ពាក្យធំពីក្រោយក្បាល និងកាតផលិតផល ៣ នៅខាងក្រោម", "v": "../media/class-kit/sell-behind.mp4", "poster": "../media/class-kit/sell-behind.jpg", "p": "/cohub-editing-skill selling template behind\n\nVideo: [វីដេអូរបស់អ្នក]\nProduct photos: [រូបផលិតផល]\nName, price, call to action: [ឈ្មោះ តម្លៃ និងឃ្លាហៅឱ្យទិញ]"},
  {"id": "kit-sell-carousel", "g": "sell", "en": "Selling: Product card carousel", "t": "កាតផលិតផលវិល", "d": "ផ្ទៃក្រោយងងឹត ផលិតផលវិលជារង្វង់នៅមុខអ្នក", "v": "../media/class-kit/sell-carousel.mp4", "poster": "../media/class-kit/sell-carousel.jpg", "p": "/cohub-editing-skill selling template carousel\n\nVideo: [វីដេអូរបស់អ្នក]\nProduct photos: [រូបផលិតផល]\nName, price, call to action: [ឈ្មោះ តម្លៃ និងឃ្លាហៅឱ្យទិញ]"},
  {"id": "kit-sell-kinetic", "g": "sell", "en": "Selling: Kinetic brand talk", "t": "និយាយពី Brand", "d": "ពាក្យគន្លឹះ Logo និងប៊ូតុងឆាត លេចឡើងពេលអ្នកនិយាយ", "v": "../media/class-kit/sell-kinetic.mp4", "poster": "../media/class-kit/sell-kinetic.jpg", "p": "/cohub-editing-skill selling template kinetic\n\nVideo: [វីដេអូរបស់អ្នក]\nProduct photos: [រូបផលិតផល]\nName, price, call to action: [ឈ្មោះ តម្លៃ និងឃ្លាហៅឱ្យទិញ]"},
  {"id": "kit-offer-banner", "g": "sell", "en": "Offer Banner", "t": "បញ្ចុះតម្លៃ", "d": "បដាប្រូម៉ូសិនរត់ ចប់ដោយហៅឱ្យខមិន ឬឆាត", "v": "../media/class-kit/offer-banner.mp4", "poster": "../media/class-kit/offer-banner.jpg", "p": "/cohub-editing-skill edit my reel in Offer Banner"},
  {"id": "kit-pop-kinetic", "g": "sell", "en": "Pop Kinetic", "t": "រស់រវើក", "d": "ពាក្យលោតលឿន ពណ៌ដិត សម្រាប់អាហារ និងភេសជ្ជៈ", "v": "../media/class-kit/pop-kinetic.mp4", "poster": "../media/class-kit/pop-kinetic.jpg", "p": "/cohub-editing-skill edit my reel in Pop Kinetic"},
  {"id": "kit-clear-explainer", "g": "sell", "en": "Clear Explainer", "t": "ពន្យល់ច្បាស់", "d": "ប្រាប់សេវាកម្ម ឬរបៀបប្រើ ម្តងមួយចំណុច", "v": "../media/class-kit/clear-explainer.mp4", "poster": "../media/class-kit/clear-explainer.jpg", "p": "/cohub-editing-skill edit my reel in Clear Explainer"},
  {"id": "kit-soft-clean", "g": "sell", "en": "Soft Clean", "t": "ស្អាតស្រាល", "d": "ពណ៌ស្រាល សម្រាប់ការថែស្បែក និងសុខភាព", "v": "../media/class-kit/soft-clean.mp4", "poster": "../media/class-kit/soft-clean.jpg", "p": "/cohub-editing-skill edit my reel in Soft Clean"},
  {"id": "kit-khmer-heritage", "g": "sell", "en": "Khmer Heritage", "t": "បេតិកភណ្ឌខ្មែរ", "d": "ស៊ុមក្បាច់ សម្រាប់ពិធីបុណ្យ និងផលិតផលខ្មែរ", "v": "../media/class-kit/khmer-heritage.mp4", "poster": "../media/class-kit/khmer-heritage.jpg", "p": "/cohub-editing-skill edit my reel in Khmer Heritage"},
  {"id": "kit-luxe-editorial", "g": "sell", "en": "Luxe Editorial", "t": "ប្រណីត", "d": "ផ្ទៃងងឹត អក្សរស្តើង សម្រាប់ផលិតផលពិសេស", "v": "../media/class-kit/luxe-editorial.mp4", "poster": "../media/class-kit/luxe-editorial.jpg", "p": "/cohub-editing-skill edit my reel in Luxe Editorial"}
 ],
 "more": [
  {
   "en": "Hype Relay",
   "v": "../media/edit-more/01-hype-relay.mp4",
   "poster": "../media/edit-more/01-hype-relay.jpg"
  },
  {
   "en": "Hype Stack",
   "v": "../media/edit-more/02-hype-stack.mp4",
   "poster": "../media/edit-more/02-hype-stack.jpg"
  },
  {
   "en": "Split Hybrid",
   "v": "../media/edit-more/03-split-hybrid.mp4",
   "poster": "../media/edit-more/03-split-hybrid.jpg"
  },
  {
   "en": "Liquid Shine",
   "v": "../media/edit-more/04-liquid-shine.mp4",
   "poster": "../media/edit-more/04-liquid-shine.jpg"
  },
  {
   "en": "Liquid Glass",
   "v": "../media/edit-more/05-liquid-glass.mp4",
   "poster": "../media/edit-more/05-liquid-glass.jpg"
  },
  {
   "en": "Screen Split",
   "v": "../media/edit-more/06-screen-split.mp4",
   "poster": "../media/edit-more/06-screen-split.jpg"
  },
  {
   "en": "Text Motion",
   "v": "../media/edit-more/07-text-motion.mp4",
   "poster": "../media/edit-more/07-text-motion.jpg"
  },
  {
   "en": "Big Text",
   "v": "../media/edit-more/08-big-text.mp4",
   "poster": "../media/edit-more/08-big-text.jpg"
  },
  {
   "en": "Tracking",
   "v": "../media/edit-more/09-tracking.mp4",
   "poster": "../media/edit-more/09-tracking.jpg"
  },
  {
   "en": "Split Board",
   "v": "../media/edit-more/10-split-board.mp4",
   "poster": "../media/edit-more/10-split-board.jpg"
  },
  {
   "en": "Claude Frame",
   "v": "../media/edit-more/11-claude-frame.mp4",
   "poster": "../media/edit-more/11-claude-frame.jpg"
  },
  {
   "en": "Orbit Cards",
   "v": "../media/edit-more/12-orbit-cards.mp4",
   "poster": "../media/edit-more/12-orbit-cards.jpg"
  },
  {
   "en": "Glass",
   "v": "../media/edit-more/13-glass.mp4",
   "poster": "../media/edit-more/13-glass.jpg"
  },
  {
   "en": "Raw Vs Edited",
   "v": "../media/edit-more/14-raw-vs-edited.mp4",
   "poster": "../media/edit-more/14-raw-vs-edited.jpg"
  },
  {
   "en": "Screen Walkthrough",
   "v": "../media/edit-more/15-screen-walkthrough.mp4",
   "poster": "../media/edit-more/15-screen-walkthrough.jpg"
  },
  {
   "en": "Whiteboard",
   "v": "../media/edit-more/16-whiteboard.mp4",
   "poster": "../media/edit-more/16-whiteboard.jpg"
  },
  {
   "en": "Mascot Story",
   "v": "../media/edit-more/17-mascot-story.mp4",
   "poster": "../media/edit-more/17-mascot-story.jpg"
  },
  {
   "en": "Sample",
   "v": "../media/edit-more/18-sample.mp4",
   "poster": "../media/edit-more/18-sample.jpg"
  },
  {
   "en": "Premium",
   "v": "../media/edit-more/19-premium.mp4",
   "poster": "../media/edit-more/19-premium.jpg"
  },
  {
   "en": "Mascot Mix",
   "v": "../media/edit-more/20-mascot-mix.mp4",
   "poster": "../media/edit-more/20-mascot-mix.jpg"
  },
  {
   "en": "Real Talk",
   "v": "../media/edit-more/21-real-talk.mp4",
   "poster": "../media/edit-more/21-real-talk.jpg"
  },
  {
   "en": "Mascot Fun",
   "v": "../media/edit-more/22-mascot-fun.mp4",
   "poster": "../media/edit-more/22-mascot-fun.jpg"
  },
  {
   "en": "Clear Explainer",
   "v": "../media/edit-more/23-clear-explainer.mp4",
   "poster": "../media/edit-more/23-clear-explainer.jpg"
  },
  {
   "en": "Soft Clean",
   "v": "../media/edit-more/24-soft-clean.mp4",
   "poster": "../media/edit-more/24-soft-clean.jpg"
  },
  {
   "en": "Luxe Editorial",
   "v": "../media/edit-more/25-luxe-editorial.mp4",
   "poster": "../media/edit-more/25-luxe-editorial.jpg"
  },
  {
   "en": "Pop Kinetic",
   "v": "../media/edit-more/26-pop-kinetic.mp4",
   "poster": "../media/edit-more/26-pop-kinetic.jpg"
  },
  {
   "en": "Offer Banner",
   "v": "../media/edit-more/27-offer-banner.mp4",
   "poster": "../media/edit-more/27-offer-banner.jpg"
  },
  {
   "en": "Native Notes",
   "v": "../media/edit-more/28-native-notes.mp4",
   "poster": "../media/edit-more/28-native-notes.jpg"
  },
  {
   "en": "Khmer Heritage",
   "v": "../media/edit-more/29-khmer-heritage.mp4",
   "poster": "../media/edit-more/29-khmer-heritage.jpg"
  }
 ],
 "seven": [
  {
   "en": "RAW vs Edited",
   "v": "../media/edit-more/seven/raw-vs-edited.mp4",
   "poster": "../media/edit-more/seven/raw-vs-edited.jpg"
  },
  {
   "en": "Clear Explainer",
   "v": "../media/edit-more/seven/clear-explainer.mp4",
   "poster": "../media/edit-more/seven/clear-explainer.jpg"
  },
  {
   "en": "Khmer Heritage",
   "v": "../media/edit-more/seven/khmer-heritage.mp4",
   "poster": "../media/edit-more/seven/khmer-heritage.jpg"
  },
  {
   "en": "Luxe Editorial",
   "v": "../media/edit-more/seven/luxe-editorial.mp4",
   "poster": "../media/edit-more/seven/luxe-editorial.jpg"
  },
  {
   "en": "Mascot Mix",
   "v": "../media/edit-more/seven/mascot-mix.mp4",
   "poster": "../media/edit-more/seven/mascot-mix.jpg"
  },
  {
   "en": "Offer Banner",
   "v": "../media/edit-more/seven/offer-banner.mp4",
   "poster": "../media/edit-more/seven/offer-banner.jpg"
  },
  {
   "en": "Pop Kinetic",
   "v": "../media/edit-more/seven/pop-kinetic.mp4",
   "poster": "../media/edit-more/seven/pop-kinetic.jpg"
  },
  {
   "en": "Soft Clean",
   "v": "../media/edit-more/seven/soft-clean.mp4",
   "poster": "../media/edit-more/seven/soft-clean.jpg"
  }
 ]
};
