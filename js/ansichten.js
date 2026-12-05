/* Ansichten: Flugkarte (Start), Station (Verstehen, Üben, Schreiben), Turbulenzen, Flugplan, Einstellungen, Begrüßung. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});
  var h = function () { return W.h.apply(null, arguments); };

  /* ---------- Daten-Hilfen ---------- */

  function stationen() { return (W.stationen || []).slice().sort(function (a, b) { return a.nr - b.nr; }); }
  function stationNachId(id) { return stationen().filter(function (b) { return b.id === id; })[0]; }
  function status(st) { return W.logic.stationStatus(st, W.state.data); }
  function statusListe() {
    return stationen().map(function (st) { var s = status(st); return { id: st.id, nr: st.nr, titel: st.titel, ort: st.ort, stufe: s.stufe, p: s.p, turbulenzen: s.turbulenzen, fertig: s.fertig }; });
  }
  function fertigAnzahl() { return stationen().filter(function (st) { return status(st).fertig; }).length; }
  function meilen() { return W.logic.meilen(W.state.data, stationen()); }

  /** Ein Funkspruch als spielbare Aufgabe (zum Beruhigen von Turbulenzen). */
  function funkItem(g, st) {
    return { id: g.id, typ: 'wahl', fest: true, frage: 'Stimmt dieser Funkspruch?<br>„' + g.aussage + '“', optionen: ['Stimmt.', 'Stimmt nicht.'], richtig: g.stimmt ? 0 : 1, erkl: g.erkl, station: st.id };
  }

  /** Erzeugte Aufgaben (z. B. Auswertung von Klimadiagrammen), damit Turbulenzen sie wiederfinden. */
  function erzeugte() {
    var out = [];
    Object.keys(W.klimaOrte || {}).forEach(function (o) { out = out.concat(W.klima.auswertung(o)); });
    return out;
  }

  function itemNachId(id) {
    var gef = null;
    stationen().forEach(function (st) {
      var alle = (st.ueben || []).concat((st.bericht && st.bericht.wissen) || []);
      alle.forEach(function (it) { if (it.id === id) gef = it; });
      (st.funk || []).forEach(function (g) { if (g.id === id) gef = funkItem(g, st); });
    });
    if (!gef && id.indexOf('-aw-') > 0) erzeugte().forEach(function (it) { if (it.id === id) gef = it; });
    return gef;
  }
  function erklNachId(id) {
    var gef = null;
    stationen().forEach(function (st) {
      var alle = (st.erklaeren || []).concat((st.bericht && st.bericht.schreiben) || []);
      alle.forEach(function (e) { if (e.id === id) gef = { erkl: e, st: st }; });
    });
    return gef;
  }
  function stationVonId(id) {
    var k = id.indexOf('e:') === 0 ? id.slice(2) : id;
    return stationNachId(k.split('-')[0]) || null;
  }

  /** Turbulenzen, die sich einer Aufgabe zuordnen lassen. Verwaiste Einträge werden still entfernt. */
  function turbulenzen() {
    var out = [];
    W.state.turbulenzListe().forEach(function (k) {
      if (k.indexOf('e:') === 0) { var e = erklNachId(k.slice(2)); if (e) out.push({ key: k, erkl: e.erkl, st: e.st }); else W.state.turbulenzEntfernen(k); }
      else { var it = itemNachId(k); if (it && it.typ !== 'diagramm') out.push({ key: k, item: it, st: stationVonId(k) }); else W.state.turbulenzEntfernen(k); }
    });
    return out;
  }
  function turbulenzAnzahl() { return W.state.turbulenzListe().length; }

  function rang() {
    var n = fertigAnzahl();
    if (W.logic.vollendet(W.state.data, stationen())) return 'Expeditionsleiterin';
    if (n >= 5) return 'Forscherin';
    if (n >= 2) return 'Co-Pilotin';
    return 'Flugschülerin';
  }

  /* ---------- Bausteine ---------- */

  function karte(cls) { var args = Array.prototype.slice.call(arguments, 1); return h.apply(null, ['section', { class: 'karte ' + (cls || '') }].concat(args)); }
  function link(href, text, cls) { return h('a', { href: href, class: cls || '' }, text); }
  function pilotin(text) { return h('div', { class: 'pilotin' }, h('span', { class: 'pilotin__wer' }, 'Pilotin Kaya'), h('span', { html: text })); }
  function kuerzen(t, n) { if (t.length <= n) return t; var s = t.slice(0, n); var i = s.lastIndexOf(' '); return (i > 40 ? s.slice(0, i) : s) + ' …'; }
  function prozent(x) { return Math.round(100 * x) + ' %'; }
  function datumText(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return iso || '';
    var tage = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    return tage[d.getDay()] + ', ' + (+m[3]) + '.' + (+m[2]) + '.';
  }
  function stufenPille(s) {
    if (s.fertig) return h('span', { class: 'pille pille--fertig' }, '✓ Stempel');
    if (s.stufe === 0) return h('span', { class: 'pille' }, 'offen');
    return h('span', { class: 'pille pille--bau' }, prozent(s.p));
  }

  var ZIEL_TEXT = { bericht: 'Forschungsbericht (Probearbeit)', turbulenzen: 'Turbulenzen beruhigen', funk: 'Funkspruch', logbuch: 'Logbuch lesen', werkstatt: 'Klimadiagramm-Werkstatt' };
  function zielLink(z) {
    var st = stationNachId(z);
    if (st) return link('#/station/' + st.id, st.nr + ' ' + st.titel + ' (' + st.thema + ')');
    return link('#/' + z, ZIEL_TEXT[z] || z);
  }

  function naechste() {
    var offen = stationen().filter(function (st) { return !status(st).fertig; });
    return offen[0] || null;
  }

  /* ---------- Lexikon (antippbare Fachbegriffe) ---------- */

  function lexikonZu() { var l = document.querySelector('.lexikon'); if (l) l.remove(); }
  function lexikonZeigen(begriff) {
    lexikonZu();
    var e = W.lexikonEintrag(begriff);
    if (!e) return;
    var box = h('div', { class: 'lexikon', role: 'dialog', 'aria-label': 'Lexikon: ' + e.begriff },
      h('div', { class: 'lexikon__kopf' }, h('p', { class: 'lexikon__begriff' }, e.begriff),
        h('button', { type: 'button', class: 'lexikon__zu', 'aria-label': 'Schließen', onclick: lexikonZu }, '×')),
      h('p', { html: e.text }));
    document.body.appendChild(box);
    var zu = box.querySelector('.lexikon__zu');
    if (zu) zu.focus();
  }
  function dfnAktivieren(root) {
    Array.prototype.forEach.call(root.querySelectorAll('dfn'), function (d) {
      if (!W.lexikonEintrag(d.textContent)) return;
      d.setAttribute('tabindex', '0');
      d.setAttribute('role', 'button');
      d.setAttribute('aria-label', d.textContent + ': im Lexikon nachschlagen');
      d.addEventListener('click', function () { lexikonZeigen(d.textContent); });
      d.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); lexikonZeigen(d.textContent); } });
    });
  }
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') lexikonZu(); });
    document.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!document.querySelector('.lexikon') || !t || !t.closest) return;
      if (!t.closest('.lexikon') && !t.closest('dfn')) lexikonZu();
    });
    window.addEventListener('hashchange', lexikonZu);
  }

  /* ---------- Stempel-Wächter ---------- */

  function stempelPruefen() {
    stationen().forEach(function (st) {
      if (W.state.data.gefeiert[st.id] || !status(st).fertig) return;
      if (W.state.feiern(st.id)) { W.toast('Stempel! ' + st.titel + ' (' + st.ort + ') ist geschafft.', 'ok'); if (W.ton) W.ton.glocke(); }
    });
  }
  function stillFeiern() {
    var neu = false;
    stationen().forEach(function (st) { if (!W.state.data.gefeiert[st.id] && status(st).fertig) { W.state.data.gefeiert[st.id] = true; neu = true; } });
    if (neu) W.state.save();
  }

  /** Abbildung oder Foto zu einer Karte oder Aufgabe. */
  function bild(x) {
    var out = [];
    if (x.foto && W.fotos && W.fotos[x.foto]) {
      var f = W.fotos[x.foto];
      out.push(h('figure', { class: 'foto' }, h('img', { src: f.datei, alt: f.alt, loading: 'lazy' }), h('figcaption', null, f.titel + ' · Foto: ' + f.urheber + ', ' + f.lizenz)));
    }
    if (x.abb) {
      var fig = h('figure', { class: 'abb' }, W.abb.zeichne(x.abb, x.abbOpts || { beschriftet: true }));
      if (x.legende) fig.appendChild(W.karten.legende(x.legende));
      out.push(fig);
    }
    return out.length ? out : null;
  }

  /* ---------- Flugkarte (Start) ---------- */

  function start(host) {
    var d = W.state.data;
    var liste = statusListe();
    var seite = h('div', { class: 'seite' });
    var vollendet = W.logic.vollendet(d, stationen());
    seite.appendChild(h('h1', { class: 'sr-only' }, 'Die Flugkarte'));
    seite.appendChild(h('div', { class: 'flugkarte' }, W.flugkarte.zeichne(liste, { vollendet: vollendet })));
    var n = fertigAnzahl();
    var nx = naechste();
    var angefangen = liste.some(function (s) { return s.stufe > 0; });
    seite.appendChild(pilotin(n === 0 && !angefangen ? 'Willkommen an Bord. Wir fliegen von Hamburg bis nach Borneo, quer durch die Klimazonen. Jede Station bringt einen Stempel in deinen Reisepass. Erster Halt: die Wetterstation in Hamburg.'
      : n < 7 ? (n ? n + ' von 7 Stempeln sind im Pass. ' : 'Wir sind gestartet. ') + (nx ? 'Nächster Halt: ' + nx.titel + ' (' + Math.round(100 * status(nx).p) + ' %).' : '')
        : vollendet ? 'Gelandet. Die Expedition ist vollendet, dein Forschungsbericht ist angenommen.' : 'Alle sieben Stempel sind im Pass. Jetzt fehlt nur noch der Forschungsbericht.'));

    var t = W.logic.tageBis(W.logic.heuteISO(), d.datum);
    if (d.datum && t >= 0) {
      seite.appendChild(karte('', h('a', { href: '#/plan', class: 'countdown', style: { textDecoration: 'none', color: 'inherit' } },
        h('span', { class: 'countdown__zahl' }, t === 0 ? 'heute' : String(t)),
        h('span', null, h('p', { class: 'countdown__titel' }, t === 0 ? 'Heute ist die Arbeit.' : t === 1 ? 'Noch 1 Tag bis zur Arbeit' : 'Noch ' + t + ' Tage bis zur Arbeit'),
          h('span', { class: 'hinweis-klein' }, 'Zum Flugplan')))));
    } else if (!d.datum) {
      seite.appendChild(h('p', { class: 'hinweis-klein' }, 'Tipp: Trag im ', link('#/plan', 'Flugplan'), ' das Datum der Arbeit ein, dann bekommst du einen Lernplan.'));
    }

    seite.appendChild(h('h2', { class: 'zwischen' }, 'Stationen'));
    seite.appendChild(h('ul', { class: 'stationsliste' }, stationen().map(function (st) {
      var s = status(st);
      return h('li', null, h('a', { href: '#/station/' + st.id, class: 'bordkarte' + (s.fertig ? ' bordkarte--fertig' : '') + (nx && nx.id === st.id ? ' bordkarte--next' : '') },
        h('span', { class: 'bordkarte__nr' }, String(st.nr)),
        h('span', { class: 'bordkarte__mitte' }, h('span', { class: 'bordkarte__titel' }, st.titel), h('span', { class: 'bordkarte__thema' }, st.ort + ' · ' + st.thema),
          s.fertig ? null : h('span', { class: 'balken' }, h('span', { style: { width: Math.round(100 * s.p) + '%' } }))),
        h('span', { class: 'bordkarte__rechts' }, stufenPille(s), s.turbulenzen ? h('span', { class: 'pille pille--turb' }, s.turbulenzen + (s.turbulenzen === 1 ? ' Turbulenz' : ' Turbulenzen')) : null)));
    })));

    var tb = turbulenzAnzahl();
    var wb = W.logic.werkstattBest(d);
    seite.appendChild(h('div', { class: 'kacheln' },
      h('a', { href: '#/werkstatt', class: 'kachel kachel--blau' }, h('span', { class: 'kachel__titel' }, 'Klimadiagramm-Werkstatt'), wb ? 'Bestes Diagramm: ' + prozent(wb) : 'Selbst zeichnen und auswerten'),
      h('a', { href: '#/turbulenzen', class: 'kachel' + (tb ? ' kachel--rot' : '') }, h('span', { class: 'kachel__titel' }, 'Turbulenzen (Fehler)'), tb ? tb + (tb === 1 ? ' Fehler wiederholen' : ' Fehler wiederholen') : 'Ruhiger Flug, keine offenen Fehler'),
      h('a', { href: '#/bericht', class: 'kachel kachel--gold' }, h('span', { class: 'kachel__titel' }, 'Forschungsbericht'), d.pruefung.urkunde ? 'Urkunde erhalten' : 'Probearbeit, 45 Minuten'),
      h('a', { href: '#/funk', class: 'kachel' }, h('span', { class: 'kachel__titel' }, 'Funkspruch'), d.funk.best ? 'Bestwert ' + d.funk.best : '60 Sekunden: stimmt oder nicht?'),
      h('a', { href: '#/souvenirs', class: 'kachel' }, h('span', { class: 'kachel__titel' }, 'Souvenirs'), meilen().stand + ' Meilen'),
      h('a', { href: '#/logbuch', class: 'kachel' }, h('span', { class: 'kachel__titel' }, 'Logbuch'), 'Spickzettel zum Drucken')));
    host.appendChild(seite);
  }

  /* ---------- Station ---------- */

  function station(host, id, tab) {
    var st = stationNachId(id);
    if (!st) { location.hash = '#/'; return; }
    tab = tab || 'verstehen';
    var seite = h('div', { class: 'seite' });
    seite.appendChild(link('#/', '← Zur Flugkarte', 'zurueck'));
    seite.appendChild(h('header', { class: 'st__kopf' },
      h('span', { class: 'st__nr', 'aria-hidden': 'true' }, String(st.nr)),
      h('p', { class: 'st__meta' }, 'Station ' + st.nr + ' · ' + st.ort + ' · Buch ' + st.buch),
      h('h1', { class: 'st__titel' }, st.titel),
      h('p', { class: 'st__meta' }, st.thema)));
    seite.appendChild(h('nav', { class: 'tabs', 'aria-label': 'Bereiche' }, [['verstehen', 'Verstehen'], ['ueben', 'Üben'], ['schreiben', 'Schreiben']].map(function (t) {
      return h('a', { href: '#/station/' + st.id + '/' + t[0], class: 'reiter' + (tab === t[0] ? ' reiter--an' : ''), 'aria-current': tab === t[0] ? 'page' : null }, t[1]);
    })));
    var bereich = h('div', { class: 'bereich' });
    seite.appendChild(bereich);
    var fussnote = h('div');
    seite.appendChild(fussnote);
    host.appendChild(seite);

    function fuss() {
      fussnote.innerHTML = '';
      var s = status(st);
      if (s.fertig) fussnote.appendChild(karte('stempel', h('p', null, h('strong', null, 'Stempel!'), ' ' + st.titel + ' (' + st.ort + ') ist in deinem Reisepass.'),
        s.turbulenzen ? h('p', { class: 'hinweis-klein' }, 'Noch ' + s.turbulenzen + (s.turbulenzen === 1 ? ' Turbulenz' : ' Turbulenzen') + ' bei den ', link('#/turbulenzen', 'Turbulenzen'), '.') : null));
      else fussnote.appendChild(h('div', { class: 'fehlt' }, h('p', { class: 'fehlt__titel' }, 'Bis zum Stempel fehlt noch:'), h('ul', null, s.fehlt.map(function (f) {
        return h('li', null, f.indexOf('Werkstatt') >= 0 ? link('#/werkstatt', f) : f);
      }))));
      stempelPruefen();
    }

    if (tab === 'verstehen') verstehen(st, bereich, fuss);
    else if (tab === 'ueben') ueben(st, bereich, fuss);
    else schreibenTab(st, bereich, fuss);
    fuss();
  }

  function verstehen(st, host, fuss) {
    var gesehen = W.state.data.karten[st.id];
    var i = 0;
    function zeige() {
      host.innerHTML = '';
      var k = st.karten[i];
      W.state.karteGesehen(st.id, i);
      if (i === 0) {
        host.appendChild(pilotin(st.pilotin));
        host.appendChild(karte('leitfrage', h('p', { class: 'leitfrage__titel' }, 'Leitfrage'), h('p', { html: st.leitfrage })));
      }
      var text = h('div', { class: 'wissen__text', html: k.text });
      var box = h('article', { class: 'wissen' },
        h('div', { class: 'wissen__kopf' }, h('span', null, 'Karte ' + (i + 1) + ' von ' + st.karten.length), k.zusatz ? h('span', { class: 'tag tag--zusatz' }, 'Zusatz') : null),
        h('h2', { html: k.titel }),
        bild(k),
        k.diagramm ? h('figure', { class: 'abb abb--kd' }, W.frag(W.klima.svgText(W.klimaOrte[k.diagramm], {}))) : null,
        text,
        h('div', { class: 'merk' }, h('strong', null, 'Merke'), h('p', { html: k.merk })),
        k.achtung ? h('div', { class: 'achtung', html: k.achtung }) : null,
        k.werkstatt ? h('p', null, link('#/werkstatt', 'Zur Klimadiagramm-Werkstatt →', 'btn')) : null);
      dfnAktivieren(box);
      host.appendChild(box);
      var letzte = i === st.karten.length - 1;
      host.appendChild(h('div', { class: 'karten-nav' },
        h('button', { type: 'button', class: 'btn', disabled: i === 0, onclick: function () { i--; zeige(); host.scrollIntoView({ block: 'start' }); } }, '← Zurück'),
        h('div', { class: 'punkte-reihe', 'aria-hidden': 'true' }, st.karten.map(function (x, j) { return h('span', { class: j <= Math.max(i, W.state.data.karten[st.id]) ? 'an' : '' }); })),
        letzte ? h('a', { href: '#/station/' + st.id + '/ueben', class: 'btn btn--haupt' }, 'Zum Üben →')
          : h('button', { type: 'button', class: 'btn btn--haupt', onclick: function () { i++; zeige(); host.scrollIntoView({ block: 'start' }); } }, 'Weiter →')));
      fuss();
    }
    if (gesehen != null && gesehen < st.karten.length - 1) i = gesehen + 1;
    zeige();
  }

  function ueben(st, host, fuss) {
    function anfang() {
      host.innerHTML = '';
      var offen = st.ueben.filter(function (u) { var r = W.state.data.items[u.id]; return !(r && r.ok); });
      var s = status(st);
      host.appendChild(karte('', h('p', null, st.ueben.length + ' Aufgaben, davon ' + (st.ueben.length - offen.length) + ' schon einmal richtig gelöst.'),
        h('p', { class: 'hinweis-klein' }, 'Für den Stempel brauchst du 80 % der Aufgaben einmal richtig. Fehler werden zu Turbulenzen.'),
        st.werkstattPflicht ? h('p', { class: 'hinweis-klein' }, 'Dazu gehört hier ein selbst gezeichnetes Klimadiagramm: ', link('#/werkstatt', 'zur Werkstatt'), '.') : null,
        h('div', { class: 'aktionen aktionen--zwei' },
          offen.length && offen.length < st.ueben.length ? h('button', { type: 'button', class: 'btn', onclick: function () { spielen(offen); } }, 'Nur offene (' + offen.length + ')') : null,
          h('button', { type: 'button', class: 'btn btn--haupt', onclick: function () { spielen(st.ueben); } }, s.quote > 0 ? 'Alle Aufgaben' : 'Los geht’s'))));
    }
    function spielen(items) {
      W.aufgaben.spiele(host, items, { titel: st.titel, onEnde: fuss, onFertig: function () { anfang(); fuss(); } });
    }
    anfang();
  }

  function schreibenTab(st, host, fuss) {
    function liste() {
      host.innerHTML = '';
      host.appendChild(h('p', { class: 'hinweis-klein' }, 'In der Arbeit bringen die Schreibaufgaben viele Punkte. Jede Aufgabe braucht für den Stempel mindestens 60 % deiner selbst vergebenen Punkte.'));
      host.appendChild(h('ul', { class: 'erkl-liste' }, st.erklaeren.map(function (e, i) {
        var r = W.state.data.erkl[e.id];
        return h('li', null, h('button', { type: 'button', class: 'erkl-zeile', onclick: function () { oeffnen(e); } },
          h('span', { class: 'erkl-zeile__op' }, (i + 1) + '.'),
          h('span', { class: 'erkl-zeile__frage' }, W.aufgaben.ohneTags(e.frage)),
          h('span', { class: 'erkl-zeile__p ' + (r ? (r.best >= W.logic.ERKL_OK ? 'gut' : 'schwach') : '') }, r ? prozent(r.best) : 'offen')));
      })));
    }
    function oeffnen(e) {
      W.schreiben.render(host, e, { onFertig: function () { liste(); fuss(); } });
      host.scrollIntoView({ block: 'start' });
    }
    liste();
  }

  /* ---------- Turbulenzen ---------- */

  function turbulenzSeite(host) {
    var seite = h('div', { class: 'seite' });
    seite.appendChild(h('h1', null, 'Turbulenzen (Fehler)'));
    var liste = turbulenzen();
    if (!liste.length) {
      seite.appendChild(karte('', h('p', null, 'Ruhiger Flug. Alles, was du falsch hattest, ist beruhigt.'), h('p', { class: 'hinweis-klein' }, 'Neue Turbulenzen entstehen, wenn du eine Aufgabe falsch löst.')));
      host.appendChild(seite);
      return;
    }
    seite.appendChild(pilotin('Eine Turbulenz ist beruhigt, wenn du die Aufgabe zweimal hintereinander richtig löst. Bei Schreibaufgaben reicht einmal mit mindestens 80 %.'));
    var items = liste.filter(function (x) { return x.item; });
    var erkl = liste.filter(function (x) { return x.erkl; });
    var bereich = h('div', { class: 'bereich' });
    if (items.length) {
      seite.appendChild(karte('', h('p', null, h('strong', null, items.length + (items.length === 1 ? ' Aufgabe' : ' Aufgaben')), ' mit Turbulenzen: ',
        items.map(function (x) { return x.st ? x.st.titel : ''; }).filter(function (v, i, a) { return v && a.indexOf(v) === i; }).join(', ') + '.'),
        h('div', { class: 'aktionen' }, h('button', { type: 'button', class: 'btn btn--haupt', onclick: function () {
          W.aufgaben.spiele(bereich, items.map(function (x) { return x.item; }), { titel: 'Turbulenzen', onFertig: function () { W.app.zeige(); } });
          bereich.scrollIntoView({ block: 'start' });
        } }, 'Turbulenzen beruhigen'))));
    }
    if (erkl.length) {
      seite.appendChild(h('h2', { class: 'zwischen' }, 'Schreibaufgaben unter 60 %'));
      seite.appendChild(h('ul', { class: 'erkl-liste' }, erkl.map(function (x) {
        var o = W.operatoren[x.erkl.operator];
        return h('li', null, h('button', { type: 'button', class: 'erkl-zeile', onclick: function () {
          W.schreiben.render(bereich, x.erkl, { ort: x.st ? x.st.id : null, onFertig: function () { W.app.zeige(); } });
          bereich.scrollIntoView({ block: 'start' });
        } }, h('span', { class: 'erkl-zeile__op' }, o ? o.wort : ''), h('span', { class: 'erkl-zeile__frage' }, (x.st ? x.st.titel + ': ' : '') + kuerzen(W.aufgaben.ohneTags(x.erkl.frage), 120))));
      })));
    }
    seite.appendChild(bereich);
    host.appendChild(seite);
  }

  /* ---------- Flugplan ---------- */

  function plan(host) {
    var d = W.state.data;
    var seite = h('div', { class: 'seite' });
    seite.appendChild(h('h1', null, 'Flugplan'));
    var heute = W.logic.heuteISO();
    var inp = h('input', { type: 'date', class: 'eingabe', value: d.datum || '', min: heute, 'aria-label': 'Datum der Arbeit' });
    inp.addEventListener('change', function () { W.state.setDatum(inp.value); W.app.zeige(); });
    seite.appendChild(karte('', h('label', { class: 'feld' }, h('span', null, 'Wann schreibst du die Geographiearbeit?'), inp),
      d.datum ? h('button', { type: 'button', class: 'btn btn--klein', onclick: function () { W.state.setDatum(''); W.app.zeige(); } }, 'Datum löschen') : null));
    var t = W.logic.tageBis(heute, d.datum);
    if (!d.datum) {
      seite.appendChild(h('p', { class: 'hinweis-klein' }, 'Ohne Datum gibt es keinen Plan. Du kannst trotzdem jederzeit an jeder Station lernen.'));
    } else if (t < 0) {
      seite.appendChild(karte('', h('p', null, 'Die Arbeit war am ' + datumText(d.datum) + ' Trag ein neues Datum ein, falls noch eine kommt.')));
    } else if (t > 60) {
      seite.appendChild(karte('', h('p', null, 'Bis zur Arbeit sind es noch ' + t + ' Tage. Einen Tagesplan gibt es ab 60 Tagen vorher. Bis dahin: Station für Station, in deinem Tempo.')));
    } else if (t === 0) {
      seite.appendChild(karte('plan-tag--heute', h('p', { class: 'plan-tag__kopf' }, 'Heute ist die Arbeit. Guten Flug!'),
        h('p', null, 'Lies vorher noch einmal das ', link('#/logbuch', 'Logbuch'), ' und spiel eine Runde ', link('#/funk', 'Funkspruch'), '.')));
    } else {
      var fertig = {};
      stationen().forEach(function (st) { fertig[st.id] = status(st).fertig; });
      var aufgaben = W.logic.planAufgaben(stationen().map(function (b) { return b.id; }), fertig, d.pruefung.urkunde);
      var p = W.logic.lernplan(heute, d.datum, aufgaben);
      seite.appendChild(h('p', null, 'Noch ' + t + (t === 1 ? ' Tag' : ' Tage') + ' bis zur Arbeit am ' + datumText(d.datum)));
      p.forEach(function (tag, i) {
        seite.appendChild(karte(i === 0 ? 'plan-tag--heute' : '', h('p', { class: 'plan-tag__kopf' }, (i === 0 ? 'Heute, ' : '') + datumText(tag.datum)),
          h('ul', { class: 'plan-ziele' }, tag.aufgaben.map(function (z) { return h('li', null, zielLink(z)); }))));
      });
    }
    host.appendChild(seite);
  }

  /* ---------- Reisepass (Stempel aller Stationen) ---------- */

  function reisepass() {
    var d = W.state.data;
    return karte('reisepass', h('h2', null, 'Reisepass' + (d.name ? ' von ' + d.name : '')),
      h('ul', { class: 'stempel-liste' }, stationen().map(function (st) {
        var s = status(st);
        return h('li', { class: 'stempel-feld' + (s.fertig ? ' stempel-feld--an' : '') },
          h('a', { href: '#/station/' + st.id },
            h('span', { class: 'stempel-feld__rund', 'aria-hidden': 'true' }, s.fertig ? '✓' : String(st.nr)),
            h('span', { class: 'stempel-feld__text' }, h('strong', null, st.titel), h('span', null, st.ort)),
            h('span', { class: 'sr-only' }, s.fertig ? ', Stempel erhalten' : ', noch kein Stempel')));
      })),
      h('p', { class: 'hinweis-klein' }, (d.pruefung.urkunde ? 'Expeditionsurkunde erhalten. ' : '') + W.logic.meilen(d, stationen()).stand + ' Meilen gesammelt.'));
  }

  /* ---------- Einstellungen ---------- */

  function einstellungen(host) {
    var d = W.state.data;
    var seite = h('div', { class: 'seite' });
    seite.appendChild(h('h1', null, 'Reisepass und Einstellungen'));
    seite.appendChild(reisepass());
    var name = h('input', { type: 'text', class: 'eingabe', maxlength: '30', value: d.name || '', autocomplete: 'off', 'aria-label': 'Vorname' });
    name.addEventListener('change', function () { W.state.setName(name.value); W.toast('Gespeichert'); });
    var ton = h('input', { type: 'checkbox' });
    ton.checked = !!d.ton;
    ton.addEventListener('change', function () { W.state.set('ton', ton.checked); if (ton.checked) W.ton.richtig(); });
    seite.appendChild(karte('', h('label', { class: 'feld' }, h('span', null, 'Dein Vorname für den Reisepass (bleibt nur auf diesem Gerät)'), name),
      h('label', { class: 'schalter' }, ton, h('span', null, 'Töne (Gong beim Stempel)'))));

    var raus = h('textarea', { class: 'erkl__text erkl__text--klein', rows: '3', readonly: true, placeholder: 'Hier erscheint dein Code.', 'aria-label': 'Dein Fortschritt-Code' });
    var code = h('textarea', { class: 'erkl__text erkl__text--klein', rows: '3', placeholder: 'Hier einen Code einfügen …', 'aria-label': 'Fortschritt-Code einfügen' });
    function kurzStand(x) {
      var f = stationen().filter(function (st) { return W.logic.stationStatus(st, x).fertig; }).length;
      return f + ' von 7 Stempeln, ' + W.logic.meilen(x, stationen()).stand + ' Meilen' + (x.name ? ', Name ' + x.name : '');
    }
    seite.appendChild(karte('', h('h2', null, 'Fortschritt übertragen'),
      h('p', { class: 'hinweis-klein' }, 'Kopiere den Code und füge ihn auf dem anderen Gerät hier ein, zum Beispiel vom Handy aufs iPad. Sichere ihn auch ab und zu, zum Beispiel in einer Nachricht an dich selbst.'),
      raus, code,
      h('div', { class: 'aktionen aktionen--zwei' },
        h('button', { type: 'button', class: 'btn', onclick: function () {
          raus.value = W.state.exportCode();
          var markieren = function () { raus.select(); W.toast('Code erzeugt. Bitte kopieren.'); };
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(raus.value).then(function () { W.toast('Code in die Zwischenablage kopiert', 'ok'); }, markieren);
            else markieren();
          } catch (e) { markieren(); }
        } }, 'Code erzeugen'),
        h('button', { type: 'button', class: 'btn btn--haupt', onclick: function () {
          var neu = W.state.codeLesen(code.value);
          if (!neu) { W.toast('Das ist kein gültiger Code dieser Seite.'); return; }
          if (!window.confirm('Jetzt auf diesem Gerät: ' + kurzStand(W.state.data) + '.\nIm Code: ' + kurzStand(neu) + '.\n\nDer Stand auf diesem Gerät wird ersetzt. Fortfahren?')) return;
          if (W.state.importCode(code.value)) { W.toast('Fortschritt übernommen', 'ok'); W.app.zeige(); }
        } }, 'Code übernehmen'))));

    seite.appendChild(karte('', h('h2', null, 'Neu anfangen'),
      h('p', { class: 'hinweis-klein' }, 'Löscht deinen ganzen Fortschritt auf diesem Gerät.'),
      h('button', { type: 'button', class: 'btn btn--gefahr', onclick: function () {
        if (window.confirm('Wirklich alles löschen? Dein Reisepass ist dann wieder leer.')) { W.state.reset(); location.hash = '#/'; W.app.zeige(); W.ansichten.begruessung(W.app.zeige); }
      } }, 'Alles zurücksetzen')));
    seite.appendChild(h('p', { class: 'hinweis-klein' }, link('#/nachweise', 'Quellen, Bildnachweise und Schriften'), ' · Die Seite speichert nur auf diesem Gerät. Es gibt kein Konto und kein Tracking.'));
    host.appendChild(seite);
  }

  /* ---------- Begrüßung ---------- */

  function begruessung(fertig) {
    var inp = h('input', { type: 'text', class: 'eingabe', maxlength: '30', placeholder: 'Vorname (freiwillig)', autocomplete: 'off', 'aria-label': 'Vorname' });
    var dlg = h('div', { class: 'dialog', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Willkommen' },
      h('div', { class: 'dialog__box' },
        h('h1', null, 'Kurs Äquator'),
        h('p', null, 'Ein Forschungsflug von Hamburg nach Borneo: über die Klimazonen der Erde, quer über Afrika von der Wüste bis zum Regenwald, zu einer Oase in der Sahara und zu einer Palmölplantage.'),
        h('p', null, 'Du bist Co-Pilotin und Forscherin. An sieben Stationen lernst du alles für die Geographiearbeit. Jede Station bringt einen Stempel in deinen Reisepass. Am Ende schreibst du deinen Forschungsbericht.'),
        h('p', { class: 'hinweis-klein' }, 'Tipp für iPhone und iPad: Leg die Seite zuerst über „Teilen → Zum Home-Bildschirm“ ab und lerne dann nur dort. Safari und der Home-Bildschirm speichern getrennt.'),
        h('label', { class: 'feld' }, h('span', null, 'Wie heißt du? Der Name bleibt nur auf diesem Gerät.'), inp),
        h('div', { class: 'aktionen' }, h('button', { type: 'button', class: 'btn btn--haupt', onclick: function () {
          W.state.setName(inp.value);
          W.state.set('begruesst', true);
          dlg.remove();
          if (fertig) fertig();
        } }, 'Einsteigen'))));
    document.body.appendChild(dlg);
    inp.focus();
  }

  W.ansichten = {
    stationen: stationen, stationNachId: stationNachId, status: status, statusListe: statusListe, meilen: meilen, rang: rang,
    itemNachId: itemNachId, erklNachId: erklNachId, turbulenzAnzahl: turbulenzAnzahl, funkItem: funkItem, bild: bild,
    karte: karte, pilotin: pilotin, link: link, datumText: datumText, dfnAktivieren: dfnAktivieren, stempelPruefen: stempelPruefen, stillFeiern: stillFeiern,
    start: start, station: station, turbulenzen: turbulenzSeite, plan: plan, einstellungen: einstellungen, begruessung: begruessung
  };
})();
