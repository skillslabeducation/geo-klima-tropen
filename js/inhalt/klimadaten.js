/* Klimadaten der Orte: Monatsmittel der Temperatur (°C) und Monatssummen des Niederschlags (mm).
   Quellen (siehe README): WMO Climatological Standard Normals 1991–2020 (NOAA NCEI, Accession 0253808)
   und Deutscher Wetterdienst (DWD), vieljährige Mittelwerte 1991–2020 für Hamburg.
   werkstatt: Ort eignet sich zum Selbstzeichnen. zone/vegetation: Zuordnung nach den Tabellen im Buch (S. 22, S. 26/27). */
(function () {
  'use strict';
  var W = (window.W = window.W || {});

  W.klimaOrte = {
    hamburg: {
      name: 'Hamburg', land: 'Deutschland', hoehe: 11, koord: "53°38'N / 9°59'O",
      t: [2.0, 2.4, 4.8, 9.0, 12.9, 16.0, 18.3, 18.0, 14.3, 9.9, 5.6, 2.9],
      n: [67, 55, 57, 39, 58, 74, 82, 78, 65, 63, 61, 73],
      zone: 'gemaessigt', vegetation: 'laubwald', werkstatt: true,
      quelle: 'DWD, Station Hamburg-Fuhlsbüttel, 1991–2020',
      lageOptionen: ['in Norddeutschland, Europa, etwa 54° nördlicher Breite', 'in Südeuropa am Mittelmeer, etwa 37° nördlicher Breite', 'in Westafrika, etwa 12° nördlicher Breite', 'in Südamerika, knapp südlich des Äquators'],
      lageErkl: 'Hamburg liegt in Norddeutschland auf etwa 53,6° nördlicher Breite, nur 11 m über dem Meeresspiegel.',
      vegOptionen: ['hartlaub', 'nadelwald', 'steppe'], vegErkl: 'Ganzjährig Niederschlag, milde Winter, warme Sommer: Hier wächst von Natur aus sommergrüner Laub- und Mischwald.'
    },
    algier: {
      name: 'Algier', land: 'Algerien', hoehe: 25, koord: "36°41'N / 3°13'O",
      t: [11.3, 11.5, 13.6, 15.6, 18.8, 22.6, 25.7, 26.6, 23.9, 20.4, 15.7, 12.6],
      n: [84, 72, 59, 58, 39, 9, 2, 11, 28, 52, 103, 86],
      zone: 'subtropisch', vegetation: 'hartlaub', werkstatt: true,
      quelle: 'WMO-Normalwerte 1991–2020, Station Alger Dar-El-Beida',
      lageOptionen: ['in Nordafrika an der Mittelmeerküste, etwa 37° nördlicher Breite', 'mitten in der Sahara, etwa 32° nördlicher Breite', 'in Westafrika, etwa 12° nördlicher Breite', 'in Norddeutschland, etwa 54° nördlicher Breite'],
      lageErkl: 'Algier ist die Hauptstadt Algeriens und liegt an der Mittelmeerküste auf etwa 36,7° nördlicher Breite.',
      vegOptionen: ['wueste', 'laubwald', 'trockensavanne'], vegErkl: 'Heiße, trockene Sommer und milde, feuchte Winter (Winterregen): typisch für die Hartlaubgehölze der Subtropen.'
    },
    ouargla: {
      name: 'Ouargla', land: 'Algerien', hoehe: 144, koord: "31°56'N / 5°25'O",
      t: [11.7, 13.7, 18.0, 22.4, 27.6, 32.6, 35.6, 35.0, 30.5, 24.4, 17.1, 12.7],
      n: [6, 2, 6, 2, 3, 0, 0, 1, 4, 5, 5, 4],
      zone: 'subtropisch', vegetation: 'wueste', werkstatt: false,
      quelle: 'WMO-Normalwerte 1991–2020, Station Ouargla',
      lageOptionen: ['mitten in der Sahara in Algerien, etwa 32° nördlicher Breite', 'an der Mittelmeerküste, etwa 37° nördlicher Breite', 'am Äquator in Zentralafrika', 'in Westafrika, etwa 12° nördlicher Breite'],
      lageErkl: 'Ouargla liegt mitten in der Sahara, 800 km südlich von Algier, auf etwa 32° nördlicher Breite.',
      vegOptionen: ['dornstrauchsavanne', 'hartlaub', 'trockensavanne'], vegErkl: 'Nur 38 mm Niederschlag im Jahr, kein feuchter Monat: Wüste. Pflanzen wachsen hier nur mit Wasser aus der Tiefe, in Oasen.'
    },
    tahoua: {
      name: 'Tahoua', land: 'Niger', hoehe: 390, koord: "14°54'N / 5°15'O",
      t: [23.3, 26.6, 30.8, 34.1, 34.3, 32.5, 29.9, 28.5, 29.9, 31.0, 28.1, 24.3],
      n: [0, 0, 2, 1, 18, 52, 94, 129, 64, 12, 0, 0],
      zone: 'tropisch', vegetation: 'dornstrauchsavanne', werkstatt: true,
      quelle: 'WMO-Normalwerte 1991–2020, Station Tahoua Aéro',
      lageOptionen: ['in Westafrika südlich der Sahara (Sahel), etwa 15° nördlicher Breite', 'an der Mittelmeerküste, etwa 37° nördlicher Breite', 'am Äquator in Zentralafrika', 'in Südamerika, knapp südlich des Äquators'],
      lageErkl: 'Tahoua liegt im Niger am Südrand der Sahara, auf etwa 15° nördlicher Breite.',
      vegOptionen: ['trockensavanne', 'feuchtsavanne', 'regenwald'], vegErkl: '372 mm im Jahr und nur 3 feuchte Monate: Das passt zur Dornstrauchsavanne (250–500 mm, bis 4 Monate Regenzeit).'
    },
    ouagadougou: {
      name: 'Ouagadougou', land: 'Burkina Faso', hoehe: 303, koord: "12°21'N / 1°31'W",
      t: [25.0, 28.1, 31.7, 33.5, 32.5, 30.1, 27.8, 26.8, 27.7, 29.6, 28.3, 25.7],
      n: [0, 0, 5, 24, 61, 83, 202, 232, 143, 32, 1, 0],
      zone: 'tropisch', vegetation: 'trockensavanne', werkstatt: true,
      quelle: 'WMO-Normalwerte 1991–2020, Station Ouagadougou',
      lageOptionen: ['in Westafrika, etwa 12° nördlicher Breite', 'mitten in der Sahara, etwa 32° nördlicher Breite', 'am Äquator in Zentralafrika', 'in Norddeutschland, etwa 54° nördlicher Breite'],
      lageErkl: 'Ouagadougou ist die Hauptstadt von Burkina Faso in Westafrika und liegt auf etwa 12° nördlicher Breite.',
      vegOptionen: ['dornstrauchsavanne', 'feuchtsavanne', 'wueste'], vegErkl: '783 mm liegen zwischen 500 und 1000 mm. Die 4 feuchten Monate (Juni bis September) liegen genau auf der Grenze zwischen Dornstrauch- und Trockensavanne, hier entscheidet der Jahresniederschlag: Trockensavanne.'
    },
    bangui: {
      name: 'Bangui', land: 'Zentralafrikanische Republik', hoehe: 365, koord: "4°24'N / 18°31'O",
      t: [25.2, 26.9, 27.6, 27.1, 26.4, 25.5, 25.0, 25.1, 25.1, 25.0, 25.4, 25.2],
      n: [11, 43, 98, 118, 152, 161, 197, 218, 176, 198, 69, 18],
      zone: 'tropisch', vegetation: 'feuchtsavanne', werkstatt: true,
      quelle: 'WMO-Normalwerte 1991–2020, Station Bangui',
      lageOptionen: ['in Zentralafrika, etwa 4° nördlicher Breite', 'in Westafrika am Südrand der Sahara, etwa 15° nördlicher Breite', 'an der Mittelmeerküste, etwa 37° nördlicher Breite', 'in Südamerika, knapp südlich des Äquators'],
      lageErkl: 'Bangui ist die Hauptstadt der Zentralafrikanischen Republik und liegt auf etwa 4° nördlicher Breite.',
      vegOptionen: ['trockensavanne', 'dornstrauchsavanne', 'hartlaub'], vegErkl: '1459 mm im Jahr und 9 feuchte Monate: Das passt zur Feuchtsavanne (über 1000 mm, 6–10 Monate Regenzeit).'
    },
    ouesso: {
      name: 'Ouesso', land: 'Republik Kongo', hoehe: 351, koord: "1°37'N / 16°00'O",
      t: [25.2, 26.1, 26.3, 26.2, 25.9, 25.2, 24.7, 24.8, 24.7, 24.8, 24.9, 25.1],
      n: [57, 66, 116, 128, 172, 149, 117, 165, 229, 228, 140, 68],
      zone: 'tropisch', vegetation: 'regenwald', werkstatt: true,
      quelle: 'WMO-Normalwerte 1991–2020, Station Ouesso',
      lageOptionen: ['im Kongobecken in Zentralafrika, knapp nördlich des Äquators', 'in Westafrika, etwa 12° nördlicher Breite', 'mitten in der Sahara, etwa 32° nördlicher Breite', 'an der Mittelmeerküste, etwa 37° nördlicher Breite'],
      lageErkl: 'Ouesso liegt im Kongobecken auf etwa 1,6° nördlicher Breite, also fast am Äquator.',
      vegOptionen: ['feuchtsavanne', 'trockensavanne', 'dornstrauchsavanne'], vegErkl: '1635 mm im Jahr, alle 12 Monate feucht: tropischer Regenwald (über 1500 mm, ganzjährig feucht).'
    },
    manaus: {
      name: 'Manaus', land: 'Brasilien', hoehe: 61, koord: "3°06'S / 60°01'W",
      t: [26.6, 26.6, 26.6, 26.7, 27.0, 27.3, 27.5, 28.2, 28.6, 28.5, 28.0, 27.2],
      n: [306, 297, 321, 331, 233, 117, 67, 56, 79, 114, 188, 254],
      zone: 'tropisch', vegetation: 'regenwald', werkstatt: false,
      quelle: 'WMO-Normalwerte 1991–2020, Station Manaus',
      lageOptionen: ['im Amazonasgebiet in Südamerika, knapp südlich des Äquators', 'in Zentralafrika, etwa 4° nördlicher Breite', 'in Westafrika, etwa 12° nördlicher Breite', 'an der Mittelmeerküste, etwa 37° nördlicher Breite'],
      lageErkl: 'Manaus liegt mitten im Amazonasgebiet in Brasilien, auf etwa 3° südlicher Breite.',
      vegOptionen: ['feuchtsavanne', 'trockensavanne', 'hartlaub'], vegErkl: '2363 mm im Jahr, 11 von 12 Monaten feucht und der August nur ganz knapp darunter: tropischer Regenwald.'
    },
    kiruna: {
      name: 'Kiruna', land: 'Schweden', hoehe: 459, koord: "67°50'N / 20°20'O",
      t: [-11.3, -11.2, -7.3, -1.7, 4.2, 9.9, 13.2, 11.1, 6.0, -0.9, -6.8, -9.4],
      n: [32, 26, 22, 26, 45, 67, 104, 69, 52, 43, 37, 37],
      zone: 'subpolar', vegetation: 'nadelwald', werkstatt: false,
      quelle: 'WMO-Normalwerte 1991–2020, Station Kiruna Flygplats',
      lageOptionen: ['in Nordschweden, nördlich des Polarkreises', 'in Norddeutschland, etwa 54° nördlicher Breite', 'an der Mittelmeerküste, etwa 37° nördlicher Breite', 'in Alaska an der Küste des Nordpolarmeers'],
      lageErkl: 'Kiruna liegt in Nordschweden auf etwa 68° nördlicher Breite, also nördlich des Polarkreises (66,5°).',
      vegOptionen: ['laubwald', 'hartlaub', 'steppe'], vegErkl: 'Lange, kalte Winter und kurze Sommer: nördlicher Nadelwald.'
    },
    barrow: {
      name: 'Barrow (Utqiaġvik)', land: 'USA (Alaska)', hoehe: 9, koord: "71°17'N / 156°47'W",
      t: [-24.2, -24.4, -23.6, -15.5, -5.2, 2.2, 5.4, 4.3, 0.9, -6.0, -14.6, -21.3],
      n: [4, 5, 5, 5, 7, 11, 25, 28, 20, 14, 9, 6],
      zone: 'polar', vegetation: 'tundra', werkstatt: false,
      quelle: 'WMO-Normalwerte 1991–2020, Station Barrow, Wiley Post–Will Rogers Airport',
      lageOptionen: ['in Alaska an der Küste des Nordpolarmeers, etwa 71° nördlicher Breite', 'in Nordschweden, etwa 68° nördlicher Breite', 'in Norddeutschland, etwa 54° nördlicher Breite', 'in Südamerika, knapp südlich des Äquators'],
      lageErkl: 'Barrow, heute Utqiaġvik, ist die nördlichste Stadt der USA in Alaska, auf etwa 71° nördlicher Breite.',
      vegOptionen: ['nadelwald', 'laubwald', 'steppe'], vegErkl: 'Nur wenige Monate über 0 °C und wenig Niederschlag: Tundra (Moose, Flechten, Zwergsträucher).'
    }
  };
})();
