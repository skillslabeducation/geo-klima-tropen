/* Funksprüche und Souvenirs (aus den echten Inhalten). */
const laden = require('./laden');
const { test, ok, eq, fertig } = require('./mini');

const W = laden();
const IDS = ['wetter', 'zonen', 'vegetation', 'passat', 'oase', 'plantage', 'tisch'];

test('mindestens 56 Funksprüche, eindeutig', () => {
  ok(W.funksprueche.length >= 56, 'nur ' + W.funksprueche.length);
  eq(new Set(W.funksprueche.map((g) => g.id)).size, W.funksprueche.length);
});
test('jede Station hat mindestens 8 Funksprüche', () => IDS.forEach((id) => ok(W.funksprueche.filter((g) => g.station === id).length >= 8, id)));
test('35–65 % der Funksprüche stimmen', () => {
  const q = W.funksprueche.filter((g) => g.stimmt).length / W.funksprueche.length;
  ok(q >= 0.35 && q <= 0.65, 'Anteil ' + q.toFixed(2));
});
test('Souvenirs: 7–13 Einträge mit Nachweis, Preis und Ort, keins doppelt', () => {
  ok(W.souvenirs.length >= 7 && W.souvenirs.length <= 13, W.souvenirs.length + ' Einträge');
  eq(new Set(W.souvenirs.map((s) => s.titel)).size, W.souvenirs.length);
  W.souvenirs.forEach((s) => ok(s.nachweis && s.kosten > 0 && s.ort, s.id));
});
test('alle Souvenirs zusammen kosten weniger als die Hälfte dessen, was man verdienen kann', () => {
  const kosten = W.souvenirs.reduce((s, x) => s + x.kosten, 0);
  const items = W.stationen.reduce((s, st) => s + st.ueben.length, 0);
  const schreiben = W.stationen.reduce((s, st) => s + st.erklaeren.length, 0);
  const moeglich = 10 * items + 30 * schreiben + 50 * 6 + 100 * 7 + 200;
  ok(kosten <= moeglich / 2, 'Kosten ' + kosten + ' von ' + moeglich);
});

fertig('extras');
