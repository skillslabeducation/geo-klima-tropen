/* Reine Spiellogik: Stations-Status, Meilen, Lernplan, Note. Ohne DOM. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});

  var TAG = 86400000;
  var QUOTE = 0.8;      // Anteil der Pflichtübungen, die einmal richtig sein müssen
  var ERKL_OK = 0.6;    // Mindestanteil der selbst vergebenen Punkte je Schreibaufgabe
  var WERKSTATT_OK = 0.8; // Mindestanteil beim selbst gezeichneten Klimadiagramm (Station 1)
  var WIEDERHOLUNG = ['turbulenzen', 'funk', 'logbuch'];

  function parseISO(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
    return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : NaN;
  }
  function isoAus(ms) { return new Date(ms).toISOString().slice(0, 10); }

  function tageBis(heute, ziel) {
    var a = parseISO(heute), b = parseISO(ziel);
    if (isNaN(a) || isNaN(b)) return NaN;
    return Math.round((b - a) / TAG);
  }

  function heuteISO() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  /** Verteilt die offenen Aufgaben auf die Tage vor der Arbeit. Der letzte Tag ist Wiederholung. */
  function lernplan(heute, arbeit, aufgaben) {
    var d = tageBis(heute, arbeit);
    if (!(d > 0)) return [];
    var start = parseISO(heute);
    if (d === 1) return [{ datum: heute, aufgaben: aufgaben.concat(WIEDERHOLUNG) }];
    var tage = d - 1, n = aufgaben.length, plan = [];
    for (var i = 0; i < tage; i++) {
      var teil = aufgaben.slice(Math.floor(i * n / tage), Math.floor((i + 1) * n / tage));
      plan.push({ datum: isoAus(start + i * TAG), aufgaben: teil.length ? teil : ['turbulenzen', 'funk'] });
    }
    plan.push({ datum: isoAus(start + tage * TAG), aufgaben: WIEDERHOLUNG.slice() });
    return plan;
  }

  /** Was noch zu tun ist: offene Stationen, dann der Forschungsbericht (falls noch keine Urkunde). */
  function planAufgaben(ids, fertig, urkunde) {
    return ids.filter(function (id) { return !fertig[id]; }).concat(urkunde ? [] : ['bericht']);
  }

  function gehoertZu(key, st, orte) {
    if (orte && orte[key]) return orte[key] === st.id;
    var k = key.indexOf('e:') === 0 ? key.slice(2) : key;
    return k.indexOf(st.id + '-') === 0;
  }

  /** Bestes Ergebnis in der Klimadiagramm-Werkstatt (0..1). */
  function werkstattBest(data) {
    var w = data.werkstatt || {};
    return Object.keys(w).reduce(function (m, k) { return Math.max(m, +w[k] || 0); }, 0);
  }

  /** Fortschritt einer Station. stufe: 0 nicht begonnen, 1 begonnen, 2 mehr als die Hälfte, 3 geschafft (Stempel). */
  function stationStatus(st, data) {
    var items = data.items || {}, erkl = data.erkl || {};
    var pflicht = (st.ueben || []).filter(function (u) { return !u.zusatz; });
    var richtig = pflicht.filter(function (u) { return items[u.id] && items[u.id].ok; }).length;
    var quote = pflicht.length ? richtig / pflicht.length : 1;
    var nk = (st.karten || []).length;
    var gesehen = data.karten && data.karten[st.id] != null ? data.karten[st.id] + 1 : 0;
    var karten = nk ? Math.min(1, gesehen / nk) : 1;
    var schreib = (st.erklaeren || []).filter(function (e) { return !e.zusatz; });
    var schreibOk = schreib.filter(function (e) { return erkl[e.id] && erkl[e.id].best >= ERKL_OK - 1e-9; }).length;
    var erklOk = schreibOk === schreib.length;
    var werkstatt = st.werkstattPflicht ? werkstattBest(data) : 1;
    var werkstattOk = werkstatt >= WERKSTATT_OK - 1e-9;

    var fehlt = [];
    if (karten < 1) fehlt.push('Alle Karten unter „Verstehen“ ansehen');
    var noetig = Math.ceil(QUOTE * pflicht.length - 1e-9) - richtig;
    if (noetig > 0) fehlt.push('Noch ' + noetig + (noetig === 1 ? ' Übung' : ' Übungen') + ' richtig lösen');
    if (!werkstattOk) fehlt.push('In der Werkstatt ein Klimadiagramm mit mindestens 80 % zeichnen');
    schreib.forEach(function (e, i) {
      if (!(erkl[e.id] && erkl[e.id].best >= ERKL_OK - 1e-9)) fehlt.push('Schreibaufgabe ' + (i + 1) + ' mit mindestens 60 %');
    });

    var fertig = karten >= 1 && quote >= QUOTE - 1e-9 && erklOk && werkstattOk;
    var anteilSchreib = schreib.length ? schreibOk / schreib.length : 1;
    var p = fertig ? 1 : st.werkstattPflicht
      ? Math.min(0.95, 0.15 * karten + 0.4 * Math.min(1, quote / QUOTE) + 0.25 * anteilSchreib + 0.2 * Math.min(1, werkstatt / WERKSTATT_OK))
      : Math.min(0.95, 0.2 * karten + 0.5 * Math.min(1, quote / QUOTE) + 0.3 * anteilSchreib);
    var angefasst = gesehen > 0 ||
      (st.ueben || []).some(function (u) { return items[u.id]; }) ||
      (st.erklaeren || []).some(function (e) { return erkl[e.id]; });
    var stufe = fertig ? 3 : p >= 0.5 ? 2 : angefasst ? 1 : 0;
    var turbulenzen = Object.keys(data.turbulenzen || {}).filter(function (k) { return gehoertZu(k, st, data.orte); }).length;
    return { p: p, stufe: stufe, fertig: fertig, quote: quote, erklOk: erklOk, werkstattOk: werkstattOk, karten: karten, fehlt: fertig ? [] : fehlt, turbulenzen: turbulenzen };
  }

  /** Meilen werden aus dem Stand berechnet, nicht gezählt: So gibt es nichts doppelt. */
  function meilen(data, stationen) {
    var items = data.items || {}, erkl = data.erkl || {};
    var verdient = 0;
    Object.keys(items).forEach(function (k) { if (items[k] && items[k].ok) verdient += 10; });
    Object.keys(erkl).forEach(function (k) { if (erkl[k] && erkl[k].best >= ERKL_OK - 1e-9) verdient += 30; });
    Object.keys(data.werkstatt || {}).forEach(function (k) { if (data.werkstatt[k] >= WERKSTATT_OK - 1e-9) verdient += 50; });
    (stationen || []).forEach(function (st) { if (stationStatus(st, data).fertig) verdient += 100; });
    verdient += 20 * Object.keys(data.beruhigtIds || {}).length;
    if (data.pruefung && data.pruefung.urkunde) verdient += 200;
    var ausgegeben = 0;
    (W.souvenirs || []).forEach(function (s) { if (data.souvenirs && data.souvenirs[s.id]) ausgegeben += s.kosten; });
    return { verdient: verdient, ausgegeben: ausgegeben, stand: verdient - ausgegeben };
  }

  /** Die Expedition ist vollendet: Urkunde vom Forschungsbericht und alle Stationen geschafft. */
  function vollendet(data, stationen) {
    return !!(data.pruefung && data.pruefung.urkunde) && (stationen || []).length > 0 &&
      stationen.every(function (st) { return stationStatus(st, data).fertig; });
  }

  /** Richtwert-Note aus Prozent (Schlüssel wie bei den früheren Probearbeiten). */
  function note(prozent) {
    if (prozent >= 87.5) return 1;
    if (prozent >= 72.5) return 2;
    if (prozent >= 57.5) return 3;
    if (prozent >= 45) return 4;
    if (prozent >= 20) return 5;
    return 6;
  }

  /** Anteil × Punkte, auf halbe Punkte abgerundet. */
  function punkteRunden(anteil, punkte) { return Math.floor(anteil * punkte * 2 + 1e-9) / 2; }

  W.logic = {
    QUOTE: QUOTE, ERKL_OK: ERKL_OK, WERKSTATT_OK: WERKSTATT_OK, WIEDERHOLUNG: WIEDERHOLUNG,
    heuteISO: heuteISO, tageBis: tageBis, lernplan: lernplan, planAufgaben: planAufgaben, werkstattBest: werkstattBest,
    stationStatus: stationStatus, meilen: meilen, vollendet: vollendet, note: note, punkteRunden: punkteRunden
  };
})();
