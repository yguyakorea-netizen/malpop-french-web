# MalPop French — fr.malpop.com (v2.0 · 13,000 items)

Real French one pop at a time — a mobile-first, zero-build static web app for **10 learner UI languages**
(`en · ko · ja · zh · es · vi · th · de · id · pt`).

## Tabs (9)

| # | Tab | Items | Notes |
|---|-----|-------|-------|
| 1 | 🔤 Sounds — pronunciation · liaison · nasal vowels | 45 | 5 groups × 9: French R · U/OU · nasal vowels · liaison (연음) · silent letters · 1.0x / 0.8x / 🔁 3x TTS |
| 2 | 📚 Vocab | 6,000 | 500 core words (10 × 50) + 15 themed packs × 300 + 10 new packs × 100 (lazy `data-vocab-ext.js` + `data-vocab-ext2.js`: 🗣️ Slang & verlan · 💥 Onomatopoeia · 🛠️ Tools & DIY · 🧸 Babies & parenting · ⛪ Faith & religion · ⚖️ Law & justice · 🔬 Science & discovery · 🏰 French history · 🎊 Holidays & traditions · 📱 Net, media & news) · 175 SAMPLE / 5,825 PRO · 10-language meanings |
| 3 | 🌡️ Vibe + 💘 Rizz + Vibe Lab Quiz | 100 + 100 | 20 categories × 5 temperature trios (lazy `data-vibe-ext.js`) · 3 rizz vibes × 33–34 (lazy `data-rizz-ext.js`) |
| 4 | 🧩 Core Patterns | 3,000 | 12 levels · 120 SAMPLE / 2,880 PRO · 6,000 examples · 9 new levels (lazy `data-patterns-ext.js`): questions · opinion · storytelling · social · work · feelings · shopping · health · phone |
| 5 | 🧳 Travel Survival | 3,000 | 41 situations — 9 base + 22 × 80 (lazy `data-survival-ext.js`: train · metro · directions · pharmacy · police · bank · phone · outdoors · sights · errands · clothes · doctor · hotel requests · car · airport security · friends · work · school · weather · time · culture · sports) + 10 × 100 (lazy `data-survival-ext2.js`: 🍸 nightlife · 📦 post · 🏠 rent · 💇 salon · 🧾 admin · 🛵 delivery · 🚨 accident · 🏘️ neighbor · 🧸 kids · 🏖️ beach) · 214 SAMPLE / 2,786 PRO · top 🚨 `tel:` bar 112 · 15 · 17 · 18 · 9:16 emergency wallpaper · Klook partner card |
| 6 | 🌍 Paris vs Québec · Belgium · South | 400 | Québec 134 · Belgium 133 · South 133 (lazy `data-regional-ext.js` +300) |
| 7 | 📚 Textbook vs Real | 155 | 12 SAMPLE / 143 PRO (lazy `data-textbook-ext.js` +95) |
| 8 | 🔗 Glue Words | 200 | lazy `data-connectors-100.js` + `data-connectors-ext.js` · connectors · adverbs · fillers · tu↔vous pairs · linking phrases (5 × 40) · easy meaning in 10 languages |
| 9 | 🎮 Survival Quiz | 5 levels × 8 Q | vocabulary → café & shopping → travel & hotel → Paris vs Québec → textbook vs real |

Plus: 🔥 Daily 3-Min Quest + flame calendar (weekly freeze) · 🔁 Review Notebook (SRS 1·3·7·14 days) ·
🎧 Handsfree listening · 🔍 Global search (**13,000** items) · 🎙️ Pro mic voice search · cream `#FBF5EA` light-only theme.

### 🎧 SAMPLE native MP3s (2026-12-30)

