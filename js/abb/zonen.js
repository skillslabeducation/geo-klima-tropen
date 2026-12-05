/* Abbildungen Station 2 (Klimazonen, Buch S. 22):
   einfallswinkel: gleich breite Lichtbündel treffen steil, schräg und flach auf die gekrümmte Erdoberfläche.
   globus: Kugel mit den Klimazonen als Gürtel und den besonderen Breitenkreisen (nach S. 22, M1, stark vereinfacht).
   Küstenlinien des Globus nach Natural Earth (gemeinfrei, W.KARTEN.welt). */
(function () {
  'use strict';
  var W = (window.W = window.W || {});
  var F = W.abb.F;

  function r1(x) { return Math.round(x * 10) / 10; }
  function rad(g) { return g * Math.PI / 180; }

  /* ---------- Einfallswinkel ---------- */

  var E = { cx: 322, cy: 188, r: 145, x0: 40, h: 18 };
  /** Punkt auf der Erdoberfläche (linke Seite) zur Breite (Grad). */
  function eOberflaeche(lat) { return [r1(E.cx - E.r * Math.cos(rad(lat))), r1(E.cy - E.r * Math.sin(rad(lat)))]; }
  /** Breite, auf der ein waagerechter Strahl in Höhe y auftrifft. */
  function eBreite(y) { return Math.asin((E.cy - y) / E.r) * 180 / Math.PI; }
  /* Drei gleich breite Bündel: am Äquator, bei etwa 40° und bei etwa 66° Breite. */
  var BUENDEL = [
    { id: 'steil', mitte: E.cy, farbe: F.rot },
    { id: 'schraeg', mitte: r1(E.cy - E.r * Math.sin(rad(45))), farbe: F.orange },
    { id: 'flach', mitte: r1(E.cy - E.r * Math.sin(rad(66))), farbe: '#e8c44a' }
  ];
  BUENDEL.forEach(function (b) {
    b.oben = b.mitte - E.h / 2; b.unten = b.mitte + E.h / 2;
    b.latOben = eBreite(b.oben); b.latUnten = eBreite(b.unten);
    b.ziel = eOberflaeche((b.latOben + b.latUnten) / 2);
  });
  function bogen(lat0, lat1, n) {
    var pts = [];
    for (var i = 0; i <= n; i++) pts.push(eOberflaeche(lat0 + (lat1 - lat0) * i / n));
    return pts;
  }

  W.abb.registriere('einfallswinkel', {
    viewBox: '0 0 360 356',
    titel: 'Der Einfallswinkel der Sonnenstrahlen: gleich viel Licht auf kleine oder große Fläche',
    strukturen: {
      steil: { label: 'steiler Einfallswinkel: kleine Fläche, starke Erwärmung', kurz: 'steil: kleine Fläche,|starke Erwärmung', x: 160, y: 240, tx: BUENDEL[0].ziel[0] + 2, ty: BUENDEL[0].ziel[1] + 9, a: 'end' },
      schraeg: { label: 'schräger Einfallswinkel: größere Fläche, schwächere Erwärmung', kurz: 'schräg: größere Fläche,|schwächere Erwärmung', x: 182, y: 138, tx: BUENDEL[1].ziel[0] - 2, ty: BUENDEL[1].ziel[1] + 4, a: 'end' },
      flach: { label: 'flacher Einfallswinkel: große Fläche, schwache Erwärmung', kurz: 'flach: große Fläche,|schwache Erwärmung', x: 226, y: 22, tx: BUENDEL[2].ziel[0] + 1, ty: BUENDEL[2].ziel[1] - 3, a: 'end' }
    },
    basis: function (o, uid) {
      var s = '';
      s += '<rect x="0" y="0" width="360" height="356" fill="#f4f7f9"/>';
      // Erde
      s += '<circle cx="' + E.cx + '" cy="' + E.cy + '" r="' + E.r + '" fill="#d7e8f3" stroke="' + F.linie + '" stroke-width="1.5"/>';
      // Äquator und Pole (allgemeine Beschriftung)
      s += '<line x1="' + (E.cx - E.r) + '" y1="' + E.cy + '" x2="360" y2="' + E.cy + '" stroke="' + F.tinte + '" stroke-width="1.4"/>';
      s += '<text class="abb-text" x="356" y="' + (E.cy - 5) + '" text-anchor="end" font-size="12" paint-order="stroke" stroke="#fff" stroke-width="3">Äquator</text>';
      s += '<circle cx="' + E.cx + '" cy="' + (E.cy - E.r) + '" r="2.5" fill="' + F.tinte + '"/>';
      s += '<text class="abb-text" x="' + (E.cx - 6) + '" y="' + (E.cy - E.r - 6) + '" text-anchor="end" font-size="12">Nordpol</text>';
      s += '<circle cx="' + E.cx + '" cy="' + (E.cy + E.r) + '" r="2.5" fill="' + F.tinte + '"/>';
      s += '<text class="abb-text" x="' + (E.cx - 6) + '" y="' + (E.cy + E.r + 14) + '" text-anchor="end" font-size="12">Südpol</text>';
      // Sonne
      s += '<g stroke="' + F.ocker + '" stroke-width="2" stroke-linecap="round">';
      for (var k = 0; k < 8; k++) {
        var w = k * Math.PI / 4;
        s += '<line x1="' + r1(20 + 19 * Math.cos(w)) + '" y1="' + r1(E.cy + 19 * Math.sin(w)) + '" x2="' + r1(20 + 25 * Math.cos(w)) + '" y2="' + r1(E.cy + 25 * Math.sin(w)) + '"/>';
      }
      s += '</g><circle cx="20" cy="' + E.cy + '" r="15" fill="' + F.gelb + '" stroke="' + F.ocker + '" stroke-width="1.5"/>';
      s += '<text class="abb-text" x="20" y="' + (E.cy + 42) + '" text-anchor="middle" font-size="12">Sonne</text>';
      // Lichtbündel, Strahlen und erwärmte Flächen
      BUENDEL.forEach(function (b) {
        var arc = bogen(b.latOben, b.latUnten, 12);
        s += '<path d="M' + E.x0 + ',' + b.oben + ' L' + arc.map(function (p) { return p[0] + ',' + p[1]; }).join(' L') + ' L' + E.x0 + ',' + b.unten + 'Z" fill="' + F.gelb + '" fill-opacity="0.45"/>';
        [b.oben + 2, b.mitte, b.unten - 2].forEach(function (y) {
          var ziel = eOberflaeche(eBreite(y));
          s += '<line x1="' + E.x0 + '" y1="' + y + '" x2="' + r1(ziel[0] - 1.5) + '" y2="' + y + '" stroke="' + F.orange + '" stroke-width="1.4" marker-end="url(#' + uid + '-p-orange)"/>';
        });
        s += '<polyline points="' + arc.map(function (p) { return p[0] + ',' + p[1]; }).join(' ') + '" fill="none" stroke="' + b.farbe + '" stroke-width="6" stroke-linecap="round"/>';
      });
      s += '<text x="8" y="300" font-size="11" fill="' + F.tinte + '">Jedes Lichtbündel ist gleich breit</text>';
      s += '<text x="8" y="314" font-size="11" fill="' + F.tinte + '">und bringt gleich viel Sonnenenergie.</text>';
      return s;
    }
  });

  /* ---------- Globus mit Klimazonen ---------- */

  var G = { cx: 148, cy: 176, r: 112, lon0: -15, lat0: 12 };
  var SIN0 = Math.sin(rad(G.lat0)), COS0 = Math.cos(rad(G.lat0));
  /** Orthographische Projektion. Ergebnis [x, y, sichtbar]. */
  function proj(lat, lon) {
    var f = rad(lat), l = rad(lon - G.lon0);
    var x = G.r * Math.cos(f) * Math.sin(l);
    var y = G.r * (COS0 * Math.sin(f) - SIN0 * Math.cos(f) * Math.cos(l));
    var v = SIN0 * Math.sin(f) + COS0 * Math.cos(f) * Math.cos(l);
    return [r1(G.cx + x), r1(G.cy - y), v];
  }
  /** Sichtbarer Bereich eines Breitenkreises: Länge relativ zur Mitte von -lmax bis +lmax (Grad). null = ganz verdeckt. */
  function sichtbarBis(lat) {
    var c = -Math.tan(rad(G.lat0)) * Math.tan(rad(lat));
    if (c <= -1) return 180;
    if (c >= 1) return null;
    return Math.acos(c) * 180 / Math.PI;
  }
  function kreisPunkte(lat, lmax, n) {
    var pts = [];
    for (var i = 0; i <= n; i++) pts.push(proj(lat, G.lon0 - lmax + 2 * lmax * i / n));
    return pts;
  }
  /** Sichtbare Kappe nördlich einer Breite als Pfad (Breitenkreis vorn, oben am Rand zurück). */
  function kappe(lat) {
    var lmax = sichtbarBis(lat);
    if (lmax == null) return 'M' + (G.cx - G.r) + ',' + G.cy + ' A' + G.r + ',' + G.r + ' 0 1,1 ' + (G.cx + G.r) + ',' + G.cy + ' A' + G.r + ',' + G.r + ' 0 1,1 ' + (G.cx - G.r) + ',' + G.cy + 'Z';
    var pts = kreisPunkte(lat, lmax, 72);
    var d = 'M' + pts.map(function (p) { return p[0] + ',' + p[1]; }).join(' L');
    if (lmax < 180) {
      var a = pts[pts.length - 1], b = pts[0];
      var t0 = Math.atan2(G.cy - a[1], a[0] - G.cx), t1 = Math.atan2(G.cy - b[1], b[0] - G.cx);
      if (t1 < t0) t1 += 2 * Math.PI;
      for (var i = 1; i < 40; i++) {
        var t = t0 + (t1 - t0) * i / 40;
        d += ' L' + r1(G.cx + G.r * Math.cos(t)) + ',' + r1(G.cy - G.r * Math.sin(t));
      }
    }
    return d + 'Z';
  }
  function linienPfad(punkte) {
    var d = '', offen = false;
    punkte.forEach(function (p) {
      if (p[2] > 0.01) { d += (offen ? ' L' : 'M') + p[0] + ',' + p[1]; offen = true; } else offen = false;
    });
    return d;
  }

  var ZFARBE = W.karten.FARBE;
  /* Zonen stark vereinfacht als Gürtel (Grenzen in Grad Breite), passend zur Weltkarte der Seite. */
  var GRENZEN = [[-70, 'subpolar'], [-58, 'gemaessigt'], [-40, 'subtropisch'], [-23.5, 'tropisch'], [23.5, 'subtropisch'], [40, 'gemaessigt'], [58, 'subpolar'], [70, 'polar']];
  var KREISE = [
    ['polarkreis_n', 66.5, 'nördlicher Polarkreis', 'nördlicher|Polarkreis', '66,5° N', 60],
    ['wendekreis_n', 23.5, 'nördlicher Wendekreis', 'nördlicher|Wendekreis', '23,5° N', 55],
    ['aequator', 0, 'Äquator', 'Äquator', '0°', 55],
    ['wendekreis_s', -23.5, 'südlicher Wendekreis', 'südlicher|Wendekreis', '23,5° S', 40],
    ['polarkreis_s', -66.5, 'südlicher Polarkreis', 'südlicher|Polarkreis', '66,5° S', 25]
  ];

  /** Küsten aus der Weltkarte (Plattkarte x = (Länge + 180) · 2, y = (90 − Breite) · 2) auf den Globus. */
  var kuesteCache = null;
  function kueste() {
    if (kuesteCache != null) return kuesteCache;
    var d = '';
    String((W.KARTEN && W.KARTEN.welt) || '').split('Z').forEach(function (ring) {
      var pts = ring.replace(/M/g, ' ').trim().split(/\s+/).filter(Boolean).map(function (q) {
        var xy = q.split(',');
        return proj(90 - parseFloat(xy[1]) / 2, parseFloat(xy[0]) / 2 - 180);
      });
      if (pts.length > 1) d += linienPfad(pts.concat([pts[0]]));
    });
    kuesteCache = d;
    return d;
  }

  function strukturenGlobus() {
    var st = {};
    KREISE.forEach(function (k) {
      var z = proj(k[1], G.lon0 + k[5]);
      st[k[0]] = { label: k[2], kurz: k[3], x: 272, y: z[1], tx: z[0], ty: z[1], a: 'start' };
    });
    function mitte(lat) { return proj(lat, G.lon0 - 6); }
    var t = mitte(11), su = mitte(31.5), ge = mitte(49);
    st.zone_tropisch = { label: 'tropische Zone', x: t[0], y: t[1] };
    st.zone_subtropisch = { label: 'subtropische Zone', x: su[0], y: su[1] };
    st.zone_gemaessigt = { label: 'gemäßigte Zone', x: ge[0], y: ge[1] };
    var sp = proj(64, G.lon0 - 48), po = proj(78, G.lon0 - 20);
    st.zone_subpolar = { label: 'subpolare Zone', x: 112, y: 50, tx: sp[0], ty: sp[1], a: 'end' };
    st.zone_polar = { label: 'polare Zone', x: 112, y: 20, tx: po[0], ty: po[1], a: 'end' };
    return st;
  }

  W.abb.registriere('globus', {
    viewBox: '0 0 360 300',
    titel: 'Globus mit den Klimazonen und den besonderen Breitenkreisen (stark vereinfacht)',
    strukturen: strukturenGlobus(),
    basis: function (o, uid) {
      var s = '<rect x="0" y="0" width="360" height="300" fill="#f4f7f9"/>';
      s += '<defs><clipPath id="' + uid + '-kugel"><circle cx="' + G.cx + '" cy="' + G.cy + '" r="' + G.r + '"/></clipPath></defs>';
      s += '<g clip-path="url(#' + uid + '-kugel)">';
      s += '<circle cx="' + G.cx + '" cy="' + G.cy + '" r="' + G.r + '" fill="' + ZFARBE.polar + '"/>';
      GRENZEN.forEach(function (g) { s += '<path d="' + kappe(g[0]) + '" fill="' + ZFARBE[g[1]] + '"/>'; });
      // Gradnetz: Meridiane alle 30°
      var mer = '';
      for (var lon = -180; lon < 180; lon += 30) {
        var pts = [];
        for (var lat = -90; lat <= 90; lat += 3) pts.push(proj(lat, lon));
        mer += linienPfad(pts);
      }
      s += '<path d="' + mer + '" fill="none" stroke="#5b6b76" stroke-opacity="0.45" stroke-width="0.7"/>';
      s += '<path d="' + kueste() + '" fill="none" stroke="#2c3a44" stroke-width="0.8" stroke-linejoin="round"/>';
      // besondere Breitenkreise
      KREISE.forEach(function (k) {
        var lmax = sichtbarBis(k[1]);
        if (lmax == null) return;
        var aeq = k[1] === 0;
        s += '<path d="' + linienPfad(kreisPunkte(k[1], Math.min(lmax, 179), 90)) + '" fill="none" stroke="' + F.tinte + '" stroke-width="' + (aeq ? 1.8 : 1.3) + '"' + (aeq ? '' : ' stroke-dasharray="5 3"') + '/>';
      });
      s += '</g>';
      s += '<circle cx="' + G.cx + '" cy="' + G.cy + '" r="' + G.r + '" fill="none" stroke="' + F.linie + '" stroke-width="1.5"/>';
      if (o.grad) {
        KREISE.forEach(function (k) {
          var p = proj(k[1], G.lon0 - (k[1] < -60 ? 22 : 56));
          s += '<text x="' + p[0] + '" y="' + (p[1] - 3) + '" font-size="11" text-anchor="middle" fill="' + F.tinte + '" paint-order="stroke" stroke="#fff" stroke-width="3">' + k[4] + '</text>';
        });
      }
      s += '<text x="6" y="294" font-size="11" fill="' + F.linie + '">stark vereinfacht</text>';
      return s;
    }
  });
})();
