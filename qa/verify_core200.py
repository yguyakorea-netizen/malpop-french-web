#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""🎙️ MalPop French — +200 core MP3 QA (Survival +100 · Patterns +100 → 390 sample clips).

Checks (local server by default · --live runs the same checks against https://fr.malpop.com/):
  A. Repo: audio/sample 390 files (sv-* 141 · pt-*-ex* 124 · other 125) · SAMPLE_AUDIO_MAP 390 keys → 390 unique files
           · legacy 190 entries intact (spot-checked) · index.html app.js?v=20261230core · styles.css?v=20261230btn · id="vipPass"
  B. HTTP: all 390 sample MP3 return 200
  C. UI: Survival sv-airport-02 (new) Listen → sv-airport-02.mp3 · Slow 0.8x · 🔁 3회 1.0→0.8→1.0
         new ext3 situation business → sv3-business-001.mp3 · vocab root sv-airport-01 (legacy) kept
         Patterns pt-b-02 ex1/ex2 → pt-b-02-ex1/2.mp3 · travel pt-t-02 ex1 → pt-t-02-ex1.mp3 · new ext2 level bn pt-bn-001 ex1
         legacy shared key pt-sh-002 ex1 (vb-cafe-01-lv1.mp3) kept
  D. Preserved: search index 16,000 · Vocab 6,600 · Patterns 4,400 (190 SAMPLE) · Survival 4,000 (264 SAMPLE) · Sounds 45
         · guest Pro lock (PRO pattern pt-b-11 locked → unlocked with Pro record)
  E. Desktop 1280 + mobile 390/360/320: no horizontal overflow · action buttons never clip · console/page errors 0

Usage: python3 qa/verify_core200.py [--live] [--report qa/out/report_core200.txt]
"""
import argparse, functools, hashlib, http.server, json, os, re, socketserver, sys, threading, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LIVE = 'https://fr.malpop.com/'
VER = 'app.js?v=20261231b2pro3570'
PRO_KEY = 'malpop_fr_pro_v1'
PRO_VAL = json.dumps({"pro": True, "plan": "vip", "checkedAt": int(time.time() * 1000)})

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:260]) if detail != '' else ''), flush=True)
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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', action='store_true')
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_core200.txt'))
    a = ap.parse_args()
    live = a.live
    tag = 'LIVE' if live else 'LOCAL'

    # ── A. repo-side ─────────────────────────────────────────────
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    mp_match = re.search(r'var SAMPLE_AUDIO_MAP = \{(.*?)\n  \};', app, re.S)
    assert mp_match, 'SAMPLE_AUDIO_MAP not found'
    mp = {json.loads(k): v for k, v in re.findall(r'\s*("(?:[^"\\]|\\.)*"):\s*"([^"]+)"', mp_match.group(1))}
    sample_files = sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, 'audio/sample')) if f.endswith('.mp3'))
    check('repo: audio/sample = 390 MP3 files', len(sample_files) == 390, len(sample_files))
    check('repo: SAMPLE_AUDIO_MAP 390 keys → 390 unique files · all present on disk',
          len(mp) == 390 and len(set(mp.values())) == 390 and set(mp.values()) == set(s + '.mp3' for s in sample_files),
          {'keys': len(mp), 'files': len(sample_files), 'missing': sorted(set(s + '.mp3' for s in sample_files) - set(mp.values()))[:5]})
    vals = list(mp.values())
    sv_n = sum(1 for v in vals if v.startswith('sv'))
    pt_n = sum(1 for v in vals if re.match(r'^pt-[a-z]+-?\d+-ex\d\.mp3$', v))
    check('repo: Survival 141 files (41 legacy + 100 new) · Patterns 124 files (24 legacy + 100 new · 28 legacy keys) · other 125 legacy → 390',
          sv_n == 141 and pt_n == 124 and len(vals) - sv_n - pt_n == 125, {'sv': sv_n, 'pt': pt_n, 'other': len(vals) - sv_n - pt_n})
    legacy_probe = {'rue': 'pr-r-01.mp3', 'bonjour': 'voc-greet-01.mp3', "Où est l'enregistrement ?": 'sv-airport-01.mp3',
                    'Est-ce que la plage est surveillée ?': 'sv-beach-01.mp3', 'Je suis Léa.': 'pt-b-01-ex1.mp3',
                    "Je voudrais un café, s'il vous plaît.": 'vb-cafe-01-lv1.mp3', 'Ton sourire illumine ma journée.': 'rz-cute-01.mp3',
                    'Je prends le petit-déjeuner.': 'rg-qc-us.mp3', 'Bonjour, comment allez-vous ?': 'tb-01-tb.mp3',
                    'En premier lieu, vérifions les dates.': 'gw-181-ex.mp3'}
    legacy_ok = all(mp.get(k) == v for k, v in legacy_probe.items())
    check('repo: legacy 190 entries intact (spot-check 10 legacy keys · 10 exact paths)', legacy_ok, {k: mp.get(k) for k, v in legacy_probe.items() if mp.get(k) != v})
    new_probe = {'Voici mon passeport et mon billet.': 'sv-airport-02.mp3', 'Je suis ici pour un voyage d\'affaires.': 'sv3-business-001.mp3',
                 'Je voudrais faire un examen de la vue.': 'sv3-optician-001.mp3', "Je m'appelle Hugo.": 'pt-b-02-ex1.mp3',
                 "C'est où, la gare ?": 'pt-t-03-ex1.mp3', 'Pourriez-vous m\'aider ?': 'pt-p-02-ex1.mp3',
                 'Pouvez-vous vérifier la carte bancaire ?': 'pt-bn-001-ex1.mp3', 'On annonce le soleil pour demain.': 'pt-na-001-ex1.mp3'}
    check('repo: new keys mapped (sv-airport-02 · sv3-business-001 · sv3-optician-001 · pt-b-02-ex1 · pt-t-03-ex1 · pt-p-02-ex1 · pt-bn-001-ex1 · pt-na-001-ex1)',
          all(mp.get(k) == v for k, v in new_probe.items()), {k: mp.get(k) for k in new_probe})
    check('repo: index.html loads ' + VER + ' · styles.css?v=20261230btn · id="vipPass" · privacy.html kept',
          ('<script src="%s"></script>' % VER) in idx and 'styles.css?v=20261230btn' in idx and 'id="vipPass"' in idx
          and os.path.exists(os.path.join(ROOT, 'privacy.html')), '')
    new_files = ['sv-airport-02', 'sv3-business-001', 'sv3-optician-001', 'pt-b-02-ex1', 'pt-t-03-ex1', 'pt-p-02-ex1', 'pt-bn-001-ex1', 'pt-na-001-ex1', 'pt-so-004-ex2']
    check('repo: new MP3 sizes ≥ 800 B (24 kHz mono 48 kbps)', all(os.path.getsize(os.path.join(ROOT, 'audio/sample', s + '.mp3')) >= 800 for s in new_files), new_files)
    md5s = [hashlib.md5(open(os.path.join(ROOT, 'audio/sample', s + '.mp3'), 'rb').read()).hexdigest() for s in sample_files]
    check('repo: 390 sample MP3 all distinct (md5 unique → 0 duplicate audio)', len(set(md5s)) == 390, {'files': len(md5s), 'unique': len(set(md5s))})

    sync_playwright = load_playwright()
    srv = None
    if live:
        base = LIVE
    else:
        srv, port = start_server()
        base = 'http://127.0.0.1:%d/' % port

    HOOK = """
      window.__audioLog = [];
      (function(){
        var orig = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = function(){
          try { window.__audioLog.push({src: this.src || this.currentSrc, rate: this.playbackRate, t: Date.now()}); } catch(e){}
          return orig.apply(this, arguments);
        };
      })();
    """

    def hook(pg, bucket):
        pg.on('console', lambda m: bucket.append('console: ' + m.text[:200]) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: bucket.append('pageerror: ' + str(e)[:300]))

    def last_audio(pg):
        return pg.evaluate("() => (window.__audioLog || []).slice(-1)[0] || null")

    def wait_audio(pg, suffix, ms=5000):
        w = 0
        lg = last_audio(pg)
        while w < ms and not (lg and lg['src'].endswith('/' + suffix)):
            pg.wait_for_timeout(150); w += 150
            lg = last_audio(pg)
        pg.wait_for_timeout(150)
        return {'last': last_audio(pg), 'state': pg.evaluate('window.MalPopFR._sampleAudioState()')}

    def overflow_metrics(pg, root):
        return pg.evaluate("""(root) => {
          const cards = Array.from(document.querySelectorAll(root + ' .card'));
          let cardOver = 0, btnOver = 0, nBtn = 0, bad = [];
          for (const c of cards) {
            if (c.scrollWidth > c.clientWidth + 1) cardOver++;
            const cr = c.getBoundingClientRect();
            for (const b of c.querySelectorAll('.actions button, .pat-ex-acts button')) {
              nBtn++;
              const r = b.getBoundingClientRect();
              if (r.right > cr.right + 1 || r.left < cr.left - 1) { btnOver++; if (bad.length < 3) bad.push(b.textContent.trim().slice(0, 12)); }
            }
          }
          return {w: document.documentElement.scrollWidth, vw: window.innerWidth, cards: cards.length, cardOver, nBtn, btnOver, bad};
        }""", root)

    def ensure_all(pg):
        pg.evaluate("""() => new Promise((res) => {
          const keys = ['con','voc','vb','rz','pat','surv','rg','tb']; let left = keys.length;
          keys.forEach(k => { MalPopFR.ensureData(k, () => { left--; if (!left) res(true); }); });
          setTimeout(() => res(false), 20000);
        })""")
        pg.wait_for_timeout(1200)

    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])
        # ── B + C + D: desktop 1280 ─────────────────────────────
        c0 = b.new_context(viewport={'width': 1280, 'height': 900})
        c0.add_init_script(HOOK)
        e0 = []
        pg = c0.new_page(); hook(pg, e0)
        pg.goto(base + ('?qa=' + tag.lower() if live else ''), wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        script_src = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        check(tag + ': page loads ' + VER, script_src == VER, script_src)
        assets = pg.evaluate("""async () => {
          const M = MalPopFR.sampleAudioMap || {};
          const vals = Array.from(new Set(Object.values(M))).map(f => 'audio/sample/' + f);
          const bad = []; let ok = 0;
          for (let i = 0; i < vals.length; i += 40) {
            const res = await Promise.all(vals.slice(i, i + 40).map(f => fetch(f, {cache: 'no-store'}).then(r => [f, r.status]).catch(e => [f, 0])));
            res.forEach(([f, s]) => { if (s === 200) ok++; else bad.push(f + ':' + s); });
          }
          return {n: vals.length, ok, bad: bad.slice(0, 5), keys: Object.keys(M).length};
        }""")
        check(tag + ': all 390 sample MP3 HTTP 200 (incl. +200 new)', assets['n'] == 390 and assets['ok'] == 390 and not assets['bad'] and assets['keys'] == 390,
              {'ok': assets['ok'], 'n': assets['n'], 'keys': assets['keys'], 'bad': assets['bad']})

        # Survival: new sample card sv-airport-02 on first page (legacy sv-airport-01 stays)
        pg.evaluate("() => MalPopFR.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-02"]', timeout=25000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#survList .surv-card[data-id="sv-airport-02"] .actions .act-primary')
        st = wait_audio(pg, 'sv-airport-02.mp3')
        ok = bool(st['last']) and st['last']['src'].endswith('/sv-airport-02.mp3') and abs(st['last']['rate'] - 1.0) < 1e-6 and st['state'].get('playbackRate') == 1.0
        check(tag + ': Survival sv-airport-02 Listen → <audio> audio/sample/sv-airport-02.mp3 1.0x playing', ok, st)
        pg.click('#survList .surv-card[data-id="sv-airport-02"] .actions .act-soft')
        pg.wait_for_timeout(200)
        st2 = wait_audio(pg, 'sv-airport-02.mp3')
        check(tag + ': Survival sv-airport-02 Slow → same MP3 at 0.8x playbackRate',
              bool(st2['last']) and st2['last']['src'].endswith('/sv-airport-02.mp3') and abs(st2['last']['rate'] - 0.8) < 1e-6, st2['last'])
        pg.evaluate("() => { MalPopFR.stopLoop(); window.__audioLog.length = 0; }")
        pg.wait_for_timeout(200)
        pg.click('#survList .surv-card[data-id="sv-airport-02"] .actions .act-loop')
        pg.wait_for_function("() => window.__audioLog.length >= 3", timeout=15000)
        alog = pg.evaluate("() => window.__audioLog.slice(0, 3)")
        rates = [round(x['rate'], 2) for x in alog]
        srcs = [x['src'].split('/')[-1] for x in alog]
        check(tag + ': Survival sv-airport-02 🔁 3회 루프 → same MP3 1.0 → 0.8 → 1.0', rates == [1.0, 0.8, 1.0] and srcs == ['sv-airport-02.mp3'] * 3, {'rates': rates, 'srcs': srcs})
        pg.click('#survList .surv-card[data-id="sv-airport-02"] .actions .act-loop'); pg.wait_for_timeout(300)
        # legacy sv-airport-01 still plays
        pg.click('#survList .surv-card[data-id="sv-airport-01"] .actions .act-primary')
        st_old = wait_audio(pg, 'sv-airport-01.mp3')
        check(tag + ': Survival legacy sv-airport-01 Listen → sv-airport-01.mp3 kept',
              bool(st_old['last']) and st_old['last']['src'].endswith('/sv-airport-01.mp3'), st_old['last'])

        # new ext3 situation: business (front phrase sv3-business-001 + second sv3-business-002)
        pg.wait_for_function("() => MalPopFR.lazyReady('surv')", timeout=25000)
        pg.click('#survPills [data-surv-cat="business"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv3-business-001"]', timeout=20000)
        pg.click('#survList .surv-card[data-id="sv3-business-001"] .actions .act-primary')
        st3 = wait_audio(pg, 'sv3-business-001.mp3')
        check(tag + ': Survival ext3 business sv3-business-001 Listen → audio/sample/sv3-business-001.mp3 playing',
              bool(st3['last']) and st3['last']['src'].endswith('/sv3-business-001.mp3') and abs(st3['last']['rate'] - 1.0) < 1e-6, st3['last'])
        # new ext3 situation: optician (sv3-optician-001)
        pg.click('#survPills [data-surv-cat="optician"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv3-optician-001"]', timeout=20000)
        pg.click('#survList .surv-card[data-id="sv3-optician-001"] .actions .act-primary')
        st3b = wait_audio(pg, 'sv3-optician-001.mp3')
        check(tag + ': Survival ext3 optician sv3-optician-001 Listen → audio/sample/sv3-optician-001.mp3 playing',
              bool(st3b['last']) and st3b['last']['src'].endswith('/sv3-optician-001.mp3'), st3b['last'])
        # PRO new clip sv-airport-07: guest locked (Pro lock kept)
        pg.click('#survPills [data-surv-cat="all"]'); pg.wait_for_timeout(300)
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-07"]', timeout=20000)
        locked07 = pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\"sv-airport-07\"].is-locked')")
        check(tag + ': PRO clip sv-airport-07 is locked for guests (guest Pro lock kept, isPro false)',
              locked07 and pg.evaluate("() => MalPopFR.isPro()") is False, {'locked07': locked07})

        # Patterns: new SAMPLE pt-b-02 ex1/ex2 (beginner) + pt-t-02 ex1 (travel) + ext2 level bn pt-bn-001
        pg.evaluate("() => MalPopFR.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-02"]', timeout=25000)
        pg.click('#patList .pat-card[data-id="pt-b-02"] .pat-ex:nth-child(1) .act-primary')
        st4 = wait_audio(pg, 'pt-b-02-ex1.mp3')
        check(tag + ': Patterns pt-b-02 ex1 Listen → <audio> audio/sample/pt-b-02-ex1.mp3 playing',
              bool(st4['last']) and st4['last']['src'].endswith('/pt-b-02-ex1.mp3') and abs(st4['last']['rate'] - 1.0) < 1e-6, st4['last'])
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-b-02"] .pat-ex:nth-child(2) .act-primary')
        st5 = wait_audio(pg, 'pt-b-02-ex2.mp3')
        check(tag + ': Patterns pt-b-02 ex2 Listen → audio/sample/pt-b-02-ex2.mp3',
              bool(st5['last']) and st5['last']['src'].endswith('/pt-b-02-ex2.mp3'), st5['last'])
        pg.click('#patPills [data-pat-level="travel"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-t-02"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-t-02"] .pat-ex:nth-child(1) .act-primary')
        st6 = wait_audio(pg, 'pt-t-02-ex1.mp3')
        check(tag + ': Patterns travel pt-t-02 ex1 Listen → audio/sample/pt-t-02-ex1.mp3',
              bool(st6['last']) and st6['last']['src'].endswith('/pt-t-02-ex1.mp3'), st6['last'])
        pg.wait_for_function("() => MalPopFR.lazyReady('pat')", timeout=25000)
        pg.click('#patPills [data-pat-level="bn"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-bn-001"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-bn-001"] .pat-ex:nth-child(1) .act-primary')
        st6b = wait_audio(pg, 'pt-bn-001-ex1.mp3')
        check(tag + ': Patterns ext2 bn pt-bn-001 ex1 Listen → audio/sample/pt-bn-001-ex1.mp3',
              bool(st6b['last']) and st6b['last']['src'].endswith('/pt-bn-001-ex1.mp3'), st6b['last'])
        # legacy shared key: pt-sh-002 ex1 "Je voudrais un café, s'il vous plaît." → vb-cafe-01-lv1.mp3 kept
        pg.click('#patPills [data-pat-level="sh"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-sh-002"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-sh-002"] .pat-ex:nth-child(1) .act-primary')
        st6c = wait_audio(pg, 'vb-cafe-01-lv1.mp3')
        check(tag + ': pt-sh-002 ex1 keeps legacy shared MP3 (vb-cafe-01-lv1.mp3) · ex2 (new) → pt-sh-002-ex2.mp3',
              bool(st6c['last']) and st6c['last']['src'].endswith('/vb-cafe-01-lv1.mp3'), st6c['last'])
        pg.click('#patList .pat-card[data-id="pt-sh-002"] .pat-ex:nth-child(2) .act-primary')
        st6d = wait_audio(pg, 'pt-sh-002-ex2.mp3')
        check(tag + ': pt-sh-002 ex2 Listen → audio/sample/pt-sh-002-ex2.mp3',
              bool(st6d['last']) and st6d['last']['src'].endswith('/pt-sh-002-ex2.mp3'), st6d['last'])

        # PRO pattern pt-b-11: locked for guest → unlock via Pro record → unlocked (Pro lock intact)
        pg.click('#patPills [data-pat-level="beginner"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-11"]', timeout=20000)
        locked11 = pg.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\"pt-b-11\"].is-locked')")
        pg.evaluate("(v) => { try { localStorage.setItem('malpop_fr_pro_v1', v); } catch (e) {} }", PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        pg.evaluate("() => MalPopFR.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-11"]', timeout=25000)
        unlocked11 = pg.evaluate("() => MalPopFR.isPro() && !document.querySelector('#patList .pat-card[data-id=\"pt-b-11\"].is-locked')")
        check(tag + ': pt-b-11 PRO card locked for guest · unlocked with Pro record', locked11 and unlocked11, {'guestLocked': locked11, 'proUnlocked': unlocked11})

        # Preserved counts (Pro record on → full data)
        ensure_all(pg)
        gi = pg.evaluate("() => { try { return MalPopFR.gsIndex().length; } catch(e) { return -1; } }")
        cnt = pg.evaluate("""() => ({ voc: MalPopFR.vocabData().items.length, pat: MalPopFR.patternsData().items.length,
            sv: MalPopFR.survival().items.length, pr: MalPopFR.pronData().items.length,
            svS: MalPopFR.survival().items.filter(x => x.tier === 'sample').length,
            patS: MalPopFR.patternsData().items.filter(x => x.tier === 'sample').length,
            patLv: MalPopFR.patternsData().levels.length, svCat: MalPopFR.survival().categories.length })""")
        check(tag + ' 보존: 16,000 items — Vocab 6,600 · Patterns 4,400 (19 levels · 190 SAMPLE) · Survival 4,000 (51 situations · 264 SAMPLE) · Sounds 45 · Search index 16,000',
              gi == 16000 and cnt == {'voc': 6600, 'pat': 4400, 'sv': 4000, 'pr': 45, 'svS': 264, 'patS': 190, 'patLv': 19, 'svCat': 51}, [gi, cnt])

        # Desktop layout
        pg.evaluate("() => MalPopFR.selectTab('patterns')")
        pg.click('#patPills [data-pat-level="beginner"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-02"]', timeout=20000)
        dm = overflow_metrics(pg, '#patList')
        check(tag + ' desktop 1280: Patterns — no horizontal overflow · buttons inside card · 0 console errors',
              dm['w'] <= dm['vw'] + 1 and dm['cardOver'] == 0 and dm['btnOver'] == 0 and not e0, {'m': dm, 'errs': e0[:2]})
        pg.evaluate("() => MalPopFR.selectTab('survival')")
        pg.click('#survPills [data-surv-cat="business"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv3-business-001"]', timeout=20000)
        dm2 = overflow_metrics(pg, '#survList')
        check(tag + ' desktop 1280: Survival — no horizontal overflow · buttons inside card',
              dm2['w'] <= dm2['vw'] + 1 and dm2['cardOver'] == 0 and dm2['btnOver'] == 0, dm2)
        c0.close()

        # ── E. mobile widths (fresh guest context: Pro locked) ──
        for W, H in ((390, 844), (360, 780), (320, 640)):
            ctx = b.new_context(viewport={'width': W, 'height': H}, is_mobile=True, has_touch=True)
            ctx.add_init_script(HOOK)
            e = []
            m = ctx.new_page(); hook(m, e)
            m.goto(base + ('?qa=' + tag.lower() + str(W) if live else ''), wait_until='networkidle')
            m.wait_for_selector('.mode-tab', timeout=25000)
            m.evaluate("() => MalPopFR.selectTab('survival')")
            m.wait_for_selector('#survList .surv-card[data-id="sv-airport-02"]', timeout=25000)
            s1 = overflow_metrics(m, '#survList')
            m.wait_for_function("() => MalPopFR.lazyReady('surv')", timeout=25000)
            m.click('#survPills [data-surv-cat="business"]')
            m.wait_for_selector('#survList .surv-card[data-id="sv3-business-001"]', timeout=20000)
            s2 = overflow_metrics(m, '#survList')
            m.evaluate("() => MalPopFR.selectTab('patterns')")
            m.wait_for_selector('#patList .pat-card[data-id="pt-b-02"]', timeout=25000)
            p1 = overflow_metrics(m, '#patList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, s2, p1)) and not e
            check(tag + ' mobile %d: new Survival + Patterns cards — no overflow · buttons never clip (n=%d/%d/%d) · console 0' % (W, s1['nBtn'], s2['nBtn'], p1['nBtn']),
                  okw, {'airport': {k: s1[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')},
                        'business': {k: s2[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')},
                        'patterns': {k: p1[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')}, 'errs': e[:2]})
            if W == 390:
                m.evaluate("() => MalPopFR.selectTab('survival')")
                m.click('#survPills [data-surv-cat="all"]')
                m.wait_for_selector('#survList .surv-card[data-id="sv-airport-02"]', timeout=25000)
                m.click('#survList .surv-card[data-id="sv-airport-02"] .actions .act-primary')
                stm = wait_audio(m, 'sv-airport-02.mp3')
                check(tag + ' mobile 390: sv-airport-02 Listen → audio/sample/sv-airport-02.mp3 playing',
                      bool(stm['last']) and stm['last']['src'].endswith('/sv-airport-02.mp3'), stm['last'])
                m.evaluate("() => MalPopFR.selectTab('patterns')")
                m.wait_for_selector('#patList .pat-card[data-id="pt-b-02"]', timeout=25000)
                m.click('#patList .pat-card[data-id="pt-b-02"] .pat-ex:nth-child(1) .act-primary')
                stm2 = wait_audio(m, 'pt-b-02-ex1.mp3')
                check(tag + ' mobile 390: pt-b-02 ex1 Listen → audio/sample/pt-b-02-ex1.mp3 playing',
                      bool(stm2['last']) and stm2['last']['src'].endswith('/pt-b-02-ex1.mp3'), stm2['last'])
            ctx.close()
        b.close()
    if srv:
        srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    head = 'MalPop French · +200 core MP3 (390 clips) · %s QA — %d/%d PASS · %s' % (tag, ok, total, time.strftime('%Y-%m-%d %H:%M:%S'))
    lines = [head, ''] + [('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') for n, o, d in results]
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    open(a.report, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print('\n' + head)
    return ok == total


if __name__ == '__main__':
    sys.exit(0 if main() else 1)
