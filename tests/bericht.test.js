/* Der Forschungsbericht (Probearbeit): 40 Punkte (A 12, B 13, C 15), Varianten, Klimadiagramm in Teil B, Auswertung, Restzeit. */
const laden = require('./laden');
const { test, ok, eq, fertig } = require('./mini');

const W = laden(['js/util.js', 'js/text.js', 'js/logic.js', 'js/state.js', 'js/operatoren.js', 'js/abb/basis.js', 'js/klima.js', 'js/aufgaben.js',
  'js/schreiben.js', 'js/inhalt/basis.js', 'js/inhalt/klimadaten.js', 'js/inhalt/bericht.js', 'js/bericht-ansicht.js']);
W.state.load();

const IDS = ['wetter', 'zonen', 'vegetation', 'passat', 'oase', 'plantage', 'tisch'];
function wahl(id) { return { id, typ: 'wahl', frage: '?', optionen: ['a', 'b', 'c'], richtig: 1 }; }
function schreib(id, op, p) { return { id, operator: op, frage: '?', begriffe: [], punkte: [{ text: 'x', p: p - 3 }, { text: 'y', p: 3 }], muster: 'm' }; }
W.stationen = IDS.map((id, i) => ({
  id, nr: i + 1, titel: id, ort: id, ueben: [], erklaeren: [], karten: [],
  bericht: {
    wissen: [1, 2, 3, 4, 5].map((n) => wahl(id + '-bw' + n)),
    schreiben: i % 2 ? [schreib(id + '-bs1', 'erklaeren', 7)] : [schreib(id + '-bs1', 'erklaeren', 7), schreib(id + '-bs2', i === 0 ? 'bewerten' : 'beurteilen', 8)]
  }
}));
W.stationen.push({ id: 'zusatz', nr: 8, titel: 'x', ueben: [], erklaeren: [], karten: [], bericht: { wissen: [Object.assign(wahl('zusatz-bw1'), { zusatz: true })], schreiben: [] } });

const B = W.bericht;
function aufgaben(p) { return p.teile.reduce((a, t) => a.concat(t.aufgaben), []); }
function summe(t) { return t.aufgaben.reduce((s, a) => s + a.punkte, 0); }

test('Seeds 1–50: 40 Punkte, A 12, B 13, C 15, eindeutig, lösbar, kein Zusatz', () => {
  for (let s = 1; s <= 50; s++) {
    const p = B.erzeugen(s);
    eq(p.teile.map(summe), [12, 13, 15], 'Seed ' + s);
    const keys = aufgaben(p).map((x) => x.key);
    eq(new Set(keys).size, keys.length, 'Seed ' + s + ' doppelt');
    aufgaben(p).forEach((x) => { if (x.item) ok(W.aufgaben.richtig(x.item, W.aufgaben.loesung(x.item)), x.key); ok(x.key.indexOf('zusatz') < 0, 'Zusatz in Seed ' + s); });
  }
});
test('Teil B beginnt mit einem Klimadiagramm eines Werkstatt-Orts (8 P.)', () => {
  for (let s = 1; s <= 20; s++) {
    const b = B.erzeugen(s).teile[1].aufgaben;
    eq([b[0].item.typ, b[0].punkte], ['diagramm', 8]);
    ok(W.klimaOrte[b[0].item.ort].werkstatt, 'Seed ' + s);
    eq(b.length, 6);
    b.slice(1).forEach((x) => ok(x.item.id.indexOf('-aw-' + b[0].item.ort) > 0, x.key));
  }
});
test('Seeds 1–30: mindestens 4 verschiedene Orte in Teil B', () => {
  const orte = new Set();
  for (let s = 1; s <= 30; s++) orte.add(B.erzeugen(s).teile[1].ort);
  ok(orte.size >= 4, [...orte].join(','));
});
test('gleicher Seed, gleiche Probearbeit', () => eq(aufgaben(B.erzeugen(7)).map((x) => x.key), aufgaben(B.erzeugen(7)).map((x) => x.key)));
test('Teil C: eine Erklär- und eine Urteilsaufgabe aus zwei Stationen', () => {
  for (let s = 1; s <= 30; s++) {
    const c = B.erzeugen(s).teile[2].aufgaben;
    eq([c[0].erkl.operator === 'erklaeren', ['beurteilen', 'bewerten'].indexOf(c[1].erkl.operator) >= 0], [true, true], 'Seed ' + s);
    ok(c[0].station !== c[1].station, 'Seed ' + s);
  }
});
test('Auswertung: alles richtig und alle Haken ergibt 40/40', () => {
  const p = B.erzeugen(3);
  const antw = {}, bew = {};
  aufgaben(p).forEach((x) => { if (x.item) antw[x.key] = W.aufgaben.loesung(x.item); else bew[x.key] = x.erkl.punkte.map((q, i) => i); });
  const e = B.auswerten(p, antw, bew);
  eq([e.punkte, e.max, e.falsch.length], [40, 40, 0]);
});
test('Auswertung: leer ergibt 0', () => {
  const p = B.erzeugen(3);
  const e = B.auswerten(p, {}, {});
  eq(e.punkte, 0);
  eq(e.falschBeantwortet, []);
});
test('Klimadiagramm: halb richtig gezeichnet gibt Teilpunkte, wird aber keine Turbulenz', () => {
  const p = B.erzeugen(11);
  const d = p.teile[1].aufgaben[0];
  const o = W.klimaOrte[d.item.ort];
  const a = { n: o.n.slice(), t: new Array(12).fill(null), T: '', N: '' };
  const e = B.auswerten(p, { [d.key]: a }, {});
  eq(e.teile[1].aufgaben[0].erreicht, W.logic.punkteRunden(6 / 14, 8));
  ok(e.falsch.indexOf(d.key) >= 0 && e.falschBeantwortet.indexOf(d.key) < 0);
});
test('Turbulenzen nur für beantwortete falsche Aufgaben', () => {
  const p = B.erzeugen(4);
  const erste = p.teile[0].aufgaben[0];
  const e = B.auswerten(p, { [erste.key]: 0 }, {});
  eq(e.falschBeantwortet, [erste.key]);
});
test('Restzeit einer vor 50 Minuten gestarteten Probearbeit ist abgelaufen', () => {
  W.state.pruefungStarten(1, 45);
  const l = W.state.pruefungLaufend();
  l.start = Date.now() - 50 * 60 * 1000;
  ok(W.berichtAnsicht.restSekunden(l) <= 0);
  l.start = Date.now();
  ok(W.berichtAnsicht.restSekunden(l) > 44 * 60);
});
test('Schreibaufgaben zu den Keys wiederfinden', () => {
  const p = B.erzeugen(9);
  p.teile[2].aufgaben.forEach((x) => eq(B.erklNachId(x.key).id, x.key));
});

fertig('bericht');
