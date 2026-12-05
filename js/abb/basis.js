/* Abbildungen als selbst gezeichnetes SVG. Jede Stations-Datei in js/abb/ meldet ihre Abbildungen hier an.
   W.abb.liste ist reine Daten (testbar), W.abb.zeichne baut das SVG-Element. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});

  /* Farben für die Zeichnungen (Atlas und Fluglogbuch). */
  var F = {
    tinte: '#1d2b36', papier: '#fbfaf6', linie: '#3b4a56', grau: '#7b8a95', hell: '#e3e8eb',
    rot: '#c0392b', hellrot: '#f3c5bd', blau: '#1f5fae', hellblau: '#cfe0f2', gruen: '#2f7a4c', hellgruen: '#cfe3bf',
    gelb: '#f2d16b', sand: '#f4e3a1', ocker: '#d9a441', erde: '#9a6b3f', himmel: '#dcebf5', wasser: '#7fb3d8', wolke: '#ffffff',
    orange: '#e07a2e', grundwasser: '#5a9bd4', fels: '#b9a58a'
  };

  var L = {};
  var BASIS = {};
  var zaehler = 0;

  /** def: { viewBox, titel, strukturen: {id: {label, kurz?, x, y, tx?, ty?, a?}}, basis(o, uid) → SVG-Innenleben als String } */
  function registriere(name, def) {
    if (L[name]) throw new Error('Abbildung doppelt: ' + name);
    L[name] = { viewBox: def.viewBox, titel: def.titel, strukturen: def.strukturen || {}, nurBeschriftet: !!def.nurBeschriftet };
    BASIS[name] = def.basis;
  }

  /** Pfeilspitzen in vier Farben: url(#<uid>-p-rot) usw. */
  function pfeilDefs(uid) {
    var farben = { tinte: F.tinte, rot: F.rot, gruen: F.gruen, orange: F.orange, blau: F.blau, weiss: '#ffffff' };
    return '<defs>' + Object.keys(farben).map(function (k) {
      return '<marker id="' + uid + '-p-' + k + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M0,0 L10,5 L0,10 z" fill="' + farben[k] + '"/></marker>';
    }).join('') + '</defs>';
  }

  function marken(name, o) {
    var str = L[name].strukturen;
    var out = '';
    var nummern = o.nummern || {};
    var ids = o.beschriftet ? Object.keys(str).filter(function (id) { return !o.nur || o.nur.indexOf(id) >= 0; }) : Object.keys(nummern);
    ids.forEach(function (id) {
      var m = str[id];
      if (!m) return;
      var hv = o.hervorheben && o.hervorheben.indexOf(id) >= 0 ? ' abb-marke--hv' : '';
      if (m.tx != null) out += '<line class="abb-leiter' + hv + '" x1="' + m.x + '" y1="' + m.y + '" x2="' + m.tx + '" y2="' + m.ty + '"/><circle class="abb-ziel" cx="' + m.tx + '" cy="' + m.ty + '" r="2.5"/>';
      if (o.beschriftet) {
        var a = m.a || 'middle';
        var zeilen = (m.kurz || m.label).split('|');
        var y0 = m.y + 4 - (zeilen.length - 1) * 7;
        out += '<text class="abb-label' + (zeilen.length > 1 ? ' abb-label--kurz' : '') + hv + '" x="' + m.x + '" y="' + y0 + '" text-anchor="' + a + '">' +
          zeilen.map(function (z, i) { return '<tspan x="' + m.x + '" dy="' + (i ? 14 : 0) + '">' + W.esc(z) + '</tspan>'; }).join('') + '</text>';
      } else {
        out += '<g class="abb-nr' + hv + '" data-id="' + id + '"><circle class="abb-nr__treffer" cx="' + m.x + '" cy="' + m.y + '" r="17"/><circle cx="' + m.x + '" cy="' + m.y + '" r="12"/><text x="' + m.x + '" y="' + (m.y + 5) + '" text-anchor="middle">' + nummern[id] + '</text></g>';
      }
    });
    return out;
  }

  /** SVG als String (für Tests und Druck). opts: { nummern: {id: nr}, beschriftet, nur: id[], hervorheben: id[], … eigene Optionen } */
  function svgText(name, opts) {
    var o = opts || {};
    var def = L[name];
    if (!def) throw new Error('Unbekannte Abbildung: ' + name);
    var uid = 'abb' + (++zaehler);
    var vb = typeof def.viewBox === 'function' ? def.viewBox(o) : def.viewBox;
    var titel = typeof def.titel === 'function' ? def.titel(o) : def.titel;
    return '<svg xmlns="http://www.w3.org/2000/svg" class="abb-svg abb-svg--' + name + '" viewBox="' + vb + '" role="img" aria-label="' + W.esc(titel) + '">' +
      '<title>' + W.esc(titel) + '</title>' + pfeilDefs(uid) + BASIS[name](o, uid) + marken(name, o) + '</svg>';
  }

  function zeichne(name, opts) { return W.frag(svgText(name, opts)); }

  W.abb = { F: F, liste: L, registriere: registriere, zeichne: zeichne, svgText: svgText };
})();
