/* Klimadiagramm-Werkstatt: Methode, am Gerät zeichnen, auf Papier zeichnen (Vorlage), auswerten. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});
  var h = function () { return W.h.apply(null, arguments); };

  function orte() { return Object.keys(W.klimaOrte).filter(function (k) { return W.klimaOrte[k].werkstatt; }); }
  function karte() { return W.ansichten.karte.apply(null, arguments); }
  function link(a, b, c) { return W.ansichten.link(a, b, c); }
  function prozent(x) { return Math.round(100 * x) + ' %'; }
  var ENTWURF = 'kurs-aequator-v1-entwurf-';

  var CHECKLISTE = [
    'Kopfzeile: Name des Ortes und Land, Höhe über dem Meer, Koordinaten',
    'T (Jahresmitteltemperatur) und N (Jahresniederschlag) eingetragen',
    'Links die Temperaturachse in °C (rot), rechts die Niederschlagsachse in mm (blau)',
    'Maßstab: 10 °C auf derselben Höhe wie 20 mm, beide Achsen beginnen bei 0 auf einer Linie',
    'Unten die Monate J F M A M J J A S O N D',
    'Niederschlag als blaue Säulen, eine pro Monat',
    'Temperatur als rote Kurve, Punkte jeweils in der Monatsmitte'
  ];

  function methode() {
    return h('div', null,
      karte('', h('h2', null, 'So zeichnest du ein Klimadiagramm'),
        h('ol', { class: 'schritte' },
          h('li', null, h('strong', null, 'Kopfzeile: '), 'Name und Land, Höhe (m ü. M.) und Koordinaten abschreiben. T und N ausrechnen: T ist das Mittel der 12 Monatstemperaturen (alle addieren, durch 12 teilen), N ist die Summe der 12 Niederschläge.'),
          h('li', null, h('strong', null, 'Achsen: '), 'links °C, rechts mm. Der Maßstab ist immer ', h('strong', null, '10 °C ≙ 20 mm'), '. Die Nulllinien liegen auf gleicher Höhe.'),
          h('li', null, h('strong', null, 'Säulen: '), 'für jeden Monat eine blaue Säule bis zum Niederschlagswert.'),
          h('li', null, h('strong', null, 'Kurve: '), 'für jeden Monat einen roten Punkt in der Mitte der Spalte, dann die Punkte verbinden.'))),
      karte('', h('h2', null, 'So wertest du ein Klimadiagramm aus'),
        h('ol', { class: 'schritte' },
          h('li', null, h('strong', null, 'Einordnen: '), 'Wo liegt der Ort? Kontinent, Land, Breitenlage, Höhe.'),
          h('li', null, h('strong', null, 'Temperatur beschreiben: '), 'Jahresmitteltemperatur, wärmster und kältester Monat, Jahresschwankung (wärmster minus kältester Monat).'),
          h('li', null, h('strong', null, 'Niederschlag beschreiben: '), 'Jahresniederschlag, regenreichster und regenärmster Monat, Verteilung übers Jahr, Regenzeit und Trockenzeit.'),
          h('li', null, h('strong', null, 'Zuordnen und erklären: '), 'Klimazone und Vegetationszone, mit Begründung aus den Werten.')),
        h('p', { class: 'hinweis-klein' }, 'Wenn ihr im Unterricht andere Schritte gelernt habt, gelten eure.')),
      karte('', h('h2', null, 'Regenzeit erkennen'),
        h('p', null, 'Ragt die blaue Säule über die rote Kurve, ist der Monat ', h('strong', null, 'feucht'), ' (Regenzeit). Bleibt sie darunter, ist er ', h('strong', null, 'trocken'), '. Das funktioniert, weil 10 °C und 20 mm auf gleicher Höhe liegen: feucht heißt, der Niederschlag in mm ist größer als das Doppelte der Temperatur in °C.'),
        h('p', { class: 'hinweis-klein' }, h('span', { class: 'tag tag--zusatz' }, 'Zusatz'), ' Fachwörter dafür: feuchte Monate heißen ', h('em', null, 'humid'), ', trockene ', h('em', null, 'arid'), '. Wenn ihr Regenmonate im Unterricht anders zählt, gilt eure Regel.')),
      karte('', h('h2', null, 'Checkliste: Gutes Klimadiagramm'), h('ul', { class: 'check-liste' }, CHECKLISTE.map(function (c) { return h('li', null, c); }))));
  }

  /* ---------- Übersicht ---------- */
  function uebersicht(host) {
    var d = W.state.data;
    var seite = h('div', { class: 'seite' });
    seite.appendChild(h('h1', null, 'Klimadiagramm-Werkstatt'));
    seite.appendChild(W.ansichten.pilotin('In der Arbeit zeichnest du ein Klimadiagramm nach Daten und wertest es aus. Hier übst du beides, am Gerät und auf Papier. Für den Stempel in Hamburg brauchst du ein Diagramm mit mindestens 80 %.'));
    seite.appendChild(h('details', { class: 'muster', open: !Object.keys(d.werkstatt).length }, h('summary', null, 'Methode: zeichnen, auswerten, Regenzeit erkennen'), methode()));
    seite.appendChild(h('h2', { class: 'zwischen' }, 'Orte'));
    seite.appendChild(h('ul', { class: 'werkstatt-liste' }, orte().map(function (id) {
      var o = W.klimaOrte[id];
      var best = d.werkstatt[id];
      return h('li', { class: 'karte werkstatt-ort' },
        h('div', { class: 'werkstatt-ort__kopf' }, h('strong', null, o.name), h('span', { class: 'hinweis-klein' }, o.land),
          best != null ? h('span', { class: 'pille ' + (best >= W.logic.WERKSTATT_OK ? 'pille--fertig' : 'pille--bau') }, prozent(best)) : null),
        h('div', { class: 'aktionen aktionen--drei' },
          link('#/werkstatt/zeichnen/' + id, 'Am Gerät zeichnen', 'btn btn--haupt'),
          link('#/werkstatt/papier/' + id, 'Auf Papier', 'btn'),
          link('#/werkstatt/auswerten/' + id, 'Auswerten', 'btn')));
    })));
    seite.appendChild(h('p', { class: 'hinweis-klein' }, 'Weitere Klimadiagramme (Manaus, Ouargla, Kiruna, Barrow) kommen in den Übungen der Stationen vor.'));
    host.appendChild(seite);
  }

  /* ---------- Am Gerät zeichnen ---------- */
  function zeichnen(host, id) {
    var o = W.klimaOrte[id];
    if (!o || !o.werkstatt) { location.hash = '#/werkstatt'; return; }
    var item = { id: 'wetter-werk-' + id, typ: 'diagramm', ort: id, frage: 'Zeichne das Klimadiagramm von <strong>' + o.name + '</strong> nach den Daten in der Tabelle.' };
    var seite = h('div', { class: 'seite' });
    seite.appendChild(link('#/werkstatt', '← Zur Werkstatt', 'zurueck'));
    seite.appendChild(h('h1', null, 'Klimadiagramm zeichnen: ' + o.name));
    var entwurf = W.store.get(ENTWURF + id, null);
    var r = W.aufgaben.render(item, { wert: entwurf });
    if (r.beiAenderung) r.beiAenderung(function () { W.store.set(ENTWURF + id, r.antwort()); });
    var fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
    var gewarnt = false, geprueft = false;
    var pruefen = h('button', { type: 'button', class: 'btn btn--haupt' }, 'Prüfen');
    var neu = h('button', { type: 'button', class: 'btn', onclick: function () {
      if (geprueft || window.confirm('Zeichnung löschen und neu anfangen?')) { W.store.remove(ENTWURF + id); W.app.zeige(); }
    } }, 'Neu anfangen');
    pruefen.addEventListener('click', function () {
      if (geprueft) { location.hash = '#/werkstatt/auswerten/' + id; return; }
      var a = r.antwort();
      var offen = W.klima.offen(a);
      if (W.klima.leer(a)) { W.toast('Erst zeichnen, dann prüfen.'); return; }
      if (offen && !gewarnt) { gewarnt = true; W.toast(offen + (offen === 1 ? ' Wert fehlt' : ' Werte fehlen') + ' noch. Nochmal tippen, um trotzdem zu prüfen.'); return; }
      geprueft = true;
      var b = W.klima.bewerte(o, a);
      r.zeige();
      W.state.werkstattErgebnis(id, b.anteil);
      W.store.remove(ENTWURF + id);
      var gut = b.anteil >= W.logic.WERKSTATT_OK - 1e-9;
      fb.className = 'feedback ' + (gut ? 'feedback--ok' : 'feedback--falsch');
      fb.appendChild(h('p', { class: 'feedback__kopf' }, String(b.punkte).replace('.', ',') + ' von ' + b.max + ' Punkten (' + prozent(b.anteil) + ')'));
      fb.appendChild(h('p', null, gut ? 'Gut gezeichnet. Das zählt für den Stempel in Hamburg.' : 'Unter 80 %. Schau dir die gestrichelten Werte an und zeichne es noch einmal.'));
      if (!b.T) fb.appendChild(h('p', null, 'T richtig: ' + W.klima.zahl(W.klima.jahresmittel(o.t), 1) + ' °C (alle 12 Temperaturen addieren und durch 12 teilen).'));
      if (!b.N) fb.appendChild(h('p', null, 'N richtig: ' + W.klima.jahressumme(o.n) + ' mm (alle 12 Niederschläge addieren).'));
      pruefen.textContent = 'Weiter: auswerten';
      neu.textContent = 'Noch einmal zeichnen';
      fb.scrollIntoView({ block: 'nearest' });
    });
    seite.appendChild(h('div', { class: 'aufgabe-huelle' }, r.el));
    seite.appendChild(fb);
    seite.appendChild(h('div', { class: 'aktionen aktionen--zwei' }, neu, pruefen));
    seite.appendChild(h('details', { class: 'muster' }, h('summary', null, 'Checkliste: Gutes Klimadiagramm'), h('ul', { class: 'check-liste' }, CHECKLISTE.map(function (c) { return h('li', null, c); }))));
    host.appendChild(seite);
  }

  /* ---------- Auf Papier ---------- */
  function papier(host, id) {
    var o = W.klimaOrte[id];
    if (!o || !o.werkstatt) { location.hash = '#/werkstatt'; return; }
    var seite = h('div', { class: 'seite' });
    seite.appendChild(link('#/werkstatt', '← Zur Werkstatt', 'zurueck'));
    seite.appendChild(h('h1', { class: 'nicht-drucken' }, 'Auf Papier: ' + o.name));
    seite.appendChild(h('p', { class: 'hinweis-klein nicht-drucken' }, 'Druck die Vorlage aus (oder zeichne auf Karopapier: 1 Kästchen = 5 °C = 10 mm). Zeichne mit Bleistift, Lineal, Rot- und Blaustift. Danach vergleichst du hier mit der Lösung und hakst die Checkliste ab.'));
    var x = W.klima.innen(o, { leer: true, ohneZahlen: true, ohneKopf: true, px: 24 });
    var vorlage = h('div', { class: 'druckbereich vorlage' },
      h('h2', null, 'Klimadiagramm zeichnen: ' + o.name),
      W.klima.datenTabelle(o),
      h('p', { class: 'vorlage__zeile' }, 'Name/Land: ____________________   Höhe: ________   Koordinaten: ________________'),
      h('p', { class: 'vorlage__zeile' }, 'T = ________ °C        N = ________ mm'),
      W.frag('<svg xmlns="http://www.w3.org/2000/svg" class="kd kd--vorlage" viewBox="0 0 360 ' + x.hoehe + '" style="width:150mm;max-width:100%">' + x.svg + '</svg>'),
      h('p', { class: 'hinweis-klein' }, 'Maßstab: 10 °C ≙ 20 mm. Achsen selbst beschriften.'));
    seite.appendChild(vorlage);
    var loesung = h('div', { class: 'loesung', hidden: true },
      h('h2', null, 'Lösung'),
      h('figure', { class: 'abb abb--kd' }, W.frag(W.klima.svgText(o, {}))),
      karte('', h('p', null, h('strong', null, 'Selbstkontrolle: '), 'Hake ab, was bei dir stimmt.'),
        h('ul', { class: 'check' }, CHECKLISTE.concat(['Säulen höchstens 3 mm daneben, Temperaturpunkte höchstens 0,5 °C daneben']).map(function (c) {
          var b = h('button', { type: 'button', class: 'check__punkt', 'aria-pressed': 'false', onclick: function () { var an = b.classList.toggle('an'); b.setAttribute('aria-pressed', an ? 'true' : 'false'); } },
            h('span', { class: 'check__box' }), h('span', { class: 'check__text' }, c));
          return h('li', null, b);
        }))));
    seite.appendChild(h('div', { class: 'aktionen aktionen--zwei nicht-drucken' },
      h('button', { type: 'button', class: 'btn', onclick: function () { W.drucken(vorlage); } }, 'Vorlage drucken'),
      h('button', { type: 'button', class: 'btn btn--haupt', onclick: function () { loesung.hidden = false; loesung.scrollIntoView({ block: 'start' }); } }, 'Lösung zeigen')));
    seite.appendChild(loesung);
    seite.appendChild(h('p', { class: 'nicht-drucken' }, link('#/werkstatt/auswerten/' + id, 'Weiter: dieses Diagramm auswerten →')));
    host.appendChild(seite);
  }

  /* ---------- Auswerten ---------- */
  function auswerten(host, id) {
    var o = W.klimaOrte[id];
    if (!o) { location.hash = '#/werkstatt'; return; }
    var seite = h('div', { class: 'seite' });
    seite.appendChild(link('#/werkstatt', '← Zur Werkstatt', 'zurueck'));
    seite.appendChild(h('h1', null, 'Auswerten: ' + o.name));
    var bereich = h('div', { class: 'bereich' });
    seite.appendChild(bereich);
    host.appendChild(seite);
    W.aufgaben.spiele(bereich, W.klima.auswertung(id), { titel: 'Auswerten: ' + o.name, mischen: false, scrollen: false, onFertig: function () { location.hash = '#/werkstatt'; }, fertigText: 'Zur Werkstatt' });
  }

  function ansicht(host, args) {
    var modus = args && args[0];
    if (modus === 'zeichnen') zeichnen(host, args[1]);
    else if (modus === 'papier') papier(host, args[1]);
    else if (modus === 'auswerten') auswerten(host, args[1]);
    else uebersicht(host);
  }

  /** Nur einen Bereich drucken (Vorlage, Logbuch, Urkunde). Die Klassen wirken nur im Druck (@media print)
      und bleiben, bis gedruckt oder die Seite gewechselt wurde: Auf Handys blockiert print() nicht. */
  function druckAufraeumen() {
    document.body.classList.remove('druck-nur');
    Array.prototype.forEach.call(document.querySelectorAll('.druck-ziel, .druck-pfad'), function (x) { x.classList.remove('druck-ziel', 'druck-pfad'); });
  }
  W.drucken = function (el) {
    druckAufraeumen();
    el.classList.add('druck-ziel');
    for (var p = el.parentElement; p && p !== document.body; p = p.parentElement) p.classList.add('druck-pfad');
    document.body.classList.add('druck-pfad', 'druck-nur');
    window.print();
  };
  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('afterprint', druckAufraeumen);
    window.addEventListener('hashchange', druckAufraeumen);
  }

  W.werkstatt = { ansicht: ansicht, CHECKLISTE: CHECKLISTE, methode: methode, orte: orte };
})();
