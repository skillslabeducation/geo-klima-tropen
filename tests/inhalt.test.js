/* Inhalte aller Stationen: vollständig, eindeutig, jede Aufgabe mit ihrer Lösung lösbar,
   Abbildungen, Fotos und Lexikon vorhanden, Bericht-Aufgaben und Funksprüche im richtigen Format.
   Dazu die Klimadaten: Zonen passen zu den Tabellen im Buch.
   Nur eine Station prüfen: NUR=wetter node tests/inhalt.test.js */
const fs = require('fs');
const path = require('path');
const laden = require('./laden');
const { test, ok, eq, fertig } = require('./mini');

const W = laden();
const A = W.aufgaben;
const NUR = process.env.NUR || null;
const IDS = ['wetter', 'zonen', 'vegetation', 'passat', 'oase', 'plantage', 'tisch'];
const AUTO = ['wahl', 'mehrfach', 'luecke', 'eingabe', 'liste', 'zuordnen', 'reihenfolge', 'beschriften', 'tabelle', 'matrix', 'zahl', 'behauptung', 'sortieren', 'antippen'];
const ERKLAER_OPS = ['beschreiben', 'verorten', 'darstellen', 'erklaeren', 'erlaeutern', 'vergleichen', 'auswerten'];
const URTEIL_OPS = ['beurteilen', 'bewerten'];

const alle = (W.stationen || []).slice().sort((a, b) => a.nr - b.nr);
const sts = NUR ? alle.filter((b) => b.id === NUR) : alle;

if (!NUR) {
  test('genau sieben Stationen in der richtigen Reihenfolge', () => eq(alle.map((b) => b.id), IDS));
  test('Nummern 1 bis 7', () => eq(alle.map((b) => b.nr), [1, 2, 3, 4, 5, 6, 7]));
} else {
  test('Station ' + NUR + ' vorhanden', () => eq(sts.length, 1));
}

function punkteSumme(p) { return (p || []).reduce((s, x) => s + x.p, 0); }
function dfns(html) { const out = []; String(html || '').replace(/<dfn>([\s\S]*?)<\/dfn>/g, (m, t) => { out.push(t.replace(/<[^>]+>/g, '').trim()); return m; }); return out; }

function pruefeBild(x, wo) {
  if (x.abb) ok(W.abb.liste[x.abb], wo + ': Abbildung ' + x.abb + ' fehlt');
  if (x.abb === 'klimadiagramm') ok(x.abbOpts && W.klimaOrte[x.abbOpts.ort], wo + ': Ort fürs Klimadiagramm fehlt');
  if (x.abb === 'klimadiagramme') ok(x.abbOpts && x.abbOpts.orte && x.abbOpts.orte.every((o) => W.klimaOrte[o]), wo + ': Orte fürs Klimadiagramm-Quartett fehlen');
  if (x.foto) ok(W.fotos && W.fotos[x.foto], wo + ': Foto ' + x.foto + ' fehlt');
  if (x.diagramm) ok(W.klimaOrte[x.diagramm], wo + ': Klimadiagramm-Ort ' + x.diagramm + ' fehlt');
}

