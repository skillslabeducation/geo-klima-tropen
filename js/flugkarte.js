/* Die Flugkarte auf der Startseite: Route Hamburg → Borneo mit den sieben Stationen.
   Nach Station 2 erscheinen die Klimazonen, nach Station 3 die Vegetationszonen Afrikas. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});

  var A = null;
  function aus() { if (!A) A = W.karten.ausschnitt({ lon0: -25, lon1: 125, lat0: 62, lat1: -20, breite: 360 }); return A; }

  /* Lage der Stationen auf der Karte (Länge, Breite) und Beschriftung. */
  var POS = {
    wetter: [10, 53.6, 'Hamburg'],
    zonen: [14, 43.5, 'Reiseflughöhe'],
    oase: [5.3, 31.95, 'Ouargla'],
    vegetation: [5, 15, 'Querflug Afrika'],
    passat: [11.5, 3.87, 'Jaunde'],
    plantage: [117, -2.5, 'Plantage'],
    tisch: [109.5, 3.2, 'Runder Tisch']
  };
  var ROUTE = [[10, 53.6], [14, 43.5], [5.3, 31.95], [5, 15], [11.5, 3.87], [40, -6], [75, -9], [100, -4], [109.5, 3.2], [117, -2.5]];
  var REIHE = ['wetter', 'zonen', 'oase', 'vegetation', 'passat', 'tisch', 'plantage'];

  function pfad(pkte, a) {
    return pkte.map(function (q, i) { var p = a.p(q[0], q[1]); return (i ? 'L' : 'M') + p[0] + ',' + p[1]; }).join(' ');
  }

  function zeichne(liste, opts) {
    opts = opts || {};
    var a = aus();
    var nach = {};
    liste.forEach(function (s) { nach[s.id] = s; });
    var zonen = nach.zonen && nach.zonen.fertig;
    var veg = nach.vegetation && nach.vegetation.fertig;
    var uid = 'fk' + Math.floor(Math.random() * 1e6);
    var s = '<svg xmlns="http://www.w3.org/2000/svg" class="flugkarte__svg" viewBox="0 0 360 ' + a.hoehe + '" role="img" aria-label="Flugkarte von Hamburg nach Borneo mit sieben Stationen">';
    s += '<defs><clipPath id="' + uid + '-l"><path d="' + W.KARTEN.welt + '"/></clipPath></defs>';
    s += '<rect width="360" height="' + a.hoehe + '" fill="' + W.karten.FARBE.meer + '"/>';
    s += '<g transform="' + a.transform + '"><path d="' + W.KARTEN.welt + '" fill="#e6e1d6"/>';
    if (zonen || veg) {
      s += '<g clip-path="url(#' + uid + '-l)" opacity="0.8">';
      if (zonen) W.karten.KLIMA_FLAECHEN.forEach(function (f) { s += '<path d="' + f[1] + '" fill="' + W.karten.FARBE[f[0]] + '"/>'; });
      if (veg) W.karten.VEG_FLAECHEN.forEach(function (f) { if (f[0] !== 'hartlaub') s += '<path d="' + f[1] + '" fill="' + W.karten.FARBE[f[0]] + '"/>'; });
      s += '</g>';
    }
    s += '<path d="' + W.KARTEN.welt + '" fill="none" stroke="#8796a1" stroke-width="0.45"/></g>';
    // Breitenkreise
    [['Äquator', 0], ['Wendekreis', 23.5], ['Wendekreis', -23.5]].forEach(function (l) {
      var y = a.p(0, l[1])[1];
      s += '<line x1="0" x2="360" y1="' + y + '" y2="' + y + '" stroke="#3b4a56" stroke-width="' + (l[1] === 0 ? 0.9 : 0.6) + '" stroke-dasharray="' + (l[1] === 0 ? '' : '4 3') + '" opacity="0.7"/>';
      s += '<text x="4" y="' + (y - 3) + '" font-size="8.5" fill="#3b4a56">' + l[0] + '</text>';
    });
    // Route
    s += '<path d="' + pfad(ROUTE, a) + '" fill="none" stroke="#1d2b36" stroke-width="1.3" stroke-dasharray="3 3" stroke-linecap="round" opacity="0.75"/>';
    // Stationen
    var naechste = null;
    liste.slice().sort(function (x, y) { return x.nr - y.nr; }).forEach(function (st) { if (!naechste && !st.fertig) naechste = st.id; });
    REIHE.forEach(function (id) {
      var st = nach[id];
      if (!st) return;
      var q = POS[id];
      var p = a.p(q[0], q[1]);
      var farbe = st.fertig ? '#2f7a4c' : st.stufe > 0 ? '#fff4cf' : '#ffffff';
      var schrift = st.fertig ? '#ffffff' : '#1d2b36';
      s += '<a href="#/station/' + id + '" class="fk-station" aria-label="Station ' + st.nr + ': ' + W.esc(st.titel) + (st.fertig ? ', Stempel erhalten' : '') + '">';
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="15" fill="transparent"/>';
      if (id === naechste) s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="12.5" fill="none" stroke="#d9661f" stroke-width="2">' + (W.reducedMotion && W.reducedMotion() ? '' : '<animate attributeName="r" values="10.5;14;10.5" dur="2.4s" repeatCount="indefinite"/>') + '</circle>';
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9.5" fill="' + farbe + '" stroke="#1d2b36" stroke-width="1.3"/>';
      s += '<text x="' + p[0] + '" y="' + (p[1] + 4) + '" font-size="11" font-weight="700" text-anchor="middle" fill="' + schrift + '">' + (st.fertig ? '✓' : st.nr) + '</text>';
      var rechts = id !== 'plantage' && id !== 'tisch';
      s += '<text x="' + (p[0] + (rechts ? 12 : -12)) + '" y="' + (p[1] + 3.5) + '" font-size="9.5" font-weight="700" text-anchor="' + (rechts ? 'start' : 'end') + '" fill="#1d2b36" paint-order="stroke" stroke="#fff" stroke-width="2.6" stroke-linejoin="round">' + q[2] + '</text>';
      s += '</a>';
    });
    // Flugzeug: schräg oberhalb der nächsten Station, mit der Nase zu ihr hin. Nach der Landung neben Borneo.
    var ziel = naechste ? POS[naechste] : POS.plantage;
    var fp = a.p(ziel[0], ziel[1]);
    var fx = fp[0] + 19, fy = fp[1] - 15, dreh = 232;
    if (fy < 12) { fy = fp[1] + 17; dreh = 308; }
    if (!naechste) { fx = fp[0] - 26; fy = fp[1] + 14; dreh = 90; }
    s += '<g transform="translate(' + fx + ',' + fy + ') rotate(' + dreh + ')" aria-hidden="true">' +
      '<path d="M0,-8 C1,-8 1.4,-6.8 1.4,-5.5 L1.4,-1.5 L7.5,2 L7.5,3.8 L1.4,2 L1.4,5.6 L3.4,7.2 L3.4,8.5 L0,7.7 L-3.4,8.5 L-3.4,7.2 L-1.4,5.6 L-1.4,2 L-7.5,3.8 L-7.5,2 L-1.4,-1.5 L-1.4,-5.5 C-1.4,-6.8 -1,-8 0,-8Z" fill="#1f5fae" stroke="#fff" stroke-width="0.8"/></g>';
    if (opts.vollendet) s += '<text x="180" y="' + (a.hoehe - 8) + '" font-size="11" font-weight="700" text-anchor="middle" fill="#2f7a4c" paint-order="stroke" stroke="#fff" stroke-width="3">Expedition vollendet</text>';
    s += '</svg>';
    return W.frag(s);
  }

  W.flugkarte = { zeichne: zeichne, POS: POS };
})();
