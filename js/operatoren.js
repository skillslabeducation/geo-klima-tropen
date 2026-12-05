/* Arbeitsaufträge (Operatoren) im Fach Geographie, nach den üblichen Hamburger und KMK-Operatoren.
   beurteilen = Sachurteil mit Kriterien, bewerten = Werturteil mit offen genannten eigenen Maßstäben.
   Bereich: Anforderungsbereich I–III. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});

  W.operatoren = {
    nennen: {
      wort: 'Nenne', bereich: 'I',
      bedeutet: 'Begriffe oder Informationen kurz aufzählen, ohne sie zu erklären.',
      bausteine: ['Erstens …, zweitens …', 'Außerdem …', 'Ein weiteres Beispiel ist …']
    },
    beschreiben: {
      wort: 'Beschreibe', bereich: 'I',
      bedeutet: 'Einen Sachverhalt, eine Grafik oder ein Bild genau und geordnet in eigenen Worten wiedergeben, noch ohne zu erklären.',
      bausteine: ['Zuerst … danach … zum Schluss …', 'Im Diagramm sieht man, dass …', 'Kennzeichnend ist …']
    },
    verorten: {
      wort: 'Verorte', bereich: 'I',
      bedeutet: 'Die Lage genau angeben: Kontinent, Land, Himmelsrichtung, Breitenkreise (Äquator, Wendekreise, Polarkreise), Nachbargebiete.',
      bausteine: ['… liegt in … (Kontinent) zwischen … und …', '… liegt nördlich/südlich des Äquators, etwa auf … Breite.', '… erstreckt sich von … bis …']
    },
    darstellen: {
      wort: 'Stelle dar', bereich: 'II',
      bedeutet: 'Einen Sachverhalt oder eine Sichtweise geordnet und mit Fachbegriffen wiedergeben, zum Beispiel aus der Sicht einer Person.',
      bausteine: ['Aus Sicht von … ist wichtig, dass …', '… möchte …, weil …', 'Für … bedeutet das …']
    },
    erklaeren: {
      wort: 'Erkläre', bereich: 'II',
      bedeutet: 'Ursachen und Zusammenhänge so darstellen, dass man versteht, warum etwas so ist.',
      bausteine: ['Das liegt daran, dass …', 'Dadurch …', 'Deshalb …', 'Der Grund dafür ist …']
    },
    erlaeutern: {
      wort: 'Erläutere', bereich: 'II',
      bedeutet: 'Erklären und mit Beispielen oder Belegen aus dem Material veranschaulichen.',
      bausteine: ['Das zeigt sich zum Beispiel an …', 'In M3 heißt es …', 'Ein Beispiel dafür ist …', 'Deshalb …']
    },
    vergleichen: {
      wort: 'Vergleiche', bereich: 'II',
      bedeutet: 'Gemeinsamkeiten und Unterschiede nach bestimmten Gesichtspunkten gegenüberstellen.',
      bausteine: ['Beide …', 'Im Gegensatz zu …', 'Während …, …', 'Gemeinsam ist ihnen, dass …']
    },
    auswerten: {
      wort: 'Werte aus', bereich: 'II',
      bedeutet: 'Material (zum Beispiel ein Klimadiagramm) Schritt für Schritt lesen, die wichtigen Werte nennen und daraus Schlüsse ziehen.',
      bausteine: ['Der Ort liegt …', 'Die Jahresmitteltemperatur beträgt …', 'Der meiste Niederschlag fällt im …', 'Daraus folgt, dass …']
    },
    beurteilen: {
      wort: 'Beurteile', bereich: 'III',
      bedeutet: 'Sachurteil: Pro- und Kontra-Argumente nach sachlichen Kriterien abwägen (ökologisch, ökonomisch, sozial) und ein begründetes Fazit ziehen. Ohne „Ich finde …“.',
      bausteine: ['Einerseits … andererseits …', 'Ein wichtiges Argument dafür ist …', 'Dagegen spricht …', 'Insgesamt überwiegen …, weil …']
    },
    bewerten: {
      wort: 'Bewerte', bereich: 'III',
      bedeutet: 'Werturteil: wie beurteilen, aber zusätzlich nach eigenen Wertmaßstäben. Du nennst deinen Maßstab (zum Beispiel Gerechtigkeit, Zukunft der Kinder, Schutz der Natur) und begründest deine Meinung.',
      bausteine: ['Für mich ist entscheidend, dass …', 'Ich halte … für …, weil …', 'Mein Maßstab ist …', 'Deshalb finde ich …']
    }
  };
})();
