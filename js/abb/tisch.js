/* Abbildungen Station 7 (Runder Tisch): Nachhaltigkeitsdreieck und ein runder Tisch mit sechs Plätzen.
   Die Grundzeichnungen enthalten keine Namen der Strukturen. Die Stichwörter am Dreieck erscheinen nur in der beschrifteten Fassung. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});
  var F = W.abb.F;

  /* ---------- Symbole ---------- */

  function blatt(x, y, s) {
    s = s || 1;
    return '<path d="M' + (x - 11 * s) + ',' + (y + 11 * s) + ' C' + (x - 14 * s) + ',' + (y - 6 * s) + ' ' + (x - 2 * s) + ',' + (y - 14 * s) + ' ' + (x + 13 * s) + ',' + (y - 13 * s) +
      ' C' + (x + 14 * s) + ',' + (y + 2 * s) + ' ' + (x + 4 * s) + ',' + (y + 13 * s) + ' ' + (x - 11 * s) + ',' + (y + 11 * s) + ' Z" fill="' + F.gruen + '"/>' +
      '<path d="M' + (x - 11 * s) + ',' + (y + 11 * s) + ' Q' + x + ',' + y + ' ' + (x + 10 * s) + ',' + (y - 10 * s) + '" fill="none" stroke="#ffffff" stroke-width="1.4"/>';
  }
  function muenzen(x, y) {
    var s = '';
    [[-8, 8], [-8, 3], [-8, -2], [6, 8], [6, 3]].forEach(function (m) {
      s += '<ellipse cx="' + (x + m[0]) + '" cy="' + (y + m[1]) + '" rx="9" ry="3.5" fill="' + F.gelb + '" stroke="' + F.ocker + '" stroke-width="1.2"/>';
    });
    s += '<ellipse cx="' + (x + 6) + '" cy="' + (y - 7) + '" rx="8" ry="8" fill="' + F.gelb + '" stroke="' + F.ocker + '" stroke-width="1.4"/>';
    s += '<ellipse cx="' + (x + 6) + '" cy="' + (y - 7) + '" rx="4.5" ry="4.5" fill="none" stroke="' + F.ocker + '" stroke-width="1"/>';
    return s;
  }
  function menschen(x, y) {
    var s = '';
    [[-9, 2, '#5d8fc2'], [9, 2, '#5d8fc2'], [0, -1, F.blau]].forEach(function (p) {
      s += '<circle cx="' + (x + p[0]) + '" cy="' + (y + p[1] - 8) + '" r="4.5" fill="' + p[2] + '"/>' +
        '<path d="M' + (x + p[0] - 7) + ',' + (y + p[1] + 10) + ' Q' + (x + p[0] - 7) + ',' + (y + p[1] - 3) + ' ' + (x + p[0]) + ',' + (y + p[1] - 2) + ' Q' + (x + p[0] + 7) + ',' + (y + p[1] - 3) + ' ' + (x + p[0] + 7) + ',' + (y + p[1] + 10) + ' Z" fill="' + p[2] + '"/>';
    });
    return s;
  }

  /* ---------- Nachhaltigkeitsdreieck ---------- */

  var ECKEN = { oekologisch: [180, 78], oekonomisch: [72, 246], sozial: [288, 246] };

  W.abb.registriere('nachhaltigkeit', {
    viewBox: '0 0 360 330',
    titel: 'Das Nachhaltigkeitsdreieck',
    strukturen: {
      oekologisch: { label: 'ökologisch (Natur und Umwelt)', kurz: 'ökologisch|Natur und Umwelt', x: 180, y: 26 },
      oekonomisch: { label: 'ökonomisch (Wirtschaft und Geld)', kurz: 'ökonomisch|Wirtschaft und Geld', x: 76, y: 289 },
      sozial: { label: 'sozial (Menschen und Zusammenleben)', kurz: 'sozial|Menschen, Zusammenleben', x: 280, y: 289 },
      nachhaltig: { label: 'nachhaltig: alle drei Seiten berücksichtigt', kurz: 'nachhaltig:|alle drei Seiten|berücksichtigt', x: 180, y: 192 }
    },
    basis: function (o) {
      var a = ECKEN.oekologisch, b = ECKEN.oekonomisch, c = ECKEN.sozial;
      var s = '<path d="M' + a + ' L' + b + ' L' + c + ' Z" fill="#f1f4ee" stroke="' + F.linie + '" stroke-width="2.5" stroke-linejoin="round"/>';
      // Seiten in den drei Farben, damit man die Ecken unterscheidet
      s += '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="25" fill="#ffffff" stroke="' + F.gruen + '" stroke-width="3"/>' + blatt(a[0], a[1]);
      s += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="25" fill="#ffffff" stroke="' + F.ocker + '" stroke-width="3"/>' + muenzen(b[0], b[1]);
      s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="25" fill="#ffffff" stroke="' + F.blau + '" stroke-width="3"/>' + menschen(c[0], c[1]);
      if (o.beschriftet) {
        // Beispiele aus dem Palmöl-Thema, nur in der beschrifteten Fassung
        s += '<text class="abb-text" x="214" y="74" font-size="11" fill="' + F.linie + '">Regenwald, Boden,</text>';
        s += '<text class="abb-text" x="214" y="88" font-size="11" fill="' + F.linie + '">Grundwasser, Tiere</text>';
        s += '<text class="abb-text" x="76" y="318" text-anchor="middle" font-size="11" fill="' + F.linie + '">Gewinn, Export, Preise</text>';
        s += '<text class="abb-text" x="280" y="318" text-anchor="middle" font-size="11" fill="' + F.linie + '">Arbeit, Rechte, Heimat</text>';
      }
      return s;
    }
  });

  /* ---------- Runder Tisch mit sechs Plätzen ---------- */

  var PLATZ = {
    arbeiter: [112, 76], penan: [248, 76], regierung: [312, 160], betreiber: [248, 244], umwelt: [112, 244], verbraucherin: [48, 160]
  };

  var ROLLE = {
    arbeiter: function (x, y) {   // Schutzhelm
      return '<path d="M' + (x - 13) + ',' + (y + 4) + ' Q' + (x - 13) + ',' + (y - 13) + ' ' + x + ',' + (y - 13) + ' Q' + (x + 13) + ',' + (y - 13) + ' ' + (x + 13) + ',' + (y + 4) + ' Z" fill="' + F.orange + '"/>' +
        '<rect x="' + (x - 17) + '" y="' + (y + 3) + '" width="34" height="5" rx="2.5" fill="#c4621f"/>' +
        '<rect x="' + (x - 2) + '" y="' + (y - 15) + '" width="4" height="12" rx="2" fill="#c4621f"/>' +
        '<path d="M' + (x - 8) + ',' + (y + 12) + ' L' + (x + 8) + ',' + (y + 12) + '" stroke="' + F.grau + '" stroke-width="1.5"/>';
    },
    penan: function (x, y) {   // Wald und Fluss
      return '<rect x="' + (x - 2) + '" y="' + (y - 2) + '" width="4" height="10" fill="#6b4b2e"/>' +
        '<circle cx="' + x + '" cy="' + (y - 8) + '" r="9" fill="' + F.gruen + '"/>' +
        '<circle cx="' + (x - 10) + '" cy="' + (y - 2) + '" r="6" fill="#3f8f55"/>' +
        '<circle cx="' + (x + 10) + '" cy="' + (y - 2) + '" r="6" fill="#3f8f55"/>' +
        '<path d="M' + (x - 15) + ',' + (y + 12) + ' q4,-3 7.5,0 t7.5,0 t7.5,0 t7.5,0" fill="none" stroke="' + F.blau + '" stroke-width="2"/>';
    },
    regierung: function (x, y) {   // Regierungsgebäude
      var s = '<path d="M' + (x - 16) + ',' + (y - 6) + ' L' + x + ',' + (y - 15) + ' L' + (x + 16) + ',' + (y - 6) + ' Z" fill="' + F.grau + '"/>';
      [-11, -4, 3, 10].forEach(function (d) { s += '<rect x="' + (x + d) + '" y="' + (y - 4) + '" width="3" height="13" fill="' + F.grau + '"/>'; });
      return s + '<rect x="' + (x - 17) + '" y="' + (y + 9) + '" width="34" height="4" fill="' + F.linie + '"/>';
    },
    betreiber: function (x, y) {   // Verarbeitungsanlage
      return '<path d="M' + (x - 16) + ',' + (y + 12) + ' L' + (x - 16) + ',' + (y - 2) + ' L' + (x - 8) + ',' + (y - 8) + ' L' + (x - 8) + ',' + (y - 2) + ' L' + x + ',' + (y - 8) + ' L' + x + ',' + (y - 2) + ' L' + (x + 8) + ',' + (y - 8) + ' L' + (x + 8) + ',' + (y + 12) + ' Z" fill="' + F.linie + '"/>' +
        '<rect x="' + (x + 9) + '" y="' + (y - 16) + '" width="6" height="28" fill="' + F.linie + '"/>' +
        '<circle cx="' + (x + 14) + '" cy="' + (y - 20) + '" r="3" fill="' + F.hell + '"/><circle cx="' + (x + 18) + '" cy="' + (y - 24) + '" r="2.2" fill="' + F.hell + '"/>' +
        '<rect x="' + (x - 13) + '" y="' + (y + 3) + '" width="5" height="5" fill="' + F.gelb + '"/><rect x="' + (x - 4) + '" y="' + (y + 3) + '" width="5" height="5" fill="' + F.gelb + '"/>';
    },
    umwelt: function (x, y) { return blatt(x, y, 0.95); },
    verbraucherin: function (x, y) {   // Einkaufskorb
      var s = '<path d="M' + (x - 10) + ',' + (y - 4) + ' Q' + x + ',' + (y - 20) + ' ' + (x + 10) + ',' + (y - 4) + '" fill="none" stroke="' + F.erde + '" stroke-width="2.2"/>' +
        '<path d="M' + (x - 16) + ',' + (y - 4) + ' L' + (x + 16) + ',' + (y - 4) + ' L' + (x + 12) + ',' + (y + 12) + ' L' + (x - 12) + ',' + (y + 12) + ' Z" fill="' + F.ocker + '"/>';
      [-7, 0, 7].forEach(function (d) { s += '<line x1="' + (x + d) + '" y1="' + (y - 2) + '" x2="' + (x + d * 0.85) + '" y2="' + (y + 10) + '" stroke="' + F.erde + '" stroke-width="1.2"/>'; });
      return s + '<line x1="' + (x - 14) + '" y1="' + (y + 4) + '" x2="' + (x + 14) + '" y2="' + (y + 4) + '" stroke="' + F.erde + '" stroke-width="1.2"/>';
    }
  };

  W.abb.registriere('runder-tisch', {
    viewBox: '0 0 360 312',
    titel: 'Der runde Tisch: sechs Perspektiven auf das Palmöl',
    strukturen: {
      arbeiter: { label: 'Plantagenarbeiter', kurz: 'Plantagen-|arbeiter', x: 112, y: 30 },
      penan: { label: 'Penan', x: 248, y: 30 },
      regierung: { label: 'Regierung Malaysias', kurz: 'Regierung|Malaysias', x: 312, y: 208 },
      betreiber: { label: 'Plantagenbetreiber', kurz: 'Plantagen-|betreiber', x: 248, y: 292 },
      umwelt: { label: 'Umweltschützerin', kurz: 'Umwelt-|schützerin', x: 112, y: 292 },
      verbraucherin: { label: 'Verbraucherin in Deutschland', kurz: 'Verbraucherin|in Deutschland', x: 48, y: 208 }
    },
    basis: function () {
      var s = '<ellipse cx="180" cy="163" rx="86" ry="55" fill="#e9cf98" stroke="' + F.erde + '" stroke-width="2.5"/>';
      s += '<ellipse cx="180" cy="160" rx="78" ry="48" fill="#f1dcae"/>';
      s += '<text class="abb-text abb-fett" x="180" y="156" text-anchor="middle">Palmöl auf Borneo:</text>';
      s += '<text class="abb-text abb-fett" x="180" y="172" text-anchor="middle">Pro oder Kontra?</text>';
      Object.keys(PLATZ).forEach(function (k) {
        var p = PLATZ[k];
        s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="25" fill="#ffffff" stroke="' + F.linie + '" stroke-width="2"/>' + ROLLE[k](p[0], p[1]);
      });
      return s;
    }
  });
})();
