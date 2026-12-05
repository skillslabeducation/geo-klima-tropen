/* Eingaben vergleichen: Umlaute, Plural, Tippfehler, Verwechslungen, Fachbegriff-Radar. */
const laden = require('./laden');
const { test, ok, eq, fertig } = require('./mini');

const W = laden(['js/util.js', 'js/text.js']);
const T = W.text;

test('Umlaut als ae/oe/ue geschrieben', () => ok(T.passt('aequator', ['Äquator'])));
test('ß als ss geschrieben', () => ok(T.passt('gemässigte Zone', ['gemäßigte Zone'])));
test('Plural und Groß-/Kleinschreibung', () => ok(T.passt('savannen', ['Savanne'])));
test('Passate passt zu Passat', () => ok(T.passt('Passate', ['Passat'])));
test('kleiner Tippfehler: Monokultor', () => ok(T.passt('Monokultor', ['Monokultur'])));
test('Artikel wird ignoriert', () => ok(T.passt('die Feuchtsavanne', ['Feuchtsavanne'])));
test('Feuchtsavanne ist nicht Trockensavanne', () => ok(!T.passt('Trockensavanne', ['Feuchtsavanne'])));
test('Sperrliste: Flussoase ist nicht Grundwasseroase', () => ok(!T.passt('Flussoase', ['Grundwasseroase'], ['Flussoase'])));
test('Sperrliste: Hochdruck ist nicht Tiefdruck', () => ok(!T.passt('Hochdruckgebiet', ['Tiefdruckgebiet'], ['Hochdruckgebiet'])));
test('leere Eingabe passt nie', () => ok(!T.passt('  ', ['Oase'])));

test('Radar findet Begriffe, Groß-/Kleinschreibung egal', () => {
  eq(T.radar('In der ITC steigt die Luft auf.', [{ name: 'ITC', muster: ['itc'] }, { name: 'Passat', muster: ['passat'] }]),
    [{ name: 'ITC', gefunden: true }, { name: 'Passat', gefunden: false }]);
});
test('Radar mit Umlaut im Muster', () => {
  eq(T.radar('Die Ölpalme wächst in Monokultur.', [{ name: 'Ölpalme', muster: ['ölpalme'] }])[0].gefunden, true);
});

test('Zahl aus Text', () => eq(T.parseZahl('etwa 10 Tage'), 10));
test('Zahl mit Komma', () => eq(T.parseZahl('23,4 °C'), 23.4));
test('negative Zahl mit Minuszeichen', () => eq(T.parseZahl('−10,2'), -10.2));

test('Liste: Synonyme zählen je Gruppe einmal', () => {
  const r = T.liste(['Kosmetik', 'Margarine', 'Kosmetika'], [['Kosmetik', 'Kosmetika'], ['Margarine']], 2);
  eq(r.treffer, 2);
});

fertig('text');
