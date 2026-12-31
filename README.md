# MalPop French — fr.malpop.com (v2.1 · 16,000 items)

Real French one pop at a time — a mobile-first, zero-build static web app for **10 learner UI languages**
(`en · ko · ja · zh · es · vi · th · de · id · pt`).

## Tabs (9)

| # | Tab | Items | Notes |
|---|-----|-------|-------|
| 1 | 🔤 Sounds — pronunciation · liaison · nasal vowels | 45 | 5 groups × 9: French R · U/OU · nasal vowels · liaison (연음) · silent letters · 1.0x / 0.8x / 🔁 3x TTS |
| 2 | 📚 Vocab | 6,600 | 500 core words (10 × 50) + 15 themed packs × 300 + 10 packs × 100 + 6 new packs × 100 (lazy `data-vocab-ext.js` + `data-vocab-ext2.js` + `data-vocab-ext3.js`: 🌍 Countries & nationalities · 💼 Business & deals · 🩺 Hospital & clinic · ✈️ Airport & flight · 🗳️ Elections & government · 🔄 Everyday action verbs) · 205 SAMPLE / 6,395 PRO · 10-language meanings |
| 3 | 🌡️ Vibe + 💘 Rizz + Vibe Lab Quiz | 100 + 100 | 20 categories × 5 temperature trios (lazy `data-vibe-ext.js`) · 3 rizz vibes × 33–34 (lazy `data-rizz-ext.js`) |
| 4 | 🧩 Core Patterns | 4,400 | 19 levels · 190 SAMPLE / 4,210 PRO · 8,800 examples · 9 levels in `data-patterns-ext.js` (questions · opinion · storytelling · social · work · feelings · shopping · health · phone) + 7 new levels in `data-patterns-ext2.js`: 🏦 Money & banking · 🏠 Home & housing · 🐶 Pets & animals · 🏋️ Sport & fitness · 🌤️ Weather & seasons · 📚 Study & schoolwork · 📦 Orders & delivery |
| 5 | 🧳 Travel Survival | 4,000 | 51 situations — 9 base + 22 × 80 (lazy `data-survival-ext.js`: train · metro · directions · pharmacy · police · bank · phone · outdoors · sights · errands · clothes · doctor · hotel requests · car · airport security · friends · work · school · weather · time · culture · sports) + 10 × 100 (lazy `data-survival-ext2.js`: 🍸 nightlife · 📦 post · 🏠 rent · 💇 salon · 🧾 admin · 🛵 delivery · 🚨 accident · 🏘️ neighbor · 🧸 kids · 🏖️ beach) + 10 × 100 (lazy `data-survival-ext3.js`: 💼 business trip · 🐾 vet · 🧖 spa · 💍 wedding · ⛪ church · 📦 moving · 🔧 garage · 🦷 dentist · 👓 optician · 📸 photos & social media) · 264 SAMPLE / 3,736 PRO · top 🚨 `tel:` bar 112 · 15 · 17 · 18 · 9:16 emergency wallpaper · Klook partner card |
| 6 | 🌍 Paris vs Québec · Belgium · South | 400 | Québec 134 · Belgium 133 · South 133 (lazy `data-regional-ext.js` +300) |
| 7 | 📚 Textbook vs Real | 155 | 12 SAMPLE / 143 PRO (lazy `data-textbook-ext.js` +95) |
| 8 | 🔗 Glue Words | 200 | lazy `data-connectors-100.js` + `data-connectors-ext.js` · connectors · adverbs · fillers · tu↔vous pairs · linking phrases (5 × 40) · easy meaning in 10 languages |
| 9 | 🎮 Survival Quiz | 5 levels × 8 Q | vocabulary → café & shopping → travel & hotel → Paris vs Québec → textbook vs real |

Plus: 🔥 Daily 3-Min Quest + flame calendar (weekly freeze) · 🔁 Review Notebook (SRS 1·3·7·14 days) ·
🎧 Handsfree listening · 🔍 Global search (**16,000** items) · 🎙️ Pro mic voice search · cream `#FBF5EA` light-only theme.

### 🎧 SAMPLE native MP3s (2026-12-30)

