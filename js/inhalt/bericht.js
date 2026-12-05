/* Der Forschungsbericht (Probearbeit): 45 Minuten, 40 Punkte.
   Teil A Wissen (12 P.), Teil B Klimadiagramm zeichnen und auswerten (13 P.), Teil C Schreiben (15 P.: erklären 7, urteilen 8).
   Gleicher Seed, gleiche Probearbeit. Ohne DOM. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});

  var DAUER = 45, MAX = 40, PUNKTE_A = 12, PUNKTE_DIAGRAMM = 8, AUSWERT_N = 5;
  var URTEIL = ['beurteilen', 'bewerten'];

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function waehle(rnd, arr) { return arr[Math.floor(rnd() * arr.length)]; }
  function pflicht(x) { return x && !x.zusatz; }
  function sts() { return (W.stationen || []).filter(function (b) { return b.bericht; }).sort(function (a, b) { return a.nr - b.nr; }); }

  /** Auswerte-Aufgaben für Teil B: bevorzugt Schwankung, Regenzeit, Zone, Vegetation, wärmster Monat. */
  function auswertTeil(ort) {
    var alle = W.klima.auswertung(ort, 'wetter');
    var reihe = ['schw', 'regen', 'zone', 'veg', 'warm', 'nass', 'lage'];
    var out = [];
    reihe.forEach(function (k) {
      if (out.length >= AUSWERT_N) return;
      var it = alle.filter(function (x) { return x.id.slice(-(k.length + 1)) === '-' + k; })[0];
      if (it) out.push(Object.assign({}, it, { abb: null, abbOpts: null }));
    });
    return out;
  }

  /** Probearbeit erzeugen. */
  function erzeugen(seed) {
    var rnd = mulberry32((seed >>> 0) || 1);
    var alle = sts();

    // Teil A: reihum aus jeder Station, bis 12 Punkte erreicht sind
    var stapel = alle.map(function (st) { return { st: st, items: W.shuffle(st.bericht.wissen.filter(pflicht), rnd) }; })
      .filter(function (s) { return s.items.length; });
    stapel = W.shuffle(stapel, rnd);
    var a = [], summe = 0, runde = 0;
    while (summe < PUNKTE_A && stapel.some(function (s) { return s.items.length > runde; })) {
      stapel.forEach(function (s) {
        if (summe >= PUNKTE_A || s.items.length <= runde) return;
        a.push({ key: s.items[runde].id, punkte: 1, item: s.items[runde], station: s.st.id });
        summe += 1;
      });
      runde++;
    }

    // Teil B: ein Ort der Werkstatt
    var orte = Object.keys(W.klimaOrte).filter(function (k) { return W.klimaOrte[k].werkstatt; });
    var ort = waehle(rnd, orte);
    var o = W.klimaOrte[ort];
    var dia = { id: 'wetter-bd-' + ort, typ: 'diagramm', ort: ort, frage: 'Zeichne das Klimadiagramm von ' + o.name + ' nach den Daten in der Tabelle. Trag T und N ein.' };
    var b = {
      name: 'Teil B · Klimadiagramm', ort: ort,
      aufgaben: [{ key: dia.id, punkte: PUNKTE_DIAGRAMM, item: dia, station: 'wetter' }]
        .concat(auswertTeil(ort).map(function (it) { return { key: it.id, punkte: 1, item: it, station: 'wetter' }; }))
    };

    // Teil C: eine Erklär-Aufgabe (Operator „erklären“) und eine Urteilsaufgabe aus zwei verschiedenen Stationen
    var erkl = [], urteil = [];
    alle.forEach(function (st) {
      (st.bericht.schreiben || []).filter(pflicht).forEach(function (e) {
        if (URTEIL.indexOf(e.operator) >= 0) urteil.push({ st: st, e: e });
        else if (e.operator === 'erklaeren') erkl.push({ st: st, e: e });
      });
    });
    var c1 = waehle(rnd, erkl);
    var andere = urteil.filter(function (x) { return x.st.id !== c1.st.id; });
    var c2 = waehle(rnd, andere.length ? andere : urteil);
    var c = { name: 'Teil C · Schreiben', aufgaben: [c1, c2].map(function (x) { return { key: x.e.id, punkte: W.schreiben.summe(x.e.punkte), erkl: x.e, station: x.st.id }; }) };

    return { seed: seed, teile: [{ name: 'Teil A · Wissen', aufgaben: a }, b, c] };
  }

  /** Auswertung: Aufgaben prüft die App (auf halbe Punkte abgerundet), Schreibteile nach angehakten Punkten. */
  function auswerten(pruefung, antworten, bewertung) {
    var gesamt = 0, max = 0, falsch = [], erklProzent = {};
    var teile = pruefung.teile.map(function (t) {
      var liste = t.aufgaben.map(function (x) {
        var erreicht;
        if (x.item) {
          var sc = W.aufgaben.score(x.item, antworten[x.key]);
          erreicht = W.logic.punkteRunden(sc, x.punkte);
          if (sc < 1 - 1e-9) falsch.push(x.key);
        } else {
          var haken = bewertung[x.key] || [];
          erreicht = Math.min(x.punkte, haken.reduce(function (s, i) { return s + (x.erkl.punkte[i] ? x.erkl.punkte[i].p : 0); }, 0));
          erklProzent[x.key] = x.punkte ? erreicht / x.punkte : 0;
        }
        return { key: x.key, erreicht: erreicht, max: x.punkte, station: x.station };
      });
      var e = liste.reduce(function (s, x) { return s + x.erreicht; }, 0);
      var m = liste.reduce(function (s, x) { return s + x.max; }, 0);
      gesamt += e; max += m;
      return { name: t.name, punkte: e, max: m, aufgaben: liste };
    });
    // Nur beantwortete, aber falsche Aufgaben werden zu Turbulenzen. Die Zeichnung selbst nicht.
    var falschBeantwortet = falsch.filter(function (k) {
      var x = null;
      pruefung.teile.forEach(function (t) { t.aufgaben.forEach(function (y) { if (y.key === k) x = y; }); });
      return x && x.item.typ !== 'diagramm' && !W.aufgaben.leer(x.item, antworten[k]);
    });
    return { punkte: gesamt, max: max, teile: teile, falsch: falsch, falschBeantwortet: falschBeantwortet, erklProzent: erklProzent };
  }

  function erklNachId(id) {
    var gef = null;
    sts().forEach(function (st) { (st.bericht.schreiben || []).forEach(function (e) { if (e.id === id) gef = e; }); });
    return gef;
  }

  W.bericht = { erzeugen: erzeugen, auswerten: auswerten, erklNachId: erklNachId, DAUER: DAUER, MAX: MAX, PUNKTE_A: PUNKTE_A, PUNKTE_DIAGRAMM: PUNKTE_DIAGRAMM };
})();
