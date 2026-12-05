/* Station 1: Wetterstation Hamburg. Wetter, Witterung und Klima, Klimaelemente und Klimafaktoren,
   Klimadiagramm lesen, zeichnen (Werkstatt) und auswerten (Buch S. 12/13, Checkliste 1).
   Alle Zahlen zu den Orten stammen aus js/inhalt/klimadaten.js, die Kopfzeile von Wacken aus dem Buch (S. 13, M4). */
(function () {
  'use strict';
  var W = (window.W = window.W || {});
  var K = W.klima, O = W.klimaOrte;

  /** Datentabelle eines Ortes für das Material (zwei Halbjahre untereinander, damit sie aufs Handy passt). */
  function tabelle(id) {
    var o = O[id];
    function halb(von) {
      var monate = K.KURZ.slice(von, von + 6).map(function (k) { return '<th>' + k + '</th>'; }).join('');
      var t = o.t.slice(von, von + 6).map(function (v) { return '<td>' + K.zahl(v, 1) + '</td>'; }).join('');
      var n = o.n.slice(von, von + 6).map(function (v) { return '<td>' + v + '</td>'; }).join('');
      return '<tr><th></th>' + monate + '</tr><tr><th>°C</th>' + t + '</tr><tr><th>mm</th>' + n + '</tr>';
    }
    return '<p><strong>' + o.name + '</strong> (' + o.land + '), ' + o.hoehe + ' m ü. M., ' + o.koord + '</p>' +
      '<table><tbody>' + halb(0) + halb(6) + '</tbody></table>';
  }

  var WACKEN = '<p><strong>M2 (Wettervorhersage, nach einem Radiobericht):</strong> Nach dem heißen und sonnigen ersten Tag des Open Air Festivals mit über 34 °C am Donnerstag nimmt am Freitag die Schwüle zu. Am späten Nachmittag gibt es Gewitterregen, stellenweise fallen bis zu 40 mm Regen in einer Stunde. Am Samstag erleben die etwa 75 000 Besucher bei 20 °C bis 25 °C einen meist sonnigen Abschlusstag mit einigen Schauern. Am Sonntag bleibt es bei der Abreise trocken, bei Temperaturen um die 30 °C.</p>' +
    '<p><strong>M4 (Kopfzeile des Klimadiagramms):</strong> Wacken/Deutschland, 26 m ü. M., 54°1\'N/9°23\'O, T = 9,0 °C, N = 773 mm</p>';

  var ZONEN = ['polare Zone', 'subpolare Zone', 'gemäßigte Zone', 'subtropische Zone', 'tropische Zone'];

  /** Zwischen Zahl und Einheit ein geschütztes Leerzeichen, damit „9,0 °C“ nicht umbricht. */
  function festeEinheiten(x) {
    if (typeof x === 'string') return x.replace(/(\d) (°C|mm\b|m ü\. M\.)/g, '$1\u00a0$2');
    if (Array.isArray(x)) return x.map(festeEinheiten);
    if (x && typeof x === 'object') { var o = {}; Object.keys(x).forEach(function (k) { o[k] = festeEinheiten(x[k]); }); return o; }
    return x;
  }

  W.stationen.push(festeEinheiten({
    id: 'wetter', nr: 1, titel: 'Wetterstation', ort: 'Hamburg', thema: 'Wetter, Klima und Klimadiagramm', buch: 'S. 12/13', checkliste: 1,
    werkstattPflicht: true,
    pilotin: 'Erster Halt, noch am Boden: die Wetterstation in Hamburg. Ohne Klimadiagramme fliegen wir blind, also lernst du hier, sie zu lesen, zu zeichnen und auszuwerten.',
    leitfrage: 'Was unterscheidet Wetter, Witterung und Klima, und wie erstellst du ein Klimadiagramm nach Daten und wertest es aus?',

    karten: [
      {
        titel: 'Wetter, Witterung und Klima',
        abb: 'wetter-zeit', abbOpts: { beschriftet: true },
        text: '<p>Heute scheint die Sonne, morgen regnet es. Den kurzfristigen, messbaren Zustand der <dfn>Troposphäre</dfn> an einem Ort zu einer bestimmten Zeit nennt man <dfn>Wetter</dfn>. Das beständige Wetter über einige Tage bis Wochen heißt <dfn>Witterung</dfn>. Das <dfn>Klima</dfn> ist eine statistische Größe: die durchschnittliche Ausprägung der Klimaelemente an einem Ort über 30 Jahre, zum Beispiel die durchschnittliche Temperatur oder die durchschnittliche Menge des Jahresgesamtniederschlags.</p>' +
          '<p><strong>Beispiel Wacken</strong> (Open Air Festival in Norddeutschland, Buch M2 bis M5):</p>' +
          '<ul><li><strong>Wetter:</strong> Am Donnerstag über 34 °C und Sonne, lange Schlangen am Trinkwasserspender. Am Freitagnachmittag Gewitter mit stellenweise bis zu 40 mm Regen in einer Stunde.</li>' +
          '<li><strong>Witterung:</strong> Fasst man die Festivaltage von Donnerstag bis Sonntag zusammen, beschreibt man die Witterung: insgesamt sommerlich warm bis heiß, aber wechselhaft mit Gewittern und Schauern. Ein Beispiel für beständige Witterung wären zwei Wochen sonnig und trocken.</li>' +
          '<li><strong>Klima:</strong> Das zeigt erst das Klimadiagramm (M4): T = 9,0 °C, N = 773 mm.</li></ul>',
        merk: 'Wetter: Zustand der Troposphäre an einem Ort zu einer bestimmten Zeit. Witterung: beständiges Wetter über einige Tage bis Wochen. Klima: Durchschnitt der Klimaelemente über 30 Jahre.',
        achtung: '<strong>Aufgepasst:</strong> Ein heißer Festivaltag sagt nichts über das Klima. In Wacken war es an einem Tag über 34 °C heiß, die Jahresmitteltemperatur beträgt trotzdem nur 9,0 °C.'
      },
      {
        titel: 'Klimaelemente und Klimafaktoren',
        text: '<p>Mit messbaren Einzelerscheinungen lässt sich das Klima näher beschreiben. Sie heißen <dfn>Klimaelemente</dfn> (M1):</p>' +
          '<ul><li>Lufttemperatur</li><li>Niederschlag (Menge, Art)</li><li>Luftdruck</li><li>Wind (Richtung, Geschwindigkeit)</li><li>Luftfeuchtigkeit</li><li>Bewölkung (Wolkentyp, Bedeckungsgrad)</li></ul>' +
          '<p>Je nachdem, wie die <dfn>Klimafaktoren</dfn> einen Messort prägen, ist das Klima räumlich unterschiedlich: geographische Breitenlage, Lage zum Meer, Höhenlage, Meeresströmungen, Bebauung, <dfn>Exposition</dfn> (Wind, Sonne) und Bodenbedeckung.</p>' +
          '<p>Klimaelemente und Klimafaktoren beeinflussen sich gegenseitig. Im <dfn>Klimasystem</dfn> der Erde stehen Atmosphäre, Land und Gewässer miteinander in Verbindung: Hohe Niederschläge über Land führen zu mehr Verdunstung, dadurch zu mehr Wolken und Niederschlägen, und Flüsse können über die Ufer treten.</p>',
        merk: 'Klimaelemente misst man: Lufttemperatur, Niederschlag, Luftdruck, Wind, Luftfeuchtigkeit, Bewölkung. Klimafaktoren prägen den Ort: Breitenlage, Lage zum Meer, Höhenlage, Meeresströmungen, Bebauung, Exposition, Bodenbedeckung.',
        achtung: '<strong>Aufgepasst:</strong> Klimaelemente kann man an der Wetterstation messen, zum Beispiel in °C oder in mm. Klimafaktoren sind Eigenschaften des Ortes: Wie hoch liegt er, wie nah ist das Meer, ist er bebaut?'
      },
      {
        titel: 'Aufbau eines Klimadiagramms',
        abb: 'kd-aufbau', abbOpts: { beschriftet: true },
        text: '<p>Ein <dfn>Klimadiagramm</dfn> zeigt das Klima eines Ortes auf einen Blick. Das Beispiel zeigt Hamburg mit Mittelwerten aus 30 Jahren (1991 bis 2020).</p>' +
          '<ul><li><strong>Kopfzeile:</strong> Name und Land, Höhe über dem Meer (m ü. M.) und <dfn>Koordinaten</dfn> der Station.</li>' +
          '<li><strong>T</strong> ist die <dfn>Jahresmitteltemperatur</dfn>, <strong>N</strong> der <dfn>Jahresniederschlag</dfn>.</li>' +
          '<li><strong>Links</strong> die Skala für Temperaturwerte in °C (rot), <strong>rechts</strong> die Skala für Niederschlagswerte in mm (blau).</li>' +
          '<li>Die rote <dfn>Temperaturkurve</dfn> verbindet die Monatsmittel der Temperatur.</li>' +
          '<li>Die blauen <dfn>Niederschlagssäulen</dfn> zeigen, wie viel Niederschlag in jedem Monat fällt.</li>' +
          '<li><strong>Unten</strong> stehen die Monate: J F M A M J J A S O N D.</li></ul>',
        merk: 'Teile des Klimadiagramms: Kopfzeile mit Name, Höhe, Koordinaten, T und N; links die Temperaturskala (°C), rechts die Niederschlagsskala (mm); rote Temperaturkurve, blaue Niederschlagssäulen, unten die Monate.',
        achtung: '<strong>Aufgepasst:</strong> Das Klimadiagramm zeigt keine einzelnen Tage, sondern Mittelwerte. Der Juli hat in Hamburg im Mittel 18,3 °C, auch wenn es an einzelnen Tagen viel heißer wird.'
      },
      {
        titel: 'Ein Klimadiagramm zeichnen',
        werkstatt: true,
        text: '<p>In der Klassenarbeit zeichnest du ein Klimadiagramm nach einer Datentabelle. So gehst du vor:</p>' +
          '<ul><li><strong>1. Achsen:</strong> links °C, rechts mm, beide beginnen bei 0 auf derselben Linie. Der Maßstab ist immer <strong>10 °C ≙ 20 mm</strong> (10 °C entsprechen 20 mm). Unten die Monate J bis D.</li>' +
          '<li><strong>2. Säulen:</strong> für jeden Monat eine blaue Säule bis zum Niederschlagswert.</li>' +
          '<li><strong>3. Kurve:</strong> für jeden Monat einen roten Punkt in der Mitte der Spalte, dann die Punkte verbinden.</li>' +
          '<li><strong>4. Kopfzeile:</strong> Name, Land, Höhe und Koordinaten eintragen. <strong>T</strong> ist das Mittel: alle 12 Temperaturen addieren, durch 12 teilen und auf eine Stelle nach dem Komma runden. <strong>N</strong> ist die Summe der 12 Niederschläge.</li></ul>' +
          '<p><strong>Beispiel Hamburg:</strong> Die 12 Temperaturen ergeben zusammen 116,1 °C. 116,1 : 12 = 9,675, gerundet T = 9,7 °C. Die 12 Niederschläge ergeben zusammen N = 772 mm.</p>' +
          '<p>Hat ein Ort Minusgrade, reicht die Temperaturachse unter 0. Die Niederschlagsachse beginnt trotzdem bei 0.</p>',
        merk: 'Maßstab 10 °C ≙ 20 mm. Temperatur als rote Kurve (Punkte in der Monatsmitte), Niederschlag als blaue Säulen. T: Summe der 12 Temperaturen geteilt durch 12. N: Summe der 12 Niederschläge.',
        achtung: '<strong>Aufgepasst:</strong> N wird nicht durch 12 geteilt. Der Jahresniederschlag ist die Summe aller Monate. Nur die Temperatur wird gemittelt.'
      },
      {
        titel: 'Ein Klimadiagramm auswerten',
        diagramm: 'tahoua',
        text: '<p>„Werte das Klimadiagramm aus“ heißt: Schritt für Schritt lesen, die wichtigen Werte nennen und Schlüsse ziehen.</p>' +
          '<ul><li><strong>1. Einordnen:</strong> Wo liegt der Ort? Kontinent, Land, Breitenlage, Höhe.</li>' +
          '<li><strong>2. Temperatur:</strong> T, wärmster und kältester Monat, <dfn>Jahresschwankung</dfn> (wärmster minus kältester Monat).</li>' +
          '<li><strong>3. Niederschlag:</strong> N, regenreichster und regenärmster Monat, Verteilung übers Jahr, <dfn>Regenzeit</dfn> und <dfn>Trockenzeit</dfn>.</li>' +
          '<li><strong>4. Zuordnen und erklären:</strong> Klimazone und Vegetationszone, begründet mit den Werten.</li></ul>' +
          '<p><strong>Regenzeit erkennen:</strong> Ragt die blaue Säule über die rote Kurve, ist der Monat feucht. Bleibt sie darunter, ist er trocken. Das klappt, weil 10 °C und 20 mm auf gleicher Höhe liegen. Im Diagramm von Tahoua (Niger) ragen nur die Säulen von Juli bis September über die Kurve: drei Monate Regenzeit, neun Monate Trockenzeit.</p>' +
          '<p>Wenn ihr im Unterricht andere Schritte oder eine andere Regel gelernt habt, gelten eure.</p>',
        merk: 'Auswerten in vier Schritten: einordnen, Temperatur beschreiben, Niederschlag beschreiben, zuordnen und erklären. Ragt die Säule über die Kurve, ist der Monat feucht (Regenzeit).',
        achtung: '<strong>Aufgepasst:</strong> Die Jahresschwankung ist nicht die Jahresmitteltemperatur. Sie ist der Unterschied zwischen wärmstem und kältestem Monat. In Hamburg: 18,3 °C − 2,0 °C = 16,3 °C.'
      },
      {
        titel: 'Vom Klimadiagramm zur Klimazone',
        text: '<p>Mit der Jahresmitteltemperatur T ordnest du einen Ort einer <dfn>Klimazone</dfn> zu (Buch S. 22, M3):</p>' +
          '<table><thead><tr><th>Klimazone</th><th>Temperatur</th></tr></thead><tbody>' +
          '<tr><td>polare Zone</td><td>unter −10 °C</td></tr>' +
          '<tr><td>subpolare Zone</td><td>−10 °C bis 0 °C</td></tr>' +
          '<tr><td>gemäßigte Zone</td><td>0 °C bis 12 °C</td></tr>' +
          '<tr><td>subtropische Zone</td><td>12 °C bis 24 °C</td></tr>' +
          '<tr><td>tropische Zone</td><td>ganzjährig über 24 °C</td></tr></tbody></table>' +
          '<p>Hamburg hat T = 9,7 °C und liegt damit in der gemäßigten Zone: Niederschläge meist das ganze Jahr, ausgeprägte Jahreszeiten. Algier (18,2 °C) liegt in der subtropischen Zone, Manaus (27,4 °C) in der tropischen Zone.</p>' +
          '<p>In den Tropen ist es überall warm. Dort entscheidet der Niederschlag, welche Vegetationszone passt: Je mehr feuchte Monate, desto dichter die Pflanzendecke, vom Regenwald bis zur Wüste. Mehr dazu an Station 3.</p>',
        merk: 'Klimazone nach T: polar unter −10 °C, subpolar −10 bis 0 °C, gemäßigt 0 bis 12 °C, subtropisch 12 bis 24 °C, tropisch ganzjährig über 24 °C.',
        achtung: '<strong>Aufgepasst:</strong> Klimazone und Vegetationszone sind nicht dasselbe. Die Klimazone ergibt sich aus der Temperatur. Die Vegetationszone beschreibt, was dort wächst, und hängt in den Tropen vor allem vom Niederschlag ab. Im Buch steht bei der tropischen Zone „ganzjährig über 24 °C“. Entscheidend ist die Jahresmitteltemperatur T. Ein einzelner Monat knapp darunter (Tahoua, Januar 23,3 °C) ändert die Zone nicht.'
      }
    ],

    ueben: [
      {
        id: 'wetter-u1', typ: 'sortieren',
        frage: 'Wetter, Witterung oder Klima? Ordne jede Aussage zu.',
        kategorien: ['Wetter', 'Witterung', 'Klima'],
        items: [
          ['Am Donnerstag ist es in Wacken über 34 °C heiß.', 0],
          ['Am Freitagnachmittag fallen stellenweise bis zu 40 mm Regen in einer Stunde.', 0],
          ['Gerade zieht über dem Festivalgelände ein Gewitter auf.', 0],
          ['Zwei Wochen lang bleibt es in Norddeutschland sonnig und trocken.', 1],
          ['Eine Woche lang regnet es in Hamburg fast jeden Tag.', 1],
          ['In Wacken beträgt die Jahresmitteltemperatur 9,0 °C.', 2],
          ['In Hamburg fallen im Mittel aus 30 Jahren 772 mm Niederschlag im Jahr.', 2]
        ],
        erkl: 'Wetter: ein Zeitpunkt oder ein Tag. Witterung: beständiges Wetter über einige Tage bis Wochen. Klima: Mittelwerte aus 30 Jahren.'
      },
      {
        id: 'wetter-u2', typ: 'antippen',
        frage: 'Wo auf der Zeitleiste steht die <strong>Witterung</strong>? Tippe die richtige Nummer an.',
        abb: 'wetter-zeit',
        auswahl: ['wetter', 'witterung', 'klima'], richtig: 'witterung',
        erkl: 'Witterung ist das beständige Wetter über einige Tage bis Wochen, zum Beispiel die vier Festivaltage. Wetter dauert höchstens einen Tag, das Klima umfasst 30 Jahre.'
      },
      {
        id: 'wetter-u3', typ: 'luecke',
        frage: 'Die Begriffe aus dem Buch: Wähle die passenden Wörter.',
        text: 'Das {Wetter|Klima|Witterung} ist der kurzfristige, messbare Zustand der {Troposphäre|Erdkruste|Ozeane} an einem Ort zu einer bestimmten Zeit. Das beständige Wetter über einige Tage bis Wochen heißt {Witterung|Klima|Jahreszeit}. Das Klima ist die durchschnittliche Ausprägung der Klimaelemente an einem Ort über {30 Jahre|3 Jahre|300 Jahre}. Es ist eine {statistische|zufällige|kurzfristige} Größe.',
        erkl: 'Klima beruht auf Messwerten aus 30 Jahren. Deshalb ist es eine statistische Größe und kein Zustand an einem einzelnen Tag.'
      },
      {
        id: 'wetter-u4', typ: 'sortieren',
        frage: 'Klimaelement oder Klimafaktor? Ordne zu (Buch S. 12, M1).',
        kategorien: ['Klimaelement', 'Klimafaktor'],
        items: [
          ['Lufttemperatur', 0], ['Niederschlag', 0], ['Wind', 0], ['Luftfeuchtigkeit', 0], ['Bewölkung', 0],
          ['geographische Breitenlage', 1], ['Lage zum Meer', 1], ['Höhenlage', 1], ['Meeresströmungen', 1], ['Bebauung', 1]
        ],
        erkl: 'Klimaelemente misst man an der Wetterstation. Klimafaktoren sind Eigenschaften des Ortes, die sein Klima prägen.'
      },
      {
        id: 'wetter-u5', typ: 'sortieren',
        material: '<p><strong>Kopfzeile M4 (Buch S. 13):</strong> Wacken/Deutschland, 26 m ü. M., 54°1\'N/9°23\'O, T = 9,0 °C, N = 773 mm</p>',
        frage: 'Ordne die Angaben aus dem Klimadiagramm von Wacken den Oberbegriffen „Klimaelement“ oder „Klimafaktor“ zu (Buch S. 13, A2).',
        kategorien: ['Klimaelement', 'Klimafaktor'],
        items: [
          ['26 m ü. M.', 1],
          ['54°1′ nördliche Breite', 1],
          ['T = 9,0 °C', 0],
          ['N = 773 mm', 0],
          ['die rote Temperaturkurve', 0],
          ['die blauen Niederschlagssäulen', 0]
        ],
        erkl: 'Höhe und Breitengrad beschreiben die Lage: Höhenlage und geographische Breitenlage sind Klimafaktoren (die geographische Länge ist kein Klimafaktor). T, N, Kurve und Säulen zeigen Messwerte von Lufttemperatur und Niederschlag, also Klimaelemente.'
      },
      {
        id: 'wetter-u6', typ: 'beschriften',
        frage: 'Beschrifte das Klimadiagramm von Hamburg wie im Buch (S. 13, M4).',
        abb: 'kd-aufbau',
        strukturen: ['kopf', 't_mittel', 'n_jahr', 'skala_t', 'skala_n', 'kurve', 'saeulen', 'monate'],
        erkl: 'Links und rot: alles zur Temperatur. Rechts und blau: alles zum Niederschlag. Oben die Kopfzeile, unten die Monate.'
      },
      {
        id: 'wetter-u7', typ: 'luecke',
        frage: 'Achsen, Maßstab und Farben: Wähle die passenden Wörter.',
        text: 'Links steht die Achse für {die Temperatur in °C|den Niederschlag in mm|die Höhe in m}, rechts die Achse für {den Niederschlag in mm|die Temperatur in °C|den Wind in km/h}. Der Maßstab ist {10 °C ≙ 20 mm|10 °C ≙ 10 mm|20 °C ≙ 10 mm}. Die Temperatur zeichnet man als {rote Kurve|blaue Säulen|rote Säulen}, den Niederschlag als {blaue Säulen|rote Kurve|blaue Kurve}. Die Temperaturpunkte setzt man {in die Mitte|an den Anfang|an das Ende} jeder Monatsspalte.',
        erkl: 'Rot und links für die Temperatur, blau und rechts für den Niederschlag. 10 °C und 20 mm liegen auf derselben Höhe.'
      },
      {
        id: 'wetter-u8', typ: 'zahl',
        frage: 'Maßstab 10 °C ≙ 20 mm: Die rote Kurve liegt im Mai bei 15 °C. Welcher Wert der Niederschlagsachse liegt auf derselben Höhe?',
        antwort: 30, tol: 0, einheit: 'mm',
        erkl: 'Zu jeder Temperatur gehört der doppelte mm-Wert: 15 °C ≙ 30 mm. Ragt die Säule im Mai über 30 mm hinaus, ist der Monat feucht.'
      },
      {
        id: 'wetter-u9', typ: 'mehrfach',
        frage: 'Was gehört in die Kopfzeile eines Klimadiagramms? Wähle alle richtigen Angaben.',
        optionen: ['Name des Ortes und Land', 'Höhe über dem Meer', 'Koordinaten', 'Jahresmitteltemperatur T', 'Jahresniederschlag N', 'Datum der Messung', 'höchste je gemessene Temperatur', 'Zahl der Sonnenstunden'],
        richtig: [0, 1, 2, 3, 4],
        erkl: 'Die Kopfzeile nennt den Ort (Name, Land, Höhe, Koordinaten) und die beiden Jahreswerte T und N. Einzelne Messungen oder Rekorde gehören nicht hinein.'
      },
      {
        id: 'wetter-u10', typ: 'zahl',
        material: tabelle('algier'),
        frage: 'Berechne aus der Tabelle die Jahresmitteltemperatur T von Algier. Runde auf eine Stelle nach dem Komma.',
        antwort: 18.2, tol: 0.05, einheit: '°C',
        erkl: 'Summe der 12 Temperaturen: 218,3 °C. 218,3 : 12 = 18,19…, gerundet T = 18,2 °C.'
      },
      {
        id: 'wetter-u11', typ: 'zahl',
        material: tabelle('algier'),
        frage: 'Berechne aus der Tabelle den Jahresniederschlag N von Algier.',
        antwort: 603, tol: 0, einheit: 'mm',
        erkl: 'Alle 12 Werte addieren: 84 + 72 + 59 + 58 + 39 + 9 + 2 + 11 + 28 + 52 + 103 + 86 = 603 mm. N wird nicht durch 12 geteilt.'
      },
      {
        id: 'wetter-u12', typ: 'behauptung',
        aussage: 'N in der Kopfzeile ist der durchschnittliche Niederschlag eines Monats.',
        stimmt: false,
        gruende: [
          'N ist der Jahresniederschlag: die Summe der 12 Monatswerte, nicht ihr Mittelwert.',
          'N ist immer der Niederschlag des regenreichsten Monats im Jahr.',
          'Das stimmt, denn wie bei T teilt man auch bei N die Summe durch 12.'
        ],
        richtig: 0,
        erkl: 'Nur die Temperatur wird gemittelt (T). Den Niederschlag zählt man für das ganze Jahr zusammen (N).'
      },
      {
        id: 'wetter-u13', typ: 'wahl', fest: true,
        frage: 'Lies im Klimadiagramm von Hamburg ab: In welchem Monat fällt am wenigsten Niederschlag?',
        abb: 'klimadiagramm', abbOpts: { ort: 'hamburg' },
        optionen: ['Februar', 'April', 'Juli', 'November'],
        richtig: 1,
        erkl: 'Die niedrigste blaue Säule steht beim April: 39 mm. Der Februar ist zwar der kürzeste Monat, hat aber 55 mm.'
      },
      {
        id: 'wetter-u14', typ: 'tabelle',
        frage: 'Lies im Klimadiagramm von Kiruna (Schweden) ab.',
        abb: 'klimadiagramm', abbOpts: { ort: 'kiruna' },
        spalten: ['', 'Wert'],
        zeilen: [
          { kopf: 'Höhe über dem Meer', zellen: [{ optionen: ['459 m', '560 m', '68 m'], richtig: 0 }] },
          { kopf: 'Jahresniederschlag N', zellen: [{ optionen: ['104 mm', '560 mm', '459 mm'], richtig: 1 }] },
          { kopf: 'wärmster Monat', zellen: [{ optionen: ['Juni', 'Juli', 'August'], richtig: 1 }] },
          { kopf: 'regenreichster Monat', zellen: [{ optionen: ['Juni', 'Juli', 'August'], richtig: 1 }] },
          { kopf: 'Temperatur im Januar, ungefähr', zellen: [{ optionen: ['−11 °C', '−1 °C', '11 °C'], richtig: 0 }] }
        ],
        erkl: 'Höhe und N stehen in der Kopfzeile. Der Juli ist am wärmsten (13,2 °C) und am regenreichsten (104 mm). Im Januar liegt der Punkt unter der Nulllinie bei −11,3 °C.'
      },
      {
        id: 'wetter-u15', typ: 'zahl',
        frage: 'Lies im Klimadiagramm von Barrow (Alaska) ab: Wie kalt ist es dort im Januar ungefähr?',
        abb: 'klimadiagramm', abbOpts: { ort: 'barrow' },
        antwort: -24.2, tol: 2, einheit: '°C',
        erkl: 'Der Januarpunkt liegt zwischen −20 °C und −30 °C, genau bei −24,2 °C. Achte auf das Minuszeichen: Unter der Nulllinie ist es kälter als 0 °C.'
      },
      {
        id: 'wetter-u16', typ: 'wahl',
        frage: 'Wie stark schwankt die Temperatur in Manaus (Brasilien) im Lauf des Jahres?',
        abb: 'klimadiagramm', abbOpts: { ort: 'manaus' },
        optionen: ['nur um etwa 2 °C', 'um etwa 10 °C', 'um etwa 16 °C', 'um etwa 25 °C'],
        richtig: 0,
        erkl: 'Die Kurve verläuft fast waagerecht zwischen 26,6 °C (Januar bis März) und 28,6 °C (September). Das ist typisch für die Tropen: keine Jahreszeiten.'
      },
      {
        id: 'wetter-u17', typ: 'reihenfolge',
        frage: 'Bring die Schritte zum Auswerten eines Klimadiagramms in die richtige Reihenfolge.',
        schritte: [
          'Einordnen: Wo liegt der Ort?',
          'Temperatur beschreiben: T, wärmster und kältester Monat, Jahresschwankung',
          'Niederschlag beschreiben: N, Verteilung, Regenzeit und Trockenzeit',
          'Zuordnen und erklären: Klimazone und Vegetationszone'
        ],
        erkl: 'Erst die Lage, dann Temperatur und Niederschlag beschreiben, zum Schluss zuordnen und begründen. Wenn ihr im Unterricht andere Schritte gelernt habt, gelten eure.'
      },
      {
        id: 'wetter-u18', typ: 'zahl',
        frage: 'Zähle im Klimadiagramm von Bangui: In wie vielen Monaten ragt die Niederschlagssäule über die Temperaturkurve?',
        abb: 'klimadiagramm', abbOpts: { ort: 'bangui' },
        antwort: 9, tol: 0, einheit: 'Monate',
        erkl: 'Von März bis November ragen die Säulen über die Kurve: 9 feuchte Monate (Regenzeit). Dezember, Januar und Februar sind trocken.'
      },
      {
        id: 'wetter-u19', typ: 'zuordnen',
        frage: 'Welches Klimadiagramm gehört zu welchem Ort? Achte auf T in der Kopfzeile und auf den Verlauf von Kurve und Säulen.',
        abb: 'klimadiagramme', abbOpts: { orte: ['algier', 'barrow', 'ouesso', 'hamburg'] },
        paare: [
          ['Klimadiagramm A', 'Algier, Mittelmeerküste, etwa 37° N'],
          ['Klimadiagramm B', 'Barrow, Alaska, etwa 71° N'],
          ['Klimadiagramm C', 'Ouesso, Kongobecken, fast am Äquator'],
          ['Klimadiagramm D', 'Hamburg, Norddeutschland, etwa 54° N']
        ],
        erkl: 'A: T = 18,2 °C, trockener Sommer, feuchter Winter: subtropische Zone (Algier). B: T = −10,2 °C: polare Zone (Barrow). C: T = 25,3 °C, das ganze Jahr feucht: tropische Zone (Ouesso). D: T = 9,7 °C, Niederschlag in allen Monaten: gemäßigte Zone (Hamburg).'
      },
      {
        id: 'wetter-u20', typ: 'behauptung',
        aussage: 'Am Donnerstag war es beim Festival in Wacken über 34 °C heiß. Das zeigt: Wacken hat ein heißes Klima.',
        stimmt: false,
        gruende: [
          'Ein heißer Tag ist Wetter. Das Klima ergibt sich aus Mittelwerten über 30 Jahre, und in Wacken beträgt die Jahresmitteltemperatur nur 9,0 °C.',
          'Das stimmt, denn das Klima eines Ortes richtet sich nach dem heißesten Tag, der dort jemals gemessen wurde.',
          'Das stimmt nicht, denn die Temperatur ist ein Klimafaktor und sagt deshalb nichts über das Klima aus.'
        ],
        richtig: 0,
        erkl: 'Typische Verwechslung von Wetter und Klima. Die Temperatur ist übrigens ein Klimaelement, kein Klimafaktor.'
      },
      {
        id: 'wetter-u21', typ: 'wahl', operatorTraining: true,
        frage: 'Die Aufgabe lautet: „<strong>Werte</strong> das Klimadiagramm von Hamburg <strong>aus</strong>.“ Welche Antwort erfüllt den Auftrag am besten?',
        optionen: [
          'Die rote Kurve steigt von Januar bis Juli an und fällt danach wieder. Die blauen Säulen sind im Sommer etwas höher als im Frühjahr.',
          'Hamburg (54° N): T = 9,7 °C, Juli 18,3 °C, Januar 2,0 °C. N = 772 mm, alle Monate feucht. Daraus folgt: gemäßigte Zone mit Jahreszeiten.',
          'Ich finde das Klima in Hamburg angenehm, weil es im Sommer nicht zu heiß und im Winter nicht zu kalt wird.',
          'Hamburg liegt 11 m über dem Meer bei 53°38\'N und 9°59\'O. Das Klimadiagramm hat zwölf Säulen und eine Kurve.'
        ],
        richtig: 1,
        erkl: 'Auswerten heißt: Werte geordnet nennen und daraus Schlüsse ziehen, hier die Klimazone. Die erste Antwort beschreibt nur ohne Werte, die dritte ist eine Meinung, die vierte schreibt nur die Kopfzeile ab.'
      },
      {
        id: 'wetter-u22', typ: 'zuordnen', operatorTraining: true,
        frage: 'Was verlangt der Arbeitsauftrag? Ordne zu.',
        paare: [
          ['Nenne vier Klimaelemente.', 'nur aufzählen, ohne zu erklären'],
          ['Beschreibe das Klimadiagramm.', 'genau wiedergeben, was man sieht, noch ohne Gründe'],
          ['Werte das Klimadiagramm aus.', 'Werte Schritt für Schritt nennen und Schlüsse ziehen, zum Beispiel zur Klimazone'],
          ['Erläutere den Unterschied zwischen Wetter und Klima.', 'erklären und mit Beispielen aus dem Material belegen']
        ],
        erkl: 'Nennen und beschreiben geben nur wieder. Auswerten zieht Schlüsse aus dem Material. Erläutern erklärt und belegt mit Beispielen.'
      }
    ],

    erklaeren: [
      {
        id: 'wetter-e1', operator: 'erlaeutern',
        frage: 'Erläutere die Unterschiede zwischen Wetter, Witterung und Klima am Beispiel von Wacken. (Buch S. 13, A1)',
        material: WACKEN,
        tipp: 'Erkläre jeden Begriff und gib dann ein Beispiel aus M2 oder M4: Was ist in Wacken Wetter, was Witterung, was Klima?',
        begriffe: [
          { name: 'Wetter', muster: ['wetter'] },
          { name: 'Witterung', muster: ['witterung'] },
          { name: 'Klima', muster: ['klima'] },
          { name: 'Troposphäre', muster: ['troposph'] },
          { name: '30 Jahre', muster: ['30 jahre', 'dreissig jahre'] },
          { name: 'Klimadiagramm', muster: ['klimadiagramm'] }
        ],
        punkte: [
          { text: 'Wetter erklärt: kurzfristiger, messbarer Zustand der Troposphäre an einem Ort zu einer bestimmten Zeit.', p: 1 },
          { text: 'Beispiel Wetter: Donnerstag über 34 °C und Sonne oder Freitagnachmittag Gewitter mit bis zu 40 mm Regen in einer Stunde.', p: 1 },
          { text: 'Witterung erklärt: beständiges Wetter über einige Tage bis Wochen.', p: 1 },
          { text: 'Beispiel Witterung: die Festivaltage von Donnerstag bis Sonntag zusammengefasst (insgesamt sommerlich warm bis heiß, aber wechselhaft) oder zum Beispiel zwei Wochen sonnig und trocken.', p: 1 },
          { text: 'Klima erklärt: durchschnittliche Ausprägung der Klimaelemente über 30 Jahre, eine statistische Größe.', p: 1 },
          { text: 'Beispiel Klima: Klimadiagramm von Wacken mit T = 9,0 °C und N = 773 mm.', p: 1 },
          { text: 'Folgerung: Aus dem Wetter einzelner Tage kann man nicht auf das Klima schließen.', p: 1 }
        ],
        muster: '<p>Das Wetter ist der kurzfristige, messbare Zustand der Troposphäre an einem Ort zu einer bestimmten Zeit. In Wacken war zum Beispiel am Donnerstag Wetter mit Sonne und über 34 °C. Am Freitagnachmittag gab es dagegen Gewitter mit stellenweise bis zu 40 mm Regen in einer Stunde.</p>' +
          '<p>Die Witterung ist das beständige Wetter über einige Tage bis Wochen. Fasst man die Festivaltage von Donnerstag bis Sonntag zusammen, beschreibt man die Witterung: insgesamt sommerlich warm bis heiß, aber wechselhaft mit Gewittern und einigen Schauern.</p>' +
          '<p>Das Klima ist dagegen eine statistische Größe. Es gibt die durchschnittliche Ausprägung der Klimaelemente an einem Ort über 30 Jahre an. Das Klima von Wacken zeigt das Klimadiagramm: Die Jahresmitteltemperatur beträgt nur 9,0 °C, der Jahresniederschlag 773 mm. Ein heißes Festival sagt also nichts über das Klima aus, denn einzelne Tage sind nur Wetter.</p>'
      },
      {
        id: 'wetter-e2', operator: 'auswerten',
        frage: 'Werte das Klimadiagramm von Hamburg aus.',
        abb: 'klimadiagramm', abbOpts: { ort: 'hamburg' },
        tipp: 'Geh die vier Schritte durch: einordnen, Temperatur, Niederschlag, zuordnen. Nenne immer die Werte mit Einheit.',
        begriffe: [
          { name: 'Jahresmitteltemperatur', muster: ['jahresmittel', 'mitteltemperatur'] },
          { name: 'Jahresschwankung', muster: ['schwankung'] },
          { name: 'Jahresniederschlag', muster: ['jahresniederschlag'] },
          { name: 'feucht', muster: ['feucht'] },
          { name: 'gemäßigte Zone', muster: ['gemaessigt'] }
        ],
        punkte: [
          { text: 'Einordnen: Hamburg liegt in Norddeutschland (Europa) auf etwa 54° nördlicher Breite, 11 m über dem Meer.', p: 1 },
          { text: 'T = 9,7 °C; wärmster Monat Juli mit 18,3 °C (fast gleich warm der August mit 18,0 °C, auch „Juli/August“ ist richtig), kältester Monat Januar mit 2,0 °C.', p: 1 },
          { text: 'Jahresschwankung 16,3 °C; alle Monatsmittel liegen über 0 °C.', p: 1 },
          { text: 'N = 772 mm; am meisten im Juli (82 mm, knapp vor August mit 78 mm), am wenigsten im April (39 mm), recht gleichmäßig verteilt.', p: 1 },
          { text: 'In allen 12 Monaten ragt die Säule über die Kurve: Alle Monate sind feucht, es gibt keine Trockenzeit.', p: 1 },
          { text: 'Klimazone: gemäßigte Zone, weil T zwischen 0 °C und 12 °C liegt.', p: 1 },
          { text: 'Begründung mit den Kennzeichen: Niederschläge das ganze Jahr und ausgeprägte Jahreszeiten (warmer Sommer, kühler Winter).', p: 1 }
        ],
        muster: '<p>Hamburg liegt in Norddeutschland (Europa) auf etwa 54° nördlicher Breite und nur 11 m über dem Meer.</p>' +
          '<p>Die Jahresmitteltemperatur beträgt 9,7 °C. Am wärmsten ist der Juli mit 18,3 °C, am kältesten der Januar mit 2,0 °C. Die Jahresschwankung beträgt also 16,3 °C. Alle Monatsmittel liegen über 0 °C.</p>' +
          '<p>Der Jahresniederschlag beträgt 772 mm. Am meisten Niederschlag fällt im Juli (82 mm), am wenigsten im April (39 mm). Der Niederschlag ist recht gleichmäßig über das Jahr verteilt. In allen 12 Monaten ragt die Säule über die Kurve, es gibt also keine Trockenzeit.</p>' +
          '<p>Mit T = 9,7 °C liegt Hamburg in der gemäßigten Zone (0 °C bis 12 °C). Dazu passen die Niederschläge das ganze Jahr über und die ausgeprägten Jahreszeiten mit warmem Sommer und kühlem Winter.</p>'
      },
      {
        id: 'wetter-e3', operator: 'auswerten',
        frage: 'Werte das Klimadiagramm von Tahoua (Niger) aus.',
        abb: 'klimadiagramm', abbOpts: { ort: 'tahoua' },
        tipp: 'Zähle die Monate, in denen die Säule über die Kurve ragt. Vergleiche N und die Zahl der Regenmonate mit der Tabelle der Vegetationszonen (Buch S. 26/27).',
        begriffe: [
          { name: 'Jahresmitteltemperatur', muster: ['jahresmittel', 'mitteltemperatur'] },
          { name: 'Jahresschwankung', muster: ['schwankung'] },
          { name: 'Regenzeit', muster: ['regenzeit'] },
          { name: 'Trockenzeit', muster: ['trockenzeit'] },
          { name: 'tropische Zone', muster: ['tropisch', 'tropen'] },
          { name: 'Dornstrauchsavanne', muster: ['dornstrauch'] }
        ],
        punkte: [
          { text: 'Einordnen: Tahoua liegt im Niger in Westafrika am Südrand der Sahara, auf etwa 15° nördlicher Breite, 390 m über dem Meer.', p: 1 },
          { text: 'T = 29,4 °C; am wärmsten April und Mai mit je etwa 34 °C (Mai 34,3 °C, April 34,1 °C), kühlster Monat Januar mit 23,3 °C.', p: 1 },
          { text: 'Jahresschwankung 11,0 °C.', p: 1 },
          { text: 'N = 372 mm; am meisten im August (129 mm), von November bis Februar kein Niederschlag.', p: 1 },
          { text: 'Nur von Juli bis September ragt die Säule über die Kurve: 3 Monate Regenzeit, 9 Monate Trockenzeit.', p: 1 },
          { text: 'Klimazone: tropische Zone, weil T über 24 °C liegt.', p: 1 },
          { text: 'Vegetationszone: Dornstrauchsavanne, weil 372 mm zwischen 250 und 500 mm liegen und die Regenzeit höchstens 4 Monate dauert.', p: 1 }
        ],
        muster: '<p>Tahoua liegt im Niger in Westafrika am Südrand der Sahara, auf etwa 15° nördlicher Breite und 390 m über dem Meer.</p>' +
          '<p>Die Jahresmitteltemperatur beträgt 29,4 °C. Am wärmsten ist der Mai mit 34,3 °C, am kühlsten der Januar mit 23,3 °C. Die Jahresschwankung beträgt 11,0 °C. Es ist also das ganze Jahr warm bis heiß.</p>' +
          '<p>Der Jahresniederschlag beträgt nur 372 mm. Fast der ganze Niederschlag fällt von Juni bis September, am meisten im August mit 129 mm. Von November bis Februar fällt gar kein Niederschlag. Nur im Juli, August und September ragen die Säulen über die Kurve. Die Regenzeit dauert also 3 Monate, die Trockenzeit 9 Monate.</p>' +
          '<p>Mit T = 29,4 °C liegt Tahoua in der tropischen Zone. 372 mm im Jahr und eine Regenzeit von höchstens 4 Monaten passen zur Dornstrauchsavanne (250 bis 500 mm).</p>'
      }
    ],

    bericht: {
      wissen: [
        {
          id: 'wetter-bw1', typ: 'wahl',
          frage: 'Was bezeichnet man als Witterung?',
          optionen: [
            'das beständige Wetter an einem Ort über einige Tage bis Wochen',
            'den Zustand der Troposphäre an einem Ort zu einer bestimmten Zeit',
            'die durchschnittlichen Werte der Klimaelemente über 30 Jahre',
            'die Lage eines Ortes zum Meer und seine Höhe über dem Meer'
          ],
          richtig: 0,
          erkl: 'Die zweite Antwort beschreibt das Wetter, die dritte das Klima, die vierte zwei Klimafaktoren.'
        },
        {
          id: 'wetter-bw2', typ: 'mehrfach',
          frage: 'Welche der folgenden Begriffe sind Klimafaktoren?',
          optionen: ['Höhenlage', 'Lage zum Meer', 'Bodenbedeckung', 'Luftdruck', 'Bewölkung', 'Luftfeuchtigkeit'],
          richtig: [0, 1, 2],
          erkl: 'Luftdruck, Bewölkung und Luftfeuchtigkeit misst man: Das sind Klimaelemente.'
        },
        {
          id: 'wetter-bw3', typ: 'zahl',
          frage: 'Die 12 Monatstemperaturen von Bangui ergeben zusammen 309,5 °C. Berechne die Jahresmitteltemperatur T (auf eine Stelle nach dem Komma).',
          antwort: 25.8, tol: 0.05, einheit: '°C',
          erkl: '309,5 : 12 = 25,79…, gerundet T = 25,8 °C.'
        },
        {
          id: 'wetter-bw4', typ: 'zahl',
          material: tabelle('tahoua'),
          frage: 'Berechne aus der Tabelle den Jahresniederschlag N von Tahoua.',
          antwort: 372, tol: 0, einheit: 'mm',
          erkl: '0 + 0 + 2 + 1 + 18 + 52 + 94 + 129 + 64 + 12 + 0 + 0 = 372 mm.'
        },
        {
          id: 'wetter-bw5', typ: 'zahl',
          frage: 'Auf der rechten Achse eines Klimadiagramms steht 60 mm. Welche Temperatur steht links auf derselben Höhe?',
          antwort: 30, tol: 0, einheit: '°C',
          erkl: 'Maßstab 10 °C ≙ 20 mm, also 60 mm ≙ 30 °C.'
        },
        {
          id: 'wetter-bw6', typ: 'wahl',
          frage: 'In einem Monat beträgt die Temperatur 24 °C, es fallen 70 mm Niederschlag. Was zeigt das Klimadiagramm?',
          optionen: [
            'Der Monat ist feucht: 70 mm sind mehr als 2 · 24 = 48 mm.',
            'Der Monat ist trocken: 70 mm sind weniger als 10 · 24 = 240 mm.',
            'Der Monat ist trocken: Über 20 °C ist jeder Monat trocken.',
            'Der Monat ist trocken: Die Säule bleibt unter 100 mm.'
          ],
          richtig: 0,
          erkl: 'Bei 10 °C ≙ 20 mm liegt die Kurve bei 24 °C auf Höhe von 48 mm. Die Säule mit 70 mm ragt darüber: feucht.'
        },
        {
          id: 'wetter-bw7', typ: 'wahl', fest: true,
          frage: 'Ein Ort hat eine Jahresmitteltemperatur von T = 18,2 °C. In welcher Klimazone liegt er?',
          optionen: ZONEN.slice(),
          richtig: 3,
          erkl: 'Zwischen 12 °C und 24 °C: subtropische Zone.'
        },
        {
          id: 'wetter-bw8', typ: 'antippen',
          frage: 'Welche Nummer zeigt auf die <strong>Skala für Niederschlagswerte</strong>? Tippe sie an.',
          abb: 'kd-aufbau',
          auswahl: ['skala_t', 'skala_n', 'n_jahr', 'kurve', 'saeulen'], richtig: 'skala_n',
          erkl: 'Die Skala für Niederschlagswerte steht rechts, in mm und blau. Links steht die Skala für Temperaturwerte.'
        }
      ],
      schreiben: [
        {
          id: 'wetter-bs1', operator: 'auswerten',
          frage: 'Werte das Klimadiagramm von Ouagadougou (Burkina Faso) aus.',
          abb: 'klimadiagramm', abbOpts: { ort: 'ouagadougou' },
          begriffe: [
            { name: 'Jahresmitteltemperatur', muster: ['jahresmittel', 'mitteltemperatur'] },
            { name: 'Jahresschwankung', muster: ['schwankung'] },
            { name: 'Regenzeit', muster: ['regenzeit'] },
            { name: 'Trockenzeit', muster: ['trockenzeit'] },
            { name: 'tropische Zone', muster: ['tropisch', 'tropen'] },
            { name: 'Trockensavanne', muster: ['trockensavanne'] }
          ],
          punkte: [
            { text: 'Einordnen: Ouagadougou liegt in Burkina Faso in Westafrika, auf etwa 12° nördlicher Breite, 303 m über dem Meer.', p: 1 },
            { text: 'T = 28,9 °C; wärmster Monat April mit 33,5 °C, kühlster Monat Januar mit 25,0 °C.', p: 1 },
            { text: 'Jahresschwankung 8,5 °C.', p: 1 },
            { text: 'N = 783 mm; am meisten im August (232 mm), von Dezember bis Februar kein Niederschlag.', p: 1 },
            { text: 'Von Juni bis September ragt die Säule über die Kurve: 4 Monate Regenzeit, 8 Monate Trockenzeit.', p: 1 },
            { text: 'Klimazone: tropische Zone, weil T über 24 °C liegt.', p: 1 },
            { text: 'Vegetationszone: Trockensavanne, weil 783 mm zwischen 500 und 1000 mm liegen. Die 4 Monate Regenzeit liegen genau auf der Grenze zwischen Dornstrauch- und Trockensavanne, hier entscheidet der Jahresniederschlag.', p: 1 }
          ],
          muster: '<p>Ouagadougou ist die Hauptstadt von Burkina Faso in Westafrika. Die Stadt liegt auf etwa 12° nördlicher Breite und 303 m über dem Meer.</p>' +
            '<p>Die Jahresmitteltemperatur beträgt 28,9 °C. Am wärmsten ist der April mit 33,5 °C, am kühlsten der Januar mit 25,0 °C. Die Jahresschwankung beträgt also 8,5 °C. Es ist das ganze Jahr heiß.</p>' +
            '<p>Der Jahresniederschlag beträgt 783 mm. Der meiste Niederschlag fällt im August mit 232 mm, von Dezember bis Februar fällt kein Niederschlag. Von Juni bis September ragen die Säulen über die Kurve. Die Regenzeit dauert also 4 Monate, die Trockenzeit 8 Monate.</p>' +
            '<p>Mit T = 28,9 °C liegt Ouagadougou in der tropischen Zone. Die 4 Monate Regenzeit liegen genau auf der Grenze zwischen Dornstrauchsavanne (bis 4 Monate) und Trockensavanne (4 bis 6 Monate). Hier entscheidet der Jahresniederschlag: 783 mm liegen zwischen 500 und 1000 mm. Das passt zur Trockensavanne.</p>'
        },
        {
          id: 'wetter-bs2', operator: 'erlaeutern',
          frage: 'Nach dem Festival sagt ein Besucher: „In Wacken herrscht ein heißes Gewitterklima.“ Erläutere mithilfe der Begriffe Wetter, Witterung und Klima, warum diese Aussage nicht stimmt.',
          material: WACKEN,
          begriffe: [
            { name: 'Wetter', muster: ['wetter'] },
            { name: 'Witterung', muster: ['witterung'] },
            { name: 'Klima', muster: ['klima'] },
            { name: '30 Jahre', muster: ['30 jahre', 'dreissig jahre'] },
            { name: 'Jahresmitteltemperatur', muster: ['jahresmittel', 'mitteltemperatur'] }
          ],
          punkte: [
            { text: 'Wetter erklärt: Zustand der Troposphäre an einem Ort zu einer bestimmten Zeit.', p: 1 },
            { text: 'Beispiel: Die über 34 °C am Donnerstag und das Gewitter am Freitag mit bis zu 40 mm Regen in einer Stunde waren Wetter.', p: 1 },
            { text: 'Witterung erklärt: beständiges Wetter über einige Tage bis Wochen.', p: 1 },
            { text: 'Beispiel: Die Festivaltage zusammengefasst waren eine sommerlich warme bis heiße, aber wechselhafte Witterung.', p: 1 },
            { text: 'Klima erklärt: Durchschnitt der Klimaelemente über 30 Jahre.', p: 1 },
            { text: 'Beleg aus M4: T = 9,0 °C und N = 773 mm, das ist kein heißes Klima.', p: 1 },
            { text: 'Fazit: Der Besucher schließt vom Wetter weniger Tage auf das Klima, das ist falsch.', p: 1 }
          ],
          muster: '<p>Der Besucher verwechselt Wetter und Witterung mit dem Klima. Das Wetter ist der Zustand der Troposphäre an einem Ort zu einer bestimmten Zeit. Die über 34 °C am Donnerstag und das Gewitter am Freitag mit bis zu 40 mm Regen in einer Stunde waren Wetter.</p>' +
            '<p>Die Witterung ist das beständige Wetter über einige Tage bis Wochen. Fasst man die Festivaltage von Donnerstag bis Sonntag zusammen, war die Witterung sommerlich warm bis heiß, aber wechselhaft mit Gewittern.</p>' +
            '<p>Das Klima gibt dagegen den Durchschnitt der Klimaelemente über 30 Jahre an. Das Klimadiagramm von Wacken (M4) zeigt eine Jahresmitteltemperatur von nur 9,0 °C und einen Jahresniederschlag von 773 mm. Von wenigen heißen Tagen kann man deshalb nicht auf ein heißes Klima schließen.</p>'
        }
      ]
    },

    funk: [
      { id: 'wetter-f1', aussage: 'Das Klima ist die durchschnittliche Ausprägung der Klimaelemente an einem Ort über 30 Jahre.', stimmt: true, erkl: 'Genau: Klima ist eine statistische Größe.' },
      { id: 'wetter-f2', aussage: 'Witterung ist das Wetter in einem einzigen Augenblick.', stimmt: false, erkl: 'Das ist das Wetter. Witterung ist das beständige Wetter über einige Tage bis Wochen.' },
      { id: 'wetter-f3', aussage: 'Die Höhenlage ist ein Klimaelement.', stimmt: false, erkl: 'Die Höhenlage ist ein Klimafaktor. Sie prägt den Ort, man misst sie nicht an der Wetterstation.' },
      { id: 'wetter-f4', aussage: 'Der Luftdruck ist ein Klimaelement.', stimmt: true, erkl: 'Ja, wie Lufttemperatur, Niederschlag, Wind, Luftfeuchtigkeit und Bewölkung.' },
      { id: 'wetter-f5', aussage: 'Im Klimadiagramm entsprechen 10 °C auf der linken Achse 20 mm auf der rechten.', stimmt: true, erkl: 'Das ist der Maßstab: 10 °C ≙ 20 mm.' },
      { id: 'wetter-f6', aussage: 'Den Niederschlag zeichnet man im Klimadiagramm als rote Kurve.', stimmt: false, erkl: 'Niederschlag: blaue Säulen. Temperatur: rote Kurve.' },
      { id: 'wetter-f7', aussage: 'N ist der Mittelwert der 12 Monatsniederschläge.', stimmt: false, erkl: 'N ist die Summe der 12 Monatswerte. Gemittelt wird nur die Temperatur.' },
      { id: 'wetter-f8', aussage: 'Ragt die Niederschlagssäule über die Temperaturkurve, ist der Monat feucht.', stimmt: true, erkl: 'Richtig, das ist ein Monat der Regenzeit.' },
      { id: 'wetter-f9', aussage: 'Ein Ort mit T = 9,7 °C liegt in der gemäßigten Zone.', stimmt: true, erkl: 'Gemäßigte Zone: 0 °C bis 12 °C. Das ist Hamburg.' },
      { id: 'wetter-f10', aussage: 'Ein Ort mit T = 18 °C liegt in der tropischen Zone.', stimmt: false, erkl: '18 °C liegt zwischen 12 °C und 24 °C: subtropische Zone.' },
      { id: 'wetter-f11', aussage: 'Die Jahresschwankung ist der Unterschied zwischen dem wärmsten und dem kältesten Monat.', stimmt: true, erkl: 'Richtig. In Hamburg: 18,3 °C − 2,0 °C = 16,3 °C.' },
      { id: 'wetter-f12', aussage: 'Ein Tag mit über 34 °C in Wacken zeigt, dass dort heißes Klima herrscht.', stimmt: false, erkl: 'Ein einzelner Tag ist Wetter. Die Jahresmitteltemperatur von Wacken beträgt 9,0 °C.' }
    ],

    souvenirs: [
      {
        id: 'wetter-s1', titel: 'Klima kommt von „neigen“',
        text: '<p>Das Wort Klima stammt aus dem Griechischen. <em>Klíma</em> bedeutet „Abhang“ oder „geneigte Fläche“ und auch „Zone“. Es gehört zum Verb <em>klínein</em>, „neigen“.</p>' +
          '<p>Das passt erstaunlich gut zur nächsten Station: Das Klima hängt am stärksten vom Einfallswinkel der Sonnenstrahlen ab, also davon, wie schräg sie auf die Erde treffen.</p>',
        nachweis: 'Duden online, Stichwort „Klima“, Abschnitt Herkunft (Dudenverlag, Berlin)'
      },
      {
        id: 'wetter-s2', titel: 'Klima wird alle zehn Jahre neu berechnet',
        text: '<p>Welche 30 Jahre für die Klimawerte zählen, legt die Weltorganisation für Meteorologie (WMO) fest. Seit 2015 gilt: Man nimmt die jüngsten 30 Jahre, die mit einem Jahr auf 0 enden. Deshalb wird alle zehn Jahre neu gerechnet.</p>' +
          '<p>Zurzeit gilt der Zeitraum 1991 bis 2020. Für ihn haben 141 Länder ihre Werte gemeldet. Auch die Klimadiagramme in dieser App beruhen auf Normalwerten aus diesem Zeitraum.</p>',
        nachweis: 'WMO: Guidelines on the Calculation of Climate Normals (WMO-No. 1203, 2017); Resolution 16 des 17. Weltmeteorologischen Kongresses (2015); NOAA NCEI: WMO Climatological Standard Normals for 1991–2020 (Accession 0253808)'
      }
    ]
  }));

  Object.assign(W.lexikon, festeEinheiten({
    'Troposphäre': 'Unterste Schicht der Lufthülle (Atmosphäre) der Erde. In ihr spielt sich das Wetter ab.',
    'Wetter': 'Kurzfristiger, messbarer Zustand der Troposphäre an einem Ort zu einer bestimmten Zeit, zum Beispiel Sonne und über 34 °C am Donnerstag.',
    'Witterung': 'Das beständige Wetter an einem Ort über einige Tage bis Wochen.',
    'Klima': 'Durchschnittliche Ausprägung der Klimaelemente an einem Ort über 30 Jahre. Eine statistische Größe, dargestellt im Klimadiagramm.',
    'Klimaelemente': 'Messbare Einzelerscheinungen, mit denen man Wetter und Klima beschreibt: Lufttemperatur, Niederschlag, Luftdruck, Wind, Luftfeuchtigkeit, Bewölkung.',
    'Klimafaktoren': 'Eigenschaften eines Ortes, die sein Klima prägen: geographische Breitenlage, Lage zum Meer, Höhenlage, Meeresströmungen, Bebauung, Exposition, Bodenbedeckung.',
    'Exposition': 'Ausrichtung eines Ortes, zum Beispiel eines Hangs, zur Sonne und zum Wind.',
    'Klimasystem': 'Zusammenspiel von Atmosphäre, Land und Gewässern der Erde, die sich gegenseitig beeinflussen.',
    'Klimadiagramm': 'Grafik, die das Klima eines Ortes zeigt: Temperatur als rote Kurve, Niederschlag als blaue Säulen, dazu eine Kopfzeile mit T und N.',
    'Koordinaten': 'Lage eines Ortes im Gradnetz der Erde: geographische Breite (N oder S) und Länge (O oder W), zum Beispiel 53°38\'N / 9°59\'O für Hamburg.',
    'Jahresmitteltemperatur': 'T im Klimadiagramm: Mittelwert der 12 Monatstemperaturen (Summe geteilt durch 12), in °C.',
    'Jahresniederschlag': 'N im Klimadiagramm: Summe der 12 Monatsniederschläge, in mm.',
    'Temperaturkurve': 'Rote Linie im Klimadiagramm. Sie verbindet die Monatsmittel der Temperatur, jeweils in der Mitte des Monats.',
    'Niederschlagssäulen': 'Blaue Säulen im Klimadiagramm, eine pro Monat. Ihre Höhe zeigt den Niederschlag des Monats in mm.',
    'Jahresschwankung': 'Unterschied zwischen dem wärmsten und dem kältesten Monat (wärmster minus kältester Monat), in °C.',
    'Regenzeit': 'Monate mit viel Niederschlag. Im Klimadiagramm ragt die Niederschlagssäule dann über die Temperaturkurve (feuchter Monat).',
    'Trockenzeit': 'Monate mit wenig Niederschlag. Im Klimadiagramm bleibt die Niederschlagssäule dann unter der Temperaturkurve (trockener Monat).',
    'Klimazone': 'Gürtel um die Erde mit ähnlichem Klima. Es gibt fünf: polare, subpolare, gemäßigte, subtropische und tropische Zone.'
  }));
})();
