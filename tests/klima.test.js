/* Klimadiagramme: Rechnen, Zone, Regenmonate, Achsen, Bewertung einer Zeichnung, erzeugte Auswerte-Aufgaben. */
const laden = require('./laden');
const { test, ok, eq, near, fertig } = require('./mini');

const W = laden(['js/util.js', 'js/text.js', 'js/logic.js', 'js/state.js', 'js/abb/basis.js', 'js/klima.js', 'js/aufgaben.js', 'js/inhalt/klimadaten.js']);
const K = W.klima;
const O = W.klimaOrte;

test('Jahresmittel und Summe (Hamburg)', () => { eq(K.jahresmittel(O.hamburg.t), 9.7); eq(K.jahressumme(O.hamburg.n), 772); });
test('Zonen-Schwellen wie im Buch (S. 22, M3)', () => eq([-10.5, -10, -0.1, 0, 11.9, 12, 24, 24.1].map(K.zoneNachT), ['polar', 'subpolar', 'subpolar', 'gemaessigt', 'gemaessigt', 'subtropisch', 'subtropisch', 'tropisch']));
test('Regenmonate: Säule über der Kurve (N > 2 T)', () => { eq(K.regenmonate(O.ouagadougou), 4); eq(K.regenmonate(O.tahoua), 3); eq(K.regenmonate(O.bangui), 9); eq(K.regenmonate(O.ouargla), 0); });
test('Kennzahlen Ouagadougou', () => {
  const k = K.kennzahlen(O.ouagadougou);
  eq([k.waermster, k.kaeltester, k.schwankung, k.nassester, k.zone], [3, 0, 8.5, 7, 'tropisch']);
});
test('Achsen: 10 °C auf Höhe von 20 mm, mindestens 100 mm', () => {
  const R = K.rahmen(O.hamburg);
  eq([R.mm, R.tTop, R.tBot], [100, 50, 0]);
  near(R.yN(20), R.yT(10), 1e-9);
  const R2 = K.rahmen(O.barrow);
  eq([R2.mm, R2.tBot], [100, -30]);
  const R3 = K.rahmen(O.manaus);
  eq(R3.mm, 340);
});
test('Zeichnung: Lösung gibt 14 von 14 Punkten', () => {
  const b = K.bewerte(O.bangui, K.loesung(O.bangui));
  eq([b.punkte, b.max, b.anteil], [14, 14, 1]);
});
test('Zeichnung: Toleranz 4 mm und 1 °C', () => {
  const a = K.loesung(O.bangui);
  a.n[0] += 4; a.t[0] += 1; a.n[1] += 5; a.t[1] -= 1.1;
  const b = K.bewerte(O.bangui, a);
  eq([b.saeulen[0], b.kurve[0], b.saeulen[1], b.kurve[1], b.punkte], [true, true, false, false, 13]);
});
test('Zeichnung: T mit Komma und N als Text', () => {
  const a = K.loesung(O.hamburg); a.T = '9,7'; a.N = '772 mm';
  ok(K.bewerte(O.hamburg, a).T && K.bewerte(O.hamburg, a).N);
  a.T = '9,4';
  ok(!K.bewerte(O.hamburg, a).T);
});
test('Zeichnung: leer und offen', () => {
  ok(K.leer({ n: new Array(12).fill(null), t: new Array(12).fill(null), T: '', N: '' }));
  eq(K.offen({ n: [1], t: [], T: '1', N: '' }), 11 + 12 + 1);
});
test('Aufgabentyp diagramm in der Engine', () => {
  const it = { id: 'wetter-werk-bangui', typ: 'diagramm', ort: 'bangui', frage: '?' };
  ok(W.aufgaben.richtig(it, W.aufgaben.loesung(it)));
  ok(W.aufgaben.leer(it, null));
  ok(/T = 25,8 °C/.test(W.aufgaben.loesungText(it)));
});
test('Auswerte-Aufgaben aller Orte: eindeutige IDs, mit Lösung lösbar', () => {
  const ids = new Set();
  Object.keys(O).forEach((ort) => K.auswertung(ort).forEach((it) => {
    ok(!ids.has(it.id), it.id); ids.add(it.id);
    ok(W.aufgaben.richtig(it, W.aufgaben.loesung(it)), it.id);
    if (it.typ === 'wahl') ok(new Set(it.optionen).size === it.optionen.length, it.id + ' Optionen doppelt');
  }));
});
test('SVG eines Klimadiagramms: Kopfzeile mit T und N', () => {
  const s = K.svgText(O.ouesso, {});
  ok(s.indexOf('Ouesso') > 0 && s.indexOf('T = 25,3 °C') > 0 && s.indexOf('N = 1635 mm') > 0);
  ok(K.svgText(O.ouesso, { anonym: 'B' }).indexOf('Ouesso') < 0, 'anonym verrät den Namen');
});

fertig('klima');