function pruefeItem(it, wo) {
  ok(it.id, wo + ': id fehlt');
  ok(A.TYPEN.indexOf(it.typ) >= 0, wo + ' ' + it.id + ': unbekannter Typ ' + it.typ);
  ok(A.richtig(it, A.loesung(it)), it.id + ': mit eigener Lösung nicht richtig');
  ok(String(A.loesungText(it)).length > 0, it.id + ': Lösungstext leer');
  if (it.typ !== 'luecke' && it.typ !== 'behauptung') ok(it.frage, it.id + ': frage fehlt');
  if (it.typ === 'wahl' || it.typ === 'mehrfach') {
    ok(new Set(it.optionen).size === it.optionen.length, it.id + ': doppelte Optionen');
    ok(it.optionen.length >= 3, it.id + ': weniger als 3 Optionen');
  }
  if (it.typ === 'luecke') A.parseLuecke(it.text).filter((s) => s.optionen).forEach((s) => ok(s.optionen.length >= 2, it.id + ': Lücke mit nur einer Option'));
  if (it.typ === 'behauptung') ok(it.gruende.length >= 2 && it.richtig < it.gruende.length, it.id + ': Gründe');
  pruefeBild(it, it.id);
  if (it.typ === 'beschriften') it.strukturen.forEach((s) => ok(W.abb.liste[it.abb] && W.abb.liste[it.abb].strukturen[s], it.id + ': Struktur ' + s + ' fehlt in ' + it.abb));
  if (it.typ === 'antippen') {
    ok(it.auswahl && it.auswahl.length >= 3, it.id + ': antippen braucht mindestens 3 Stellen');
    ok(it.auswahl.indexOf(it.richtig) >= 0, it.id + ': richtige Stelle nicht in der Auswahl');
    it.auswahl.forEach((s) => ok(W.abb.liste[it.abb] && W.abb.liste[it.abb].strukturen[s], it.id + ': Struktur ' + s + ' fehlt in ' + it.abb));
  }
}

function pruefeSchreib(e, wo) {
  ok(e.id, wo + ': id fehlt');
  ok(W.operatoren[e.operator], e.id + ': Operator ' + e.operator + ' unbekannt');
  ok(e.frage && e.muster, e.id + ': frage oder muster fehlt');
  ok(e.muster.replace(/<[^>]+>/g, '').length >= 200, e.id + ': Musterantwort kürzer als 200 Zeichen');
  ok(e.punkte && e.punkte.length >= 2, e.id + ': weniger als 2 Erwartungspunkte');
  e.punkte.forEach((p) => ok(p.text && p.p > 0 && (p.art == null || p.art === 'sach' || p.art === 'wert'), e.id + ': Punkt unvollständig'));
  ok(e.begriffe && e.begriffe.length >= 2, e.id + ': weniger als 2 Begriffe für den Radar');
  e.begriffe.forEach((b) => ok(b.name && b.muster && b.muster.length, e.id + ': Begriff unvollständig'));
  pruefeBild(e, e.id);
}

const gesehen = new Set();
function eindeutig(id) { ok(!gesehen.has(id), 'ID doppelt: ' + id); gesehen.add(id); }

