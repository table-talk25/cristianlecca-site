#!/usr/bin/env python3
"""Compila le schede di /quaderni/ nell'HTML a partire da data/quaderni.json.

Perche' esiste: la pagina deve essere leggibile anche dai motori di ricerca e senza JavaScript,
quindi le schede stanno scritte direttamente nell'HTML (nessun caricamento da JSON a runtime).
Questo script le rigenera, cosi' dati e pagina non si scollano.

Uso (dalla radice del sito, serve solo Python 3):
    python3 scripts/genera-quaderni.py            # riscrive quaderni/index.html
    python3 scripts/genera-quaderni.py --check    # non scrive: esce con errore se la pagina e' da rigenerare

Per aggiornare un link Amazon:
  1. in data/quaderni.json compila "amazon_url" del quaderno (link normale, senza parametri);
  2. lancia lo script: la scheda passa da "In arrivo" a "Vedi su Amazon";
  3. se il quaderno ha una sua pagina (quaderni/<id>/index.html) aggiorna anche li' il pulsante
     "Vedi su Amazon" e il campo "sameAs" nel JSON-LD (sono due punti, entrambi con il link).
"attivo": false nasconde la scheda. Una scheda rimanda alla sua pagina solo se quaderni/<id>/index.html esiste.
"""
import html
import json
import re
import sys
from pathlib import Path

RADICE = Path(__file__).resolve().parent.parent
DATI = RADICE / 'data' / 'quaderni.json'
PAGINA = RADICE / 'quaderni' / 'index.html'
BASE = 'https://cristianlecca.it'


def esc(t):
    return html.escape(t, quote=False)


def attr(t):
    return html.escape(t, quote=True)


def nome_completo(q):
    return q['titolo'] + (', ' + q['etichetta'] if q['etichetta'] else '')


def ha_pagina(q):
    return bool(q['amazon_url']) and (RADICE / 'quaderni' / q['id'] / 'index.html').exists()


def scheda(q):
    pagina = '/quaderni/%s/' % q['id'] if ha_pagina(q) else ''
    nome = nome_completo(q)
    alt = 'Copertina del quaderno «%s», %s' % (q['titolo'], q['etichetta'] if q['etichetta'] else 'formato completo')
    img = '<img src="%s" alt="%s" width="600" height="800" loading="lazy" decoding="async">' % (attr(q['copertina']), attr(alt))
    copertina = ('<a class="q-cover" href="%s" tabindex="-1" aria-hidden="true">%s</a>' % (pagina, img)) if pagina else ('<div class="q-cover">%s</div>' % img)
    chips = ''
    if q['etichetta']:
        chips += '<span class="q-chip">%s</span>' % esc(q['etichetta'])
    if not q['amazon_url']:
        chips += '<span class="q-chip q-chip--soon">In arrivo</span>'
    extra = ' <span class="vh">(%s)</span>' % esc(q['etichetta']) if q['etichetta'] else ''
    titolo = esc(q['titolo']) + extra
    titolo = '<a href="%s">%s</a>' % (pagina, titolo) if pagina else titolo
    azioni = ''
    if q['amazon_url']:
        azioni += ('<a class="q-btn" href="%s" target="_blank" rel="noopener noreferrer" aria-label="Vedi su Amazon: %s">Vedi su Amazon'
                   '<span class="vh">, si apre in una nuova scheda</span></a>' % (attr(q['amazon_url']), attr(nome)))
    if q.get('amazon_url_es'):
        azioni += ('<a class="q-more" href="%s" target="_blank" rel="noopener noreferrer" aria-label="Edizione in spagnolo su Amazon: %s">Edizione in spagnolo'
                   '<span class="vh">, si apre in una nuova scheda</span></a>' % (attr(q['amazon_url_es']), attr(nome)))
    if pagina:
        azioni += '<a class="q-more" href="%s" aria-label="Scopri il quaderno: %s">Scopri il quaderno</a>' % (pagina, attr(nome))
    corpo = '<p>%s</p>' % esc(q['descrizione'])
    if azioni:
        corpo += '<div class="q-actions">%s</div>' % azioni
    return ('<li><article class="q-card" id="%s">%s<div class="q-head"><div class="q-chips">%s</div><h3 class="q-title">%s</h3></div>'
            '<div class="q-body">%s</div></article></li>' % (attr(q['id']), copertina, chips, titolo, corpo))


def blocco(quaderni, formato):
    righe = [scheda(q) for q in quaderni if q['formato'] == formato and q.get('attivo', True)]
    return '\n'.join('          ' + r for r in righe)


def main(solo_controllo):
    quaderni = json.loads(DATI.read_text(encoding='utf-8'))
    with open(PAGINA, encoding='utf-8', newline='') as f:
        s = f.read()
    nuovo = s
    for formato in ('breve', 'completo'):
        pat = re.compile(r'(<!-- QUADERNI:%s -->)(.*?)(<!-- /QUADERNI:%s -->)' % (formato, formato), re.S)
        assert len(pat.findall(nuovo)) == 1, 'marcatori mancanti per ' + formato
        nuovo = pat.sub(lambda m: m.group(1) + '\n' + blocco(quaderni, formato) + '\n        ' + m.group(3), nuovo)
    # ItemList nei dati strutturati: solo i quaderni con pagina propria
    voci = [q for q in quaderni if q.get('attivo', True) and ha_pagina(q)]
    mm = re.search(r'(<script type="application/ld\+json" id="quaderni-jsonld">)(.*?)(</script>)', nuovo, re.S)
    assert mm, 'JSON-LD #quaderni-jsonld mancante'
    ld = json.loads(mm.group(2))
    for nodo in ld['@graph']:
        if nodo.get('@type') == 'CollectionPage':
            nodo['mainEntity'] = {'@type': 'ItemList', 'numberOfItems': len(voci), 'itemListElement': [
                {'@type': 'ListItem', 'position': i + 1, 'url': '%s/quaderni/%s/' % (BASE, q['id']), 'name': nome_completo(q)} for i, q in enumerate(voci)]}
    testo_ld = json.dumps(ld, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    nuovo = nuovo[:mm.start(2)] + testo_ld + nuovo[mm.end(2):]
    if solo_controllo:
        if nuovo != s:
            print('quaderni/index.html e\' da rigenerare: lancia python3 scripts/genera-quaderni.py')
            sys.exit(1)
        print('quaderni/index.html e\' allineato a data/quaderni.json')
        return
    with open(PAGINA, 'w', encoding='utf-8', newline='') as f:
        f.write(nuovo)
    print('quaderni/index.html aggiornato: %d schede' % sum(1 for q in quaderni if q.get('attivo', True)))


if __name__ == '__main__':
    main('--check' in sys.argv)
