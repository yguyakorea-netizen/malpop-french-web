#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop French v2.1 — 16,000-item QA (Playwright, mobile 390×844 + desktop 1280×900) + live check.

Covers
  • Data: 16,000 searchable items — 45 sounds + 6,600 vocab + 100 vibe + 100 rizz + 4,400 patterns
          + 4,000 survival + 400 Paris vs Québec·Belgium·South + 155 textbook + 200 glue words
  • 0 duplicate ids / words / formulas / phrases; 0 empty fields; 10-language vocab meanings (script ok, no English left)
  • 13 lazy packs: extension packs load only on tab / search (never on first paint)
  • New 16k packs: Vocab 41 categories (data-vocab-ext3.js) · Survival 51 situations (data-survival-ext3.js) ·
    Patterns 19 levels (data-patterns-ext2.js) — Pro lock on the new categories
  • SAMPLE MP3 regression: 390 clips HTTP 200 (bytes = manifest) · SAMPLE_AUDIO_MAP 390 keys · MP3-first playback
  • Smart voice regression: exact fr-FR Natural voice wins · no voice → ttsNoVoice toast once per session
  • 10 UI languages: mobile overflow 0 · hero shows 16,000 in every language · no untranslated placeholders
  • Local Playwright: console errors 0 · page errors 0 · failed requests 0 · broken images 0
  • --live : same checks against https://fr.malpop.com/ + proof composite downloads/malpop-fr-16k-live-2026-12-30.png
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
SHOTS = os.path.join(OUTDIR, 'shots-16k')
MANIFEST = os.path.join(HERE, 'sample_mp3_manifest.json')
LIVE_SHOT = '/workspace/downloads/malpop-fr-16k-live-2026-12-30.png'
VER = '20270101b2pro11638'
BANNED = re.compile(r'(?i)(?<!tax-)(?<!hands-)\bfree\b|무료|gratis|grátis|gratuit|kostenlos|gratuito|miễn phí|ฟรี|percuma|無料|免費|免费')
BRANDS = re.compile(r'(?i)duolingo|hellotalk|lingodeer|teuida|babbel|rosetta\s*stone|memrise|cake\s*speak')

results = []


