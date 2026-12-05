/* Karten: Welt mit Klimazonen und Breitenkreisen (Buch S. 22, M2, vereinfacht) und Afrika mit den
   Vegetationszonen der Tropen (Buch S. 24, M2, vereinfacht) bzw. der Gliederung der Tropen (S. 47, M3).
   Küsten nach Natural Earth (gemeinfrei). Zonen sind eigene, vereinfachte Zeichnungen. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});

  var FARBE = {
    meer: '#d7e8f3', land: '#ece7dc', kueste: '#6d7f8c',
    polar: '#f7f9fa', subpolar: '#a8cbc4', gemaessigt: '#8dbb6e', subtropisch: '#f2d16b', tropisch: '#e9896d',
    regenwald: '#2f7a4c', feuchtsavanne: '#8fc06b', trockensavanne: '#c9c97e', dornstrauchsavanne: '#e0d2a6', wueste: '#f4e3a1', hartlaub: '#9aa860', gebirge: '#cdbfae',
    immerfeucht: '#2f7a4c', wechselfeucht: '#a9c97a', trocken: '#f1d98f', aussen: '#dcd8cf'
  };

  /* ---------- Projektion ---------- */
  function welt(lon, lat) { return [(lon + 180) * 2, (90 - lat) * 2]; }
  /** Ausschnitt: { lon0, lon1, lat0 (oben), lat1 (unten), breite } → Figurkoordinaten */
  function ausschnitt(a) {
    var p0 = welt(a.lon0, a.lat0), p1 = welt(a.lon1, a.lat1);
    var s = a.breite / (p1[0] - p0[0]);
    return {
      s: s, x0: p0[0], y0: p0[1], breite: a.breite, hoehe: Math.round((p1[1] - p0[1]) * s),
      p: function (lon, lat) { var q = welt(lon, lat); return [Math.round((q[0] - p0[0]) * s * 10) / 10, Math.round((q[1] - p0[1]) * s * 10) / 10]; },
      transform: 'scale(' + s + ') translate(' + (-p0[0]) + ',' + (-p0[1]) + ')'
    };
  }
  function polyWelt(punkte) { return 'M' + punkte.map(function (q) { var w = welt(q[0], q[1]); return w[0].toFixed(1) + ',' + w[1].toFixed(1); }).join(' L') + 'Z'; }

  /** Band zwischen zwei Grenzlinien (Listen von [Länge, Breite] von West nach Ost). */
  function band(nord, sued) { return polyWelt(nord.concat(sued.slice().reverse())); }
  function linie(lat) { return [[-180, lat], [180, lat]]; }

  /* ---------- Klimazonen (vereinfacht, nicht streng parallel) ---------- */
  var G = {
    n_polar: [[-180, 71], [-140, 70], [-100, 68], [-75, 62], [-60, 60], [-45, 59], [-20, 63], [-10, 72], [10, 76], [40, 72], [80, 73], [120, 72], [150, 70], [180, 69]],
    n_subpolar: [[-180, 61], [-150, 61], [-125, 58], [-100, 56], [-80, 52], [-60, 50], [-40, 52], [-20, 60], [0, 62], [15, 64], [30, 61], [60, 58], [90, 57], [120, 54], [140, 52], [160, 56], [180, 60]],
    n_gemaessigt: [[-180, 40], [-125, 40], [-115, 38], [-100, 37], [-80, 35], [-60, 38], [-10, 43], [0, 43], [10, 44], [25, 42], [40, 41], [60, 40], [80, 38], [100, 36], [120, 33], [140, 35], [180, 35]],
    n_tropen: [[-180, 21], [-110, 22], [-90, 21], [-75, 22], [-20, 20], [0, 19], [20, 19], [35, 20], [50, 21], [70, 23], [90, 24], [110, 22], [180, 21]],
    s_tropen: [[-180, -20], [-75, -18], [-60, -22], [-45, -23], [-20, -20], [10, -17], [30, -19], [45, -21], [115, -21], [130, -20], [150, -22], [180, -20]],
    s_gemaessigt: [[-180, -38], [-75, -38], [-60, -38], [-40, -38], [10, -36], [100, -36], [140, -36.5], [150, -37], [165, -38], [180, -38]],
    s_subpolar: [[-180, -51], [-75, -51], [-60, -50], [180, -51]]
  };
  var KLIMA_FLAECHEN = [
    ['polar', band(linie(90), G.n_polar)],
    ['subpolar', band(G.n_polar, G.n_subpolar)],
    ['gemaessigt', band(G.n_subpolar, G.n_gemaessigt)],
    ['subtropisch', band(G.n_gemaessigt, G.n_tropen)],
    ['tropisch', band(G.n_tropen, G.s_tropen)],
    ['subtropisch', band(G.s_tropen, G.s_gemaessigt)],
    ['gemaessigt', band(G.s_gemaessigt, G.s_subpolar)],
    ['subpolar', band(G.s_subpolar, linie(-60))],
    ['polar', band(linie(-60), linie(-90))],
    ['polar', polyWelt([[-74, 78], [-60, 82], [-30, 84], [-15, 80], [-20, 72], [-40, 64], [-50, 61], [-55, 66], [-70, 76]])]   // Grönland
  ];

  /* ---------- Vegetationszonen Afrika (vereinfacht wie im Atlas) ---------- */
  var VEG_FLAECHEN = [
    ['wueste', polyWelt([[-20, 16.5], [-5, 17], [10, 16], [25, 15.5], [36, 15], [42, 12], [52, 11.5], [64, 20], [64, 36], [36, 34], [10, 33], [-20, 33]])],
    ['hartlaub', polyWelt([[-12, 30.5], [-8, 32], [-2, 34], [5, 35], [10, 33.3], [11.5, 34], [12, 38], [-12, 38]])],
    ['hartlaub', polyWelt([[19, 32.3], [23, 32.2], [23, 33.5], [19, 33.5]])],
    ['hartlaub', polyWelt([[-12, 36], [45, 35], [45, 44], [-12, 44]])],
    ['dornstrauchsavanne', polyWelt([[-20, 13.5], [-5, 13.8], [10, 13], [25, 12.5], [34, 12], [36, 15], [25, 15.5], [10, 16], [-5, 17], [-20, 16.5]])],
    ['dornstrauchsavanne', polyWelt([[38, 2], [41, -2], [42.5, -2], [48, 3], [52, 10], [52, 12.5], [43, 13], [41, 9], [38, 5]])],
    ['trockensavanne', polyWelt([[-20, 10.5], [-5, 10.5], [10, 10], [25, 9], [33, 9], [36, 8], [38, 5], [41, 9], [43, 13], [36, 15], [34, 12], [25, 12.5], [10, 13], [-5, 13.8], [-20, 13.5]])],
    ['feuchtsavanne', polyWelt([[-20, 4], [-10, 4], [0, 3.5], [10, 3.5], [20, 4], [27, 1], [32, 1], [35, 0], [35, 4], [33, 9], [25, 9], [10, 10], [-5, 10.5], [-20, 10.5]])],
    ['trockensavanne', polyWelt([[33, 9], [36, 8], [38, 5], [38, 2], [35, 0], [35, 4]])],
    ['trockensavanne', polyWelt([[29, 1], [32, 2], [35, 0], [38, 2], [41, -2], [40.5, -10], [35, -10], [30, -6], [29, -3]])],
    ['feuchtsavanne', polyWelt([[8, -1], [12, -1.5], [18, -1], [25, -1], [29.5, -2], [30, -6], [35, -10], [42, -10], [42, -12], [33, -13], [22, -12.5], [12, -11], [8, -8]])],
    ['trockensavanne', polyWelt([[8, -11], [12, -11], [22, -12.5], [33, -13], [42, -12], [42, -16], [37, -20], [36, -24], [33, -26], [33, -30], [30, -32], [26, -33], [25, -26], [21, -20], [17, -17], [11, -17]])],
    ['dornstrauchsavanne', polyWelt([[12, -16], [17, -17], [21, -20], [25, -26], [26, -33], [20, -32], [17, -29], [12, -24]])],
    ['wueste', polyWelt([[10, -16], [13, -17], [16, -22], [21, -24], [22, -28], [19, -29], [16, -29], [14, -26], [12, -21]])],
    ['hartlaub', polyWelt([[16, -31.5], [19, -32], [22, -33.5], [26, -33.5], [26, -36], [16, -36]])],
    ['regenwald', polyWelt([[-14, 9], [-11, 9.5], [-8, 8.3], [-5, 7.5], [-2.5, 6.5], [-2.5, 4], [-14, 4]])],
    ['regenwald', polyWelt([[4.5, 5], [6, 6.5], [8.5, 6.8], [10.5, 6], [13, 5], [16, 3.8], [20, 3.6], [25, 3.8], [28, 3], [30, 1], [29.5, -2], [28, -4.5], [24, -5], [18, -4.5], [14, -4.5], [11, -3], [9, -1], [8.5, 3], [6, 4]])],
    ['regenwald', polyWelt([[48.5, -13], [50.5, -15], [49.5, -20], [47.5, -24.5], [47, -23], [48.5, -18], [49, -14]])],
    ['trockensavanne', polyWelt([[43, -12], [48.5, -13], [49, -14], [48.5, -18], [47, -23], [44.5, -25], [43, -22], [44, -16]])],
    ['dornstrauchsavanne', polyWelt([[43, -22], [44.5, -25], [47.5, -24.5], [47, -26], [43, -26]])],
    ['gebirge', polyWelt([[36, 7], [38, 6], [40, 7], [42, 9], [40, 13.5], [38, 14], [36.5, 12], [35.5, 9]])]
  ];

  /* Gliederung der Tropen (S. 46/47): immerfeucht, wechselfeucht, trocken. */
  function gliederung() {
    var out = [];
    VEG_FLAECHEN.forEach(function (f) {
      var art = f[0] === 'regenwald' ? 'immerfeucht' : (f[0] === 'feuchtsavanne' || f[0] === 'trockensavanne' || f[0] === 'dornstrauchsavanne') ? 'wechselfeucht' : f[0] === 'wueste' ? 'trocken' : null;
      out.push([art, f[1]]);
    });
    // Die Tropen reichen nur bis zu den Wendekreisen. Nördlich und südlich davon liegt die subtropische Zone (auch der Rest der Sahara).
    out.push(['aussen', band(linie(50), linie(23.5))]);
    out.push(['aussen', band(linie(-23.5), linie(-50))]);
    return out;
  }

  /* ---------- Orte ---------- */
  var ORTE = {
    hamburg: [10.0, 53.6, 'Hamburg'], paris: [2.35, 48.85, 'Paris'], isfjord: [14.5, 78.2, 'Isfjord (Spitzbergen)'], barrow: [-156.8, 71.3, 'Barrow'],
    in_salah: [2.5, 27.2, 'In Salah'], ouargla: [5.3, 31.95, 'Ouargla'], jaunde: [11.5, 3.87, 'Jaunde'], manaus: [-60.0, -3.1, 'Manaus'],
    kuching: [110.3, 1.55, 'Kuching (Borneo)'], kisangani: [25.2, 0.5, 'Kisangani'], ouagadougou: [-1.5, 12.35, 'Ouagadougou'], bangui: [18.55, 4.4, 'Bangui'],
    algier: [3.05, 36.75, 'Algier'], tahoua: [5.25, 14.9, 'Tahoua']
  };

  /* ---------- gemeinsame Teile ---------- */
  function sw(a, px) { return (px / a.s).toFixed(2); }

  function basisKarte(a, uid, pfad, flaechen, o) {
    var s = '<defs><clipPath id="' + uid + '-land"><path d="' + pfad + '"/></clipPath></defs>';
    s += '<rect x="0" y="0" width="' + a.breite + '" height="' + a.hoehe + '" fill="' + FARBE.meer + '"/>';
    s += '<g transform="' + a.transform + '">';
    s += '<path d="' + pfad + '" fill="' + FARBE.land + '"/>';
    if (flaechen) {
      s += '<g clip-path="url(#' + uid + '-land)">';
      flaechen.forEach(function (f) { if (f[0]) s += '<path d="' + f[1] + '" fill="' + FARBE[f[0]] + '" stroke="' + FARBE[f[0]] + '" stroke-width="' + sw(a, 0.6) + '"/>'; });
      s += '</g>';
    }
    s += '<path d="' + pfad + '" fill="none" stroke="' + FARBE.kueste + '" stroke-width="' + sw(a, 0.7) + '" stroke-linejoin="round"/>';
    s += '</g>';
    return s;
  }

  var LINIEN = [
    ['polarkreis_n', 66.5, 'nördlicher Polarkreis'], ['wendekreis_n', 23.5, 'nördlicher Wendekreis'], ['aequator', 0, 'Äquator'],
    ['wendekreis_s', -23.5, 'südlicher Wendekreis'], ['polarkreis_s', -66.5, 'südlicher Polarkreis']
  ];
  function breitenkreise(a, o) {
    var s = '';
    LINIEN.forEach(function (l) {
      var y = a.p(0, l[1])[1];
      if (y < 0 || y > a.hoehe) return;
      var aeq = l[0] === 'aequator';
      s += '<line x1="0" x2="' + a.breite + '" y1="' + y + '" y2="' + y + '" stroke="' + (aeq ? '#1d2b36' : '#3b4a56') + '" stroke-width="' + (aeq ? 1.3 : 0.9) + '" stroke-dasharray="' + (aeq ? '' : '5 3') + '"/>';
      if (o.linienText) s += '<text x="' + (a.breite - 4) + '" y="' + (y - 3) + '" font-size="9.5" text-anchor="end" fill="#1d2b36" paint-order="stroke" stroke="#fff" stroke-width="2.5">' + l[2] + ' (' + (l[1] === 0 ? '0°' : Math.abs(l[1]).toString().replace('.', ',') + '° ' + (l[1] > 0 ? 'N' : 'S')) + ')</text>';
    });
    return s;
  }
  function ortPunkte(a, o) {
    var s = '';
    (o.orte || []).forEach(function (id) {
      var q = ORTE[id];
      if (!q) return;
      var p = a.p(q[0], q[1]);
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.2" fill="#1d2b36" stroke="#fff" stroke-width="1.2"/>';
      if (o.ortNamen) s += '<text x="' + (p[0] + 5) + '" y="' + (p[1] + 3.5) + '" font-size="10" fill="#1d2b36" paint-order="stroke" stroke="#fff" stroke-width="2.6">' + q[2] + '</text>';
    });
    return s;
  }

  /* ---------- Weltkarte ---------- */
  var AW = ausschnitt({ lon0: -180, lon1: 180, lat0: 86, lat1: -60, breite: 360 });

  function strukturenWelt() {
    var st = {};
    function setze(id, lon, lat, label, kurz, a) { var p = AW.p(lon, lat); st[id] = { label: label, kurz: kurz, x: p[0], y: p[1], a: a }; }
    setze('zone_polar', -40, 70, 'polare Zone');
    setze('zone_subpolar', 95, 64, 'subpolare Zone');
    setze('zone_gemaessigt', 60, 50, 'gemäßigte Zone');
    setze('zone_subtropisch', 20, 28, 'subtropische Zone');
    setze('zone_tropisch', 20, 5, 'tropische Zone');
    setze('zone_subtropisch_s', 135, -27, 'subtropische Zone (Süd)', null, 'end');
    setze('zone_gemaessigt_s', -68, -44, 'gemäßigte Zone (Süd)');
    setze('aequator', -128, 0, 'Äquator', null, 'start');
    setze('wendekreis_n', -160, 23.5, 'nördlicher Wendekreis', null, 'start');
    setze('wendekreis_s', -160, -23.5, 'südlicher Wendekreis', null, 'start');
    setze('polarkreis_n', -128, 66.5, 'nördlicher Polarkreis', null, 'start');
    Object.keys(ORTE).forEach(function (k) { setze('ort_' + k, ORTE[k][0], ORTE[k][1], ORTE[k][2]); });
    return st;
  }

  W.abb.registriere('welt', {
    viewBox: '0 0 360 ' + AW.hoehe,
    titel: 'Weltkarte mit Klimazonen (vereinfacht)',
    strukturen: strukturenWelt(),
    basis: function (o, uid) {
      var s = basisKarte(AW, uid, W.KARTEN.welt, o.zonen === false ? null : KLIMA_FLAECHEN, o);
      if (o.linien !== false) s += breitenkreise(AW, o);
      s += ortPunkte(AW, o);
      return s;
    }
  });

  /* ---------- Afrika ---------- */
  var AA = ausschnitt({ lon0: -20, lon1: 56, lat0: 40, lat1: -36, breite: 360 });

  function strukturenAfrika() {
    var st = {};
    function setze(id, lon, lat, label, kurz, a) { var p = AA.p(lon, lat); st[id] = { label: label, kurz: kurz, x: p[0], y: p[1], a: a }; }
    setze('regenwald', 21, 1, 'tropischer Regenwald');
    setze('feuchtsavanne', 22, 7.2, 'Feuchtsavanne');
    setze('trockensavanne', 14, 11.4, 'Trockensavanne');
    setze('dornstrauchsavanne', 6, 15, 'Dornstrauchsavanne');
    setze('wueste', 13, 24, 'Wüste und Halbwüste');
    setze('hartlaub', 3, 35.6, 'Hartlaubgehölze');
    setze('feuchtsavanne_s', 24, -9, 'Feuchtsavanne (Süd)');
    setze('trockensavanne_s', 29, -16.5, 'Trockensavanne (Süd)');
    setze('dornstrauchsavanne_s', 21, -26, 'Dornstrauchsavanne (Süd)');
    setze('wueste_s', 15.2, -22.5, 'Namib (Wüste)');
    setze('immerfeucht', 21, 1, 'immerfeuchte Tropen');
    setze('wechselfeucht', 14, 10, 'wechselfeuchte Tropen');
    setze('trocken', 13, 22, 'trockene Tropen');
    setze('aequator', 54, 0, 'Äquator', null, 'end');
    setze('wendekreis_n', 54, 23.5, 'nördlicher Wendekreis', null, 'end');
    setze('wendekreis_s', 54, -23.5, 'südlicher Wendekreis', null, 'end');
    ['ouargla', 'in_salah', 'jaunde', 'kisangani', 'ouagadougou', 'bangui', 'algier', 'tahoua'].forEach(function (k) { setze('ort_' + k, ORTE[k][0], ORTE[k][1], ORTE[k][2]); });
    return st;
  }

  W.abb.registriere('afrika', {
    viewBox: '0 0 360 ' + AA.hoehe,
    titel: 'Afrika mit den Vegetationszonen (vereinfacht)',
    strukturen: strukturenAfrika(),
    basis: function (o, uid) {
      var fl = o.zonen === false ? null : o.gliederung ? gliederung() : VEG_FLAECHEN;
      var s = basisKarte(AA, uid, W.KARTEN.afrika, fl, o);
      if (o.linien !== false) s += breitenkreise(AA, o);
      s += ortPunkte(AA, o);
      return s;
    }
  });

  /** Legenden als HTML (für Karten mit Zonen). */
  function legende(art) {
    var h = W.h;
    var eintraege = art === 'klima' ? [['polar', 'polare Zone'], ['subpolar', 'subpolare Zone'], ['gemaessigt', 'gemäßigte Zone'], ['subtropisch', 'subtropische Zone'], ['tropisch', 'tropische Zone']]
      : art === 'gliederung' ? [['immerfeucht', 'immerfeuchte Tropen'], ['wechselfeucht', 'wechselfeuchte Tropen'], ['trocken', 'trockene Tropen'], ['aussen', 'außerhalb der Tropen']]
        : [['regenwald', 'tropischer Regenwald'], ['feuchtsavanne', 'Feuchtsavanne'], ['trockensavanne', 'Trockensavanne'], ['dornstrauchsavanne', 'Dornstrauchsavanne'], ['wueste', 'Wüste und Halbwüste'], ['hartlaub', 'Hartlaubgehölze'], ['gebirge', 'Hochland']];
    return h('ul', { class: 'legende' }, eintraege.map(function (e) {
      return h('li', null, h('span', { class: 'legende__farbe', style: { background: FARBE[e[0]] } }), e[1]);
    }));
  }

  W.karten = { FARBE: FARBE, ORTE: ORTE, welt: welt, ausschnitt: ausschnitt, AW: AW, AA: AA, legende: legende, KLIMA_FLAECHEN: KLIMA_FLAECHEN, VEG_FLAECHEN: VEG_FLAECHEN, basisKarte: basisKarte, breitenkreise: breitenkreise };
})();
