#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop French — Backblaze B2 PRO MP3 QA · 17호기 Vocab PRO #4 (B2_AUDIO_MAP 14,638 → 15,638 · total 16,028 clips = 390 local + 15,638 B2 · Vocab PRO fourth batch 500 items × word + example).

B2 CLASS-B SAFE: this script never HEADs or GETs a Backblaze URL itself. Every B2 request the page makes is
intercepted in the browser and fulfilled from the local work out/ MP3s (the exact bytes uploaded to B2:
work-fr-b2-wave17/out for 17호기 + work-fr-b2-wave16/out for 16호기 + work-fr-b2-wave15/out for 15호기 + work-fr-b2-wave14/out for 14호기 + work-fr-b2-wave12/out for 12호기 + work-fr-b2-wave11/out for 11호기 + work-fr-b2-wave10/out for 10호기 + work-fr-b2-wave9/out for 9호기 + work-fr-b2-wave8/out for 8호기 + work-fr-b2-wave7/out for 7호기 + work-fr-b2-wave6/out for 6호기 + work-fr-b2-wave5/out for 5호기 + work-fr-b2-wave4/out for 4호기 + work-fr-b2-wave3/out for 3호기 + work-fr-b2-1000/out for 2호기 +
work-fr-b2-500/out for 1호기 + work-rizz-5/out/fr for the 70 Rizz clips), so the full <audio> path is exercised
at 0 Class B transactions.

A. repo  : audio/sample still exactly 390 MP3 (0 new repo MP3 · no audio/b2/) · SAMPLE_AUDIO_MAP 390 keys ·
           B2_AUDIO_MAP 15,638 keys / 15,638 unique ids / 0 overlap with the sample map · audio/b2_map.json mirror
           (15,638 keys · survival 3,659 · patterns 6,454 · rizz 93 · vibe 219 · textbook 225 · regional 632 ·
           connectors 356 · vocab 4,000) · 1호기…16호기 anchors intact + 17호기 anchors mapped · index.html app.js?v=20270101b2pro15638 + styles.css?v=20261231ux + id="vipPass" + privacy.html
B. http  : all 390 repo-local sample MP3 → 200 (localhost)
C. js    : sampleAudioFor() = repo-local first → B2 URL second (whitespace-normalised) → null third
D. ui    : guest Pro lock kept (Survival sv-nightlife-83 + Patterns pt-qu-140 · 9호기) · Pro → sv-nightlife-83 (1.0x ·
           0.8x · 3× loop) · sv-post-84 · sv3-optician-100 · 7호기 sv-train-68 · 6호기 sv-train-56 · 5호기 sv-train-44 still
           → B2 · local card sv-airport-01 still hits audio/sample · 8호기 Patterns qu pt-qu-110 · he pt-he-111 ·
           ph pt-ph-130 · st pt-st-124 · de pt-de-195 → B2 URL · 9호기 Patterns qu pt-qu-140 ex1+ex2 · op pt-op-182 ex2 ·
           st pt-st-182 ex2 · wo pt-wo-199 ex2 (last) · em pt-em-189 ex1 (defect-swap replacement) → B2 URL ·
           10호기 Patterns qu pt-qu-205 ex1+ex2 · op pt-op-183 ex2 · st pt-st-183 ex1 · wo pt-wo-266 ex2 (last) ·
           em pt-em-251 ex1 · so pt-so-257 ex2 (defect-swap replacement) → B2 URL ·
           11호기 Patterns qu pt-qu-268 ex1+ex2 · op pt-op-243 ex1 · st pt-st-300 ex2 (last) · em pt-em-255 ex1 ·
           Vibe vb-greeting-02-cas + vb-online-05-pol · Textbook tb-13-textbook · tb-121-real · tb-16-textbook → B2 URL ·
           12호기 Textbook tb-18-textbook + tb-60-real + tb-155-textbook · Regional (hermes More ▾ → tab) rg-qc-08
           us+other cards · rg-qc-07-other · rg-be-07-us · rg-south-07-us · Glue (More ▾) gw-004 word+ex · gw-171-ex → B2 URL ·
           13호기 (FINALE) Textbook tb-40/tb-48/tb-73/tb-117 textbook+real (Henri) · Regional rg-south-153 + rg-be-133 us+other (Henri) ·
           Glue gw-172 word+ex · gw-194-word 「dès que」 (Henri) · gw-200 word+ex → B2 URL ·
           14호기 (Vocab PRO first batch, 500 items × word+example) Vocab tab search + real 🔊 clicks: voc-greet-06 word 「à bientôt」 (Henri) +
           example 「À bientôt, Marie !」 (Denise) · voc-tech-43 「intelligence artificielle」 · voc-body-34-ex 「Les urgences sont ouvertes 24h/24.」 ·
           voc-clothes-112 「déboutonner」 + example (last) → B2 URL · guest lock kept on voc-greet-06 ·
           15호기 (Vocab PRO second batch, 500 items × word+example) Vocab tab search + real 🔊 clicks: voc-clothes-113 word 「nouer」 (Henri) +
           example 「Noue bien ton écharpe.」 (Denise) · voc-shop-069 「sous-total」 · voc-shop-246-ex 「La date de livraison est le 3 mars.」 ·
           voc-money-023 「distributeur automatique」 + example (last) → B2 URL · guest lock kept on voc-clothes-113 ·
           16호기 (Vocab PRO third batch, 500 items × word+example) Vocab tab search + real 🔊 clicks: voc-money-024 word 「guichet」 (Henri) +
           example 「Passez au guichet numéro trois.」 (Denise) · voc-money-084 「richesse」 · voc-nature-229-ex 「On offre du muguet le premier mai.」 ·
           voc-nature-230 「chrysanthème」 + example 「Des chrysanthèmes pour la Toussaint.」 (last) → B2 URL · guest lock kept on voc-money-024 ·
           17호기 (Vocab PRO fourth batch, 500 items × word+example) Vocab tab search + real 🔊 clicks: voc-nature-231 word 「perce-neige」 (Henri) +
           example 「Une perce-neige sous la neige.」 (Denise) · voc-sport-036 「ski」 · voc-sport-136-ex 「La défaite est difficile à accepter.」 ·
           voc-arts-141 「bibliothèque」 + example 「La bibliothèque municipale prête des livres à tous.」 (last) → B2 URL · guest lock kept on voc-nature-231
E. layout: desktop 1280 + mobile 390/360 · no horizontal overflow · buttons inside cards · console/pageerror 0
F. kept  : 16,000 search · Vocab 6,600 · Patterns 4,400 (190 SAMPLE) · Survival 4,000 (264 SAMPLE · 51 situations) · Sounds 45