**160 clips** in `audio/sample/*.mp3` (`qa/sample_mp3_manifest.json`) voiced by `speech` **Sulafat** (24 kHz mono 48 kbps · loudnorm −16 LUFS · silence trim 20/60 ms) for the first-exposure SAMPLE cards:
Sounds 5 groups × (first 2 heads + example) 15 · Vocab 35 categories × first word 35 · Survival 41 situations × first phrase 41 · Patterns 12 levels × first pattern × 2 examples 24 · Vibe 5 sets × 3 temperatures 15 · Rizz 6 SAMPLE lines 6 · Regional 3 regions × (Paris + regional) 6 · Textbook vs Real 4 × 2 = 8 · Glue Words 5 categories × (word + example) 10.
`app.js` maps the exact card text → MP3 (`SAMPLE_AUDIO_MAP`) and plays `<audio>` first at **1.0x / 0.8x / 0.75x** (`playbackRate`, pitch preserved) on card 🔊, slow 🐢, 3× loop 🔁 and Hands-Free 🎧; unmapped text or a missing/failed clip falls back to the smart-voice Web Speech `fr-FR` TTS (`applyVoice`). QA: `qa/verify_sample_mp3.py` (local / live, 160 MP3 HTTP 200, 9-section `<audio>` clicks, fallback, 13,000 search, Pro lock, overflow 0).

### 13,000 = 45 + 6,000 + 100 + 100 + 3,000 + 3,000 + 400 + 155 + 200

## Files

- `index.html`, `styles.css`, `app.js` — UI + logic (vanilla JS, no CDN, Web Speech API only)
- `data-pron.js` (45) · `data-vocab.js` (500) · `data-vibe.js` (50) · `data-rizz.js` (30) · `data-patterns.js` (300) · `data-survival.js` (240) · `data-regional.js` (100) · `data-textbook.js` (60) · `data-connectors-100.js` (100)
- lazy extension packs (never on initial load): `data-vocab-ext.js` (4,500) + `data-vocab-ext2.js` (1,000) → 6,000 · `data-patterns-ext.js` (2,700) · `data-survival-ext.js` (1,760) + `data-survival-ext2.js` (1,000) → 3,000 · `data-regional-ext.js` (300) · `data-connectors-ext.js` (100) · `data-vibe-ext.js` (50) · `data-rizz-ext.js` (70) · `data-textbook-ext.js` (95)
- `assets/` — 3D French-flag Malpopi (WebP 256/512/mascot), favicons, PWA icons, `og-card.png` (1200×630 · 13,000 · v2.0 · `?v=13000`)
- `privacy.html` (10 UI languages) · `manifest.json` · `capacitor.config.json` (`com.onvia.malpopfrench`) · `CNAME` (`fr.malpop.com`) · `robots.txt` · `sitemap.xml`
- `audio/sample/*.mp3` · `qa/sample_mp3_manifest.json` — 160 SAMPLE native French MP3s (Sulafat · 24 kHz mono 48 kbps · −16 LUFS) + manifest
- `qa/verify_sample_mp3.py` — **SAMPLE MP3 QA** — 160 MP3 HTTP 200 · 9-section `<audio>` playback · 1.0x/0.8x/0.75x · 3× loop · Hands-Free · TTS fallback · 13,000 search · Pro lock · overflow 0 (proof → `downloads/fr-sample-mp3-live-2026-12-30.png`)
- `qa/verify_smart_voice.py` — smart voice picker QA (20/20 · clicks the first unmapped `[data-speak]` since SAMPLE texts play MP3-first)
- `qa/verify_13000.py` — self-contained Playwright QA for v2.0 · 13,000 (390×844 + 1280×900, 13,000-item integrity, 10-language translations, lazy loading, Pro lock on the new packs, live check)
- `qa/verify_v2.py` — previous milestone QA (archived, superseded by `verify_13000.py`)
- `qa/verify_site.py` — v1.0 QA archived (kept for reference)

## Local run & QA

```bash
python3 -m http.server 8789            # http://127.0.0.1:8789/
python3 qa/verify_sample_mp3.py --local      # SAMPLE MP3 160 + 9-section <audio> + fallback + regression
python3 qa/verify_sample_mp3.py              # same against https://fr.malpop.com/ + live proof screenshot
python3 qa/verify_smart_voice.py             # smart voice picker 20/20 (TTS fallback path)
python3 qa/verify_13000.py             # v2.0 · 13,000 QA → qa/out/report-13000.txt
python3 qa/verify_13000.py --live      # live QA → qa/out/report-live-13000.txt
```

Deploy target: GitHub Pages + custom domain `fr.malpop.com` (CNAME included).
