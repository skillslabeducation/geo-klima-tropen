/* Abbildungen Station 6 (Plantage, Buch S. 64/65): Ölpalme mit Fruchttraube und Frucht im Schnitt,
   Nutzung von Palmöl als „Spinne“ (nach M4, eigener Stil), Folgen der Monokultur als Ursache-Folge-Schema.
   Die Grundzeichnungen enthalten keine Namen der Strukturen. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});
  var F = W.abb.F;

  function r1(x) { return Math.round(x * 10) / 10; }
  function pt(p) { return r1(p[0]) + ',' + r1(p[1]); }

  /* ---------- Ölpalme ---------- */

  function qpt(p0, p1, p2, t) { var u = 1 - t; return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]]; }
  function qtan(p0, p1, p2, t) { return [2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]), 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1])]; }

  /** Ein gefiederter Palmwedel: Mittelrippe als Kurve, Fiederblättchen zu beiden Seiten. */
  function wedel(p0, p1, p2, farbe) {
    var s = '<path d="M' + pt(p0) + ' Q' + pt(p1) + ' ' + pt(p2) + '" fill="none" stroke="' + farbe + '" stroke-width="2.4" stroke-linecap="round"/>';
    for (var i = 3; i <= 19; i++) {
      var t = i / 20;
      var p = qpt(p0, p1, p2, t), d = qtan(p0, p1, p2, t);
      var len = Math.sqrt(d[0] * d[0] + d[1] * d[1]) || 1;
      var ux = d[0] / len, uy = d[1] / len;
      var L = 17 * (1 - t * 0.55);
      [1, -1].forEach(function (sg) {
        var a = sg * 50 * Math.PI / 180;
        var vx = ux * Math.cos(a) - uy * Math.sin(a), vy = ux * Math.sin(a) + uy * Math.cos(a);
        s += '<line x1="' + r1(p[0]) + '" y1="' + r1(p[1]) + '" x2="' + r1(p[0] + vx * L) + '" y2="' + r1(p[1] + vy * L + 3) + '" stroke="' + farbe + '" stroke-width="1.4" stroke-linecap="round"/>';
      });
    }
    return s;
  }

  /** Kleine Fruchttraube am Baum. */
  function traubeKlein(cx, cy) {
    var s = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="11" ry="13" fill="#6e1c10"/>';
    var farben = ['#c0392b', '#e07a2e', '#8e1f12', '#d9541e'];
    var k = 0;
    for (var y = -9; y <= 9; y += 5) {
      for (var x = -8; x <= 8; x += 5) {
        if ((x * x) / 100 + (y * y) / 144 > 1) continue;
        s += '<circle cx="' + (cx + x + (y % 2 ? 1.5 : 0)) + '" cy="' + (cy + y) + '" r="2.6" fill="' + farben[k++ % 4] + '"/>';
      }
    }
    return s;
  }

  /** Große Fruchttraube in der Lupe: viele einzelne Früchte. */
  function traubeGross(cx, cy, uid) {
    var s = '<rect x="' + (cx - 3) + '" y="' + (cy - 46) + '" width="6" height="12" fill="#6b4b2e"/>';
    s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="33" ry="36" fill="#5a160d"/>';
    var reihen = [[-28, 3], [-19, 5], [-10, 6], [-1, 6], [8, 6], [17, 5], [26, 3]];
    reihen.forEach(function (r, ri) {
      var dy = r[0], n = r[1];
      var breite = Math.sqrt(Math.max(0, 1 - (dy * dy) / (36 * 36))) * 33;
      for (var i = 0; i < n; i++) {
        var x = cx - breite + 6 + (n === 1 ? breite - 6 : i * (2 * breite - 12) / (n - 1));
        var y = cy + dy;
        var dreh = ((i + ri) % 3 - 1) * 15;
        s += '<g transform="rotate(' + dreh + ' ' + r1(x) + ' ' + y + ')">' +
          '<ellipse cx="' + r1(x) + '" cy="' + y + '" rx="5.6" ry="7" fill="url(#' + uid + '-frucht)"/>' +
          '<ellipse cx="' + r1(x - 1.5) + '" cy="' + (y - 2.5) + '" rx="1.6" ry="2.2" fill="#ffffff" opacity="0.25"/></g>';
      }
    });
    // Hüllblätter (Stacheln) am Rand
    for (var a = 0; a < 360; a += 30) {
      var rad = a * Math.PI / 180;
      var x0 = cx + Math.cos(rad) * 30, y0 = cy + Math.sin(rad) * 33;
      var x1 = cx + Math.cos(rad) * 41, y1 = cy + Math.sin(rad) * 44;
      s += '<line x1="' + r1(x0) + '" y1="' + r1(y0) + '" x2="' + r1(x1) + '" y2="' + r1(y1) + '" stroke="#6b4b2e" stroke-width="1.5" stroke-linecap="round"/>';
    }
    return s;
  }

  W.abb.registriere('oelpalme', {
    viewBox: '0 0 360 310',
    titel: 'Die Ölpalme mit Fruchttraube und einer Frucht im Schnitt',
    strukturen: {
      wedel: { label: 'Palmwedel (Blatt)', kurz: 'Palmwedel', x: 46, y: 16, tx: 34, ty: 56 },
      stamm: { label: 'Stamm', x: 36, y: 262, tx: 82, ty: 262 },
      traube: { label: 'Fruchttraube (bis zu 50 kg, bis zu 1000 Früchte)', kurz: 'Fruchttraube|bis 50 kg, bis 1000 Früchte', x: 272, y: 134 },
      frucht: { label: 'Frucht (pflaumengroß)', kurz: 'Frucht|pflaumengroß', x: 222, y: 250 },
      fruchtfleisch: { label: 'Fruchtfleisch', x: 258, y: 294, tx: 290, ty: 215 },
      kern: { label: 'Kern', x: 334, y: 262, tx: 303, ty: 207 }
    },
    basis: function (o, uid) {
      var s = '<defs>' +
        '<linearGradient id="' + uid + '-frucht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d0f08"/><stop offset="0.55" stop-color="#a5281a"/><stop offset="1" stop-color="#e8742a"/></linearGradient>' +
        '<linearGradient id="' + uid + '-stamm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b4b2e"/><stop offset="0.5" stop-color="#94704a"/><stop offset="1" stop-color="#6b4b2e"/></linearGradient>' +
        '<clipPath id="' + uid + '-lupe"><circle cx="272" cy="66" r="50"/></clipPath></defs>';
      // Boden
      s += '<path d="M4,300 Q90,292 182,300 L182,306 L4,306 Z" fill="' + F.erde + '" opacity="0.55"/>';
      // Stamm mit Blattansätzen
      s += '<path d="M79,301 L84,118 L97,118 L102,301 Z" fill="url(#' + uid + '-stamm)"/>';
      for (var y = 128; y < 296; y += 11) {
        var w = 6.5 + (y - 118) / 60;
        s += '<path d="M' + r1(90.5 - w) + ',' + y + ' L90.5,' + (y + 6) + ' L' + r1(90.5 + w) + ',' + y + '" fill="none" stroke="#4e3620" stroke-width="1.4"/>';
      }
      // Wedel (hintere zuerst)
      var C = [90, 114];
      var dunkel = '#2a6b40', hell = '#3f8f55';
      s += wedel(C, [55, 112], [22, 168], dunkel);
      s += wedel(C, [128, 116], [160, 170], dunkel);
      s += wedel(C, [44, 66], [8, 108], hell);
      s += wedel(C, [140, 66], [176, 104], hell);
      s += wedel(C, [62, 44], [30, 52], dunkel);
      s += wedel(C, [118, 42], [150, 44], dunkel);
      s += wedel(C, [80, 46], [66, 26], hell);
      s += wedel(C, [100, 46], [114, 24], hell);
      // Fruchttrauben in der Krone
      s += traubeKlein(77, 131) + traubeKlein(105, 133);
      // Lupe: Linien und Kreis
      s += '<line x1="114" y1="126" x2="226" y2="47" stroke="' + F.grau + '" stroke-width="1" stroke-dasharray="4 3"/>';
      s += '<line x1="112" y1="143" x2="236" y2="101" stroke="' + F.grau + '" stroke-width="1" stroke-dasharray="4 3"/>';
      s += '<circle cx="105" cy="133" r="15" fill="none" stroke="' + F.grau + '" stroke-width="1.2"/>';
      s += '<circle cx="272" cy="66" r="50" fill="#f6efe0"/>';
      s += '<g clip-path="url(#' + uid + '-lupe)">' + traubeGross(272, 70, uid) + '</g>';
      s += '<circle cx="272" cy="66" r="50" fill="none" stroke="' + F.linie + '" stroke-width="2"/>';
      // einzelne Frucht
      s += '<ellipse cx="222" cy="206" rx="15" ry="20" fill="url(#' + uid + '-frucht)" stroke="#3d0f08" stroke-width="1"/>';
      s += '<ellipse cx="217" cy="198" rx="3.5" ry="6" fill="#ffffff" opacity="0.25"/>';
      // Frucht im Schnitt
      s += '<text class="abb-text" x="303" y="168" text-anchor="middle" font-size="11" fill="' + F.grau + '">im Schnitt</text>';
      s += '<circle cx="303" cy="206" r="28" fill="#7a1e12"/>';
      s += '<circle cx="303" cy="206" r="25" fill="#f08a24"/>';
      s += '<circle cx="303" cy="206" r="13" fill="#3b2a1e"/>';
      s += '<circle cx="303" cy="206" r="9.5" fill="#f6f1e4"/>';
      return s;
    }
  });

  /* ---------- Nutzung von Palmöl (Spinne, nach M4) ---------- */

  function rund(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="25" fill="#ffffff" stroke="' + F.hell + '" stroke-width="2"/>'; }

  var SYMBOL = {
    biokraftstoff: function (x, y) {
      return '<rect x="' + (x - 13) + '" y="' + (y - 15) + '" width="18" height="30" rx="2" fill="' + F.gruen + '"/>' +
        '<rect x="' + (x - 10) + '" y="' + (y - 11) + '" width="12" height="8" fill="#ffffff"/>' +
        '<rect x="' + (x - 16) + '" y="' + (y + 13) + '" width="24" height="4" fill="' + F.linie + '"/>' +
        '<path d="M' + (x + 5) + ',' + (y - 6) + ' Q' + (x + 15) + ',' + (y - 6) + ' ' + (x + 14) + ',' + (y + 4) + '" fill="none" stroke="' + F.tinte + '" stroke-width="2"/>' +
        '<rect x="' + (x + 11) + '" y="' + (y + 3) + '" width="6" height="8" rx="1" fill="' + F.tinte + '"/>';
    },
    kerzen: function (x, y) {
      var s = '';
      [[-7, -4, 22], [6, -10, 28]].forEach(function (k) {
        var cx = x + k[0], top = y + k[1];
        s += '<rect x="' + (cx - 5) + '" y="' + top + '" width="10" height="' + k[2] + '" rx="1.5" fill="#e29ab4" stroke="#b9607f" stroke-width="1"/>' +
          '<line x1="' + cx + '" y1="' + top + '" x2="' + cx + '" y2="' + (top - 3) + '" stroke="' + F.tinte + '" stroke-width="1.2"/>' +
          '<path d="M' + cx + ',' + (top - 12) + ' Q' + (cx + 4) + ',' + (top - 6) + ' ' + cx + ',' + (top - 3) + ' Q' + (cx - 4) + ',' + (top - 6) + ' ' + cx + ',' + (top - 12) + ' Z" fill="' + F.orange + '"/>';
      });
      return s;
    },
    suesswaren: function (x, y) {
      var s = '<rect x="' + (x - 17) + '" y="' + (y - 11) + '" width="34" height="22" rx="2" fill="#6b3e26"/>';
      for (var i = 1; i < 4; i++) s += '<line x1="' + (x - 17 + i * 8.5) + '" y1="' + (y - 11) + '" x2="' + (x - 17 + i * 8.5) + '" y2="' + (y + 11) + '" stroke="#8a5a3c" stroke-width="1.2"/>';
      s += '<line x1="' + (x - 17) + '" y1="' + y + '" x2="' + (x + 17) + '" y2="' + y + '" stroke="#8a5a3c" stroke-width="1.2"/>';
      s += '<path d="M' + (x + 2) + ',' + (y - 13) + ' L' + (x + 19) + ',' + (y - 13) + ' L' + (x + 19) + ',' + (y + 13) + ' L' + (x + 8) + ',' + (y + 13) + ' L' + (x + 11) + ',' + (y + 4) + ' L' + (x + 5) + ',' + (y - 2) + ' Z" fill="' + F.rot + '"/>';
      return s;
    },
    kosmetik: function (x, y) {
      return '<rect x="' + (x - 18) + '" y="' + (y - 1) + '" width="20" height="13" rx="2" fill="#bcd6ee" stroke="#5d8fc2" stroke-width="1"/>' +
        '<rect x="' + (x - 19) + '" y="' + (y - 7) + '" width="22" height="7" rx="2" fill="#5d8fc2"/>' +
        '<rect x="' + (x + 6) + '" y="' + (y - 3) + '" width="9" height="15" rx="1" fill="' + F.linie + '"/>' +
        '<path d="M' + (x + 7) + ',' + (y - 3) + ' L' + (x + 7) + ',' + (y - 12) + ' L' + (x + 14) + ',' + (y - 15) + ' L' + (x + 14) + ',' + (y - 3) + ' Z" fill="' + F.rot + '"/>';
    },
    backwaren: function (x, y) {
      return '<path d="M' + (x - 19) + ',' + (y + 8) + ' Q' + (x - 20) + ',' + (y - 12) + ' ' + x + ',' + (y - 12) + ' Q' + (x + 20) + ',' + (y - 12) + ' ' + (x + 19) + ',' + (y + 8) + ' Z" fill="' + F.ocker + '" stroke="' + F.erde + '" stroke-width="1.2"/>' +
        [-8, 0, 8].map(function (d) { return '<line x1="' + (x + d - 3) + '" y1="' + (y - 7) + '" x2="' + (x + d + 3) + '" y2="' + (y + 1) + '" stroke="' + F.erde + '" stroke-width="1.5" stroke-linecap="round"/>'; }).join('') +
        '<rect x="' + (x - 21) + '" y="' + (y + 8) + '" width="42" height="4" rx="2" fill="' + F.hell + '"/>';
    },
    margarine: function (x, y) {
      return '<path d="M' + (x - 17) + ',' + (y - 5) + ' L' + (x + 17) + ',' + (y - 5) + ' L' + (x + 14) + ',' + (y + 13) + ' L' + (x - 14) + ',' + (y + 13) + ' Z" fill="#f6dc7a" stroke="' + F.ocker + '" stroke-width="1.2"/>' +
        '<rect x="' + (x - 15.5) + '" y="' + (y + 1) + '" width="31" height="6" fill="' + F.rot + '"/>' +
        '<ellipse cx="' + x + '" cy="' + (y - 6) + '" rx="18" ry="5" fill="#fff4c9" stroke="' + F.ocker + '" stroke-width="1.2"/>';
    },
    seife: function (x, y) {
      return '<rect x="' + (x + 1) + '" y="' + (y - 14) + '" width="17" height="26" rx="1.5" fill="' + F.hellgruen + '" stroke="' + F.gruen + '" stroke-width="1"/>' +
        '<rect x="' + (x + 1) + '" y="' + (y - 6) + '" width="17" height="6" fill="' + F.gruen + '"/>' +
        '<rect x="' + (x - 19) + '" y="' + (y + 2) + '" width="19" height="11" rx="4" fill="#cfe0f2" stroke="#5d8fc2" stroke-width="1"/>' +
        '<circle cx="' + (x - 12) + '" cy="' + (y - 4) + '" r="3.5" fill="none" stroke="#5d8fc2" stroke-width="1"/>' +
        '<circle cx="' + (x - 5) + '" cy="' + (y - 9) + '" r="2.5" fill="none" stroke="#5d8fc2" stroke-width="1"/>' +
        '<circle cx="' + (x - 14) + '" cy="' + (y - 12) + '" r="2" fill="none" stroke="#5d8fc2" stroke-width="1"/>';
    }
  };

  /* Lage der Symbole und Beschriftungen um das Palmöl in der Mitte. */
  var SPINNE = {
    biokraftstoff: { ix: 70, iy: 80, label: 'Biokraftstoff', x: 70, y: 40 },
    kerzen: { ix: 180, iy: 54, label: 'Kerzen', x: 180, y: 15 },
    suesswaren: { ix: 290, iy: 80, label: 'Süßwaren', x: 290, y: 40 },
    kosmetik: { ix: 315, iy: 172, label: 'Kosmetik', x: 315, y: 212 },
    backwaren: { ix: 248, iy: 250, label: 'Backwaren', x: 248, y: 290 },
    margarine: { ix: 112, iy: 250, label: 'Margarine', x: 112, y: 290 },
    seife: { ix: 45, iy: 172, label: 'Seife und Waschmittel', kurz: 'Seife,|Waschmittel', x: 45, y: 214 }
  };
  var MITTE = [180, 158];

  function strukturenSpinne() {
    var st = {};
    Object.keys(SPINNE).forEach(function (k) { var p = SPINNE[k]; st[k] = { label: p.label, kurz: p.kurz, x: p.x, y: p.y }; });
    return st;
  }

  W.abb.registriere('palmoel', {
    viewBox: '0 0 360 306',
    titel: 'Nutzung von Palmöl (nach M4)',
    strukturen: strukturenSpinne(),
    basis: function (o, uid) {
      var s = '';
      var rx = 54, ry = 30;
      Object.keys(SPINNE).forEach(function (k) {
        var p = SPINNE[k];
        var dx = p.ix - MITTE[0], dy = p.iy - MITTE[1];
        var len = Math.sqrt(dx * dx + dy * dy);
        var ux = dx / len, uy = dy / len;
        var t = 1 / Math.sqrt((ux / rx) * (ux / rx) + (uy / ry) * (uy / ry));
        var x0 = MITTE[0] + ux * (t + 3), y0 = MITTE[1] + uy * (t + 3);
        var x1 = p.ix - ux * 30, y1 = p.iy - uy * 30;
        s += '<line x1="' + r1(x0) + '" y1="' + r1(y0) + '" x2="' + r1(x1) + '" y2="' + r1(y1) + '" stroke="' + F.linie + '" stroke-width="1.8" marker-end="url(#' + uid + '-p-tinte)"/>';
      });
      // Mitte: Palmöl
      s += '<ellipse cx="' + MITTE[0] + '" cy="' + MITTE[1] + '" rx="' + rx + '" ry="' + ry + '" fill="#f8e7a8" stroke="' + F.ocker + '" stroke-width="2"/>';
      s += '<text class="abb-titel" x="' + MITTE[0] + '" y="' + (MITTE[1] - 6) + '" text-anchor="middle">Palmöl</text>';
      [[-16, 9], [-6, 11], [4, 9], [14, 11]].forEach(function (f, i) {
        s += '<ellipse cx="' + (MITTE[0] + f[0]) + '" cy="' + (MITTE[1] + f[1]) + '" rx="5" ry="6.5" fill="' + (i % 2 ? '#a5281a' : '#e07a2e') + '" transform="rotate(' + (i % 2 ? 20 : -20) + ' ' + (MITTE[0] + f[0]) + ' ' + (MITTE[1] + f[1]) + ')"/>';
      });
      Object.keys(SPINNE).forEach(function (k) {
        var p = SPINNE[k];
        s += rund(p.ix, p.iy) + SYMBOL[k](p.ix, p.iy);
      });
      return s;
    }
  });

  /* ---------- Folgen der Monokultur (Ursache und Folge) ---------- */

  var KAESTEN = {
    flaeche: { x: 60, y: 6, w: 240, h: 50, rand: F.gruen },
    mineral: { x: 6, y: 90, w: 172, h: 58, rand: F.erde },
    anfaellig: { x: 182, y: 90, w: 172, h: 58, rand: F.rot },
    duenger: { x: 6, y: 178, w: 172, h: 50, rand: F.erde },
    schutz: { x: 182, y: 178, w: 172, h: 50, rand: F.rot },
    grundwasser: { x: 182, y: 256, w: 172, h: 64, rand: F.blau }
  };

  var ICON = {
    flaeche: function (x, y) {
      var s = '';
      [0, 22, 44].forEach(function (d) {
        var cx = x + d;
        s += '<line x1="' + cx + '" y1="' + (y + 12) + '" x2="' + cx + '" y2="' + (y - 2) + '" stroke="#6b4b2e" stroke-width="3"/>';
        [-60, -25, 25, 60].forEach(function (a) {
          var rad = (a - 90) * Math.PI / 180;
          s += '<path d="M' + cx + ',' + (y - 3) + ' Q' + r1(cx + Math.cos(rad) * 7) + ',' + r1(y - 3 + Math.sin(rad) * 9) + ' ' + r1(cx + Math.cos(rad) * 12) + ',' + r1(y - 3 + Math.sin(rad) * 6 + 5) + '" fill="none" stroke="' + F.gruen + '" stroke-width="2" stroke-linecap="round"/>';
        });
      });
      return s + '<line x1="' + (x - 10) + '" y1="' + (y + 13) + '" x2="' + (x + 54) + '" y2="' + (y + 13) + '" stroke="' + F.erde + '" stroke-width="2"/>';
    },
    mineral: function (x, y) {
      var s = '<rect x="' + (x - 16) + '" y="' + (y - 2) + '" width="32" height="16" rx="2" fill="' + F.erde + '" opacity="0.8"/>';
      [[-10, 3, F.gelb], [-2, 9, '#ffffff'], [7, 4, F.hellblau], [11, 10, F.gelb], [-12, 10, F.hellblau]].forEach(function (d) { s += '<circle cx="' + (x + d[0]) + '" cy="' + (y + d[1]) + '" r="1.8" fill="' + d[2] + '"/>'; });
      s += '<line x1="' + x + '" y1="' + (y - 3) + '" x2="' + x + '" y2="' + (y - 16) + '" stroke="' + F.tinte + '" stroke-width="1.6" marker-end="url(#ICONUID-p-tinte)"/>';
      return s;
    },
    anfaellig: function (x, y) {
      var s = '';
      [-6, 0, 6].forEach(function (d) {
        s += '<line x1="' + (x - 9) + '" y1="' + (y + d) + '" x2="' + (x + 9) + '" y2="' + (y + d) + '" stroke="' + F.tinte + '" stroke-width="1.3"/>';
      });
      s += '<ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="7" ry="10" fill="' + F.tinte + '"/>';
      s += '<line x1="' + x + '" y1="' + (y - 8) + '" x2="' + x + '" y2="' + (y + 11) + '" stroke="#5b6b76" stroke-width="1"/>';
      s += '<circle cx="' + x + '" cy="' + (y - 11) + '" r="4" fill="' + F.tinte + '"/>';
      s += '<path d="M' + (x - 2) + ',' + (y - 14) + ' L' + (x - 6) + ',' + (y - 19) + ' M' + (x + 2) + ',' + (y - 14) + ' L' + (x + 6) + ',' + (y - 19) + '" stroke="' + F.tinte + '" stroke-width="1.2" fill="none"/>';
      return s;
    },
    duenger: function (x, y) {
      return '<path d="M' + (x - 12) + ',' + (y - 10) + ' L' + (x + 12) + ',' + (y - 10) + ' L' + (x + 15) + ',' + (y + 14) + ' L' + (x - 15) + ',' + (y + 14) + ' Z" fill="#eef2f4" stroke="' + F.linie + '" stroke-width="1.2"/>' +
        '<path d="M' + (x - 12) + ',' + (y - 10) + ' L' + (x - 9) + ',' + (y - 15) + ' L' + (x + 9) + ',' + (y - 15) + ' L' + (x + 12) + ',' + (y - 10) + '" fill="#dfe5e8" stroke="' + F.linie + '" stroke-width="1.2"/>' +
        '<circle cx="' + (x - 4) + '" cy="' + (y + 2) + '" r="2" fill="' + F.blau + '"/><circle cx="' + (x + 3) + '" cy="' + (y + 5) + '" r="2" fill="' + F.blau + '"/><circle cx="' + x + '" cy="' + (y - 3) + '" r="2" fill="' + F.blau + '"/>';
    },
    schutz: function (x, y) {
      var s = '<rect x="' + (x - 6) + '" y="' + (y - 6) + '" width="13" height="20" rx="2" fill="' + F.orange + '"/>' +
        '<rect x="' + (x - 3) + '" y="' + (y - 12) + '" width="7" height="6" fill="' + F.linie + '"/>' +
        '<path d="M' + (x - 3) + ',' + (y - 11) + ' L' + (x - 9) + ',' + (y - 11) + '" stroke="' + F.linie + '" stroke-width="2"/>';
      [[-13, -14], [-15, -9], [-12, -5], [-17, -12], [-18, -6]].forEach(function (d) { s += '<circle cx="' + (x + d[0]) + '" cy="' + (y + d[1]) + '" r="1.2" fill="' + F.grau + '"/>'; });
      return s;
    },
    grundwasser: function (x, y) {
      var s = '<rect x="' + (x - 17) + '" y="' + (y - 14) + '" width="34" height="14" fill="' + F.erde + '" opacity="0.6"/>' +
        '<rect x="' + (x - 17) + '" y="' + y + '" width="34" height="14" fill="' + F.grundwasser + '"/>';
      s += '<path d="M' + (x - 15) + ',' + (y + 5) + ' q4,-3 8,0 t8,0 t8,0 t8,0" fill="none" stroke="#ffffff" stroke-width="1.2"/>';
      s += '<path d="M' + (x + 2) + ',' + (y - 20) + ' Q' + (x + 6) + ',' + (y - 14) + ' ' + (x + 2) + ',' + (y - 11) + ' Q' + (x - 2) + ',' + (y - 14) + ' ' + (x + 2) + ',' + (y - 20) + ' Z" fill="' + F.orange + '"/>';
      return s;
    }
  };

  W.abb.registriere('monokultur', {
    viewBox: '0 0 360 326',
    titel: 'Folgen der Monokultur: Ursache und Folge',
    strukturen: {
      flaeche: { label: 'Monokultur: dieselbe Pflanzenart auf riesiger Fläche', kurz: 'Monokultur: dieselbe|Pflanzenart auf riesiger Fläche', x: 74, y: 31, a: 'start' },
      mineral: { label: 'Dem Boden werden immer dieselben Mineralstoffe entzogen.', kurz: 'Dem Boden werden|immer dieselben|Mineralstoffe entzogen', x: 20, y: 119, a: 'start' },
      anfaellig: { label: 'Die Pflanzen sind besonders anfällig für Krankheiten und Schädlinge.', kurz: 'Pflanzen sind anfällig|für Krankheiten|und Schädlinge', x: 196, y: 119, a: 'start' },
      duenger: { label: 'Mineraldünger erhöht die Bodenfruchtbarkeit.', kurz: 'Mineraldünger erhöht|die Bodenfruchtbarkeit', x: 20, y: 203, a: 'start' },
      schutz: { label: 'Pflanzenschutzmittel werden eingesetzt.', kurz: 'Pflanzenschutzmittel|werden eingesetzt', x: 196, y: 203, a: 'start' },
      grundwasser: { label: 'Ein Teil kann ins Grundwasser gelangen und andere Gebiete verunreinigen.', kurz: 'Ein Teil kann ins|Grundwasser gelangen|und andere Gebiete|verunreinigen', x: 196, y: 288, a: 'start' }
    },
    basis: function (o, uid) {
      var s = '';
      function pfeil(x0, y0, x1, y1) { return '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x1 + '" y2="' + y1 + '" stroke="' + F.tinte + '" stroke-width="2" marker-end="url(#' + uid + '-p-tinte)"/>'; }
      function wort(x, y) { return '<text class="abb-text" x="' + x + '" y="' + y + '" font-size="11" font-style="italic" fill="' + F.linie + '">deshalb</text>'; }
      s += pfeil(118, 57, 96, 86) + pfeil(242, 57, 266, 86);
      s += pfeil(92, 149, 92, 174) + wort(99, 166);
      s += pfeil(268, 149, 268, 174) + wort(275, 166);
      s += pfeil(268, 229, 268, 252) + '<text class="abb-text" x="275" y="245" font-size="11" font-style="italic" fill="' + F.linie + '">dabei</text>';
      Object.keys(KAESTEN).forEach(function (k) {
        var b = KAESTEN[k];
        s += '<rect x="' + b.x + '" y="' + b.y + '" width="' + b.w + '" height="' + b.h + '" rx="7" fill="#ffffff" stroke="' + b.rand + '" stroke-width="2"/>';
        if (!o.beschriftet) {
          var ix = k === 'flaeche' ? b.x + b.w - 74 : b.x + b.w - 34;
          s += ICON[k](ix, b.y + b.h / 2).replace(/ICONUID/g, uid);
        }
      });
      return s;
    }
  });
})();
