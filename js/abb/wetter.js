/* Abbildungen Station 1 (Wetterstation Hamburg, Buch S. 12/13):
   kd-aufbau: Aufbau eines Klimadiagramms (wie Buch S. 13, M4) am Beispiel Hamburg, gezeichnet mit W.klima.innen.
   wetter-zeit: Wetter, Witterung und Klima auf einer Zeitleiste, mit dem Beispiel Wacken (M2, M4). */
(function () {
  'use strict';
  var W = (window.W = window.W || {});
  var F = W.abb.F;

  /* ---------- Aufbau eines Klimadiagramms ---------- */
  /* Geometrie wie in klima.js: Achsen bei x = 46 und 314, 12 Spalten, Diagramm beginnt bei TOP = 64.
     Hamburg: Achsen bis 50 °C / 100 mm, also 5 Einheiten zu je PX Pixeln. Das Diagramm wird um DY nach unten
     geschoben, damit oben Platz für Beschriftungen bleibt. Die Ziele (tx, ty) sind aus diesen Werten gerechnet. */
  var DY = 40, PX = 28, X0 = 46, X1 = 314, BR = (X1 - X0) / 12;
  var Y0 = DY + 64 + 5 * PX;                 // Nulllinie
  var UNTEN = DY + 64 + 5 * PX + 26;         // Unterkante des Diagramms
  var HOEHE = UNTEN + 50;
  function xm(m) { return Math.round((X0 + (m + 0.5) * BR) * 10) / 10; }
  function yT(t) { return Math.round((Y0 - t / 10 * PX) * 10) / 10; }
  function yN(n) { return Math.round((Y0 - n / 20 * PX) * 10) / 10; }
  var rand = function (m) { return Math.round((X0 + m * BR) * 10) / 10; };

  var KOPF_KOORD = { x: 268, y: DY + 22 };    // zweite Leiterlinie: von „Name, Höhe und Koordinaten“ zu den Koordinaten

  W.abb.registriere('kd-aufbau', {
    viewBox: '0 0 360 ' + HOEHE,
    titel: 'Aufbau eines Klimadiagramms (Beispiel Hamburg)',
    strukturen: {
      kopf: { label: 'Name, Höhe und Koordinaten', kurz: 'Name, Höhe und|Koordinaten', x: 172, y: 18, tx: 104, ty: DY + 4 },
      t_mittel: { label: 'Jahresmitteltemperatur', kurz: 'Jahresmittel-|temperatur', x: 110, y: DY + 100, tx: 80, ty: DY + 57 },
      n_jahr: { label: 'Jahresniederschlag', x: 238, y: DY + 74, tx: 200, ty: DY + 57 },
      skala_t: { label: 'Skala für Temperaturwerte', kurz: 'Skala für|Temperaturwerte', x: 14, y: 18, a: 'start', tx: 22, ty: yT(25) },
      skala_n: { label: 'Skala für Niederschlagswerte', kurz: 'Skala für|Niederschlagswerte', x: 346, y: 18, a: 'end', tx: 346, ty: yN(50) },
      kurve: { label: 'Temperaturkurve', kurz: 'Temperatur-|kurve', x: rand(4), y: UNTEN + 24, tx: rand(4), ty: Math.round((yT(9.0) + yT(12.9)) / 2) },
      monate: { label: 'Monate', x: 200, y: UNTEN + 24, tx: xm(6), ty: DY + 64 + 5 * PX + 19 },
      saeulen: { label: 'Niederschlagssäulen', kurz: 'Niederschlags-|säulen', x: 278, y: UNTEN + 24, tx: 264, ty: yN(10) }
    },
    basis: function (o) {
      var x = W.klima.innen(W.klimaOrte.hamburg, { px: PX });
      var s = '<rect x="0" y="0" width="360" height="' + HOEHE + '" fill="#fff"/>';
      s += '<g transform="translate(0,' + DY + ')">' + x.svg + '</g>';
      // zweite Leiterlinie wie im Buch: auch zu den Koordinaten
      if (o.beschriftet || (o.nummern && o.nummern.kopf)) {
        s += '<line class="abb-leiter" x1="172" y1="18" x2="' + KOPF_KOORD.x + '" y2="' + KOPF_KOORD.y + '"/><circle class="abb-ziel" cx="' + KOPF_KOORD.x + '" cy="' + KOPF_KOORD.y + '" r="2.5"/>';
      }
      return s;
    }
  });

  /* ---------- Wetter, Witterung, Klima auf der Zeitleiste ---------- */
  /* Zeitachse logarithmisch (nicht maßstäblich): x = 30 + 55,35 · log10(Stunden). */
  function xZeit(stunden) { return Math.round((30 + 55.35 * Math.log(stunden) / Math.LN10) * 10) / 10; }
  var ZEIT = { stunde: xZeit(1), tag: xZeit(24), woche: xZeit(168), jahr: xZeit(8766), dreissig: xZeit(30 * 8766) };
  var BALKEN = {
    wetter: { x0: 22, x1: ZEIT.tag, y: 56, farbe: '#f6c9a3', rand: F.orange },
    witterung: { x0: xZeit(48), x1: xZeit(6 * 168), y: 112, farbe: F.hellgruen, rand: F.gruen },
    klima: { x0: 22, x1: ZEIT.dreissig, y: 168, farbe: F.hellblau, rand: F.blau }
  };
  var ACHSE = 206;

  function sonne(cx, cy) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="5.5" fill="' + F.gelb + '" stroke="' + F.ocker + '" stroke-width="1.2"/>';
    for (var i = 0; i < 8; i++) {
      var w = i * Math.PI / 4;
      s += '<line x1="' + (cx + Math.cos(w) * 8).toFixed(1) + '" y1="' + (cy + Math.sin(w) * 8).toFixed(1) + '" x2="' + (cx + Math.cos(w) * 11).toFixed(1) + '" y2="' + (cy + Math.sin(w) * 11).toFixed(1) + '" stroke="' + F.ocker + '" stroke-width="1.4" stroke-linecap="round"/>';
    }
    return s;
  }
  function gewitter(cx, cy) {
    return '<path d="M' + (cx - 11) + ',' + (cy + 2) + ' a5,5 0 0 1 3,-9 a7,7 0 0 1 13,-1 a5,5 0 0 1 6,10 z" fill="#c9d3d9" stroke="' + F.grau + '" stroke-width="1"/>' +
      '<path d="M' + (cx + 1) + ',' + (cy + 3) + ' l-4,6 h4 l-3,6 l8,-9 h-4 l3,-3 z" fill="' + F.gelb + '" stroke="' + F.ocker + '" stroke-width="0.8"/>';
  }
  function text(x, y, t, anker) {
    return '<text class="abb-text" x="' + x + '" y="' + y + '" font-size="12"' + (anker ? ' text-anchor="' + anker + '"' : '') + '>' + t + '</text>';
  }

  W.abb.registriere('wetter-zeit', {
    viewBox: '0 0 360 ' + (ACHSE + 44),
    titel: 'Wetter, Witterung und Klima auf der Zeitleiste (Beispiel Wacken)',
    strukturen: {
      wetter: { label: 'Wetter', x: 64, y: BALKEN.wetter.y + 7 },
      witterung: { label: 'Witterung', x: Math.round((BALKEN.witterung.x0 + BALKEN.witterung.x1) / 2), y: BALKEN.witterung.y + 7 },
      klima: { label: 'Klima', x: 70, y: BALKEN.klima.y + 7 }
    },
    basis: function (o, uid) {
      var s = '';
      var bw = BALKEN.wetter, bt = BALKEN.witterung, bk = BALKEN.klima;
      // Hilfslinie vom Ende des Klima-Balkens zu „30 Jahre“
      s += '<line x1="' + bk.x1 + '" y1="' + (bk.y + 14) + '" x2="' + bk.x1 + '" y2="' + (ACHSE - 4) + '" stroke="' + F.grau + '" stroke-width="0.9" stroke-dasharray="3 3"/>';
      // Balken
      Object.keys(BALKEN).forEach(function (k) {
        var b = BALKEN[k];
        s += '<rect x="' + b.x0 + '" y="' + b.y + '" width="' + (b.x1 - b.x0).toFixed(1) + '" height="14" rx="7" fill="' + b.farbe + '" stroke="' + b.rand + '" stroke-width="1.4"/>';
      });
      // Beispiele aus Wacken (Buch S. 12/13, M2 bis M4)
      s += sonne(126, 28) + text(144, 32, 'Do: über 34 °C, Sonne');
      s += gewitter(126, 56) + text(144, 60, 'Fr: bis 40 mm Regen in 1 Stunde');
      s += text(bt.x1 + 10, bt.y + 2, 'Festivaltage Do bis So:');
      s += text(bt.x1 + 10, bt.y + 17, 'warm bis heiß, Gewitter');
      s += text(bk.x1, bk.y - 8, 'Mittel aus 30 Jahren: T = 9,0 °C, N = 773 mm', 'end');
      // Zeitachse
      s += '<line x1="18" y1="' + ACHSE + '" x2="350" y2="' + ACHSE + '" stroke="' + F.tinte + '" stroke-width="1.4" marker-end="url(#' + uid + '-p-tinte)"/>';
      [['1 Stunde', ZEIT.stunde], ['1 Tag', ZEIT.tag], ['1 Woche', ZEIT.woche], ['1 Jahr', ZEIT.jahr], ['30 Jahre', ZEIT.dreissig]].forEach(function (t) {
        s += '<line x1="' + t[1] + '" y1="' + (ACHSE - 4) + '" x2="' + t[1] + '" y2="' + (ACHSE + 4) + '" stroke="' + F.tinte + '" stroke-width="1.2"/>';
        s += '<text class="abb-text" x="' + t[1] + '" y="' + (ACHSE + 17) + '" font-size="11" text-anchor="middle">' + t[0] + '</text>';
      });
      s += '<text class="abb-klein" x="350" y="' + (ACHSE + 35) + '" font-size="11" text-anchor="end">Zeit (Achse nicht maßstäblich)</text>';
      return s;
    }
  });
})();
