/* Extras: Funkspruch (60 Sekunden), Souvenirs, Logbuch (Druck), Quellen und Bildnachweise. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});
  var h = function () { return W.h.apply(null, arguments); };
  function karte() { return W.ansichten.karte.apply(null, arguments); }
  var uhr = null;
  function stoppe() { if (uhr) { clearInterval(uhr); uhr = null; } }

  /* ---------- Funkspruch ---------- */
  function funk(host) {
    stoppe();
    var seite = h('div', { class: 'seite' });
    host.appendChild(seite);
    function start() {
      seite.innerHTML = '';
      seite.appendChild(h('h1', null, 'Funkspruch'));
      seite.appendChild(W.ansichten.pilotin('Über Funk kommen Meldungen herein. Manche stimmen, manche nicht. Du hast 60 Sekunden. Jede richtige Antwort gibt einen Punkt, jede falsche kostet einen.'));
      seite.appendChild(karte('', h('p', null, 'Bestwert: ', h('strong', null, String(W.state.data.funk.best || 0))),
        h('p', { class: 'hinweis-klein' }, 'Falsch beurteilte Funksprüche werden zu Turbulenzen an der passenden Station.'),
        h('div', { class: 'aktionen' }, h('button', { type: 'button', class: 'btn btn--haupt', onclick: spiel }, 'Los'))));
    }
    function spiel() {
      var pool = W.shuffle(W.funksprueche || []);
      var i = 0, richtig = 0, falsch = [], ende = Date.now() + 60000, gesperrt = false;
      seite.innerHTML = '';
      var zeit = h('span', { class: 'pruef-uhr mono' }, '60');
      var stand = h('span', { class: 'mono' }, '0 Punkte');
      var text = h('p', { class: 'geruecht__text' });
      var meldung = h('p', { class: 'hinweis-klein', 'aria-live': 'polite' }, ' ');
      function zeige() { text.textContent = '„' + pool[i % pool.length].aussage + '“'; }
      function antwort(sagt) {
        if (gesperrt || !pool.length) return;
        var g = pool[i % pool.length];
        var ok = sagt === g.stimmt;
        W.state.itemErgebnis(g.id, ok, g.station);
        if (ok) { richtig++; meldung.textContent = '✓ Richtig.'; } else { falsch.push(g); meldung.textContent = '✗ ' + (g.stimmt ? 'Das stimmt.' : 'Das stimmt nicht.'); }
        stand.textContent = Math.max(0, richtig - falsch.length) + ' Punkte';
        i++;
        gesperrt = true;
        setTimeout(function () { gesperrt = false; if (uhr) zeige(); }, ok ? 250 : 900);
      }
      seite.appendChild(h('div', { class: 'pruef-leiste' }, zeit, stand));
      seite.appendChild(h('div', { class: 'geruecht' }, h('span', { class: 'geruecht__funk', 'aria-hidden': 'true' }, 'FUNK'), text));
      seite.appendChild(h('div', { class: 'urteil' },
        h('button', { type: 'button', class: 'opt opt--kurz', onclick: function () { antwort(true); } }, 'Stimmt'),
        h('button', { type: 'button', class: 'opt opt--kurz', onclick: function () { antwort(false); } }, 'Stimmt nicht')));
      seite.appendChild(meldung);
      zeige();
      uhr = setInterval(function () {
        if (!document.body.contains(zeit)) { stoppe(); return; }
        var r = Math.max(0, Math.round((ende - Date.now()) / 1000));
        zeit.textContent = String(r);
        if (r <= 0) { stoppe(); fertig(); }
      }, 250);
      function fertig() {
        var punkte = Math.max(0, richtig - falsch.length);
        var neu = W.state.recordFunk(punkte);
        seite.innerHTML = '';
        seite.appendChild(h('h1', null, 'Funkspruch'));
        seite.appendChild(karte('auswertung', h('p', { class: 'ergebnis' }, String(punkte)),
          h('p', null, richtig + ' richtig, ' + falsch.length + ' falsch.' + (neu ? ' Neuer Bestwert!' : ''))));
        if (falsch.length) seite.appendChild(karte('', h('p', null, h('strong', null, 'Das war falsch:')), h('ul', null, falsch.map(function (g) {
          return h('li', null, '„' + g.aussage + '“ ', h('strong', null, g.stimmt ? 'Stimmt.' : 'Stimmt nicht.'), ' ' + g.erkl);
        }))));
        seite.appendChild(h('div', { class: 'aktionen' }, h('a', { href: '#/', class: 'btn' }, 'Zur Flugkarte'), h('button', { type: 'button', class: 'btn btn--haupt', onclick: spiel }, 'Nochmal')));
      }
    }
    start();
  }

  /* ---------- Souvenirs ---------- */
  function souvenirs(host) {
    var seite = h('div', { class: 'seite' });
    host.appendChild(seite);
    function zeige() {
      seite.innerHTML = '';
      var stand = W.ansichten.meilen().stand;
      seite.appendChild(h('h1', null, 'Souvenirs'));
      seite.appendChild(W.ansichten.pilotin('Meilen bekommst du für jede neu gelöste Aufgabe, für gute Schreibaufgaben, für gezeichnete Klimadiagramme, beruhigte Turbulenzen und jeden Stempel. Hier tauschst du sie gegen Geschichten von unterwegs, die nicht im Buch stehen.'));
      seite.appendChild(h('p', null, 'Du hast ', h('strong', null, stand + ' Meilen'), '.'));
      seite.appendChild(h('div', { class: 'schatz' }, (W.souvenirs || []).map(function (s) {
        var offen = !!W.state.data.souvenirs[s.id];
        if (offen) return karte('', h('span', { class: 'tag tag--zusatz' }, 'Zusatz'), h('h2', null, s.titel), h('div', { html: s.text }), s.nachweis ? h('p', { class: 'nachweis' }, 'Nachweis: ' + s.nachweis) : null);
        return karte('schatz__eintrag--zu', h('h2', null, s.titel), h('p', { class: 'hinweis-klein' }, 'Mitgebracht aus: ' + s.ort),
          h('button', { type: 'button', class: 'btn' + (stand >= s.kosten ? ' btn--haupt' : ''), disabled: stand < s.kosten, onclick: function () {
            if (W.state.souvenirOeffnen(s.id, W.ansichten.stationen())) zeige();
          } }, 'Auspacken für ' + s.kosten + ' Meilen'));
      })));
    }
    zeige();
  }

  /* ---------- Logbuch (Spickzettel) ---------- */
  function logbuch(host) {
    var sts = W.ansichten.stationen();
    var druck = h('div', { class: 'logbuch druckbereich' }, h('h1', null, 'Logbuch · Kurs Äquator · Geographie Klasse 7'));
    sts.forEach(function (st) {
      druck.appendChild(h('h2', null, st.nr + ' ' + st.titel + ' (' + st.ort + '): ' + st.thema));
      druck.appendChild(h('ul', null, st.karten.filter(function (k) { return !k.zusatz; }).map(function (k) { return h('li', { html: k.merk }); })));
    });
    druck.appendChild(h('h2', null, 'Klimazonen (Jahresmitteltemperatur)'));
    druck.appendChild(h('table', { class: 'logbuch__tabelle' }, h('tbody', null,
      [['polare Zone', 'unter −10 °C'], ['subpolare Zone', '−10 °C bis 0 °C'], ['gemäßigte Zone', '0 °C bis 12 °C'], ['subtropische Zone', '12 °C bis 24 °C'], ['tropische Zone', 'ganzjährig über 24 °C']]
        .map(function (z) { return h('tr', null, h('th', null, z[0]), h('td', null, z[1])); }))));
    druck.appendChild(h('h2', null, 'Vegetationszonen der Tropen (vom Äquator zum Wendekreis)'));
    druck.appendChild(h('table', { class: 'logbuch__tabelle' }, h('thead', null, h('tr', null, h('th', null, 'Zone'), h('th', null, 'Niederschlag'), h('th', null, 'Regenzeit'), h('th', null, 'Pflanzen'))),
      h('tbody', null, [
        ['tropischer Regenwald', 'über 1500 mm', 'ganzjährig feucht', 'immergrüne Bäume, Schlingpflanzen, Edelhölzer'],
        ['Feuchtsavanne', 'über 1000 mm', '6–10 Monate', '(über)mannshohes Gras, Baumgruppen, Wälder'],
        ['Trockensavanne', '500–1000 mm', '4–6 Monate', 'brusthohes Gras, Schirmakazien, Affenbrotbäume'],
        ['Dornstrauchsavanne', '250–500 mm', 'bis 4 Monate', 'kniehohes Gras, Sträucher, vereinzelt Bäume'],
        ['Wüste und Halbwüste', 'unter 250 mm', 'sehr kurz, oft Dürre', 'kaum Pflanzen']
      ].map(function (z) { return h('tr', null, z.map(function (c, i) { return h(i ? 'td' : 'th', null, c); })); }))));
    var schaubilder = ['passat', 'oasenarten', 'nachhaltigkeit'].filter(function (n) { return W.abb.liste[n]; });
    if (schaubilder.length) {
      druck.appendChild(h('h2', null, 'Schaubilder'));
      druck.appendChild(h('div', { class: 'schaubilder' }, schaubilder.map(function (n) { return h('figure', { class: 'abb' }, W.abb.zeichne(n, { beschriftet: true })); })));
    }
    druck.appendChild(h('h2', null, 'Checkliste: Gutes Klimadiagramm'));
    druck.appendChild(h('ul', null, W.werkstatt.CHECKLISTE.map(function (c) { return h('li', null, c); })));
    var begriffe = Object.keys(W.lexikon).sort(function (a, b) { return a.localeCompare(b, 'de'); });
    var seite = h('div', { class: 'seite' },
      h('div', { class: 'aktionen nicht-drucken' }, h('button', { type: 'button', class: 'btn btn--haupt', onclick: function () { W.drucken(druck); } }, 'Logbuch drucken')),
      druck,
      h('div', { class: 'nicht-drucken' },
        h('p', { class: 'hinweis-klein' }, 'Fachbegriffe und Arbeitsaufträge stehen nur hier auf dem Bildschirm. Gedruckt werden Merksätze, Tabellen, Schaubilder und die Checkliste.'),
        h('h2', null, 'Fachbegriffe'),
        h('div', { class: 'begriffe' }, begriffe.map(function (b) { return h('p', null, h('strong', null, b + ': '), h('span', { html: W.lexikon[b] })); })),
        h('h2', null, 'Arbeitsaufträge'),
        h('div', { class: 'begriffe' }, Object.keys(W.operatoren).map(function (k) { var o = W.operatoren[k]; return h('p', null, h('strong', null, o.wort + ' (' + o.bereich + '): '), o.bedeutet); }))));
    host.appendChild(seite);
  }

  /* ---------- Quellen und Bildnachweise ---------- */
  function nachweise(host) {
    var fotos = Object.keys(W.fotos || {}).map(function (k) { return W.fotos[k]; });
    var orte = Object.keys(W.klimaOrte).map(function (k) { return W.klimaOrte[k]; });
    host.appendChild(h('div', { class: 'seite' },
      h('h1', null, 'Quellen, Bildnachweise und Schriften'),
      karte('', h('h2', null, 'Klimadaten'),
        h('ul', null, orte.map(function (o) { return h('li', null, h('strong', null, o.name + ': '), o.quelle); })),
        h('p', { class: 'hinweis-klein' }, 'WMO Climatological Standard Normals 1991–2020 über NOAA NCEI (Accession 0253808) und Deutscher Wetterdienst, vieljährige Mittelwerte 1991–2020. Werte gerundet: Temperatur auf eine Nachkommastelle, Niederschlag auf ganze Millimeter.')),
      karte('', h('h2', null, 'Fotos'),
        fotos.length ? h('ul', null, fotos.map(function (f) {
          return h('li', null, h('strong', null, f.titel), ': ' + f.urheber + ', ' + f.lizenz + '. ', h('a', { href: f.seite, rel: 'noopener', target: '_blank' }, 'Wikimedia Commons'));
        })) : h('p', null, 'Keine.'),
        h('p', { class: 'hinweis-klein' }, 'Alle anderen Abbildungen sind selbst gezeichnet und lehnen sich an die Abbildungen des Schulbuchs an. Es werden keine Bilder aus dem Schulbuch verwendet.')),
      karte('', h('h2', null, 'Karten'),
        h('p', null, 'Küstenlinien nach Natural Earth (gemeinfrei, naturalearthdata.com). Klima- und Vegetationszonen sind eigene, vereinfachte Zeichnungen.')),
      karte('', h('h2', null, 'Schriften'),
        h('p', null, 'Atkinson Hyperlegible (Braille Institute of America), Barlow Condensed (Jeremy Tribby) und IBM Plex Mono (IBM), jeweils SIL Open Font License 1.1.'))));
  }

  W.extras = { funk: funk, souvenirs: souvenirs, logbuch: logbuch, nachweise: nachweise };
})();
