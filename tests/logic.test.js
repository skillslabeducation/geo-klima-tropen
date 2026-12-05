/* Spiellogik und Speicher: Stations-Status, Werkstatt-Pflicht, Turbulenzen, Meilen, Lernplan, Note, kaputte Stände. */
const laden = require('./laden');
const { test, ok, eq, fertig } = require('./mini');

const DATEIEN = ['js/util.js', 'js/text.js', 'js/logic.js', 'js/state.js'];
function neu() { const W = laden(DATEIEN); W.state.load(); return W; }

const ST = {
  id: 'oase', nr: 5,
  karten: [{ titel: 'a' }, { titel: 'b' }],
  ueben: [1, 2, 3, 4, 5].map((n) => ({ id: 'oase-u' + n, typ: 'wahl' })).concat([{ id: 'oase-u6', typ: 'wahl', zusatz: true }]),
  erklaeren: [{ id: 'oase-e1' }, { id: 'oase-e2' }]
};
const WETTER = { id: 'wetter', nr: 1, werkstattPflicht: true, karten: [{ titel: 'a' }], ueben: [{ id: 'wetter-u1', typ: 'wahl' }], erklaeren: [] };
function erfuellen(W) {
  W.state.karteGesehen('oase', 1);
  ['oase-u1', 'oase-u2', 'oase-u3', 'oase-u4'].forEach((id) => W.state.itemErgebnis(id, true));
  W.state.erklSpeichern('oase-e1', { prozent: 0.6 });
  W.state.erklSpeichern('oase-e2', { prozent: 0.6 });
}

