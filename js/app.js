/* Start, Router (Hash), Kopfzeile mit Meilen und Reisepass, Navigation. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});
  var h = function () { return W.h.apply(null, arguments); };

  var NAV = [['#/', 'Karte', 'start'], ['#/werkstatt', 'Werkstatt', 'werkstatt'], ['#/turbulenzen', 'Fehler', 'turbulenzen'], ['#/bericht', 'Bericht', 'bericht'], ['#/plan', 'Plan', 'plan']];

  function flieger() {
    return W.frag('<svg class="marke__bild" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="#1f5fae"/>' +
      '<path d="M16 5c1.2 0 1.8 1.4 1.8 3v5.2l8.2 4.6v2.4l-8.2-2.4v5l2.6 2v1.9L16 25.6l-4.4 1.1v-1.9l2.6-2v-5l-8.2 2.4v-2.4l8.2-4.6V8c0-1.6.6-3 1.8-3z" fill="#fff"/>' +
      '<path d="M1 16h30" stroke="#f2d16b" stroke-width="1.4" stroke-dasharray="2 2"/></svg>');
  }

  function kopf() {
    var el = document.getElementById('kopf');
    if (!el) return;
    var d = W.state.data;
    el.innerHTML = '';
    var m = W.ansichten.meilen().stand;
    el.appendChild(h('a', { href: '#/', class: 'marke', 'aria-label': 'Kurs Äquator, zur Flugkarte' }, flieger(), h('span', { class: 'marke__text' }, 'Kurs Äquator')));
    el.appendChild(h('div', { class: 'kopf__rechts' },
      h('a', { href: '#/souvenirs', class: 'meilen', 'aria-label': m + ' Meilen, zu den Souvenirs' }, h('span', { class: 'meilen__zeichen', 'aria-hidden': 'true' }, '✈'), h('span', { class: 'meilen__zahl' }, h('span', { class: 'mono' }, String(m)), h('span', { class: 'meilen__wort' }, 'Meilen'))),
      h('a', { href: '#/einstellungen', class: 'schild', 'aria-label': 'Reisepass und Einstellungen' },
        h('span', { class: 'schild__name' }, d.name || 'Co-Pilotin'),
        h('span', { class: 'schild__rang' }, W.ansichten.rang()))));
  }

  function nav(aktiv) {
    var el = document.getElementById('nav');
    if (!el) return;
    var n = W.ansichten.turbulenzAnzahl();
    el.innerHTML = '';
    NAV.forEach(function (x) {
      el.appendChild(h('a', { href: x[0], class: 'nav__punkt' + (aktiv === x[2] ? ' nav__punkt--an' : ''), 'aria-current': aktiv === x[2] ? 'page' : null },
        h('span', null, x[1]), x[2] === 'turbulenzen' && n ? h('span', { class: 'nav__zahl' }, h('span', { 'aria-hidden': 'true' }, String(n)), h('span', { class: 'sr-only' }, n === 1 ? ' 1 Turbulenz' : ' ' + n + ' Turbulenzen')) : null));
    });
  }

  function route() {
    var teile = (location.hash || '#/').replace(/^#\/?/, '').split('/').filter(Boolean);
    return { name: teile[0] || 'start', args: teile.slice(1) };
  }
  function aktivFuer(name) { return name === 'station' ? 'start' : name; }

  function zeige() {
    var r = route();
    var main = document.getElementById('inhalt');
    main.innerHTML = '';
    document.body.dataset.ansicht = r.name;
    try {
      kopf();
      nav(aktivFuer(r.name));
      var A = W.ansichten, E = W.extras || {};
      switch (r.name) {
        case 'station': A.station(main, r.args[0], r.args[1]); break;
        case 'werkstatt': W.werkstatt.ansicht(main, r.args); break;
        case 'turbulenzen': A.turbulenzen(main); break;
        case 'plan': A.plan(main); break;
        case 'einstellungen': A.einstellungen(main); break;
        case 'bericht': W.berichtAnsicht(main, r.args); break;
        case 'funk': case 'souvenirs': case 'logbuch': case 'nachweise':
          if (E[r.name]) { E[r.name](main, r.args); break; }
          location.hash = '#/'; return;
        default: A.start(main);
      }
    } catch (e) {
      main.appendChild(h('div', { class: 'seite' }, h('p', null, 'Hier ist etwas schiefgegangen. '), h('a', { href: '#/' }, 'Zur Flugkarte')));
      if (window.console) console.error(e);
    }
    window.scrollTo(0, 0);
  }

  W.app = { zeige: zeige, kopf: kopf };

  function start() {
    W.state.load();
    W.ansichten.stillFeiern();
    window.addEventListener('hashchange', zeige);
    var signatur = '';
    W.state.on(function () {
      W.ansichten.stempelPruefen();
      var s = [W.state.data.name, W.ansichten.meilen().stand, W.ansichten.rang(), W.ansichten.turbulenzAnzahl()].join('|');
      if (s === signatur) return;
      signatur = s;
      kopf(); nav(aktivFuer(route().name));
    });
    zeige();
    if (!W.state.data.begruesst) W.ansichten.begruessung(zeige);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
