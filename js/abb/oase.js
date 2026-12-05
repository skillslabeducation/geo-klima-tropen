/* Abbildungen Station 5 (Oasen in der Wüste, Buch S. 50/51), eigene Zeichnungen:
   - oasenarten: drei Querschnitte untereinander (nach M2): artesische Brunnenoase, Grundwasseroase, Flussoase.
     Option art: 'artesisch' | 'grundwasser' | 'fluss' zeigt nur einen Querschnitt.
   - ouargla-einwohner: Entwicklung der Einwohnerzahl der Oase Ouargla (nach M6), Zeitachse maßstäblich.
     Option ohneWerte: Zahlen an den Punkten weglassen (zum Ablesen).
   - ouargla-wandel: Ouargla früher und heute (nach M3 bis M5). Option zeit: 'frueher' | 'heute'.
   - oase-tal: eine Oase in einem Wüstental (eigene Zeichnung statt des Buchfotos M1). */
(function () {
  'use strict';
  var W = (window.W = window.W || {});
  var F = W.abb.F;

  var KLEIN = ' font-size="11" fill="' + F.linie + '"';
  var SAND = '#efd9a0', SAND_D = '#e2c47e', FELS_O = '#c9a77a', FELS_U = '#a98a68', LEHM = '#e3cfa6', GRUEN_D = '#2f6b3f';

  function f1(x) { return Math.round(x * 10) / 10; }
  function txt(x, y, s, extra) { return '<text x="' + f1(x) + '" y="' + f1(y) + '"' + (extra || '') + '>' + s + '</text>'; }
  function pfad(pts) { return 'M' + pts.map(function (p) { return f1(p[0]) + ',' + f1(p[1]); }).join(' L'); }

  /* ---------- kleine Bausteine ---------- */

  /** Dattelpalme: Fuß bei (x, y), Höhe h. */
  function palme(x, y, h, mitFruechten) {
    var k = h / 30, tx = x + 2 * k, ty = y - h;
    var s = '<path d="M' + f1(x) + ',' + f1(y) + ' Q' + f1(x - 1.5 * k) + ',' + f1(y - h / 2) + ' ' + f1(tx) + ',' + f1(ty) + '" fill="none" stroke="#8a6a45" stroke-width="' + f1(2.6 * k) + '" stroke-linecap="round"/>';
    [[-150, 12], [-115, 13], [-70, 13], [-30, 12], [-5, 10], [-175, 10]].forEach(function (w) {
      var a = w[0] * Math.PI / 180, L = w[1] * k;
      var ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L + 6 * k;
      var cx = tx + Math.cos(a) * L * 0.5, cy = ty + Math.sin(a) * L * 0.5 - 3 * k;
      s += '<path d="M' + f1(tx) + ',' + f1(ty) + ' Q' + f1(cx) + ',' + f1(cy) + ' ' + f1(ex) + ',' + f1(ey) + '" fill="none" stroke="' + F.gruen + '" stroke-width="' + f1(3 * k) + '" stroke-linecap="round"/>';
    });
    if (mitFruechten) s += '<circle cx="' + f1(tx - 2 * k) + '" cy="' + f1(ty + 3 * k) + '" r="' + f1(2 * k) + '" fill="' + F.orange + '"/><circle cx="' + f1(tx + 2 * k) + '" cy="' + f1(ty + 3.5 * k) + '" r="' + f1(2 * k) + '" fill="' + F.orange + '"/>';
    return s;
  }
  /** Wurzeln einer Palme bis zur Tiefe yw. */
  function wurzeln(x, y, yw) {
    return '<path d="M' + x + ',' + y + ' L' + x + ',' + yw + ' M' + x + ',' + (y + 4) + ' L' + (x - 5) + ',' + (yw - 2) + ' M' + x + ',' + (y + 4) + ' L' + (x + 5) + ',' + (yw - 2) + '" stroke="#8a6a45" stroke-width="1" fill="none"/>';
  }
  /** Flaches Lehmhaus, Unterkante bei y. */
  function haus(x, y, b, h, farbe) {
    var s = '<rect x="' + f1(x) + '" y="' + f1(y - h) + '" width="' + b + '" height="' + h + '" fill="' + (farbe || LEHM) + '" stroke="#9c7f5a" stroke-width="0.8"/>';
    s += '<rect x="' + f1(x + b * 0.4) + '" y="' + f1(y - h * 0.55) + '" width="' + f1(b * 0.2) + '" height="' + f1(h * 0.55) + '" fill="#7a5c3a"/>';
    return s;
  }
  function wolke(x, y, k) {
    k = k || 1;
    return '<g fill="#fff" stroke="#b9c7d2" stroke-width="1"><ellipse cx="' + x + '" cy="' + y + '" rx="' + (16 * k) + '" ry="' + (7 * k) + '"/><circle cx="' + (x - 5 * k) + '" cy="' + (y - 4 * k) + '" r="' + (7 * k) + '"/><circle cx="' + (x + 5 * k) + '" cy="' + (y - 5 * k) + '" r="' + (8 * k) + '"/></g>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (15 * k) + '" ry="' + (6 * k) + '" fill="#fff"/>';
  }
  function regen(x0, y0, x1, y1, n) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var x = x0 + (x1 - x0) * i / Math.max(1, n - 1);
      s += '<line x1="' + f1(x) + '" y1="' + y0 + '" x2="' + f1(x - 4) + '" y2="' + y1 + '" stroke="' + F.blau + '" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.8"/>';
    }
    return s;
  }
  /** Punktmuster für Schichten. */
  function muster(uid) {
    return '<defs>' +
      '<pattern id="' + uid + '-wf" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#9cc6e6"/><circle cx="2" cy="2" r="1.1" fill="#3f7fb8"/><circle cx="5.5" cy="5" r="1" fill="#3f7fb8"/></pattern>' +
      '<pattern id="' + uid + '-ud" width="10" height="6" patternUnits="userSpaceOnUse"><rect width="10" height="6" fill="' + FELS_U + '"/><line x1="0" y1="3" x2="10" y2="3" stroke="#8b6f52" stroke-width="0.9"/></pattern>' +
      '<pattern id="' + uid + '-sd" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="' + SAND_D + '"/><circle cx="2" cy="3" r="0.8" fill="#c9a764"/><circle cx="6" cy="6.5" r="0.8" fill="#c9a764"/></pattern>' +
      '</defs>';
  }

  /* ---------- oasenarten: drei Querschnitte (S. 50, M2) ---------- */

  var OA = { kopf: 26, szene: 96, abstand: 6 };
  OA.h = OA.kopf + OA.szene;
  var ARTEN = ['artesisch', 'grundwasser', 'fluss'];
  function oaTop(i) { return i * (OA.h + OA.abstand); }
  var OA_HOEHE = oaTop(2) + OA.h;

  /* artesische Brunnenoase: Szene-Koordinaten (0 … 96), y0 = Oberkante der Szene */
  function obenA(x) {   // Erdoberfläche
    var p = [[0, 16], [50, 18], [130, 38], [175, 46], [200, 48], [280, 48], [300, 46], [360, 46]];
    for (var i = 1; i < p.length; i++) if (x <= p[i][0]) return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0]);
    return 46;
  }
  function schichtA(x) {   // Oberkante der wasserführenden Schicht
    var p = [[0, 18], [30, 22], [80, 36], [140, 50], [200, 58], [260, 62], [360, 64]];
    for (var i = 1; i < p.length; i++) if (x <= p[i][0]) return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0]);
    return 64;
  }
  var DICKE_A = 14;

  function artesisch(uid, y0) {
    var s = '', xs = [];
    for (var x = 0; x <= 360; x += 10) xs.push(x);
    function Y(v) { return y0 + v; }
    s += '<rect x="0" y="' + y0 + '" width="360" height="' + OA.szene + '" fill="' + F.himmel + '"/>';
    // untere wasserundurchlässige Schicht
    s += '<rect x="0" y="' + Y(30) + '" width="360" height="' + (OA.szene - 30) + '" fill="url(#' + uid + '-ud)"/>';
    // obere Deckschicht (ebenfalls wasserundurchlässig) zwischen Oberfläche und wasserführender Schicht
    s += '<path d="' + pfad(xs.map(function (x) { return [x, Y(obenA(x))]; }).concat(xs.slice().reverse().map(function (x) { return [x, Y(schichtA(x))]; }))) + 'Z" fill="url(#' + uid + '-ud)"/>';
    // dünne Sandschicht oben
    s += '<path d="' + pfad(xs.map(function (x) { return [x, Y(obenA(x))]; }).concat(xs.slice().reverse().map(function (x) { return [x, Y(Math.min(schichtA(x), obenA(x) + 5))]; }))) + 'Z" fill="' + SAND + '"/>';
    // wasserführende Schicht
    s += '<path d="' + pfad(xs.map(function (x) { return [x, Y(schichtA(x))]; }).concat(xs.slice().reverse().map(function (x) { return [x, Y(schichtA(x) + DICKE_A)]; }))) + 'Z" fill="url(#' + uid + '-wf)" stroke="#3f7fb8" stroke-width="0.8"/>';
    s += '<path d="' + pfad(xs.map(function (x) { return [x, Y(obenA(x))]; })) + '" fill="none" stroke="#b08a52" stroke-width="1.2"/>';
    // Regen in der Ferne, sickert in die Schicht ein
    s += wolke(34, Y(8), 1.1) + regen(22, Y(14), 52, Y(19), 5);
    // Wasser fließt in der Schicht und steigt durch Überdruck auf
    [60, 120, 180].forEach(function (x) {
      var ya = Y(schichtA(x) + DICKE_A / 2), yb = Y(schichtA(x + 26) + DICKE_A / 2);
      s += '<line x1="' + x + '" y1="' + f1(ya) + '" x2="' + (x + 22) + '" y2="' + f1(yb) + '" stroke="' + F.blau + '" stroke-width="2" marker-end="url(#' + uid + '-p-blau)"/>';
    });
    var xq = 236, yq0 = Y(schichtA(xq) + 4), yq1 = Y(obenA(xq));
    s += '<rect x="' + (xq - 5) + '" y="' + f1(yq1) + '" width="10" height="' + f1(yq0 - yq1) + '" fill="#5a9bd4" stroke="#24476e" stroke-width="1"/>';
    s += '<line x1="' + xq + '" y1="' + f1(yq0 - 1) + '" x2="' + xq + '" y2="' + f1(yq1 + 5) + '" stroke="#fff" stroke-width="2.2" marker-end="url(#' + uid + '-p-weiss)"/>';
    s += '<path d="M' + (xq - 22) + ',' + f1(yq0 + 6) + ' Q' + (xq - 8) + ',' + f1(yq0 + 6) + ' ' + (xq - 6) + ',' + f1(yq0) + ' M' + (xq + 22) + ',' + f1(yq0 + 8) + ' Q' + (xq + 8) + ',' + f1(yq0 + 8) + ' ' + (xq + 6) + ',' + f1(yq0) + '" fill="none" stroke="' + F.blau + '" stroke-width="2" marker-end="url(#' + uid + '-p-blau)"/>';
    s += '<ellipse cx="' + xq + '" cy="' + f1(yq1 + 1) + '" rx="16" ry="3" fill="#5a9bd4"/>';
    s += '<path d="M' + xq + ',' + f1(yq1) + ' Q' + (xq - 6) + ',' + f1(yq1 - 14) + ' ' + (xq - 11) + ',' + f1(yq1 - 2) + ' M' + xq + ',' + f1(yq1) + ' Q' + (xq + 6) + ',' + f1(yq1 - 14) + ' ' + (xq + 11) + ',' + f1(yq1 - 2) + ' M' + xq + ',' + f1(yq1) + ' L' + xq + ',' + f1(yq1 - 13) + '" fill="none" stroke="#5a9bd4" stroke-width="1.8" stroke-linecap="round"/>';
    // Palmen und Haus
    [[196, 28], [214, 32], [262, 30], [286, 26]].forEach(function (p) { s += palme(p[0], Y(obenA(p[0])), p[1], true); });
    s += haus(312, Y(obenA(312)), 22, 13) + haus(332, Y(obenA(332)), 16, 10);
    return s;
  }

  function grundwasser(uid, y0) {
    var s = '';
    function Y(v) { return y0 + v; }
    var ob = 44, gw = 58, ud = 76;
    s += '<rect x="0" y="' + y0 + '" width="360" height="' + OA.szene + '" fill="' + F.himmel + '"/>';
    // ferne Hügel mit Regen
    s += '<path d="M0,' + Y(ob) + ' L0,' + Y(26) + ' Q20,' + Y(16) + ' 42,' + Y(28) + ' Q56,' + Y(36) + ' 70,' + Y(ob) + ' Z" fill="' + FELS_O + '"/>';
    s += wolke(26, Y(7), 1.0) + regen(16, Y(12), 40, Y(22), 4);
    s += '<rect x="0" y="' + Y(ob) + '" width="360" height="' + (gw - ob) + '" fill="url(#' + uid + '-sd)"/>';
    s += '<rect x="0" y="' + Y(gw) + '" width="360" height="' + (ud - gw) + '" fill="url(#' + uid + '-wf)"/>';
    s += '<line x1="0" x2="360" y1="' + Y(gw) + '" y2="' + Y(gw) + '" stroke="#3f7fb8" stroke-width="1" stroke-dasharray="5 3"/>';
    s += '<rect x="0" y="' + Y(ud) + '" width="360" height="' + (OA.szene - ud) + '" fill="url(#' + uid + '-ud)"/>';
    s += '<path d="M70,' + Y(ob) + ' Q200,' + Y(ob - 4) + ' 300,' + Y(ob) + ' Q330,' + Y(ob - 8) + ' 360,' + Y(ob - 2) + ' L360,' + Y(ob) + ' Z" fill="' + SAND + '"/>';
    s += '<line x1="0" x2="360" y1="' + Y(ob) + '" y2="' + Y(ob) + '" stroke="#b08a52" stroke-width="1.2"/>';
    // Grundwasser fließt aus entfernten Gebieten heran
    s += '<line x1="12" y1="' + Y(67) + '" x2="48" y2="' + Y(67) + '" stroke="' + F.blau + '" stroke-width="2" marker-end="url(#' + uid + '-p-blau)"/>';
    // Palmen mit Wurzeln bis ins Grundwasser
    [[142, 30], [168, 34], [298, 30], [322, 27]].forEach(function (p) { s += wurzeln(p[0], Y(ob), Y(gw + 3)) + palme(p[0], Y(ob), p[1], true); });
    s += haus(80, Y(ob), 26, 15) + haus(108, Y(ob), 18, 11);
    // Brunnen: Schacht bis ins Grundwasser, Gestell mit Seil und Eimer
    var xb = 236;
    s += '<rect x="' + (xb - 8) + '" y="' + Y(ob) + '" width="16" height="' + (gw + 10 - ob) + '" fill="#d9d3c7" stroke="#7b8a95" stroke-width="1.6"/>';
    s += '<rect x="' + (xb - 6) + '" y="' + Y(gw) + '" width="12" height="10" fill="#5a9bd4"/>';
    s += '<rect x="' + (xb - 11) + '" y="' + Y(ob - 6) + '" width="22" height="6" fill="#c8c0b0" stroke="#7b8a95" stroke-width="1"/>';
    s += '<path d="M' + (xb - 10) + ',' + Y(ob - 6) + ' L' + (xb - 10) + ',' + Y(ob - 26) + ' M' + (xb + 10) + ',' + Y(ob - 6) + ' L' + (xb + 10) + ',' + Y(ob - 26) + ' M' + (xb - 13) + ',' + Y(ob - 26) + ' L' + (xb + 13) + ',' + Y(ob - 26) + '" stroke="#7a5c3a" stroke-width="2.2"/>';
    s += '<line x1="' + xb + '" y1="' + Y(ob - 26) + '" x2="' + xb + '" y2="' + Y(gw + 2) + '" stroke="#5c4a36" stroke-width="0.9"/>';
    s += '<rect x="' + (xb - 3) + '" y="' + Y(gw + 1) + '" width="6" height="5" fill="#7a5c3a"/>';
    return s;
  }

  function fluss(uid, y0) {
    var s = '';
    function Y(v) { return y0 + v; }
    var hor = 26;
    s += '<rect x="0" y="' + y0 + '" width="360" height="' + OA.szene + '" fill="' + F.himmel + '"/>';
    // ferne Berge mit Regen, aus denen der Fluss kommt
    s += '<path d="M0,' + Y(hor) + ' L0,' + Y(12) + ' L22,' + Y(4) + ' L44,' + Y(14) + ' L66,' + Y(2) + ' L92,' + Y(16) + ' L112,' + Y(hor) + ' Z" fill="#a9b8c4"/>';
    s += wolke(58, Y(5), 0.9) + regen(48, Y(10), 72, Y(17), 4);
    s += '<rect x="0" y="' + Y(hor) + '" width="360" height="' + (OA.szene - hor) + '" fill="' + SAND + '"/>';
    s += '<path d="M0,' + Y(hor + 2) + ' Q90,' + Y(hor - 3) + ' 200,' + Y(hor + 1) + ' Q290,' + Y(hor - 5) + ' 360,' + Y(hor) + ' L360,' + Y(hor + 6) + ' L0,' + Y(hor + 6) + ' Z" fill="' + SAND_D + '" opacity="0.6"/>';
    // grüne Ufer
    s += '<path d="M54,' + Y(hor + 3) + ' Q70,' + Y(60) + ' 100,' + Y(96) + ' L240,' + Y(96) + ' Q182,' + Y(58) + ' 108,' + Y(hor + 3) + ' Z" fill="#b6d39a"/>';
    // Felder mit Bewässerungsgräben am rechten Ufer
    s += '<path d="M206,' + Y(60) + ' L340,' + Y(58) + ' L352,' + Y(96) + ' L240,' + Y(96) + ' Z" fill="#a9cf86"/>';
    [66, 74, 82, 90].forEach(function (yy, i) { s += '<line x1="' + (214 + i * 7) + '" y1="' + Y(yy) + '" x2="' + (342 + i * 2) + '" y2="' + Y(yy - 1) + '" stroke="' + F.gruen + '" stroke-width="1.6" stroke-dasharray="3 3"/>'; });
    // Fluss
    s += '<path d="M76,' + Y(hor) + ' Q88,' + Y(56) + ' 142,' + Y(96) + ' L206,' + Y(96) + ' Q120,' + Y(54) + ' 86,' + Y(hor) + ' Z" fill="' + F.wasser + '" stroke="#4f8fc0" stroke-width="0.8"/>';
    // Motorpumpe mit Leitung aus dem Fluss und Graben zu den Feldern
    var xp = 214, yp = Y(58);
    s += '<path d="M' + (xp - 4) + ',' + (yp + 3) + ' Q' + (xp - 30) + ',' + (yp + 4) + ' ' + (xp - 54) + ',' + (yp + 16) + '" fill="none" stroke="#4a5a66" stroke-width="2.4"/>';
    s += '<rect x="' + (xp - 6) + '" y="' + (yp - 8) + '" width="18" height="12" rx="1.5" fill="#d6dde2" stroke="#4a5a66" stroke-width="1.4"/>';
    s += '<circle cx="' + (xp + 3) + '" cy="' + (yp - 2) + '" r="3.2" fill="#4a5a66"/><rect x="' + (xp + 8) + '" y="' + (yp - 13) + '" width="3" height="6" fill="#4a5a66"/>';
    s += '<path d="M' + (xp + 12) + ',' + (yp + 1) + ' L' + (xp + 128) + ',' + (yp - 1) + '" stroke="#5a9bd4" stroke-width="3"/>';
    [250, 290, 326].forEach(function (x) { s += '<line x1="' + x + '" y1="' + f1(yp) + '" x2="' + (x + 6) + '" y2="' + Y(94) + '" stroke="#5a9bd4" stroke-width="2"/>'; });
    // Palmen an beiden Ufern
    [[64, Y(40), 18], [74, Y(56), 22], [92, Y(78), 26], [118, Y(42), 18], [140, Y(52), 20], [236, Y(56), 20], [268, Y(54), 20], [300, Y(52), 19], [334, Y(50), 18]].forEach(function (p) { s += palme(p[0], p[1], p[2], false); });
    s += haus(300, Y(38), 18, 10) + haus(320, Y(38), 22, 12);
    return s;
  }

  var OA_STRUKTUREN = (function () {
    var t0 = oaTop(0) + OA.kopf, t1 = oaTop(1) + OA.kopf, t2 = oaTop(2) + OA.kopf;
    return {
      art_artesisch: { label: 'artesische Brunnenoase', x: 180, y: oaTop(0) + 14 },
      art_grundwasser: { label: 'Grundwasseroase', x: 180, y: oaTop(1) + 14 },
      art_fluss: { label: 'Flussoase', x: 180, y: oaTop(2) + 14 },
      wasserfuehrend: { label: 'wasserführende Schicht', x: 118, y: f1(t0 + schichtA(118) + DICKE_A / 2) },
      undurchlaessig: { label: 'wasserundurchlässige Schicht', x: 118, y: f1(t0 + 82) },
      ueberdruck: { label: 'Überdruck drückt das Wasser nach oben', kurz: 'Überdruck', x: 250, y: f1(t0 + 54), a: 'start' },
      grundwasser: { label: 'Grundwasser', x: 196, y: t1 + 67 },
      brunnen: { label: 'Brunnen', x: 262, y: t1 + 26, a: 'start' },
      fluss: { label: 'Fluss', x: 168, y: t2 + 84 },
      motorpumpe: { label: 'Motorpumpe', x: 214, y: t2 + 40 }
    };
  })();

  W.abb.registriere('oasenarten', {
    viewBox: function (o) {
      var i = o && o.art ? ARTEN.indexOf(o.art) : -1;
      return i >= 0 ? '0 ' + oaTop(i) + ' 360 ' + OA.h : '0 0 360 ' + OA_HOEHE;
    },
    titel: function (o) {
      return o && o.art ? 'Querschnitt durch eine Oase' : 'Oasenarten im Querschnitt: artesische Brunnenoase, Grundwasseroase, Flussoase';
    },
    strukturen: OA_STRUKTUREN,
    basis: function (o, uid) {
      var s = muster(uid);
      s += '<rect x="0" y="0" width="360" height="' + OA_HOEHE + '" fill="' + F.papier + '"/>';
      [artesisch, grundwasser, fluss].forEach(function (fn, i) {
        var t = oaTop(i);
        s += '<rect x="0" y="' + t + '" width="360" height="' + OA.kopf + '" fill="#fff"/>';
        s += fn(uid, t + OA.kopf);
        s += '<rect x="0.5" y="' + (t + 0.5) + '" width="359" height="' + (OA.h - 1) + '" fill="none" stroke="#c9d3d9"/>';
      });
      return s;
    }
  });

  /* ---------- ouargla-einwohner: Einwohnerzahl (S. 51, M6) ---------- */

  var EW = [[1977, 42100], [1987, 81700], [1998, 129400], [2008, 133000], [2019, 200000]];
  var D = { x0: 70, x1: 340, y0: 204, y1: 40, j0: 1975, j1: 2021, max: 200000 };
  function dx(j) { return D.x0 + (j - D.j0) / (D.j1 - D.j0) * (D.x1 - D.x0); }
  function dy(v) { return D.y0 - v / D.max * (D.y0 - D.y1); }
  function zahl(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }

  W.abb.registriere('ouargla-einwohner', {
    viewBox: '0 0 360 236',
    titel: 'Entwicklung der Einwohnerzahl der Oase Ouargla 1977 bis 2019',
    strukturen: {
      abschnitt_1: { label: '1977 bis 1987', x: 104, y: 140 },
      abschnitt_2: { label: '1987 bis 1998', x: 166, y: 100 },
      abschnitt_3: { label: '1998 bis 2008', x: 238, y: 72 },
      abschnitt_4: { label: '2008 bis 2019', x: 284, y: 46 }
    },
    basis: function (o) {
      var s = '<rect x="0" y="0" width="360" height="236" fill="#fff"/>';
      s += txt(8, 18, 'Einwohner der Oase Ouargla', ' class="abb-titel"');
      for (var u = 25000; u < D.max; u += 50000) s += '<line x1="' + D.x0 + '" x2="' + D.x1 + '" y1="' + f1(dy(u)) + '" y2="' + f1(dy(u)) + '" stroke="#e6ebee" stroke-width="0.8" stroke-dasharray="3 3"/>';
      for (var v = 0; v <= D.max; v += 50000) {
        var y = dy(v);
        s += '<line x1="' + D.x0 + '" x2="' + D.x1 + '" y1="' + f1(y) + '" y2="' + f1(y) + '" stroke="' + (v ? '#d5dde2' : F.tinte) + '" stroke-width="' + (v ? 0.8 : 1.2) + '"/>';
        s += txt(D.x0 - 6, y + 4, zahl(v), KLEIN + ' text-anchor="end"');
      }
      s += '<line x1="' + D.x0 + '" x2="' + D.x0 + '" y1="' + (D.y1 - 6) + '" y2="' + D.y0 + '" stroke="' + F.tinte + '" stroke-width="1.2"/>';
      EW.forEach(function (p) {
        var x = dx(p[0]);
        s += '<line x1="' + f1(x) + '" x2="' + f1(x) + '" y1="' + D.y0 + '" y2="' + (D.y0 + 4) + '" stroke="' + F.tinte + '"/>';
        s += txt(x, D.y0 + 17, String(p[0]), ' font-size="11" fill="' + F.tinte + '" text-anchor="middle"');
      });
      s += txt(D.x1, D.y0 + 30, 'Jahr', KLEIN + ' text-anchor="end"');
      s += '<polyline points="' + EW.map(function (p) { return f1(dx(p[0])) + ',' + f1(dy(p[1])); }).join(' ') + '" fill="none" stroke="' + F.rot + '" stroke-width="2.4" stroke-linejoin="round"/>';
      EW.forEach(function (p, i) {
        var x = dx(p[0]), y = dy(p[1]);
        s += '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="3.6" fill="#fff" stroke="' + F.rot + '" stroke-width="2"/>';
        if (o.ohneWerte) return;
        var pos = [[6, 15, 'start'], [6, 16, 'start'], [0, 18, 'middle'], [6, 17, 'start'], [-6, -10, 'middle']][i];
        s += txt(x + pos[0], y + pos[1], zahl(p[1]), ' font-size="11.5" font-weight="700" fill="' + F.tinte + '" text-anchor="' + pos[2] + '" paint-order="stroke" stroke="#fff" stroke-width="3"');
      });
      return s;
    }
  });

  /* ---------- ouargla-wandel: früher und heute (S. 51, M3 bis M5) ---------- */

  var OW = { h: 176, abstand: 8 };
  function owTop(i) { return i * (OW.h + OW.abstand); }
  var OW_HOEHE = owTop(1) + OW.h;

  function kamel(x, y, k) {
    k = k || 1;
    function P(px, py) { return f1(x + px * k) + ',' + f1(y + py * k); }
    var s = '<path d="M' + P(0, -9) + ' Q' + P(3, -17) + ' ' + P(8, -12) + ' Q' + P(11, -17) + ' ' + P(15, -11) + ' L' + P(18, -11) + ' L' + P(21, -18) + ' L' + P(25, -18) + ' L' + P(25, -16) + ' L' + P(22, -15) + ' L' + P(19, -7) + ' L' + P(2, -6) + ' Z" fill="#b48a5a"/>';
    s += '<path d="M' + P(3, -7) + ' L' + P(3, 2) + ' M' + P(6, -7) + ' L' + P(7, 2) + ' M' + P(15, -7) + ' L' + P(15, 2) + ' M' + P(18, -7) + ' L' + P(19, 2) + '" stroke="#8a6a45" stroke-width="' + f1(1.5 * k) + '"/>';
    return s;
  }
  function zelt(x, y, b) {
    return '<path d="M' + x + ',' + y + ' L' + (x + b * 0.15) + ',' + (y - b * 0.45) + ' L' + (x + b * 0.85) + ',' + (y - b * 0.45) + ' L' + (x + b) + ',' + y + ' Z" fill="#5c4632"/>' +
      '<path d="M' + (x + b * 0.42) + ',' + y + ' L' + (x + b * 0.5) + ',' + (y - b * 0.3) + ' L' + (x + b * 0.58) + ',' + y + ' Z" fill="#2e2219"/>';
  }
  function stand(x, y) {
    return '<rect x="' + x + '" y="' + (y - 10) + '" width="22" height="10" fill="#c9a77a"/>' +
      '<path d="M' + (x - 2) + ',' + (y - 10) + ' L' + (x + 24) + ',' + (y - 10) + ' L' + (x + 20) + ',' + (y - 17) + ' L' + (x + 2) + ',' + (y - 17) + ' Z" fill="' + F.rot + '"/>' +
      '<path d="M' + (x + 4) + ',' + (y - 17) + ' L' + (x + 3) + ',' + (y - 10) + ' M' + (x + 10) + ',' + (y - 17) + ' L' + (x + 10) + ',' + (y - 10) + ' M' + (x + 17) + ',' + (y - 17) + ' L' + (x + 18) + ',' + (y - 10) + '" stroke="#fff" stroke-width="1.6"/>' +
      '<circle cx="' + (x + 6) + '" cy="' + (y - 3) + '" r="2.4" fill="' + F.orange + '"/><circle cx="' + (x + 12) + '" cy="' + (y - 3) + '" r="2.4" fill="#8a6a45"/>';
  }
  function lkw(x, y) {
    return '<rect x="' + x + '" y="' + (y - 16) + '" width="34" height="14" fill="#e8eef2" stroke="#4a5a66" stroke-width="1.2"/>' +
      '<path d="M' + (x + 34) + ',' + (y - 2) + ' L' + (x + 34) + ',' + (y - 12) + ' L' + (x + 42) + ',' + (y - 12) + ' L' + (x + 46) + ',' + (y - 7) + ' L' + (x + 46) + ',' + (y - 2) + ' Z" fill="' + F.blau + '" stroke="#24476e" stroke-width="1"/>' +
      '<rect x="' + (x + 37) + '" y="' + (y - 11) + '" width="5" height="4" fill="#cfe0f2"/>' +
      '<circle cx="' + (x + 8) + '" cy="' + (y - 1) + '" r="3.4" fill="#2b2b2b"/><circle cx="' + (x + 26) + '" cy="' + (y - 1) + '" r="3.4" fill="#2b2b2b"/><circle cx="' + (x + 40) + '" cy="' + (y - 1) + '" r="3.4" fill="#2b2b2b"/>';
  }
  function bohrturm(x, y, h) {
    return '<path d="M' + (x - 7) + ',' + y + ' L' + x + ',' + (y - h) + ' L' + (x + 7) + ',' + y + ' M' + (x - 5) + ',' + (y - h * 0.3) + ' L' + (x + 5) + ',' + (y - h * 0.3) + ' M' + (x - 3.5) + ',' + (y - h * 0.55) + ' L' + (x + 3.5) + ',' + (y - h * 0.55) + ' M' + (x - 5) + ',' + (y - h * 0.3) + ' L' + (x + 3.5) + ',' + (y - h * 0.55) + '" stroke="#4a5a66" stroke-width="1.4" fill="none"/>';
  }
  function fackel(x, y) {
    return '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y - 26) + '" stroke="#4a5a66" stroke-width="2"/>' +
      '<path d="M' + x + ',' + (y - 26) + ' Q' + (x - 6) + ',' + (y - 33) + ' ' + x + ',' + (y - 42) + ' Q' + (x + 6) + ',' + (y - 33) + ' ' + x + ',' + (y - 26) + ' Z" fill="' + F.orange + '"/>' +
      '<path d="M' + x + ',' + (y - 27) + ' Q' + (x - 2.5) + ',' + (y - 31) + ' ' + x + ',' + (y - 36) + ' Q' + (x + 2.5) + ',' + (y - 31) + ' ' + x + ',' + (y - 27) + ' Z" fill="' + F.gelb + '"/>';
  }
  function halle(x, y, b, h) {
    var s = '<rect x="' + x + '" y="' + (y - h) + '" width="' + b + '" height="' + h + '" fill="#cfd8de" stroke="#6f7f8a" stroke-width="1"/>';
    var n = Math.round(b / 12), w = b / n, d = 'M' + x + ',' + (y - h);
    for (var i = 0; i < n; i++) d += ' L' + f1(x + i * w) + ',' + (y - h - 6) + ' L' + f1(x + (i + 1) * w) + ',' + (y - h);
    s += '<path d="' + d + '" fill="#aab7c0" stroke="#6f7f8a" stroke-width="1"/>';
    s += '<rect x="' + f1(x + b * 0.4) + '" y="' + (y - h * 0.6) + '" width="' + f1(b * 0.2) + '" height="' + f1(h * 0.6) + '" fill="#8795a0"/>';
    return s;
  }
  function hochhaus(x, y, b, h) {
    var s = '<rect x="' + x + '" y="' + (y - h) + '" width="' + b + '" height="' + h + '" fill="#e9e1cf" stroke="#9c8f78" stroke-width="0.9"/>';
    for (var yy = y - h + 4; yy < y - 4; yy += 7) for (var xx = x + 3; xx < x + b - 3; xx += 6) s += '<rect x="' + xx + '" y="' + yy + '" width="3" height="3.5" fill="#8fa9bf"/>';
    return s;
  }

  function frueher(y0) {
    var s = '', hz = y0 + 82;
    s += '<rect x="0" y="' + y0 + '" width="360" height="' + OW.h + '" fill="#fff"/>';
    s += txt(10, y0 + 19, 'früher', ' class="abb-titel"');
    s += '<rect x="0" y="' + (y0 + 26) + '" width="360" height="' + (hz - y0 - 26) + '" fill="' + F.himmel + '"/>';
    s += '<path d="M0,' + hz + ' Q60,' + (hz - 16) + ' 120,' + (hz - 4) + ' Q200,' + (hz - 14) + ' 270,' + (hz - 2) + ' Q320,' + (hz - 12) + ' 360,' + (hz - 4) + ' L360,' + (y0 + OW.h) + ' L0,' + (y0 + OW.h) + ' Z" fill="' + SAND + '"/>';
    // Oase: grüne Fläche, Felder mit Gräben, Palmen, Lehmhäuser
    s += '<ellipse cx="228" cy="' + (y0 + 128) + '" rx="96" ry="36" fill="#b6d39a"/>';
    [[180, 120], [214, 120], [248, 120], [180, 142], [214, 142], [248, 142]].forEach(function (p) {
      s += '<rect x="' + p[0] + '" y="' + (y0 + p[1]) + '" width="30" height="18" fill="#9cc77a" stroke="#6f9a52" stroke-width="0.8"/>';
      for (var k = 0; k < 3; k++) s += '<line x1="' + (p[0] + 4) + '" x2="' + (p[0] + 26) + '" y1="' + (y0 + p[1] + 4 + k * 5) + '" y2="' + (y0 + p[1] + 4 + k * 5) + '" stroke="' + F.gruen + '" stroke-width="1.4" stroke-dasharray="2 2"/>';
    });
    s += '<path d="M177,' + (y0 + 139) + ' L281,' + (y0 + 139) + ' M211,' + (y0 + 116) + ' L211,' + (y0 + 162) + ' M245,' + (y0 + 116) + ' L245,' + (y0 + 162) + '" stroke="#5a9bd4" stroke-width="2"/>';
    s += '<rect x="207" y="' + (y0 + 135) + '" width="8" height="8" fill="#7a5c3a"/>';   // Verteiler (Wasserwächter)
    [[150, 120, 34], [166, 112, 30], [290, 118, 32], [306, 128, 30], [196, 112, 26], [262, 112, 28]].forEach(function (p) { s += palme(p[0], y0 + p[1], p[2], true); });
    s += haus(296, y0 + 104, 24, 14) + haus(322, y0 + 106, 20, 12) + haus(312, y0 + 116, 22, 11);
    // Handelsplatz mit Ständen
    s += stand(98, y0 + 146) + stand(124, y0 + 152);
    // Nomaden mit Zelten
    s += zelt(30, y0 + 132, 30) + zelt(64, y0 + 140, 26);
    // Karawane auf den Dünen
    s += kamel(8, y0 + 98, 1) + kamel(36, y0 + 94, 1) + kamel(64, y0 + 93, 1) + kamel(92, y0 + 95, 1);
    return s;
  }

  function heute(y0) {
    var s = '', hz = y0 + 72;
    s += '<rect x="0" y="' + y0 + '" width="360" height="' + OW.h + '" fill="#fff"/>';
    s += txt(10, y0 + 19, 'heute', ' class="abb-titel"');
    s += '<rect x="0" y="' + (y0 + 26) + '" width="360" height="' + (hz - y0 - 26) + '" fill="' + F.himmel + '"/>';
    s += '<rect x="0" y="' + hz + '" width="360" height="' + (y0 + OW.h - hz) + '" fill="' + SAND + '"/>';
    // Erdöl- und Erdgasfelder in der Ferne
    s += bohrturm(300, hz, 30) + bohrturm(326, hz, 24) + fackel(346, hz);
    // Stadt mit höheren Häusern
    s += hochhaus(14, hz, 22, 34) + hochhaus(40, hz, 18, 26) + hochhaus(62, hz, 26, 40) + hochhaus(92, hz, 20, 28);
    // Gewerbegebiet
    s += halle(176, hz, 48, 18) + halle(228, hz, 36, 14);
    // Hotel mit Swimmingpool
    s += '<rect x="20" y="' + (y0 + 94) + '" width="62" height="28" fill="#f4efe4" stroke="#9c8f78" stroke-width="0.9"/>';
    for (var i = 0; i < 6; i++) s += '<rect x="' + (25 + i * 9.5) + '" y="' + (y0 + 100) + '" width="5" height="6" fill="#8fa9bf"/><rect x="' + (25 + i * 9.5) + '" y="' + (y0 + 111) + '" width="5" height="6" fill="#8fa9bf"/>';
    s += '<rect x="22" y="' + (y0 + 128) + '" width="58" height="16" rx="3" fill="#56b4e9" stroke="#e9f4fb" stroke-width="2"/>';
    s += '<path d="M86,' + (y0 + 134) + ' L96,' + (y0 + 128) + ' L106,' + (y0 + 134) + ' Z M96,' + (y0 + 134) + ' L96,' + (y0 + 144) + '" fill="' + F.orange + '" stroke="#8a6a45" stroke-width="1"/>';
    s += palme(110, y0 + 136, 24, false);
    // Dattelpalmen in Reihen für den Export
    s += '<rect x="128" y="' + (y0 + 96) + '" width="116" height="46" fill="#b6d39a"/>';
    [[140, 104], [162, 104], [184, 104], [206, 104], [228, 104], [140, 122], [162, 122], [184, 122], [206, 122], [228, 122], [140, 140], [162, 140], [184, 140], [206, 140], [228, 140]].forEach(function (p) {
      s += palme(p[0], y0 + p[1], 16, true);
    });
    // Pumpstation mit Leitung zu den Feldern
    s += '<rect x="268" y="' + (y0 + 102) + '" width="40" height="24" fill="#dfe5e9" stroke="#4a5a66" stroke-width="1.2"/>';
    s += '<rect x="314" y="' + (y0 + 92) + '" width="18" height="34" rx="3" fill="#c5d0d8" stroke="#4a5a66" stroke-width="1.2"/>';
    s += '<path d="M268,' + (y0 + 120) + ' L248,' + (y0 + 120) + ' M308,' + (y0 + 112) + ' L314,' + (y0 + 112) + '" stroke="#5a9bd4" stroke-width="3"/>';
    s += '<circle cx="288" cy="' + (y0 + 114) + '" r="5" fill="#5a9bd4" stroke="#4a5a66" stroke-width="1"/>';
    // Asphaltstraße mit Lkw
    s += '<rect x="0" y="' + (y0 + 150) + '" width="360" height="20" fill="#5d6670"/>';
    s += '<line x1="0" x2="360" y1="' + (y0 + 160) + '" y2="' + (y0 + 160) + '" stroke="#f4f4f4" stroke-width="1.6" stroke-dasharray="10 8"/>';
    s += lkw(196, y0 + 166);
    return s;
  }

  var OW_STRUKTUREN = (function () {
    var a = owTop(0), b = owTop(1);
    return {
      karawane: { label: 'Karawane', x: 52, y: a + 62 },
      nomaden: { label: 'Nomaden', x: 48, y: a + 158 },
      handelsplatz: { label: 'Handelsplatz', x: 124, y: a + 166 },
      felder: { label: 'Anbau von Gemüse und Getreide', kurz: 'Gemüse und|Getreide', x: 230, y: a + 164 },
      verteilung: { label: 'sparsame Wasserverteilung', kurz: 'Wasser-|verteilung', x: 176, y: a + 100, tx: 211, ty: a + 139 },
      erdoel: { label: 'Erdöl- und Erdgasfelder', kurz: 'Erdöl und|Erdgas', x: 318, y: b + 38 },
      gewerbegebiet: { label: 'Gewerbegebiet', x: 212, y: b + 44 },
      hotel: { label: 'Hotel mit Swimmingpool', kurz: 'Hotel mit|Pool', x: 52, y: b + 110 },
      datteln: { label: 'Dattelpalmen für den Export', kurz: 'Datteln für|den Export', x: 186, y: b + 118 },
      pumpstation: { label: 'Pumpstation', x: 300, y: b + 140 },
      strasse: { label: 'Asphaltstraße mit Lkw', kurz: 'Asphaltstraße', x: 110, y: b + 161 }
    };
  })();

  W.abb.registriere('ouargla-wandel', {
    viewBox: function (o) {
      return o && o.zeit === 'frueher' ? '0 0 360 ' + OW.h : o && o.zeit === 'heute' ? '0 ' + owTop(1) + ' 360 ' + OW.h : '0 0 360 ' + OW_HOEHE;
    },
    titel: function (o) {
      return o && o.zeit === 'frueher' ? 'Die Oase Ouargla früher (Zeichnung)' : o && o.zeit === 'heute' ? 'Die Oase Ouargla heute (Zeichnung)' : 'Die Oase Ouargla früher und heute (Zeichnung)';
    },
    strukturen: OW_STRUKTUREN,
    basis: function (o) { return frueher(owTop(0)) + heute(owTop(1)); }
  });

  /* ---------- oase-tal: eine Oase in einem Wüstental (statt Foto M1) ---------- */

  W.abb.registriere('oase-tal', {
    viewBox: '0 0 360 210',
    titel: 'Eine Oase in einem Tal der Sahara (Zeichnung)',
    strukturen: {},
    basis: function (o, uid) {
      var s = '<defs><linearGradient id="' + uid + '-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd8ee"/><stop offset="1" stop-color="#eef5fa"/></linearGradient></defs>';
      s += '<rect x="0" y="0" width="360" height="210" fill="url(#' + uid + '-himmel)"/>';
      // Hochflächen mit Steilhängen links und rechts, flaches Tal dazwischen
      s += '<path d="M0,36 L120,40 L150,58 L160,70 L0,96 Z" fill="' + FELS_O + '"/>';
      s += '<path d="M0,96 L160,70 L178,72 L120,120 L0,150 Z" fill="' + FELS_U + '"/>';
      s += '<path d="M360,30 L228,40 L206,58 L198,70 L360,100 Z" fill="' + FELS_O + '"/>';
      s += '<path d="M360,100 L198,70 L182,72 L250,124 L360,150 Z" fill="' + FELS_U + '"/>';
      s += '<path d="M0,36 L120,40 M360,30 L228,40" stroke="#9c7b55" stroke-width="1.4" fill="none"/>';
      // Talboden
      s += '<path d="M160,70 L198,70 L360,150 L360,210 L0,210 L0,150 Z" fill="' + SAND + '"/>';
      // grüner Streifen entlang des Flusses
      s += '<path d="M168,70 L190,70 Q236,100 262,140 Q290,180 330,210 L40,210 Q80,176 112,140 Q140,104 168,70 Z" fill="#7fae5e"/>';
      // Fluss
      s += '<path d="M176,70 L182,70 Q204,96 196,124 Q186,160 224,210 L176,210 Q150,160 168,124 Q182,96 176,70 Z" fill="' + F.wasser + '" stroke="#4f8fc0" stroke-width="1"/>';
      // Felder
      [[96, 168, 34, 16], [246, 164, 36, 16], [272, 188, 40, 18], [56, 188, 40, 18]].forEach(function (f) {
        s += '<rect x="' + f[0] + '" y="' + f[1] + '" width="' + f[2] + '" height="' + f[3] + '" fill="#a9cf86" stroke="#6f9a52" stroke-width="0.8"/>';
      });
      // Palmen dicht an beiden Ufern
      [[150, 92, 16], [160, 84, 13], [206, 88, 14], [214, 98, 16], [140, 110, 20], [128, 124, 22], [226, 112, 20], [238, 126, 22],
        [112, 150, 26], [252, 148, 26], [96, 172, 28], [146, 160, 26], [216, 166, 26], [268, 170, 28], [150, 200, 30], [210, 204, 30]].forEach(function (p) {
        s += palme(p[0], p[1], p[2], false);
      });
      // Siedlung am Talrand
      s += haus(28, 152, 24, 13, '#e6d6b4') + haus(54, 148, 20, 12, '#e6d6b4') + haus(40, 162, 26, 12, '#e6d6b4') + haus(304, 156, 24, 13, '#e6d6b4') + haus(326, 162, 22, 12, '#e6d6b4');
      return s;
    }
  });
})();
