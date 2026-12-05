/* Station 2: Reiseflughöhe, Die Klimazonen der Erde (Buch S. 22) */
(function () {
  'use strict';
  var W = (window.W = window.W || {});

  var ZONEN = ['polare Zone', 'subpolare Zone', 'gemäßigte Zone', 'subtropische Zone', 'tropische Zone'];

  W.stationen.push({
    id: 'zonen', nr: 2, titel: 'Reiseflughöhe', ort: 'über der Erde', thema: 'Die Klimazonen der Erde', buch: 'S. 22', checkliste: 4,
    pilotin: 'Reiseflughöhe erreicht. Von hier oben sieht man gut, warum es nicht überall auf der Erde gleich warm ist.',
    leitfrage: 'Warum ist es am Äquator heiß und an den Polen kalt, und wo liegen die fünf Klimazonen der Erde?',

    karten: [
      {
        titel: 'Gleich weit geflogen, ganz anderes Klima',
        abb: 'welt', abbOpts: { zonen: false, orte: ['jaunde', 'manaus', 'isfjord'], ortNamen: true },
        text: '<p>Du fliegst im Januar von Jaunde in Kamerun westwärts nach Manaus in Brasilien. Bei der Ankunft stellst du fest: Es gibt kaum klimatische Unterschiede. Fliegst du die gleiche Strecke nach Norden, erreichst du den Isfjord auf Spitzbergen (Norwegen). Dort ist es etwa <strong>35 °C kälter</strong> als in Jaunde. Warum ist das so?</p>' +
          '<ul><li>Jaunde und Manaus liegen beide nahe am <dfn>Äquator</dfn>. Der Flug führt von Osten nach Westen und bleibt ungefähr in derselben Breite. Eine solche gedachte Linie rund um die Erde heißt <dfn>Breitenkreis</dfn>.</li>' +
          '<li>Der Flug nach Spitzbergen führt nach Norden. Spitzbergen liegt weit nördlich des nördlichen Polarkreises.</li></ul>' +
          '<p>Es kommt also nicht darauf an, wie weit du fliegst, sondern <strong>in welche Richtung</strong>. Den Grund lernst du auf der nächsten Karte kennen.</p>',
        merk: 'In Ost-West-Richtung (entlang der Breitenkreise) ändert sich das Klima wenig, in Nord-Süd-Richtung dagegen stark.',
        achtung: '<strong>Aufgepasst:</strong> Jaunde liegt knapp nördlich, Manaus knapp südlich des Äquators. Trotzdem ist das Klima ähnlich, denn beide liegen nah am Äquator.'
      },
      {
        titel: 'Der Einfallswinkel der Sonnenstrahlen',
        abb: 'einfallswinkel', abbOpts: { beschriftet: true },
        text: '<p>Das Klima eines Ortes hängt am stärksten davon ab, in welchem Winkel die Sonnenstrahlen dort auftreffen. Dieser Winkel heißt <dfn>Einfallswinkel</dfn>. Weil die Erde eine Kugel ist, ist er nicht überall gleich:</p>' +
          '<ul><li>Am Äquator treffen die Strahlen <strong>steil</strong> auf. Das Licht verteilt sich auf eine kleine Fläche, der Boden erwärmt sich stark.</li>' +
          '<li>Zu den Polen hin wird der Einfallswinkel immer <strong>flacher</strong>. Die gleiche Lichtmenge verteilt sich auf eine große Fläche, der Boden erwärmt sich nur schwach.</li></ul>' +
          '<p>Probier es mit einer Taschenlampe aus: Hältst du sie senkrecht über ein Blatt, entsteht ein kleiner, heller Fleck. Hältst du sie schräg, wird der Fleck größer und schwächer.</p>' +
          '<p>Der Einfallswinkel ändert sich nur in Nord-Süd-Richtung. Entlang eines Breitenkreises, also in Ost-West-Richtung, bleibt er gleich. Deshalb haben Orte auf demselben Breitenkreis ähnliche klimatische Bedingungen.</p>',
        merk: 'Am Äquator fallen die Sonnenstrahlen steil ein, zu den Polen hin immer flacher. Je flacher der Einfallswinkel, desto größer die Fläche, auf die sich das Licht verteilt, und desto schwächer die Erwärmung.',
        achtung: '<strong>Aufgepasst:</strong> Am Äquator ist es nicht deshalb wärmer, weil er näher an der Sonne liegt. Entscheidend ist der Einfallswinkel.'
      },
      {
        titel: 'Äquator, Wendekreise und Polarkreise',
        abb: 'globus', abbOpts: { beschriftet: true, nur: ['polarkreis_n', 'wendekreis_n', 'aequator', 'wendekreis_s', 'polarkreis_s'], grad: true },
        text: '<p>Um sich auf der Erde zu orientieren, denkt man sich Linien um die Kugel. Ein <dfn>Breitenkreis</dfn> läuft parallel zum Äquator rund um die Erde. Ein <dfn>Meridian</dfn> (Längenkreis) verläuft von Pol zu Pol. Fünf Breitenkreise haben eigene Namen:</p>' +
          '<ul><li><strong>Äquator</strong> (0°): Er teilt die Erde in die Nord- und die Südhalbkugel.</li>' +
          '<li><strong>nördlicher und südlicher <dfn>Wendekreis</dfn></strong>: 23,5° N und 23,5° S</li>' +
          '<li><strong>nördlicher und südlicher <dfn>Polarkreis</dfn></strong>: 66,5° N und 66,5° S</li></ul>' +
          '<p>Zwischen den beiden Wendekreisen liegt die tropische Zone. Im stark vereinfachten Globus (M1 im Buch) sind die Wendekreise ihre Grenzen. In Wirklichkeit weichen die Zonengrenzen davon etwas ab.</p>',
        merk: 'Äquator 0°, Wendekreise 23,5° N und 23,5° S, Polarkreise 66,5° N und 66,5° S. Zwischen den Wendekreisen liegt die tropische Zone.',
        achtung: '<strong>Aufgepasst:</strong> Wendekreis und Polarkreis nicht verwechseln. Der Wendekreis (23,5°) liegt näher am Äquator, der Polarkreis (66,5°) näher am Pol. Merkhilfe: 23,5 + 66,5 = 90. Der Polarkreis liegt also 23,5° vom Pol entfernt.'
      },
      {
        titel: 'Die fünf Klimazonen und ihre Kennzeichen',
        abb: 'globus', abbOpts: { beschriftet: true, nur: ['zone_polar', 'zone_subpolar', 'zone_gemaessigt', 'zone_subtropisch', 'zone_tropisch'] },
        text: '<p>Jede <dfn>Klimazone</dfn> zieht sich wie ein Gürtel um die Erde. Man unterscheidet fünf. Ihr wichtigstes Kennzeichen ist die <dfn>Jahresmitteltemperatur</dfn> (M3 im Buch):</p>' +
          '<ul><li><strong>polare Zone:</strong> unter −10 °C. Der geringe Niederschlag fällt überwiegend als Schnee.</li>' +
          '<li><strong>subpolare Zone:</strong> zwischen −10 °C und 0 °C. Kurze, frostfreie Sommer wechseln mit langen, kalten Wintern.</li>' +
          '<li><strong>gemäßigte Zone:</strong> zwischen 0 °C und 12 °C. Niederschläge fallen meist das ganze Jahr über. Es gibt ausgeprägte Jahreszeiten.</li>' +
          '<li><strong>subtropische Zone:</strong> zwischen 12 °C und 24 °C. Meist heiße, trockene Sommer und milde, feuchte Winter.</li>' +
          '<li><strong>tropische Zone:</strong> ganzjährig über 24 °C, keine Jahreszeiten. Weite Gebiete haben Regen- und Trockenzeiten. Die Regionen um den Äquator sind sehr regenreich, die an den Wendekreisen sehr trocken.</li></ul>',
        merk: 'Fünf Klimazonen nach der Jahresmitteltemperatur: polar unter −10 °C, subpolar −10 bis 0 °C, gemäßigt 0 bis 12 °C, subtropisch 12 bis 24 °C, tropisch ganzjährig über 24 °C.',
        achtung: '<strong>Aufgepasst:</strong> „Keine Jahreszeiten“ in den Tropen heißt: kein Wechsel von warm und kalt wie bei uns. Regenzeiten und Trockenzeiten gibt es trotzdem.'
      },
      {
        titel: 'Klimazonen auf der Weltkarte verorten',
        abb: 'welt', abbOpts: { linienText: true, orte: ['barrow', 'hamburg', 'jaunde', 'manaus'], ortNamen: true }, legende: 'klima',
        text: '<p>Auf der Weltkarte (M2 im Buch) siehst du die Klimazonen als Gürtel. Vom Äquator nach Norden folgen: tropische, subtropische, gemäßigte, subpolare und polare Zone. Auf der Südhalbkugel ist die Reihenfolge gleich, dort liegt aber viel Meer.</p>' +
          '<p>Beim <strong>Verorten</strong> gibst du die Lage genau an: Kontinent, Himmelsrichtung und Breitenkreise. Beispiele:</p>' +
          '<ul><li>Hamburg liegt in der gemäßigten Zone.</li>' +
          '<li>Jaunde und Manaus liegen in der tropischen Zone, nahe am Äquator.</li>' +
          '<li>Barrow in Alaska liegt nördlich des Polarkreises in der polaren Zone.</li>' +
          '<li>Die tropische Zone liegt beiderseits des Äquators, ungefähr zwischen den beiden Wendekreisen. Dazu gehören zum Beispiel das Amazonasgebiet in Südamerika und große Teile Afrikas.</li></ul>',
        merk: 'Vom Äquator zu den Polen folgen auf beiden Halbkugeln: tropische, subtropische, gemäßigte, subpolare und polare Zone. Hamburg liegt in der gemäßigten Zone.',
        achtung: '<strong>Aufgepasst:</strong> Verorten heißt mehr als „im Süden“. Nenne Kontinent, Himmelsrichtung und Breitenkreise, zum Beispiel: „beiderseits des Äquators zwischen dem nördlichen und dem südlichen Wendekreis“.'
      },
      {
        titel: 'Warum die Zonen nicht genau parallel verlaufen',
        abb: 'welt', abbOpts: { linienText: true }, legende: 'klima',
        text: '<p>Auf dem Globus (M1) sind die Klimazonen gleichmäßige Gürtel. Das ist <strong>stark vereinfacht</strong>. In der Realität verlaufen sie nicht genau parallel zueinander (M2) und ragen zum Teil in benachbarte Zonen hinein. Das Klima wird zum Beispiel beeinflusst durch</p>' +
          '<ul><li>die Lage zum Meer,</li><li>warme und kalte Meeresströmungen,</li><li>hohe Gebirge.</li></ul>' +
          '<p>Ein Beispiel siehst du auf der Karte: In Europa reicht die gemäßigte Zone weiter nach Norden als in Nordamerika und Asien. Eine warme <dfn>Meeresströmung</dfn> bringt hier Wärme an die Küsten.</p>' +
          '<p>Auch die Grenze zwischen tropischer und subtropischer Zone liegt nur ungefähr an den Wendekreisen. Die großen Wüsten wie die Sahara liegen genau in diesem Grenzbereich von Tropen und Subtropen.</p>',
        merk: 'In der Realität verlaufen die Klimazonen nicht genau parallel. Die Lage zum Meer, warme und kalte Meeresströmungen und hohe Gebirge verschieben ihre Grenzen.',
        achtung: '<strong>Aufgepasst:</strong> Wendekreise und Polarkreise sind Linien zum Orientieren, keine genauen Zonengrenzen. Kiruna in Schweden liegt zum Beispiel nördlich des Polarkreises, gehört aber nach seiner Jahresmitteltemperatur (−0,4 °C) zur subpolaren Zone.'
      }
    ],

    ueben: [
      {
        id: 'zonen-u1', typ: 'wahl',
        frage: 'Du fliegst im Januar von Jaunde westwärts nach Manaus und spürst kaum einen Unterschied. Warum?',
        optionen: [
          'Beide Orte liegen nahe am Äquator, also auf ähnlicher Breite. Dort fallen die Sonnenstrahlen ähnlich steil ein.',
          'Beide Orte liegen auf demselben Meridian. Deshalb fallen die Sonnenstrahlen dort gleich steil ein.',
          'Im Januar ist auf der ganzen Erde Winter. Deshalb ist es an beiden Orten gleich kühl.',
          'Beide Orte liegen in der subtropischen Zone. Dort ist es im Januar überall gleich mild.'
        ],
        richtig: 0,
        erkl: 'Der Flug führt ungefähr entlang der Breitenkreise. Dort bleibt der Einfallswinkel gleich, das Klima ist ähnlich. Auf demselben Meridian liegen die beiden Orte nicht, sie liegen weit voneinander in Ost-West-Richtung.'
      },
      {
        id: 'zonen-u2', typ: 'eingabe',
        frage: 'Wie heißt der Winkel, in dem die Sonnenstrahlen auf die Erdoberfläche treffen?',
        akzeptiert: ['Einfallswinkel', 'Einfallswinkel der Sonnenstrahlen'],
        nicht: ['Breitenkreis', 'Wendekreis', 'Polarkreis'],
        erkl: 'Vom Einfallswinkel hängt das Klima eines Ortes am stärksten ab.'
      },
      {
        id: 'zonen-u3', typ: 'luecke', abb: 'einfallswinkel',
        frage: 'Einfallswinkel und Erwärmung: Wähle die passenden Wörter.',
        text: 'Am Äquator treffen die Sonnenstrahlen {steil|flach} auf die Erdoberfläche. Das Licht verteilt sich auf eine {kleine|große} Fläche, deshalb erwärmt sich der Boden {stark|schwach|gar nicht}. Zu den Polen hin wird der Einfallswinkel immer {flacher|steiler}. Entlang eines {Breitenkreises|Meridians} bleibt der Einfallswinkel gleich.',
        erkl: 'Steiler Einfall: gleiche Lichtmenge auf kleiner Fläche, starke Erwärmung. In Ost-West-Richtung, also entlang der Breitenkreise, ändert sich der Winkel nicht.'
      },
      {
        id: 'zonen-u4', typ: 'behauptung',
        aussage: 'Am Äquator ist es so warm, weil er näher an der Sonne liegt als die Pole.',
        stimmt: false,
        gruende: [
          'Entscheidend ist der Einfallswinkel: Am Äquator treffen die Strahlen steil auf und erwärmen eine kleine Fläche stark.',
          'Das stimmt, denn wegen der Kugelform liegt der Äquator deutlich näher an der Sonne als die Pole.',
          'Das stimmt nicht, denn am Äquator gibt es mehr Wolken, und die halten die Wärme am Boden fest.'
        ],
        richtig: 0,
        erkl: 'Der Abstand zur Sonne ist für Äquator und Pole praktisch gleich. Was zählt, ist der Winkel, in dem das Licht auftrifft.'
      },
      {
        id: 'zonen-u5', typ: 'beschriften', abb: 'globus',
        frage: 'Beschrifte die besonderen Breitenkreise auf dem Globus.',
        strukturen: ['polarkreis_n', 'wendekreis_n', 'aequator', 'wendekreis_s', 'polarkreis_s'],
        erkl: 'Von Norden nach Süden: nördlicher Polarkreis (66,5° N), nördlicher Wendekreis (23,5° N), Äquator (0°), südlicher Wendekreis (23,5° S), südlicher Polarkreis (66,5° S).'
      },
      {
        id: 'zonen-u6', typ: 'zahl',
        frage: 'Auf welcher geographischen Breite liegt der nördliche Wendekreis? Gib die Gradzahl an.',
        antwort: 23.5, einheit: '° N',
        erkl: 'Die Wendekreise liegen bei 23,5° N und 23,5° S. Bei 66,5° liegen die Polarkreise.'
      },
      {
        id: 'zonen-u7', typ: 'zahl',
        frage: 'Auf welcher geographischen Breite liegt der südliche Polarkreis? Gib die Gradzahl an.',
        antwort: 66.5, einheit: '° S',
        erkl: 'Die Polarkreise liegen bei 66,5° N und 66,5° S. Die Zahl 23,5° gehört zu den Wendekreisen.'
      },
      {
        id: 'zonen-u8', typ: 'zahl',
        frage: 'Der Nordpol liegt bei 90° N. Wie viele Breitengrade liegt der nördliche Polarkreis vom Nordpol entfernt?',
        antwort: 23.5, einheit: '°',
        erkl: '90° − 66,5° = 23,5°. Der Polarkreis liegt also genauso weit vom Pol entfernt wie der Wendekreis vom Äquator.'
      },
      {
        id: 'zonen-u9', typ: 'antippen', abb: 'welt', abbOpts: { zonen: false },
        frage: 'Tippe auf der Karte den nördlichen Wendekreis an.',
        auswahl: ['polarkreis_n', 'wendekreis_n', 'aequator', 'wendekreis_s'], richtig: 'wendekreis_n',
        erkl: 'Der nördliche Wendekreis (23,5° N) liegt zwischen dem Äquator und dem nördlichen Polarkreis. Er verläuft durch die Sahara.'
      },
      {
        id: 'zonen-u10', typ: 'antippen', abb: 'welt',
        frage: 'Wo liegt die tropische Zone? Tippe die richtige Nummer an.',
        auswahl: ['zone_tropisch', 'zone_gemaessigt', 'zone_subpolar', 'zone_polar', 'zone_gemaessigt_s'], richtig: 'zone_tropisch',
        erkl: 'Die tropische Zone liegt beiderseits des Äquators, ungefähr zwischen den beiden Wendekreisen.'
      },
      {
        id: 'zonen-u11', typ: 'antippen', abb: 'welt', abbOpts: { zonen: false },
        frage: 'Auf dieser Karte fehlen die Farben. Wo liegt die subpolare Zone?',
        auswahl: ['zone_subpolar', 'zone_gemaessigt', 'zone_polar', 'zone_tropisch'], richtig: 'zone_subpolar',
        erkl: 'Die subpolare Zone folgt nördlich auf die gemäßigte Zone und liegt ungefähr im Bereich des nördlichen Polarkreises. Noch weiter nördlich beginnt die polare Zone.'
      },
      {
        id: 'zonen-u12', typ: 'antippen', abb: 'welt',
        frage: 'Welcher dieser Orte liegt in der polaren Zone?',
        auswahl: ['ort_barrow', 'ort_hamburg', 'ort_jaunde', 'ort_kuching'], richtig: 'ort_barrow',
        erkl: 'Barrow liegt in Alaska an der Küste des Nordpolarmeers, auf etwa 71° N. Seine Jahresmitteltemperatur beträgt −10,2 °C, liegt also unter −10 °C.'
      },
      {
        id: 'zonen-u13', typ: 'antippen', abb: 'welt',
        frage: 'Auch auf der Südhalbkugel gibt es Klimazonen. Wo liegt dort die gemäßigte Zone?',
        auswahl: ['zone_gemaessigt_s', 'zone_subtropisch_s', 'zone_tropisch', 'zone_gemaessigt'], richtig: 'zone_gemaessigt_s',
        erkl: 'Vom Äquator nach Süden folgen dieselben Zonen wie im Norden. Die gemäßigte Zone der Südhalbkugel liegt zum Beispiel im Süden Südamerikas. Die andere gemäßigte Zone auf der Karte liegt auf der Nordhalbkugel.'
      },
      {
        id: 'zonen-u14', typ: 'reihenfolge',
        frage: 'Ordne die Klimazonen vom Äquator bis zum Nordpol.',
        schritte: ['tropische Zone', 'subtropische Zone', 'gemäßigte Zone', 'subpolare Zone', 'polare Zone'],
        erkl: 'Vom Äquator zum Pol wird der Einfallswinkel immer flacher, und es wird kälter. Auf der Südhalbkugel ist die Reihenfolge gleich.'
      },
      {
        id: 'zonen-u15', typ: 'beschriften', abb: 'globus',
        frage: 'Beschrifte die Klimazonen der Nordhalbkugel auf dem Globus.',
        strukturen: ['zone_tropisch', 'zone_subtropisch', 'zone_gemaessigt', 'zone_subpolar', 'zone_polar'],
        erkl: 'Vom Äquator nach Norden: tropische, subtropische, gemäßigte, subpolare und polare Zone.'
      },
      {
        id: 'zonen-u16', typ: 'zuordnen',
        frage: 'Ordne jedem Kennzeichen die passende Klimazone zu (M3 im Buch).',
        paare: [
          ['unter −10 °C, der geringe Niederschlag fällt überwiegend als Schnee', 'polare Zone'],
          ['−10 °C bis 0 °C, kurze, frostfreie Sommer und lange, kalte Winter', 'subpolare Zone'],
          ['0 °C bis 12 °C, Niederschläge meist das ganze Jahr, ausgeprägte Jahreszeiten', 'gemäßigte Zone'],
          ['12 °C bis 24 °C, meist heiße, trockene Sommer und milde, feuchte Winter', 'subtropische Zone'],
          ['ganzjährig über 24 °C, keine Jahreszeiten, in weiten Gebieten Regen- und Trockenzeiten', 'tropische Zone']
        ],
        erkl: 'Die Zonen unterscheiden sich vor allem in der Jahresmitteltemperatur. Merke die Grenzen −10 °C, 0 °C, 12 °C und 24 °C.'
      },
      {
        id: 'zonen-u17', typ: 'sortieren',
        frage: 'Ordne die Orte nach ihrer Jahresmitteltemperatur T den Klimazonen zu (Mittelwerte 1991–2020).',
        kategorien: ['polar', 'subpolar', 'gemäßigt', 'subtropisch', 'tropisch'],
        items: [
          ['Barrow (Alaska, USA): T = −10,2 °C', 0],
          ['Kiruna (Schweden): T = −0,4 °C', 1],
          ['Hamburg: T = 9,7 °C', 2],
          ['Algier (Algerien): T = 18,2 °C', 3],
          ['Ouargla (Algerien): T = 23,4 °C', 3],
          ['Bangui (Zentralafrikanische Republik): T = 25,8 °C', 4],
          ['Manaus (Brasilien): T = 27,4 °C', 4]
        ],
        erkl: 'Grenzen nach M3: unter −10 °C polar, −10 bis 0 °C subpolar, 0 bis 12 °C gemäßigt, 12 bis 24 °C subtropisch, über 24 °C tropisch. Knapp: Barrow liegt mit −10,2 °C gerade unter −10 °C, Ouargla mit 23,4 °C knapp unter 24 °C.'
      },
      {
        id: 'zonen-u18', typ: 'behauptung',
        aussage: 'Orte auf demselben Breitenkreis liegen immer in derselben Klimazone.',
        stimmt: false,
        gruende: [
          'Meist haben sie ein ähnliches Klima. Aber die Zonen verlaufen nicht genau parallel: Lage zum Meer, Meeresströmungen und Gebirge verschieben sie.',
          'Das stimmt, denn entlang eines Breitenkreises bleibt der Einfallswinkel gleich, und nur er bestimmt das Klima.',
          'Orte auf demselben Breitenkreis haben ganz verschiedenes Klima, weil sich der Einfallswinkel in Ost-West-Richtung stark ändert.'
        ],
        richtig: 0,
        erkl: 'Der Einfallswinkel ist der wichtigste Einfluss, aber nicht der einzige. Deshalb ragen die Zonen zum Teil in benachbarte Zonen hinein.'
      },
      {
        id: 'zonen-u19', typ: 'mehrfach',
        frage: 'Warum verlaufen die Klimazonen in der Realität nicht genau parallel? Wähle alle Gründe, die im Buch genannt werden.',
        optionen: ['die Lage zum Meer', 'warme und kalte Meeresströmungen', 'hohe Gebirge', 'die Grenzen der Staaten', 'die Lage in Ost-West-Richtung'],
        richtig: [0, 1, 2],
        erkl: 'Lage zum Meer, Meeresströmungen und Gebirge beeinflussen das Klima. Staatsgrenzen spielen keine Rolle, und in Ost-West-Richtung bleibt der Einfallswinkel gleich.'
      },
      {
        id: 'zonen-u20', typ: 'wahl', operatorTraining: true,
        frage: 'Die Aufgabe lautet: „<strong>Verorte</strong> die tropische Zone.“ Welche Antwort erfüllt den Arbeitsauftrag am besten?',
        optionen: [
          'Die tropische Zone liegt beiderseits des Äquators, ungefähr zwischen dem nördlichen und dem südlichen Wendekreis (23,5° N und 23,5° S), zum Beispiel in Südamerika und Afrika.',
          'In der tropischen Zone ist es ganzjährig über 24 °C warm. Es gibt keine Jahreszeiten, aber in weiten Gebieten wechseln sich Regenzeiten und Trockenzeiten ab.',
          'Die tropische Zone liegt im Süden der Erde, weit weg von Europa. Dort ist es das ganze Jahr heiß, und überall wachsen dichte Regenwälder.',
          'Die tropische Zone ist warm, weil die Sonnenstrahlen dort steil einfallen. Das Licht verteilt sich auf eine kleine Fläche und erwärmt sie stark.'
        ],
        richtig: 0,
        erkl: 'Verorten heißt: die Lage genau angeben, mit Breitenkreisen, Kontinenten und Himmelsrichtung. Die zweite Antwort beschreibt das Klima, die dritte ist ungenau und falsch, die vierte erklärt.'
      },
      {
        id: 'zonen-u21', typ: 'zahl',
        frage: 'Wie viele Breitengrade liegen zwischen dem nördlichen und dem südlichen Wendekreis?',
        antwort: 47, einheit: '°',
        erkl: '23,5° nördlich plus 23,5° südlich des Äquators: 23,5° + 23,5° = 47°. So breit ist die tropische Zone im vereinfachten Globus.'
      }
    ],

    erklaeren: [
      {
        id: 'zonen-e1', operator: 'erklaeren',
        frage: 'Erkläre, warum es am Äquator wärmer ist als an den Polen. (vgl. Buch S. 22)',
        abb: 'einfallswinkel',
        tipp: 'Denk an die Taschenlampe: gleich viel Licht, mal steil, mal schräg. Verknüpfe Ursache und Folge mit „weil“ oder „deshalb“.',
        begriffe: [
          { name: 'Einfallswinkel', muster: ['einfallswinkel'] },
          { name: 'Kugel', muster: ['kugel'] },
          { name: 'steil', muster: ['steil', 'senkrecht'] },
          { name: 'flach', muster: ['flach', 'schraeg'] },
          { name: 'Fläche', muster: ['flaeche'] },
          { name: 'Erwärmung', muster: ['erwaerm', 'erhitz'] }
        ],
        punkte: [
          { text: 'Das Klima eines Ortes hängt am stärksten vom Einfallswinkel der Sonnenstrahlen ab.', p: 1 },
          { text: 'Weil die Erde eine Kugel ist, treffen die Strahlen am Äquator steil auf, zu den Polen hin immer flacher.', p: 1 },
          { text: 'Bei steilem Einfall verteilt sich die gleiche Lichtmenge auf eine kleine Fläche. Der Boden erwärmt sich stark.', p: 1 },
          { text: 'Bei flachem Einfall verteilt sie sich auf eine große Fläche. Die Erwärmung ist schwach, deshalb ist es an den Polen kalt.', p: 1 },
          { text: 'Folge: am Äquator die tropische Zone (über 24 °C), an den Polen die polare Zone (unter −10 °C).', p: 1 },
          { text: 'Die Gründe sind mit „weil“ oder „deshalb“ verknüpft, also erklärt und nicht nur beschrieben.', p: 1 }
        ],
        muster: '<p>Das Klima eines Ortes hängt am stärksten vom Einfallswinkel der Sonnenstrahlen ab. Weil die Erde eine Kugel ist, treffen die Strahlen nicht überall im gleichen Winkel auf. Am Äquator fallen sie steil ein, zu den Polen hin wird der Einfallswinkel immer flacher.</p>' +
          '<p>Bei steilem Einfall verteilt sich die gleiche Lichtmenge auf eine kleine Fläche. Deshalb erwärmt sich der Boden am Äquator stark. An den Polen treffen die Strahlen flach auf, das Licht verteilt sich auf eine große Fläche, und der Boden erwärmt sich nur schwach. Das ist wie bei einer Taschenlampe, die man schräg hält: Der Lichtfleck wird größer und schwächer.</p>' +
          '<p>Deshalb liegt am Äquator die tropische Zone mit über 24 °C, an den Polen dagegen die polare Zone mit unter −10 °C.</p>'
      },
      {
        id: 'zonen-e2', operator: 'erklaeren',
        material: '<p>Du fliegst im Januar von Jaunde (Kamerun) westwärts nach Manaus (Brasilien) und stellst kaum klimatische Unterschiede fest. Fliegst du die gleiche Strecke nach Norden zum Isfjord auf Spitzbergen (Norwegen), ist es dort etwa 35 °C kälter als in Jaunde.</p>',
        frage: 'Erkläre, warum es in Jaunde und Manaus ähnlich warm ist, am Isfjord aber viel kälter. (Buch S. 22, Einstieg)',
        abb: 'welt', abbOpts: { zonen: false, orte: ['jaunde', 'manaus', 'isfjord'], ortNamen: true },
        tipp: 'Vergleiche die Richtung der beiden Flüge. Was passiert mit dem Einfallswinkel, wenn du nach Westen fliegst, und was, wenn du nach Norden fliegst?',
        begriffe: [
          { name: 'Äquator', muster: ['aequator'] },
          { name: 'Breitenkreis', muster: ['breitenkreis', 'breitengrad', 'breite'] },
          { name: 'Einfallswinkel', muster: ['einfallswinkel'] },
          { name: 'Polarkreis', muster: ['polarkreis'] },
          { name: 'tropische Zone', muster: ['tropisch', 'tropen'] }
        ],
        punkte: [
          { text: 'Jaunde und Manaus liegen beide nahe am Äquator, also auf ähnlicher geographischer Breite.', p: 1 },
          { text: 'Der Flug nach Westen führt ungefähr entlang der Breitenkreise. Dort bleibt der Einfallswinkel der Sonnenstrahlen gleich.', p: 1 },
          { text: 'Deshalb haben beide Orte ein ähnliches Klima. Beide liegen in der tropischen Zone (ganzjährig über 24 °C).', p: 1 },
          { text: 'Der Flug nach Spitzbergen führt nach Norden. Spitzbergen liegt weit nördlich des nördlichen Polarkreises.', p: 1 },
          { text: 'In Nord-Süd-Richtung wird der Einfallswinkel immer flacher. Das Licht verteilt sich auf eine große Fläche, die Erwärmung ist schwach.', p: 1 },
          { text: 'Ergebnis: Nicht die Entfernung entscheidet, sondern die Richtung (Breitenlage).', p: 1 }
        ],
        muster: '<p>Jaunde in Kamerun und Manaus in Brasilien liegen beide nahe am Äquator, Jaunde knapp nördlich, Manaus knapp südlich davon. Der Flug von Jaunde nach Manaus führt nach Westen, also ungefähr entlang der Breitenkreise. Entlang eines Breitenkreises bleibt der Einfallswinkel der Sonnenstrahlen gleich. Deshalb ist das Klima an beiden Orten ähnlich: Beide liegen in der tropischen Zone und sind das ganze Jahr warm.</p>' +
          '<p>Der Flug zum Isfjord führt dagegen nach Norden. Spitzbergen liegt weit nördlich des nördlichen Polarkreises. In Nord-Süd-Richtung wird der Einfallswinkel immer flacher. Das Sonnenlicht verteilt sich dort auf eine große Fläche und erwärmt den Boden nur schwach. Deshalb ist es auf Spitzbergen viel kälter. Es kommt also nicht auf die Entfernung an, sondern auf die Richtung.</p>'
      },
      {
        id: 'zonen-e3', operator: 'verorten',
        frage: 'Verorte die tropische Zone.',
        abb: 'welt', abbOpts: { linienText: true },
        tipp: 'Nenne die Breitenkreise, die Halbkugeln, Beispiele für Kontinente oder Gebiete und die Nachbarzonen.',
        begriffe: [
          { name: 'Äquator', muster: ['aequator'] },
          { name: 'Wendekreis', muster: ['wendekreis'] },
          { name: '23,5°', muster: ['23 5', '23,5'] },
          { name: 'Nord- und Südhalbkugel', muster: ['halbkugel', 'beiderseits', 'noerdlich und suedlich'] },
          { name: 'subtropische Zone', muster: ['subtrop'] }
        ],
        punkte: [
          { text: 'Die tropische Zone liegt beiderseits des Äquators, also auf der Nord- und der Südhalbkugel.', p: 1 },
          { text: 'Sie reicht ungefähr vom nördlichen Wendekreis (23,5° N) bis zum südlichen Wendekreis (23,5° S).', p: 1 },
          { text: 'In der Realität verlaufen ihre Grenzen nicht genau an den Wendekreisen.', p: 1 },
          { text: 'Beispiele: das Amazonasgebiet in Südamerika (Manaus), große Teile Afrikas (Jaunde), Teile Süd- und Südostasiens, der Norden Australiens.', p: 1 },
          { text: 'Nach Norden und Süden schließt jeweils die subtropische Zone an.', p: 1 }
        ],
        muster: '<p>Die tropische Zone liegt beiderseits des Äquators, also sowohl auf der Nord- als auch auf der Südhalbkugel. Sie reicht ungefähr vom nördlichen Wendekreis bei 23,5° N bis zum südlichen Wendekreis bei 23,5° S. In der Realität verlaufen ihre Grenzen aber nicht genau an den Wendekreisen.</p>' +
          '<p>Zur tropischen Zone gehören zum Beispiel das Amazonasgebiet in Südamerika mit Manaus, große Teile Afrikas wie die Gegend um Jaunde in Kamerun, Teile Süd- und Südostasiens und der Norden Australiens. Nördlich und südlich schließt jeweils die subtropische Zone an.</p>'
      }
    ],

    bericht: {
      wissen: [
        {
          id: 'zonen-bw1', typ: 'antippen', abb: 'welt', abbOpts: { zonen: false },
          frage: 'Auf der Karte fehlen die Farben. Wo liegt die gemäßigte Zone der Nordhalbkugel?',
          auswahl: ['zone_gemaessigt', 'zone_subtropisch', 'zone_subpolar', 'zone_polar'], richtig: 'zone_gemaessigt',
          erkl: 'Die gemäßigte Zone liegt in den mittleren Breiten, zwischen subtropischer und subpolarer Zone. Auch Hamburg liegt in ihr.'
        },
        {
          id: 'zonen-bw2', typ: 'antippen', abb: 'welt', abbOpts: { zonen: false },
          frage: 'Tippe den südlichen Wendekreis an.',
          auswahl: ['polarkreis_n', 'wendekreis_n', 'aequator', 'wendekreis_s'], richtig: 'wendekreis_s',
          erkl: 'Der südliche Wendekreis liegt bei 23,5° S, südlich des Äquators.'
        },
        {
          id: 'zonen-bw3', typ: 'zuordnen',
          frage: 'Ordne jedem Breitenkreis seine Lage zu.',
          paare: [['Äquator', '0°'], ['nördlicher Wendekreis', '23,5° N'], ['südlicher Wendekreis', '23,5° S'], ['nördlicher Polarkreis', '66,5° N'], ['südlicher Polarkreis', '66,5° S']],
          erkl: 'Wendekreise bei 23,5°, Polarkreise bei 66,5°, jeweils nördlich (N) oder südlich (S) des Äquators.'
        },
        {
          id: 'zonen-bw4', typ: 'wahl', fest: true,
          frage: 'Ein Ort hat eine Jahresmitteltemperatur von 8 °C. In welcher Klimazone liegt er?',
          optionen: ZONEN.slice(), richtig: 2,
          erkl: '8 °C liegt zwischen 0 °C und 12 °C: gemäßigte Zone, wie Hamburg mit 9,7 °C.'
        },
        {
          id: 'zonen-bw5', typ: 'luecke',
          frage: 'Kennzeichen der Klimazonen: Wähle die passenden Wörter.',
          text: 'In der {polaren|subtropischen|tropischen} Zone fällt der geringe Niederschlag überwiegend als Schnee. In der {subtropischen|polaren|gemäßigten} Zone sind die Sommer meist heiß und trocken, die Winter mild und feucht. In der {tropischen|gemäßigten|subpolaren} Zone gibt es keine Jahreszeiten.',
          erkl: 'Schnee: polare Zone. Heiße, trockene Sommer und milde, feuchte Winter: subtropische Zone. Keine Jahreszeiten: tropische Zone.'
        },
        {
          id: 'zonen-bw6', typ: 'behauptung',
          aussage: 'Je flacher die Sonnenstrahlen auftreffen, desto stärker erwärmt sich die Erdoberfläche.',
          stimmt: false,
          gruende: [
            'Umgekehrt: Bei flachem Einfall verteilt sich das Licht auf eine große Fläche, die Erwärmung ist schwach.',
            'Das stimmt, denn flache Strahlen bleiben länger an einem Ort und heizen ihn deshalb stärker auf.',
            'Das stimmt, denn an den Polen ist der Einfallswinkel am flachsten, und dort ist es am wärmsten.'
          ],
          richtig: 0,
          erkl: 'Steil heißt: kleine Fläche, starke Erwärmung. Flach heißt: große Fläche, schwache Erwärmung.'
        },
        {
          id: 'zonen-bw7', typ: 'zahl',
          frage: 'Bis zu welcher Jahresmitteltemperatur reicht die subtropische Zone? Gib die Zahl in °C an.',
          antwort: 24, einheit: '°C',
          erkl: 'Subtropische Zone: 12 °C bis 24 °C. Darüber beginnt die tropische Zone.'
        }
      ],
      schreiben: [
        {
          id: 'zonen-bs1', operator: 'erklaeren',
          frage: 'Erkläre, warum es am Äquator wärmer ist als an den Polen und warum sich die Klimazonen wie Gürtel um die Erde ziehen.',
          begriffe: [
            { name: 'Einfallswinkel', muster: ['einfallswinkel'] },
            { name: 'steil', muster: ['steil', 'senkrecht'] },
            { name: 'flach', muster: ['flach', 'schraeg'] },
            { name: 'Fläche', muster: ['flaeche'] },
            { name: 'Breitenkreis', muster: ['breitenkreis', 'breitengrad'] },
            { name: 'Klimazone', muster: ['klimazone'] }
          ],
          punkte: [
            { text: 'Das Klima eines Ortes hängt am stärksten vom Einfallswinkel der Sonnenstrahlen ab.', p: 1 },
            { text: 'Weil die Erde eine Kugel ist, treffen die Strahlen am Äquator steil auf, zu den Polen hin immer flacher.', p: 1 },
            { text: 'Bei steilem Einfall verteilt sich die gleiche Lichtmenge auf eine kleine Fläche. Der Boden erwärmt sich stark.', p: 1 },
            { text: 'Bei flachem Einfall verteilt sie sich auf eine große Fläche. Die Erwärmung ist schwach, deshalb ist es an den Polen kalt.', p: 1 },
            { text: 'Entlang eines Breitenkreises (Ost-West-Richtung) bleibt der Einfallswinkel gleich. Orte auf demselben Breitenkreis haben deshalb ähnliches Klima.', p: 1 },
            { text: 'Daraus ergeben sich fünf gürtelartige Klimazonen, von der tropischen Zone am Äquator bis zur polaren Zone an den Polen.', p: 1 },
            { text: 'Die Gründe sind mit „weil“ oder „deshalb“ verknüpft, also erklärt und nicht nur beschrieben.', p: 1 }
          ],
          muster: '<p>Das Klima eines Ortes hängt am stärksten vom Einfallswinkel der Sonnenstrahlen ab. Weil die Erde eine Kugel ist, treffen die Strahlen am Äquator steil auf. Zu den Polen hin wird der Einfallswinkel immer flacher.</p>' +
            '<p>Bei steilem Einfall verteilt sich die gleiche Lichtmenge auf eine kleine Fläche, deshalb erwärmt sich der Boden am Äquator stark. Bei flachem Einfall verteilt sich das Licht auf eine große Fläche, die Erwärmung ist schwach. Deshalb ist es an den Polen kalt.</p>' +
            '<p>Der Einfallswinkel ändert sich aber nur in Nord-Süd-Richtung. Entlang eines Breitenkreises, also in Ost-West-Richtung, bleibt er gleich. Orte auf demselben Breitenkreis haben deshalb ähnliche klimatische Bedingungen. So entstehen fünf Klimazonen, die sich wie Gürtel um die Erde ziehen: von der tropischen Zone am Äquator über die subtropische, gemäßigte und subpolare Zone bis zur polaren Zone an den Polen.</p>'
        }
      ]
    },

    funk: [
      { id: 'zonen-f1', aussage: 'Der nördliche Wendekreis liegt bei 23,5° nördlicher Breite.', stimmt: true, erkl: 'Richtig. Die Wendekreise liegen bei 23,5° N und 23,5° S.' },
      { id: 'zonen-f2', aussage: 'Die Polarkreise liegen bei 23,5° Breite.', stimmt: false, erkl: 'Die Polarkreise liegen bei 66,5°. Bei 23,5° liegen die Wendekreise.' },
      { id: 'zonen-f3', aussage: 'Am Äquator fallen die Sonnenstrahlen flacher ein als an den Polen.', stimmt: false, erkl: 'Umgekehrt: Am Äquator steil, zu den Polen hin immer flacher.' },
      { id: 'zonen-f4', aussage: 'Entlang eines Breitenkreises bleibt der Einfallswinkel der Sonne gleich.', stimmt: true, erkl: 'Richtig. Er ändert sich nur in Nord-Süd-Richtung.' },
      { id: 'zonen-f5', aussage: 'Die subtropische Zone hat eine Jahresmitteltemperatur zwischen 12 °C und 24 °C.', stimmt: true, erkl: 'Richtig, mit meist heißen, trockenen Sommern und milden, feuchten Wintern.' },
      { id: 'zonen-f6', aussage: 'Hamburg liegt in der subpolaren Zone.', stimmt: false, erkl: 'Hamburg liegt in der gemäßigten Zone (T = 9,7 °C).' },
      { id: 'zonen-f7', aussage: 'In der gemäßigten Zone fallen meist das ganze Jahr Niederschläge, und es gibt ausgeprägte Jahreszeiten.', stimmt: true, erkl: 'Richtig. Das ist ein Kennzeichen der gemäßigten Zone (0 °C bis 12 °C).' },
      { id: 'zonen-f8', aussage: 'In der polaren Zone fällt der Niederschlag überwiegend als Regen.', stimmt: false, erkl: 'Der geringe Niederschlag fällt dort überwiegend als Schnee.' },
      { id: 'zonen-f9', aussage: 'Die Klimazonen verlaufen in der Realität genau parallel zum Äquator.', stimmt: false, erkl: 'Nur im vereinfachten Globus. Meer, Meeresströmungen und Gebirge verschieben die Grenzen.' },
      { id: 'zonen-f10', aussage: 'Man unterscheidet fünf Klimazonen.', stimmt: true, erkl: 'Richtig: polar, subpolar, gemäßigt, subtropisch, tropisch.' },
      { id: 'zonen-f11', aussage: 'In der tropischen Zone gibt es einen Sommer und einen kalten Winter.', stimmt: false, erkl: 'In den Tropen gibt es keine Jahreszeiten, aber in weiten Gebieten Regen- und Trockenzeiten.' }
    ],

    souvenirs: [
      {
        id: 'zonen-s1', titel: 'Ein eisfreier Hafen nördlich des Polarkreises',
        text: '<p>Narvik in Nordnorwegen liegt auf etwa 68° N, also nördlich des Polarkreises. Trotzdem ist sein Hafen eisfrei. Seit 1903 wird hier Eisenerz verschifft, das mit der Bahn aus Kiruna in Schweden kommt.</p>' +
          '<p>Der Grund ist eine warme Meeresströmung, ein Ausläufer des Nordatlantikstroms, oft Golfstrom genannt. Sie macht das Klima in Norwegen viel milder als zum Beispiel in Alaska, das gleich weit im Norden liegt. Genau das meint das Buch mit „warmen Meeresströmungen“.</p>',
        nachweis: 'Store norske leksikon: Artikel „Narvik“ (G. Thorsnæs, L. Engerengen) und „Golfstrømmen“ (K. Barthel), Stand 2026'
      }
    ]
  });

  Object.assign(W.lexikon, {
    'Einfallswinkel': 'Winkel, in dem die Sonnenstrahlen auf die Erdoberfläche treffen. Am Äquator steil, zu den Polen hin immer flacher. Je steiler, desto stärker die Erwärmung.',
    'Breitenkreis': 'Gedachte Linie, die parallel zum Äquator rund um die Erde läuft. Alle Orte auf einem Breitenkreis haben dieselbe geographische Breite, zum Beispiel 23,5° N.',
    'Meridian': 'Längenkreis: gedachte Linie vom Nordpol zum Südpol. Entlang eines Meridians (Nord-Süd-Richtung) ändert sich der Einfallswinkel der Sonne.',
    'Äquator': 'Breitenkreis bei 0°. Er teilt die Erde in die Nord- und die Südhalbkugel.',
    'Wendekreis': 'Breitenkreis bei 23,5° nördlicher und 23,5° südlicher Breite. Zwischen den beiden Wendekreisen liegt die tropische Zone.',
    'Polarkreis': 'Breitenkreis bei 66,5° nördlicher und 66,5° südlicher Breite, also 23,5° vom Pol entfernt.',
    'Klimazone': 'Gebiet mit ähnlichem Klima, das sich wie ein Gürtel um die Erde zieht. Es gibt fünf: polare, subpolare, gemäßigte, subtropische und tropische Zone.',
    'Jahresmitteltemperatur': 'Durchschnitt der zwölf Monatsmitteltemperaturen eines Ortes, im Klimadiagramm T. Nach ihr unterscheidet man die Klimazonen.',
    'Meeresströmung': 'Strömung im Meer, die warmes oder kaltes Wasser über weite Strecken transportiert. Sie beeinflusst das Klima an den Küsten.'
  });
})();
