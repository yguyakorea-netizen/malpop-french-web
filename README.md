# MalPop French — fr.malpop.com (v2.0 · 11,000 items)

Real French one pop at a time — a mobile-first, zero-build static web app for **10 learner UI languages**
(`en · ko · ja · zh · es · vi · th · de · id · pt`).

## Tabs (9)

| # | Tab | Items | Notes |
|---|-----|-------|-------|
| 1 | 🔤 Sounds — pronunciation · liaison · nasal vowels | 45 | 5 groups × 9: French R · U/OU · nasal vowels · liaison (연음) · silent letters · 1.0x / 0.8x / 🔁 3x TTS |
| 2 | 📚 Vocab | 5,000 | 500 core words (10 × 50) + 15 themed packs × 300 (lazy `data-vocab-ext.js`) · 125 SAMPLE / 4,875 PRO · 10-language meanings |
| 3 | 🌡️ Vibe + 💘 Rizz + Vibe Lab Quiz | 100 + 100 | 20 categories × 5 temperature trios (lazy `data-vibe-ext.js`) · 3 rizz vibes × 33–34 (lazy `data-rizz-ext.js`) |
| 4 | 🧩 Core Patterns | 3,000 | 12 levels · 120 SAMPLE / 2,880 PRO · 6,000 examples · 9 new levels (lazy `data-patterns-ext.js`): questions · opinion · storytelling · social · work · feelings · shopping · health · phone |
| 5 | 🧳 Travel Survival | 2,000 | 31 situations — 9 base + 22 new × 80 (lazy `data-survival-ext.js`: train · metro · directions · pharmacy · police · bank · phone · outdoors · sights · errands · clothes · doctor · hotel requests · car · airport security · friends · work · school · weather · time · culture · sports) · top 🚨 `tel:` bar 112 · 15 · 17 · 18 · 9:16 emergency wallpaper · Klook partner card |
| 6 | 🌍 Paris vs Québec · Belgium · South | 400 | Québec 134 · Belgium 133 · South 133 (lazy `data-regional-ext.js` +300) |
| 7 | 📚 Textbook vs Real | 155 | 12 SAMPLE / 143 PRO (lazy `data-textbook-ext.js` +95) |
| 8 | 🔗 Glue Words | 200 | lazy `data-connectors-100.js` + `data-connectors-ext.js` · connectors · adverbs · fillers · tu↔vous pairs · linking phrases (5 × 40) · easy meaning in 10 languages |
| 9 | 🎮 Survival Quiz | 5 levels × 8 Q | vocabulary → café & shopping → travel & hotel → Paris vs Québec → textbook vs real |

Plus: 🔥 Daily 3-Min Quest + flame calendar (weekly freeze) · 🔁 Review Notebook (SRS 1·3·7·14 days) ·
🎧 Handsfree listening · 🔍 Global search (**11,000** items) · 🎙️ Pro mic voice search · cream `#FBF5EA` light-only theme.

### 11,000 = 45 + 5,000 + 100 + 100 + 3,000 + 2,000 + 400 + 155 + 200

## Files

- `index.html`, `styles.css`, `app.js` — UI + logic (vanilla JS, no CDN, Web Speech API only)
- `data-pron.js` (45) · `data-vocab.js` (500) · `data-vibe.js` (50) · `data-rizz.js` (30) · `data-patterns.js` (300) · `data-survival.js` (240) · `data-regional.js` (100) · `data-textbook.js` (60) · `data-connectors-100.js` (100)
- lazy extension packs (never on initial load): `data-vocab-ext.js` (4,500) · `data-patterns-ext.js` (2,700) · `data-survival-ext.js` (1,760) · `data-regional-ext.js` (300) · `data-connectors-ext.js` (100) · `data-vibe-ext.js` (50) · `data-rizz-ext.js` (70) · `data-textbook-ext.js` (95)
- `assets/` — 3D French-flag Malpopi (WebP 256/512/mascot), favicons, PWA icons, `og-card.png` (1200×630 · 11,000 · v2.0)
- `privacy.html` (10 UI languages) · `manifest.json` · `capacitor.config.json` (`com.onvia.malpopfrench`) · `CNAME` (`fr.malpop.com`) · `robots.txt` · `sitemap.xml`
- `qa/verify_v2.py` — self-contained Playwright QA for v2.0 (390×844 + 1280×900, 11,000-item integrity, 10-language translations, lazy loading, live check)
- `qa/verify_site.py` — v1.0 QA archived (kept for reference)

## Local run & QA

```bash
python3 -m http.server 8789            # http://127.0.0.1:8789/
python3 qa/verify_v2.py                # v2.0 QA → qa/out/report-v2.txt
python3 qa/verify_v2.py --live         # live QA → qa/out/report-live-v2.txt
```

Deploy target: GitHub Pages + custom domain `fr.malpop.com` (CNAME included).