sts.forEach((st) => {
  const P = st.id + ': ';
  test(P + 'Kopfdaten', () => {
    ['titel', 'ort', 'thema', 'buch', 'pilotin', 'leitfrage'].forEach((k) => ok(st[k], P + k + ' fehlt'));
    ok(st.checkliste >= 1 && st.checkliste <= 7, P + 'checkliste 1–7');
  });
  test(P + 'Karten 4–7', () => {
    ok(st.karten.length >= 4 && st.karten.length <= 7, P + st.karten.length + ' Karten');
    st.karten.forEach((k, i) => { ok(k.titel && k.text && k.merk, P + 'Karte ' + (i + 1) + ' unvollständig'); pruefeBild(k, P + 'Karte ' + (i + 1)); });
  });
  test(P + 'Lexikon für jedes <dfn>', () => {
    const fehlt = [];
    st.karten.forEach((k) => dfns(k.text).forEach((d) => { if (!W.lexikonEintrag(d)) fehlt.push(d); }));
    eq(fehlt, []);
  });
  test(P + 'Übungen 14–22, gemischt, lösbar', () => {
    ok(st.ueben.length >= 14 && st.ueben.length <= 22, P + st.ueben.length + ' Übungen');
    st.ueben.forEach((it, i) => { ok(it.id === st.id + '-u' + (i + 1), P + 'ID ' + it.id + ' statt ' + st.id + '-u' + (i + 1)); eindeutig(it.id); pruefeItem(it, P); });
    const typen = new Set(st.ueben.map((u) => u.typ));
    ok(typen.size >= 6, P + 'nur ' + typen.size + ' Aufgabentypen');
    ok(st.ueben.some((u) => u.typ === 'behauptung'), P + 'keine Behauptung');
    ok(st.ueben.some((u) => u.typ === 'sortieren' || u.typ === 'zuordnen'), P + 'kein Sortieren/Zuordnen');
    ok(st.ueben.some((u) => u.abb || u.foto), P + 'keine Aufgabe mit Abbildung oder Foto');
  });
  test(P + 'Schreibaufgaben 2–4', () => {
    ok(st.erklaeren.length >= 2 && st.erklaeren.length <= 4, P + st.erklaeren.length + ' Schreibaufgaben');
    st.erklaeren.forEach((e, i) => { ok(e.id === st.id + '-e' + (i + 1), P + 'ID ' + e.id); eindeutig(e.id); pruefeSchreib(e, P); });
  });
  test(P + 'Bericht: Wissen', () => {
    const w = st.bericht.wissen;
    ok(w.length >= 5, P + 'weniger als 5 Wissensaufgaben');
    w.forEach((it) => {
      ok(it.id.indexOf(st.id + '-bw') === 0, P + 'ID ' + it.id); eindeutig(it.id); pruefeItem(it, P);
      ok(AUTO.indexOf(it.typ) >= 0 && !it.zusatz, it.id + ': Typ oder Zusatz im Bericht');
      ok(it.p == null || it.p === 1, it.id + ': Wissensaufgaben zählen 1 Punkt');
    });
  });
  test(P + 'Bericht: Schreiben', () => {
    const s = st.bericht.schreiben;
    ok(s.length >= 1 && s.length <= 2, P + '1–2 Schreibaufgaben');
    s.forEach((e) => {
      ok(e.id.indexOf(st.id + '-bs') === 0, P + 'ID ' + e.id); eindeutig(e.id); pruefeSchreib(e, P); ok(!e.zusatz, e.id + ': Zusatz');
      if (URTEIL_OPS.indexOf(e.operator) >= 0) eq(punkteSumme(e.punkte), 8, e.id + ': Urteilsaufgaben 8 Punkte');
      else { ok(ERKLAER_OPS.indexOf(e.operator) >= 0, e.id + ': Operator ' + e.operator); eq(punkteSumme(e.punkte), 7, e.id + ': Erklär-Aufgaben 7 Punkte'); }
    });
  });
  test(P + 'Funksprüche', () => {
    const g = st.funk;
    ok(g.length >= 8, P + 'weniger als 8 Funksprüche');
    g.forEach((x) => { ok(x.id.indexOf(st.id + '-f') === 0, P + 'ID ' + x.id); eindeutig(x.id); ok(typeof x.stimmt === 'boolean' && x.aussage && x.erkl, x.id + ': unvollständig'); });
    ok(g.filter((x) => x.stimmt).length >= 3 && g.filter((x) => !x.stimmt).length >= 3, P + 'Funksprüche zu einseitig');
  });
  test(P + 'Souvenirs', () => {
    ok(st.souvenirs.length >= 1 && st.souvenirs.length <= 2, P + '1–2 Souvenirs');
    st.souvenirs.forEach((s) => { ok(s.id.indexOf(st.id + '-s') === 0, P + 'ID ' + s.id); eindeutig(s.id); ok(s.titel && s.text && s.nachweis, s.id + ': unvollständig'); });
  });
});

/* ---------- Abbildungen ---------- */
test('jede Abbildung lässt sich nummeriert und beschriftet erzeugen', () => {
  Object.keys(W.abb.liste).forEach((n) => {
    if (n === 'klimadiagramm' || n === 'klimadiagramme') return;
    if (NUR && !sts.some((st) => JSON.stringify(st).indexOf('"' + n + '"') >= 0)) return;
    const ids = Object.keys(W.abb.liste[n].strukturen);
    const nummern = {}; ids.forEach((id, i) => { nummern[id] = i + 1; });
    const a = W.abb.svgText(n, { nummern });
    const b = W.abb.svgText(n, { beschriftet: true });
    ok(a.indexOf('<svg') === 0 && b.indexOf('</svg>') > 0, n + ': kein SVG');
    ids.forEach((id) => ok(b.indexOf(W.esc(W.abb.liste[n].strukturen[id].label).split('|')[0]) >= 0 || W.abb.liste[n].strukturen[id].kurz, n + ': Label ' + id + ' fehlt'));
  });
});