test('leerer Stand: nicht begonnen, nichts fertig', () => {
  const W = neu();
  const s = W.logic.stationStatus(ST, W.state.data);
  eq([s.stufe, s.p, s.fertig], [0, 0, false]);
});
test('eine Karte gesehen: begonnen', () => {
  const W = neu();
  W.state.karteGesehen('oase', 0);
  eq(W.logic.stationStatus(ST, W.state.data).stufe, 1);
});
test('alles erfüllt: Stempel', () => {
  const W = neu();
  erfuellen(W);
  const s = W.logic.stationStatus(ST, W.state.data);
  eq([s.fertig, s.p, s.stufe, s.fehlt.length], [true, 1, 3, 0]);
});
test('nur 3 von 5 Pflichtübungen: nicht fertig, höchstens 95 %', () => {
  const W = neu();
  W.state.karteGesehen('oase', 1);
  ['oase-u1', 'oase-u2', 'oase-u3', 'oase-u6'].forEach((id) => W.state.itemErgebnis(id, true));
  W.state.erklSpeichern('oase-e1', { prozent: 1 }); W.state.erklSpeichern('oase-e2', { prozent: 1 });
  const s = W.logic.stationStatus(ST, W.state.data);
  ok(!s.fertig && s.p <= 0.95, JSON.stringify(s));
});
test('Schreibaufgabe unter 60 % verhindert den Stempel', () => {
  const W = neu();
  W.state.karteGesehen('oase', 1);
  ['oase-u1', 'oase-u2', 'oase-u3', 'oase-u4'].forEach((id) => W.state.itemErgebnis(id, true));
  W.state.erklSpeichern('oase-e1', { prozent: 0.6 });
  W.state.erklSpeichern('oase-e2', { prozent: 0.5 });
  ok(!W.logic.stationStatus(ST, W.state.data).fertig);
});
test('Station 1 braucht ein Werkstatt-Diagramm mit mindestens 80 %', () => {
  const W = neu();
  W.state.karteGesehen('wetter', 0);
  W.state.itemErgebnis('wetter-u1', true);
  let s = W.logic.stationStatus(WETTER, W.state.data);
  ok(!s.fertig && s.fehlt.some((f) => /Werkstatt/.test(f)), 'ohne Werkstatt fertig');
  W.state.werkstattErgebnis('hamburg', 0.7);
  ok(!W.logic.stationStatus(WETTER, W.state.data).fertig, '70 % reicht nicht');
  W.state.werkstattErgebnis('bangui', 0.85);
  ok(W.logic.stationStatus(WETTER, W.state.data).fertig, '85 % reicht');
});
test('Werkstatt merkt sich das beste Ergebnis je Ort', () => {
  const W = neu();
  W.state.werkstattErgebnis('hamburg', 0.9);
  W.state.werkstattErgebnis('hamburg', 0.4);
  eq(W.state.data.werkstatt.hamburg, 0.9);
  eq(W.logic.werkstattBest(W.state.data), 0.9);
});
test('Fehler wird Turbulenz, zweimal richtig beruhigt sie', () => {
  const W = neu();
  W.state.itemErgebnis('oase-u1', false);
  eq(W.state.turbulenzListe(), ['oase-u1']);
  W.state.itemErgebnis('oase-u1', true);
  eq(W.state.turbulenzListe(), ['oase-u1']);
  const r = W.state.itemErgebnis('oase-u1', true);
  ok(r.behoben); eq(W.state.turbulenzListe(), []);
});
test('richtig ohne Turbulenz zählt nicht als beruhigt', () => {
  const W = neu();
  ok(!W.state.itemErgebnis('oase-u1', true).behoben);
  eq(W.state.data.beruhigt, 0);
});
test('Schreibaufgabe unter 60 % wird Turbulenz, ab 80 % beruhigt', () => {
  const W = neu();
  W.state.erklSpeichern('oase-e1', { prozent: 0.4 });
  eq(W.state.turbulenzListe(), ['e:oase-e1']);
  W.state.erklSpeichern('oase-e1', { prozent: 0.7 });
  eq(W.state.turbulenzListe(), ['e:oase-e1']);
  W.state.erklSpeichern('oase-e1', { prozent: 0.8 });
  eq(W.state.turbulenzListe(), []);
});
test('Turbulenz einer anderen Station zählt nicht', () => {
  const W = neu();
  W.state.itemErgebnis('passat-u1', false);
  W.state.itemErgebnis('x', false, 'oase');
  eq(W.logic.stationStatus(ST, W.state.data).turbulenzen, 1);
});
test('Meilen: 10 je Aufgabe, 30 je Schreibaufgabe ab 60 %, 50 je Werkstatt-Diagramm', () => {
  const W = neu();
  W.state.itemErgebnis('oase-u1', true);
  W.state.erklSpeichern('oase-e1', { prozent: 0.6 });
  W.state.werkstattErgebnis('hamburg', 0.8);
  eq(W.logic.meilen(W.state.data, [ST]).stand, 90);
});
test('Meilen: Stempel +100, beruhigt +20, Urkunde +200', () => {
  const W = neu();
  erfuellen(W);
  W.state.itemErgebnis('oase-u5', false); W.state.itemErgebnis('oase-u5', true); W.state.itemErgebnis('oase-u5', true);
  W.state.data.pruefung.urkunde = '2026-12-05';
  eq(W.logic.meilen(W.state.data, [ST]).stand, 50 + 60 + 100 + 20 + 200);
});
test('Beruhigen bringt je Aufgabe nur einmal Meilen', () => {
  const W = neu();
  for (let i = 0; i < 2; i++) { W.state.itemErgebnis('oase-u1', false); W.state.itemErgebnis('oase-u1', true); W.state.itemErgebnis('oase-u1', true); }
  eq(W.logic.meilen(W.state.data, []).stand, 10 + 20);
});
test('Souvenir nur mit genug Meilen', () => {
  const W = neu();
  W.souvenirs = [{ id: 's1', kosten: 150 }];
  ok(!W.state.souvenirOeffnen('s1', []));
  for (let i = 1; i <= 15; i++) W.state.itemErgebnis('x-u' + i, true);
  ok(W.state.souvenirOeffnen('s1', []));
  eq(W.logic.meilen(W.state.data, []).stand, 0);
});
test('Bericht ab 80 % gibt die Urkunde, Bestwert bleibt', () => {
  const W = neu();
  W.state.pruefungStarten(1, 45);
  W.state.pruefungBeenden({ punkte: 33, max: 40 });
  ok(W.state.data.pruefung.urkunde);
  W.state.pruefungStarten(2, 45);
  W.state.pruefungBeenden({ punkte: 10, max: 40 });
  eq(W.state.data.pruefung.best, 33 / 40);
});
test('falsche Typen im Speicher werden ersetzt', () => {
  const W = laden(DATEIEN);
  W.store.set('kurs-aequator-v1', { v: 1, name: 5, items: [], werkstatt: { hamburg: 'x', bangui: 0.9 }, funk: 'x', pruefung: { laeufe: 'x', laufend: { seed: 'x' } } });
  W.state.load();
  eq([W.state.data.name, Array.isArray(W.state.data.items), W.state.data.werkstatt, W.state.data.funk.best, W.state.data.pruefung.laeufe, W.state.data.pruefung.laufend], ['', false, { bangui: 0.9 }, 0, [], null]);
});
test('kein JSON im Speicher: frischer Stand', () => {
  const W = laden(DATEIEN);
  W.kontext = require('./laden').kontext;
  W.state.load();
  eq(W.state.data.v, 1);
});
test('Code einer anderen Seite wird abgelehnt, eigener Code klappt', () => {
  const W = neu();
  ok(!W.state.importCode('STEIN-AUF-STEIN:{"v":1}'));
  W.state.setName('Kim');
  const c = W.state.exportCode();
  const W2 = neu();
  ok(W2.state.importCode(c));
  eq(W2.state.data.name, 'Kim');
});
test('Import sichert den alten Stand', () => {
  const W = neu();
  W.state.setName('Alt');
  const W2 = neu(); W2.state.setName('Neu');
  ok(W.state.importCode(W2.state.exportCode()));
  eq(W.store.get('kurs-aequator-v1-vorher', {}).name, 'Alt');
});