**390 clips** in `audio/sample/*.mp3` (`qa/sample_mp3_manifest.json`) voiced by `speech` **Sulafat** (24 kHz mono 48 kbps · loudnorm −16 LUFS · silence trim 20/60 ms): **190 first-exposure SAMPLE clips** (Sounds 5 groups × (first 2 heads + example) 15 · Vocab 35 categories × first word 35 · Survival 41 situations × first phrase 41 · Patterns 12 levels × first pattern × 2 examples 24 · Vibe 5 sets × 3 temperatures 15 · Rizz 6 SAMPLE lines 6 · Regional 3 regions × (Paris + regional) 6 · Textbook vs Real 4 × 2 8 · Glue Words 20 × (word + example) 40) + **200 core-200 clips (2026-12-30)**: Survival +100 (all 51 situations × 2 front SAMPLE phrases — 41 legacy situations #02–#03 + 10 new ext3 situations business · vet · spa · wedding · church · moving · garage · dentist · optician · sns #001–#002; 49 situations have 3 clips incl. legacy #01, optician & sns have 2) · Patterns +100 (all 19 levels × front SAMPLE patterns: 12 existing levels #02–#04, 7 new ext2 levels bn · ho · pa · sp · na · ed · de from #001 → 52 patterns / 100 examples; duplicate and already-mapped example texts skipped, e.g. pt-wo-002 ex2 · pt-ph-003 ex1 · pt-sh-002 ex1 · pt-sh-003 ex1).
Old 160-clip coverage note (superseded):
Sounds 5 groups × (first 2 heads + example) 15 · Vocab 35 categories × first word 35 · Survival 41 situations × first phrase 41 · Patterns 12 levels × first pattern × 2 examples 24 · Vibe 5 sets × 3 temperatures 15 · Rizz 6 SAMPLE lines 6 · Regional 3 regions × (Paris + regional) 6 · Textbook vs Real 4 × 2 = 8 · Glue Words 5 categories × (word + example) 10.
`app.js` maps the exact card text → MP3 (`SAMPLE_AUDIO_MAP`) and plays `<audio>` first at **1.0x / 0.8x / 0.75x** (`playbackRate`, pitch preserved) on card 🔊, slow 🐢, 3× loop 🔁 and Hands-Free 🎧; unmapped text (including the 16k extension cards) or a missing/failed clip falls back to the smart-voice Web Speech `fr-FR` TTS (`applyVoice`). QA: `qa/verify_sample_mp3.py` (local / live, 390 MP3 HTTP 200, 9-section `<audio>` clicks, fallback, 16,000 search, Pro lock, overflow 0) · `qa/verify_core200.py` (local / live, +200 core clips).

### ☁️ Backblaze B2 PRO MP3s (1호기 +500 · 2호기 +1,000 · Rizz +70 · 3호기 +1,000 · 4호기 +1,000 · 5호기 +1,000 · 6호기 +1,000 · 2026-12-30/31 → 390 local + 5,570 B2 = **5,960 clips**)

**5,570 PRO clips** (1호기 500 + 2호기 1,000 + Rizz 70 + 3호기 1,000 + 4호기 1,000 + 5호기 1,000 + 6호기 1,000) streamed from the public Backblaze B2 bucket `malpop-audio` → **`french/audio/b2/<id>.mp3`** (CORS + Range, `Content-Type: audio/mpeg`) — **0 new MP3 files in the repo**. Voiced by `edge-tts` **`fr-FR-DeniseNeural`** (24 kHz mono 48 kbps · loudnorm −16 LUFS · silence trim 20/60 ms).
- **Survival 250** — PRO phrases with no MP3 yet, per-category round-robin over all **51 situations** (site order: 9 base → 22 ext → 10 ext2 → 10 ext3): every situation gets its next 4–5 PRO phrases (`sv-airport-07` 「Combien de bagages puis-je enregistrer ?」 … `sv3-church-010` 「Où se trouvent les fonts baptismaux ?」).
- **Patterns 250** — **125 complete PRO patterns × both examples** from the front PRO run of all 19 levels, round-robin (PRO starts right after the 10 SAMPLE patterns of each level): beginner `pt-b-11…17` · travel `pt-t-11…17` · polite `pt-p-11…17` · qu/op/st/so/wo/em/sh/he `pt-*-011…017` · ph/bn/ho/pa/sp/na/ed/de `pt-*-011…021` (`pt-b-11-ex1` 「Il n'y a pas de pain.」 … `pt-he-017-ex2` 「J'ai le nez bouché.」). Patterns whose example text is already mapped or repeats an earlier clip are skipped — a pair is never split (37 such patterns, e.g. `pt-bn-016…020` permutations).
- `app.js` adds `B2_AUDIO_BASE` / `B2_AUDIO_DIR` / `B2_AUDIO_MAP` (**1,500 keys** = 1호기 500 + 2호기 1,000) / `b2AudioFor()`; `sampleAudioFor()` = **repo-local `audio/sample/<id>.mp3` first → B2 stream → null (smart fr-FR TTS)**. Mirror: `audio/b2_map.json` (**1,500 keys** · prefix `french/` · voice `fr-FR-DeniseNeural`) · `index.html` → `app.js?v=20261230b2pro1500`.
- QA: `qa/verify_b2pro500.py` (B2 URLs intercepted in the browser → 0 Class B; repo/http/js/ui/layout/kept checks). ASR: faster-whisper small (`fr`) on 150 sampled clips → 149/150 ≥0.75 (median 1.000), the 1 flag (`sv-clothes-07` short phrase) verified exact with a French prompt.

**2호기 +1,000 · 2026-12-30 · `B2_AUDIO_MAP` 500 → 1,500** — continues exactly where 1호기 stopped (0 duplicates vs the 890 spoken keys):
- **Survival +500** — same per-category round-robin over all **51 situations**, next 9–10 PRO phrases each (`sv-airport-12` 「J'ai un ordinateur dans mon sac.」 … `sv3-business-020` 「Vous voulez dire que le délai est trop court ?」).
- **Patterns +500** — **250 complete PRO patterns × both examples**, 19-level round-robin continuing from 1호기 (beginner `pt-b-18…31` · travel `pt-t-18…33` · polite `pt-p-18…31` · qu/op/st/so/wo/em/sh/he `pt-*-019…034` · ph/bn/ho/pa/sp/na/ed/de `pt-*-017…044`); 85 patterns skipped (example text already voiced or repeated) — a pair is never split.
- **Denise speech defects found by ASR** (not shipped): `pt-qu-018-ex1` 「Quand part le train ?」 · `pt-he-033-ex2` 「J'ai une plaie.」 · `sv-sights-12` 「La visite est-elle guidée ?」 — every Denise variant garbled them (plain/prompted ASR failed; Henri/Remy read them 1.000) → those pairs/card skipped and replaced by `sv-sights-23` · `pt-qu-035-ex1/2` · `pt-he-034-ex1/2`. 51 situations · 19 levels · 1,000 clips.
- QA: `qa/verify_b2pro1500.py` (28/28 LOCAL · B2 URLs intercepted → 0 Class B). ASR: faster-whisper small (`fr`) on **150 sampled clips → 143/150 ≥0.75** (median 1.000; 7 flags all re-transcribed exactly with a source-text prompt = whisper mishearing) · full 1,000-clip scan: 974/1,000 ≥0.75, all 35 flags prompt-verified · B2 ListObjectsV2: prefix `french/audio/b2/` = 1,500 objects / 14,438,160 B.

**3호기 +1,000 · 2026-12-31 · `B2_AUDIO_MAP` 1,570 → 2,570** — continues exactly where 2호기 stopped (0 duplicates vs the 1,960 spoken keys = 390 local + 1,500 w1/w2 + 70 Rizz):
- **Survival +500** — same per-category round-robin over all **51 situations**, next PRO phrases (`sv-airport-22` 「Où puis-je prendre un taxi ?」 … `sv3-spa-030` 「Le hammam est-il mixte ?」).
- **Patterns +500** — **250 complete PRO patterns × both examples**, 19-level round-robin continuing from 2호기 (beginner `pt-b-32…51` · travel `pt-t-37…56` · polite `pt-p-32…45` · qu/op/st/so/wo/em/sh/he/ph `pt-*-031…051` · bn/ho/pa/sp/na/ed/de `pt-*-045…072`); 129 patterns skipped (example text already voiced or repeated) — a pair is never split.
- **Denise speech defect found by ASR (full 1,000 scan)** — `sv-rent-23` 「Faut-il un garant ?」 (plain 0.647 · prompt 0.629 · base 0.537; Henri/Remy 1.000) → replaced by `sv-rent-32` 「Quand est-ce que le bail commence ?」 (ASR 1.000; B2 PUT + old key deleted). Full scan: 971/1,000 ≥0.75 · 958/1,000 ≥0.80 · 42 <0.80 all prompt-rechecked (40 → 1.000; `sv3-wedding-020` 0.929 · `sv-school-24` 0.894 ≥ the alternate-voice baseline 0.885/0.773).
- QA: `qa/verify_b2pro2570.py` (29/29 LOCAL · B2 URLs intercepted → 0 Class B). ASR sample: faster-whisper small (`fr`) on **150 sampled clips → 147/150 ≥0.75** (median 1.000; the 3 flags re-transcribed 1.000 with a source-text prompt) · B2 ListObjectsV2: prefix `french/audio/b2/` = 2,570 objects / 25,210,176 B.

**4호기 +1,000 · 2026-12-31 · `B2_AUDIO_MAP` 2,570 → 3,570** — continues exactly where 3호기 stopped (0 duplicates vs the 2,960 spoken keys = 390 local + 2,570 w1/w2/w3 + 70 Rizz):
- **Survival +500** — same per-category round-robin over all **51 situations**, next PRO phrases (`sv-train-32` 「Ce train va-t-il jusqu'à Nice ?」 … `sv3-moving-040` 「Le contrat de gaz prend effet lundi.」; 41 situations × 12 + 10 × 11).
- **Patterns +500** — **250 complete PRO patterns × both examples**, 19-level round-robin continuing from 3호기 (beginner `pt-b-52…65` · travel `pt-t-57…70` · polite `pt-p-46…59` · qu/op/st/so/wo/em/sh/he/ph `pt-*-044…064` · bn/ho/pa/sp/na/ed/de `pt-*-073…095`); 78 patterns skipped (example text already voiced or repeated) — a pair is never split.
- **Denise speech defect found by the full 1,000 scan** — `sv-errands-39` 「Puis-je imprimer un billet ici ?」 (Denise renders it in 1.35 s where Henri/Remy need 2.35 s and whisper hears « … un BXI »; plain 0.717 · base 0.787 · Henri/Remy plain 0.900) → replaced by `sv-errands-44` 「Pouvez-vous ouvrir la porte ?」 (ASR plain 1.000). Full scan: 979/1,000 ≥0.75 · 969/1,000 ≥0.80 · 31 <0.80 all prompt-rechecked (30 → 1.000 = whisper mishearing, the 1 above = Denise defect, swapped before upload so no B2 delete needed).
- QA: `qa/verify_b2pro3570.py` (LOCAL · B2 URLs intercepted → 0 Class B · wave-4 anchors reached through Survival/Patterns search). ASR sample: faster-whisper small (`fr`) on **150 sampled clips → 146/150 ≥0.75** (median 1.000; all 8 flags re-transcribed 1.000 with a source-text prompt) · B2 ListObjectsV2: prefix `french/audio/b2/` = 3,570 objects / 35,097,696 B (missing 0 · size mismatch 0 · extra 0 · the 2,570 older objects unchanged).

**5호기 +1,000 · 2026-12-31 · `B2_AUDIO_MAP` 3,570 → 4,570** — continues exactly where 4호기 stopped (0 duplicates vs the 3,960 spoken keys = 390 local + 3,570 w1–w4 + 70 Rizz):
- **Survival +500** — same per-category round-robin over all **51 situations**, next PRO phrases (`sv-train-44` 「Où se trouve la sortie de la gare ?」 … `sv3-moving-053` 「Nous avons laissé un mot dans le hall.」; 39 situations × 12 + 4 × 11).
- **Patterns +500** — **250 complete PRO patterns × both examples**, 19-level round-robin continuing from 4호기 (beginner `pt-b-66…84` · travel `pt-t-71…95` · polite `pt-p-60…73` · qu/op/st/so/wo/em/sh/he/ph `pt-*-057…078` · bn/ho/pa/sp/na/ed/de `pt-*-101…123`); 129 patterns skipped (example text already voiced or repeated) — a pair is never split.
- **ASR full 1,000 scan — 0 Denise defects**: 979/1,000 ≥0.75 · 971/1,000 ≥0.80 · 29 <0.80 all re-transcribed 1.000 with a source-text prompt (short-phrase whisper mishearings: numbers `14 euros` · `huit heures`, « Ça va aller » → « Savale »); no speed outlier (11–19 letters/s vs median 16.7).
- QA: `qa/verify_b2pro4570.py` (LOCAL · B2 URLs intercepted → 0 Class B · wave-5 anchors reached through Survival/Patterns search). ASR sample: faster-whisper small (`fr`) on **150 sampled clips → 145/150 ≥0.75** (median 1.000; all 6 flags re-transcribed 1.000 with a source-text prompt) · B2 ListObjectsV2: prefix `french/audio/b2/` = 4,570 objects / 45,081,840 B (missing 0 · size mismatch 0 · extra 0 · the 3,570 older objects unchanged).

**6호기 +1,000 · 2026-12-31 · `B2_AUDIO_MAP` 4,570 → 5,570** — continues exactly where 5호기 stopped (0 duplicates vs the 4,960 spoken keys = 390 local + 4,570 w1–w5 + 70 Rizz):
- **Survival +500** — same per-category round-robin over all **51 situations**, next PRO phrases (`sv-train-56` 「Ce siège est-il réservé ?」 … `sv3-sns-062` 「Prépare ta pose, trois, deux, un !」; 41 situations × 12 + doctor 8).
- **Patterns +500** — **250 complete PRO patterns × both examples**, 19-level round-robin continuing from 5호기 (beginner `pt-b-85…100` · travel `pt-t-96…100` (exhausted) · polite `pt-p-74…88` · qu/op/st/so/wo/em/sh/he/ph `pt-*-070…097` · bn/ho/pa/sp/na/ed/de `pt-*-124…151`); 118 patterns skipped (example text already voiced or repeated) — a pair is never split.
- **Denise speech defect found by the full 1,000 scan** — `pt-so-077-ex2` 「J'ai un autre engagement.」 (Denise + Eloise garble it: ASR small plain 0.353 · prompt 0.421 · neutral 0.480 → « J'ai un noton »; Henri/Remy/Sylvie 1.000) → the whole pair `pt-so-077-ex1/2` excluded and replaced by `pt-so-085-ex1` 「Je vérifie mon agenda et je te dis.」 / `pt-so-085-ex2` 「Je regarde et je te tiens au courant.」 (ASR plain 1.000; swapped before upload so no B2 delete needed). Full scan: 981/1,000 ≥0.75 · 973/1,000 ≥0.80 · 27 <0.80 all prompt-rechecked 1.000 = whisper mishearings (short phrases / numbers `dix heures` → `10h`); no speed outlier (max 23.8 letters/s vs median 16.6 · p95 19.7).
- QA: `qa/verify_b2pro5570.py` (LOCAL · B2 URLs intercepted → 0 Class B · wave-6 anchors reached through Survival/Patterns search). ASR sample: faster-whisper small (`fr`) on **150 sampled clips → 147/150 ≥0.75** (median 1.000; all 5 flags re-transcribed 1.000 with a source-text prompt) · B2 ListObjectsV2: prefix `french/audio/b2/` = 5,570 objects / 55,276,224 B (missing 0 · size mismatch 0 · extra 0 · the 4,570 older objects unchanged).

### 16,000 = 45 + 6,600 + 100 + 100 + 4,400 + 4,000 + 400 + 155 + 200

## Files

- `index.html`, `styles.css`, `app.js` — UI + logic (vanilla JS, no CDN, Web Speech API only)
- `data-pron.js` (45) · `data-vocab.js` (500) · `data-vibe.js` (50) · `data-rizz.js` (30) · `data-patterns.js` (300) · `data-survival.js` (240) · `data-regional.js` (100) · `data-textbook.js` (60) · `data-connectors-100.js` (100)
- lazy extension packs (never on initial load): `data-vocab-ext.js` (4,500) + `data-vocab-ext2.js` (1,000) + `data-vocab-ext3.js` (600) → 6,600 · `data-patterns-ext.js` (2,700) + `data-patterns-ext2.js` (1,400) → 4,400 · `data-survival-ext.js` (1,760) + `data-survival-ext2.js` (1,000) + `data-survival-ext3.js` (1,000) → 4,000 · `data-regional-ext.js` (300) · `data-connectors-ext.js` (100) · `data-vibe-ext.js` (50) · `data-rizz-ext.js` (70) · `data-textbook-ext.js` (95)
- `assets/` — 3D French-flag Malpopi (WebP 256/512/mascot), favicons, PWA icons, `og-card.png` (1200×630 · 16,000 · v2.1 · `?v=16000`)
- `privacy.html` (10 UI languages) · `manifest.json` · `capacitor.config.json` (`com.onvia.malpopfrench`) · `CNAME` (`fr.malpop.com`) · `robots.txt` · `sitemap.xml`
- `audio/sample/*.mp3` · `qa/sample_mp3_manifest.json` — 390 SAMPLE native French MP3s (190 first-exposure + 200 core-200 · Sulafat · 24 kHz mono 48 kbps · −16 LUFS) + manifest
- `audio/b2_map.json` — 5,570-key mirror of `B2_AUDIO_MAP` → Backblaze B2 `french/audio/b2/<id>.mp3` (Survival 2,750 · Patterns 2,750 · Rizz 70 · fr-FR-DeniseNeural · edge-tts · 1호기 500 + 2호기 1,000 + 3호기 1,000 + 4호기 1,000 + 5호기 1,000 + 6호기 1,000)
- `qa/verify_b2pro500.py` — **☁️ B2 PRO MP3 QA** — 390 local MP3 untouched · B2_AUDIO_MAP 500 keys · b2_map.json mirror · local-first → B2 → TTS · Pro unlock sv-airport-07/08 (1.0x/0.8x/3× loop) · Patterns pt-b-11 · pt-t-11 → B2 · 16,000 kept · overflow 0 (proof → `downloads/fr-b2-500-live-2026-12-30.png`)
- `qa/verify_b2pro1500.py` — **☁️ B2 PRO MP3 QA · 2호기** — 390 local MP3 untouched · B2_AUDIO_MAP 1,500 keys · b2_map.json 1,500 mirror · 1호기 anchors kept + 2호기 anchors → B2 · guest lock sv-airport-12 · local-first → B2 → TTS · 16,000 kept · overflow 0
- `qa/verify_b2pro2570.py` — **☁️ B2 PRO MP3 QA · 3호기** — 390 local MP3 untouched · B2_AUDIO_MAP 2,570 keys (Survival 1,250 · Patterns 1,250 · Rizz 70) · b2_map.json 2,570 mirror · 1호기/2호기 anchors kept + 3호기 anchors (sv-airport-22 · pt-b-32 · pt-t-37 · pt-p-32) → B2 · guest lock sv-airport-22 · local-first → B2 → TTS · 16,000 kept · overflow 0
- `qa/verify_b2pro3570.py` — **☁️ B2 PRO MP3 QA · 4호기** — 390 local MP3 untouched · B2_AUDIO_MAP 3,570 keys (Survival 1,750 · Patterns 1,750 · Rizz 70) · b2_map.json 3,570 mirror · 1호기/2호기/3호기 anchors kept + 4호기 anchors (sv-train-32 · sv-metro-32 · sv3-moving-040 · sv-errands-44 · pt-b-52 · pt-t-57 · pt-p-46 · pt-de-095) → B2 · guest lock sv-train-32 · local-first → B2 → TTS · 16,000 kept · overflow 0
- `qa/verify_b2pro4570.py` — **☁️ B2 PRO MP3 QA · 5호기** — 390 local MP3 untouched · B2_AUDIO_MAP 4,570 keys (Survival 2,250 · Patterns 2,250 · Rizz 70) · b2_map.json 4,570 mirror · 1호기/2호기/3호기/4호기 anchors kept + 5호기 anchors (sv-train-44 · sv-metro-44 · sv3-moving-053 · pt-b-66 · pt-t-71 · pt-p-60 · pt-de-123) → B2 · guest lock sv-train-44 · local-first → B2 → TTS · 16,000 kept · overflow 0
- `qa/verify_b2pro5570.py` — **☁️ B2 PRO MP3 QA · 6호기** — 390 local MP3 untouched · B2_AUDIO_MAP 5,570 keys (Survival 2,750 · Patterns 2,750 · Rizz 70) · b2_map.json 5,570 mirror · 1호기/2호기/3호기/4호기/5호기 anchors kept + 6호기 anchors (sv-train-56 · sv-metro-56 · sv3-sns-062 · pt-b-85 · pt-t-96 · pt-p-74 · pt-so-085 · pt-de-151) → B2 · guest lock sv-train-56 · local-first → B2 → TTS · 16,000 kept · overflow 0
- `qa/verify_16000.py` — **v2.1 · 16,000 QA** — data integrity (41 vocab categories · 19 pattern levels · 51 situations · 10-language meanings · 0 duplicates · 0 banned), lazy loading, Pro lock, 390 MP3 HTTP 200, smart-voice regression, 10-language overflow, console 0, live check + proof screenshot `downloads/malpop-fr-16k-live-2026-12-30.png`
- `qa/verify_core200.py` — **+200 core MP3 QA** — Survival +100 · Patterns +100 → 390 clips HTTP 200 · new Survival/Patterns `<audio>` 1.0x/0.8x/3× loop · ext3 business & optician · ext2 bn level · legacy shared-key mp3 kept · Pro lock · 16,000 data · overflow 0 (proof → `downloads/fr-core200-mp3-live-2026-12-30.png`)
- `qa/verify_sample_mp3.py` — **SAMPLE MP3 QA** — 390 MP3 HTTP 200 · 9-section `<audio>` playback · 1.0x/0.8x/0.75x · 3× loop · Hands-Free · TTS fallback · 16,000 search · Pro lock · overflow 0 (proof → `downloads/fr-sample-mp3-live-2026-12-30.png`)
- `qa/verify_smart_voice.py` — smart voice picker QA (20/20 · clicks the first unmapped `[data-speak]` since SAMPLE texts play MP3-first)
- `qa/verify_13000.py` — previous milestone QA (archived, superseded by `verify_16000.py`)
- `qa/verify_v2.py` · `qa/verify_site.py` — earlier milestones (archived, kept for reference)

## Local run & QA

```bash
python3 -m http.server 8789            # http://127.0.0.1:8789/
python3 qa/verify_16000.py             # v2.1 · 16,000 QA → qa/out/report-16000.txt
python3 qa/verify_16000.py --live      # live QA → qa/out/report-live-16000.txt + proof PNG
python3 qa/verify_core200.py                # +200 core MP3 (Survival 100 · Patterns 100 → 390) QA
python3 qa/verify_sample_mp3.py --local      # SAMPLE MP3 390 + 9-section <audio> + fallback + regression
python3 qa/verify_smart_voice.py             # smart voice picker 20/20 (TTS fallback path)
python3 qa/verify_b2pro500.py                 # ☁️ B2 PRO 500 (french/audio/b2/) QA — 1호기 history (B2 intercepted)
python3 qa/verify_b2pro1500.py                # ☁️ B2 PRO 1,500 (french/audio/b2/) QA · 2호기 — B2 intercepted (0 Class B)
python3 qa/verify_b2pro2570.py                # ☁️ B2 PRO 2,570 (french/audio/b2/) QA · 3호기 history — 2,570-era constants
python3 qa/verify_b2pro3570.py                # ☁️ B2 PRO 3,570 (french/audio/b2/) QA · 4호기 history — 3,570-era constants
python3 qa/verify_b2pro4570.py                # ☁️ B2 PRO 4,570 (french/audio/b2/) QA · 5호기 history — 4,570-era constants
python3 qa/verify_b2pro5570.py                # ☁️ B2 PRO 5,570 (french/audio/b2/) QA · 6호기 — B2 intercepted (0 Class B)
```

Deploy target: GitHub Pages + custom domain `fr.malpop.com` (CNAME included).
