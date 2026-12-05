/* Abbildungen Station 4 (Passatkreislauf und Gliederung der Tropen, Buch S. 46/47), eigene Zeichnungen:
   - zenit: Zenitstand der Sonne über Afrika im Jahreslauf (nach M2). Option monat (1–12): nur ein Bild, größer
     (dann ohne Nummern und Beschriftungen der Strukturen), ohneDatum, ohneSonne.
   - passat: der Passatkreislauf im Schnitt vom nördlichen zum südlichen Wendekreis (nach M3). Option gliederung:
     Namen der Gliederung (immerfeucht, wechselfeucht, trocken) unter dem Boden.
   - regenguertel: Lage des Regengürtels (ITC) über Afrika im Januar und im Juli, vereinfacht.
     Option monat: nur ein Monat, größer. orte: Orte aus W.karten.ORTE. ohneDatum.
   Küsten nach Natural Earth (W.KARTEN.afrika), Afrika ohne Europa und Arabien zugeschnitten. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});
  var F = W.abb.F;
  var K = W.karten;
  var ZONE = K.FARBE;

  var WK = 23.5;   // Wendekreise wie im Buch
  var MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  var TAG21 = [21, 52, 80, 111, 141, 172, 202, 233, 266, 294, 325, 355];   // 21. jedes Monats, im September der 23.
  var KLEIN = ' font-size="11" fill="' + F.linie + '"';

  function f1(x) { return Math.round(x * 10) / 10; }
  function txt(x, y, s, extra) { return '<text x="' + f1(x) + '" y="' + f1(y) + '"' + (extra || '') + '>' + s + '</text>'; }
  function halo(farbe) { return ' paint-order="stroke" stroke="' + (farbe || '#fff') + '" stroke-width="3" stroke-linejoin="round"'; }

  /** Kleinere Pfeilspitzen für dicke Linien: url(#<uid>-k-rot) usw. */
  function spitzen(uid) {
    return '<defs>' + ['rot', 'blau', 'orange', 'tinte'].map(function (k) {
      return '<marker id="' + uid + '-k-' + k + '" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto-start-reverse">' +
        '<path d="M0,0 L10,5 L0,10 z" fill="' + F[k] + '"/></marker>';
    }).join('') + '</defs>';
  }

  /** Breite, über der die Sonne am Tag t des Jahres mittags im Zenit steht (vereinfacht: zwei Sinusbögen,
      21. März und 23. September genau am Äquator, 21. Juni und 21. Dezember genau an den Wendekreisen). */
  function zenitBreite(tag) {
    if (tag >= 80 && tag <= 266) return WK * Math.sin(Math.PI * (tag - 80) / 186);
    var t = tag < 80 ? tag + 365 : tag;
    return -WK * Math.sin(Math.PI * (t - 266) / 179);
  }

  /* ---------- Afrika als Umriss ---------- */

  /* Festland und Madagaskar aus der Afrikakarte; Europa und Arabien schneidet ein Polygon ab. */
  var AFRIKA = (function () {
    var teile = W.KARTEN.afrika.split(/(?=M)/);
    return teile.filter(function (t) {
      var z = t.match(/-?\d+(\.\d+)?/g).map(Number), xs = [], ys = [];
      for (var i = 0; i < z.length; i += 2) { xs.push(z[i] / 2 - 180); ys.push(90 - z[i + 1] / 2); }
      var lon0 = Math.min.apply(null, xs), lon1 = Math.max.apply(null, xs), lat1 = Math.max.apply(null, ys);
      return (xs.length > 200) || (lon0 > 42 && lon1 < 51 && lat1 < -11);
    }).join('');
  })();
  var SCHNITT = (function () {
    var p = [[-25, 35.9], [-5.5, 35.92], [-4.5, 36.0], [0, 36.3], [5, 37.2], [10, 37.6], [11.5, 37.6], [12, 34], [25, 34], [32.2, 31.8],
      [32.4, 30.5], [32.6, 29.9], [33.3, 28.6], [34.0, 27.6], [35.3, 25.5], [37.0, 22.5], [38.6, 19.5], [40.5, 16.5], [42.8, 13.6],
      [43.35, 12.55], [45.0, 11.9], [48.0, 11.9], [51.5, 12.3], [60, 12.3], [60, -40], [-25, -40]];
    return 'M' + p.map(function (q) { var w = K.welt(q[0], q[1]); return w[0].toFixed(1) + ',' + w[1].toFixed(1); }).join(' L') + 'Z';
  })();

  /** Defs für den Afrika-Zuschnitt (einmal je Abbildung). */
  function afrikaDefs(uid) {
    return '<defs><clipPath id="' + uid + '-afr"><path d="' + SCHNITT + '"/></clipPath>' +
      '<clipPath id="' + uid + '-land"><path d="' + AFRIKA + '"/></clipPath></defs>';
  }

  /** Ausschnitt (lon −18 bis 52, lat 37,5 bis −35) mit Maßstab s (px je Grad), oben links bei (x0, y0). */
  function rahmen(x0, y0, s) {
    var lon0 = -18, lat0 = 37.5;
    return {
      s: s, x0: x0, y0: y0,
      x: function (lon) { return x0 + (lon - lon0) * s; },
      y: function (lat) { return y0 + (lat0 - lat) * s; },
      breite: 70 * s, hoehe: 72.5 * s,
      transform: 'translate(' + f1(x0) + ',' + f1(y0) + ') scale(' + (s / 2) + ') translate(' + (-(lon0 + 180) * 2) + ',' + (-(90 - lat0) * 2) + ')'
    };
  }

  /** Afrika im Rahmen r. innen: SVG in Weltkoordinaten, das auf Afrika zugeschnitten wird (z. B. der Regengürtel). */
  function afrika(uid, r, fill, innen) {
    var sw = (0.8 / (r.s / 2)).toFixed(2);
    var s = '<g transform="' + r.transform + '"><g clip-path="url(#' + uid + '-afr)">';
    s += '<path d="' + AFRIKA + '" fill="' + fill + '"/>';
    if (innen) s += '<g clip-path="url(#' + uid + '-land)">' + innen + '</g>';
    s += '<path d="' + AFRIKA + '" fill="none" stroke="#6d7f8c" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    return s + '</g></g>';
  }

  /** Sonne mit Strahlen. */
  function sonne(x, y, r) {
    var s = '<g>';
    for (var i = 0; i < 8; i++) {
      var w = i * Math.PI / 4;
      s += '<line x1="' + f1(x + Math.cos(w) * r * 1.35) + '" y1="' + f1(y + Math.sin(w) * r * 1.35) + '" x2="' + f1(x + Math.cos(w) * r * 1.9) + '" y2="' + f1(y + Math.sin(w) * r * 1.9) + '" stroke="' + F.orange + '" stroke-width="' + f1(Math.max(1.2, r / 4)) + '" stroke-linecap="round"/>';
    }
    s += '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + r + '" fill="' + F.gelb + '" stroke="' + F.orange + '" stroke-width="' + f1(Math.max(1, r / 5)) + '"/>';
    s += '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r * 0.4) + '" fill="' + F.rot + '" opacity="0.75"/>';
    return s + '</g>';
  }

  /* ---------- zenit: der Zenitstand im Jahreslauf (S. 46, M2) ---------- */

  var Z = { ml: 50, mr: 24, oben: 36, s: 1.1 };
  Z.pw = (360 - Z.ml - Z.mr) / 4;
  var Z_DATEN = [['maerz', '21. März', '21.|März'], ['juni', '21. Juni', '21.|Juni'], ['september', '23. September', '23.|September'], ['dezember', '21. Dezember', '21.|Dezember']];
  function zPanel(i) { return rahmen(Z.ml + i * Z.pw + (Z.pw - 70 * Z.s) / 2, Z.oben, Z.s); }
  var ZR0 = zPanel(0);
  function zy(lat) { return ZR0.y(lat); }
  function zSonnenX(i) { return zPanel(i).x(17); }
  var Z_HOEHE = Math.round(ZR0.y(-35) + 28);

  var ZENIT_STRUKTUREN = {};
  Z_DATEN.forEach(function (d, i) { ZENIT_STRUKTUREN[d[0]] = { label: d[1], kurz: d[2], x: f1(Z.ml + (i + 0.5) * Z.pw), y: 17 }; });

  /* Einzelbild (Option monat) liegt unterhalb der Reihe; der viewBox zeigt dann nur diesen Bereich,
     Nummern und Namen der Strukturen bleiben außerhalb. */
  var ZE = { y0: 200, s: 2.55, h: 236 };

  function zenitReihe(o, uid) {
    var s = '';
    var x0 = 6, x1 = 360 - Z.mr + 2;
    var yN = zy(WK), y0 = zy(0), yS = zy(-WK);
    Z_DATEN.forEach(function (d, i) { s += afrika(uid, zPanel(i), '#ece2c4'); });
    s += '<line x1="' + x0 + '" x2="' + x1 + '" y1="' + f1(yN) + '" y2="' + f1(yN) + '" stroke="' + F.linie + '" stroke-width="1" stroke-dasharray="5 3"/>';
    s += '<line x1="' + x0 + '" x2="' + x1 + '" y1="' + f1(y0) + '" y2="' + f1(y0) + '" stroke="' + F.tinte + '" stroke-width="1.3"/>';
    s += '<line x1="' + x0 + '" x2="' + x1 + '" y1="' + f1(yS) + '" y2="' + f1(yS) + '" stroke="' + F.linie + '" stroke-width="1" stroke-dasharray="5 3"/>';
    s += txt(4, yN - 3, '23,5° N', KLEIN + halo());
    s += txt(4, y0 - 3, '0°', KLEIN + halo());
    s += txt(4, yS - 3, '23,5° S', KLEIN + halo());
    // Wanderung des Zenitstands als Kurve durch die vier Sonnen
    var pts = [], xa = zSonnenX(0);
    for (var x = 30; x <= 333; x += 3) {
      var lat = WK * Math.sin(2 * Math.PI * (x - xa) / (4 * Z.pw));
      pts.push(f1(x) + ',' + f1(zy(lat)));
    }
    s += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + F.rot + '" stroke-width="1.6" opacity="0.85"/>';
    if (!o.ohneSonne) Z_DATEN.forEach(function (d, i) { s += sonne(zSonnenX(i), zy([0, WK, 0, -WK][i]), 4.6); });
    // Tropen-Klammer rechts, Schrift senkrecht
    var xk = 360 - Z.mr + 9;
    s += '<line x1="' + xk + '" x2="' + xk + '" y1="' + f1(yN + 1) + '" y2="' + f1(yS - 1) + '" stroke="' + F.tinte + '" stroke-width="1.3" marker-start="url(#' + uid + '-p-tinte)" marker-end="url(#' + uid + '-p-tinte)"/>';
    s += txt(0, 0, 'Tropen', ' font-size="11" font-weight="700" fill="' + F.tinte + '" text-anchor="middle" transform="translate(' + (xk + 9) + ',' + f1(y0) + ') rotate(90)"');
    // Legende
    var yl = Z_HOEHE - 8;
    s += '<line x1="8" x2="30" y1="' + (yl - 4) + '" y2="' + (yl - 4) + '" stroke="' + F.rot + '" stroke-width="1.6"/>';
    s += txt(36, yl, 'Wanderung des Zenitstands', KLEIN);
    s += sonne(214, yl - 4, 4.6);
    s += txt(228, yl, 'Sonne im Zenit', KLEIN);
    return s;
  }

  function zenitEinzel(o, uid) {
    var m = Math.max(1, Math.min(12, Math.round(o.monat))) - 1;
    var fest = { 2: 0, 5: WK, 8: 0, 11: -WK };
    var lat = m in fest ? fest[m] : zenitBreite(TAG21[m]);
    var r = rahmen(20, ZE.y0 + 34, ZE.s);
    var s = '<rect x="0" y="' + ZE.y0 + '" width="360" height="' + ZE.h + '" fill="#fff"/>';
    s += '<rect x="0" y="' + f1(r.y(WK)) + '" width="360" height="' + f1(r.y(-WK) - r.y(WK)) + '" fill="' + ZONE.tropisch + '" opacity="0.16"/>';
    s += afrika(uid, r, '#ece2c4');
    [[WK, 'nördlicher Wendekreis', '23,5° N'], [0, 'Äquator', '0°'], [-WK, 'südlicher Wendekreis', '23,5° S']].forEach(function (l) {
      var y = r.y(l[0]);
      s += '<line x1="0" x2="360" y1="' + f1(y) + '" y2="' + f1(y) + '" stroke="' + (l[0] ? F.linie : F.tinte) + '" stroke-width="' + (l[0] ? 1 : 1.4) + '"' + (l[0] ? ' stroke-dasharray="6 3"' : '') + '/>';
      s += txt(354, y - 4, l[1], KLEIN + ' text-anchor="end"' + halo());
      s += txt(354, y + 13, l[2], KLEIN + ' text-anchor="end"' + halo());
    });
    s += txt(354, r.y(12), 'Tropen', ' class="abb-text abb-fett" text-anchor="end" fill="' + F.rot + '"' + halo());
    if (!o.ohneDatum) s += txt(10, ZE.y0 + 20, (m === 8 ? '23.' : '21.') + ' ' + MONATE[m], ' class="abb-titel"');
    if (!o.ohneSonne) s += sonne(r.x(17), r.y(lat), 8);
    return s;
  }

  W.abb.registriere('zenit', {
    viewBox: function (o) { return o && o.monat ? '0 ' + ZE.y0 + ' 360 ' + ZE.h : '0 0 360 ' + Z_HOEHE; },
    titel: function (o) {
      return o && o.monat && !o.ohneDatum ? 'Zenitstand der Sonne über Afrika am ' + (o.monat === 9 ? '23.' : '21.') + ' ' + MONATE[o.monat - 1]
        : o && o.monat ? 'Zenitstand der Sonne über Afrika an einem Tag im Jahr' : 'Das Wandern des Zenitstands der Sonne über Afrika im Jahreslauf';
    },
    strukturen: ZENIT_STRUKTUREN,
    basis: function (o, uid) {
      return afrikaDefs(uid) + (o.monat ? zenitEinzel(o, uid) : zenitReihe(o, uid));
    }
  });

  /* ---------- passat: der Passatkreislauf im Schnitt (S. 47, M3) ---------- */

  var P = { xn: 50, xa: 180, xs: 310, boden: 246, oben: 50, auf: 30 };   // auf: Abstand der aufsteigenden Luft vom Äquator

  function pfeil(d, farbe, breite, uid) {
    return '<path d="' + d + '" fill="none" stroke="' + F[farbe] + '" stroke-width="' + breite + '" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#' + uid + '-k-' + farbe + ')"/>';
  }

  /** Eine Hälfte des Kreislaufs. sx = −1 (Nordhalbkugel, links) oder +1 (Südhalbkugel, rechts). */
  function zelle(sx, uid) {
    var xa = P.xa + sx * P.auf;                 // aufsteigende Luft
    var xw = sx < 0 ? P.xn : P.xs;              // Wendekreis
    var yo = P.oben, yb = P.boden - 14, r = 18;
    function X(dx) { return f1(xa + sx * dx); }  // dx: Abstand vom Aufstieg Richtung Pol
    var w = Math.abs(xa - xw);
    var s = '';
    s += pfeil('M' + xa + ',' + (P.boden - 6) + ' L' + xa + ',' + (yo + 30), 'rot', 3.4, uid);                                                         // 1 aufsteigen
    s += pfeil('M' + xa + ',' + (yo + 24) + ' Q' + xa + ',' + yo + ' ' + X(r + 6) + ',' + yo + ' L' + X(w - r - 10) + ',' + yo, 'tinte', 2.6, uid);   // 4 polwärts
    s += pfeil('M' + X(w - r - 2) + ',' + yo + ' Q' + xw + ',' + yo + ' ' + xw + ',' + (yo + r + 2) + ' L' + xw + ',' + (yb - r - 10), 'orange', 3.4, uid);   // 5 absinken
    s += pfeil('M' + xw + ',' + (yb - r - 2) + ' Q' + xw + ',' + yb + ' ' + X(w - r - 2) + ',' + yb + ' L' + X(16) + ',' + yb, 'blau', 3.6, uid);        // 6 Passat
    return s;
  }

  function wolke() {
    var amboss = 'M122,86 C122,74 136,64 158,64 L202,64 C224,64 238,74 238,86 C228,92 214,88 204,94 L156,94 C146,88 132,92 122,86 Z';
    var teile = [['p', amboss], ['c', 166, 106, 16], ['c', 194, 106, 16], ['c', 158, 126, 16], ['c', 202, 126, 16], ['c', 180, 118, 21],
      ['c', 164, 144, 13], ['c', 196, 144, 13], ['c', 180, 146, 14], ['r', 152, 86, 56, 60]];
    function form(t, mitRand) {
      var st = mitRand ? ' stroke="#9fb3c1" stroke-width="2.4"' : '';
      if (t[0] === 'p') return '<path d="' + t[1] + '" fill="#fff"' + st + '/>';
      if (t[0] === 'c') return '<circle cx="' + t[1] + '" cy="' + t[2] + '" r="' + t[3] + '" fill="#fff"' + st + '/>';
      return '<rect x="' + t[1] + '" y="' + t[2] + '" width="' + t[3] + '" height="' + t[4] + '" fill="#fff"' + st + '/>';
    }
    return teile.map(function (t) { return form(t, true); }).join('') + teile.map(function (t) { return form(t, false); }).join('');
  }

  function boden(o) {
    var y = P.boden, h = 16, s = '';
    var zonen = [[0, 22, 'land'], [22, 78, 'trocken'], [78, 125, 'wechselfeucht'], [125, 235, 'immerfeucht'], [235, 282, 'wechselfeucht'], [282, 338, 'trocken'], [338, 360, 'land']];
    zonen.forEach(function (z) { s += '<rect x="' + z[0] + '" y="' + y + '" width="' + (z[1] - z[0]) + '" height="' + h + '" fill="' + ZONE[z[2]] + '"/>'; });
    s += '<line x1="0" x2="360" y1="' + y + '" y2="' + y + '" stroke="' + F.erde + '" stroke-width="1.6"/>';
    s += '<rect x="0" y="' + (y + h) + '" width="360" height="4" fill="' + F.erde + '" opacity="0.55"/>';
    // Pflanzen: Bäume am Äquator, Gras in den Savannen, Dünen an den Wendekreisen
    [130, 141, 219, 230].forEach(function (x) {
      s += '<line x1="' + x + '" x2="' + x + '" y1="' + y + '" y2="' + (y - 6) + '" stroke="' + F.erde + '" stroke-width="1.4"/><circle cx="' + x + '" cy="' + (y - 8) + '" r="4.4" fill="' + F.gruen + '"/>';
    });
    [86, 100, 114, 246, 260, 274].forEach(function (x) {
      s += '<path d="M' + (x - 3) + ',' + y + ' L' + (x - 1) + ',' + (y - 6) + ' M' + x + ',' + y + ' L' + x + ',' + (y - 8) + ' M' + (x + 3) + ',' + y + ' L' + (x + 1) + ',' + (y - 6) + '" stroke="' + F.gruen + '" stroke-width="1.2" fill="none"/>';
    });
    [[28, 42], [62, 76], [284, 298], [318, 332]].forEach(function (d) {
      s += '<path d="M' + d[0] + ',' + y + ' Q' + ((d[0] + d[1]) / 2) + ',' + (y - 7) + ' ' + d[1] + ',' + y + 'Z" fill="' + F.ocker + '" opacity="0.7"/>';
    });
    if (o.gliederung) {
      [[48, 'trocken'], [101, 'wechsel-|feucht'], [180, 'immerfeucht'], [259, 'wechsel-|feucht'], [312, 'trocken']].forEach(function (g) {
        g[1].split('|').forEach(function (z, i) { s += txt(g[0], 279 + i * 13, z, ' font-size="11" font-weight="700" fill="' + F.tinte + '" text-anchor="middle"'); });
      });
    }
    var yl = o.gliederung ? 308 : 280;
    s += txt(P.xn, yl, '23,5° N', KLEIN + ' text-anchor="middle"');
    s += txt(P.xa, yl, 'Äquator', KLEIN + ' text-anchor="middle"');
    s += txt(P.xs, yl, '23,5° S', KLEIN + ' text-anchor="middle"');
    s += txt(6, yl, 'N', ' class="abb-text abb-fett"');
    s += txt(354, yl, 'S', ' class="abb-text abb-fett" text-anchor="end"');
    return s;
  }

  W.abb.registriere('passat', {
    viewBox: function (o) { return '0 0 360 ' + (o && o.gliederung ? 316 : 288); },
    titel: 'Der Passatkreislauf (Schnitt vom nördlichen zum südlichen Wendekreis)',
    strukturen: {
      aufsteigen: { label: 'erwärmte Luft steigt auf', kurz: 'Luft|steigt auf', x: 143, y: 196, a: 'end' },
      wolken: { label: 'Wolken bilden sich', kurz: 'Wolken', x: 180, y: 116 },
      niederschlag: { label: 'ergiebige Niederschläge', kurz: 'Niederschlag', x: 180, y: 180 },
      itc: { label: 'innertropische Konvergenzzone (ITC)', kurz: 'ITC', x: 180, y: 216 },
      tief: { label: 'Tiefdruckgebiet (T)', kurz: 'T', x: 180, y: 254 },
      polwaerts: { label: 'Luft strömt in der Höhe polwärts', kurz: 'Luft strömt|polwärts', x: 100, y: 50 },
      polwaerts_s: { label: 'Luft strömt in der Höhe polwärts (Süd)', kurz: 'Luft strömt|polwärts', x: 260, y: 50 },
      absinken: { label: 'Luft sinkt ab und erwärmt sich', kurz: 'Luft|sinkt ab', x: 56, y: 128, a: 'start' },
      absinken_s: { label: 'Luft sinkt ab und erwärmt sich (Süd)', kurz: 'Luft|sinkt ab', x: 304, y: 128, a: 'end' },
      hoch: { label: 'Hochdruckgebiet (H)', kurz: 'H', x: 50, y: 254 },
      hoch_s: { label: 'Hochdruckgebiet (H, Süd)', kurz: 'H', x: 310, y: 254 },
      nordost_passat: { label: 'Nordost-Passat', x: 96, y: 222 },
      suedost_passat: { label: 'Südost-Passat', x: 264, y: 222 }
    },
    basis: function (o, uid) {
      var s = spitzen(uid) + '<defs><linearGradient id="' + uid + '-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9dff0"/><stop offset="1" stop-color="#eef5fa"/></linearGradient></defs>';
      s += '<rect x="0" y="0" width="360" height="' + P.boden + '" fill="url(#' + uid + '-himmel)"/>';
      s += '<rect x="0" y="' + P.boden + '" width="360" height="80" fill="' + F.papier + '"/>';
      [P.xn, P.xs].forEach(function (x) { s += '<line x1="' + x + '" x2="' + x + '" y1="30" y2="' + P.boden + '" stroke="#8aa0b0" stroke-width="0.9" stroke-dasharray="2 4"/>'; });
      s += boden(o);
      s += sonne(P.xa, 19, 8);   // Sonne über dem Äquator: Strahlen steil bis senkrecht
      s += wolke();
      for (var i = 0; i < 6; i++) {   // Niederschlag
        var x = 163 + i * 7;
        s += '<line x1="' + x + '" y1="' + (158 + (i % 2) * 5) + '" x2="' + (x - 5) + '" y2="' + (P.boden - 3) + '" stroke="' + F.blau + '" stroke-width="1.5" stroke-dasharray="7 5" opacity="0.85"/>';
      }
      s += zelle(-1, uid) + zelle(1, uid);
      return s;
    }
  });

  /* ---------- regenguertel: ITC und Regengürtel über Afrika im Januar und Juli (vereinfacht) ---------- */

  /** Mitte des Regengürtels in Grad Breite (vereinfacht): folgt dem Zenitstand mit Verzögerung,
      erreicht die Wendekreise aber nicht. Monat m = 1 … 12. */
  function guertelMitte(m) { return 10 * Math.sin(2 * Math.PI * (m - 4.5) / 12); }
  var GUERTEL_HALB = 10;

  function regenKarte(uid, r, m, o) {
    var mitte = guertelMitte(m), latZ = zenitBreite(TAG21[m - 1]);
    var nord = mitte + GUERTEL_HALB, sued = mitte - GUERTEL_HALB;
    var s = '<rect x="' + f1(r.x0) + '" y="' + f1(r.y0) + '" width="' + f1(r.breite) + '" height="' + f1(r.hoehe) + '" fill="#d7e8f3"/>';
    var y1 = (90 - nord) * 2, y2 = (90 - sued) * 2;   // Regengürtel in Weltkoordinaten, auf Afrika zugeschnitten
    var innen = '<rect x="300" y="' + y1 + '" width="200" height="' + (y2 - y1) + '" fill="#5b8fd0" opacity="0.55"/>' +
      '<rect x="300" y="' + y1 + '" width="200" height="' + (y2 - y1) + '" fill="url(#' + uid + '-regen)"/>';
    s += afrika(uid, r, '#efe4c6', innen);
    [[WK, '23,5° N'], [0, '0°'], [-WK, '23,5° S']].forEach(function (l) {
      var y = r.y(l[0]);
      s += '<line x1="' + f1(r.x0) + '" x2="' + f1(r.x0 + r.breite) + '" y1="' + f1(y) + '" y2="' + f1(y) + '" stroke="' + (l[0] ? F.linie : F.tinte) + '" stroke-width="' + (l[0] ? 0.9 : 1.2) + '"' + (l[0] ? ' stroke-dasharray="5 3"' : '') + '/>';
      s += txt(r.x0 + 3, y - 3, l[1], KLEIN + halo());
    });
    var yI = r.y(mitte);   // ITC in der Mitte des Gürtels
    s += '<line x1="' + f1(r.x(-12)) + '" x2="' + f1(r.x(44)) + '" y1="' + f1(yI) + '" y2="' + f1(yI) + '" stroke="' + F.rot + '" stroke-width="1.6" stroke-dasharray="7 4"/>';
    s += txt(r.x(44) + 3, yI + 4, 'ITC', ' font-size="11" font-weight="700" fill="' + F.rot + '"' + halo());
    // Passate: auf der Nordhalbkugel von Nordosten, auf der Südhalbkugel von Südosten zum Regengürtel
    var d = 5.5;
    [[6, nord + 5.5, 1], [31, nord + 5.5, 1], [30, sued - 6, -1], [20, sued - 13, -1]].forEach(function (p) {
      var lon = p[0], lat = p[1], n = p[2];
      if (lat > 33 || lat < -30) return;
      s += '<line x1="' + f1(r.x(lon + d * 0.8)) + '" y1="' + f1(r.y(lat + n * d * 0.5)) + '" x2="' + f1(r.x(lon - d * 0.8)) + '" y2="' + f1(r.y(lat - n * d * 0.5)) +
        '" stroke="' + F.tinte + '" stroke-width="2.4" marker-end="url(#' + uid + '-k-tinte)"/>';
    });
    s += sonne(r.x(17), r.y(latZ), Math.max(4.6, r.s * 1.8));
    (o.orte || []).forEach(function (id) {
      var q = K.ORTE[id];
      if (!q) return;
      var x = r.x(q[0]), y = r.y(q[1]);
      s += '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="3.4" fill="' + F.tinte + '" stroke="#fff" stroke-width="1.3"/>';
      s += txt(x + 6, y + 4, q[2], ' font-size="11" font-weight="700" fill="' + F.tinte + '"' + halo());
    });
    return s;
  }

  function regenLegende(x, y, uid, schmal) {
    var s = '';
    s += '<rect x="' + x + '" y="' + (y - 10) + '" width="20" height="12" fill="#5b8fd0" opacity="0.55"/><rect x="' + x + '" y="' + (y - 10) + '" width="20" height="12" fill="url(#' + uid + '-regen)"/>';
    s += txt(x + 26, y, 'Regengürtel (ITC)', KLEIN);
    var x2 = schmal ? x : x + 130, y2 = schmal ? y + 24 : y;
    s += '<line x1="' + (x2 + 2) + '" y1="' + (y2 - 4) + '" x2="' + (x2 + 20) + '" y2="' + (y2 - 4) + '" stroke="' + F.tinte + '" stroke-width="2.4" marker-end="url(#' + uid + '-k-tinte)"/>';
    s += txt(x2 + 26, y2, 'Passat', KLEIN);
    var x3 = schmal ? x : x + 196, y3 = schmal ? y + 48 : y;
    s += sonne(x3 + 10, y3 - 4, 4.6);
    s += txt(x3 + 26, y3, 'Sonne im Zenit', KLEIN);
    return s;
  }

  W.abb.registriere('regenguertel', {
    viewBox: function (o) { return o && o.monat ? '0 0 360 252' : '0 0 360 236'; },
    titel: function (o) {
      return o && o.monat && !o.ohneDatum ? 'Regengürtel (ITC) über Afrika im ' + MONATE[o.monat - 1] + ' (vereinfacht)'
        : o && o.monat ? 'Regengürtel (ITC) über Afrika in einem Monat (vereinfacht)' : 'Regengürtel (ITC) über Afrika im Januar und im Juli (vereinfacht)';
    },
    strukturen: {},
    basis: function (o, uid) {
      var s = afrikaDefs(uid) + spitzen(uid);
      s += '<defs><pattern id="' + uid + '-regen" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><line x1="0" y1="0" x2="0" y2="6" stroke="#1f5fae" stroke-width="1.6" opacity="0.6"/></pattern></defs>';
      s += '<rect x="0" y="0" width="360" height="300" fill="#fff"/>';
      if (o.monat) {
        var m = Math.max(1, Math.min(12, Math.round(o.monat)));
        var r = rahmen(6, 28, 3.0);
        if (!o.ohneDatum) s += txt(8, 18, MONATE[m - 1], ' class="abb-titel"');
        s += regenKarte(uid, r, m, o);
        s += regenLegende(226, 60, uid, true);
        return s;
      }
      [[1, 0], [7, 1]].forEach(function (p) {
        var r = rahmen(4 + p[1] * 178, 24, 2.4);
        s += txt(r.x0 + 2, 16, MONATE[p[0] - 1], ' class="abb-titel"');
        s += regenKarte(uid, r, p[0], o);
      });
      s += regenLegende(8, 226, uid, false);
      return s;
    }
  });
})();
