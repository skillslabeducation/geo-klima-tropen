/* Sammelstellen für die Inhalte. Jede Station liefert eine Datei station-<id>.js (W.stationen.push),
   Fachbegriffe kommen ins gemeinsame Lexikon (Object.assign(W.lexikon, …)). */
(function () {
  'use strict';
  var W = (window.W = window.W || {});

  W.stationen = W.stationen || [];
  W.lexikon = W.lexikon || {};

  /** Lexikon-Eintrag zu einem Begriff (Groß-/Kleinschreibung egal). */
  W.lexikonEintrag = function (begriff) {
    var k = String(begriff || '').trim().toLowerCase();
    var treffer = null;
    Object.keys(W.lexikon).forEach(function (b) { if (b.toLowerCase() === k) treffer = { begriff: b, text: W.lexikon[b] }; });
    return treffer;
  };
})();
