/* Abbildungen Station 3 (Vegetationszonen der Tropen, Buch S. 24–27):
   querschnitt: Landschaftsprofil vom Wendekreis zum Äquator mit typischer Pflanzenhöhe (Mensch als Maßstab),
   Regenmonaten, Jahresniederschlag (Tabelle S. 26/27) und der Trockengrenze des Regenfeldbaus. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});
  var F = W.abb.F;
  var FARBE = W.karten.FARBE;

  var GY = 196;            // Bodenlinie
  var SP = 72;             // Breite einer Zone
  var ZONEN = [
    { id: 'wueste', farbe: FARBE.wueste, hoehe: ['kaum', 'Pflanzen'], monate: [0, 0.6], mtext: 'sehr kurz', n: 'unter 250' },
    { id: 'dornstrauchsavanne', farbe: FARBE.dornstrauchsavanne, hoehe: ['kniehohes', 'Gras'], monate: [0, 4], mtext: 'bis 4', n: '250–500' },
    { id: 'trockensavanne', farbe: FARBE.trockensavanne, hoehe: ['brusthohes', 'Gras'], monate: [4, 6], mtext: '4–6', n: '500–1000' },
    { id: 'feuchtsavanne', farbe: FARBE.feuchtsavanne, hoehe: ['(über)manns-', 'hohes Gras'], monate: [6, 10], mtext: '6–10', n: 'über 1000' },
    { id: 'regenwald', farbe: FARBE.regenwald, hoehe: ['Bäume in', 'Stockwerken'], monate: [12, 12], mtext: 'ganzjährig', n: 'über 1500' }
  ];
  function mitte(i) { return i * SP + SP / 2; }

  /* ---------- Bausteine ---------- */

  /** Gras als gezackte Fläche von x0 bis x1, Höhe h über dem Boden. */
  function gras(x0, x1, h, farbe, rand) {
    var d = 'M' + x0 + ',' + GY;
    var k = 0;
    for (var x = x0; x <= x1; x += 3) {
      d += ' L' + x + ',' + (GY - h + (k % 2 ? 5 : (k % 3 ? 1 : 0)));
      k++;
    }
    d += ' L' + x1 + ',' + GY + 'Z';
    return '<path d="' + d + '" fill="' + farbe + '" stroke="' + rand + '" stroke-width="0.8" stroke-linejoin="round"/>';
  }
  /** Mensch als Maßstab (etwa 1,75 m), Füße auf dem Boden. */
  function mensch(x) {
    var c = F.tinte;
    return '<g stroke="' + c + '" stroke-width="3" stroke-linecap="round" fill="none">' +
      '<line x1="' + x + '" y1="' + (GY - 28) + '" x2="' + x + '" y2="' + (GY - 14) + '"/>' +
      '<line x1="' + x + '" y1="' + (GY - 14) + '" x2="' + (x - 3) + '" y2="' + (GY - 1) + '"/>' +
      '<line x1="' + x + '" y1="' + (GY - 14) + '" x2="' + (x + 3) + '" y2="' + (GY - 1) + '"/>' +
      '<line x1="' + (x - 5) + '" y1="' + (GY - 17) + '" x2="' + x + '" y2="' + (GY - 26) + '" stroke-width="2.4"/>' +
      '<line x1="' + (x + 5) + '" y1="' + (GY - 17) + '" x2="' + x + '" y2="' + (GY - 26) + '" stroke-width="2.4"/></g>' +
      '<circle cx="' + x + '" cy="' + (GY - 33) + '" r="4" fill="' + c + '"/>';
  }
  /** Schirmakazie: dünner Stamm, flache Krone. */
  function akazie(x, h, b) {
    return '<path d="M' + x + ',' + GY + ' Q' + (x - 2) + ',' + (GY - h / 2) + ' ' + (x + 1) + ',' + (GY - h) + '" stroke="#7a5a3c" stroke-width="2.4" fill="none"/>' +
      '<path d="M' + (x + 1) + ',' + (GY - h + 4) + ' L' + (x - 6) + ',' + (GY - h - 2) + ' M' + (x + 1) + ',' + (GY - h + 4) + ' L' + (x + 8) + ',' + (GY - h - 1) + '" stroke="#7a5a3c" stroke-width="1.6"/>' +
      '<ellipse cx="' + (x + 1) + '" cy="' + (GY - h - 3) + '" rx="' + b / 2 + '" ry="5" fill="#6e8b3d" stroke="#55702c" stroke-width="0.8"/>';
  }
  /** Affenbrotbaum: dicker Stamm, kurze Äste, kleine Krone. */
  function affenbrot(x, h) {
    var t = GY - h;
    return '<path d="M' + (x - 8) + ',' + GY + ' L' + (x - 5) + ',' + t + ' L' + (x + 5) + ',' + t + ' L' + (x + 8) + ',' + GY + 'Z" fill="#a8896a" stroke="#7e6248" stroke-width="0.8"/>' +
      '<path d="M' + (x - 4) + ',' + t + ' L' + (x - 10) + ',' + (t - 9) + ' M' + x + ',' + t + ' L' + x + ',' + (t - 11) + ' M' + (x + 4) + ',' + t + ' L' + (x + 10) + ',' + (t - 8) + '" stroke="#7e6248" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle cx="' + (x - 10) + '" cy="' + (t - 11) + '" r="4" fill="#7d9446"/><circle cx="' + x + '" cy="' + (t - 13) + '" r="4.5" fill="#7d9446"/><circle cx="' + (x + 10) + '" cy="' + (t - 10) + '" r="4" fill="#7d9446"/>';
  }
  /** Laubbaum mit runder Krone. */
  function baum(x, h, r, farbe) {
    return '<line x1="' + x + '" y1="' + GY + '" x2="' + x + '" y2="' + (GY - h + r) + '" stroke="#6b4f36" stroke-width="2.4"/>' +
      '<circle cx="' + x + '" cy="' + (GY - h + r) + '" r="' + r + '" fill="' + farbe + '" stroke="#2c5a2c" stroke-width="0.8"/>';
  }
  function strauch(x, r, farbe) {
    return '<ellipse cx="' + x + '" cy="' + (GY - r + 1) + '" rx="' + (r + 2) + '" ry="' + r + '" fill="' + farbe + '" stroke="#5f6a35" stroke-width="0.8"/>';
  }
  /** Urwaldriese: hoher Stamm, breite Schirmkrone. */
  function riese(x, h, b) {
    var t = GY - h;
    return '<line x1="' + x + '" y1="' + GY + '" x2="' + x + '" y2="' + (t + 6) + '" stroke="#5a4330" stroke-width="3"/>' +
      '<ellipse cx="' + x + '" cy="' + (t + 4) + '" rx="' + b / 2 + '" ry="8" fill="#3f8f58" stroke="#1f5e37" stroke-width="0.8"/>' +
      '<ellipse cx="' + (x - b / 4) + '" cy="' + (t + 1) + '" rx="' + b / 4 + '" ry="6" fill="#4c9a62"/>';
  }

  function landschaft() {
    var s = '';
    // Wüste: Dünen, ein Zwergstrauch
    s += '<path d="M0,' + GY + ' Q12,176 28,' + (GY - 8) + ' Q42,170 58,' + (GY - 10) + ' Q66,184 72,' + (GY - 4) + ' L72,' + GY + 'Z" fill="' + F.sand + '" stroke="#d9c27a" stroke-width="1"/>';
    s += strauch(64, 3, '#9b9a5c');
    s += '<path d="M10,' + GY + ' l-2,-5 M12,' + GY + ' l1,-6 M14,' + GY + ' l3,-4" stroke="#a89a5a" stroke-width="1"/>';
    // Dornstrauchsavanne: kniehohes Gras, Sträucher, vereinzelt Bäume
    s += akazie(92, 28, 26);
    s += strauch(80, 7, '#8c9150') + strauch(136, 6, '#8c9150');
    s += gras(72, 144, 11, '#dcc887', '#b9a45e');
    s += mensch(116);
    // Trockensavanne: brusthohes Gras, Schirmakazie, Affenbrotbaum
    s += akazie(166, 50, 38);
    s += affenbrot(203, 36);
    s += gras(144, 216, 27, '#dcbc62', '#b8983e');
    s += mensch(186);
    // Feuchtsavanne: (über)mannshohes Gras, Baumgruppen, Wälder
    s += baum(224, 72, 12, '#4f8f3f') + baum(236, 64, 11, '#5c9a48') + baum(279, 78, 13, '#4f8f3f');
    s += gras(216, 288, 42, '#93c262', '#6c9a45');
    s += mensch(256);
    // Regenwald: Stockwerke aus Sträuchern, niedrigen Bäumen, geschlossenem Kronendach und Urwaldriesen
    s += riese(302, 128, 30) + riese(345, 122, 28);
    var dach = [[292, 98, 13], [308, 102, 14], [324, 96, 13], [340, 104, 14], [356, 98, 12]];
    dach.forEach(function (c) { s += '<line x1="' + c[0] + '" y1="' + GY + '" x2="' + c[0] + '" y2="' + (GY - c[1]) + '" stroke="#5a4330" stroke-width="2.2"/>'; });
    dach.forEach(function (c, i) { s += '<circle cx="' + c[0] + '" cy="' + (GY - c[1]) + '" r="' + c[2] + '" fill="' + (i % 2 ? '#2f7a4c' : '#286b42') + '" stroke="#1d4f31" stroke-width="0.8"/>'; });
    [[298, 58, 9], [318, 54, 8], [336, 60, 9], [352, 52, 8]].forEach(function (c, i) { s += baum(c[0], c[1], c[2], i % 2 ? '#3f8f58' : '#357f4d'); });
    [[292, 7], [310, 8], [328, 7], [348, 8]].forEach(function (c) { s += strauch(c[0], c[1], '#2f6f3f'); });
    s += '<path d="M306,' + (GY - 90) + ' q6,22 -2,44 q-6,20 4,40 M340,' + (GY - 92) + ' q-8,24 2,48 q6,18 -2,36" stroke="#244d2a" stroke-width="1.4" fill="none"/>';
    s += mensch(322);
    return s;
  }

  /* ---------- Abbildung ---------- */

  var STRUKTUREN = {
    wueste: { label: 'Wüste und Halbwüste', kurz: 'Wüste und|Halbwüste', x: 32, y: 24 },
    dornstrauchsavanne: { label: 'Dornstrauchsavanne', kurz: 'Dornstrauch-|savanne', x: 110, y: 24 },
    trockensavanne: { label: 'Trockensavanne', kurz: 'Trocken-|savanne', x: 182, y: 24 },
    feuchtsavanne: { label: 'Feuchtsavanne', kurz: 'Feucht-|savanne', x: 252, y: 24 },
    regenwald: { label: 'tropischer Regenwald', kurz: 'tropischer|Regenwald', x: 322, y: 24 },
    trockengrenze: { label: 'Trockengrenze des Regenfeldbaus', x: 144, y: 368 }
  };

  W.abb.registriere('querschnitt', {
    viewBox: '0 0 360 382',
    titel: 'Querschnitt vom Wendekreis zum Äquator: die Vegetationszonen der Tropen',
    strukturen: STRUKTUREN,
    basis: function () {
      var s = '';
      s += '<rect x="0" y="0" width="360" height="' + GY + '" fill="#e6f0f6"/>';
      s += '<rect x="0" y="' + GY + '" width="360" height="' + (382 - GY) + '" fill="#f8f7f2"/>';
      s += landschaft();
      ZONEN.forEach(function (z, i) { s += '<rect x="' + i * SP + '" y="' + GY + '" width="' + SP + '" height="12" fill="' + z.farbe + '"/>'; });
      s += '<line x1="0" y1="' + GY + '" x2="360" y2="' + GY + '" stroke="#7e6248" stroke-width="1.2"/>';
      // Richtung (allgemeine Beschriftung)
      s += '<text x="4" y="54" font-size="11" fill="' + F.tinte + '" paint-order="stroke" stroke="#fff" stroke-width="3">← Wendekreis</text>';
      s += '<text x="356" y="54" font-size="11" text-anchor="end" fill="' + F.tinte + '" paint-order="stroke" stroke="#fff" stroke-width="3">Äquator →</text>';
      // Trockengrenze des Regenfeldbaus (Linie ohne Namen)
      s += '<line x1="' + SP * 2 + '" y1="46" x2="' + SP * 2 + '" y2="356" stroke="' + F.rot + '" stroke-width="1.8" stroke-dasharray="6 4"/>';
      // Pflanzenhöhe
      ZONEN.forEach(function (z, i) {
        s += '<text x="' + mitte(i) + '" y="222" font-size="11" text-anchor="middle" fill="' + F.tinte + '">' + W.esc(z.hoehe[0]) + '</text>';
        s += '<text x="' + mitte(i) + '" y="235" font-size="11" text-anchor="middle" fill="' + F.tinte + '">' + W.esc(z.hoehe[1]) + '</text>';
      });
      // Regenmonate als Säulen (dunkel: sicher, hell: Spanne laut Tabelle)
      var BASIS = 302, PRO = 3.5;
      s += '<text x="4" y="256" font-size="11" font-weight="700" fill="' + F.tinte + '" paint-order="stroke" stroke="#f8f7f2" stroke-width="6">Regenmonate (Regenzeit)</text>';
      s += '<line x1="0" y1="' + BASIS + '" x2="360" y2="' + BASIS + '" stroke="' + F.grau + '" stroke-width="0.8"/>';
      ZONEN.forEach(function (z, i) {
        var x = mitte(i) - 15;
        if (z.monate[0] > 0) s += '<rect x="' + x + '" y="' + (BASIS - z.monate[0] * PRO) + '" width="30" height="' + z.monate[0] * PRO + '" fill="' + F.blau + '"/>';
        if (z.monate[1] > z.monate[0]) s += '<rect x="' + x + '" y="' + (BASIS - z.monate[1] * PRO) + '" width="30" height="' + (z.monate[1] - z.monate[0]) * PRO + '" fill="' + F.hellblau + '" stroke="' + F.blau + '" stroke-width="1"/>';
        s += '<text x="' + mitte(i) + '" y="316" font-size="11" text-anchor="middle" fill="' + F.blau + '">' + W.esc(z.mtext) + '</text>';
      });
      // Jahresniederschlag
      s += '<text x="4" y="336" font-size="11" font-weight="700" fill="' + F.tinte + '" paint-order="stroke" stroke="#f8f7f2" stroke-width="6">Niederschlag im Jahr (mm)</text>';
      ZONEN.forEach(function (z, i) { s += '<text x="' + mitte(i) + '" y="351" font-size="11" text-anchor="middle" fill="' + F.blau + '">' + W.esc(z.n) + '</text>'; });
      return s;
    }
  });
})();