/* ---------- Klimadaten ---------- */
test('Klimadaten: 12 Werte, Zone nach dem Jahresmittel (Buch S. 22)', () => {
  Object.keys(W.klimaOrte).forEach((k) => {
    const o = W.klimaOrte[k];
    ok(o.t.length === 12 && o.n.length === 12, k + ': nicht 12 Werte');
    ok(o.name && o.land && o.hoehe != null && o.koord && o.quelle, k + ': Kopfdaten fehlen');
    eq(W.klima.zoneNachT(W.klima.jahresmittel(o.t)), o.zone, k + ': Zone');
    ok(W.klima.VEGETATION[o.vegetation], k + ': Vegetation unbekannt');
    ok(o.lageOptionen && o.lageOptionen.length >= 3 && o.vegOptionen && o.vegOptionen.indexOf(o.vegetation) < 0, k + ': Optionen');
  });
});
test('Klimadaten: Vegetationszonen der Tropen passen zur Tabelle S. 26/27', () => {
  Object.keys(W.klimaOrte).forEach((k) => {
    const o = W.klimaOrte[k];
    const N = W.klima.jahressumme(o.n), r = W.klima.regenmonate(o);
    if (o.vegetation === 'regenwald') ok(N > 1500 && r >= 11, k + ': Regenwald braucht über 1500 mm und (fast) ganzjährig Feuchte');
    if (o.vegetation === 'feuchtsavanne') ok(N > 1000 && r >= 6 && r <= 10, k + ': Feuchtsavanne');
    if (o.vegetation === 'trockensavanne') ok(N >= 500 && N <= 1000 && r >= 4 && r <= 6, k + ': Trockensavanne');
    if (o.vegetation === 'dornstrauchsavanne') ok(N >= 250 && N <= 500 && r <= 4, k + ': Dornstrauchsavanne');
    if (o.vegetation === 'wueste') ok(N < 250, k + ': Wüste');
  });
});
test('Klimadaten: Werkstatt-Orte sind zeichenbar (höchstens 250 mm im Monat, nur positive Temperaturen)', () => {
  Object.keys(W.klimaOrte).filter((k) => W.klimaOrte[k].werkstatt).forEach((k) => {
    const o = W.klimaOrte[k];
    ok(Math.max.apply(null, o.n) <= 250 && Math.min.apply(null, o.t) > 0, k);
  });
});

/* ---------- Fotos ---------- */
const ROOT = laden.ROOT;
test('Fotos vorhanden, klein und mit Nachweis', () => {
  Object.keys(W.fotos || {}).forEach((id) => {
    const f = W.fotos[id];
    const p = path.join(ROOT, f.datei || '');
    ok(f.datei && fs.existsSync(p), id + ': Datei fehlt ' + f.datei);
    if (fs.existsSync(p)) ok(fs.statSync(p).size <= 250 * 1024, id + ': größer als 250 KB');
    ok(f.alt && f.titel && f.urheber && f.lizenz && f.seite, id + ': Angaben fehlen');
  });
});

/* ---------- Forschungsbericht ---------- */
if (!NUR) {
  test('Forschungsbericht: 40 Punkte bei 30 Seeds, Teil A 12, Teil B 13, Teil C 15', () => {
    for (let s = 1; s <= 30; s++) {
      const p = W.bericht.erzeugen(s * 7919);
      const sum = (t) => t.aufgaben.reduce((x, a) => x + a.punkte, 0);
      eq(p.teile.map(sum), [12, 13, 15], 'Seed ' + s);
    }
  });
  test('insgesamt mindestens 4 Aufgaben zum Operator', () => {
    const n = alle.reduce((s, st) => s + st.ueben.filter((u) => u.operatorTraining).length, 0);
    ok(n >= 4, 'nur ' + n + ' (Feld operatorTraining: true setzen)');
  });
}

fertig('inhalt' + (NUR ? ' ' + NUR : ''));
