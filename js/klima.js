/* Klimadiagramme: Rechnen (rein, testbar), Zeichnen als SVG-Text und das Zeichenfeld der Werkstatt.
   Grundform wie im Buch (S. 13, M4): Niederschlag als blaue Säulen, Temperatur als rote Kurve,
   links °C, rechts mm, Maßstab 10 °C ≙ 20 mm, Monate J F M A M J J A S O N D. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});

  var MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  var KURZ = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  var ROT = '#c0392b', BLAU = '#1f5fae', TINTE = '#1d2b36', GITTER = '#c9d3d9';
  var TOL_N = 4, TOL_T = 1;            // Toleranz beim Zeichnen am Gerät (mm, °C); auf Papier gelten strengere Richtwerte
  var PUNKTE = { saeule: 0.5, kurve: 0.5, T: 1, N: 1 };   // zusammen 14 Punkte

  var ZONEN = {
    polar: 'polare Zone', subpolar: 'subpolare Zone', gemaessigt: 'gemäßigte Zone', subtropisch: 'subtropische Zone', tropisch: 'tropische Zone'
  };
  var VEGETATION = {
    regenwald: 'tropischer Regenwald', feuchtsavanne: 'Feuchtsavanne', trockensavanne: 'Trockensavanne', dornstrauchsavanne: 'Dornstrauchsavanne',
    wueste: 'Wüste und Halbwüste', hartlaub: 'Hartlaubgehölze der Subtropen', laubwald: 'sommergrüner Laub- und Mischwald', steppe: 'Steppe',
    nadelwald: 'nördlicher Nadelwald', tundra: 'Tundra und polare Kältewüste'
  };

  function r1(x) { return Math.round(x * 10 + (x >= 0 ? 1e-9 : -1e-9)) / 10; }
  function zahl(x, stellen) { return (stellen ? x.toFixed(stellen) : String(Math.round(x))).replace('.', ',').replace('-', '−'); }
  function summe(a) { return a.reduce(function (s, x) { return s + x; }, 0); }

  /* ---------- Rechnen ---------- */

  function jahresmittel(t) { return r1(summe(t) / 12); }
  function jahressumme(n) { return summe(n); }

  /** Klimazone nach der Jahresmitteltemperatur (Buch S. 22, M3). */
  function zoneNachT(T) {
    if (T < -10) return 'polar';
    if (T < 0) return 'subpolar';
    if (T < 12) return 'gemaessigt';
    if (T <= 24) return 'subtropisch';
    return 'tropisch';
  }

  /** Feuchte Monate: Die Säule ragt über die Kurve (bei 10 °C ≙ 20 mm heißt das N > 2 · T). */
  function feucht(t, n) { return n > 2 * t; }
  function regenmonate(ort) { return ort.n.filter(function (n, i) { return feucht(ort.t[i], n); }).length; }

  /** Eindeutig ablesbar: Der höchste Wert liegt deutlich über dem zweithöchsten (Temperatur 0,5 °C, Niederschlag 5 mm). */
  function eindeutig(werte, wert, abstand) {
    var rest = werte.slice().sort(function (a, b) { return b - a; });
    if (wert !== rest[0]) rest = rest.reverse();
    return rest.length > 1 && Math.abs(rest[0] - rest[1]) >= abstand - 1e-9;
  }

  function kennzahlen(ort) {
    var tmax = Math.max.apply(null, ort.t), tmin = Math.min.apply(null, ort.t);
    var nmax = Math.max.apply(null, ort.n), nmin = Math.min.apply(null, ort.n);
    return {
      T: jahresmittel(ort.t), N: jahressumme(ort.n),
      waermster: ort.t.indexOf(tmax), kaeltester: ort.t.indexOf(tmin),
      waermsterEindeutig: eindeutig(ort.t, tmax, 0.5), kaeltesterEindeutig: eindeutig(ort.t, tmin, 0.5),
      schwankung: r1(tmax - tmin),
      nassester: ort.n.indexOf(nmax), trockenster: ort.n.indexOf(nmin),
      nassesterEindeutig: eindeutig(ort.n, nmax, 5),
      regenmonate: regenmonate(ort), zone: zoneNachT(jahresmittel(ort.t))
    };
  }

  /* ---------- Zeichnen ---------- */

  var X0 = 46, X1 = 314, TOP = 64;
  var BREITE = (X1 - X0) / 12;

  /** Achsen aus den Daten: mm-Achse bis zum nächsten Vielfachen von 20 (mindestens 100), Temperatur passend dazu. */
  function rahmen(ort, opts) {
    opts = opts || {};
    var nmax = Math.max.apply(null, ort.n.concat([0]));
    var tmax = Math.max.apply(null, ort.t), tmin = Math.min.apply(null, ort.t);
    var mm = Math.max(100, Math.ceil(nmax / 20) * 20, Math.ceil(tmax / 10) * 20);
    var tTop = mm / 2;
    var tBot = Math.min(0, Math.floor(tmin / 10) * 10);
    var einheiten = (tTop - tBot) / 10;
    var px = opts.px || Math.max(15, Math.min(32, Math.round((opts.hoehe || 250) / einheiten)));
    var H = einheiten * px;
    var y0 = TOP + (tTop / 10) * px;
    return {
      mm: mm, tTop: tTop, tBot: tBot, px: px, H: H, y0: y0, unten: TOP + H, hoehe: TOP + H + 26,
      yN: function (n) { return y0 - (n / 20) * px; },
      yT: function (t) { return y0 - (t / 10) * px; },
      nAusY: function (y) { return (y0 - y) / px * 20; },
      tAusY: function (y) { return (y0 - y) / px * 10; },
      xMitte: function (m) { return X0 + (m + 0.5) * BREITE; }
    };
  }

  function esc(s) { return W.esc ? W.esc(s) : String(s); }

  /** SVG-Innenleben. opts: { werte: {t, n} (sonst die echten Daten), leer, ohneZahlen, ohneKopf, kopfFrei (T/N nicht verraten),
      loesung (echte Werte zusätzlich gestrichelt), falsch: {saeulen: [m], kurve: [m]}, hit (Tippflächen), titel } */
  function innen(ort, opts) {
    opts = opts || {};
    var R = rahmen(ort, opts);
    var s = '';
    var werte = opts.leer ? { t: [], n: [] } : (opts.werte || ort);
    s += '<rect x="0" y="0" width="360" height="' + R.hoehe + '" fill="#fff"/>';

    // Kopfzeile
    if (!opts.ohneKopf && opts.anonym) {
      s += '<text x="' + X0 + '" y="24" font-size="17" font-weight="700" fill="' + TINTE + '">Klimadiagramm ' + esc(opts.anonym) + '</text>';
    } else if (!opts.ohneKopf) {
      s += '<text x="' + X0 + '" y="18" font-size="15" font-weight="700" fill="' + TINTE + '">' + esc(ort.name) + '<tspan font-weight="400">/' + esc(ort.land) + '</tspan></text>';
      s += '<text x="' + X0 + '" y="34" font-size="12.5" fill="' + TINTE + '">' + esc(String(ort.hoehe)) + ' m ü. M.</text>';
      s += '<text x="' + X1 + '" y="34" font-size="12.5" text-anchor="end" fill="' + TINTE + '">' + esc(ort.koord) + '</text>';
    }
    if (!opts.ohneKopf) {
      var T = opts.kopfFrei ? '?' : zahl(jahresmittel(ort.t), 1);
      var N = opts.kopfFrei ? '?' : zahl(jahressumme(ort.n));
      if (opts.kopfWerte) { T = opts.kopfWerte.T; N = opts.kopfWerte.N; }
      s += '<text x="' + (X0 + 4) + '" y="' + (TOP - 12) + '" font-size="13" fill="' + ROT + '">T = ' + esc(T) + ' °C</text>';
      s += '<text x="' + (X0 + 112) + '" y="' + (TOP - 12) + '" font-size="13" fill="' + BLAU + '">N = ' + esc(N) + ' mm</text>';
    }

    // Gitter und Achsen. Die Temperaturachse wird wie im Atlas nur bis knapp über die höchste Temperatur beschriftet.
    var tMarke = Math.min(R.tTop, Math.max(40, Math.ceil(Math.max.apply(null, ort.t) / 10) * 10 + 10));
    for (var t = R.tBot; t <= R.tTop + 1e-9; t += 10) {
      var y = R.yT(t);
      s += '<line x1="' + X0 + '" x2="' + X1 + '" y1="' + y + '" y2="' + y + '" stroke="' + (t === 0 ? TINTE : GITTER) + '" stroke-width="' + (t === 0 ? 1.2 : 0.8) + '"/>';
      if (!opts.ohneZahlen) {
        if (t <= tMarke) s += '<text x="' + (X0 - 5) + '" y="' + (y + 4.5) + '" font-size="12.5" text-anchor="end" fill="' + ROT + '">' + zahl(t) + '</text>';
        if (t >= 0) s += '<text x="' + (X1 + 5) + '" y="' + (y + 4.5) + '" font-size="12.5" fill="' + BLAU + '">' + zahl(2 * t) + '</text>';
      }
    }
    for (var m = 0; m <= 12; m++) {
      var x = X0 + m * BREITE;
      s += '<line x1="' + x + '" x2="' + x + '" y1="' + TOP + '" y2="' + R.unten + '" stroke="' + GITTER + '" stroke-width="0.6"/>';
    }
    var yMarke = opts.ohneZahlen ? TOP - 4 : R.yT(tMarke) - 4;
    s += '<line x1="' + X0 + '" x2="' + X0 + '" y1="' + yMarke + '" y2="' + R.unten + '" stroke="' + ROT + '" stroke-width="1.4"/>';
    s += '<line x1="' + X1 + '" x2="' + X1 + '" y1="' + (TOP - 4) + '" y2="' + R.y0 + '" stroke="' + BLAU + '" stroke-width="1.4"/>';
    if (!opts.ohneZahlen) {
      s += '<text x="' + (X0 - 5) + '" y="' + (yMarke - 9) + '" font-size="12.5" text-anchor="end" fill="' + ROT + '">°C</text>';
      s += '<text x="' + (X1 + 5) + '" y="' + (TOP - 13) + '" font-size="12.5" fill="' + BLAU + '">mm</text>';
    }
    KURZ.forEach(function (k, i) {
      s += '<text x="' + R.xMitte(i) + '" y="' + (R.unten + 16) + '" font-size="12.5" text-anchor="middle" fill="' + TINTE + '">' + k + '</text>';
    });

    // Säulen
    var sb = BREITE * 0.7;
    for (var i = 0; i < 12; i++) {
      var n = werte.n[i];
      var yy = n == null ? R.y0 : R.yN(Math.max(0, Math.min(R.mm, n)));
      s += '<rect data-bar="' + i + '" x="' + (R.xMitte(i) - sb / 2) + '" y="' + yy + '" width="' + sb + '" height="' + Math.max(0, R.y0 - yy) + '" fill="' + BLAU + '" fill-opacity="0.85"/>';
    }
    // Kurve
    var pts = [];
    for (var j = 0; j < 12; j++) if (werte.t[j] != null) pts.push(R.xMitte(j) + ',' + R.yT(werte.t[j]));
    s += '<polyline data-kurve="1" points="' + pts.join(' ') + '" fill="none" stroke="' + ROT + '" stroke-width="2.4" stroke-linejoin="round"/>';
    if (opts.punkte !== false) {
      for (var k = 0; k < 12; k++) {
        var tv = werte.t[k];
        s += '<circle data-pt="' + k + '" cx="' + R.xMitte(k) + '" cy="' + (tv == null ? -20 : R.yT(tv)) + '" r="3.2" fill="' + ROT + '"' + (tv == null ? ' visibility="hidden"' : '') + '/>';
      }
    }

    // Lösung zum Vergleich
    if (opts.loesung) {
      for (var a = 0; a < 12; a++) {
        var ly = R.yN(ort.n[a]);
        s += '<rect x="' + (R.xMitte(a) - sb / 2) + '" y="' + ly + '" width="' + sb + '" height="' + (R.y0 - ly) + '" fill="none" stroke="#0b2f5c" stroke-width="1.6" stroke-dasharray="3 2"/>';
      }
      s += '<polyline points="' + ort.t.map(function (tv, b) { return R.xMitte(b) + ',' + R.yT(tv); }).join(' ') + '" fill="none" stroke="#6b1010" stroke-width="1.6" stroke-dasharray="4 3"/>';
    }
    if (opts.falsch) {
      (opts.falsch.saeulen || []).concat(opts.falsch.kurve || []).filter(function (v, i2, arr) { return arr.indexOf(v) === i2; }).forEach(function (fm) {
        s += '<text x="' + R.xMitte(fm) + '" y="' + (R.unten + 25) + '" font-size="11" text-anchor="middle" fill="' + ROT + '" font-weight="700">✗</text>';
      });
    }
    if (opts.hit) {
      for (var c = 0; c < 12; c++) s += '<rect data-m="' + c + '" class="kd-hit" x="' + (X0 + c * BREITE) + '" y="' + (TOP - 6) + '" width="' + BREITE + '" height="' + (R.H + 12) + '" fill="transparent"/>';
    }
    return { svg: s, R: R, hoehe: R.hoehe + (opts.falsch ? 10 : 0) };
  }

  function svgText(ort, opts) {
    var x = innen(ort, opts);
    var titel = 'Klimadiagramm ' + (opts && opts.anonym ? opts.anonym : ort.name);
    return '<svg xmlns="http://www.w3.org/2000/svg" class="kd" viewBox="0 0 360 ' + x.hoehe + '" role="img" aria-label="' + esc(titel) + '" font-family="Atkinson Hyperlegible, Arial, sans-serif"><title>' + esc(titel) + '</title>' + x.svg + '</svg>';
  }

  /* ---------- Werkstatt-Aufgabe „Klimadiagramm erstellen“ (Aufgabentyp „diagramm“) ---------- */

  function ortVon(item) { var o = W.klimaOrte && W.klimaOrte[item.ort]; if (!o) throw new Error('Unbekannter Ort: ' + item.ort); return o; }

  /** Bewertung einer Zeichnung: je Monat Säule und Kurvenpunkt mit Toleranz, dazu T und N. */
  function bewerte(ort, a) {
    a = a || {};
    var n = a.n || [], t = a.t || [];
    var saeulen = [], kurve = [];
    var p = 0;
    for (var m = 0; m < 12; m++) {
      var okN = n[m] != null && Math.abs(n[m] - ort.n[m]) <= TOL_N + 1e-9;
      var okT = t[m] != null && Math.abs(t[m] - ort.t[m]) <= TOL_T + 1e-9;
      saeulen.push(okN); kurve.push(okT);
      if (okN) p += PUNKTE.saeule;
      if (okT) p += PUNKTE.kurve;
    }
    var Tz = W.text ? W.text.parseZahl(a.T) : parseFloat(String(a.T).replace(',', '.'));
    var Nz = W.text ? W.text.parseZahl(a.N) : parseFloat(String(a.N).replace(',', '.'));
    var okTT = !isNaN(Tz) && Math.abs(Tz - jahresmittel(ort.t)) <= 0.15 + 1e-9;
    var okNN = !isNaN(Nz) && Math.abs(Nz - jahressumme(ort.n)) <= 2 + 1e-9;
    if (okTT) p += PUNKTE.T;
    if (okNN) p += PUNKTE.N;
    var max = 12 * PUNKTE.saeule + 12 * PUNKTE.kurve + PUNKTE.T + PUNKTE.N;
    return { punkte: p, max: max, anteil: p / max, saeulen: saeulen, kurve: kurve, T: okTT, N: okNN };
  }

  function loesung(ort) { return { n: ort.n.slice(), t: ort.t.slice(), T: zahl(jahresmittel(ort.t), 1), N: String(jahressumme(ort.n)) }; }
  function leer(a) {
    if (!a) return true;
    var nichts = function (x) { return x == null || x === ''; };
    return (a.n || []).every(nichts) && (a.t || []).every(nichts) && nichts(a.T) && nichts(a.N);
  }
  function offen(a) {
    a = a || {};
    var o = 0;
    for (var m = 0; m < 12; m++) { if ((a.n || [])[m] == null) o++; if ((a.t || [])[m] == null) o++; }
    if (a.T == null || String(a.T).trim() === '') o++;
    if (a.N == null || String(a.N).trim() === '') o++;
    return o;
  }
  function loesungText(ort) {
    return 'T = ' + zahl(jahresmittel(ort.t), 1) + ' °C, N = ' + jahressumme(ort.n) + ' mm. Werte: ' +
      KURZ.map(function (k, i) { return MONATE[i].slice(0, 3) + ' ' + zahl(ort.t[i], 1) + ' °C/' + ort.n[i] + ' mm'; }).join(', ');
  }

  /** Datentabelle in zwei Hälften (Januar bis Juni, Juli bis Dezember), damit sie aufs Handy passt. */
  function datenTabelle(ort) {
    var h = W.h;
    function haelfte(von) {
      var m = [0, 1, 2, 3, 4, 5].map(function (i) { return i + von; });
      return h('table', { class: 'kd-tabelle' },
        h('thead', null, h('tr', null, h('th', null, ''), m.map(function (i) { return h('th', { scope: 'col' }, MONATE[i].slice(0, 3)); }))),
        h('tbody', null,
          h('tr', null, h('th', { scope: 'row' }, '°C'), m.map(function (i) { return h('td', null, zahl(ort.t[i], 1)); })),
          h('tr', null, h('th', { scope: 'row' }, 'mm'), m.map(function (i) { return h('td', null, String(ort.n[i])); }))));
    }
    return h('div', { class: 'kd-tabelle-huelle' },
      h('p', { class: 'kd-tabelle__kopf' }, ort.name + ' (' + ort.land + '), ' + ort.hoehe + ' m ü. M., ' + ort.koord),
      haelfte(0), haelfte(6));
  }

  /** Zeichenfeld: Säulen und Kurvenpunkte mit dem Finger setzen, Feinschliff mit + und −. */
  function zeichenfeld(item) {
    var h = W.h;
    var ort = ortVon(item);
    var werte = { n: new Array(12).fill(null), t: new Array(12).fill(null), T: '', N: '' };
    var modus = 'n', monat = 0, gezeigt = false;
    var x = innen(ort, { leer: true, kopfFrei: true, hit: true, hoehe: 290 });
    var R = x.R;
    var svg = W.frag('<svg xmlns="http://www.w3.org/2000/svg" class="kd kd--zeichnen" viewBox="0 0 360 ' + (x.hoehe + 10) + '" role="application" aria-label="Zeichenfläche Klimadiagramm ' + esc(ort.name) + '" font-family="Atkinson Hyperlegible, Arial, sans-serif">' + x.svg +
      '<path data-kurvepfad="1" d="" fill="none" stroke="' + ROT + '" stroke-width="2.4" stroke-linejoin="round" pointer-events="none"/>' +
      '<rect data-auswahl="1" x="0" y="' + (TOP - 6) + '" width="' + BREITE + '" height="' + (R.H + 12) + '" fill="#f2b705" fill-opacity="0.16" stroke="#c99400" stroke-width="1" pointer-events="none"/></svg>');
    var bars = [], pts = [];
    for (var i = 0; i < 12; i++) { bars.push(svg.querySelector('[data-bar="' + i + '"]')); pts.push(svg.querySelector('[data-pt="' + i + '"]')); }
    svg.querySelector('[data-kurve]').setAttribute('visibility', 'hidden');
    var kurve = svg.querySelector('[data-kurvepfad]');
    var auswahl = svg.querySelector('[data-auswahl]');

    var wertAnzeige = h('output', { class: 'kd-wert', 'aria-live': 'polite' });
    var monatName = h('span', { class: 'kd-monat' });
    var btnN = h('button', { type: 'button', class: 'chip chip--wahl', 'aria-pressed': 'true', onclick: function () { setModus('n'); } }, 'Säulen: Niederschlag');
    var btnT = h('button', { type: 'button', class: 'chip chip--wahl', 'aria-pressed': 'false', onclick: function () { setModus('t'); } }, 'Kurve: Temperatur');
    var inT = h('input', { type: 'text', inputmode: 'decimal', class: 'eingabe eingabe--zahl', autocomplete: 'off', 'aria-label': 'Jahresmitteltemperatur T in °C', placeholder: 'T' });
    var inN = h('input', { type: 'text', inputmode: 'decimal', class: 'eingabe eingabe--zahl', autocomplete: 'off', 'aria-label': 'Jahresniederschlag N in mm', placeholder: 'N' });
    inT.addEventListener('input', function () { werte.T = inT.value; melde(); });
    inN.addEventListener('input', function () { werte.N = inN.value; melde(); });

    var aenderung = null;
    function melde() { if (aenderung) aenderung(); }

    /** Die Kurve verbindet nur benachbarte Monate, für die schon ein Punkt gesetzt ist. */
    function kurveNeu() {
      var d = '', offen = false;
      for (var k = 0; k < 12; k++) {
        if (werte.t[k] == null) { offen = false; continue; }
        d += (offen ? ' L' : ' M') + R.xMitte(k) + ',' + R.yT(werte.t[k]);
        offen = true;
      }
      kurve.setAttribute('d', d.trim());
    }
    function zeichne(m) {
      var n = werte.n[m];
      var yy = n == null ? R.y0 : R.yN(n);
      bars[m].setAttribute('y', yy);
      bars[m].setAttribute('height', Math.max(0, R.y0 - yy));
      var t = werte.t[m];
      if (t == null) pts[m].setAttribute('visibility', 'hidden');
      else { pts[m].removeAttribute('visibility'); pts[m].setAttribute('cy', R.yT(t)); }
      kurveNeu();
    }
    function anzeige() {
      auswahl.setAttribute('x', X0 + monat * BREITE);
      monatName.textContent = MONATE[monat];
      var v = modus === 'n' ? werte.n[monat] : werte.t[monat];
      var soll = modus === 'n' ? ort.n[monat] + ' mm' : zahl(ort.t[monat], 1) + ' °C';
      wertAnzeige.innerHTML = '';
      wertAnzeige.appendChild(h('span', { class: 'kd-wert__eigen mono' }, v == null ? '–' : (modus === 'n' ? v + ' mm' : zahl(v, 1) + ' °C')));
      wertAnzeige.appendChild(h('span', { class: 'kd-wert__soll' }, 'Tabelle: ' + soll));
    }
    function setModus(m) {
      modus = m;
      btnN.setAttribute('aria-pressed', m === 'n' ? 'true' : 'false');
      btnT.setAttribute('aria-pressed', m === 't' ? 'true' : 'false');
      btnN.classList.toggle('gewaehlt', m === 'n');
      btnT.classList.toggle('gewaehlt', m === 't');
      anzeige();
    }
    function setze(m, v) {
      if (gezeigt) return;
      if (modus === 'n') werte.n[m] = Math.max(0, Math.min(R.mm, Math.round(v)));
      else werte.t[m] = Math.max(R.tBot, Math.min(R.tTop, Math.round(v * 2) / 2));
      zeichne(m); anzeige();
    }
    function schritt(d) {
      var cur = modus === 'n' ? werte.n[monat] : werte.t[monat];
      if (cur == null) cur = 0;
      setze(monat, cur + (modus === 'n' ? d : d / 2));
    }
    function svgPunkt(ev) {
      var pt = svg.createSVGPoint();
      pt.x = ev.clientX; pt.y = ev.clientY;
      var ctm = svg.getScreenCTM();
      if (!ctm) return null;
      var p = pt.matrixTransform(ctm.inverse());
      return { x: p.x, y: p.y };
    }
    /* Der Monat wird beim Aufsetzen des Fingers festgelegt und ändert sich beim Ziehen nicht mehr.
       Tipps außerhalb des Gitters (Kopfzeile, Monatsbuchstaben, Achsen) setzen nichts. */
    var zieht = false;
    function wertSetzen(p) { setze(monat, modus === 'n' ? R.nAusY(p.y) : R.tAusY(p.y)); }
    svg.addEventListener('pointerdown', function (ev) {
      if (gezeigt) return;
      var p = svgPunkt(ev);
      if (!p || p.x < X0 || p.x > X1 || p.y < TOP - 6 || p.y > R.unten + 2) return;
      monat = Math.max(0, Math.min(11, Math.floor((p.x - X0) / BREITE)));
      zieht = true;
      try { svg.setPointerCapture(ev.pointerId); } catch (e) { /* egal */ }
      wertSetzen(p);
      ev.preventDefault();
    });
    svg.addEventListener('pointermove', function (ev) {
      if (!zieht) return;
      var p = svgPunkt(ev);
      if (p) wertSetzen(p);
      ev.preventDefault();
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (e) {
      svg.addEventListener(e, function () { if (zieht) { zieht = false; melde(); } });
    });

    /* + und −: einmal tippen ein Schritt, gedrückt halten wiederholt. */
    function haltKnopf(text, label, d) {
      var b = h('button', { type: 'button', class: 'btn btn--klein kd-schritt', 'aria-label': label }, text);
      var t1 = null, t2 = null;
      function stopp() { if (t1) clearTimeout(t1); if (t2) clearInterval(t2); t1 = t2 = null; melde(); }
      b.addEventListener('pointerdown', function (ev) {
        ev.preventDefault();
        schritt(d);
        t1 = setTimeout(function () { t2 = setInterval(function () { schritt(d); }, 70); }, 380);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (e) { b.addEventListener(e, function () { if (t1 || t2) stopp(); }); });
      b.addEventListener('click', function (ev) { if (ev.detail === 0) { schritt(d); melde(); } });  // Tastatur
      return b;
    }
    var minus = haltKnopf('−', 'weniger', -1);
    var plus = haltKnopf('+', 'mehr', 1);
    var zurueck = h('button', { type: 'button', class: 'btn btn--klein kd-schritt', 'aria-label': 'Monat davor', onclick: function () { monat = (monat + 11) % 12; anzeige(); } }, '‹');
    var vor = h('button', { type: 'button', class: 'btn btn--klein kd-schritt', 'aria-label': 'nächster Monat', onclick: function () { monat = (monat + 1) % 12; anzeige(); } }, '›');
    var hinweis = h('p', { class: 'kd-hinweis' }, 'Wähle Säulen oder Kurve. Tippe grob in eine Monatsspalte oder ziehe mit dem Finger, dann stellst du mit + und − genau ein (gedrückt halten geht schneller).');
    var steuer = h('div', { class: 'kd-steuer' },
      h('div', { class: 'kd-modus', role: 'group', 'aria-label': 'Was zeichnest du?' }, btnN, btnT),
      h('div', { class: 'kd-fein' }, zurueck, monatName, vor),
      h('div', { class: 'kd-fein' }, minus, wertAnzeige, plus));
    var kopfzeile = h('div', { class: 'kd-kopf' },
      h('label', { class: 'kd-feld' }, h('span', null, 'T ='), inT, h('span', null, '°C')),
      h('label', { class: 'kd-feld' }, h('span', null, 'N ='), inN, h('span', null, 'mm')),
      h('p', { class: 'hinweis-klein' }, 'T ist das Mittel der 12 Temperaturen (addieren, durch 12 teilen), N die Summe der 12 Niederschläge.'));
    var tabelle = h('details', { class: 'kd-daten', open: true }, h('summary', null, 'Datentabelle ' + ort.name), datenTabelle(ort));
    var el = h('div', { class: 'kd-zeichner' }, hinweis, steuer, h('figure', { class: 'abb abb--kd' }, svg), kopfzeile, tabelle);
    setModus('n');

    return {
      el: el,
      antwort: function () { return { n: werte.n.slice(), t: werte.t.slice(), T: werte.T, N: werte.N }; },
      setze: function (w) {
        if (!w) return;
        werte.n = (Array.isArray(w.n) ? w.n : []).slice(0, 12).map(function (v) { return typeof v === 'number' ? v : null; }); while (werte.n.length < 12) werte.n.push(null);
        werte.t = (Array.isArray(w.t) ? w.t : []).slice(0, 12).map(function (v) { return typeof v === 'number' ? v : null; }); while (werte.t.length < 12) werte.t.push(null);
        werte.T = typeof w.T === 'string' ? w.T : ''; werte.N = typeof w.N === 'string' ? w.N : '';
        inT.value = werte.T; inN.value = werte.N;
        for (var k = 0; k < 12; k++) zeichne(k);
        anzeige();
      },
      zeige: function () {
        gezeigt = true;
        var b = bewerte(ort, werte);
        var falsch = { saeulen: [], kurve: [] };
        b.saeulen.forEach(function (ok, k) { if (!ok) falsch.saeulen.push(k); });
        b.kurve.forEach(function (ok, k) { if (!ok) falsch.kurve.push(k); });
        var neu = W.frag(svgText(ort, { werte: werte, loesung: true, falsch: falsch, kopfWerte: { T: werte.T || '?', N: werte.N || '?' } }));
        svg.parentNode.replaceChild(neu, svg);
        steuer.remove(); hinweis.remove();
        inT.disabled = true; inN.disabled = true;
        inT.classList.add(b.T ? 'richtig' : 'falsch'); inN.classList.add(b.N ? 'richtig' : 'falsch');
        var fehler = [];
        for (var k = 0; k < 12; k++) {
          var teile = [];
          if (!b.saeulen[k]) teile.push('Säule ' + (werte.n[k] == null ? 'fehlt' : werte.n[k] + ' mm') + ' statt ' + ort.n[k] + ' mm');
          if (!b.kurve[k]) teile.push('Punkt ' + (werte.t[k] == null ? 'fehlt' : zahl(werte.t[k], 1) + ' °C') + ' statt ' + zahl(ort.t[k], 1) + ' °C');
          if (teile.length) fehler.push(MONATE[k] + ': ' + teile.join(', '));
        }
        el.insertBefore(h('div', { class: 'kd-bilanz' },
          h('p', null, 'Säulen richtig: ' + b.saeulen.filter(Boolean).length + ' von 12 · Kurvenpunkte richtig: ' + b.kurve.filter(Boolean).length + ' von 12 · T ' + (b.T ? '✓' : '✗') + ' · N ' + (b.N ? '✓' : '✗')),
          fehler.length ? h('ul', { class: 'kd-fehler' }, fehler.map(function (f) { return h('li', null, f); })) : null,
          h('p', { class: 'hinweis-klein' }, 'Gestrichelt siehst du die richtigen Werte. Erlaubt sind ' + TOL_N + ' mm und ' + zahl(TOL_T, 0) + ' °C Abweichung.')), el.querySelector('.kd-daten'));
      },
      beiAenderung: function (fn) { aenderung = fn; }
    };
  }

  /* ---------- Auswerte-Aufgaben aus den Daten erzeugen ---------- */

  function monatsOptionen(richtig, rnd) {
    var andere = [];
    for (var m = 0; m < 12; m++) if (m !== richtig) andere.push(m);
    andere = W.shuffle(andere, rnd).slice(0, 3);
    var opts = [richtig].concat(andere).sort(function (a, b) { return a - b; });
    return { optionen: opts.map(function (m) { return MONATE[m]; }), richtig: opts.indexOf(richtig) };
  }

  function seedRnd(text) {
    var a = 0;
    for (var i = 0; i < text.length; i++) a = (a * 31 + text.charCodeAt(i)) | 0;
    return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  /** Geführte Auswertung zu einem Ort (Aufgaben für die Aufgaben-Engine). */
  function auswertung(ortId, prefix) {
    var ort = W.klimaOrte[ortId];
    var k = kennzahlen(ort);
    var rnd = seedRnd(ortId);
    var id = (prefix || 'wetter') + '-aw-' + ortId + '-';
    var abb = { abb: 'klimadiagramm', abbOpts: { ort: ortId } };
    var items = [];
    items.push(Object.assign({ id: id + 'lage', typ: 'wahl', frage: 'Schritt 1, Einordnen: Wo liegt ' + ort.name + '?', optionen: ort.lageOptionen, richtig: 0, erkl: ort.lageErkl || '' }, abb));
    if (k.waermsterEindeutig) {
      var w = monatsOptionen(k.waermster, rnd);
      items.push(Object.assign({ id: id + 'warm', typ: 'wahl', fest: true, frage: 'Schritt 2, Temperatur: Welcher Monat ist in ' + ort.name + ' am wärmsten?', optionen: w.optionen, richtig: w.richtig, erkl: 'Am höchsten Punkt der roten Kurve: ' + MONATE[k.waermster] + ' mit ' + zahl(ort.t[k.waermster], 1) + ' °C.' }, abb));
    }
    items.push(Object.assign({ id: id + 'schw', typ: 'zahl', einheit: '°C', tol: 0.15, antwort: k.schwankung, frage: 'Schritt 2, Temperatur: Wie groß ist die Jahresschwankung der Temperatur (wärmster minus kältester Monat)?', erkl: zahl(Math.max.apply(null, ort.t), 1) + ' °C − ' + zahl(Math.min.apply(null, ort.t), 1) + ' °C = ' + zahl(k.schwankung, 1) + ' °C.' }, abb));
    if (k.nassesterEindeutig) {
      var nn = monatsOptionen(k.nassester, rnd);
      items.push(Object.assign({ id: id + 'nass', typ: 'wahl', fest: true, frage: 'Schritt 3, Niederschlag: In welchem Monat fällt in ' + ort.name + ' der meiste Niederschlag?', optionen: nn.optionen, richtig: nn.richtig, erkl: 'Die höchste blaue Säule: ' + MONATE[k.nassester] + ' mit ' + ort.n[k.nassester] + ' mm.' }, abb));
    }
    var feuchtListe = [], knapp = [];
    for (var fm = 0; fm < 12; fm++) {
      if (feucht(ort.t[fm], ort.n[fm])) feuchtListe.push(MONATE[fm]);
      if (Math.abs(ort.n[fm] - 2 * ort.t[fm]) < 5) knapp.push(MONATE[fm] + ' (' + ort.n[fm] + ' mm, Kurve bei ' + zahl(2 * ort.t[fm], 1) + ' mm)');
    }
    items.push(Object.assign({ id: id + 'regen', typ: 'zahl', einheit: 'Monate', tol: knapp.length ? knapp.length : 0, antwort: k.regenmonate,
      frage: 'Schritt 3, Niederschlag: In wie vielen Monaten ragt die Niederschlagssäule über die Temperaturkurve (feuchte Monate, Regenzeit)?' + (knapp.length ? ' Bei knappen Monaten rechne nach: feucht, wenn N > 2 · T.' : ''),
      erkl: k.regenmonate + ' Monate' + (feuchtListe.length && feuchtListe.length < 12 ? ': ' + feuchtListe.join(', ') : '') + '. Dort ist der Niederschlag (in mm) größer als das Doppelte der Temperatur (in °C).' + (knapp.length ? ' Ganz knapp: ' + knapp.join(', ') + '. Deshalb zählt hier auch eine Antwort, die um ' + (knapp.length === 1 ? 'einen Monat' : knapp.length + ' Monate') + ' abweicht.' : '') }, abb));
    var zonen = ['polar', 'subpolar', 'gemaessigt', 'subtropisch', 'tropisch'];
    items.push(Object.assign({ id: id + 'zone', typ: 'wahl', fest: true, frage: 'Schritt 4, Zuordnen: In welcher Klimazone liegt ' + ort.name + '?', optionen: zonen.map(function (z) { return ZONEN[z]; }), richtig: zonen.indexOf(ort.zone),
      erkl: 'Die Jahresmitteltemperatur beträgt ' + zahl(k.T, 1) + ' °C. ' + ({ polar: 'Unter −10 °C: polare Zone.', subpolar: 'Zwischen −10 °C und 0 °C: subpolare Zone.', gemaessigt: 'Zwischen 0 °C und 12 °C: gemäßigte Zone.', subtropisch: 'Zwischen 12 °C und 24 °C: subtropische Zone.', tropisch: 'Über 24 °C: tropische Zone. Es ist das ganze Jahr heiß, auch der kühlste Monat ist kaum kühler.' })[ort.zone] }, abb));
    if (ort.vegOptionen) {
      items.push(Object.assign({ id: id + 'veg', typ: 'wahl', frage: 'Schritt 4, Zuordnen: Zu welcher Vegetationszone passt das Klimadiagramm von ' + ort.name + '?', optionen: [VEGETATION[ort.vegetation]].concat(ort.vegOptionen.map(function (v) { return VEGETATION[v]; })), richtig: 0, erkl: ort.vegErkl || '' }, abb));
    }
    return items;
  }

  /* ---------- als Abbildungen anmelden ---------- */
  if (W.abb && W.abb.registriere) {
    W.abb.registriere('klimadiagramm', {
      viewBox: function (o) { return '0 0 360 ' + innen(W.klimaOrte[o.ort], o).hoehe; },
      titel: function (o) { return o.anonym ? 'Klimadiagramm ' + o.anonym : 'Klimadiagramm von ' + W.klimaOrte[o.ort].name; },
      strukturen: {},
      basis: function (o) { return innen(W.klimaOrte[o.ort], o).svg; }
    });
    /* Zwei bis vier Diagramme ohne Namen (A, B, C, D) zum Zuordnen. */
    var quartett = function (o) {
      var teile = (o.orte || []).map(function (id, i) { return innen(W.klimaOrte[id], { anonym: 'ABCD'.charAt(i), hoehe: o.hoehe || 210 }); });
      var s = '', y = 0;
      for (var i = 0; i < teile.length; i += 2) {
        var zeile = Math.max(teile[i].hoehe, teile[i + 1] ? teile[i + 1].hoehe : 0) * 0.5;
        s += '<g transform="translate(0,' + y + ') scale(0.5)">' + teile[i].svg + '</g>';
        if (teile[i + 1]) s += '<g transform="translate(180,' + y + ') scale(0.5)">' + teile[i + 1].svg + '</g>';
        y += zeile + 6;
      }
      return { svg: s, hoehe: Math.round(y) };
    };
    /* Im Browser: das Quartett als einzelne Diagramme in einem Raster (auf dem Handy untereinander, gut lesbar). */
    var zeichneAlt = W.abb.zeichne;
    W.abb.zeichne = function (name, opts) {
      if (name !== 'klimadiagramme') return zeichneAlt(name, opts);
      var huelle = W.h('div', { class: 'kd-quartett', role: 'group', 'aria-label': 'Klimadiagramme zum Zuordnen' });
      (opts.orte || []).forEach(function (id, i) { huelle.appendChild(W.frag(svgText(W.klimaOrte[id], { anonym: 'ABCD'.charAt(i), hoehe: opts.hoehe || 200 }))); });
      return huelle;
    };
    W.abb.registriere('klimadiagramme', {
      viewBox: function (o) { return '0 0 360 ' + quartett(o).hoehe; },
      titel: 'Klimadiagramme zum Zuordnen',
      strukturen: {},
      basis: function (o) { return quartett(o).svg; }
    });
  }

  W.klima = {
    MONATE: MONATE, KURZ: KURZ, ZONEN: ZONEN, VEGETATION: VEGETATION, TOL_N: TOL_N, TOL_T: TOL_T, ROT: ROT, BLAU: BLAU,
    jahresmittel: jahresmittel, jahressumme: jahressumme, zoneNachT: zoneNachT, feucht: feucht, regenmonate: regenmonate, kennzahlen: kennzahlen,
    rahmen: rahmen, innen: innen, svgText: svgText, zahl: zahl,
    bewerte: bewerte, loesung: loesung, leer: leer, offen: offen, loesungText: loesungText, ortVon: ortVon,
    zeichenfeld: zeichenfeld, datenTabelle: datenTabelle, auswertung: auswertung
  };
})();
