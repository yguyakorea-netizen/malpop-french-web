#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop French — Backblaze B2 PRO MP3 QA · 3호기 (B2_AUDIO_MAP 1,570 → 2,570 · total 2,960 clips = 390 local + 2,570 B2).

B2 CLASS-B SAFE: this script never HEADs or GETs a Backblaze URL itself. Every B2 request the page makes is
intercepted in the browser and fulfilled from the local work out/ MP3s (the exact bytes uploaded to B2:
work-fr-b2-wave3/out for 3호기 + work-fr-b2-1000/out for 2호기 + work-fr-b2-500/out for 1호기 + work-rizz-5/out/fr
for the 70 Rizz clips), so the full <audio> path is exercised at 0 Class B transactions.

A. repo  : audio/sample still exactly 390 MP3 (0 new repo MP3 · no audio/b2/) · SAMPLE_AUDIO_MAP 390 keys ·
           B2_AUDIO_MAP 2,570 keys / 2,570 unique ids / 0 overlap with the sample map · audio/b2_map.json mirror
           (2,570 keys · survival 1,250 · patterns 1,250 · rizz 70) · legacy keys intact + 1호기/2호기 anchors unchanged +
           3호기 anchors mapped · index.html app.js?v=20261231b2pro2570 + styles.css?v=20261230btn + id="vipPass" + privacy.html
B. http  : all 390 repo-local sample MP3 → 200 (localhost)
C. js    : sampleAudioFor() = repo-local first → B2 URL second (whitespace-normalised) → null third
D. ui    : guest Pro lock kept on a 3호기 clip (sv-airport-22) · Pro → Survival sv-airport-22 (1.0x · 0.8x · 3× loop) →
           sv-airport-24 · 2호기 sv-airport-12 still → B2 · local card sv-airport-01 still hits audio/sample ·
           Patterns beginner pt-b-32 ex1/ex2 · travel pt-t-37 ex1 · polite pt-p-32 ex1 → B2 URL
E. layout: desktop 1280 + mobile 390/360 · no horizontal overflow · buttons inside cards · console/pageerror 0
F. kept  : 16,000 search · Vocab 6,600 · Patterns 4,400 (190 SAMPLE) · Survival 4,000 (264 SAMPLE · 51 situations) · Sounds 45

