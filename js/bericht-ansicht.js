/* Der Forschungsbericht: Start, Probearbeit mit Timer (übersteht Neuladen), Abgabe, Selbstbewertung, Auswertung, Urkunde. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});
  var h = function () { return W.h.apply(null, arguments); };
  var timer = null;

  function stoppeTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function restSekunden(l) { return Math.round(l.dauerMin * 60 - (Date.now() - l.start) / 1000); }
  function mmss(s) { s = Math.max(0, s); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
  function pText(p) { return String(p).replace('.', ','); }
  function karte() { return W.ansichten.karte.apply(null, arguments); }
  function stTitel(id) { var b = W.ansichten.stationNachId(id); return b ? b.titel + ' (' + b.ort + ')' : id; }

  /* ---------- Stempel und Urkunde ---------- */
  function siegel() {
    return W.frag('<svg class="siegel" viewBox="0 0 100 100" aria-hidden="true">' +
      '<g transform="rotate(-12 50 50)"><circle cx="50" cy="50" r="44" fill="none" stroke="#1f5fae" stroke-width="4"/>' +
      '<circle cx="50" cy="50" r="36" fill="none" stroke="#1f5fae" stroke-width="1.5"/>' +
      '<path d="M50 30c1.6 0 2.4 1.9 2.4 4v7l11 6.2v3.2l-11-3.2v6.7l3.5 2.7v2.5L50 57.6l-5.9 1.5v-2.5l3.5-2.7v-6.7l-11 3.2v-3.2l11-6.2v-7c0-2.1.8-4 2.4-4z" fill="#1f5fae"/>' +
      '<path id="bogen" d="M18 50 A32 32 0 0 1 82 50" fill="none"/>' +
      '<text font-size="9.5" font-weight="700" fill="#1f5fae" letter-spacing="1.5"><textPath href="#bogen" startOffset="50%" text-anchor="middle">KURS ÄQUATOR</textPath></text>' +
      '<text x="50" y="76" font-size="8" font-weight="700" fill="#1f5fae" text-anchor="middle" letter-spacing="1">GELANDET</text></g></svg>');
  }

  var MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  function datumLang(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
    return m ? (+m[3]) + '. ' + MONATE[+m[2] - 1] + ' ' + m[1] : '';
  }
  function vollendet() { return W.logic.vollendet(W.state.data, W.ansichten.stationen()); }

  function urkunde(datum, punkte, max) {
    var name = W.state.data.name || 'die Co-Pilotin';
    var ganz = vollendet();
    return h('div', { class: 'urkunde druckbereich' },
      h('h2', null, 'Expeditionsurkunde'),
      h('p', { class: 'urkunde__text' }, 'Die Expedition „Kurs Äquator“ bestätigt, dass'),
      h('span', { class: 'urkunde__name' }, name),
      h('p', { class: 'urkunde__text' }, (ganz ? 'alle sieben Stationen von Hamburg bis Borneo gemeistert und ' : '') + 'den Forschungsbericht bestanden hat' + (punkte != null ? ', mit ' + pText(punkte) + ' von ' + max + ' Punkten' : '') + '.'),
      h('p', { class: 'urkunde__text' }, ganz ? 'Hiermit wird sie zur Expeditionsleiterin ernannt.' : 'Sobald alle sieben Stempel im Reisepass sind, wird sie Expeditionsleiterin.'),
      h('p', { class: 'hinweis-klein' }, 'Ausgestellt am ' + datumLang(datum)),
      siegel());
  }
  function urkundeDrucken() {
    var u = document.querySelector('.urkunde');
    if (u) W.drucken(u);
  }

  /* ---------- Start ---------- */
  function startseite(host) {
    var d = W.state.data;
    var laeufe = (d.pruefung.laeufe || []).slice(-6).reverse();
    function starten() {
      if (!window.confirm('Forschungsbericht starten? Die Uhr läuft sofort: 45 Minuten.')) return;
      W.state.pruefungStarten(Math.floor(Math.random() * 1e9) + 1, W.bericht.DAUER);
      location.hash = '#/bericht/laeuft';
    }
    var fertig = W.ansichten.stationen().filter(function (st) { return W.ansichten.status(st).fertig; }).length;
    host.appendChild(h('div', { class: 'seite' },
      h('h1', null, 'Der Forschungsbericht'),
      W.ansichten.pilotin(fertig < 7 ? 'Nach der Landung schreibst du deinen Forschungsbericht. Das ist eine Probearbeit wie in der Schule. Du kannst sie jederzeit schreiben, auch wenn noch nicht alle Stempel im Pass sind.' : 'Alle sieben Stempel sind im Pass. Jetzt zeig im Forschungsbericht, was du kannst.'),
      karte('', h('p', null, h('strong', null, 'Probearbeit: 45 Minuten, 40 Punkte')),
        h('ul', null,
          h('li', null, 'Teil A · Wissen (12 P.): Zonen auf der Karte, Begriffe, Zuordnen'),
          h('li', null, 'Teil B · Klimadiagramm (13 P.): nach Daten zeichnen und auswerten'),
          h('li', null, 'Teil C · Schreiben (15 P.): eine Erklär- und eine Urteilsaufgabe')),
        h('p', { class: 'hinweis-klein' }, 'Aufgaben zum Antippen und das Klimadiagramm prüft die Seite selbst. Die Schreibteile schreibst du am besten auf Papier und bewertest sie danach mit dem Erwartungshorizont. Ab 80 % bekommst du die Urkunde. Die Note ist ein Richtwert, deine Lehrkraft kann anders werten.'),
        h('div', { class: 'aktionen' }, h('button', { type: 'button', class: 'btn btn--haupt', onclick: starten }, 'Forschungsbericht beginnen'))),
      d.pruefung.urkunde ? urkunde(d.pruefung.urkunde, null, null) : null,
      d.pruefung.urkunde ? h('div', { class: 'aktionen nicht-drucken' }, h('button', { type: 'button', class: 'btn', onclick: urkundeDrucken }, 'Urkunde drucken')) : null,
      laeufe.length ? h('div', null, h('h2', { class: 'zwischen' }, 'Letzte Berichte'),
        h('ul', { class: 'plan-ziele' }, laeufe.map(function (l, i) {
          var p = l.max ? 100 * l.punkte / l.max : 0;
          var nr = d.pruefung.laeufe.length - 1 - i;
          return h('li', { class: 'hinweis-klein' }, W.ansichten.datumText(String(l.datum).slice(0, 10)) + ' · ' + pText(l.punkte) + ' / ' + l.max + ' P. · ' + Math.round(p) + ' % · Note ' + W.logic.note(p),
            l.antworten && l.seed ? [' · ', h('a', { href: '#/bericht/auswertung/' + nr }, 'Auswertung ansehen')] : null);
        }))) : null));
  }

  function fortsetzenFrage(host, l) {
    var r = restSekunden(l);
    host.appendChild(h('div', { class: 'seite' },
      h('h1', null, 'Der Forschungsbericht läuft'),
      karte('', h('p', null, 'Restzeit ', h('strong', { class: 'mono' }, mmss(r))),
        h('p', { class: 'hinweis-klein' }, 'Deine Antworten sind gespeichert.'),
        h('div', { class: 'aktionen aktionen--zwei' },
          h('button', { type: 'button', class: 'btn btn--gefahr', onclick: function () {
            if (window.confirm('Forschungsbericht abbrechen? Die Antworten gehen verloren.')) { W.state.pruefungVerwerfen(); W.app.zeige(); }
          } }, 'Abbrechen'),
          h('button', { type: 'button', class: 'btn btn--haupt', onclick: function () { location.hash = '#/bericht/laeuft'; } }, 'Fortsetzen')))));
  }

  /* ---------- Probearbeit ---------- */
  function pruefung(host, l) {
    var antworten = l.antworten || {};
    var p = W.bericht.erzeugen(l.seed);
    var uhr = h('span', { class: 'mono pruef-uhr' }, mmss(restSekunden(l)));
    function abgeben(auto) {
      stoppeTimer();
      W.state.pruefungAbgeben();
      if (auto) W.toast('Die Zeit ist um. Abgegeben.');
      location.hash = '#/bericht/bewerten';
    }
    var seite = h('div', { class: 'seite' });
    seite.appendChild(h('div', { class: 'pruef-leiste' }, h('span', { class: 'hinweis-klein' }, 'Restzeit'), uhr,
      h('button', { type: 'button', class: 'btn btn--haupt btn--klein', onclick: function () { if (window.confirm('Jetzt abgeben?')) abgeben(false); } }, 'Abgeben')));
    seite.appendChild(h('h1', null, 'Der Forschungsbericht'));
    var nr = 0;
    p.teile.forEach(function (t, ti) {
      var summe = t.aufgaben.reduce(function (s, x) { return s + x.punkte; }, 0);
      seite.appendChild(h('h2', { class: 'zwischen pruef-teil' }, t.name + ' (' + summe + ' P.)'));
      if (ti === 1) seite.appendChild(h('p', { class: 'hinweis-klein' }, 'Zeichne zuerst das Diagramm (gern zusätzlich auf Papier), dann beantworte die Fragen zur Auswertung.'));
      t.aufgaben.forEach(function (x) {
        nr++;
        var kopf = h('p', { class: 'pruef-aufgabe__kopf' }, h('span', null, 'Aufgabe ' + nr), h('span', null, pText(x.punkte) + ' P.'));
        if (x.item) {
          var r = W.aufgaben.render(x.item, { wert: antworten[x.key] });
          var speichern = function () { setTimeout(function () { W.state.pruefungAntwort(x.key, r.antwort()); }, 0); };
          ['input', 'change', 'click', 'pointerup'].forEach(function (ev) { r.el.addEventListener(ev, speichern); });
          if (r.beiAenderung) r.beiAenderung(speichern);
          seite.appendChild(h('section', { class: 'pruef-aufgabe' }, kopf, r.el));
        } else {
          var e = x.erkl;
          var ta = h('textarea', { class: 'erkl__text', rows: '6', placeholder: 'Antwort tippen oder auf Papier schreiben', lang: 'de', 'aria-label': 'Antwort zu Aufgabe ' + nr });
          ta.value = antworten[x.key] || '';
          ta.addEventListener('input', function () { W.state.pruefungAntwort(x.key, ta.value); });
          seite.appendChild(h('section', { class: 'pruef-aufgabe' }, kopf, h('div', { class: 'erkl' }, W.schreiben.kopf(e, false), ta)));
        }
      });
    });
    seite.appendChild(h('div', { class: 'aktionen aktionen--zwei' },
      h('button', { type: 'button', class: 'btn btn--gefahr', onclick: function () {
        if (window.confirm('Forschungsbericht abbrechen? Die Antworten gehen verloren.')) { stoppeTimer(); W.state.pruefungVerwerfen(); location.hash = '#/bericht'; }
      } }, 'Abbrechen'),
      h('button', { type: 'button', class: 'btn btn--haupt', onclick: function () { if (window.confirm('Jetzt abgeben?')) abgeben(false); } }, 'Abgeben')));
    host.appendChild(seite);
    stoppeTimer();
    timer = setInterval(function () {
      if (!document.body.contains(uhr)) { stoppeTimer(); return; }
      var r = restSekunden(l);
      uhr.textContent = mmss(r);
      uhr.classList.toggle('pruef-uhr--knapp', r <= 300);
      if (r <= 0) abgeben(true);
    }, 1000);
  }

  /* ---------- Selbstbewertung ---------- */
  function bewerten(host, l) {
    var antworten = l.antworten || {};
    var p = W.bericht.erzeugen(l.seed);
    var seite = h('div', { class: 'seite' }, h('h1', null, 'Schreibteile bewerten'),
      h('p', { class: 'hinweis-klein' }, 'Lies deine Antwort (oder dein Blatt), vergleiche mit dem Erwartungshorizont und hake ehrlich ab, was sinngemäß und richtig drin ist.'));
    p.teile.forEach(function (t) {
      t.aufgaben.filter(function (x) { return x.erkl; }).forEach(function (x) {
        var haken = (antworten['bew:' + x.key] || []).slice();
        var anzeige = h('span', { class: 'mono' });
        function neu() {
          var s = Math.min(x.punkte, haken.reduce(function (a, i) { return a + x.erkl.punkte[i].p; }, 0));
          anzeige.textContent = pText(s) + ' / ' + pText(x.punkte);
          W.state.pruefungAntwort('bew:' + x.key, haken.slice());
        }
        var text = antworten[x.key];
        seite.appendChild(h('section', { class: 'erkl pruef-aufgabe' },
          h('p', { class: 'horizont__titel' }, t.name, anzeige),
          h('div', { class: 'frage', html: x.erkl.frage }),
          text && String(text).trim() ? h('blockquote', { class: 'erkl__eigen' }, text) : h('p', { class: 'hinweis-klein' }, '(auf Papier geschrieben)'),
          W.schreiben.horizontListe(x.erkl, haken, neu),
          h('details', { class: 'muster' }, h('summary', null, 'Musterantwort'), h('div', { html: x.erkl.muster }))));
        anzeige.textContent = pText(Math.min(x.punkte, haken.reduce(function (a, i) { return a + x.erkl.punkte[i].p; }, 0))) + ' / ' + pText(x.punkte);
      });
    });
    seite.appendChild(h('div', { class: 'aktionen' }, h('button', { type: 'button', class: 'btn btn--haupt', onclick: function () { auswerten(host, l); } }, 'Auswerten')));
    host.appendChild(seite);
  }

  /* ---------- Auswertung ---------- */
  function auswerten(host, l) {
    var antworten = l.antworten || {};
    var p = W.bericht.erzeugen(l.seed);
    var bewertung = {};
    Object.keys(antworten).forEach(function (k) { if (k.indexOf('bew:') === 0) bewertung[k.slice(4)] = antworten[k]; });
    var e = W.bericht.auswerten(p, antworten, bewertung);
    var hatteUrkunde = !!W.state.data.pruefung.urkunde;
    // Fehler werden zu Turbulenzen an den Stationen
    var orte = {};
    p.teile.forEach(function (t) { t.aufgaben.forEach(function (x) { orte[x.key] = x.station; }); });
    var dia = p.teile[1].aufgaben[0];
    if (dia && dia.item && dia.item.typ === 'diagramm' && !W.klima.leer(antworten[dia.key])) W.state.werkstattErgebnis(dia.item.ort, W.aufgaben.score(dia.item, antworten[dia.key]));
    e.falschBeantwortet.forEach(function (key) { W.state.itemErgebnis(key, false, orte[key]); });
    Object.keys(e.erklProzent).forEach(function (key) {
      var geschrieben = String(antworten[key] || '').trim() || (bewertung[key] || []).length;
      if (geschrieben && e.erklProzent[key] < W.logic.ERKL_OK - 1e-9) {
        var erkl = W.bericht.erklNachId(key);
        W.state.erklSpeichern(key, { text: antworten[key] || '', haken: bewertung[key] || [], prozent: e.erklProzent[key], frage: erkl ? erkl.frage : null }, orte[key]);
      }
    });
    W.state.pruefungBeenden({ punkte: e.punkte, max: e.max, seed: l.seed, antworten: antworten });
    var prozent = e.max ? 100 * e.punkte / e.max : 0;
    var neuUrkunde = !hatteUrkunde && W.state.data.pruefung.urkunde;
    host.innerHTML = '';
    var seite = h('div', { class: 'seite' }, h('h1', null, 'Auswertung'),
      karte('auswertung', h('p', { class: 'ergebnis' }, pText(e.punkte) + ' / ' + e.max),
        h('p', { class: 'note' }, String(W.logic.note(prozent))),
        h('p', null, Math.round(prozent) + ' % · Note ' + W.logic.note(prozent) + ' (Richtwert)'),
        h('p', { class: 'hinweis-klein' }, 'Schlüssel: ab 87,5 % Note 1, ab 72,5 % Note 2, ab 57,5 % Note 3, ab 45 % Note 4, ab 20 % Note 5. Deine Lehrkraft kann anders werten.')));
    if (neuUrkunde) {
      seite.appendChild(h('div', { class: 'flugkarte' }, W.flugkarte.zeichne(W.ansichten.statusListe(), { vollendet: vollendet() })));
      seite.appendChild(urkunde(W.state.data.pruefung.urkunde, e.punkte, e.max));
      seite.appendChild(h('div', { class: 'aktionen nicht-drucken' }, h('button', { type: 'button', class: 'btn', onclick: urkundeDrucken }, 'Urkunde drucken')));
      if (W.ton) W.ton.glocke();
    } else if (prozent < 80) {
      seite.appendChild(h('p', { class: 'hinweis-klein' }, 'Ab 80 % gibt es die Urkunde. Du schaffst das: erst die Turbulenzen beruhigen, dann noch ein Bericht.'));
    }
    // je Teil, mit Stationen zum Wiederholen
    var schwach = {};
    e.teile.forEach(function (t) {
      seite.appendChild(h('h2', { class: 'zwischen' }, t.name + ' · ' + pText(t.punkte) + ' / ' + t.max));
      t.aufgaben.forEach(function (x) { if (x.erreicht < x.max * 0.75) schwach[x.station] = true; });
    });
    var ids = Object.keys(schwach);
    if (ids.length) seite.appendChild(karte('', h('p', null, h('strong', null, 'Wiederholen: '), ids.map(function (id, i) { return [i ? ' · ' : '', h('a', { href: '#/station/' + id }, stTitel(id))]; })),
      h('p', { class: 'hinweis-klein' }, e.falschBeantwortet.length ? 'Deine Fehler sind jetzt als Turbulenzen markiert. Aufgaben, die du leer gelassen hast, zählen nicht.' : 'Aufgaben, die du leer gelassen hast, zählen nicht als Turbulenz.')));
    // Lösungen
    var loes = h('div');
    var nr = 0;
    p.teile.forEach(function (t, ti) {
      t.aufgaben.forEach(function (x) {
        nr++;
        if (!x.item) return;
        var r = W.aufgaben.render(x.item, { wert: antworten[x.key] });
        r.zeige();
        var ok = W.aufgaben.richtig(x.item, antworten[x.key]);
        loes.appendChild(h('div', { class: 'pruef-aufgabe' },
          h('p', { class: 'pruef-aufgabe__kopf' }, h('span', null, 'Aufgabe ' + nr), h('span', null, ok ? '✓' : 'Richtig: ' + W.aufgaben.loesungText(x.item))), r.el));
      });
    });
    seite.appendChild(h('details', { class: 'muster' }, h('summary', null, 'Lösungen der Aufgaben ansehen'), loes));
    seite.appendChild(h('div', { class: 'aktionen' }, h('a', { href: '#/', class: 'btn' }, 'Zur Flugkarte'), h('a', { href: '#/bericht', class: 'btn btn--haupt' }, 'Neuer Bericht')));
    host.appendChild(seite);
    window.scrollTo(0, 0);
  }

  /** Eine frühere Auswertung noch einmal ansehen (nur Anzeige, ändert nichts). */
  function alteAuswertung(host, nr) {
    var lauf = W.state.data.pruefung.laeufe[nr];
    if (!lauf || !lauf.antworten || !lauf.seed) { location.hash = '#/bericht'; return; }
    var p = W.bericht.erzeugen(lauf.seed);
    var antworten = lauf.antworten;
    var bewertung = {};
    Object.keys(antworten).forEach(function (k) { if (k.indexOf('bew:') === 0) bewertung[k.slice(4)] = antworten[k]; });
    var e = W.bericht.auswerten(p, antworten, bewertung);
    var prozent = e.max ? 100 * e.punkte / e.max : 0;
    var seite = h('div', { class: 'seite' }, W.ansichten.link('#/bericht', '← Zurück zum Forschungsbericht', 'zurueck'),
      h('h1', null, 'Forschungsbericht vom ' + datumLang(lauf.datum)),
      karte('auswertung', h('p', { class: 'ergebnis' }, pText(e.punkte) + ' / ' + e.max), h('p', null, Math.round(prozent) + ' % · Note ' + W.logic.note(prozent) + ' (Richtwert)')));
    e.teile.forEach(function (t) { seite.appendChild(h('h2', { class: 'zwischen' }, t.name + ' · ' + pText(t.punkte) + ' / ' + t.max)); });
    var n = 0;
    p.teile.forEach(function (t, ti) {
      t.aufgaben.forEach(function (x) {
        n++;
        if (x.item) {
          var r = W.aufgaben.render(x.item, { wert: antworten[x.key] });
          r.zeige();
          var ok = W.aufgaben.richtig(x.item, antworten[x.key]);
          seite.appendChild(h('div', { class: 'pruef-aufgabe' }, h('p', { class: 'pruef-aufgabe__kopf' }, h('span', null, 'Aufgabe ' + n), h('span', null, ok ? '✓' : 'Richtig: ' + W.aufgaben.loesungText(x.item))), r.el));
        } else {
          seite.appendChild(h('section', { class: 'erkl pruef-aufgabe' }, h('p', { class: 'pruef-aufgabe__kopf' }, h('span', null, 'Aufgabe ' + n), h('span', null, pText(W.logic.punkteRunden((e.erklProzent[x.key] || 0), x.punkte)) + ' / ' + pText(x.punkte) + ' P.')),
            h('div', { class: 'frage', html: x.erkl.frage }),
            antworten[x.key] ? h('blockquote', { class: 'erkl__eigen' }, antworten[x.key]) : null,
            h('details', { class: 'muster' }, h('summary', null, 'Musterantwort'), h('div', { html: x.erkl.muster }))));
        }
      });
    });
    host.appendChild(seite);
  }

  W.berichtAnsicht = function (host, args) {
    stoppeTimer();
    var l = W.state.pruefungLaufend();
    var modus = args && args[0];
    if (modus === 'auswertung') { alteAuswertung(host, +args[1]); return; }
    if (!l) { if (modus) { location.hash = '#/bericht'; return; } startseite(host); return; }
    if (l.abgegeben) { bewerten(host, l); return; }
    if (restSekunden(l) <= 0) { W.state.pruefungAbgeben(); W.toast('Die Zeit ist um. Deine Antworten wurden abgegeben.'); bewerten(host, W.state.pruefungLaufend()); return; }
    if (modus === 'laeuft') pruefung(host, l); else fortsetzenFrage(host, l);
  };
  W.berichtAnsicht.restSekunden = restSekunden;
  W.berichtAnsicht.urkunde = urkunde;
})();