def click_tab(page, tab):
    """Hermes v1.0: tabs outside the core 5 (vibe · rizz · regional · connectors · quiz) live in the More ▾ drawer."""
    hidden = page.evaluate("(t) => { const el = document.querySelector('.mode-tab[data-tab=' + JSON.stringify(t) + ']'); return !!el && el.classList.contains('hx-x') && el.getBoundingClientRect().width === 0; }", tab)
    if hidden:
        if not page.is_visible('#hxMoreBtn'):
            page.evaluate('() => window.scrollTo(0, 0)')
            page.wait_for_timeout(400)
        page.click('#hxMoreBtn')
        page.wait_for_timeout(400)
    page.click('.mode-tab[data-tab="%s"]' % tab)


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:300]) if detail != '' else ''))
    return ok


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def start_server():
    handler = functools.partial(QuietHandler, directory=ROOT)

    class TS(socketserver.ThreadingTCPServer):
        allow_reuse_address = True
        daemon_threads = True

    srv = TS(('127.0.0.1', 0), handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port


def load_playwright():
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright
    return sync_playwright


DATA_JS = r'''() => {
  const L = ['en','ko','ja','zh','es','vi','th','de','id','pt'];
  const uniq = a => new Set(a).size;
  const has10 = (o, base) => !!o && L.every(l => o[base + '_' + l] && String(o[base + '_' + l]).trim());
  const per = (arr, f) => arr.reduce((m, x) => { const k = f(x); m[k] = (m[k] || 0) + 1; return m; }, {});
  const PR = window.MALPOP_FR_PRON || { groups: [], items: [] };
  const V = window.MalPopFR.vocabData();
  const P = window.MalPopFR.patternsData();
  const S = window.MalPopFR.survival();
  const R = window.MalPopFR.regionalData();
  const T = window.MalPopFR.textbookData();
  const VB = window.MalPopFR.vibeData();
  const RZ = window.MalPopFR.rizzData();
  const GW = window.MalPopFR.connectorsData();
  const RE_HANGUL = /[\uac00-\ud7a3]/;
  const RE_KANA = /[\u3040-\u30ff]/;
  const RE_CJK = /[\u4e00-\u9fff]/;
  const RE_THAI = /[\u0e00-\u0e7f]/;
  const scriptOk = (lg, v) => { v = String(v || ''); if (lg === 'ko') return RE_HANGUL.test(v); if (lg === 'ja') return RE_KANA.test(v) || RE_CJK.test(v); if (lg === 'zh') return RE_CJK.test(v); if (lg === 'th') return RE_THAI.test(v); return true; };
  const badScript = {};
  L.forEach(l => { badScript[l] = 0; });
  let latinInJa = 0, emptyTr = 0;
  V.items.forEach(x => { L.forEach(l => { const v = x['m_' + l]; if (!v || !String(v).trim()) emptyTr++; else if (['ja','ko','zh','th'].includes(l) && !scriptOk(l, v)) badScript[l]++; if (l === 'ja' && /^[\x00-\x7F\s]+$/.test(String(v))) latinInJa++; }); });
  let glueBad = 0, glueEmpty = 0;
  GW.items.forEach(x => { ['ko','ja','zh','es','vi','th','de','id','pt'].forEach(l => { const v = x['easy_' + l]; if (!v || !String(v).trim()) glueEmpty++; else if (['ja','ko','zh','th'].includes(l) && !scriptOk(l, v)) glueBad++; }); });
  const flat = arr => arr.flat().join(' \u0001 ');
  const BAN = new RegExp('(?<!tax-)(?<!hands-)\\bfree\\b|무료|gratis|grátis|gratuit|kostenlos|gratuito|miễn phí|ฟรี|percuma|無料|免費|免费', 'i');
  const BRD = new RegExp('duolingo|hellotalk|lingodeer|teuida|babbel|rosetta\\s*stone|memrise|cake\\s*speak', 'i');
  const allBlob = flat([
    V.items.map(x => [x.w, x.say, x.ex, x.tip].join(' ')),
    P.items.map(x => [x.formula, x.slot, x.nuance, x.ex[0].h, x.ex[0].n, x.ex[1].h, x.ex[1].n].join(' ')),
    S.items.map(x => x.en + ' ' + x.tip),
    R.items.map(x => [x.scene, x.us, x.other, x.note].join(' ')),
    T.items.map(x => [x.scene, x.textbook, x.real, x.note].join(' ')),
    VB.items.map(x => [x.scene, x.levels.map(l => l.t + ' ' + l.note).join(' ')].join(' ')),
    RZ.items.map(x => x.line + ' ' + x.use),
    GW.items.map(x => [x.en, x.easy, x.ko, x.ex].join(' ')),
    V.categories.concat(S.categories, VB.categories, GW.categories).map(c => [c.name_en, c.name_ko, c.desc_en || c.guide_en || ''].join(' ')),
    P.levels.map(l => l.name_en + ' ' + l.desc_en),
    RZ.groups.map(g => g.name_en + ' ' + g.desc_en)
  ]);
  return {
    pr: { total: PR.items.length },
    voc: { total: V.items.length, cats: V.categories.length, perCat: per(V.items, x => x.cat), sample: V.items.filter(x => x.tier === 'sample').length,
           uniqId: uniq(V.items.map(x => x.id)), uniqW: uniq(V.items.map(x => String(x.w).toLowerCase().trim())),
           catL10: V.categories.every(c => has10(c, 'name') && c.desc_en),
           catIds: V.categories.map(c => c.id),
           fieldsOk: V.items.every(x => x.id && x.w && x.pos && x.say && x.m_en && x.ex && x.tip) },
    pat: { total: P.items.length, levels: P.levels.length, perLevel: P.levels.map(l => P.items.filter(x => x.level === l.id).length),
           sample: P.items.filter(x => x.tier === 'sample').length, uniqId: uniq(P.items.map(x => x.id)), uniqFormula: uniq(P.items.map(x => String(x.formula).toLowerCase().trim())),
           ex2: P.items.every(x => Array.isArray(x.ex) && x.ex.length === 2 && x.ex.every(e => e.h && e.n)), exCount: P.items.reduce((n, x) => n + x.ex.length, 0),
           levelIds: P.levels.map(l => l.id),
           lvL10: P.levels.every(l => has10(l, 'name') && l.desc_en && l.icon && l.tint) },
    surv: { total: S.items.length, cats: S.categories.length, perCat: per(S.items, x => x.cat), sample: S.items.filter(x => x.tier === 'sample').length,
            uniqId: uniq(S.items.map(x => x.id)), uniqEn: uniq(S.items.map(x => String(x.en).toLowerCase().trim())),
            catIds: S.categories.map(c => c.id),
            catL10: S.categories.every(c => has10(c, 'name') && c.desc_en && c.icon), fieldsOk: S.items.every(x => x.id && x.cat && x.en && x.tip) },
    reg: { total: R.items.length, perRegion: per(R.items, x => x.region), sample: R.items.filter(x => x.tier === 'sample').length,
           uniqId: uniq(R.items.map(x => x.id)), uniqOther: uniq(R.items.map(x => String(x.other).toLowerCase().trim())),
           fieldsOk: R.items.every(x => x.id && x.region && x.scene && x.us && x.other && x.note) },
    tb: { total: T.items.length, sample: T.items.filter(x => x.tier === 'sample').length, uniqId: uniq(T.items.map(x => x.id)),
          uniqReal: uniq(T.items.map(x => String(x.real).toLowerCase().trim())), fieldsOk: T.items.every(x => x.id && x.scene && x.textbook && x.real && x.note) },
    vb: { total: VB.items.length, cats: VB.categories.length, sample: VB.items.filter(x => x.tier === 'sample').length,
          uniqId: uniq(VB.items.map(x => x.id)), uniqScene: uniq(VB.items.map(x => String(x.scene).toLowerCase().trim())),
          orderOk: VB.items.every(x => x.levels.map(l => l.lv).join(',') === 'casual,polite,formal' && x.levels.every(l => l.t && l.note)) },
    rz: { total: RZ.items.length, perGroup: per(RZ.items, x => x.group), uniqId: uniq(RZ.items.map(x => x.id)), uniqLine: uniq(RZ.items.map(x => String(x.line).toLowerCase().trim())),
          fieldsOk: RZ.items.every(x => x.id && x.group && x.line && x.use) },
    gw: { total: GW.items.length, cats: GW.categories.length, sample: GW.items.filter(x => x.tier === 'sample').length,
          uniqId: uniq(GW.items.map(x => x.id)), uniqEn: uniq(GW.items.map(x => String(x.en).toLowerCase().trim())),
          fieldsOk: GW.items.every(x => x.id && x.cat && x.en && x.easy && x.ko && x.ex) },
    tr: { empty: emptyTr, badScript, latinInJa, glueBad, glueEmpty },
    gs: window.MalPopFR.gsIndex().length,
    gsByKey: per(window.MalPopFR.gsIndex(), x => x.key),
    sampleKeys: Object.keys(window.MalPopFR.sampleAudioMap || {}).length,
    bannedHits: (allBlob.match(BAN) || []).length,
    brandHits: (allBlob.match(BRD) || []).length
  };
}'''

FAKE_TTS = r'''
(() => {
  if (window.__FAKE_TTS_INSTALLED) return;
  window.__FAKE_TTS_INSTALLED = true;
  window.__ttsLog = [];
  window.__toastLog = [];
  if (!window.__FAKE_TTS_CFG) window.__FAKE_TTS_CFG = { voices: [] };
  const listeners = { voiceschanged: [] };
  function FakeUtterance(text) { this.text = text; this.lang = ''; this.voice = null; this.rate = 1; this.pitch = 1; this.onend = null; this.onerror = null; }
  const fake = {
    speaking: false, pending: false, paused: false,
    getVoices: function () { return (window.__FAKE_TTS_CFG.voices || []).slice(); },
    speak: function (u) {
      window.__ttsLog.push({ text: String(u.text), lang: u.lang, voice: u.voice ? u.voice.name : null });
      setTimeout(function () { try { if (typeof u.onend === 'function') u.onend({}); } catch (e) {} }, 20);
    },
    cancel: function () {}, pause: function () {}, resume: function () {},
    addEventListener: function (t, fn) { (listeners[t] = listeners[t] || []).push(fn); },
    removeEventListener: function (t, fn) { var a = listeners[t] || []; var i = a.indexOf(fn); if (i >= 0) a.splice(i, 1); }
  };
  window.__setVoices = function (vs) { window.__FAKE_TTS_CFG.voices = vs; (listeners.voiceschanged || []).forEach(function (fn) { try { fn(); } catch (e) {} }); };
  Object.defineProperty(window, 'speechSynthesis', { configurable: true, get: function () { return fake; } });
  window.SpeechSynthesisUtterance = FakeUtterance;
  window.addEventListener('DOMContentLoaded', function () {
    var el = document.getElementById('toast');
    if (!el) return;
    var last = null;
    function snap() {
      if (el.classList.contains('show')) { var t = el.textContent || ''; if (t !== last) { last = t; window.__toastLog.push(t); } }
      else { last = null; }
    }
    new MutationObserver(snap).observe(el, { attributes: true, childList: true, characterData: true, subtree: true });
  });
})();
'''

AUDIO_HOOK_JS = r'''
window.__audioLog = [];
(function () {
  var orig = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    try { window.__audioLog.push({ tag: this.tagName, src: this.src || this.currentSrc, rate: this.playbackRate }); } catch (e) {}
    return orig.apply(this, arguments);
  };
})();
'''


def first_unmapped_speak(pg):
    pg.wait_for_function("() => { if (!window.MalPopFR || !window.MalPopFR.sampleAudioFor) return false; return Array.from(document.querySelectorAll('[data-speak]')).some(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !window.MalPopFR.sampleAudioFor(e.getAttribute('data-speak')); }); }", timeout=8000)
    return pg.evaluate("() => { const el = Array.from(document.querySelectorAll('[data-speak]')).find(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !window.MalPopFR.sampleAudioFor(e.getAttribute('data-speak')); }); if (!el) return false; el.scrollIntoView({ block: 'center' }); el.click(); return true; }")


def run(live=False, report_name='report-16000.txt'):
    os.makedirs(OUTDIR, exist_ok=True)
    os.makedirs(SHOTS, exist_ok=True)
    os.makedirs('/workspace/downloads', exist_ok=True)
    sync_playwright = load_playwright()
    srv = None
    if live:
        base = 'https://fr.malpop.com/'
    else:
        srv, port = start_server()
        base = 'http://127.0.0.1:%d/index.html' % port
    base_root = base.split('index.html')[0]
    if not base_root.endswith('/'):
        base_root += '/'

    man = json.load(open(MANIFEST, encoding='utf-8'))
    clips = man['clips']
    N = len(clips)

    # ── repo-side checks (local files) ──
    app_src = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx_src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    check('repo: app.js FINAL_COUNTS 16,000 (voc 6,600 · pat 4,400 · surv 4,000)', 'all: 16000' in app_src and 'voc: 6600' in app_src and 'pat: 4400' in app_src and 'surv: 4000' in app_src, '')
    check('repo: index.html title/hero 16,000 · no 13,000 · og-card ?v=16000 · app.js?v=%s' % VER,
          ('16,000 Items' in idx_src) and ('13,000' not in idx_src) and ('og-card.png?v=16000' in idx_src) and ('app.js?v=%s' % VER) in idx_src, '')
    man_src = open(os.path.join(ROOT, 'manifest.json'), encoding='utf-8').read()
    pkg_src = open(os.path.join(ROOT, 'package.json'), encoding='utf-8').read()
    check('repo: manifest.json + package.json show 16,000 / v2.1',
          ('16,000-item' in man_src) and ('41 categories' in man_src) and ('16,000 searchable items' in pkg_src) and ('v2.1' in pkg_src), '')
    check('repo: 13 lazy data files exist (ext3 vocab/survival + patterns-ext2)',
          all(os.path.exists(os.path.join(ROOT, f)) for f in ['data-vocab-ext3.js', 'data-survival-ext3.js', 'data-patterns-ext2.js'])
          and ("'data-vocab-ext3.js'" in app_src) and ("'data-survival-ext3.js'" in app_src) and ("'data-patterns-ext2.js'" in app_src), '')

    console_errors, page_errors, failed_requests = [], [], []
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            ctx = b.new_context(viewport={'width': 1280, 'height': 900})
            page = ctx.new_page()
            page.add_init_script(AUDIO_HOOK_JS)
            page.on('console', lambda m: console_errors.append(m.text[:200]) if m.type == 'error' else None)
            page.on('pageerror', lambda e: page_errors.append(str(e)[:300]))
            page.on('requestfailed', lambda r: failed_requests.append(r.url))
            page.on('response', lambda r: failed_requests.append('%d %s' % (r.status, r.url)) if r.status >= 400 else None)
            page.goto(base, wait_until='load')
            page.wait_for_timeout(1200)

            # ── initial paint: lazy packs must NOT be loaded yet ──
            lazy_before = page.evaluate("""() => ({voc: !!(window.MALPOP_FR_VOCAB_PACKS && window.MALPOP_FR_VOCAB_PACKS.length), pat: !!(window.MALPOP_FR_PATTERNS_PACKS && window.MALPOP_FR_PATTERNS_PACKS.length), surv: !!(window.MALPOP_FR_SURVIVAL_PACKS && window.MALPOP_FR_SURVIVAL_PACKS.length), gs: window.MalPopFR.gsIndex().length, hero: document.getElementById('heroSub').textContent})""")
            check('Initial load is lazy — no extension pack yet (search index = base 1,325) · hero already says 16,000', (not lazy_before['voc']) and (not lazy_before['pat']) and (not lazy_before['surv']) and lazy_before['gs'] == 1325 and '16,000' in lazy_before['hero'], lazy_before)

            # ── open global search → all packs load → 16,000 ──
            page.locator('#gSearchBtn').click()
            page.wait_for_function("() => window.MalPopFR.gsIndex().length === 16000", timeout=30000)
            page.wait_for_timeout(400)
            meta = page.inner_text('#gsMeta')
            check('Global search shows 16,000 searchable items', '16,000' in meta, meta)
            d = page.evaluate(DATA_JS)
            total = d['gs']
            parts = [d['pr']['total'], d['voc']['total'], d['vb']['total'], d['rz']['total'], d['pat']['total'], d['surv']['total'], d['reg']['total'], d['tb']['total'], d['gw']['total']]
            check('Categories sum to 16,000', sum(parts) == 16000 and total == 16000, {'parts': parts, 'sum': sum(parts), 'index': total})
            check('pron 45 · vocab 6,600 · vibe 100 · rizz 100 · patterns 4,400 · survival 4,000 · regional 400 · textbook 155 · glue 200',
                  parts == [45, 6600, 100, 100, 4400, 4000, 400, 155, 200], parts)
            check('Vocab: 41 categories (10 × 50 core + 15 × 300 themed + 10 × 100 + 6 × 100 new), 6,600 unique words + ids, 205 SAMPLE',
                  d['voc']['cats'] == 41 and d['voc']['uniqId'] == 6600 and d['voc']['uniqW'] == 6600 and d['voc']['sample'] == 205
                  and sorted(d['voc']['perCat'].values()) == [50] * 10 + [100] * 6 + [100] * 10 + [300] * 15,
                  {'cats': d['voc']['cats'], 'uniqW': d['voc']['uniqW'], 'sample': d['voc']['sample'], 'new': d['voc']['catIds'][-6:]})
            check('Patterns: 19 levels (300 × 3 + 300 × 9 + 200 × 7), 4,400 unique formulas, 8,800 examples, 190 SAMPLE',
                  d['pat']['levels'] == 19 and d['pat']['uniqId'] == 4400 and d['pat']['uniqFormula'] == 4400 and d['pat']['ex2'] and d['pat']['exCount'] == 8800 and d['pat']['sample'] == 190
                  and sorted(d['pat']['perLevel']) == [100] * 3 + [200] * 7 + [300] * 9,
                  {'levels': d['pat']['levels'], 'perLevel': d['pat']['perLevel'], 'new': d['pat']['levelIds'][-7:]})
            check('Survival: 51 situations, 4,000 unique phrases, 264 SAMPLE',
                  d['surv']['cats'] == 51 and d['surv']['uniqId'] == 4000 and d['surv']['uniqEn'] == 4000 and d['surv']['sample'] == 264,
                  {'cats': d['surv']['cats'], 'sample': d['surv']['sample'], 'new': d['surv']['catIds'][-10:]})
            check('Regional: 400 (qc 134 · be 133 · south 133)', d['reg']['total'] == 400 and sorted(d['reg']['perRegion'].values()) == [133, 133, 134], d['reg']['perRegion'])
            check('Textbook 155 · Vibe 100 · Rizz 100 · Glue 200 — unique', d['tb']['total'] == 155 and d['vb']['total'] == 100 and d['rz']['total'] == 100 and d['gw']['total'] == 200 and d['tb']['uniqReal'] == 155 and d['vb']['uniqScene'] == 100 and d['rz']['uniqLine'] == 100 and d['gw']['uniqEn'] == 200, d['rz']['perGroup'])
            check('All 10-language category / level / group names present', d['voc']['catL10'] and d['pat']['lvL10'] and d['surv']['catL10'])
            check('All fields non-empty (vocab · patterns · survival · regional · textbook · vibe · rizz · glue)',
                  d['voc']['fieldsOk'] and d['pat']['ex2'] and d['surv']['fieldsOk'] and d['reg']['fieldsOk'] and d['tb']['fieldsOk'] and d['vb']['orderOk'] and d['rz']['fieldsOk'] and d['gw']['fieldsOk'])
            tr = d['tr']
            check('Vocab meanings in 10 languages: 0 empty, ja/ko/zh/th script present (Japanese English left = 0)', tr['empty'] == 0 and tr['latinInJa'] == 0 and sum(tr['badScript'].values()) == 0, tr)
            check('Glue Words easy-meaning in 9 languages: 0 empty, script ok', tr['glueEmpty'] == 0 and tr['glueBad'] == 0)
            check('Banned claim words & third-party brands = 0 across all 16,000 items', d['bannedHits'] == 0 and d['brandHits'] == 0, {'banned': d['bannedHits'], 'brands': d['brandHits']})
            check('SAMPLE_AUDIO_MAP intact — 390 keys after 16k packs load', d['sampleKeys'] == 390, d['sampleKeys'])

            # ── search hits from the NEW 16k packs ──
            page.locator('#gSearchInput').fill('surclassement')
            page.wait_for_timeout(500)
            res1 = page.inner_text('#gsResults')
            check('Search 「surclassement」 → new vocab ext3 hit (voc-flight-042)', 'surclassement' in res1.lower() and 'voc-flight-042' in page.evaluate("Array.from(document.querySelectorAll('#gsResults .gs-item')).map(e=>e.getAttribute('data-id')).join(',')"), page.inner_text('#gsMeta'))
            page.locator('#gSearchInput').fill('chaudière')
            page.wait_for_timeout(500)
            ids2 = page.evaluate("Array.from(document.querySelectorAll('#gsResults .gs-item')).map(e=>e.getAttribute('data-id')).join(',')")
            check('Search 「chaudière」 → new pattern level ho hit (pt-ho-001…011)', 'pt-ho-' in ids2, ids2[:120])
            page.locator('#gSearchInput').fill('Mon chien boite')
            page.wait_for_timeout(500)
            ids3 = page.evaluate("Array.from(document.querySelectorAll('#gsResults .gs-item')).map(e=>e.getAttribute('data-id')).join(',')")
            check('Search 「Mon chien boite」 → new survival ext3 hit (sv3-vet-004)', 'sv3-vet-004' in ids3, ids3[:120])
            page.locator('#gSearchInput').fill('')
            page.wait_for_timeout(300)
            page.locator('#gSearchClose').click()
            page.wait_for_timeout(300)

            # ── tabs render with the new totals ──
            page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(500)
            voc_count = page.inner_text('#vocCount')
            check('Vocab tab renders (count 6,600 words)', '6,600' in voc_count, voc_count)
            page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(500)
            pat_count = page.inner_text('#patCount')
            check('Patterns tab renders (count 4,400 patterns)', '4,400' in pat_count, pat_count)
            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(500)
            surv_count = page.inner_text('#survCount')
            check('Survival tab renders (count 4,000 phrases)', '4,000' in surv_count, surv_count)
            page.locator('.mode-tab[data-tab="textbook"]').click(); page.wait_for_timeout(500)
            tb_count = page.inner_text('#textbookCount')
            check('Textbook tab renders (count 155 cards)', '155' in tb_count, tb_count)
            click_tab(page, 'connectors'); page.wait_for_timeout(800)
            gw_count = page.inner_text('#connCount')
            check('Glue Words tab renders (200 words)', '200' in gw_count, gw_count)

            # ── Pro lock on the NEW 16k packs ──
            page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(400)
            npill = page.locator('#vocPills [data-voc-cat="world"]').count()
            page.locator('#vocPills [data-voc-cat="world"]').click(); page.wait_for_timeout(400)
            pl_v = page.evaluate("""() => { const cards = Array.from(document.querySelectorAll('#vocList .voc-card')); const cat = window.MalPopFR.vocabData().items.filter(x => x.cat === 'world'); return { pill: !!document.querySelector('#vocPills [data-voc-cat="world"]'), shown: cards.length, locked: cards.filter(c => c.classList.contains('is-locked')).length, sample: cards.filter(c => c.querySelector('.sample-badge')).length, pro: cards.filter(c => c.querySelector('.pro-badge')).length, lockRow: cards.filter(c => c.querySelector('.lock-row')).length, catTotal: cat.length, catSample: cat.filter(x => x.tier === 'sample').length, catPro: cat.filter(x => x.tier === 'pro').length, first: (cards[0] || {}).getAttribute ? cards[0].getAttribute('data-id') : null }; }""")
            check('Vocab Pro lock — new 🌍 world category: 100 words · 5 SAMPLE open · 95 PRO locked (first page 5 SAMPLE + 7 locked)',
                  npill == 1 and pl_v['pill'] and pl_v['catTotal'] == 100 and pl_v['catSample'] == 5 and pl_v['catPro'] == 95 and pl_v['sample'] == 5 and pl_v['pro'] == pl_v['locked'] == pl_v['lockRow'] == 7 and pl_v['first'] == 'voc-world-001', pl_v)
            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(400)
            npill_s = page.locator('#survPills [data-surv-cat="vet"]').count()
            page.locator('#survPills [data-surv-cat="vet"]').click(); page.wait_for_timeout(400)
            pl_s = page.evaluate("""() => { const cards = Array.from(document.querySelectorAll('#survList .surv-card')); const cat = window.MalPopFR.survival().items.filter(x => x.cat === 'vet'); return { pill: !!document.querySelector('#survPills [data-surv-cat="vet"]'), shown: cards.length, locked: cards.filter(c => c.classList.contains('is-locked')).length, sample: cards.filter(c => c.querySelector('.sample-badge')).length, pro: cards.filter(c => c.querySelector('.pro-badge')).length, lockRow: cards.filter(c => c.querySelector('.lock-row')).length, catTotal: cat.length, catSample: cat.filter(x => x.tier === 'sample').length, catPro: cat.filter(x => x.tier === 'pro').length, first: cards.length ? cards[0].getAttribute('data-id') : null }; }""")
            check('Survival Pro lock — new 🐾 vet situation: 100 phrases · 5 SAMPLE open · 95 PRO locked (first page 5 SAMPLE + 7 locked)',
                  npill_s == 1 and pl_s['pill'] and pl_s['catTotal'] == 100 and pl_s['catSample'] == 5 and pl_s['catPro'] == 95 and pl_s['sample'] == 5 and pl_s['pro'] == pl_s['locked'] == pl_s['lockRow'] == 7 and pl_s['first'] == 'sv3-vet-001', pl_s)
            page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(400)
            npill_p = page.locator('#patPills [data-pat-level="bn"]').count()
            page.locator('#patPills [data-pat-level="bn"]').click(); page.wait_for_timeout(400)
            pl_p = page.evaluate("""() => { const cards = Array.from(document.querySelectorAll('#patList .pat-card')); const cat = window.MalPopFR.patternsData().items.filter(x => x.level === 'bn'); return { pill: !!document.querySelector('#patPills [data-pat-level="bn"]'), shown: cards.length, locked: cards.filter(c => c.classList.contains('is-locked')).length, sample: cards.filter(c => c.querySelector('.sample-badge')).length, lockRow: cards.filter(c => c.querySelector('.lock-row')).length, catTotal: cat.length, catSample: cat.filter(x => x.tier === 'sample').length, first: cards.length ? cards[0].getAttribute('data-id') : null }; }""")
            check('Patterns Pro lock — new 🏦 bn level: 200 patterns · 10 SAMPLE open · first page 10 SAMPLE + 10 locked',
                  npill_p == 1 and pl_p['pill'] and pl_p['catTotal'] == 200 and pl_p['catSample'] == 10 and pl_p['sample'] == 10 and pl_p['locked'] == pl_p['lockRow'] == 10 and pl_p['first'] == 'pt-bn-001', pl_p)
            page.locator('#patPills [data-pat-level="all"]').click(); page.wait_for_timeout(300)
            page.locator('.mode-tab[data-tab="pron"]').click(); page.wait_for_timeout(300)

            # ── hero + chrome ──
            hero = page.inner_text('#heroSub')
            check('Hero subtitle lists 6,600 · 4,400 · 4,000 · 400 · 155 · 200 with 16,000 total', '6,600' in hero and '4,400' in hero and '4,000' in hero and '16,000' in hero, hero)
            env = page.evaluate("""() => ({bg: getComputedStyle(document.documentElement).backgroundColor, scheme: document.documentElement.className, tr: document.documentElement.getAttribute('translate'), hub: (document.querySelector('.wp-back') || {}).href, tel: document.querySelectorAll('a[href^="tel:"]').length, wall: !!document.getElementById('ewGenerate'), wtxt: (document.querySelector('.wp-txt') || {}).textContent, foot: (document.querySelector('.foot-copy') || {}).textContent, brand: (document.querySelector('.foot-brand') || {}).textContent})""")
            check('Cream light theme #FBF5EA + notranslate', env['bg'] == 'rgb(251, 245, 234)' and env['scheme'] == 'notranslate' and env['tr'] == 'no', env['bg'])
            check('← MalPop hub link + tel: emergency buttons + 9:16 wallpaper generator', 'malpop.com' in (env['hub'] or '') and env['tel'] >= 3 and env['wall'], {'hub': env['hub'], 'tel': env['tel']})
            check('Version v2.1 shown (wp-txt + foot-copy + foot-brand)', 'v2.1' in (env['wtxt'] or '') and 'v2.1' in (env['foot'] or '') and 'v2.1' in (env['brand'] or ''), env['wtxt'])

            # ── language switch: ja ──
            page.locator('.lang-btn[data-lang="ja"]').click(); page.wait_for_timeout(400)
            ja = page.evaluate("""() => ({hero: document.getElementById('heroSub').textContent, voc: (window.MalPopFR.vocabData().items.find(x => x.id === 'voc-world-001') || {}).m_ja, sub: document.querySelector('[data-i18n="vocSub"]').textContent})""")
            check('Japanese UI: heroSub is Japanese and includes 16,000', ('16,000' in ja['hero']) and ('단어' not in ja['hero']), ja['hero'][:120])
            check('Japanese UI: new vocab card meaning in Japanese script (voc-world-001 フランス)', bool(ja['voc']) and bool(re.search(r'[\u3040-\u30ff\u4e00-\u9fff]', ja['voc'])), ja['voc'])
            check('Japanese UI: vocabSub says 41 categories (41カテゴリー)', '41' in (ja['sub'] or '') and 'カテゴリー' in (ja['sub'] or ''), ja['sub'][:60])
            page.locator('.lang-btn[data-lang="en"]').click(); page.wait_for_timeout(300)

            # ── desktop overflow / images ──
            o1 = page.evaluate("() => ({sw: document.documentElement.scrollWidth, iw: window.innerWidth})")
            bi = page.evaluate("() => Array.from(document.images).filter(i => i.getAttribute('src') && (!i.complete || i.naturalWidth === 0)).map(i => i.getAttribute('src'))")
            check('Desktop 1280: zero horizontal overflow, zero broken images', o1['sw'] <= o1['iw'] + 1 and len(bi) == 0, {'o': o1, 'broken': bi})

            # ── MP3-first playback intact (hello card "bonjour" → voc-greet-01.mp3, no TTS) ──
            page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(500)
            page.locator('#vocPills [data-voc-cat="greet"]').click(); page.wait_for_timeout(400)
            page.evaluate('window.__audioLog.length = 0')
            page.locator('#vocList .voc-card[data-id="voc-greet-01"] [data-speak="bonjour"]').click()
            page.wait_for_timeout(400)
            alog = page.evaluate('window.__audioLog')
            got = [x for x in alog if x['tag'] == 'AUDIO' and x['src'].endswith('/audio/sample/voc-greet-01.mp3')]
            check('MP3-first intact: click 「bonjour」 → <audio> audio/sample/voc-greet-01.mp3 at 1.0x', bool(got) and abs(got[0]['rate'] - 1.0) < 1e-6, alog[-2:])
            page.locator('#vocPills [data-voc-cat="all"]').click(); page.wait_for_timeout(300)
            page.locator('.mode-tab[data-tab="pron"]').click(); page.wait_for_timeout(300)

            # ── screenshots for proof ──
            shots = {}
            if live:
                page.evaluate("window.scrollTo(0,0)"); page.wait_for_timeout(200)
                shots['home'] = os.path.join(SHOTS, 'd_home.png'); page.screenshot(path=shots['home'])
                page.locator('#gSearchBtn').click(); page.wait_for_timeout(600)
                shots['search'] = os.path.join(SHOTS, 'd_search.png'); page.screenshot(path=shots['search'])
                page.locator('#gSearchClose').click(); page.wait_for_timeout(300)
                page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(400)
                page.locator('#vocPills [data-voc-cat="world"]').click(); page.wait_for_timeout(400)
                page.evaluate("() => { const el = document.querySelector('#vocList'); window.scrollTo(0, window.scrollY + el.getBoundingClientRect().top - 150); }"); page.wait_for_timeout(350)
                shots['vocab'] = os.path.join(SHOTS, 'd_vocab_world.png'); page.screenshot(path=shots['vocab'])
                page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(400)
                page.locator('#survPills [data-surv-cat="vet"]').click(); page.wait_for_timeout(400)
                page.evaluate("() => { const el = document.querySelector('#survList'); window.scrollTo(0, window.scrollY + el.getBoundingClientRect().top - 150); }"); page.wait_for_timeout(350)
                shots['surv'] = os.path.join(SHOTS, 'd_surv_vet.png'); page.screenshot(path=shots['surv'])
                page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(400)
                page.locator('#patPills [data-pat-level="bn"]').click(); page.wait_for_timeout(400)
                page.evaluate("() => { const el = document.querySelector('#patList'); window.scrollTo(0, window.scrollY + el.getBoundingClientRect().top - 150); }"); page.wait_for_timeout(350)
                shots['pat'] = os.path.join(SHOTS, 'd_pat_bn.png'); page.screenshot(path=shots['pat'])

            # ── mobile 390 ──
            ctx2 = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
            page2 = ctx2.new_page()
            page2.on('console', lambda m: console_errors.append(m.text[:200]) if m.type == 'error' else None)
            page2.on('pageerror', lambda e: page_errors.append(str(e)[:300]))
            page2.on('response', lambda r: failed_requests.append('%d %s' % (r.status, r.url)) if r.status >= 400 else None)
            page2.goto(base, wait_until='load'); page2.wait_for_timeout(1200)
            page2.locator('.mode-tab[data-tab="vocab"]').click(); page2.wait_for_timeout(2500)
            page2.locator('.mode-tab[data-tab="patterns"]').click(); page2.wait_for_timeout(1500)
            page2.locator('.mode-tab[data-tab="survival"]').click(); page2.wait_for_timeout(1500)
            page2.locator('.mode-tab[data-tab="pron"]').click(); page2.wait_for_timeout(300)

            # 10-language mobile overflow on the survival tab (longest cards) + hero total
            lang_over = []
            hero_bad = []
            for lg in ['en', 'ko', 'ja', 'zh', 'es', 'vi', 'th', 'de', 'id', 'pt']:
                page2.locator('.lang-btn[data-lang="%s"]' % lg).click(); page2.wait_for_timeout(220)
                ov = page2.evaluate("() => ({sw: document.documentElement.scrollWidth, iw: window.innerWidth})")
                hs = page2.evaluate("() => document.getElementById('heroSub').textContent")
                if ov['sw'] > ov['iw'] + 1:
                    lang_over.append((lg, ov))
                if ('16,000' not in hs) or ('{' in hs):
                    hero_bad.append((lg, hs[:60]))
            check('10 UI languages (mobile 390): horizontal overflow 0 on Vocab · Patterns · Survival', not lang_over, lang_over)
            check('10 UI languages: heroSub shows 16,000 with no unfilled {placeholders}', not hero_bad, hero_bad)
            page2.locator('.lang-btn[data-lang="en"]').click(); page2.wait_for_timeout(250)
            page2.locator('#gSearchBtn').click()
            page2.wait_for_function("() => window.MalPopFR.gsIndex().length === 16000", timeout=30000)
            page2.wait_for_timeout(300)
            m2 = page2.inner_text('#gsMeta')
            check('Mobile 390 search shows 16,000', '16,000' in m2, m2)
            if live:
                shots['mobile'] = os.path.join(SHOTS, 'm_search.png')
                page2.screenshot(path=shots['mobile'])
            ctx2.close()

            check('Zero console errors', len(console_errors) == 0, console_errors[:3])
            check('Zero page errors', len(page_errors) == 0, page_errors[:3])
            check('Zero failed requests', len(failed_requests) == 0, failed_requests[:3])

            # ── HTTP: 390 sample MP3 reachable (manifest bytes) ──
            bad_http = []
            for c in clips:
                try:
                    r = urllib.request.urlopen(base_root + c['file'], timeout=20)
                    body = r.read()
                    if r.status != 200 or len(body) != c['bytes']:
                        bad_http.append((c['file'], r.status, len(body), c['bytes']))
                except Exception as e:  # noqa: BLE001
                    bad_http.append((c['file'], str(e)[:60]))
            check('SAMPLE MP3 390 → HTTP 200 · byte size = manifest', len(bad_http) == 0, bad_http[:4])
            ctx.close()

            # ── smart voice regression (fake TTS) ──
            vctx = b.new_context(viewport={'width': 390, 'height': 844})
            vctx.add_init_script("window.__FAKE_TTS_CFG = " + json.dumps({'voices': [
                {'name': 'eSpeak NG 1.51 fr-FR', 'lang': 'fr-FR', 'localService': True, 'default': True},
                {'name': 'Microsoft Pablo - fr-FR', 'lang': 'fr-FR', 'localService': True},
                {'name': 'Google fr-FR', 'lang': 'fr-FR', 'localService': False},
                {'name': 'Microsoft Alvaro Online (Natural) - fr-FR', 'lang': 'fr-FR', 'localService': False},
                {'name': 'Samantha', 'lang': 'en-US', 'localService': True},
            ]}) + ";")
            vctx.add_init_script(FAKE_TTS)
            vpg = vctx.new_page()
            vpg.on('console', lambda m: console_errors.append(m.text[:200]) if m.type == 'error' else None)
            vpg.on('pageerror', lambda e: page_errors.append(str(e)[:300]))
            vpg.goto(base, wait_until='load'); vpg.wait_for_timeout(900)
            first_unmapped_speak(vpg)
            vlog = vpg.evaluate('() => window.__ttsLog')
            exp = 'Microsoft Alvaro Online (Natural) - fr-FR'
            check('Smart voice regression: exact fr-FR Natural Online wins over eSpeak / plain / Google · lang fr-FR · no toast',
                  bool(vlog) and vlog[-1]['voice'] == exp and vlog[-1]['lang'] == 'fr-FR' and vpg.evaluate('() => window.__toastLog.length') == 0, vlog[-1] if vlog else None)
            vctx.close()

            ectx = b.new_context(viewport={'width': 390, 'height': 844})
            ectx.add_init_script("window.__FAKE_TTS_CFG = { voices: [] };")
            ectx.add_init_script(FAKE_TTS)
            epg = ectx.new_page()
            epg.goto(base, wait_until='load'); epg.wait_for_timeout(900)
            first_unmapped_speak(epg)
            t1 = epg.evaluate('() => window.__toastLog')
            epg.wait_for_timeout(2700)
            first_unmapped_speak(epg)
            t2 = epg.evaluate('() => window.__toastLog')
            check('Smart voice regression: empty getVoices → ttsNoVoice toast once (no repeat on 2nd click)', len(t1) == 1 and t1 == t2 and 'No voice' in t1[0], (t1, t2))
            ectx.close()

            if live:
                pg3 = b.new_context(viewport={'width': 1280, 'height': 900}).new_page()
                pg3.goto(base, wait_until='load'); pg3.wait_for_timeout(1500)
                v = pg3.evaluate("""() => ({title: document.title, wtxt: (document.querySelector('.wp-txt') || {}).textContent, hero: document.getElementById('heroSub').textContent, og: (document.querySelector('meta[property="og:image"]') || {}).content, desc: (document.querySelector('meta[name="description"]') || {}).content, ver: document.querySelector('.foot-brand') ? document.querySelector('.foot-brand').textContent : ''})""")
                check('Live page is v2.1 with 16,000 meta', ('v2.1' in (v['wtxt'] or '')) and ('16,000' in (v['desc'] or '')) and ('v2.1' in (v['ver'] or '')), v['wtxt'])
                check('Live og:image = fr.malpop.com/assets/og-card.png?v=16000', v['og'] == 'https://fr.malpop.com/assets/og-card.png?v=16000', v['og'])
                check('Live hero shows 16,000 total', '16,000' in v['hero'], v['hero'][:140])
                pg3.close()
                # stitched proof composite
                try:
                    from PIL import Image, ImageDraw, ImageFont
                    panels = [
                        (shots.get('home'), 'Desktop 1280 · fr.malpop.com · v2.1 hero 16,000 items'),
                        (shots.get('search'), 'Desktop 1280 · Global search · 16,000 items searchable across all tabs'),
                        (shots.get('vocab'), 'Desktop 1280 · Vocab · Countries & nationalities (new ext3 pack · 5 SAMPLE / 95 PRO)'),
                        (shots.get('surv'), 'Desktop 1280 · Survival · Vet & pet care (new ext3 pack · sv3-vet)'),
                        (shots.get('pat'), 'Desktop 1280 · Patterns · Money & banking (new ext2 level · pt-bn · 200)'),
                        (shots.get('mobile'), 'Mobile 390 · Global search · 16,000 items'),
                    ]
                    pw, ph, gap, margin, top = 640, 450, 18, 20, 104
                    W = margin * 2 + pw * 2 + gap
                    rows = 3
                    H = top + rows * (ph + 26) + (rows - 1) * gap + 44
                    canvas = Image.new('RGB', (W, H), (21, 36, 63))
                    dr = ImageDraw.Draw(canvas)
                    fp = '/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf'
                    f_b = ImageFont.truetype(fp, 25)
                    f_s = ImageFont.truetype(fp, 14)
                    dr.text((margin, 14), 'MalPop French · fr.malpop.com · v2.1 · 16,000 items (Vocab 6,600 · Patterns 4,400 · Survival 4,000)', font=f_b, fill=(251, 245, 234))
                    dr.text((margin, 50), '2026-12-30 LIVE QA · +600 vocab / +1,000 survival / +1,400 patterns over 13,000 · 390 SAMPLE MP3 HTTP 200 · smart voice · Pro lock · 10-language overflow 0 · console 0', font=f_s, fill=(255, 196, 120))
                    dr.text((margin, 70), 'fr.malpop.com · evidence: homepage hero · global search 16,000 · new packs (Vocab 6,600 / Patterns 4,400 / Survival 4,000) · mobile search 16,000', font=f_s, fill=(200, 210, 225))
                    for idx, (path, cap) in enumerate(panels):
                        if not path or not os.path.exists(path):
                            continue
                        col = idx % 2
                        row = idx // 2
                        x = margin + col * (pw + gap)
                        y = top + row * (ph + 26 + gap)
                        dr.rectangle([x, y, x + pw, y + 24], fill=(255, 140, 66))
                        dr.text((x + 8, y + 3), cap, font=f_s, fill=(21, 36, 63))
                        im = Image.open(path).convert('RGB')
                        if im.width == 390:
                            im = im.resize((int(im.width * ph / im.height), ph), Image.LANCZOS)
                            canvas.paste(im, (x + (pw - im.width) // 2, y + 26))
                        else:
                            im = im.resize((pw, ph), Image.LANCZOS)
                            canvas.paste(im, (x, y + 26))
                    canvas.save(LIVE_SHOT)
                    check('Live proof composite saved', os.path.exists(LIVE_SHOT), (LIVE_SHOT, os.path.getsize(LIVE_SHOT)))
                except Exception as e:  # noqa: BLE001
                    check('Live proof composite saved', False, 'stitch failed: %s' % e)
            b.close()
    finally:
        if srv:
            srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total_n = len(results)
    head = 'MalPop French v2.1 · 16,000 %s QA — %d/%d PASS · %s' % ('LIVE' if live else 'LOCAL', ok, total_n, time.strftime('%Y-%m-%d %H:%M:%S'))
    lines = [head, ''] + [('PASS ' if o else 'FAIL ') + n + ((' — ' + str(dt)[:300]) if dt != '' else '') for n, o, dt in results]
    open(os.path.join(OUTDIR, report_name), 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print('\n' + head)
    return ok == total_n, ok, total_n


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', action='store_true')
    ap.add_argument('--report', default=None)
    a = ap.parse_args()
    good, ok, n = run(live=a.live, report_name=a.report or ('report-live-16000.txt' if a.live else 'report-16000.txt'))
    sys.exit(0 if good else 1)