/* ---------- Lernplan ---------- */
test('Arbeit heute: kein Plan', () => { const W = neu(); eq(W.logic.lernplan('2026-12-05', '2026-12-05', ['oase']), []); });
test('Arbeit vorbei: kein Plan', () => { const W = neu(); eq(W.logic.lernplan('2026-12-05', '2026-12-04', ['oase']), []); });
test('drei Tage: alles verteilt, letzter Tag Wiederholung', () => {
  const W = neu();
  const p = W.logic.lernplan('2026-12-05', '2026-12-08', ['wetter', 'zonen', 'vegetation', 'passat']);
  eq(p.length, 3);
  eq(p[2].aufgaben, ['turbulenzen', 'funk', 'logbuch']);
  eq([].concat(p[0].aufgaben, p[1].aufgaben), ['wetter', 'zonen', 'vegetation', 'passat']);
});
test('ein Tag: alles Wichtige an einem Tag', () => {
  const W = neu();
  eq(W.logic.lernplan('2026-12-05', '2026-12-06', ['oase', 'bericht'])[0].aufgaben, ['oase', 'bericht', 'turbulenzen', 'funk', 'logbuch']);
});
test('planAufgaben: offene Stationen, dann Bericht', () => {
  const W = neu();
  eq(W.logic.planAufgaben(['wetter', 'zonen'], { wetter: true }, null), ['zonen', 'bericht']);
  eq(W.logic.planAufgaben(['wetter'], {}, '2026-12-05'), ['wetter']);
});
test('Note nach Schlüssel', () => {
  const W = neu();
  eq([90, 75, 60, 50, 30, 10].map(W.logic.note), [1, 2, 3, 4, 5, 6]);
});
test('Expedition vollendet nur mit Urkunde und allen Stationen', () => {
  const W = neu();
  erfuellen(W);
  ok(!W.logic.vollendet(W.state.data, [ST]));
  W.state.data.pruefung.urkunde = '2026-12-05';
  ok(W.logic.vollendet(W.state.data, [ST]));
  ok(!W.logic.vollendet(W.state.data, [ST, WETTER]));
});
test('Stempel wird nur einmal gefeiert', () => {
  const W = neu();
  ok(W.state.feiern('oase'));
  ok(!W.state.feiern('oase'));
});

fertig('logic');