Usage: python3 qa/verify_b2pro15638.py [--report qa/out/report_b2pro15638.txt]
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
VER = 'app.js?v=20270101b2pro15638'
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/french/audio/b2/'
B2_OUTS = ['/workspace/work-fr-b2-wave17/out', '/workspace/work-fr-b2-wave16/out', '/workspace/work-fr-b2-wave15/out', '/workspace/work-fr-b2-wave14/out', '/workspace/work-fr-b2-wave13/out', '/workspace/work-fr-b2-wave12/out', '/workspace/work-fr-b2-wave11/out', '/workspace/work-fr-b2-wave10/out', '/workspace/work-fr-b2-wave9/out', '/workspace/work-fr-b2-wave8/out', '/workspace/work-fr-b2-wave7/out', '/workspace/work-fr-b2-wave6/out', '/workspace/work-fr-b2-wave5/out', '/workspace/work-fr-b2-wave4/out', '/workspace/work-fr-b2-wave3/out', '/workspace/work-fr-b2-1000/out',
           '/workspace/work-fr-b2-500/out', '/workspace/work-rizz-5/out/fr']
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
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_b2pro15638.txt'))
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
    vb_ids = [v for v in bm.values() if v.startswith('vb-')]
    tb_ids = [v for v in bm.values() if v.startswith('tb-')]
    rg_ids = [v for v in bm.values() if v.startswith('rg-')]
    gw_ids = [v for v in bm.values() if v.startswith('gw-')]
    vc_ids = [v for v in bm.values() if v.startswith('voc-')]
    vc_word_ids = [v for v in vc_ids if not v.endswith('-ex')]
    vc_ex_ids = [v for v in vc_ids if v.endswith('-ex')]
    check('repo: B2_AUDIO_MAP 15,638 keys / 15,638 unique ids (Survival 3,659 + Patterns 6,454 + Rizz 93 + Vibe 219 + Textbook 225 + Regional 632 + Glue 356 + Vocab 4,000) / 0 shared key or id with the 390 local clips',
          len(bm) == 15638 and len(set(bm.values())) == 15638 and len(sv_ids) == 3659 and len(pt_ids) == 6454
          and len(rz_ids) == 93 and len(vb_ids) == 219 and len(tb_ids) == 225 and len(rg_ids) == 632
          and len(gw_ids) == 356 and len(vc_ids) == 4000 and len(vc_word_ids) == 2000 and len(vc_ex_ids) == 2000
          and not (set(bm) & set(mp)) and not (set(bm.values()) & set(sample_files)),
          {'keys': len(bm), 'ids': len(set(bm.values())), 'sv': len(sv_ids), 'pt': len(pt_ids), 'rz': len(rz_ids),
           'vb': len(vb_ids), 'tb': len(tb_ids), 'rg': len(rg_ids), 'gw': len(gw_ids), 'vc': len(vc_ids),
           'key_overlap': len(set(bm) & set(mp))})
    check('repo: B2_AUDIO_BASE / B2_AUDIO_DIR constants (french/ · audio/b2/)',
          base_v == 'https://f004.backblazeb2.com/file/malpop-audio/french/' and dir_v == 'audio/b2/',
          {'base': base_v, 'dir': dir_v})
    check('repo: B2 batch = Survival 3,659 + Patterns 6,454 (3,227 patterns × 2 examples · 100% of PRO patterns) + Rizz 93 + Vibe 219 + Textbook 225 (134 items) + Regional 632 (360 items) + Glue 356 (180 items) + Vocab 4,000 (2,000 PRO items × word + example · pairs never split)',
          len(sv_ids) == 3659 and len(pt_ids) == 6454
          and len(sv_ids) + len(pt_ids) + len(rz_ids) + len(vb_ids) + len(tb_ids) + len(rg_ids) + len(gw_ids) + len(vc_ids) == 15638
          and len({v.rsplit('-ex', 1)[0] for v in pt_ids}) == 3227
          and len({v.rsplit('-', 1)[0] for v in vb_ids}) == 80
          and len({v.rsplit('-', 1)[0] for v in tb_ids}) == 134
          and len({v.rsplit('-', 1)[0] for v in rg_ids}) == 360
          and len({v.rsplit('-', 1)[0] for v in gw_ids}) == 180
          and len({v[:-3] if v.endswith('-ex') else v for v in vc_ids}) == 2000
          and all(v + '.mp3' for v in vc_word_ids),
          {'sv': len(sv_ids), 'pt': len(pt_ids), 'rz': len(rz_ids), 'vb': len(vb_ids), 'tb': len(tb_ids),
           'rg': len(rg_ids), 'gw': len(gw_ids),
           'patterns': len({v.rsplit('-ex', 1)[0] for v in pt_ids}),
           'vibe_sets': len({v.rsplit('-', 1)[0] for v in vb_ids}), 'tb_items': len({v.rsplit('-', 1)[0] for v in tb_ids}),
           'rg_items': len({v.rsplit('-', 1)[0] for v in rg_ids}), 'gw_items': len({v.rsplit('-', 1)[0] for v in gw_ids})})
    check('repo: audio/b2_map.json = 15,638-key mirror of B2_AUDIO_MAP · prefix french/ · audio/b2/ · fr-FR-DeniseNeural (+ fr-FR-HenriNeural 2,014) · survival 3,659 · patterns 6,454 · rizz 93 · vibe 219 · textbook 225 · regional 632 · connectors 356 · vocab 4,000',
          bool(meta) and meta['count'] == 15638 and meta['map'] == bm and meta['prefix'] == 'french/'
          and meta['dir'] == 'audio/b2/' and meta['voice'] == 'fr-FR-DeniseNeural'
          and len(meta.get('survival', [])) == 3659 and len(meta.get('patterns', [])) == 6454
          and len(meta.get('rizz', [])) == 93 and len(meta.get('vibe', [])) == 219
          and len(meta.get('textbook', [])) == 225 and len(meta.get('regional', [])) == 632
          and len(meta.get('connectors', [])) == 356 and len(meta.get('vocab', [])) == 4000
          and meta.get('wave14', {}).get('count') == 1000 and meta.get('wave14', {}).get('vocab_items') == 500
          and meta.get('wave14', {}).get('next_cursor') == 'voc-clothes-113'
          and meta.get('wave15', {}).get('count') == 1000 and meta.get('wave15', {}).get('vocab_items') == 500
          and meta.get('wave15', {}).get('next_cursor') == 'voc-money-024'
          and meta.get('wave16', {}).get('count') == 1000 and meta.get('wave16', {}).get('vocab_items') == 500
          and meta.get('wave16', {}).get('next_cursor') == 'voc-nature-231'
          and meta.get('wave17', {}).get('count') == 1000 and meta.get('wave17', {}).get('vocab_items') == 500
          and meta.get('wave17', {}).get('next_cursor') == 'voc-arts-142',
          {'count': meta and meta.get('count'), 'map_eq': bool(meta) and meta['map'] == bm,
           'survival': meta and len(meta.get('survival', [])), 'patterns': meta and len(meta.get('patterns', [])),
           'rizz': meta and len(meta.get('rizz', [])), 'vibe': meta and len(meta.get('vibe', [])),
           'textbook': meta and len(meta.get('textbook', [])), 'regional': meta and len(meta.get('regional', [])),
           'connectors': meta and len(meta.get('connectors', [])), 'vocab': meta and len(meta.get('vocab', []))})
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
        "Quand est-ce que tu arrives ?": "pt-qu-019-ex1",
        "Le jardin est-il accessible aux fauteuils ?": "sv-sights-23"}
    w3_probe = {
        "Où puis-je prendre un taxi ?": "sv-airport-22",
        "Y a-t-il un train pour le centre-ville ?": "sv-airport-24",
        "Le hammam est-il mixte ?": "sv3-spa-030",
        "Comment ça va ?": "pt-b-32-ex1",
        "C'est très bon pour moi, merci.": "pt-t-37-ex1",
        "À mon avis, c'est la meilleure option.": "pt-p-32-ex1",
        "Pouvez-vous m'envoyer l'article ?": "pt-de-072-ex2"}
    w4_probe = {
        "Ce train va-t-il jusqu'à Nice ?": "sv-train-32",
        "Où sont les toilettes dans la station ?": "sv-metro-32",
        "Le contrat de gaz prend effet lundi.": "sv3-moving-040",
        "Pouvez-vous ouvrir la porte ?": "sv-errands-44",
        "Je vais à la gare.": "pt-b-52-ex1",
        "Je vais chez Paul.": "pt-b-52-ex2",
        "Je voudrais un taxi pour la gare, s'il vous plaît.": "pt-t-57-ex1",
        "Vous êtes bien le restaurant Le Sud ?": "pt-p-46-ex1",
        "Il faut confirmer le sac avant l'expédition.": "pt-de-095-ex2"}
    w5_probe = {
        "Où se trouve la sortie de la gare ?": "sv-train-44",
        "Ce bus s'arrête-il devant l'hôtel ?": "sv-metro-44",
        "Nous avons laissé un mot dans le hall.": "sv3-moving-053",
        "J'écris un message.": "pt-b-66-ex1",
        "J'écris une lettre.": "pt-b-66-ex2",
        "J'ai un sac en bagage cabine.": "pt-t-71-ex1",
        "Je vais résumer nos points d'accord.": "pt-p-60-ex1",
        "J'ai reçu le bon de livraison abîmé.": "pt-de-123-ex2"}
    w6_probe = {
        "Ce siège est-il réservé ?": "sv-train-56",
        "Le bus dessert-il l'université ?": "sv-metro-56",
        "Prépare ta pose, trois, deux, un !": "sv3-sns-062",
        "Tu viens avec nous ?": "pt-b-85-ex1",
        "Tu viens à la fête ?": "pt-b-85-ex2",
        "Je prends cinq minutes pour arriver.": "pt-t-96-ex1",
        "Je vous invite à découvrir notre nouveau menu.": "pt-p-74-ex1",
        "Je vérifie mon agenda et je te dis.": "pt-so-085-ex1",
        "Je regarde et je te tiens au courant.": "pt-so-085-ex2",
        "Je voudrais retourner l'entrepôt.": "pt-de-151-ex2"}
    w7_probe = {
        "Où est le distributeur automatique de billets ?": "sv-train-68",
        "Pouvez-vous m'écrire le nom de l'arrêt ?": "sv-metro-68",
        "Est-ce que les pâtes contiennent du gluten ?": "sv-delivery-82",
        "Bonne réunion à tous !": "pt-p-89-ex1",
        "Bonne réunion et à tout à l'heure.": "pt-p-89-ex2",
        "C'est combien ?": "pt-qu-093-ex1",
        "Je ne peux pas bouger.": "pt-he-109-ex1",
        "Je voudrais faire réparer ma montre.": "pt-sh-124-ex1",
        "Pouvez-vous suivre le sac ?": "pt-de-175-ex2",
        "L'été apporte souvent le brouillard.": "pt-na-181-ex2"}
    w8_probe = {
        "Est-ce que le groupe joue en acoustique ?": "sv-nightlife-83",
        "Est-ce que je peux venir chercher mon colis demain ?": "sv-post-84",
        "Combien coûte le changement de verres seulement ?": "sv3-optician-100",
        "J'aime bien la façon dont tu ris.": "rz-cute-03",
        "Vous avez un goût sûr.": "rz-classy-09",
        "C'est à qui ?": "pt-qu-110-ex1",
        "Quelqu'un peut m'aider ?": "pt-he-111-ex1",
        "Le site est-il fiable ?": "pt-ph-130-ex2",
        "J'ai vu qu'il neigeait.": "pt-st-124-ex2",
        "Je voudrais annuler le sac.": "pt-de-195-ex2"}
    w9_probe = {
        "Tu as mis mon sac où ?": "pt-qu-140-ex1",
        "Tu as garé la voiture où ?": "pt-qu-140-ex2",
        "Le mieux, c'est de réserver.": "pt-op-126-ex1",
        "Tu ferais mieux de partir.": "pt-op-182-ex2",
        "Au même moment, le téléphone a sonné.": "pt-st-182-ex2",
        "On attend encore un peu ?": "pt-wo-199-ex2",
        "Ne t'énerve pas.": "pt-em-189-ex1",
        "Ne vous énervez pas.": "pt-em-189-ex2",
        "Je voudrais un forfait data.": "pt-ph-189-ex2",
        "J'ai un hématome au bras.": "pt-he-222-ex2",
        "Est-ce que l'eau chaude est incluse dans les charges ?": "sv-rent-100"}
    w10_probe = {
        "Qu'est-ce que tu as fait ce week-end ?": "pt-qu-205-ex1",
        "Qu'est-ce que tu as fait hier ?": "pt-qu-205-ex2",
        "Tu ferais mieux de ne pas attendre.": "pt-op-183-ex1",
        "Tu ferais mieux de ne pas insister.": "pt-op-183-ex2",
        "Pour finir, on a trinqué.": "pt-st-183-ex1",
        "À plus tard !": "pt-so-194-ex1",
        "J'ai terminé ma partie.": "pt-wo-266-ex2",
        "Ça me coupe le souffle.": "pt-em-251-ex1",
        "Vous pouvez me l'emballer ?": "pt-sh-295-ex1",
        "Je suis enceinte de deux mois.": "pt-he-284-ex1",
        "Enregistre un message vocal.": "pt-ph-247-ex1",
        "Je ne dirais pas non.": "pt-so-257-ex1",
        "Je ne dis pas non.": "pt-so-257-ex2"}
    w11_probe = {
        "En français, on dit comment ?": "pt-qu-268-ex1",
        "On dit comment en français ?": "pt-qu-268-ex2",
        "On dit que le café est bon ici.": "pt-op-243-ex1",
        "C'était la première fois que je conduisais.": "pt-st-239-ex1",
        "Je m'en souviendrai longtemps.": "pt-st-300-ex2",
        "C'est génial !": "pt-em-255-ex1",
        "Voici ma localisation.": "pt-ph-249-ex1",
        "Salut, moi c'est Léa.": "vb-greeting-02-cas",
        "Bonne journée, à bientôt.": "vb-online-05-pol",
        "Je désire un café, s'il vous plaît.": "tb-13-textbook",
        "Il pleut des cordes.": "tb-121-real",
        "Puis-je avoir de l'eau, s'il vous plaît ?": "tb-16-textbook"}
    w12_probe = {
        "Quel est le prix de cet article ?": "tb-18-textbook",
        "Bon courage !": "tb-60-real",
        "Êtes-vous prêt ?": "tb-155-textbook",
        "Tu fais quoi cette fin de semaine ?": "rg-qc-07-other",
        "Je vais faire les courses.": "rg-qc-08-us",
        "Je vais faire l'épicerie.": "rg-qc-08-other",
        "Une salade d'endives.": "rg-be-07-us",
        "Ils ont une belle maison de campagne.": "rg-south-07-us",
        "Et donc": "rg-south-200-other",
        "pourtant": "gw-004-word",
        "C'est facile, pourtant personne ne le fait.": "gw-004-ex",
        "Tu permets ? Je passe devant. / Vous permettez ?": "gw-171-ex"}
    w13_probe = {
        "C'est top !": "tb-40-real",
        "C'est formidable.": "tb-40-textbook",
        "Grouille-toi !": "tb-48-real",
        "Il faudrait se dépêcher.": "tb-48-textbook",
        "Y a rien.": "tb-73-real",
        "Il n'y a rien.": "tb-73-textbook",
        "Tout droit.": "tb-117-real",
        "Veuillez poursuivre tout droit.": "tb-117-textbook",
        "Le bus du centre-ville": "rg-south-153-us",
        "Le bus": "rg-south-153-other",
        "Le périphérique": "rg-be-133-us",
        "Le ring": "rg-be-133-other",
        "tu veux dire ? / vous voulez dire ?": "gw-172-word",
        "Tu veux dire qu'il a refusé ? / Vous voulez dire qu'il a refusé ?": "gw-172-ex",
        "dès que": "gw-194-word",
        "sans que": "gw-200-word",
        "Il est parti sans que je le voie.": "gw-200-ex"}
    w14_probe = {
        "à bientôt": "voc-greet-06",
        "À bientôt, Marie !": "voc-greet-06-ex",
        "intelligence artificielle": "voc-tech-43",
        "L'intelligence artificielle aide à traduire.": "voc-tech-43-ex",
        "Les urgences sont ouvertes 24h/24.": "voc-body-34-ex",
        "déboutonner": "voc-clothes-112",
        "Il déboutonne son col en arrivant.": "voc-clothes-112-ex"}
    w15_probe = {
        "nouer": "voc-clothes-113",
        "Noue bien ton écharpe.": "voc-clothes-113-ex",
        "sous-total": "voc-shop-069",
        "Vérifiez le sous-total avant de payer.": "voc-shop-069-ex",
        "La date de livraison est le 3 mars.": "voc-shop-246-ex",
        "distributeur automatique": "voc-money-023",
        "Le distributeur automatique est à l'intérieur.": "voc-money-023-ex"}
    w16_probe = {
        "guichet": "voc-money-024",
        "Passez au guichet numéro trois.": "voc-money-024-ex",
        "richesse": "voc-money-084",
        "La richesse ne fait pas le bonheur.": "voc-money-084-ex",
        "On offre du muguet le premier mai.": "voc-nature-229-ex",
        "chrysanthème": "voc-nature-230",
        "Des chrysanthèmes pour la Toussaint.": "voc-nature-230-ex"}
    w17_probe = {
        "perce-neige": "voc-nature-231",
        "Une perce-neige sous la neige.": "voc-nature-231-ex",
        "ski": "voc-sport-036",
        "La défaite est difficile à accepter.": "voc-sport-136-ex",
        "bibliothèque": "voc-arts-141",
        "La bibliothèque municipale prête des livres à tous.": "voc-arts-141-ex",
        "Une reliure en cuir rouge.": "voc-arts-140-ex"}
    check('repo: 7 legacy keys intact · 6 1호기 · 5 2호기 · 7 3호기 · 9 4호기 · 8 5호기 · 10 6호기 · 10 7호기 · 10 8호기 keys kept · 11 9호기 keys (incl. the sv-rent-100 apostrophe fix) · 13 10호기 · 12 11호기 · 12 12호기 · 17 13호기 · 7 14호기 · 7 15호기 · 7 16호기 · 7 17호기 keys point at french/audio/b2/<id>.mp3',
          all(mp.get(k) == v for k, v in legacy_probe.items())
          and all(bm.get(k) == v for k, v in w1_probe.items())
          and all(bm.get(k) == v for k, v in w2_probe.items())
          and all(bm.get(k) == v for k, v in w3_probe.items())
          and all(bm.get(k) == v for k, v in w4_probe.items())
          and all(bm.get(k) == v for k, v in w5_probe.items())
          and all(bm.get(k) == v for k, v in w6_probe.items())
          and all(bm.get(k) == v for k, v in w7_probe.items())
          and all(bm.get(k) == v for k, v in w8_probe.items())
          and all(bm.get(k) == v for k, v in w9_probe.items())
          and all(bm.get(k) == v for k, v in w10_probe.items())
          and all(bm.get(k) == v for k, v in w11_probe.items())
          and all(bm.get(k) == v for k, v in w12_probe.items())
          and all(bm.get(k) == v for k, v in w13_probe.items())
          and all(bm.get(k) == v for k, v in w14_probe.items())
          and all(bm.get(k) == v for k, v in w15_probe.items())
          and all(bm.get(k) == v for k, v in w16_probe.items())
          and all(bm.get(k) == v for k, v in w17_probe.items()),
          {'missing_legacy': [k for k in legacy_probe if mp.get(k) != legacy_probe[k]],
           'bad_w1': [k for k in w1_probe if bm.get(k) != w1_probe[k]],
           'bad_w2': [k for k in w2_probe if bm.get(k) != w2_probe[k]],
           'bad_w3': [k for k in w3_probe if bm.get(k) != w3_probe[k]],
           'bad_w4': [k for k in w4_probe if bm.get(k) != w4_probe[k]],
           'bad_w5': [k for k in w5_probe if bm.get(k) != w5_probe[k]],
           'bad_w6': [k for k in w6_probe if bm.get(k) != w6_probe[k]],
           'bad_w7': [k for k in w7_probe if bm.get(k) != w7_probe[k]],
           'bad_w8': [k for k in w8_probe if bm.get(k) != w8_probe[k]],
           'bad_w9': [k for k in w9_probe if bm.get(k) != w9_probe[k]],
           'bad_w10': [k for k in w10_probe if bm.get(k) != w10_probe[k]],
           'bad_w11': [k for k in w11_probe if bm.get(k) != w11_probe[k]],
           'bad_w12': [k for k in w12_probe if bm.get(k) != w12_probe[k]],
           'bad_w13': [k for k in w13_probe if bm.get(k) != w13_probe[k]],
           'bad_w14': [k for k in w14_probe if bm.get(k) != w14_probe[k]],
           'bad_w15': [k for k in w15_probe if bm.get(k) != w15_probe[k]],
           'bad_w16': [k for k in w16_probe if bm.get(k) != w16_probe[k]],
           'bad_w17': [k for k in w17_probe if bm.get(k) != w17_probe[k]]})
    check('repo: index.html loads ' + VER + ' · styles.css?v=20261231ux · id="vipPass" · privacy.html kept',
          ('<script src="%s"></script>' % VER) in idx and 'styles.css?v=20261231ux' in idx
          and 'id="vipPass"' in idx and os.path.exists(os.path.join(ROOT, 'privacy.html')), '')
    check('repo: 390 sample MP3 all distinct (size) · every B2 clip id unique',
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

    def search_surv(pg, text, fid, ms=8000):
        """Survival search finds any card in the 4,000-item list (wave-4 cards sit deep inside categories)."""
        pg.evaluate("() => MalPopFR.selectTab('survival')")
        pg.wait_for_selector('#survSearch', timeout=25000)
        pg.fill('#survSearch', text)
        w = 0
        while w < ms:
            if pg.evaluate("(id) => !!document.querySelector('#survList .surv-card[data-id=\"' + id + '\"]')", fid):
                return True
            pg.wait_for_timeout(200); w += 200
        return False

    def search_pat(pg, text, pid, ms=8000):
        pg.evaluate("() => MalPopFR.selectTab('patterns')")
        pg.wait_for_selector('#patSearch', timeout=25000)
        pg.fill('#patSearch', text)
        w = 0
        while w < ms:
            if pg.evaluate("(id) => !!document.querySelector('#patList .pat-card[data-id=\"' + id + '\"]')", pid):
                return True
            pg.wait_for_timeout(200); w += 200
        return False

    def search_voc(pg, text, vid, ms=8000):
        """Vocab tab search finds any word in the 6,600-item list (12 per page → #vocMore pages if needed)."""
        pg.evaluate("() => MalPopFR.selectTab('vocab')")
        pg.wait_for_selector('#vocSearch', timeout=25000)
        pg.fill('#vocSearch', text)
        w = 0
        q = "(id) => !!document.querySelector('#vocList .voc-card[data-id=\"' + id + '\"]')"
        while w < ms:
            if pg.evaluate(q, vid):
                return True
            btn = pg.query_selector('#vocMore')
            if btn and btn.is_visible():
                btn.click()
                pg.wait_for_timeout(150)
                w += 150
                continue
            pg.wait_for_timeout(200); w += 200
        return pg.evaluate(q, vid)

    def clear_search(pg, sel):
        pg.fill(sel, '')
        pg.wait_for_timeout(300)

    def open_tab(pg, tab):
        """Hermes v1.0: vibe · rizz · regional · connectors · quiz tabs live in the More ▾ drawer — open it first."""
        hidden = pg.evaluate('(t) => { const el = document.querySelector(".mode-tab[data-tab=" + JSON.stringify(t) + "]"); return !!el && el.classList.contains("hx-x") && el.getBoundingClientRect().width === 0; }', tab)
        if hidden:
            if not pg.is_visible('#hxMoreBtn'):
                pg.evaluate('() => window.scrollTo(0, 0)')
                pg.wait_for_timeout(400)
            pg.click('#hxMoreBtn')
            pg.wait_for_timeout(450)
        pg.click('.mode-tab[data-tab="%s"]' % tab)
        pg.wait_for_timeout(350)

    def reveal_conn(pg, gid, max_clicks=25):
        """Glue Words list paginates 12 per #connMore click — open pages until the card exists in the DOM."""
        q = '(id) => !!document.querySelector("#connList .gw-card[data-id=\\"" + id + "\\"]")'
        for _ in range(max_clicks):
            if pg.evaluate(q, gid):
                return True
            btn = pg.query_selector('#connMore')
            if not btn or not btn.is_visible():
                break
            btn.click()
            pg.wait_for_timeout(120)
        return pg.evaluate(q, gid)

    def overflow2(pg, root):
        """Glue (.gw-card) + Regional (.cmp-card) cards — visible buttons only."""
        return pg.evaluate("""(root) => {
          const cards = Array.from(document.querySelectorAll(root + ' .gw-card, ' + root + ' .cmp-card'));
          let cardOver = 0, btnOver = 0, nBtn = 0, bad = [];
          for (const c of cards) {
            if (c.scrollWidth > c.clientWidth + 1) cardOver++;
            const cr = c.getBoundingClientRect();
            for (const b of c.querySelectorAll('button')) {
              const r = b.getBoundingClientRect();
              if (r.width === 0 || r.height === 0) continue;
              nBtn++;
              if (r.right > cr.right + 1 || r.left < cr.left - 1) { btnOver++; if (bad.length < 3) bad.push(b.textContent.trim().slice(0, 12)); }
            }
          }
          return {w: document.documentElement.scrollWidth, vw: window.innerWidth, cards: cards.length, cardOver, nBtn, btnOver, bad};
        }""", root)

    def overflow(pg, root):
        return pg.evaluate("""(root) => {
          const cards = Array.from(document.querySelectorAll(root + ' .card, ' + root + ' .surv-card, ' + root + ' .pat-card'));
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
        check('ui: page loads ' + VER + ' · MalPopFR.b2AudioMap 15,638 keys · b2AudioBase french/',
              src == VER and pg.evaluate("() => Object.keys(MalPopFR.b2AudioMap || {}).length") == 15638
              and pg.evaluate("() => (MalPopFR.b2AudioBase || '').indexOf('/malpop-audio/french/') > 0"), src)

        js = pg.evaluate("""() => ({
            w17a: MalPopFR.sampleAudioFor("perce-neige"),
            w17b: MalPopFR.sampleAudioFor("  Une   perce-neige sous la neige. "),
            w17c: MalPopFR.sampleAudioFor("ski"),
            w17d: MalPopFR.sampleAudioFor("La défaite est difficile à accepter."),
            w17e: MalPopFR.sampleAudioFor("bibliothèque"),
            w17f: MalPopFR.sampleAudioFor("La bibliothèque municipale prête des livres à tous."),
            w17g: MalPopFR.sampleAudioFor("Une reliure en cuir rouge."),
            w16a: MalPopFR.sampleAudioFor("guichet"),
            w16b: MalPopFR.sampleAudioFor("  Passez   au guichet numéro trois. "),
            w16c: MalPopFR.sampleAudioFor("richesse"),
            w16d: MalPopFR.sampleAudioFor("On offre du muguet le premier mai."),
            w16e: MalPopFR.sampleAudioFor("chrysanthème"),
            w16f: MalPopFR.sampleAudioFor("Des chrysanthèmes pour la Toussaint."),
            w16g: MalPopFR.sampleAudioFor("La richesse ne fait pas le bonheur."),
            w15a: MalPopFR.sampleAudioFor("nouer"),
            w15b: MalPopFR.sampleAudioFor("  Noue   bien ton écharpe. "),
            w15c: MalPopFR.sampleAudioFor("sous-total"),
            w15d: MalPopFR.sampleAudioFor("La date de livraison est le 3 mars."),
            w15e: MalPopFR.sampleAudioFor("distributeur automatique"),
            w15f: MalPopFR.sampleAudioFor("Le distributeur automatique est à l'intérieur."),
            w15g: MalPopFR.sampleAudioFor("Vérifiez le sous-total avant de payer."),
            w14a: MalPopFR.sampleAudioFor("à bientôt"),
            w14b: MalPopFR.sampleAudioFor("  À bientôt,   Marie ! "),
            w14c: MalPopFR.sampleAudioFor("intelligence artificielle"),
            w14d: MalPopFR.sampleAudioFor("déboutonner"),
            w14e: MalPopFR.sampleAudioFor("Il déboutonne son col en arrivant."),
            w14f: MalPopFR.sampleAudioFor("Les urgences sont ouvertes 24h/24."),
            w13a: MalPopFR.sampleAudioFor("C'est top !"),
            w13b: MalPopFR.sampleAudioFor("  Le bus "),
            w13c: MalPopFR.sampleAudioFor("dès que"),
            w13d: MalPopFR.sampleAudioFor("sans que"),
            w13e: MalPopFR.sampleAudioFor("Il est parti sans que je le voie."),
            w13f: MalPopFR.sampleAudioFor("Le ring"),
            w13g: MalPopFR.sampleAudioFor("Tout droit."),
            w13h: MalPopFR.sampleAudioFor("tu veux dire ? / vous voulez dire ?"),
            w12a: MalPopFR.sampleAudioFor("Quel est le prix de cet article ?"),
            w12b: MalPopFR.sampleAudioFor("  Tu fais quoi   cette fin de semaine ? "),
            w12c: MalPopFR.sampleAudioFor("pourtant"),
            w12d: MalPopFR.sampleAudioFor("C'est facile, pourtant personne ne le fait."),
            w12e: MalPopFR.sampleAudioFor("Êtes-vous prêt ?"),
            w12f: MalPopFR.sampleAudioFor("Tu permets ? Je passe devant. / Vous permettez ?"),
            w12g: MalPopFR.sampleAudioFor("Bon courage !"),
            w12h: MalPopFR.sampleAudioFor("Une salade d'endives."),
            w11: MalPopFR.sampleAudioFor("En français, on dit comment ?"),
            w11b: MalPopFR.sampleAudioFor("  Je m'en souviendrai   longtemps. "),
            w11c: MalPopFR.sampleAudioFor("Salut, moi c'est Léa."),
            w11d: MalPopFR.sampleAudioFor("Il pleut des cordes."),
            w11e: MalPopFR.sampleAudioFor("C'est génial !"),
            w11f: MalPopFR.sampleAudioFor("Puis-je avoir de l'eau, s'il vous plaît ?"),
            w10: MalPopFR.sampleAudioFor("Qu'est-ce que tu as fait ce week-end ?"),
            w10b: MalPopFR.sampleAudioFor("  J'ai terminé   ma partie. "),
            w10c: MalPopFR.sampleAudioFor("Ça me coupe le souffle."),
            w10d: MalPopFR.sampleAudioFor("Je ne dis pas non."),
            w9: MalPopFR.sampleAudioFor("Tu as mis mon sac où ?"),
            w9b: MalPopFR.sampleAudioFor('  On attend   encore un peu ? '),
            w9c: MalPopFR.sampleAudioFor("Ne t'énerve pas."),
            w9d: MalPopFR.sampleAudioFor("Est-ce que l'eau chaude est incluse dans les charges ?"),
            w8: MalPopFR.sampleAudioFor("Est-ce que le groupe joue en acoustique ?"),
            w8b: MalPopFR.sampleAudioFor('  Combien coûte le changement de verres   seulement ? '),
            w8r: MalPopFR.sampleAudioFor("J'aime bien la façon dont tu ris."),
            w8p: MalPopFR.sampleAudioFor("C'est à qui ?"),
            w7: MalPopFR.sampleAudioFor("Où est le distributeur automatique de billets ?"),
            w7p: MalPopFR.sampleAudioFor('  Est-ce que les pâtes   contiennent du gluten ? '),
            w7q: MalPopFR.sampleAudioFor("Bonne réunion à tous !"),
            w6: MalPopFR.sampleAudioFor("Ce siège est-il réservé ?"),
            w6p: MalPopFR.sampleAudioFor('  Prépare ta pose,   trois, deux, un ! '),
            w5: MalPopFR.sampleAudioFor("Où se trouve la sortie de la gare ?"),
            w5p: MalPopFR.sampleAudioFor('  Nous avons   laissé un mot dans le hall. '),
            w4: MalPopFR.sampleAudioFor("Ce train va-t-il jusqu'à Nice ?"),
            w4p: MalPopFR.sampleAudioFor('  Pouvez-vous   ouvrir la porte ? '),
            w3: MalPopFR.sampleAudioFor('Où puis-je prendre un taxi ?'),
            w2: MalPopFR.sampleAudioFor("J'ai un ordinateur dans mon sac."),
            w1: MalPopFR.sampleAudioFor('Combien de bagages puis-je enregistrer ?'),
            local: MalPopFR.sampleAudioFor("Où est l'enregistrement ?"),
            none: MalPopFR.sampleAudioFor('zzz not a mapped sentence zzz'),
            fn: MalPopFR.b2AudioFor('Le contrat de gaz prend effet lundi.'),
            fn0: MalPopFR.b2AudioFor('zzz not a mapped sentence zzz')
        })""")
        check('js: sampleAudioFor() = local file first → B2 URL second (whitespace-normalised) → null third',
              js['local'] == 'audio/sample/sv-airport-01.mp3' and js['w11'] == B2_BASE + 'pt-qu-268-ex1.mp3'
              and js['w14a'] == B2_BASE + 'voc-greet-06.mp3' and js['w14b'] == B2_BASE + 'voc-greet-06-ex.mp3'
              and js['w14c'] == B2_BASE + 'voc-tech-43.mp3' and js['w14d'] == B2_BASE + 'voc-clothes-112.mp3'
              and js['w14e'] == B2_BASE + 'voc-clothes-112-ex.mp3' and js['w14f'] == B2_BASE + 'voc-body-34-ex.mp3'
              and js['w15a'] == B2_BASE + 'voc-clothes-113.mp3' and js['w15b'] == B2_BASE + 'voc-clothes-113-ex.mp3'
              and js['w15c'] == B2_BASE + 'voc-shop-069.mp3' and js['w15d'] == B2_BASE + 'voc-shop-246-ex.mp3'
              and js['w15e'] == B2_BASE + 'voc-money-023.mp3' and js['w15f'] == B2_BASE + 'voc-money-023-ex.mp3'
              and js['w15g'] == B2_BASE + 'voc-shop-069-ex.mp3'
              and js['w16a'] == B2_BASE + 'voc-money-024.mp3' and js['w16b'] == B2_BASE + 'voc-money-024-ex.mp3'
              and js['w16c'] == B2_BASE + 'voc-money-084.mp3' and js['w16d'] == B2_BASE + 'voc-nature-229-ex.mp3'
              and js['w16e'] == B2_BASE + 'voc-nature-230.mp3' and js['w16f'] == B2_BASE + 'voc-nature-230-ex.mp3'
              and js['w16g'] == B2_BASE + 'voc-money-084-ex.mp3'
              and js['w17a'] == B2_BASE + 'voc-nature-231.mp3' and js['w17b'] == B2_BASE + 'voc-nature-231-ex.mp3'
              and js['w17c'] == B2_BASE + 'voc-sport-036.mp3' and js['w17d'] == B2_BASE + 'voc-sport-136-ex.mp3'
              and js['w17e'] == B2_BASE + 'voc-arts-141.mp3' and js['w17f'] == B2_BASE + 'voc-arts-141-ex.mp3'
              and js['w17g'] == B2_BASE + 'voc-arts-140-ex.mp3'
              and js['w13a'] == B2_BASE + 'tb-40-real.mp3' and js['w13b'] == B2_BASE + 'rg-south-153-other.mp3'
              and js['w13c'] == B2_BASE + 'gw-194-word.mp3' and js['w13d'] == B2_BASE + 'gw-200-word.mp3'
              and js['w13e'] == B2_BASE + 'gw-200-ex.mp3' and js['w13f'] == B2_BASE + 'rg-be-133-other.mp3'
              and js['w13g'] == B2_BASE + 'tb-117-real.mp3' and js['w13h'] == B2_BASE + 'gw-172-word.mp3'
              and js['w12a'] == B2_BASE + 'tb-18-textbook.mp3' and js['w12b'] == B2_BASE + 'rg-qc-07-other.mp3'
              and js['w12c'] == B2_BASE + 'gw-004-word.mp3' and js['w12d'] == B2_BASE + 'gw-004-ex.mp3'
              and js['w12e'] == B2_BASE + 'tb-155-textbook.mp3' and js['w12f'] == B2_BASE + 'gw-171-ex.mp3'
              and js['w12g'] == B2_BASE + 'tb-60-real.mp3' and js['w12h'] == B2_BASE + 'rg-be-07-us.mp3'
              and js['w11b'] == B2_BASE + 'pt-st-300-ex2.mp3' and js['w11c'] == B2_BASE + 'vb-greeting-02-cas.mp3'
              and js['w11d'] == B2_BASE + 'tb-121-real.mp3' and js['w11e'] == B2_BASE + 'pt-em-255-ex1.mp3'
              and js['w11f'] == B2_BASE + 'tb-16-textbook.mp3'
              and js['w10'] == B2_BASE + 'pt-qu-205-ex1.mp3'
              and js['w10b'] == B2_BASE + 'pt-wo-266-ex2.mp3' and js['w10c'] == B2_BASE + 'pt-em-251-ex1.mp3'
              and js['w10d'] == B2_BASE + 'pt-so-257-ex2.mp3'
              and js['w9'] == B2_BASE + 'pt-qu-140-ex1.mp3'
              and js['w9b'] == B2_BASE + 'pt-wo-199-ex2.mp3' and js['w9c'] == B2_BASE + 'pt-em-189-ex1.mp3'
              and js['w8'] == B2_BASE + 'sv-nightlife-83.mp3'
              and js['w8b'] == B2_BASE + 'sv3-optician-100.mp3' and js['w8r'] == B2_BASE + 'rz-cute-03.mp3'
              and js['w8p'] == B2_BASE + 'pt-qu-110-ex1.mp3'
              and js['w7'] == B2_BASE + 'sv-train-68.mp3'
              and js['w7p'] == B2_BASE + 'sv-delivery-82.mp3' and js['w7q'] == B2_BASE + 'pt-p-89-ex1.mp3'
              and js['w6'] == B2_BASE + 'sv-train-56.mp3'
              and js['w6p'] == B2_BASE + 'sv3-sns-062.mp3' and js['w5'] == B2_BASE + 'sv-train-44.mp3'
              and js['w5p'] == B2_BASE + 'sv3-moving-053.mp3' and js['w4'] == B2_BASE + 'sv-train-32.mp3'
              and js['w4p'] == B2_BASE + 'sv-errands-44.mp3' and js['w3'] == B2_BASE + 'sv-airport-22.mp3'
              and js['w2'] == B2_BASE + 'sv-airport-12.mp3' and js['w1'] == B2_BASE + 'sv-airport-07.mp3'
              and js['none'] is None and js['fn'] == B2_BASE + 'sv3-moving-040.mp3' and js['fn0'] is None, js)

        # guest lock on the new 8호기 PRO survival clip (survival search → sv-nightlife-83)
        gotv = search_voc(pg, "à bientôt", 'voc-greet-06')
        locked14 = gotv and pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\"voc-greet-06\"].is-locked')")
        check('ui: guest — 14호기 PRO Vocab card voc-greet-06 「à bientôt」 stays locked (Pro gate kept)', bool(locked14), {'found': gotv, 'locked': locked14})
        check('ui: guest — no B2 request for the locked 14호기 Vocab PRO card (0 Class B)', len(b2_reqs) == 0, b2_reqs[:3])
        gotv15 = search_voc(pg, "nouer", 'voc-clothes-113')
        locked15 = gotv15 and pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\"voc-clothes-113\"].is-locked')")
        check('ui: guest — 15호기 PRO Vocab card voc-clothes-113 「nouer」 stays locked (Pro gate kept)', bool(locked15), {'found': gotv15, 'locked': locked15})
        check('ui: guest — no B2 request for the locked 15호기 Vocab PRO card (0 Class B)', len(b2_reqs) == 0, b2_reqs[:3])
        gotv16 = search_voc(pg, "guichet", 'voc-money-024')
        locked16 = gotv16 and pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\"voc-money-024\"].is-locked')")
        check('ui: guest — 16호기 PRO Vocab card voc-money-024 「guichet」 stays locked (Pro gate kept)', bool(locked16), {'found': gotv16, 'locked': locked16})
        check('ui: guest — no B2 request for the locked 16호기 Vocab PRO card (0 Class B)', len(b2_reqs) == 0, b2_reqs[:3])
        gotv17 = search_voc(pg, "perce-neige", 'voc-nature-231')
        locked17 = gotv17 and pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\"voc-nature-231\"].is-locked')")
        check('ui: guest — 17호기 PRO Vocab card voc-nature-231 「perce-neige」 stays locked (Pro gate kept)', bool(locked17), {'found': gotv17, 'locked': locked17})
        check('ui: guest — no B2 request for the locked 17호기 Vocab PRO card (0 Class B)', len(b2_reqs) == 0, b2_reqs[:3])
        got = search_surv(pg, "Est-ce que le groupe joue en acoustique ?", 'sv-nightlife-83')
        locked4 = got and pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\"sv-nightlife-83\"].is-locked')")
        check('ui: guest — 8호기 PRO clip sv-nightlife-83 stays locked (Pro gate kept)',
              bool(locked4) and pg.evaluate("() => MalPopFR.isPro()") is False, {'found': got, 'locked': locked4})
        check('ui: guest — no B2 request was made for a locked PRO card (0 Class B)', len(b2_reqs) == 0, b2_reqs[:3])
        got9 = search_pat(pg, 'Tu as mis mon sac', 'pt-qu-140')
        locked9 = got9 and pg.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\"pt-qu-140\"].is-locked')")
        check('ui: guest — 9호기 PRO pattern pt-qu-140 stays locked (Pro gate kept)', bool(locked9), {'found': got9})
        got10 = search_pat(pg, 'tu as fait ce week-end', 'pt-qu-205')
        locked10 = got10 and pg.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\"pt-qu-205\"].is-locked')")
        check('ui: guest — 10호기 PRO pattern pt-qu-205 stays locked (Pro gate kept)', bool(locked10), {'found': got10})
        got11 = search_pat(pg, 'En français, on dit comment', 'pt-qu-268')
        locked11 = got11 and pg.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\"pt-qu-268\"].is-locked')")
        check('ui: guest — 11호기 PRO pattern pt-qu-268 stays locked (Pro gate kept)', bool(locked11), {'found': got11})
        open_tab(pg, 'regional')
        pg.wait_for_selector('#dialList .cmp-card[data-dial="rg-qc-07"]', timeout=20000)
        locked12r = pg.evaluate("() => !!document.querySelector('#dialList .cmp-card[data-dial=\"rg-qc-07\"].is-locked')")
        check('ui: guest — 12호기 PRO Regional card rg-qc-07 stays locked (Pro gate kept · hermes More ▾ tab)', bool(locked12r), {'locked': locked12r})
        pg.wait_for_selector('#dialList .cmp-card[data-dial="rg-be-133"]', timeout=20000)
        locked13r = pg.evaluate("() => !!document.querySelector('#dialList .cmp-card[data-dial=\"rg-be-133\"].is-locked')")
        check('ui: guest — 13호기 PRO Regional card rg-be-133 stays locked (Pro gate kept · hermes More ▾ tab)', bool(locked13r), {'locked': locked13r})
        open_tab(pg, 'connectors')
        pg.wait_for_selector('#connList .gw-card[data-id="gw-004"]', timeout=20000)
        locked12g = pg.evaluate("() => !!document.querySelector('#connList .gw-card[data-id=\"gw-004\"].is-locked')")
        check('ui: guest — 12호기 PRO Glue card gw-004 stays locked (Pro gate kept · hermes More ▾ tab)', bool(locked12g), {'locked': locked12g})
        reveal_conn(pg, 'gw-200')
        pg.wait_for_selector('#connList .gw-card[data-id="gw-200"]', timeout=20000)
        locked13g = pg.evaluate("() => !!document.querySelector('#connList .gw-card[data-id=\"gw-200\"].is-locked')")
        check('ui: guest — 13호기 PRO Glue card gw-200 stays locked (Pro gate kept · hermes More ▾ tab)', bool(locked13g), {'locked': locked13g})
        check('ui: guest — still 0 B2 request after the 12/13호기 Regional/Glue PRO cards stayed locked (0 Class B)', len(b2_reqs) == 0, b2_reqs[:3])


        # ── Pro context ──
        pg.evaluate("(v) => { try { localStorage.setItem('malpop_fr_pro_v1', v); } catch (e) {} }", PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)

        got = search_surv(pg, "Est-ce que le groupe joue en acoustique ?", 'sv-nightlife-83')
        unlocked4 = got and pg.evaluate("() => MalPopFR.isPro() && !document.querySelector('#survList .surv-card[data-id=\"sv-nightlife-83\"].is-locked')")
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#survList .surv-card[data-id="sv-nightlife-83"] .actions .act-primary')
        st = wait_audio(pg, '/french/audio/b2/sv-nightlife-83.mp3')
        check('ui: Pro — 8호기 sv-nightlife-83 Listen → B2 stream french/audio/b2/sv-nightlife-83.mp3 at 1.0x',
              bool(unlocked4) and bool(st['last']) and st['last']['src'] == B2_BASE + 'sv-nightlife-83.mp3'
              and abs(st['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked4, 'last': st['last'], 'state': st['state']})
        check('ui: the B2 request really left the app (intercepted + fulfilled locally · 0 Class B transactions spent)',
              any('french/audio/b2/sv-nightlife-83.mp3' in u for u in b2_reqs), b2_reqs[-3:])
        pg.click('#survList .surv-card[data-id="sv-nightlife-83"] .actions .act-soft')
        pg.wait_for_timeout(250)
        st2 = wait_audio(pg, '/french/audio/b2/sv-nightlife-83.mp3')
        check('ui: sv-nightlife-83 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(st2['last']) and st2['last']['src'] == B2_BASE + 'sv-nightlife-83.mp3' and abs(st2['last']['rate'] - 0.8) < 1e-6,
              st2['last'])
        pg.evaluate("() => { MalPopFR.stopLoop(); window.__audioLog.length = 0; }")
        pg.wait_for_timeout(200)
        pg.click('#survList .surv-card[data-id="sv-nightlife-83"] .actions .act-loop')
        pg.wait_for_function("() => window.__audioLog.length >= 3", timeout=15000)
        alog = pg.evaluate("() => window.__audioLog.slice(0, 3)")
        rates = [round(x['rate'], 2) for x in alog]
        srcs = [x['src'].split('/')[-1] for x in alog]
        check('ui: sv-nightlife-83 🔁 3회 루프 → same B2 MP3 1.0 → 0.8 → 1.0',
              rates == [1.0, 0.8, 1.0] and srcs == ['sv-nightlife-83.mp3'] * 3, {'rates': rates, 'srcs': srcs})
        pg.click('#survList .surv-card[data-id="sv-nightlife-83"] .actions .act-loop'); pg.wait_for_timeout(300)

        # second 8호기 clip + 8호기 last + 7호기 / 6호기 / 5호기 sanity (search)
        got = search_surv(pg, 'venir chercher mon colis', 'sv-post-84')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#survList .surv-card[data-id="sv-post-84"] .actions .act-primary')
        stb = wait_audio(pg, '/french/audio/b2/sv-post-84.mp3')
        check('ui: Pro — 8호기 sv-post-84 Listen → B2 stream sv-post-84.mp3',
              got and bool(stb['last']) and stb['last']['src'] == B2_BASE + 'sv-post-84.mp3', stb['last'])
        got = search_surv(pg, 'changement de verres seulement', 'sv3-optician-100')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#survList .surv-card[data-id="sv3-optician-100"] .actions .act-primary')
        std = wait_audio(pg, '/french/audio/b2/sv3-optician-100.mp3')
        check('ui: Pro — 8호기 마지막 sv3-optician-100 Listen → B2 stream sv3-optician-100.mp3',
              got and bool(std['last']) and std['last']['src'] == B2_BASE + 'sv3-optician-100.mp3', std['last'])
        got = search_surv(pg, "Où est le distributeur automatique de billets", 'sv-train-68')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#survList .surv-card[data-id="sv-train-68"] .actions .act-primary')
        sth = wait_audio(pg, '/french/audio/b2/sv-train-68.mp3')
        check('ui: 7호기 sv-train-68 still → B2 stream sv-train-68.mp3',
              got and bool(sth['last']) and sth['last']['src'] == B2_BASE + 'sv-train-68.mp3', sth['last'])
        got = search_surv(pg, "Ce siège est-il réservé", 'sv-train-56')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#survList .surv-card[data-id="sv-train-56"] .actions .act-primary')
        st3h = wait_audio(pg, '/french/audio/b2/sv-train-56.mp3')
        check('ui: 6호기 sv-train-56 still → B2 stream sv-train-56.mp3',
              got and bool(st3h['last']) and st3h['last']['src'] == B2_BASE + 'sv-train-56.mp3', st3h['last'])
        got = search_surv(pg, "Où se trouve la sortie de la gare", 'sv-train-44')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#survList .surv-card[data-id="sv-train-44"] .actions .act-primary')
        st3g = wait_audio(pg, '/french/audio/b2/sv-train-44.mp3')
        check('ui: 5호기 sv-train-44 still → B2 stream sv-train-44.mp3',
              got and bool(st3g['last']) and st3g['last']['src'] == B2_BASE + 'sv-train-44.mp3', st3g['last'])

        # Patterns: qu pt-qu-110 ex1/ex2 + he pt-he-111 ex1 + ph pt-ph-130 ex2 + st pt-st-124 ex2 + de pt-de-195 ex2 (8호기, search)
        got = search_pat(pg, "C'est à qui", 'pt-qu-110')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-qu-110"] .pat-ex:nth-child(1) .act-primary')
        st4 = wait_audio(pg, '/french/audio/b2/pt-qu-110-ex1.mp3')
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-qu-110"] .pat-ex:nth-child(2) .act-primary')
        st5 = wait_audio(pg, '/french/audio/b2/pt-qu-110-ex2.mp3')
        check('ui: Patterns qu pt-qu-110 ex1 + ex2 → B2 stream pt-qu-110-ex1/2.mp3',
              got and bool(st4['last']) and st4['last']['src'] == B2_BASE + 'pt-qu-110-ex1.mp3'
              and bool(st5['last']) and st5['last']['src'] == B2_BASE + 'pt-qu-110-ex2.mp3',
              {'ex1': st4['last'], 'ex2': st5['last']})
        got = search_pat(pg, "Quelqu'un peut m'aider", 'pt-he-111')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-he-111"] .pat-ex:nth-child(1) .act-primary')
        st7 = wait_audio(pg, '/french/audio/b2/pt-he-111-ex1.mp3')
        check('ui: Patterns he pt-he-111 ex1 → B2 stream pt-he-111-ex1.mp3',
              got and bool(st7['last']) and st7['last']['src'] == B2_BASE + 'pt-he-111-ex1.mp3', st7['last'])
        got = search_pat(pg, 'Le site est-il fiable', 'pt-ph-130')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-ph-130"] .pat-ex:nth-child(2) .act-primary')
        st9 = wait_audio(pg, '/french/audio/b2/pt-ph-130-ex2.mp3')
        check('ui: Patterns ph pt-ph-130 ex2 (wave-8 Denise-defect swap) → B2 stream pt-ph-130-ex2.mp3',
              got and bool(st9['last']) and st9['last']['src'] == B2_BASE + 'pt-ph-130-ex2.mp3', st9['last'])
        got = search_pat(pg, "J'ai vu qu'il neigeait", 'pt-st-124')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-st-124"] .pat-ex:nth-child(2) .act-primary')
        st10 = wait_audio(pg, '/french/audio/b2/pt-st-124-ex2.mp3')
        check('ui: Patterns st pt-st-124 ex2 (wave-8 마지막) → B2 stream pt-st-124-ex2.mp3',
              got and bool(st10['last']) and st10['last']['src'] == B2_BASE + 'pt-st-124-ex2.mp3', st10['last'])
        got = search_pat(pg, 'annuler le sac', 'pt-de-195')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-de-195"] .pat-ex:nth-child(2) .act-primary')
        st8 = wait_audio(pg, '/french/audio/b2/pt-de-195-ex2.mp3')
        check('ui: Patterns de pt-de-195 ex2 → B2 stream pt-de-195-ex2.mp3',
              got and bool(st8['last']) and st8['last']['src'] == B2_BASE + 'pt-de-195-ex2.mp3', st8['last'])

        # ── 9호기 Patterns: qu pt-qu-140 ex1+ex2 · op pt-op-182 ex2 · st pt-st-182 ex2 · wo pt-wo-199 ex2 (last) · em pt-em-189 ex1
        def play_pat(text, pid, exno):
            """search the pattern card, click its ex<exno> Listen button and wait for that B2 clip."""
            got = search_pat(pg, text, pid)
            if not got:
                return {'found': False, 'last': None}
            pg.evaluate('window.__audioLog.length = 0')
            pg.click('#patList .pat-card[data-id="%s"] .pat-ex:nth-child(%d) .act-primary' % (pid, exno))
            r = wait_audio(pg, '/french/audio/b2/%s-ex%d.mp3' % (pid, exno))
            r['found'] = True
            return r

        r1 = play_pat('Tu as mis mon sac', 'pt-qu-140', 1)
        r2 = play_pat('Tu as mis mon sac', 'pt-qu-140', 2)
        check('ui: 9호기 Patterns qu pt-qu-140 ex1 + ex2 → B2 stream pt-qu-140-ex1/2.mp3',
              r1['found'] and r2['found'] and bool(r1['last']) and r1['last']['src'] == B2_BASE + 'pt-qu-140-ex1.mp3'
              and bool(r2['last']) and r2['last']['src'] == B2_BASE + 'pt-qu-140-ex2.mp3',
              {'ex1': r1['last'], 'ex2': r2['last']})
        r3 = play_pat('Tu ferais mieux de partir', 'pt-op-182', 2)
        check('ui: 9호기 Patterns op pt-op-182 ex2 → B2 stream pt-op-182-ex2.mp3',
              r3['found'] and bool(r3['last']) and r3['last']['src'] == B2_BASE + 'pt-op-182-ex2.mp3', r3['last'])
        r4 = play_pat('le téléphone a sonné', 'pt-st-182', 2)
        check('ui: 9호기 Patterns st pt-st-182 ex2 → B2 stream pt-st-182-ex2.mp3',
              r4['found'] and bool(r4['last']) and r4['last']['src'] == B2_BASE + 'pt-st-182-ex2.mp3', r4['last'])
        r5 = play_pat('On attend encore un peu', 'pt-wo-199', 2)
        check('ui: 9호기 Patterns wo pt-wo-199 ex2 (마지막) → B2 stream pt-wo-199-ex2.mp3',
              r5['found'] and bool(r5['last']) and r5['last']['src'] == B2_BASE + 'pt-wo-199-ex2.mp3', r5['last'])
        r6 = play_pat("Ne t'énerve pas", 'pt-em-189', 1)
        check('ui: 9호기 Patterns em pt-em-189 ex1 (Denise-defect 교체분) → B2 stream pt-em-189-ex1.mp3',
              r6['found'] and bool(r6['last']) and r6['last']['src'] == B2_BASE + 'pt-em-189-ex1.mp3', r6['last'])

        # ── 10호기 Patterns: qu pt-qu-205 ex1+ex2 · op pt-op-183 ex2 · st pt-st-183 ex1 · wo pt-wo-266 ex2 (last) · em pt-em-251 ex1 · so pt-so-257 ex2
        rw1 = play_pat('tu as fait ce week-end', 'pt-qu-205', 1)
        rw2 = play_pat('tu as fait ce week-end', 'pt-qu-205', 2)
        check('ui: 10호기 Patterns qu pt-qu-205 ex1 + ex2 → B2 stream pt-qu-205-ex1/2.mp3',
              rw1['found'] and rw2['found'] and bool(rw1['last']) and rw1['last']['src'] == B2_BASE + 'pt-qu-205-ex1.mp3'
              and bool(rw2['last']) and rw2['last']['src'] == B2_BASE + 'pt-qu-205-ex2.mp3',
              {'ex1': rw1['last'], 'ex2': rw2['last']})
        rw3 = play_pat('ne pas insister', 'pt-op-183', 2)
        check('ui: 10호기 Patterns op pt-op-183 ex2 → B2 stream pt-op-183-ex2.mp3',
              rw3['found'] and bool(rw3['last']) and rw3['last']['src'] == B2_BASE + 'pt-op-183-ex2.mp3', rw3['last'])
        rw4 = play_pat('on a trinqué', 'pt-st-183', 1)
        check('ui: 10호기 Patterns st pt-st-183 ex1 → B2 stream pt-st-183-ex1.mp3',
              rw4['found'] and bool(rw4['last']) and rw4['last']['src'] == B2_BASE + 'pt-st-183-ex1.mp3', rw4['last'])
        rw5 = play_pat("J'ai terminé ma partie", 'pt-wo-266', 2)
        check('ui: 10호기 Patterns wo pt-wo-266 ex2 (마지막) → B2 stream pt-wo-266-ex2.mp3',
              rw5['found'] and bool(rw5['last']) and rw5['last']['src'] == B2_BASE + 'pt-wo-266-ex2.mp3', rw5['last'])
        rw6 = play_pat('coupe le souffle', 'pt-em-251', 1)
        check('ui: 10호기 Patterns em pt-em-251 ex1 (Denise-defect 교체분) → B2 stream pt-em-251-ex1.mp3',
              rw6['found'] and bool(rw6['last']) and rw6['last']['src'] == B2_BASE + 'pt-em-251-ex1.mp3', rw6['last'])
        rw7 = play_pat('Je ne dis pas non', 'pt-so-257', 2)
        check('ui: 10호기 Patterns so pt-so-257 ex2 (Denise-defect 교체분) → B2 stream pt-so-257-ex2.mp3',
              rw7['found'] and bool(rw7['last']) and rw7['last']['src'] == B2_BASE + 'pt-so-257-ex2.mp3', rw7['last'])

        # ── 11호기: Patterns qu pt-qu-268 ex1+ex2 · op pt-op-243 ex1 · st pt-st-300 ex2 (last) · em pt-em-255 ex1 · Vibe vb-greeting-02-cas · Textbook tb-121-real
        rx1 = play_pat('En français, on dit comment', 'pt-qu-268', 1)
        rx2 = play_pat('En français, on dit comment', 'pt-qu-268', 2)
        check('ui: 11호기 Patterns qu pt-qu-268 ex1 + ex2 → B2 stream pt-qu-268-ex1/2.mp3',
              rx1['found'] and rx2['found'] and bool(rx1['last']) and rx1['last']['src'] == B2_BASE + 'pt-qu-268-ex1.mp3'
              and bool(rx2['last']) and rx2['last']['src'] == B2_BASE + 'pt-qu-268-ex2.mp3',
              {'ex1': rx1['last'], 'ex2': rx2['last']})
        rx3 = play_pat('le café est bon ici', 'pt-op-243', 1)
        check('ui: 11호기 Patterns op pt-op-243 ex1 → B2 stream pt-op-243-ex1.mp3',
              rx3['found'] and bool(rx3['last']) and rx3['last']['src'] == B2_BASE + 'pt-op-243-ex1.mp3', rx3['last'])
        rx4 = play_pat('souviendrai longtemps', 'pt-st-300', 2)
        check('ui: 11호기 Patterns st pt-st-300 ex2 (마지막) → B2 stream pt-st-300-ex2.mp3',
              rx4['found'] and bool(rx4['last']) and rx4['last']['src'] == B2_BASE + 'pt-st-300-ex2.mp3', rx4['last'])
        rx5 = play_pat("C'est génial", 'pt-em-255', 1)
        check('ui: 11호기 Patterns em pt-em-255 ex1 → B2 stream pt-em-255-ex1.mp3',
              rx5['found'] and bool(rx5['last']) and rx5['last']['src'] == B2_BASE + 'pt-em-255-ex1.mp3', rx5['last'])

        pg.evaluate("() => { MalPopFR.stopLoop(); window.__audioLog.length = 0; MalPopFR.playSample(\"Salut, moi c'est Léa.\"); }")
        rv1 = wait_audio(pg, '/french/audio/b2/vb-greeting-02-cas.mp3')
        check("ui: 11호기 Vibe vb-greeting-02-cas (「Salut, moi c'est Léa.」) playSample → B2 stream vb-greeting-02-cas.mp3",
              bool(rv1['last']) and rv1['last']['src'] == B2_BASE + 'vb-greeting-02-cas.mp3', rv1['last'])
        pg.evaluate("() => { window.__audioLog.length = 0; MalPopFR.playSample(\"Il pleut des cordes.\"); }")
        rt1 = wait_audio(pg, '/french/audio/b2/tb-121-real.mp3')
        check('ui: 11호기 Textbook tb-121-real (「Il pleut des cordes.」) playSample → B2 stream tb-121-real.mp3',
              bool(rt1['last']) and rt1['last']['src'] == B2_BASE + 'tb-121-real.mp3', rt1['last'])

        # ── 17호기 Vocab PRO #4: real 🔊 clicks in the Vocab tab (word = Henri · example = Denise) ──
        got = search_voc(pg, "perce-neige", 'voc-nature-231')
        unlocked17 = got and pg.evaluate("() => MalPopFR.isPro() && !document.querySelector('#vocList .voc-card[data-id=\"voc-nature-231\"].is-locked')")
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-nature-231"] .speak-big')
        zw1 = wait_audio(pg, '/french/audio/b2/voc-nature-231.mp3')
        check('ui: Pro — 17호기 Vocab voc-nature-231 word 「perce-neige」 🔊 → B2 stream voc-nature-231.mp3 at 1.0x',
              bool(unlocked17) and bool(zw1['last']) and zw1['last']['src'] == B2_BASE + 'voc-nature-231.mp3'
              and abs(zw1['last']['rate'] - 1.0) < 1e-6, {'unlocked': unlocked17, 'last': zw1['last']})
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-nature-231"] .voc-ex .actions .act-primary')
        ze1 = wait_audio(pg, '/french/audio/b2/voc-nature-231-ex.mp3')
        check('ui: Pro — 17호기 Vocab voc-nature-231 example 「Une perce-neige sous la neige.」 Listen → B2 stream voc-nature-231-ex.mp3',
              bool(ze1['last']) and ze1['last']['src'] == B2_BASE + 'voc-nature-231-ex.mp3', ze1['last'])
        pg.click('#vocList .voc-card[data-id="voc-nature-231"] .voc-ex .actions .act-soft')
        pg.wait_for_timeout(250)
        ze2 = wait_audio(pg, '/french/audio/b2/voc-nature-231-ex.mp3')
        check('ui: 17호기 voc-nature-231-ex Slow → same B2 MP3 at 0.8x playbackRate',
              bool(ze2['last']) and ze2['last']['src'] == B2_BASE + 'voc-nature-231-ex.mp3' and abs(ze2['last']['rate'] - 0.8) < 1e-6,
              ze2['last'])

        got = search_voc(pg, "ski", 'voc-sport-036')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-sport-036"] .speak-big')
        zw2 = wait_audio(pg, '/french/audio/b2/voc-sport-036.mp3')
        check('ui: 17호기 Vocab voc-sport-036 word 「ski」 (Henri) → B2 stream voc-sport-036.mp3',
              got and bool(zw2['last']) and zw2['last']['src'] == B2_BASE + 'voc-sport-036.mp3', zw2['last'])

        got = search_voc(pg, "défaite est difficile", 'voc-sport-136')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-sport-136"] .voc-ex .actions .act-primary')
        ze3 = wait_audio(pg, '/french/audio/b2/voc-sport-136-ex.mp3')
        check('ui: 17호기 Vocab voc-sport-136 example 「La défaite est difficile à accepter.」 (Denise) → B2 stream voc-sport-136-ex.mp3',
              got and bool(ze3['last']) and ze3['last']['src'] == B2_BASE + 'voc-sport-136-ex.mp3', ze3['last'])

        got = search_voc(pg, "bibliothèque municipale", 'voc-arts-141')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-arts-141"] .speak-big')
        zw3 = wait_audio(pg, '/french/audio/b2/voc-arts-141.mp3')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-arts-141"] .voc-ex .actions .act-primary')
        ze4 = wait_audio(pg, '/french/audio/b2/voc-arts-141-ex.mp3')
        check('ui: 17호기 Vocab 마지막 item voc-arts-141 「bibliothèque」 + example 「La bibliothèque municipale prête des livres à tous.」 → B2 voc-arts-141 / -ex.mp3',
              got and bool(zw3['last']) and zw3['last']['src'] == B2_BASE + 'voc-arts-141.mp3'
              and bool(ze4['last']) and ze4['last']['src'] == B2_BASE + 'voc-arts-141-ex.mp3',
              {'word': zw3['last'], 'ex': ze4['last']})

        # ── 16호기 Vocab PRO #3: real 🔊 clicks in the Vocab tab (word = Henri · example = Denise) ──
        got = search_voc(pg, "guichet", 'voc-money-024')
        unlocked16 = got and pg.evaluate("() => MalPopFR.isPro() && !document.querySelector('#vocList .voc-card[data-id=\"voc-money-024\"].is-locked')")
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-money-024"] .speak-big')
        yw1 = wait_audio(pg, '/french/audio/b2/voc-money-024.mp3')
        check('ui: Pro — 16호기 Vocab voc-money-024 word 「guichet」 🔊 → B2 stream voc-money-024.mp3 at 1.0x',
              bool(unlocked16) and bool(yw1['last']) and yw1['last']['src'] == B2_BASE + 'voc-money-024.mp3'
              and abs(yw1['last']['rate'] - 1.0) < 1e-6, {'unlocked': unlocked16, 'last': yw1['last']})
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-money-024"] .voc-ex .actions .act-primary')
        ye1 = wait_audio(pg, '/french/audio/b2/voc-money-024-ex.mp3')
        check('ui: Pro — 16호기 Vocab voc-money-024 example 「Passez au guichet numéro trois.」 Listen → B2 stream voc-money-024-ex.mp3',
              bool(ye1['last']) and ye1['last']['src'] == B2_BASE + 'voc-money-024-ex.mp3', ye1['last'])
        pg.click('#vocList .voc-card[data-id="voc-money-024"] .voc-ex .actions .act-soft')
        pg.wait_for_timeout(250)
        ye2 = wait_audio(pg, '/french/audio/b2/voc-money-024-ex.mp3')
        check('ui: 16호기 voc-money-024-ex Slow → same B2 MP3 at 0.8x playbackRate',
              bool(ye2['last']) and ye2['last']['src'] == B2_BASE + 'voc-money-024-ex.mp3' and abs(ye2['last']['rate'] - 0.8) < 1e-6,
              ye2['last'])

        got = search_voc(pg, "richesse", 'voc-money-084')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-money-084"] .speak-big')
        yw2 = wait_audio(pg, '/french/audio/b2/voc-money-084.mp3')
        check('ui: 16호기 Vocab voc-money-084 word 「richesse」 (Henri) → B2 stream voc-money-084.mp3',
              got and bool(yw2['last']) and yw2['last']['src'] == B2_BASE + 'voc-money-084.mp3', yw2['last'])

        got = search_voc(pg, "muguet le premier mai", 'voc-nature-229')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-nature-229"] .voc-ex .actions .act-primary')
        ye3 = wait_audio(pg, '/french/audio/b2/voc-nature-229-ex.mp3')
        check('ui: 16호기 Vocab voc-nature-229 example 「On offre du muguet le premier mai.」 (Denise) → B2 stream voc-nature-229-ex.mp3',
              got and bool(ye3['last']) and ye3['last']['src'] == B2_BASE + 'voc-nature-229-ex.mp3', ye3['last'])

        got = search_voc(pg, "chrysanthème", 'voc-nature-230')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-nature-230"] .speak-big')
        yw3 = wait_audio(pg, '/french/audio/b2/voc-nature-230.mp3')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-nature-230"] .voc-ex .actions .act-primary')
        ye4 = wait_audio(pg, '/french/audio/b2/voc-nature-230-ex.mp3')
        check('ui: 16호기 Vocab 마지막 item voc-nature-230 「chrysanthème」 + example 「Des chrysanthèmes pour la Toussaint.」 → B2 voc-nature-230 / -ex.mp3',
              got and bool(yw3['last']) and yw3['last']['src'] == B2_BASE + 'voc-nature-230.mp3'
              and bool(ye4['last']) and ye4['last']['src'] == B2_BASE + 'voc-nature-230-ex.mp3',
              {'word': yw3['last'], 'ex': ye4['last']})

        # ── 15호기 Vocab PRO #2: real 🔊 clicks in the Vocab tab (word = Henri · example = Denise) ──
        got = search_voc(pg, "nouer", 'voc-clothes-113')
        unlocked15 = got and pg.evaluate("() => MalPopFR.isPro() && !document.querySelector('#vocList .voc-card[data-id=\"voc-clothes-113\"].is-locked')")
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-clothes-113"] .speak-big')
        xw1 = wait_audio(pg, '/french/audio/b2/voc-clothes-113.mp3')
        check('ui: Pro — 15호기 Vocab voc-clothes-113 word 「nouer」 🔊 → B2 stream voc-clothes-113.mp3 at 1.0x',
              bool(unlocked15) and bool(xw1['last']) and xw1['last']['src'] == B2_BASE + 'voc-clothes-113.mp3'
              and abs(xw1['last']['rate'] - 1.0) < 1e-6, {'unlocked': unlocked15, 'last': xw1['last']})
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-clothes-113"] .voc-ex .actions .act-primary')
        xe1 = wait_audio(pg, '/french/audio/b2/voc-clothes-113-ex.mp3')
        check('ui: Pro — 15호기 Vocab voc-clothes-113 example 「Noue bien ton écharpe.」 Listen → B2 stream voc-clothes-113-ex.mp3',
              bool(xe1['last']) and xe1['last']['src'] == B2_BASE + 'voc-clothes-113-ex.mp3', xe1['last'])
        pg.click('#vocList .voc-card[data-id="voc-clothes-113"] .voc-ex .actions .act-soft')
        pg.wait_for_timeout(250)
        xe2 = wait_audio(pg, '/french/audio/b2/voc-clothes-113-ex.mp3')
        check('ui: 15호기 voc-clothes-113-ex Slow → same B2 MP3 at 0.8x playbackRate',
              bool(xe2['last']) and xe2['last']['src'] == B2_BASE + 'voc-clothes-113-ex.mp3' and abs(xe2['last']['rate'] - 0.8) < 1e-6,
              xe2['last'])

        got = search_voc(pg, "sous-total", 'voc-shop-069')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-shop-069"] .speak-big')
        xw2 = wait_audio(pg, '/french/audio/b2/voc-shop-069.mp3')
        check('ui: 15호기 Vocab voc-shop-069 word 「sous-total」 (Henri) → B2 stream voc-shop-069.mp3',
              got and bool(xw2['last']) and xw2['last']['src'] == B2_BASE + 'voc-shop-069.mp3', xw2['last'])

        got = search_voc(pg, "livraison est le 3 mars", 'voc-shop-246')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-shop-246"] .voc-ex .actions .act-primary')
        xe3 = wait_audio(pg, '/french/audio/b2/voc-shop-246-ex.mp3')
        check('ui: 15호기 Vocab voc-shop-246 example 「La date de livraison est le 3 mars.」 (Denise) → B2 stream voc-shop-246-ex.mp3',
              got and bool(xe3['last']) and xe3['last']['src'] == B2_BASE + 'voc-shop-246-ex.mp3', xe3['last'])

        got = search_voc(pg, "distributeur automatique", 'voc-money-023')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-money-023"] .speak-big')
        xw3 = wait_audio(pg, '/french/audio/b2/voc-money-023.mp3')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-money-023"] .voc-ex .actions .act-primary')
        xe4 = wait_audio(pg, '/french/audio/b2/voc-money-023-ex.mp3')
        check('ui: 15호기 Vocab 마지막 item voc-money-023 「distributeur automatique」 + example 「Le distributeur automatique est à l\'intérieur.」 → B2 voc-money-023 / -ex.mp3',
              got and bool(xw3['last']) and xw3['last']['src'] == B2_BASE + 'voc-money-023.mp3'
              and bool(xe4['last']) and xe4['last']['src'] == B2_BASE + 'voc-money-023-ex.mp3',
              {'word': xw3['last'], 'ex': xe4['last']})

        # ── 14호기 Vocab PRO: real 🔊 clicks in the Vocab tab (word = Henri · example = Denise) ──
        got = search_voc(pg, "à bientôt", 'voc-greet-06')
        unlocked14 = got and pg.evaluate("() => MalPopFR.isPro() && !document.querySelector('#vocList .voc-card[data-id=\"voc-greet-06\"].is-locked')")
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-greet-06"] .speak-big')
        vw1 = wait_audio(pg, '/french/audio/b2/voc-greet-06.mp3')
        check('ui: Pro — 14호기 Vocab voc-greet-06 word 「à bientôt」 🔊 → B2 stream voc-greet-06.mp3 at 1.0x',
              bool(unlocked14) and bool(vw1['last']) and vw1['last']['src'] == B2_BASE + 'voc-greet-06.mp3'
              and abs(vw1['last']['rate'] - 1.0) < 1e-6, {'unlocked': unlocked14, 'last': vw1['last']})
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-greet-06"] .voc-ex .actions .act-primary')
        ve1 = wait_audio(pg, '/french/audio/b2/voc-greet-06-ex.mp3')
        check('ui: Pro — 14호기 Vocab voc-greet-06 example 「À bientôt, Marie !」 Listen → B2 stream voc-greet-06-ex.mp3',
              bool(ve1['last']) and ve1['last']['src'] == B2_BASE + 'voc-greet-06-ex.mp3', ve1['last'])
        pg.click('#vocList .voc-card[data-id="voc-greet-06"] .voc-ex .actions .act-soft')
        pg.wait_for_timeout(250)
        ve2 = wait_audio(pg, '/french/audio/b2/voc-greet-06-ex.mp3')
        check('ui: 14호기 voc-greet-06-ex Slow → same B2 MP3 at 0.8x playbackRate',
              bool(ve2['last']) and ve2['last']['src'] == B2_BASE + 'voc-greet-06-ex.mp3' and abs(ve2['last']['rate'] - 0.8) < 1e-6,
              ve2['last'])

        got = search_voc(pg, "intelligence artificielle", 'voc-tech-43')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-tech-43"] .speak-big')
        vw2 = wait_audio(pg, '/french/audio/b2/voc-tech-43.mp3')
        check('ui: 14호기 Vocab voc-tech-43 word 「intelligence artificielle」 (Henri) → B2 stream voc-tech-43.mp3',
              got and bool(vw2['last']) and vw2['last']['src'] == B2_BASE + 'voc-tech-43.mp3', vw2['last'])

        got = search_voc(pg, "urgences sont ouvertes", 'voc-body-34')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-body-34"] .voc-ex .actions .act-primary')
        ve3 = wait_audio(pg, '/french/audio/b2/voc-body-34-ex.mp3')
        check('ui: 14호기 Vocab voc-body-34 example 「Les urgences sont ouvertes 24h/24.」 (Denise) → B2 stream voc-body-34-ex.mp3',
              got and bool(ve3['last']) and ve3['last']['src'] == B2_BASE + 'voc-body-34-ex.mp3', ve3['last'])

        got = search_voc(pg, "déboutonner", 'voc-clothes-112')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-clothes-112"] .speak-big')
        vw3 = wait_audio(pg, '/french/audio/b2/voc-clothes-112.mp3')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-clothes-112"] .voc-ex .actions .act-primary')
        ve4 = wait_audio(pg, '/french/audio/b2/voc-clothes-112-ex.mp3')
        check('ui: 14호기 Vocab 마지막 item voc-clothes-112 「déboutonner」 + example 「Il déboutonne son col en arrivant.」 → B2 voc-clothes-112 / -ex.mp3',
              got and bool(vw3['last']) and vw3['last']['src'] == B2_BASE + 'voc-clothes-112.mp3'
              and bool(ve4['last']) and ve4['last']['src'] == B2_BASE + 'voc-clothes-112-ex.mp3',
              {'word': vw3['last'], 'ex': ve4['last']})

        # ── 13호기 FINALE: Textbook + Regional (Henri) + Glue last items (Denise/Henri) playSample ──
        for label, txt, fid in (
                ('tb-40-textbook (「C\'est formidable.」 · Henri)', "C'est formidable.", 'tb-40-textbook'),
                ('tb-40-real (「C\'est top !」 · Henri)', "C'est top !", 'tb-40-real'),
                ('tb-48-textbook (「Il faudrait se dépêcher.」 · Henri)', "Il faudrait se dépêcher.", 'tb-48-textbook'),
                ('tb-48-real (「Grouille-toi !」 · Henri)', "Grouille-toi !", 'tb-48-real'),
                ('tb-73-textbook (「Il n\'y a rien.」 · Henri)', "Il n'y a rien.", 'tb-73-textbook'),
                ('tb-73-real (「Y a rien.」 · Henri)', "Y a rien.", 'tb-73-real'),
                ('tb-117-textbook (「Veuillez poursuivre tout droit.」 · Henri)', "Veuillez poursuivre tout droit.", 'tb-117-textbook'),
                ('tb-117-real (「Tout droit.」 · Henri)', "Tout droit.", 'tb-117-real'),
                ('rg-south-153-us (「Le bus du centre-ville」 · Henri)', "Le bus du centre-ville", 'rg-south-153-us'),
                ('rg-south-153-other (「Le bus」 · Henri)', "Le bus", 'rg-south-153-other'),
                ('rg-be-133-us (「Le périphérique」 · Henri)', "Le périphérique", 'rg-be-133-us'),
                ('rg-be-133-other (「Le ring」 · Henri)', "Le ring", 'rg-be-133-other'),
                ('gw-172-word (「tu veux dire ? / vous voulez dire ?」 · Denise)', "tu veux dire ? / vous voulez dire ?", 'gw-172-word'),
                ('gw-194-word (「dès que」 · Henri)', "dès que", 'gw-194-word'),
                ('gw-200-word (「sans que」 · Henri)', "sans que", 'gw-200-word'),
                ('gw-200-ex (「Il est parti sans que je le voie.」 마지막 · Denise)', "Il est parti sans que je le voie.", 'gw-200-ex')):
            pg.evaluate("() => { MalPopFR.stopLoop(); window.__audioLog.length = 0; }")
            pg.evaluate("(t) => MalPopFR.playSample(t)", txt)
            rr = wait_audio(pg, '/french/audio/b2/' + fid + '.mp3')
            check('ui: 13호기 ' + label + ' playSample → B2 stream ' + fid + '.mp3',
                  bool(rr['last']) and rr['last']['src'] == B2_BASE + fid + '.mp3', rr['last'])

        # ── 12호기: Textbook playSample · Regional cards through the real UI (hermes More ▾) · Glue cards (More ▾) ──
        for label, txt, fid in (
                ('tb-18-textbook (「Quel est le prix de cet article ?」)', "Quel est le prix de cet article ?", 'tb-18-textbook'),
                ('tb-60-real (「Bon courage !」)', 'Bon courage !', 'tb-60-real'),
                ('tb-155-textbook (「Êtes-vous prêt ?」 마지막)', 'Êtes-vous prêt ?', 'tb-155-textbook'),
                ('rg-qc-07-other (「Tu fais quoi cette fin de semaine ?」 Regional 첫 클립)', 'Tu fais quoi cette fin de semaine ?', 'rg-qc-07-other'),
                ('rg-south-07-us (「Ils ont une belle maison de campagne.」)', 'Ils ont une belle maison de campagne.', 'rg-south-07-us'),
                ('gw-171-ex (「Tu permets ? Je passe devant. / Vous permettez ?」 Glue 마지막)', 'Tu permets ? Je passe devant. / Vous permettez ?', 'gw-171-ex')):
            pg.evaluate("() => { MalPopFR.stopLoop(); window.__audioLog.length = 0; }")
            pg.evaluate("(t) => MalPopFR.playSample(t)", txt)
            rr = wait_audio(pg, '/french/audio/b2/' + fid + '.mp3')
            check('ui: 12호기 ' + label + ' playSample → B2 stream ' + fid + '.mp3',
                  bool(rr['last']) and rr['last']['src'] == B2_BASE + fid + '.mp3', rr['last'])

        open_tab(pg, 'regional')
        pg.wait_for_selector('#dialList .cmp-card[data-dial="rg-qc-08"]', timeout=20000)
        pg.click('#dialList .cmp-card[data-dial="rg-qc-08"] .cmp-head')
        pg.wait_for_timeout(300)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#dialList .cmp-card[data-dial="rg-qc-08"] .cmpr-a .cmp-listen')
        rrg1 = wait_audio(pg, '/french/audio/b2/rg-qc-08-us.mp3')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#dialList .cmp-card[data-dial="rg-qc-08"] .cmpr-dial .cmp-listen')
        rrg2 = wait_audio(pg, '/french/audio/b2/rg-qc-08-other.mp3')
        check('ui: 12호기 Regional rg-qc-08 card 🔊 Paris 「Je vais faire les courses.」 + Québec 「Je vais faire l\'épicerie.」 → B2 rg-qc-08-us/other.mp3',
              bool(rrg1['last']) and rrg1['last']['src'] == B2_BASE + 'rg-qc-08-us.mp3'
              and bool(rrg2['last']) and rrg2['last']['src'] == B2_BASE + 'rg-qc-08-other.mp3',
              {'us': rrg1['last'], 'other': rrg2['last']})

        pg.wait_for_selector('#dialList .cmp-card[data-dial="rg-be-133"]', timeout=20000)
        pg.click('#dialList .cmp-card[data-dial="rg-be-133"] .cmp-head')
        pg.wait_for_timeout(300)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#dialList .cmp-card[data-dial="rg-be-133"] .cmpr-a .cmp-listen')
        rrg3 = wait_audio(pg, '/french/audio/b2/rg-be-133-us.mp3')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#dialList .cmp-card[data-dial="rg-be-133"] .cmpr-dial .cmp-listen')
        rrg4 = wait_audio(pg, '/french/audio/b2/rg-be-133-other.mp3')
        check('ui: 13호기 Regional rg-be-133 card 🔊 「Le périphérique」 + 「Le ring」 → B2 rg-be-133-us/other.mp3',
              bool(rrg3['last']) and rrg3['last']['src'] == B2_BASE + 'rg-be-133-us.mp3'
              and bool(rrg4['last']) and rrg4['last']['src'] == B2_BASE + 'rg-be-133-other.mp3',
              {'us': rrg3['last'], 'other': rrg4['last']})

        open_tab(pg, 'connectors')
        pg.wait_for_selector('#connList .gw-card[data-id="gw-004"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#connList .gw-card[data-id="gw-004"] .gw-word-row .cmp-listen')
        rgw1 = wait_audio(pg, '/french/audio/b2/gw-004-word.mp3')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#connList .gw-card[data-id="gw-004"] .actions .act-primary')
        rgw2 = wait_audio(pg, '/french/audio/b2/gw-004-ex.mp3')
        check('ui: 12호기 Glue gw-004 word 「pourtant」 + example 「C\'est facile, pourtant personne ne le fait.」 → B2 gw-004-word/ex.mp3',
              bool(rgw1['last']) and rgw1['last']['src'] == B2_BASE + 'gw-004-word.mp3'
              and bool(rgw2['last']) and rgw2['last']['src'] == B2_BASE + 'gw-004-ex.mp3',
              {'word': rgw1['last'], 'ex': rgw2['last']})

        reveal_conn(pg, 'gw-200')
        pg.wait_for_selector('#connList .gw-card[data-id="gw-200"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#connList .gw-card[data-id="gw-200"] .gw-word-row .cmp-listen')
        rgw3 = wait_audio(pg, '/french/audio/b2/gw-200-word.mp3')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#connList .gw-card[data-id="gw-200"] .actions .act-primary')
        rgw4 = wait_audio(pg, '/french/audio/b2/gw-200-ex.mp3')
        check('ui: 13호기 Glue gw-200 word 「sans que」 + example 「Il est parti sans que je le voie.」 → B2 gw-200-word/ex.mp3',
              bool(rgw3['last']) and rgw3['last']['src'] == B2_BASE + 'gw-200-word.mp3'
              and bool(rgw4['last']) and rgw4['last']['src'] == B2_BASE + 'gw-200-ex.mp3',
              {'word': rgw3['last'], 'ex': rgw4['last']})

        check('ui: no pageerror while playing B2 clips (smart TTS fallback intact if B2 fails)',
              not [e for e in e0 if e.startswith('pageerror')], e0[:3])

        # F. preserved counts
        pg.evaluate("() => MalPopFR.selectTab('patterns')")
        pg.wait_for_selector('#patSearch', state='visible', timeout=20000)
        clear_search(pg, '#patSearch')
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
        pg.wait_for_selector('#survList .surv-card', timeout=20000)
        dm2 = overflow(pg, '#survList')
        check('layout desktop 1280: Survival + Patterns — no horizontal overflow · buttons inside cards · console 0',
              dm['w'] <= dm['vw'] + 1 and dm['cardOver'] == 0 and dm['btnOver'] == 0
              and dm2['w'] <= dm2['vw'] + 1 and dm2['cardOver'] == 0 and dm2['btnOver'] == 0 and not app_errors(e0),
              {'patterns': dm, 'survival': dm2, 'errs': app_errors(e0)[:2]})
        open_tab(pg, 'connectors')
        pg.wait_for_selector('#connList .gw-card[data-id="gw-004"]', timeout=20000)
        dm3 = overflow2(pg, '#connList')
        open_tab(pg, 'regional')
        pg.wait_for_selector('#dialList .cmp-card[data-dial="rg-qc-07"]', timeout=20000)
        dm4 = overflow2(pg, '#dialList')
        check('layout desktop 1280: Glue Words (%d cards) + Regional (%d cards) — no horizontal overflow · %d/%d buttons inside cards · console 0'
              % (dm3['cards'], dm4['cards'], dm3['nBtn'], dm4['nBtn']),
              dm3['w'] <= dm3['vw'] + 1 and dm3['cardOver'] == 0 and dm3['btnOver'] == 0
              and dm4['w'] <= dm4['vw'] + 1 and dm4['cardOver'] == 0 and dm4['btnOver'] == 0 and not app_errors(e0),
              {'glue': dm3, 'regional': dm4, 'errs': app_errors(e0)[:2]})
        pg.evaluate("() => MalPopFR.selectTab('vocab')")
        pg.wait_for_selector('#vocSearch', timeout=20000)
        pg.fill('#vocSearch', '')
        pg.wait_for_selector('#vocList .voc-card', timeout=20000)
        dm5 = overflow(pg, '#vocList')
        check('layout desktop 1280: Vocab (%d cards · word 🔊 + example actions) — no horizontal overflow · %d buttons inside cards · console 0'
              % (dm5['cards'], dm5['nBtn']),
              dm5['w'] <= dm5['vw'] + 1 and dm5['cardOver'] == 0 and dm5['btnOver'] == 0 and not app_errors(e0),
              {'vocab': dm5, 'errs': app_errors(e0)[:2]})
        pg.fill('#vocSearch', 'nouer')
        w = 0
        while w < 8000 and not pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\"voc-clothes-113\"]')"):
            btn = pg.query_selector('#vocMore')
            if btn and btn.is_visible():
                btn.click(); pg.wait_for_timeout(150); w += 150; continue
            pg.wait_for_timeout(200); w += 200
        dm6 = overflow(pg, '#vocList')
        check('layout desktop 1280: Vocab 15호기 card voc-clothes-113 「nouer」 (word 🔊 + example actions, %d cards) — no horizontal overflow · %d buttons inside cards · console 0'
              % (dm6['cards'], dm6['nBtn']),
              dm6['w'] <= dm6['vw'] + 1 and dm6['cardOver'] == 0 and dm6['btnOver'] == 0 and not app_errors(e0),
              {'vocab15': dm6, 'errs': app_errors(e0)[:2]})
        pg.fill('#vocSearch', 'guichet')
        w = 0
        while w < 8000 and not pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\"voc-money-024\"]')"):
            btn = pg.query_selector('#vocMore')
            if btn and btn.is_visible():
                btn.click(); pg.wait_for_timeout(150); w += 150; continue
            pg.wait_for_timeout(200); w += 200
        dm7 = overflow(pg, '#vocList')
        check('layout desktop 1280: Vocab 16호기 card voc-money-024 「guichet」 (word 🔊 + example actions, %d cards) — no horizontal overflow · %d buttons inside cards · console 0'
              % (dm7['cards'], dm7['nBtn']),
              dm7['w'] <= dm7['vw'] + 1 and dm7['cardOver'] == 0 and dm7['btnOver'] == 0 and not app_errors(e0),
              {'vocab16': dm7, 'errs': app_errors(e0)[:2]})
        pg.fill('#vocSearch', 'perce-neige')
        w = 0
        while w < 8000 and not pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\"voc-nature-231\"]')"):
            btn = pg.query_selector('#vocMore')
            if btn and btn.is_visible():
                btn.click(); pg.wait_for_timeout(150); w += 150; continue
            pg.wait_for_timeout(200); w += 200
        dm8 = overflow(pg, '#vocList')
        check('layout desktop 1280: Vocab 17호기 card voc-nature-231 「perce-neige」 (word 🔊 + example actions, %d cards) — no horizontal overflow · %d buttons inside cards · console 0'
              % (dm8['cards'], dm8['nBtn']),
              dm8['w'] <= dm8['vw'] + 1 and dm8['cardOver'] == 0 and dm8['btnOver'] == 0 and not app_errors(e0),
              {'vocab17': dm8, 'errs': app_errors(e0)[:2]})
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
            m.wait_for_selector('#survList .surv-card', timeout=25000)
            m.fill('#survSearch', "Est-ce que le groupe joue en acoustique")
            w = 0
            while w < 6000 and not m.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\"sv-nightlife-83\"]')"):
                m.wait_for_timeout(200); w += 200
            s1 = overflow(m, '#survList')
            m.evaluate("() => MalPopFR.selectTab('patterns')")
            m.wait_for_selector('#patSearch', timeout=20000)
            m.fill('#patSearch', "En français, on dit comment")
            w = 0
            while w < 6000 and not m.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\"pt-qu-268\"]')"):
                m.wait_for_timeout(200); w += 200
            s2 = overflow(m, '#patList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, s2)) and not app_errors(e)
            check('layout mobile %d: Survival + Patterns — no overflow · buttons never clip (n=%d/%d) · console 0'
                  % (W, s1['nBtn'], s2['nBtn']), okw,
                  {'survival': {k: s1[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'patterns': {k: s2[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')}, 'errs': e[:2]})
            open_tab(m, 'connectors')
            m.wait_for_timeout(700)
            m.wait_for_selector('#connList .gw-card[data-id="gw-004"]', timeout=20000)
            s3 = overflow2(m, '#connList')
            okw3 = s3['w'] <= s3['vw'] + 1 and s3['cardOver'] == 0 and s3['btnOver'] == 0 and not app_errors(e)
            check('layout mobile %d: Glue Words (hermes More ▾ tab, %d cards) — no overflow · %d buttons inside cards · console 0'
                  % (W, s3['cards'], s3['nBtn']), okw3, s3)
            m.evaluate("() => MalPopFR.selectTab('vocab')")
            m.wait_for_selector('#vocSearch', timeout=20000)
            m.fill('#vocSearch', 'à bientôt')
            w = 0
            while w < 6000 and not m.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\"voc-greet-06\"]')"):
                m.wait_for_timeout(200); w += 200
            s4 = overflow(m, '#vocList')
            okw4 = s4['w'] <= s4['vw'] + 1 and s4['cardOver'] == 0 and s4['btnOver'] == 0 and not app_errors(e)
            check('layout mobile %d: Vocab 14호기 card voc-greet-06 (word 🔊 + example actions, %d cards) — no overflow · %d buttons inside cards · console 0'
                  % (W, s4['cards'], s4['nBtn']), okw4, s4)
            m.fill('#vocSearch', 'nouer')
            w = 0
            while w < 6000 and not m.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\"voc-clothes-113\"]')"):
                btn = m.query_selector('#vocMore')
                if btn and btn.is_visible():
                    btn.click(); m.wait_for_timeout(150); continue
                m.wait_for_timeout(200); w += 200
            s5 = overflow(m, '#vocList')
            okw5 = s5['w'] <= s5['vw'] + 1 and s5['cardOver'] == 0 and s5['btnOver'] == 0 and not app_errors(e)
            check('layout mobile %d: Vocab 15호기 card voc-clothes-113 「nouer」 (word 🔊 + example actions, %d cards) — no overflow · %d buttons inside cards · console 0'
                  % (W, s5['cards'], s5['nBtn']), okw5, s5)
            m.fill('#vocSearch', 'guichet')
            w = 0
            while w < 6000 and not m.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\"voc-money-024\"]')"):
                btn = m.query_selector('#vocMore')
                if btn and btn.is_visible():
                    btn.click(); m.wait_for_timeout(150); continue
                m.wait_for_timeout(200); w += 200
            s6 = overflow(m, '#vocList')
            okw6 = s6['w'] <= s6['vw'] + 1 and s6['cardOver'] == 0 and s6['btnOver'] == 0 and not app_errors(e)
            check('layout mobile %d: Vocab 16호기 card voc-money-024 「guichet」 (word 🔊 + example actions, %d cards) — no overflow · %d buttons inside cards · console 0'
                  % (W, s6['cards'], s6['nBtn']), okw6, s6)
            m.fill('#vocSearch', 'perce-neige')
            w = 0
            while w < 6000 and not m.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\"voc-nature-231\"]')"):
                btn = m.query_selector('#vocMore')
                if btn and btn.is_visible():
                    btn.click(); m.wait_for_timeout(150); continue
                m.wait_for_timeout(200); w += 200
            s7 = overflow(m, '#vocList')
            okw7 = s7['w'] <= s7['vw'] + 1 and s7['cardOver'] == 0 and s7['btnOver'] == 0 and not app_errors(e)
            check('layout mobile %d: Vocab 17호기 card voc-nature-231 「perce-neige」 (word 🔊 + example actions, %d cards) — no overflow · %d buttons inside cards · console 0'
                  % (W, s7['cards'], s7['nBtn']), okw7, s7)
            c.close()
        b.close()
    srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    with open(a.report, 'w', encoding='utf-8') as f:
        f.write('MalPop French — B2 PRO MP3 QA · 17호기 Vocab PRO #4 (+1,000 → 15,638 · french/audio/b2/ · 390 local + 15,638 B2 = 16,028 clips) · %s\n' % time.strftime('%Y-%m-%d %H:%M:%S'))
        f.write('B2 network calls made by this QA: 0 Class B (every B2 URL intercepted + fulfilled from work-fr-b2-wave17/out + work-fr-b2-wave16/out + work-fr-b2-wave15/out + work-fr-b2-wave14/out + work-fr-b2-wave13/out + work-fr-b2-wave12/out + work-fr-b2-wave11/out + work-fr-b2-wave10/out + work-fr-b2-wave9/out + work-fr-b2-wave8/out + work-fr-b2-wave7/out + work-fr-b2-wave6/out + work-fr-b2-wave5/out + work-fr-b2-wave4/out + work-fr-b2-wave3/out + work-fr-b2-1000/out + work-fr-b2-500/out + work-rizz-5/out/fr)\n\n')
        for n, o, d in results:
            f.write(('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') + '\n')
        f.write('\n%d/%d PASS\n' % (ok, total))
    print('%d/%d PASS · report %s' % (ok, total, a.report))
    sys.exit(0 if ok == total else 1)


if __name__ == '__main__':
    main()