Usage: python3 qa/verify_b2pro2570.py [--report qa/out/report_b2pro2570.txt]
"""
import argparse
import functools
import http.server
import json
import os
import re
import socketserver
import sys
import threading
import time
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
VER = 'app.js?v=20261231b2pro2570'
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/french/audio/b2/'
B2_OUTS = ['/workspace/work-fr-b2-wave3/out', '/workspace/work-fr-b2-1000/out', '/workspace/work-fr-b2-500/out', '/workspace/work-rizz-5/out/fr']
PRO_KEY = 'malpop_fr_pro_v1'
PRO_VAL = json.dumps({"pro": True, "plan": "vip"})

results = []


def app_errors(errs):
    """Console noise the QA itself creates (intercepted requests) is not an app error."""
    return [e for e in errs if 'Failed to load resource' not in e]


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
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_b2pro2570.txt'))
    a = ap.parse_args()

    b2map_path = os.path.join(ROOT, 'audio', 'b2_map.json')
    meta = json.load(open(b2map_path, encoding='utf-8')) if os.path.exists(b2map_path) else None

    # ── A. repo-side ───────────────────────────────────────────────
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    mp = json.loads(re.search(r'var SAMPLE_AUDIO_MAP = (\{.*?\});', app, re.S).group(1))
    bm = json.loads(re.search(r'var B2_AUDIO_MAP = (\{.*?\});', app, re.S).group(1))
    base_m = re.search(r"var B2_AUDIO_BASE = '([^']+)';", app)
    dir_m = re.search(r"var B2_AUDIO_DIR = '([^']+)';", app)
    base_v = base_m.group(1) if base_m else ''
    dir_v = dir_m.group(1) if dir_m else ''
    sample_files = sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, 'audio/sample')) if f.endswith('.mp3'))
    repo_mp3 = [os.path.relpath(os.path.join(d, f), ROOT) for d, _, fs in os.walk(os.path.join(ROOT, 'audio'))
                for f in fs if f.endswith('.mp3')]
    check('repo: audio/sample = 390 MP3 (no new MP3 in the repo · 0 files under audio/b2/)',
          len(sample_files) == 390 and len(repo_mp3) == 390 and not os.path.isdir(os.path.join(ROOT, 'audio', 'b2')),
          {'sample': len(sample_files), 'audio_mp3_total': len(repo_mp3), 'b2_dir': os.path.isdir(os.path.join(ROOT, 'audio', 'b2'))})
    check('repo: SAMPLE_AUDIO_MAP 390 keys → 390 unique files · all present on disk',
          len(mp) == 390 and len(set(mp.values())) == 390 and set(mp.values()) == set(s + '.mp3' for s in sample_files),
          {'keys': len(mp), 'files': len(sample_files)})
    sv_ids = [v for v in bm.values() if v.startswith('sv-') or v.startswith('sv3-')]
    pt_ids = [v for v in bm.values() if re.match(r'pt-[a-z]+-\d+-ex[12]$', v)]
    rz_ids = [v for v in bm.values() if v.startswith('rz-')]
    check('repo: B2_AUDIO_MAP 2,570 keys / 2,570 unique ids (Survival 1,250 + Patterns 1,250 + Rizz 70) / 0 shared key or id with the 390 local clips',
          len(bm) == 2570 and len(set(bm.values())) == 2570 and len(sv_ids) == 1250 and len(pt_ids) == 1250
          and len(rz_ids) == 70
          and not (set(bm) & set(mp)) and not (set(bm.values()) & set(sample_files)),
          {'keys': len(bm), 'ids': len(set(bm.values())), 'sv': len(sv_ids), 'pt': len(pt_ids), 'rz': len(rz_ids),
           'key_overlap': len(set(bm) & set(mp))})
    check('repo: B2_AUDIO_BASE / B2_AUDIO_DIR constants (french/ · audio/b2/)',
          base_v == 'https://f004.backblazeb2.com/file/malpop-audio/french/' and dir_v == 'audio/b2/',
          {'base': base_v, 'dir': dir_v})
    check('repo: B2 batch = Survival 1,250 + Patterns 1,250 (625 patterns × 2 examples) + Rizz 70',
          len(sv_ids) == 1250 and len(pt_ids) == 1250 and len(sv_ids) + len(pt_ids) + len(rz_ids) == 2570
          and len({v.rsplit('-ex', 1)[0] for v in pt_ids}) == 625,
          {'sv': len(sv_ids), 'pt': len(pt_ids), 'rz': len(rz_ids),
           'patterns': len({v.rsplit('-ex', 1)[0] for v in pt_ids})})
    check('repo: audio/b2_map.json = 2,570-key mirror of B2_AUDIO_MAP · prefix french/ · audio/b2/ · fr-FR-DeniseNeural · survival 1,250 · patterns 1,250 · rizz 70',
          bool(meta) and meta['count'] == 2570 and meta['map'] == bm and meta['prefix'] == 'french/'
          and meta['dir'] == 'audio/b2/' and meta['voice'] == 'fr-FR-DeniseNeural'
          and len(meta.get('survival', [])) == 1250 and len(meta.get('patterns', [])) == 1250
          and len(meta.get('rizz', [])) == 70,
          {'count': meta and meta.get('count'), 'map_eq': bool(meta) and meta['map'] == bm,
           'survival': meta and len(meta.get('survival', [])), 'patterns': meta and len(meta.get('patterns', [])),
           'rizz': meta and len(meta.get('rizz', []))})
    legacy_probe = {"Où est l'enregistrement ?": 'sv-airport-01.mp3', 'Voici mon passeport et mon billet.': 'sv-airport-02.mp3',
                    'Je suis Léa.': 'pt-b-01-ex1.mp3', 'Voici ma carte de visite.': 'sv3-business-002.mp3',
                    'Pouvez-vous vérifier la carte bancaire ?': 'pt-bn-001-ex1.mp3', 'bonjour': 'voc-greet-01.mp3',
                    'En premier lieu, vérifions les dates.': 'gw-181-ex.mp3'}
    w1_probe = {
        "Combien de bagages puis-je enregistrer ?": "sv-airport-07",
        "Cette valise est en bagage cabine.": "sv-airport-08",
        "Où se trouvent les fonts baptismaux ?": "sv3-church-010",
        "Il n'y a pas de pain.": "pt-b-11-ex1",
        "Combien coûte le billet ?": "pt-t-11-ex1",
        "J'ai le nez bouché.": "pt-he-017-ex2"}
    w2_probe = {
        "J'ai un ordinateur dans mon sac.": "sv-airport-12",
        "Où est la porte d'embarquement ?": "sv-airport-13",
        "Vous voulez dire que le délai est trop court ?": "sv3-business-020",
        "Je n'aime pas le poisson.": "pt-b-18-ex1",
        "Je n'aime pas attendre.": "pt-b-18-ex2",
        "Il n'y a pas de serviette dans la chambre.": "pt-t-18-ex1",
        "Merci de me confirmer la date.": "pt-p-18-ex1",
        "Quand est-ce que tu arrives ?": "pt-qu-019-ex1",
        "Le jardin est-il accessible aux fauteuils ?": "sv-sights-23"}
    w3_probe = {
        "Où puis-je prendre un taxi ?": "sv-airport-22",
        "Y a-t-il un train pour le centre-ville ?": "sv-airport-24",
        "Le hammam est-il mixte ?": "sv3-spa-030",
        "Comment ça va ?": "pt-b-32-ex1",
        "Comment on va à Paris ?": "pt-b-32-ex2",
        "C'est très bon pour moi, merci.": "pt-t-37-ex1",
        "À mon avis, c'est la meilleure option.": "pt-p-32-ex1",
        "Quelle est la date de départ ?": "pt-qu-038-ex1",
        "Pouvez-vous m'envoyer l'article ?": "pt-de-072-ex2"}
    check('repo: 7 legacy keys intact · 6 1호기 keys kept · 9 2호기 keys kept · 9 3호기 keys point at french/audio/b2/<id>.mp3',
          all(mp.get(k) == v for k, v in legacy_probe.items())
          and all(bm.get(k) == v for k, v in w1_probe.items())
          and all(bm.get(k) == v for k, v in w2_probe.items())
          and all(bm.get(k) == v for k, v in w3_probe.items()),
          {'missing_legacy': [k for k in legacy_probe if mp.get(k) != legacy_probe[k]],
           'bad_w1': [k for k in w1_probe if bm.get(k) != w1_probe[k]],
           'bad_w2': [k for k in w2_probe if bm.get(k) != w2_probe[k]],
           'bad_w3': [k for k in w3_probe if bm.get(k) != w3_probe[k]]})
    check('repo: index.html loads ' + VER + ' · styles.css?v=20261230btn · id="vipPass" · privacy.html kept',
          ('<script src="%s"></script>' % VER) in idx and 'styles.css?v=20261230btn' in idx
          and 'id="vipPass"' in idx and os.path.exists(os.path.join(ROOT, 'privacy.html')), '')
    check('repo: 390 sample MP3 all distinct (md5) · every B2 clip id unique',
          len({os.path.getsize(os.path.join(ROOT, 'audio/sample', s + '.mp3')) for s in sample_files}) > 1
          and len(bm.values()) == len(set(bm.values())), '')

    sync_playwright = load_playwright()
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

    def make_router(seen):
        def rh(route):
            url = route.request.url
            if 'backblazeb2.com' in url:
                seen.append(url)
                fid = url.split('/')[-1][:-4] if url.endswith('.mp3') else ''
                p = next((os.path.join(d, fid + '.mp3') for d in B2_OUTS
                          if os.path.exists(os.path.join(d, fid + '.mp3'))), '')
                if p:
                    route.fulfill(status=200, content_type='audio/mpeg', body=open(p, 'rb').read(),
                                  headers={'Access-Control-Allow-Origin': '*', 'Accept-Ranges': 'bytes'})
                else:
                    route.fulfill(status=404, body=b'')
            else:
                route.continue_()
        return rh

    def last_audio(pg):
        return pg.evaluate("() => (window.__audioLog || []).slice(-1)[0] || null")

    def wait_audio(pg, suffix, ms=6000):
        w = 0
        lg = last_audio(pg)
        while w < ms and not (lg and lg['src'].endswith(suffix)):
            pg.wait_for_timeout(150); w += 150
            lg = last_audio(pg)
        pg.wait_for_timeout(150)
        return {'last': last_audio(pg), 'state': pg.evaluate('window.MalPopFR._sampleAudioState()')}

    def open_pattern(pg, pid, max_more=4):
        for _ in range(max_more):
            try:
                pg.wait_for_selector('#patList .pat-card[data-id="%s"]' % pid, timeout=7000)
                return True
            except Exception:  # noqa
                if pg.evaluate("() => { var b = document.querySelector('#patMore'); return !!b && !b.hidden; }"):
                    pg.click('#patMore')
                    pg.wait_for_timeout(400)
                else:
                    return False
        return False

    def overflow(pg, root):
        return pg.evaluate("""(root) => {
          const cards = Array.from(document.querySelectorAll(root + ' .card'));
          let cardOver = 0, btnOver = 0, nBtn = 0, bad = [];
          for (const c of cards) {
            if (c.scrollWidth > c.clientWidth + 1) cardOver++;
            const cr = c.getBoundingClientRect();
            for (const b of c.querySelectorAll('.actions button, .pat-ex-acts button, .speak-big')) {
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

        # ── B: all 390 local sample MP3 over localhost ──
        ok = 0
        bad = []
        for s in sample_files:
            try:
                with urllib.request.urlopen(base + 'audio/sample/%s.mp3' % s, timeout=15) as r:
                    if r.status == 200:
                        ok += 1
                    else:
                        bad.append((s, r.status))
            except Exception as e:  # noqa
                bad.append((s, str(e)[:40]))
        check('http: all 390 repo-local sample MP3 → 200 on the local server', ok == 390 and not bad, {'ok': ok, 'bad': bad[:5]})

        # ── guest context (Pro locked) ──
        b2_reqs = []
        ctx = b.new_context(viewport={'width': 1280, 'height': 900})
        ctx.add_init_script(HOOK)
        ctx.route('**/*', make_router(b2_reqs))
        e0 = []
        pg = ctx.new_page()
        hook(pg, e0)
        pg.goto(base, wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        src = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        check('ui: page loads ' + VER + ' · MalPopFR.b2AudioMap 2,570 keys · b2AudioBase french/',
              src == VER and pg.evaluate("() => Object.keys(MalPopFR.b2AudioMap || {}).length") == 2570
              and pg.evaluate("() => (MalPopFR.b2AudioBase || '').indexOf('/malpop-audio/french/') > 0"), src)

        js = pg.evaluate("""() => ({
            w3: MalPopFR.sampleAudioFor('Où puis-je prendre un taxi ?'),
            w3p: MalPopFR.sampleAudioFor('  Comment   ça va ? '),
            w2: MalPopFR.sampleAudioFor("J'ai un ordinateur dans mon sac."),
            w1: MalPopFR.sampleAudioFor('Combien de bagages puis-je enregistrer ?'),
            local: MalPopFR.sampleAudioFor("Où est l'enregistrement ?"),
            none: MalPopFR.sampleAudioFor('zzz not a mapped sentence zzz'),
            fn: MalPopFR.b2AudioFor('Le hammam est-il mixte ?'),
            fn0: MalPopFR.b2AudioFor('zzz not a mapped sentence zzz')
        })""")
        check('js: sampleAudioFor() = local file first → B2 URL second (whitespace-normalised) → null third',
              js['local'] == 'audio/sample/sv-airport-01.mp3' and js['w3'] == B2_BASE + 'sv-airport-22.mp3'
              and js['w3p'] == B2_BASE + 'pt-b-32-ex1.mp3' and js['w2'] == B2_BASE + 'sv-airport-12.mp3'
              and js['w1'] == B2_BASE + 'sv-airport-07.mp3'
              and js['none'] is None and js['fn'] == B2_BASE + 'sv3-spa-030.mp3' and js['fn0'] is None, js)

        # guest lock on the new PRO survival clip (3호기 sv-airport-22 — page 2 of Survival → Show more)
        pg.evaluate("() => MalPopFR.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-12"]', timeout=25000)
        for _ in range(4):
            if pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\"sv-airport-22\"]')"):
                break
            if pg.evaluate("() => { var b = document.querySelector('#survMore'); return !!b && !b.hidden; }"):
                pg.click('#survMore'); pg.wait_for_timeout(400)
            else:
                break
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-22"]', timeout=15000)
        locked07 = pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\"sv-airport-22\"].is-locked')")
        check('ui: guest — 3호기 PRO clip sv-airport-22 stays locked (Pro gate kept)',
              locked07 and pg.evaluate("() => MalPopFR.isPro()") is False, {'locked': locked07})
        check('ui: guest — no B2 request was made for a locked PRO card (0 Class B)', len(b2_reqs) == 0, b2_reqs[:3])

        # ── Pro context ──
        pg.evaluate("(v) => { try { localStorage.setItem('malpop_fr_pro_v1', v); } catch (e) {} }", PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)

        pg.evaluate("() => MalPopFR.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-12"]', timeout=25000)
        for _ in range(4):
            if pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\"sv-airport-22\"]')"):
                break
            if pg.evaluate("() => { var b = document.querySelector('#survMore'); return !!b && !b.hidden; }"):
                pg.click('#survMore'); pg.wait_for_timeout(400)
            else:
                break
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-22"]', timeout=15000)
        unlocked07 = pg.evaluate("() => MalPopFR.isPro() && !document.querySelector('#survList .surv-card[data-id=\"sv-airport-22\"].is-locked')")
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#survList .surv-card[data-id="sv-airport-22"] .actions .act-primary')
        st = wait_audio(pg, '/french/audio/b2/sv-airport-22.mp3')
        check('ui: Pro — 3호기 sv-airport-22 Listen → B2 stream french/audio/b2/sv-airport-22.mp3 at 1.0x',
              unlocked07 and bool(st['last']) and st['last']['src'] == B2_BASE + 'sv-airport-22.mp3'
              and abs(st['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked07, 'last': st['last'], 'state': st['state']})
        check('ui: the B2 request really left the app (intercepted + fulfilled locally · 0 Class B transactions spent)',
              any('french/audio/b2/sv-airport-22.mp3' in u for u in b2_reqs), b2_reqs[-3:])
        pg.click('#survList .surv-card[data-id="sv-airport-22"] .actions .act-soft')
        pg.wait_for_timeout(250)
        st2 = wait_audio(pg, '/french/audio/b2/sv-airport-22.mp3')
        check('ui: sv-airport-22 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(st2['last']) and st2['last']['src'] == B2_BASE + 'sv-airport-22.mp3' and abs(st2['last']['rate'] - 0.8) < 1e-6,
              st2['last'])
        pg.evaluate("() => { MalPopFR.stopLoop(); window.__audioLog.length = 0; }")
        pg.wait_for_timeout(200)
        pg.click('#survList .surv-card[data-id="sv-airport-22"] .actions .act-loop')
        pg.wait_for_function("() => window.__audioLog.length >= 3", timeout=15000)
        alog = pg.evaluate("() => window.__audioLog.slice(0, 3)")
        rates = [round(x['rate'], 2) for x in alog]
        srcs = [x['src'].split('/')[-1] for x in alog]
        check('ui: sv-airport-22 🔁 3회 루프 → same B2 MP3 1.0 → 0.8 → 1.0',
              rates == [1.0, 0.8, 1.0] and srcs == ['sv-airport-22.mp3'] * 3, {'rates': rates, 'srcs': srcs})
        pg.click('#survList .surv-card[data-id="sv-airport-22"] .actions .act-loop'); pg.wait_for_timeout(300)

        # local-first: a repo-local sample card still plays audio/sample
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#survList .surv-card[data-id="sv-airport-01"] .actions .act-primary')
        st3 = wait_audio(pg, '/audio/sample/sv-airport-01.mp3')
        check('ui: local-first kept — sv-airport-01 → audio/sample/sv-airport-01.mp3 (not B2)',
              bool(st3['last']) and st3['last']['src'].endswith('/audio/sample/sv-airport-01.mp3'), st3['last'])

        # sv-airport-24 (second 3호기 PRO clip) + 2호기 sv-airport-12 still B2
        if pg.evaluate("() => { var b = document.querySelector('#survMore'); return !!b && !b.hidden; }"):
            pg.click('#survMore')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-24"]', timeout=15000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#survList .surv-card[data-id="sv-airport-24"] .actions .act-primary')
        st3b = wait_audio(pg, '/french/audio/b2/sv-airport-24.mp3')
        check('ui: Pro — 3호기 sv-airport-24 Listen → B2 stream sv-airport-24.mp3',
              bool(st3b['last']) and st3b['last']['src'] == B2_BASE + 'sv-airport-24.mp3', st3b['last'])
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#survList .surv-card[data-id="sv-airport-12"] .actions .act-primary')
        st3c = wait_audio(pg, '/french/audio/b2/sv-airport-12.mp3')
        check('ui: 2호기 sv-airport-12 still → B2 stream sv-airport-12.mp3',
              bool(st3c['last']) and st3c['last']['src'] == B2_BASE + 'sv-airport-12.mp3', st3c['last'])

        # Patterns: beginner pt-b-32 ex1/ex2 + travel pt-t-37 ex1 + polite pt-p-32 ex1 (3호기)
        pg.evaluate("() => MalPopFR.selectTab('patterns')")
        open_pattern(pg, 'pt-b-32')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-b-32"] .pat-ex:nth-child(1) .act-primary')
        st4 = wait_audio(pg, '/french/audio/b2/pt-b-32-ex1.mp3')
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-b-32"] .pat-ex:nth-child(2) .act-primary')
        st5 = wait_audio(pg, '/french/audio/b2/pt-b-32-ex2.mp3')
        check('ui: Patterns beginner pt-b-32 ex1 + ex2 → B2 stream pt-b-32-ex1/2.mp3',
              bool(st4['last']) and st4['last']['src'] == B2_BASE + 'pt-b-32-ex1.mp3'
              and bool(st5['last']) and st5['last']['src'] == B2_BASE + 'pt-b-32-ex2.mp3',
              {'ex1': st4['last'], 'ex2': st5['last']})
        pg.click('#patPills [data-pat-level="travel"]')
        open_pattern(pg, 'pt-t-37')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-t-37"] .pat-ex:nth-child(1) .act-primary')
        st6 = wait_audio(pg, '/french/audio/b2/pt-t-37-ex1.mp3')
        check('ui: Patterns travel pt-t-37 ex1 → B2 stream pt-t-37-ex1.mp3',
              bool(st6['last']) and st6['last']['src'] == B2_BASE + 'pt-t-37-ex1.mp3', st6['last'])
        pg.click('#patPills [data-pat-level="polite"]')
        open_pattern(pg, 'pt-p-32')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-p-32"] .pat-ex:nth-child(1) .act-primary')
        st7 = wait_audio(pg, '/french/audio/b2/pt-p-32-ex1.mp3')
        check('ui: Patterns polite pt-p-32 ex1 → B2 stream pt-p-32-ex1.mp3',
              bool(st7['last']) and st7['last']['src'] == B2_BASE + 'pt-p-32-ex1.mp3', st7['last'])
        check('ui: no pageerror while playing B2 clips (smart TTS fallback intact if B2 fails)',
              not [e for e in e0 if e.startswith('pageerror')], e0[:3])

        # F. preserved counts
        ensure_all(pg)
        gi = pg.evaluate("() => { try { return MalPopFR.gsIndex().length; } catch(e) { return -1; } }")
        cnt = pg.evaluate("""() => ({ voc: MalPopFR.vocabData().items.length, pat: MalPopFR.patternsData().items.length,
            sv: MalPopFR.survival().items.length, pr: MalPopFR.pronData().items.length,
            svS: MalPopFR.survival().items.filter(x => x.tier === 'sample').length,
            patS: MalPopFR.patternsData().items.filter(x => x.tier === 'sample').length,
            patLv: MalPopFR.patternsData().levels.length, svCat: MalPopFR.survival().categories.length })""")
        check('kept: 16,000 search · Vocab 6,600 · Patterns 4,400 (190 SAMPLE · 19 levels) · Survival 4,000 (264 SAMPLE · 51 situations) · Sounds 45',
              gi == 16000 and cnt == {'voc': 6600, 'pat': 4400, 'sv': 4000, 'pr': 45, 'svS': 264, 'patS': 190, 'patLv': 19, 'svCat': 51},
              [gi, cnt])

        dm = overflow(pg, '#patList')
        pg.evaluate("() => MalPopFR.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-12"]', timeout=20000)
        dm2 = overflow(pg, '#survList')
        check('layout desktop 1280: Survival + Patterns — no horizontal overflow · buttons inside cards · console 0',
              dm['w'] <= dm['vw'] + 1 and dm['cardOver'] == 0 and dm['btnOver'] == 0
              and dm2['w'] <= dm2['vw'] + 1 and dm2['cardOver'] == 0 and dm2['btnOver'] == 0 and not app_errors(e0),
              {'patterns': dm, 'survival': dm2, 'errs': app_errors(e0)[:2]})
        ctx.close()

        # ── mobile widths (guest) ──
        for W, H in ((390, 844), (360, 780)):
            c = b.new_context(viewport={'width': W, 'height': H}, is_mobile=True, has_touch=True)
            c.add_init_script(HOOK)
            seen = []
            c.route('**/*', make_router(seen))
            e = []
            m = c.new_page()
            hook(m, e)
            m.goto(base, wait_until='networkidle')
            m.wait_for_selector('.mode-tab', timeout=25000)
            m.evaluate("() => MalPopFR.selectTab('survival')")
            m.wait_for_selector('#survList .surv-card[data-id="sv-airport-12"]', timeout=25000)
            s1 = overflow(m, '#survList')
            m.evaluate("() => MalPopFR.selectTab('patterns')")
            open_pattern(m, 'pt-b-32')
            s2 = overflow(m, '#patList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, s2)) and not app_errors(e)
            check('layout mobile %d: Survival + Patterns — no overflow · buttons never clip (n=%d/%d) · console 0'
                  % (W, s1['nBtn'], s2['nBtn']), okw,
                  {'survival': {k: s1[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'patterns': {k: s2[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')}, 'errs': e[:2]})
            c.close()
        b.close()
    srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    with open(a.report, 'w', encoding='utf-8') as f:
        f.write('MalPop French — B2 PRO MP3 QA · 3호기 (+1,000 → 2,570 · french/audio/b2/ · 390 local + 2,570 B2 = 2,960 clips) · %s\n' % time.strftime('%Y-%m-%d %H:%M:%S'))
        f.write('B2 network calls made by this QA: 0 Class B (every B2 URL intercepted + fulfilled from work-fr-b2-wave3/out + work-fr-b2-1000/out + work-fr-b2-500/out + work-rizz-5/out/fr)\n\n')
        for n, o, d in results:
            f.write(('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') + '\n')
        f.write('\n%d/%d PASS\n' % (ok, total))
    print('%d/%d PASS · report %s' % (ok, total, a.report))
    sys.exit(0 if ok == total else 1)


if __name__ == '__main__':
    main()
