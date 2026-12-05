/* Frei lizenzierte Fotos von Wikimedia Commons, verkleinert auf 900 px Breite.
   alt beschreibt nur, was zu sehen ist, und verrät die Zone nicht (die Fotos kommen auch in Aufgaben vor).
   titel nennt die Zone und erscheint nur auf den Lernkarten. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});

  W.fotos = {
    regenwald: {
      datei: 'bilder/regenwald.jpg', titel: 'Tropischer Regenwald im Kongobecken (Sangha Trinational, Zentralafrikanische Republik)',
      alt: 'Dichter Wald mit sehr hohen Bäumen, mehreren Stockwerken aus Blättern und Sonnenstrahlen, die durch das Blätterdach fallen',
      urheber: 'JosepMGracia', lizenz: 'CC BY-SA 4.0, verkleinert', seite: 'https://commons.wikimedia.org/wiki/File:Primary_rainforest_in_Sangha_Trinational.jpg'
    },
    feuchtsavanne: {
      datei: 'bilder/feuchtsavanne.jpg', titel: 'Feuchtsavanne im Comoé-Nationalpark (Elfenbeinküste)',
      alt: 'Hohes grünes Gras mit dichten Baumgruppen, dunkle Regenwolken und ein Regenbogen',
      urheber: 'ETF89', lizenz: 'CC BY-SA 4.0, verkleinert', seite: 'https://commons.wikimedia.org/wiki/File:Comoe_savannah.jpg'
    },
    trockensavanne: {
      datei: 'bilder/trockensavanne.jpg', titel: 'Trockensavanne in der Serengeti (Tansania)',
      alt: 'Weite Ebene mit gelbem, trockenem Gras und einer einzelnen Schirmakazie',
      urheber: 'Bjørn Christian Tørrissen', lizenz: 'CC BY-SA 3.0, verkleinert', seite: 'https://commons.wikimedia.org/wiki/File:Serengeti-Landscape-2012.JPG'
    },
    dornstrauchsavanne: {
      datei: 'bilder/dornstrauchsavanne.jpg', titel: 'Dornstrauchsavanne im Sahel (Bermo, Niger)',
      alt: 'Sandiger Boden mit kaum Gras, vereinzelten niedrigen Dornbäumen und Sträuchern unter staubigem Himmel',
      urheber: 'Ibrahimassoumane', lizenz: 'CC0 1.0, verkleinert', seite: 'https://commons.wikimedia.org/wiki/File:La_commune_rurale_de_Bermo_13.jpg'
    },
    wueste: {
      datei: 'bilder/wueste.jpg', titel: 'Wüste im Ahaggar-Gebirge (Sahara, Algerien)',
      alt: 'Sanddünen mit Rippeln, Felsblöcke und kahle Berge, keine Pflanzen',
      urheber: 'Hamza-sia', lizenz: 'CC BY-SA 3.0, verkleinert', seite: 'https://commons.wikimedia.org/wiki/File:Dune_de_sable_au_parc_Culturel_De_l%27Ahaggar.jpg'
    },
    oase: {
      datei: 'bilder/oase.jpg', titel: 'Oase Taghit in der Sahara (Algerien)',
      alt: 'Dichter, grüner Hain aus Dattelpalmen vor einer hohen orangefarbenen Sanddüne',
      urheber: 'LBM1948', lizenz: 'CC BY-SA 4.0, verkleinert', seite: 'https://commons.wikimedia.org/wiki/File:Taghit_04.jpg'
    },
    palmoelplantage: {
      datei: 'bilder/palmoelplantage.jpg', titel: 'Ölpalmenplantage in Malaysia',
      alt: 'Palmen mit dicken, geschuppten Stämmen, in gleichmäßigen Reihen gepflanzt, dazwischen ein gerader Weg',
      urheber: 'Craig', lizenz: 'gemeinfrei (Public Domain)', seite: 'https://commons.wikimedia.org/wiki/File:Oilpalm_malaysia.jpg'
    }
  };
})();
