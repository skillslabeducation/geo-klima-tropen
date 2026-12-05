/* Sammelt Funksprüche und Souvenirs aus allen Stationen. Ohne DOM. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});
  var sts = (W.stationen || []).slice().sort(function (a, b) { return a.nr - b.nr; });

  /* Funkspruch: alle Funksprüche, mit Station */
  W.funksprueche = [];
  sts.forEach(function (st) { (st.funk || []).forEach(function (g) { W.funksprueche.push(Object.assign({ station: st.id }, g)); }); });

  /* Souvenirs: das erste jeder Station, dann die zweiten (höchstens 13). Jedes kostet 120 Meilen. */
  var erste = [], zweite = [];
  sts.forEach(function (st) { (st.souvenirs || []).forEach(function (s, i) { (i ? zweite : erste).push(Object.assign({ station: st.id, ort: st.ort, kosten: 120 }, s)); }); });
  W.souvenirs = erste.concat(zweite).slice(0, 13);
})();
