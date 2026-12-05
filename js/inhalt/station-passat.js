/* Station 4: Wetterballon in Jaunde. Passatkreislauf und Gliederung der Tropen (Buch S. 46/47).
   Checkliste 6: „mithilfe des Passatkreislaufes die Gliederung der Tropen erklären“.
   Die Erklärung der Regen- und Trockenzeiten (ITC wandert mit dem Zenitstand) ist laut Entwurf Kernstoff,
   steht so aber nicht wörtlich im Buch und ist vorsichtig formuliert. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});

  /* Nummern in der Grafik wie im Buch (M3): 1–6, T und H. */
  var BUCH_NR = { aufsteigen: 1, wolken: 2, niederschlag: 3, polwaerts: 4, polwaerts_s: 4, absinken: 5, absinken_s: 5, nordost_passat: 6, suedost_passat: 6, tief: 'T', hoch: 'H', hoch_s: 'H' };

  W.stationen.push({
    id: 'passat', nr: 4, titel: 'Wetterballon', ort: 'Jaunde', thema: 'Passatkreislauf und Gliederung der Tropen', buch: 'S. 46/47', checkliste: 6,
    pilotin: 'Jaunde liegt fast am Äquator. Hier lassen wir einen Wetterballon steigen und schauen, wohin die warme Luft strömt.',
    leitfrage: 'Warum regnet es am Äquator fast täglich, an den Wendekreisen aber kaum, und warum gibt es dazwischen Regen- und Trockenzeiten?',

    karten: [
      {
        titel: 'Die Tropen: Hier steht die Sonne im Zenit',
        abb: 'zenit', abbOpts: { monat: 3 },
        text: '<p>Die tropische Zone, kurz <dfn>Tropen</dfn>, erstreckt sich zwischen dem nördlichen <dfn>Wendekreis</dfn> (23,5° N) und dem südlichen Wendekreis (23,5° S). Der Großteil Afrikas liegt in den Tropen.</p>' +
          '<p>Nur in diesem Gebiet strahlt die Sonne mindestens einmal im Jahr <strong>senkrecht</strong> auf die Erdoberfläche ein. Man sagt: Die Sonne steht zu diesem Zeitpunkt im <dfn>Zenit</dfn>, also mittags genau über dir. Ein senkrechter Stab wirft dann keinen Schatten.</p>' +
          '<p>Die Abbildung zeigt den 21. März: An diesem Tag steht die Sonne mittags über dem Äquator im Zenit. Unser Wetterballon startet in Jaunde (Kamerun), knapp 4° nördlich des Äquators, also mitten in den Tropen.</p>',
        merk: 'Die Tropen liegen zwischen dem nördlichen und dem südlichen Wendekreis (23,5° N und 23,5° S). Nur dort steht die Sonne mindestens einmal im Jahr im Zenit, also senkrecht über der Erdoberfläche.',
        achtung: '<strong>Aufgepasst:</strong> Die Wendekreise liegen bei 23,5°, die Polarkreise bei 66,5°. Außerhalb der Tropen steht die Sonne nie im Zenit, auch nicht im Sommer in Hamburg.'
      },
      {
        titel: 'Der Zenitstand wandert',
        abb: 'zenit',
        text: '<p>Wo die Sonne mittags im Zenit steht, ändert sich im Lauf des Jahres (Buch S. 46, M2):</p>' +
          '<ul><li><strong>21. März:</strong> über dem Äquator</li>' +
          '<li><strong>21. Juni:</strong> über dem nördlichen Wendekreis</li>' +
          '<li><strong>23. September:</strong> wieder über dem Äquator</li>' +
          '<li><strong>21. Dezember:</strong> über dem südlichen Wendekreis</li></ul>' +
          '<p>Der <dfn>Zenitstand</dfn> wandert also zwischen den beiden Wendekreisen hin und her. Weiter nach Norden oder Süden kommt er nie. Der Grund: Die <dfn>Erdachse</dfn> steht schräg, und weil die Erde die Sonne einmal im Jahr umkreist, ist mal die Nordhalbkugel, mal die Südhalbkugel der Sonne zugeneigt.</p>' +
          '<p>Mit dem Zenitstand wandert auch das Gebiet, das am stärksten erwärmt wird. Das brauchst du später für die Regenzeiten.</p>',
        merk: 'Der Zenitstand wandert im Jahreslauf zwischen den Wendekreisen: 21. März Äquator, 21. Juni nördlicher Wendekreis, 23. September Äquator, 21. Dezember südlicher Wendekreis. Grund: die schräge Erdachse.',
        achtung: '<strong>Aufgepasst:</strong> Am 21. Juni steht die Sonne über dem <em>nördlichen</em> Wendekreis, am 21. Dezember über dem <em>südlichen</em>. Und nicht die Sonne wandert: Die Erde umkreist mit ihrer schrägen Achse die Sonne.'
      },
      {
        titel: 'Die Gliederung der Tropen',
        abb: 'afrika', abbOpts: { gliederung: true, beschriftet: true, nur: ['aequator', 'wendekreis_n', 'wendekreis_s'], orte: ['jaunde'], ortNamen: true }, legende: 'gliederung',
        text: '<p>Weil sich die Temperaturen innerhalb eines Jahres kaum ändern, gibt es in den Tropen keine kalte und warme Jahreszeit. Die Jahresniederschläge schwanken dagegen stark. Deshalb gliedert man die Tropen nach der Menge an Niederschlägen (Buch S. 47, M3):</p>' +
          '<ul><li><dfn>immerfeuchte Tropen</dfn>: zwischen etwa 10° N und 10° S entlang des Äquators. Dort ist es das ganze Jahr heiß und feucht. Es wachsen tropische Regenwälder.</li>' +
          '<li><dfn>wechselfeuchte Tropen</dfn>: nördlich und südlich davon. Typisch sind nahezu ganzjährig gleichbleibend hohe Temperaturen und der Wechsel von <dfn>Trockenzeit</dfn> und <dfn>Regenzeit</dfn>. Die Zahl der Monate mit Regenzeit nimmt zu den Wendekreisen hin ab. Hier prägen Savannen die Landschaft.</li>' +
          '<li><dfn>trockene Tropen</dfn>: auf der Höhe der Wendekreise. Hier regnet es kaum noch. Sie umfassen auch Teile der Wüsten.</li></ul>' +
          '<p>Die Tropen reichen nur bis zu den Wendekreisen. Nördlich des nördlichen Wendekreises setzt sich die Sahara in der subtropischen Zone fort (auf der Karte grau).</p>',
        merk: 'Die Tropen werden nach dem Niederschlag gegliedert: immerfeuchte Tropen am Äquator (Regenwald), wechselfeuchte Tropen mit Regen- und Trockenzeit (Savannen), trockene Tropen an den Wendekreisen (auch Teile der Wüsten).',
        achtung: '<strong>Aufgepasst:</strong> Gegliedert wird nach dem <em>Niederschlag</em>, nicht nach der Temperatur. Heiß ist es in allen drei Teilen. Die Savannen aus Station 3 gehören zu den wechselfeuchten Tropen.'
      },
      {
        titel: 'Passatkreislauf, Teil 1: Am Äquator steigt die Luft auf',
        abb: 'passat', abbOpts: { beschriftet: true, nur: ['aufsteigen', 'wolken', 'niederschlag', 'itc', 'tief'] },
        text: '<p>Warum regnet es am Äquator so viel? Die Antwort ist ein großer Kreislauf der Luft, der <dfn>Passatkreislauf</dfn>. So beginnt er (Buch S. 47, M3):</p>' +
          '<ul><li><strong>(1) Aufsteigen:</strong> Im Bereich des Äquators fällt die Sonnenstrahlung ganzjährig sehr steil bis senkrecht ein. Dadurch werden die Erde und die Luft dort sehr stark erwärmt. Die <strong>erwärmte Luft steigt auf</strong>.</li>' +
          '<li><strong>(2) Wolken:</strong> Mit zunehmender Höhe kühlt die Luft ab, und es <strong>bilden sich Wolken</strong>.</li>' +
          '<li><strong>(3) Niederschlag:</strong> Aus den Wolken ergießen sich <strong>ergiebige Niederschläge</strong>, meistens täglich am Nachmittag.</li>' +
          '<li><strong>T:</strong> Die aufsteigende Luft führt dazu, dass am Boden ein <dfn>Tiefdruckgebiet</dfn> entsteht. Es breitet sich wie ein Gürtel um den Äquator aus und gehört zur innertropischen Konvergenzzone, kurz <dfn>ITC</dfn>.</li></ul>',
        merk: 'Am Äquator steigt stark erwärmte Luft auf, kühlt in der Höhe ab, Wolken bilden sich, und es regnet ergiebig. Am Boden entsteht ein Tiefdruckgebiet (T). Dieser Gürtel gehört zur innertropischen Konvergenzzone (ITC).',
        achtung: '<strong>Aufgepasst:</strong> Wo Luft aufsteigt, ist der Luftdruck am Boden <em>tief</em>. Also: Tief (T) am Äquator, Hoch (H) an den Wendekreisen.'
      },
      {
        titel: 'Passatkreislauf, Teil 2: An den Wendekreisen sinkt sie ab',
        abb: 'passat', abbOpts: { beschriftet: true, nur: ['polwaerts', 'polwaerts_s', 'absinken', 'absinken_s', 'hoch', 'hoch_s', 'nordost_passat', 'suedost_passat'] },
        text: '<ul><li><strong>(4) Polwärts:</strong> Die am Äquator aufgestiegene Luft strömt in der Höhe polwärts, nach Norden und nach Süden.</li>' +
          '<li><strong>(5) Absinken:</strong> Im Bereich der beiden Wendekreise sinkt die Luft wieder ab und erwärmt sich dabei allmählich. Warme Luft kann mehr Feuchtigkeit aufnehmen als kühle Luft. Deshalb lösen sich die Wolken auf, und es fällt kaum Niederschlag. In diesen regenarmen Gebieten bilden sich oft Wüsten.</li>' +
          '<li><strong>H:</strong> Durch das Absinken entsteht an den Wendekreisen jeweils ein bodennahes <dfn>Hochdruckgebiet</dfn>.</li>' +
          '<li><strong>(6) Passate:</strong> Die Luft aus den Hochdruckgebieten strömt bodennah zurück Richtung Äquator. Diese Winde nennt man <dfn>Passate</dfn>. Durch die Erdrotation werden sie abgelenkt: Auf der Nordhalbkugel weht der <dfn>Nordost-Passat</dfn>, auf der Südhalbkugel der <dfn>Südost-Passat</dfn>.</li></ul>' +
          '<p>In der ITC treffen die Passate aufeinander, und die Luft wird erneut zum Aufsteigen gezwungen. Der Kreislauf der Luft, die <dfn>Passatzirkulation</dfn>, beginnt von vorn.</p>',
        merk: 'In der Höhe strömt die Luft polwärts. An den Wendekreisen sinkt sie ab und erwärmt sich, die Wolken lösen sich auf: Hochdruckgebiet (H), kaum Regen. Bodennah strömt sie als Passat zurück zum Äquator: Nordost-Passat im Norden, Südost-Passat im Süden.',
        achtung: '<strong>Aufgepasst:</strong> Der Passat weht <em>am Boden</em> vom Hoch an den Wendekreisen <em>zum Äquator</em>, nicht umgekehrt. Ein Nordost-Passat kommt aus Nordosten und weht nach Südwesten.'
      },
      {
        titel: 'Warum gibt es Regen- und Trockenzeiten?',
        abb: 'regenguertel', diagramm: 'ouagadougou',
        text: '<p>Der Zenitstand wandert im Jahreslauf zwischen den Wendekreisen. Mit ihm wandert das Gebiet der stärksten Erwärmung und damit auch die ITC mit ihrem Regengürtel, allerdings mit etwas Verzögerung. Die Karte zeigt das vereinfacht für Januar und Juli.</p>' +
          '<ul><li>Wo die ITC gerade liegt, steigt Luft auf, und es regnet: <strong>Regenzeit</strong>.</li>' +
          '<li>Wo der Passat aus dem Hochdruckgebiet weht, bleibt es trocken: <strong>Trockenzeit</strong>.</li></ul>' +
          '<p>Nahe am Äquator ist die ITC fast immer in der Nähe: immerfeucht. Je näher ein Ort am Wendekreis liegt, desto kürzer liegt er im Regengürtel: wechselfeucht, mit immer kürzerer Regenzeit. An den Wendekreisen herrscht fast immer Hochdruck: trocken.</p>' +
          '<p>Beispiel Ouagadougou (12° N): Das Klimadiagramm zeigt die Regenzeit von Juni bis September, wenn der Regengürtel im Norden liegt. In der Trockenzeit weht dort der Nordost-Passat aus dem Hochdruckgebiet.</p>',
        merk: 'Die ITC mit ihrem Regengürtel wandert mit dem Zenitstand. Liegt sie über einem Ort, ist Regenzeit. Weht dort der Passat aus dem Hochdruckgebiet, ist Trockenzeit. Je näher am Wendekreis, desto kürzer die Regenzeit.',
        achtung: '<strong>Aufgepasst:</strong> Regenzeit und Trockenzeit sind nicht Sommer und Winter. Warm ist es in den Tropen das ganze Jahr.'
      },
      {
        titel: 'Zusammengefasst: die Gliederung erklären',
        abb: 'passat', abbOpts: { gliederung: true, nummern: BUCH_NR },
        text: '<p>Jetzt kannst du mithilfe des Passatkreislaufes die Gliederung der Tropen erklären. Geh von der Ursache zur Folge:</p>' +
          '<ul><li><strong>Am Äquator:</strong> steile Einstrahlung, die Luft steigt auf, Wolken bilden sich, fast täglich ergiebige Niederschläge, am Boden das Tief der ITC. Folge: <strong>immerfeuchte Tropen</strong> mit Regenwald.</li>' +
          '<li><strong>An den Wendekreisen:</strong> Die Luft sinkt ab und erwärmt sich, die Wolken lösen sich auf, am Boden entsteht ein Hoch. Folge: kaum Regen, <strong>trockene Tropen</strong>, oft Wüsten.</li>' +
          '<li><strong>Dazwischen:</strong> Die ITC wandert mit dem Zenitstand. Mal liegt sie über dem Gebiet (Regenzeit), mal weht der Passat (Trockenzeit). Folge: <strong>wechselfeuchte Tropen</strong> mit Savannen. Je näher am Wendekreis, desto kürzer die Regenzeit.</li></ul>' +
          '<p>Die Zahlen in der Grafik sind die Schritte wie im Buch: 1 aufsteigen, 2 Wolken, 3 Niederschlag, 4 polwärts, 5 absinken, 6 Passate, T Tief, H Hoch.</p>',
        merk: 'Am Äquator steigt die Luft auf: Regen das ganze Jahr (immerfeucht). An den Wendekreisen sinkt sie ab: kaum Regen (trocken). Dazwischen wandert die ITC mit dem Zenitstand: Regen- und Trockenzeit (wechselfeucht).',
        achtung: '<strong>Aufgepasst:</strong> „Erkläre“ heißt: Ursache und Folge verbinden, zum Beispiel mit „weil“, „dadurch“ und „deshalb“. Die drei Teile nur aufzuzählen reicht nicht.'
      }
    ],

    ueben: [
      {
        id: 'passat-u1', typ: 'tabelle',
        frage: 'Wo steht die Sonne mittags im Zenit? Fülle die Tabelle aus.',
        spalten: ['Datum', 'Die Sonne steht im Zenit über …'],
        zeilen: [
          { kopf: '21. März', zellen: [{ optionen: ['dem Äquator', 'dem nördlichen Wendekreis', 'dem südlichen Wendekreis'], richtig: 0 }] },
          { kopf: '21. Juni', zellen: [{ optionen: ['dem Äquator', 'dem nördlichen Wendekreis', 'dem südlichen Wendekreis'], richtig: 1 }] },
          { kopf: '23. September', zellen: [{ optionen: ['dem Äquator', 'dem nördlichen Wendekreis', 'dem südlichen Wendekreis'], richtig: 0 }] },
          { kopf: '21. Dezember', zellen: [{ optionen: ['dem Äquator', 'dem nördlichen Wendekreis', 'dem südlichen Wendekreis'], richtig: 2 }] }
        ],
        erkl: 'Im März und September steht die Sonne über dem Äquator, im Juni über dem nördlichen, im Dezember über dem südlichen Wendekreis.'
      },
      {
        id: 'passat-u2', typ: 'antippen', abb: 'zenit',
        frage: 'Welches Bild zeigt den Zenitstand am <strong>21. Dezember</strong>? Tippe die Nummer an.',
        auswahl: ['maerz', 'juni', 'dezember'], richtig: 'dezember',
        erkl: 'Am 21. Dezember steht die Sonne über dem südlichen Wendekreis (23,5° S), also im Süden Afrikas.'
      },
      {
        id: 'passat-u3', typ: 'wahl',
        frage: 'Warum wandert der Zenitstand der Sonne im Lauf des Jahres zwischen den Wendekreisen?',
        optionen: [
          'Weil die Erdachse schräg steht und die Erde die Sonne einmal im Jahr umkreist.',
          'Weil die Erde der Sonne im Juni näher ist als im Dezember.',
          'Weil sich die Erde einmal am Tag um ihre eigene Achse dreht.',
          'Weil der Passat die Wolken zwischen den Wendekreisen verschiebt.'
        ],
        richtig: 0,
        erkl: 'Die schräge Erdachse ist der Grund: Beim Umlauf um die Sonne ist mal die Nordhalbkugel, mal die Südhalbkugel der Sonne zugeneigt. Die tägliche Drehung macht Tag und Nacht.'
      },
      {
        id: 'passat-u4', typ: 'zahl',
        frage: 'Die Tropen reichen vom nördlichen bis zum südlichen Wendekreis. Wie viele Breitengrade liegen zwischen den beiden Wendekreisen?',
        antwort: 47, tol: 0, einheit: '°',
        erkl: '23,5° nördlich plus 23,5° südlich des Äquators ergibt 47°.'
      },
      {
        id: 'passat-u5', typ: 'behauptung',
        aussage: 'Am 21. Juni steht die Sonne in Hamburg mittags im Zenit.',
        stimmt: false,
        gruende: [
          'Hamburg liegt weit außerhalb der Tropen. Im Zenit steht die Sonne nur zwischen den Wendekreisen.',
          'Am 21. Juni steht die Sonne mittags am höchsten, also steht sie überall auf der Nordhalbkugel im Zenit.',
          'Hamburg liegt auf der Nordhalbkugel, und dort ist am 21. Juni Sommer.'
        ],
        richtig: 0,
        erkl: 'Am 21. Juni steht die Sonne über dem nördlichen Wendekreis im Zenit. In Hamburg (etwa 54° N) steht sie dann zwar so hoch wie nie im Jahr, aber nicht senkrecht.'
      },
      {
        id: 'passat-u6', typ: 'zuordnen',
        frage: 'Ordne die Beschreibungen zu.',
        paare: [
          ['tropische Zone', 'zwischen den Wendekreisen (23,5° N und 23,5° S)'],
          ['immerfeuchte Tropen', 'zwischen etwa 10° N und 10° S, ganzjährig heiß und feucht'],
          ['wechselfeuchte Tropen', 'Wechsel von Regen- und Trockenzeit, Savannen'],
          ['trockene Tropen', 'auf Höhe der Wendekreise, es regnet kaum']
        ],
        erkl: 'Die Tropen liegen zwischen den Wendekreisen. Gegliedert werden sie nach dem Niederschlag: immerfeucht am Äquator, wechselfeucht dazwischen, trocken an den Wendekreisen.'
      },
      {
        id: 'passat-u7', typ: 'antippen', abb: 'afrika', abbOpts: { gliederung: true },
        frage: 'Wo liegen die <strong>wechselfeuchten Tropen</strong>? Tippe die Nummer an.',
        auswahl: ['immerfeucht', 'wechselfeucht', 'trocken'], richtig: 'wechselfeucht',
        erkl: 'Die wechselfeuchten Tropen liegen zwischen den immerfeuchten Tropen am Äquator und den trockenen Tropen an den Wendekreisen.'
      },
      {
        id: 'passat-u8', typ: 'sortieren',
        frage: 'Zu welchem Teil der Tropen gehört die Vegetationszone? Sortiere.',
        kategorien: ['immerfeuchte Tropen', 'wechselfeuchte Tropen', 'trockene Tropen'],
        items: [
          ['tropischer Regenwald', 0],
          ['Feuchtsavanne', 1],
          ['Trockensavanne', 1],
          ['Dornstrauchsavanne', 1],
          ['Teile der Wüsten an den Wendekreisen', 2]
        ],
        erkl: 'Regenwald wächst in den immerfeuchten Tropen, alle Savannen liegen in den wechselfeuchten Tropen, und die trockenen Tropen umfassen auch Teile der Wüsten.'
      },
      {
        id: 'passat-u9', typ: 'mehrfach',
        frage: 'Was ist typisch für die wechselfeuchten Tropen? Wähle alle richtigen Antworten.',
        optionen: [
          'Wechsel von Regenzeit und Trockenzeit',
          'nahezu ganzjährig gleich hohe Temperaturen',
          'Savannenlandschaften',
          'eine kalte und eine warme Jahreszeit',
          'das ganze Jahr täglich Regen am Nachmittag'
        ],
        richtig: [0, 1, 2],
        erkl: 'Wechselfeucht heißt: Regen- und Trockenzeit wechseln sich ab, warm ist es das ganze Jahr. Täglicher Regen das ganze Jahr gehört zu den immerfeuchten Tropen.'
      },
      {
        id: 'passat-u10', typ: 'reihenfolge', startFest: true,
        frage: 'Bring die Schritte des Passatkreislaufs in die richtige Reihenfolge.',
        schritte: [
          'Die Sonne strahlt am Äquator steil ein, Erde und Luft werden stark erwärmt.',
          'Die erwärmte Luft steigt auf und kühlt in der Höhe ab.',
          'Wolken bilden sich, ergiebige Niederschläge fallen.',
          'In der Höhe strömt die Luft polwärts.',
          'An den Wendekreisen sinkt die Luft ab und erwärmt sich, die Wolken lösen sich auf.',
          'Am Boden entsteht ein Hochdruckgebiet.',
          'Als Passat strömt die Luft bodennah zurück zum Äquator.'
        ],
        erkl: 'Aufsteigen, Wolken und Regen am Äquator, polwärts in der Höhe, Absinken an den Wendekreisen mit Hoch, als Passat zurück zum Äquator. Dann beginnt der Kreislauf erneut.'
      },
      {
        id: 'passat-u11', typ: 'beschriften', abb: 'passat',
        frage: 'Beschrifte den Passatkreislauf.',
        strukturen: ['aufsteigen', 'wolken', 'niederschlag', 'polwaerts', 'absinken', 'nordost_passat'],
        erkl: 'Am Äquator steigt die Luft auf, Wolken und Niederschlag entstehen. In der Höhe strömt sie polwärts, an den Wendekreisen sinkt sie ab und kommt als Passat zurück.'
      },
      {
        id: 'passat-u12', typ: 'matrix',
        frage: 'Wo passiert das: am Äquator oder an den Wendekreisen? Setze in jeder Zeile ein Kreuz.',
        zeilenKopf: 'Vorgang', spaltenKopf: 'Ort',
        zeilen: ['Die Luft steigt auf.', 'Die Luft sinkt ab.', 'Tiefdruckgebiet am Boden', 'Hochdruckgebiet am Boden', 'ergiebige Niederschläge', 'Die Wolken lösen sich auf.'],
        spalten: ['am Äquator', 'an den Wendekreisen'],
        richtig: [[true, false], [false, true], [true, false], [false, true], [true, false], [false, true]],
        erkl: 'Am Äquator: aufsteigende Luft, Tief, Regen. An den Wendekreisen: absinkende Luft, Hoch, die Wolken lösen sich auf.'
      },
      {
        id: 'passat-u13', typ: 'antippen', abb: 'passat',
        frage: 'Wo weht der <strong>Nordost-Passat</strong>? Tippe die Nummer an.',
        auswahl: ['nordost_passat', 'suedost_passat', 'polwaerts', 'polwaerts_s'], richtig: 'nordost_passat',
        erkl: 'Der Nordost-Passat weht auf der Nordhalbkugel bodennah vom Hoch am nördlichen Wendekreis zum Äquator. In der Höhe strömt die Luft dagegen polwärts.'
      },
      {
        id: 'passat-u14', typ: 'wahl',
        frage: 'Aus welcher Richtung weht der Passat auf der <strong>Südhalbkugel</strong>?',
        optionen: ['aus Südosten', 'aus Nordosten', 'aus Südwesten', 'aus Nordwesten'],
        richtig: 0,
        erkl: 'Durch die Erdrotation wird der Passat abgelenkt. Auf der Südhalbkugel kommt er aus Südosten (Südost-Passat), auf der Nordhalbkugel aus Nordosten.'
      },
      {
        id: 'passat-u15', typ: 'luecke',
        text: 'Am Äquator {steigt die erwärmte Luft auf|sinkt die Luft ab|weht die Luft nur waagerecht}. Am Boden entsteht dort ein {Tiefdruckgebiet|Hochdruckgebiet}. In der Höhe strömt die Luft {polwärts|zum Äquator}. An den Wendekreisen {sinkt die Luft ab|steigt die Luft auf}, und am Boden entsteht ein {Hochdruckgebiet|Tiefdruckgebiet}.',
        erkl: 'Aufsteigen und Tief am Äquator, Absinken und Hoch an den Wendekreisen. In der Höhe strömt die Luft polwärts, am Boden zurück zum Äquator.'
      },
      {
        id: 'passat-u16', typ: 'behauptung',
        aussage: 'Der Passat weht vom Äquator zu den Wendekreisen.',
        stimmt: false,
        gruende: [
          'Der Passat weht bodennah vom Hochdruckgebiet an den Wendekreisen zum Äquator. Nur in der Höhe strömt die Luft polwärts.',
          'Am Äquator steigt die Luft auf, deshalb weht sie als Passat zu den Wendekreisen hinaus.',
          'Der Passat weht nur auf der Nordhalbkugel, auf der Südhalbkugel gibt es keinen Passat.'
        ],
        richtig: 0,
        erkl: 'Typische Verwechslung: Polwärts strömt die Luft nur in der Höhe. Der Passat ist der bodennahe Wind zurück zum Äquator.'
      },
      {
        id: 'passat-u17', typ: 'behauptung',
        aussage: 'An den Wendekreisen regnet es kaum, weil die Luft dort absinkt und sich dabei erwärmt.',
        stimmt: true,
        gruende: [
          'Warme Luft kann mehr Feuchtigkeit aufnehmen als kühle Luft. Deshalb lösen sich die Wolken auf.',
          'Absinkende Luft kühlt ab, deshalb gefriert der Regen, bevor er den Boden erreicht.',
          'An den Wendekreisen steht die Sonne nie im Zenit, deshalb verdunstet dort kein Wasser.'
        ],
        richtig: 0,
        erkl: 'Absinkende Luft erwärmt sich. Warme Luft kann mehr Feuchtigkeit aufnehmen, die Wolken lösen sich auf, es fällt kaum Niederschlag. Übrigens steht die Sonne an jedem Wendekreis einmal im Jahr im Zenit.'
      },
      {
        id: 'passat-u18', typ: 'luecke',
        frage: 'Warum gibt es Regen- und Trockenzeiten? Wähle die passenden Wörter.',
        text: 'Mit dem Zenitstand wandert auch die {ITC|Erdachse|Wüste} mit ihrem Regengürtel. Wo sie gerade liegt, ist {Regenzeit|Trockenzeit}. Wo der Passat aus dem Hochdruckgebiet weht, ist {Trockenzeit|Regenzeit}. Je näher ein Ort am Wendekreis liegt, desto {kürzer|länger} ist die Regenzeit.',
        erkl: 'Die ITC folgt dem Zenitstand mit etwas Verzögerung. Liegt sie über einem Ort, regnet es. Zum Wendekreis hin liegt ein Ort immer kürzer im Regengürtel.'
      },
      {
        id: 'passat-u19', typ: 'wahl', abb: 'regenguertel', abbOpts: { monat: 7 },
        frage: 'Die Karte zeigt den Regengürtel im Juli (vereinfacht). Was folgt daraus für die Savannen südlich des Äquators, etwa bei 12° S?',
        optionen: [
          'Dort ist Trockenzeit, denn dort weht der Südost-Passat aus dem Hochdruckgebiet.',
          'Dort ist Regenzeit, denn im Juli ist in allen Savannen Afrikas Regenzeit.',
          'Dort ist Regenzeit, denn der Südost-Passat bringt Regen vom Wendekreis.'
        ],
        richtig: 0,
        erkl: 'Im Juli liegt die ITC nördlich des Äquators. Im Süden weht der Südost-Passat aus dem Hoch: Trockenzeit. Im Januar ist es umgekehrt.'
      },
      {
        id: 'passat-u20', typ: 'wahl', operatorTraining: true,
        frage: 'Die Aufgabe lautet: „<strong>Erkläre</strong> den Begriff wechselfeuchte Tropen.“ Welche Antwort erfüllt den Arbeitsauftrag am besten?',
        optionen: [
          'Die wechselfeuchten Tropen liegen nördlich und südlich der immerfeuchten Tropen. Dort wachsen Savannen, und es ist das ganze Jahr warm.',
          'In den wechselfeuchten Tropen wechseln Regen- und Trockenzeit, weil die ITC mit dem Zenitstand wandert. Liegt sie über dem Gebiet, regnet es, weht der Passat, ist es trocken.',
          'Ich finde die wechselfeuchten Tropen spannend, weil es dort Regenzeiten und Trockenzeiten gibt und in den Savannen viele Tiere leben.',
          'Die Tropen gliedert man in immerfeuchte, wechselfeuchte und trockene Tropen. Die wechselfeuchten Tropen sind eine davon.'
        ],
        richtig: 1,
        erkl: 'Erklären heißt: den Grund nennen und verknüpfen (weil, deshalb). Die erste Antwort beschreibt nur, die dritte ist eine Meinung, die vierte zählt nur auf.'
      }
    ],

    erklaeren: [
      {
        id: 'passat-e1', operator: 'erklaeren',
        frage: 'Erkläre den Begriff „wechselfeuchte Tropen“ (Buch S. 47, A2).',
        abb: 'regenguertel',
        tipp: 'Sag zuerst, wo sie liegen und was typisch ist. Dann erklärst du mit dem Zenitstand und der ITC, warum Regen- und Trockenzeit wechseln.',
        begriffe: [
          { name: 'Regenzeit', muster: ['regenzeit'] },
          { name: 'Trockenzeit', muster: ['trockenzeit'] },
          { name: 'Zenitstand', muster: ['zenit'] },
          { name: 'ITC', muster: ['itc', 'konvergenz'] },
          { name: 'Passat', muster: ['passat'] },
          { name: 'Savanne', muster: ['savanne'] }
        ],
        punkte: [
          { text: 'Lage: zwischen den immerfeuchten Tropen (etwa 10° N und S) und den trockenen Tropen an den Wendekreisen.', p: 1 },
          { text: 'Merkmale: nahezu ganzjährig gleich hohe Temperaturen, Wechsel von Regen- und Trockenzeit, Savannen.', p: 1 },
          { text: 'Ursache: Die ITC mit ihrem Regengürtel wandert mit dem Zenitstand der Sonne.', p: 1 },
          { text: 'Liegt die ITC über dem Gebiet, ist Regenzeit. Weht der Passat aus dem Hochdruckgebiet, ist Trockenzeit.', p: 1 },
          { text: 'Die Zahl der Monate mit Regenzeit nimmt zu den Wendekreisen hin ab.', p: 1 }
        ],
        muster: '<p>Die wechselfeuchten Tropen liegen nördlich und südlich der immerfeuchten Tropen, also zwischen den immerfeuchten Tropen (etwa 10° N und S) und den trockenen Tropen an den Wendekreisen. Die Temperaturen sind dort nahezu das ganze Jahr gleich hoch, aber Regenzeit und Trockenzeit wechseln sich ab. Deshalb wachsen hier Savannen.</p>' +
          '<p>Der Grund für den Wechsel ist, dass der Zenitstand der Sonne im Lauf des Jahres zwischen den Wendekreisen wandert. Mit ihm wandert die ITC mit ihrem Regengürtel. Liegt die ITC über einem Gebiet, steigt dort Luft auf, und es regnet: Regenzeit. Liegt sie weiter weg, weht dort der Passat aus dem Hochdruckgebiet, und es bleibt trocken: Trockenzeit. Je näher ein Ort am Wendekreis liegt, desto kürzer ist die Regenzeit.</p>'
      },
      {
        id: 'passat-e2', operator: 'beschreiben',
        frage: 'Beschreibe den Passatkreislauf mithilfe der Grafik (Buch S. 47, A3).',
        abb: 'passat', abbOpts: { nummern: BUCH_NR },
        tipp: 'Geh die Nummern der Reihe nach durch: 1 bis 6, dazu T und H. Beschreiben heißt: geordnet wiedergeben, was passiert.',
        begriffe: [
          { name: 'aufsteigen', muster: ['steig', 'aufsteig'] },
          { name: 'Tiefdruckgebiet', muster: ['tief'] },
          { name: 'ITC', muster: ['itc', 'konvergenz'] },
          { name: 'polwärts', muster: ['polw'] },
          { name: 'absinken', muster: ['sink', 'absink'] },
          { name: 'Hochdruckgebiet', muster: ['hoch'] },
          { name: 'Passat', muster: ['passat'] }
        ],
        punkte: [
          { text: 'Am Äquator wird die Luft stark erwärmt und steigt auf (1).', p: 1 },
          { text: 'Sie kühlt ab, Wolken bilden sich (2), ergiebige Niederschläge fallen (3).', p: 1 },
          { text: 'Am Boden entsteht ein Tiefdruckgebiet (T), es gehört zur ITC.', p: 1 },
          { text: 'In der Höhe strömt die Luft polwärts (4).', p: 1 },
          { text: 'An den Wendekreisen sinkt sie ab und erwärmt sich, die Wolken lösen sich auf (5), am Boden entsteht ein Hochdruckgebiet (H).', p: 1 },
          { text: 'Bodennah strömt die Luft als Passat zum Äquator zurück (6): Nordost-Passat und Südost-Passat. In der ITC treffen sie aufeinander, der Kreislauf beginnt erneut.', p: 1 }
        ],
        muster: '<p>Die Grafik zeigt den Passatkreislauf im Schnitt vom nördlichen zum südlichen Wendekreis. Am Äquator fällt die Sonnenstrahlung steil ein, und die Luft wird stark erwärmt. Die erwärmte Luft steigt auf (1), kühlt in der Höhe ab, und es bilden sich Wolken (2). Daraus fallen ergiebige Niederschläge (3). Am Boden entsteht ein Tiefdruckgebiet (T), das zur innertropischen Konvergenzzone (ITC) gehört.</p>' +
          '<p>In der Höhe strömt die Luft polwärts nach Norden und Süden (4). An den Wendekreisen sinkt sie ab und erwärmt sich, dabei lösen sich die Wolken auf (5). Am Boden entstehen Hochdruckgebiete (H). Von dort strömt die Luft bodennah als Passat zum Äquator zurück (6), auf der Nordhalbkugel als Nordost-Passat, auf der Südhalbkugel als Südost-Passat. In der ITC treffen die Passate aufeinander, die Luft steigt wieder auf, und der Kreislauf beginnt erneut.</p>'
      },
      {
        id: 'passat-e3', operator: 'erklaeren',
        frage: 'Erkläre, warum sich der Zenitstand der Sonne im Jahresverlauf ändert (Buch S. 47, A4).',
        abb: 'zenit', abbOpts: { beschriftet: true },
        tipp: 'Nenne die vier Daten mit dem Ort des Zenitstands und dann den Grund. Ein Satz zur Erdachse genügt.',
        begriffe: [
          { name: 'Zenit', muster: ['zenit'] },
          { name: 'Erdachse', muster: ['erdachse', 'achse'] },
          { name: 'Wendekreis', muster: ['wendekreis'] },
          { name: 'Äquator', muster: ['aequator'] },
          { name: 'umkreisen', muster: ['umkreis', 'umlauf', 'kreist'] }
        ],
        punkte: [
          { text: 'Zenit erklärt: Die Sonne steht mittags senkrecht über einem Ort, das gibt es nur in den Tropen.', p: 1 },
          { text: 'Jahreslauf: 21. März Äquator, 21. Juni nördlicher Wendekreis, 23. September Äquator, 21. Dezember südlicher Wendekreis.', p: 2 },
          { text: 'Grund: Die Erdachse steht schräg, und die Erde umkreist die Sonne einmal im Jahr.', p: 1 },
          { text: 'Folge: Mal ist die Nordhalbkugel, mal die Südhalbkugel der Sonne zugeneigt, deshalb wandert der Zenitstand zwischen den Wendekreisen hin und her.', p: 1 }
        ],
        muster: '<p>Die Sonne steht im Zenit, wenn sie mittags senkrecht über einem Ort steht. Das gibt es nur in den Tropen zwischen den Wendekreisen. Wo das passiert, ändert sich im Lauf des Jahres: Am 21. März steht die Sonne über dem Äquator im Zenit, am 21. Juni über dem nördlichen Wendekreis, am 23. September wieder über dem Äquator und am 21. Dezember über dem südlichen Wendekreis.</p>' +
          '<p>Das liegt daran, dass die Erdachse schräg steht und die Erde die Sonne einmal im Jahr umkreist. Dadurch ist im Juni die Nordhalbkugel der Sonne zugeneigt und im Dezember die Südhalbkugel. Deshalb wandert der Zenitstand zwischen den beiden Wendekreisen hin und her.</p>'
      },
      {
        id: 'passat-e4', operator: 'erklaeren',
        frage: 'Erkläre mithilfe des Passatkreislaufes die Gliederung der Tropen.',
        abb: 'passat', abbOpts: { gliederung: true, nummern: BUCH_NR },
        tipp: 'Arbeite dich vom Äquator zu den Wendekreisen vor. Für jeden Teil: Was macht die Luft dort, und was folgt daraus für den Niederschlag?',
        begriffe: [
          { name: 'immerfeucht', muster: ['immerfeucht'] },
          { name: 'wechselfeucht', muster: ['wechselfeucht'] },
          { name: 'trockene Tropen', muster: ['trocken'] },
          { name: 'ITC', muster: ['itc', 'konvergenz'] },
          { name: 'Passat', muster: ['passat'] },
          { name: 'Hochdruckgebiet', muster: ['hoch'] },
          { name: 'Zenitstand', muster: ['zenit'] }
        ],
        punkte: [
          { text: 'Die Tropen werden nach dem Niederschlag in immerfeuchte, wechselfeuchte und trockene Tropen gegliedert (mit Lage).', p: 1 },
          { text: 'Am Äquator: starke Erwärmung, die Luft steigt auf, kühlt ab, Wolken und ergiebige Niederschläge.', p: 1 },
          { text: 'Am Boden entsteht ein Tief. Es gehört zur innertropischen Konvergenzzone (ITC). Daraus folgt: immerfeuchte Tropen (Regenwald).', p: 1 },
          { text: 'An den Wendekreisen sinkt die Luft ab und erwärmt sich, die Wolken lösen sich auf, Hochdruck. Daraus folgt: trockene Tropen (Teile der Wüsten).', p: 1 },
          { text: 'Als Passat (Nordost-, Südost-Passat) strömt die Luft bodennah zurück zum Äquator.', p: 1 },
          { text: 'Die ITC wandert mit dem Zenitstand: Regenzeit unter der ITC, Trockenzeit, wenn der Passat weht. Daraus folgt: wechselfeuchte Tropen, die Regenzeit wird zu den Wendekreisen kürzer.', p: 1 },
          { text: 'Ursachen und Folgen sind mit Fachbegriffen verknüpft (weil, dadurch, deshalb).', p: 1 }
        ],
        muster: '<p>Die Tropen werden nach dem Niederschlag in die immerfeuchten Tropen am Äquator, die wechselfeuchten Tropen und die trockenen Tropen an den Wendekreisen gegliedert. Erklären lässt sich das mit dem Passatkreislauf.</p>' +
          '<p>Am Äquator fällt die Sonnenstrahlung steil ein, deshalb wird die Luft stark erwärmt und steigt auf. In der Höhe kühlt sie ab, es bilden sich Wolken, und es fallen fast täglich ergiebige Niederschläge. Am Boden entsteht ein Tiefdruckgebiet. Es gehört zur innertropischen Konvergenzzone (ITC), in der die Passate zusammenströmen. Weil es hier das ganze Jahr regnet, liegen am Äquator die immerfeuchten Tropen mit Regenwald.</p>' +
          '<p>In der Höhe strömt die Luft polwärts und sinkt an den Wendekreisen wieder ab. Dabei erwärmt sie sich, die Wolken lösen sich auf, und am Boden entsteht ein Hochdruckgebiet. Deshalb regnet es dort kaum: Hier liegen die trockenen Tropen mit Teilen der Wüsten. Vom Hoch strömt die Luft als Nordost- bzw. Südost-Passat bodennah zurück zum Äquator.</p>' +
          '<p>Die ITC wandert mit dem Zenitstand der Sonne. Liegt sie über einem Gebiet zwischen Äquator und Wendekreis, ist dort Regenzeit. Weht dort der Passat, ist Trockenzeit. So entstehen die wechselfeuchten Tropen mit Savannen. Je näher ein Ort am Wendekreis liegt, desto kürzer ist seine Regenzeit.</p>'
      }
    ],

    bericht: {
      wissen: [
        {
          id: 'passat-bw1', typ: 'wahl',
          frage: 'Über welchem Breitenkreis steht die Sonne am 21. Juni mittags im Zenit?',
          optionen: ['über dem nördlichen Wendekreis (23,5° N)', 'über dem Äquator (0°)', 'über dem südlichen Wendekreis (23,5° S)', 'über dem nördlichen Polarkreis (66,5° N)'],
          richtig: 0,
          erkl: 'Am 21. Juni ist die Nordhalbkugel der Sonne zugeneigt, die Sonne steht über dem nördlichen Wendekreis im Zenit.'
        },
        {
          id: 'passat-bw2', typ: 'eingabe',
          frage: 'Wie heißt die Zone am Äquator, in der die Passate aufeinandertreffen? Nenne den Fachbegriff oder die Abkürzung.',
          akzeptiert: ['innertropische Konvergenzzone', 'ITC', 'ITCZ', 'innertropische Konvergenz'],
          nicht: ['Passat', 'Hochdruckgebiet', 'Wendekreis'],
          erkl: 'Die Passate treffen in der innertropischen Konvergenzzone (ITC) aufeinander. Dort steigt die Luft auf.'
        },
        {
          id: 'passat-bw3', typ: 'beschriften', abb: 'passat',
          frage: 'Beschrifte die Grafik des Passatkreislaufs.',
          strukturen: ['tief', 'hoch', 'itc', 'suedost_passat'],
          erkl: 'Tief und ITC liegen am Äquator, das Hoch an den Wendekreisen. Auf der Südhalbkugel weht der Südost-Passat zum Äquator.'
        },
        {
          id: 'passat-bw4', typ: 'sortieren',
          frage: 'Gehört das zu den immerfeuchten oder zu den trockenen Tropen? Sortiere.',
          kategorien: ['immerfeuchte Tropen', 'trockene Tropen'],
          items: [
            ['Luft steigt auf', 0],
            ['Luft sinkt ab', 1],
            ['Tiefdruckgebiet', 0],
            ['Hochdruckgebiet', 1],
            ['tropischer Regenwald', 0],
            ['Teile der Wüsten', 1]
          ],
          erkl: 'Am Äquator (immerfeucht) steigt die Luft auf: Tief und Regenwald. An den Wendekreisen (trocken) sinkt sie ab: Hoch und kaum Regen.'
        },
        {
          id: 'passat-bw5', typ: 'behauptung',
          aussage: 'Der Nordost-Passat weht auf der Südhalbkugel.',
          stimmt: false,
          gruende: [
            'Der Nordost-Passat weht auf der Nordhalbkugel. Auf der Südhalbkugel weht der Südost-Passat.',
            'Er kommt aus dem Norden und überquert deshalb den Äquator bis zur Südhalbkugel.',
            'Er weht auf beiden Halbkugeln, aber nur in großer Höhe.'
          ],
          richtig: 0,
          erkl: 'Durch die Erdrotation kommt der Passat auf der Nordhalbkugel aus Nordosten und auf der Südhalbkugel aus Südosten.'
        },
        {
          id: 'passat-bw6', typ: 'wahl', abb: 'zenit', abbOpts: { monat: 12, ohneDatum: true },
          frage: 'Die Abbildung zeigt, wo die Sonne an einem Tag mittags im Zenit steht. Welcher Tag ist es?',
          optionen: ['21. Dezember', '21. Juni', '21. März'],
          richtig: 0,
          erkl: 'Die Sonne steht über dem südlichen Wendekreis im Zenit. Das ist am 21. Dezember der Fall.'
        },
        {
          id: 'passat-bw7', typ: 'luecke',
          frage: 'Ergänze die Sätze zur Gliederung der Tropen.',
          text: 'In den {immerfeuchten|trockenen} Tropen regnet es das ganze Jahr. Je näher ein Ort in den wechselfeuchten Tropen am Wendekreis liegt, desto {kürzer|länger} ist die Regenzeit.',
          erkl: 'Am Äquator regnet es ganzjährig. Zum Wendekreis hin liegt ein Ort immer kürzer im Regengürtel der ITC.'
        }
      ],
      schreiben: [
        {
          id: 'passat-bs1', operator: 'erklaeren',
          frage: 'Erkläre mithilfe des Passatkreislaufes die Gliederung der Tropen.',
          tipp: 'Gehe vom Äquator zu den Wendekreisen vor und verbinde jeweils Ursache und Folge.',
          begriffe: [
            { name: 'immerfeucht', muster: ['immerfeucht'] },
            { name: 'wechselfeucht', muster: ['wechselfeucht'] },
            { name: 'trockene Tropen', muster: ['trocken'] },
            { name: 'ITC', muster: ['itc', 'konvergenz'] },
            { name: 'Passat', muster: ['passat'] },
            { name: 'Hochdruckgebiet', muster: ['hoch'] },
            { name: 'Zenitstand', muster: ['zenit'] }
          ],
          punkte: [
            { text: 'Gliederung nach dem Niederschlag in immerfeuchte, wechselfeuchte und trockene Tropen, mit Lage.', p: 1 },
            { text: 'Am Äquator: starke Erwärmung, die Luft steigt auf, kühlt ab, Wolken und ergiebige Niederschläge.', p: 1 },
            { text: 'Tief am Boden (ITC). Folge: immerfeuchte Tropen.', p: 1 },
            { text: 'An den Wendekreisen: Die Luft sinkt ab, erwärmt sich, die Wolken lösen sich auf, Hoch. Folge: trockene Tropen.', p: 1 },
            { text: 'Passate (Nordost-, Südost-Passat) strömen bodennah zurück zum Äquator.', p: 1 },
            { text: 'Die ITC wandert mit dem Zenitstand: Regenzeit unter der ITC, Trockenzeit beim Passat. Folge: wechselfeuchte Tropen, Regenzeit zum Wendekreis hin kürzer.', p: 1 },
            { text: 'Ursachen und Folgen sind mit Fachbegriffen verknüpft (weil, dadurch, deshalb).', p: 1 }
          ],
          muster: '<p>Die Tropen werden nach dem Niederschlag in die immerfeuchten Tropen am Äquator, die wechselfeuchten Tropen und die trockenen Tropen an den Wendekreisen gegliedert. Der Grund dafür ist der Passatkreislauf.</p>' +
            '<p>Am Äquator fällt die Sonnenstrahlung steil ein. Dadurch wird die Luft stark erwärmt und steigt auf. In der Höhe kühlt sie ab, Wolken bilden sich, und es fallen fast täglich ergiebige Niederschläge. Am Boden entsteht ein Tiefdruckgebiet. Es gehört zur innertropischen Konvergenzzone (ITC), in der die Passate zusammenströmen. Deshalb liegen am Äquator die immerfeuchten Tropen.</p>' +
            '<p>In der Höhe strömt die Luft polwärts und sinkt an den Wendekreisen ab. Dabei erwärmt sie sich, die Wolken lösen sich auf, und am Boden entsteht ein Hochdruckgebiet. Weil es dort kaum regnet, liegen an den Wendekreisen die trockenen Tropen. Vom Hoch strömt die Luft als Nordost- bzw. Südost-Passat bodennah zum Äquator zurück.</p>' +
            '<p>Die ITC wandert mit dem Zenitstand der Sonne. Liegt sie über einem Gebiet zwischen Äquator und Wendekreis, ist dort Regenzeit, weht dort der Passat, ist Trockenzeit. So entstehen die wechselfeuchten Tropen. Je näher am Wendekreis, desto kürzer ist die Regenzeit.</p>'
        }
      ]
    },

    funk: [
      { id: 'passat-f1', aussage: 'Die Tropen liegen zwischen den beiden Wendekreisen.', stimmt: true, erkl: 'Die tropische Zone reicht von 23,5° N bis 23,5° S.' },
      { id: 'passat-f2', aussage: 'Am 21. Dezember steht die Sonne über dem nördlichen Wendekreis im Zenit.', stimmt: false, erkl: 'Am 21. Dezember steht sie über dem südlichen Wendekreis, am 21. Juni über dem nördlichen.' },
      { id: 'passat-f3', aussage: 'Am Äquator steigt erwärmte Luft auf.', stimmt: true, erkl: 'Die steile Einstrahlung erwärmt Erde und Luft stark, die Luft steigt auf.' },
      { id: 'passat-f4', aussage: 'Der Passat weht bodennah von den Wendekreisen zum Äquator.', stimmt: true, erkl: 'Er strömt aus den Hochdruckgebieten an den Wendekreisen zurück zum Äquator.' },
      { id: 'passat-f5', aussage: 'An den Wendekreisen entsteht am Boden ein Tiefdruckgebiet.', stimmt: false, erkl: 'Dort sinkt die Luft ab, es entsteht ein Hochdruckgebiet. Das Tief liegt am Äquator.' },
      { id: 'passat-f6', aussage: 'Auf der Nordhalbkugel weht der Südost-Passat.', stimmt: false, erkl: 'Auf der Nordhalbkugel weht der Nordost-Passat, auf der Südhalbkugel der Südost-Passat.' },
      { id: 'passat-f7', aussage: 'Die Tropen werden nach der Temperatur gegliedert.', stimmt: false, erkl: 'Gegliedert wird nach dem Niederschlag. Heiß ist es in allen Teilen der Tropen.' },
      { id: 'passat-f8', aussage: 'In den wechselfeuchten Tropen wechseln sich Regenzeit und Trockenzeit ab.', stimmt: true, erkl: 'Daher der Name: Mal liegt die ITC über dem Gebiet, mal weht der Passat.' },
      { id: 'passat-f9', aussage: 'Die ITC wandert mit dem Zenitstand der Sonne.', stimmt: true, erkl: 'Mit etwas Verzögerung folgt die ITC mit ihrem Regengürtel dem Zenitstand.' },
      { id: 'passat-f10', aussage: 'Die immerfeuchten Tropen liegen an den Wendekreisen.', stimmt: false, erkl: 'Sie liegen am Äquator zwischen etwa 10° N und 10° S. An den Wendekreisen liegen die trockenen Tropen.' },
      { id: 'passat-f11', aussage: 'Am 23. September steht die Sonne über dem Äquator im Zenit.', stimmt: true, erkl: 'Am 21. März und am 23. September steht die Sonne über dem Äquator im Zenit.' },
      { id: 'passat-f12', aussage: 'Absinkende Luft kühlt sich ab, deshalb bilden sich an den Wendekreisen Wolken.', stimmt: false, erkl: 'Absinkende Luft erwärmt sich, die Wolken lösen sich auf, und es regnet kaum.' }
    ],

    souvenirs: [
      {
        id: 'passat-s1', titel: 'Die Wendekreise wandern',
        text: '<p>Die Erdachse ist heute um etwa 23,4° geneigt. Diese Neigung ist nicht ganz fest: In einem Zyklus von rund 41 000 Jahren schwankt sie zwischen etwa 22,1° und 24,5°. Zurzeit wird sie langsam kleiner.</p>' +
          '<p>Die Wendekreise liegen genau so weit vom Äquator entfernt, wie die Erdachse geneigt ist. Deshalb rücken sie zurzeit ganz langsam auf den Äquator zu, um etwa 15 Meter im Jahr. Die 23,5° im Buch sind ein gerundeter Wert.</p>',
        nachweis: 'NASA Science: „Milankovitch (Orbital) Cycles and Their Role in Earth’s Climate“ (2020); Wikipedia, Artikel „Tropic of Cancer“'
      },
      {
        id: 'passat-s2', titel: 'Mit dem Passat nach Amerika',
        text: '<p>Seefahrer nutzten den Nordost-Passat jahrhundertelang, um mit Segelschiffen von Europa nach Amerika zu fahren: zuerst nach Süden bis etwa zu den Kanarischen Inseln, dann mit dem gleichmäßig wehenden Passat nach Westen über den Atlantik.</p>' +
          '<p>Auch Christoph Kolumbus fuhr 1492 auf seiner ersten Reise von den Kanarischen Inseln aus nach Westen. Im Englischen heißen die Passate bis heute „trade winds“.</p>',
        nachweis: 'NOAA National Ocean Service: „What are the trade winds?“; Encyclopaedia Britannica, Stichwort „trade wind“'
      }
    ]
  });

  Object.assign(W.lexikon, {
    'Tropen': 'Die tropische Zone zwischen dem nördlichen und dem südlichen Wendekreis (23,5° N und 23,5° S). Ganzjährig heiß, gegliedert nach dem Niederschlag.',
    'Wendekreis': 'Breitenkreis bei 23,5° N (nördlicher Wendekreis) und 23,5° S (südlicher Wendekreis). Weiter nach Norden oder Süden steht die Sonne nie im Zenit.',
    'Zenit': 'Der Punkt genau über dir. Steht die Sonne im Zenit, scheint sie mittags senkrecht auf die Erdoberfläche. Das gibt es nur in den Tropen.',
    'Zenitstand': 'Der Ort, über dem die Sonne mittags im Zenit steht. Er wandert im Jahreslauf zwischen den Wendekreisen.',
    'Erdachse': 'Gedachte Linie durch Nord- und Südpol, um die sich die Erde dreht. Sie steht schräg zur Umlaufbahn um die Sonne.',
    'immerfeuchte Tropen': 'Teil der Tropen zwischen etwa 10° N und 10° S entlang des Äquators. Ganzjährig heiß und feucht, tropischer Regenwald.',
    'wechselfeuchte Tropen': 'Teil der Tropen nördlich und südlich der immerfeuchten Tropen. Gleich hohe Temperaturen, Wechsel von Regen- und Trockenzeit, Savannen.',
    'trockene Tropen': 'Teil der Tropen auf Höhe der Wendekreise. Es regnet kaum, sie umfassen auch Teile der Wüsten.',
    'Regenzeit': 'Monate mit viel Niederschlag. Im Klimadiagramm ragt die Niederschlagssäule dann über die Temperaturkurve (feuchter Monat). In den wechselfeuchten Tropen ist Regenzeit, wenn die ITC über dem Gebiet liegt.',
    'Trockenzeit': 'Monate mit wenig oder keinem Niederschlag. Im Klimadiagramm bleibt die Niederschlagssäule dann unter der Temperaturkurve (trockener Monat). In den wechselfeuchten Tropen ist Trockenzeit, wenn der Passat aus dem Hochdruckgebiet weht.',
    'Passatkreislauf': 'Kreislauf der Luft in den Tropen: Aufsteigen am Äquator, polwärts in der Höhe, Absinken an den Wendekreisen, als Passat zurück zum Äquator.',
    'Passatzirkulation': 'Anderer Name für den Passatkreislauf, den Kreislauf der Luft zwischen Äquator und Wendekreisen.',
    'Tiefdruckgebiet': 'Gebiet mit niedrigem Luftdruck am Boden (T). Entsteht dort, wo Luft aufsteigt, zum Beispiel am Äquator.',
    'Hochdruckgebiet': 'Gebiet mit hohem Luftdruck am Boden (H). Entsteht dort, wo Luft absinkt, zum Beispiel an den Wendekreisen.',
    'ITC': 'Innertropische Konvergenzzone: Tiefdruckgürtel um den Äquator, in dem die Passate aufeinandertreffen und die Luft aufsteigt. Hier regnet es viel.',
    'Passate': 'Bodennahe Winde, die aus den Hochdruckgebieten an den Wendekreisen zum Äquator wehen: Nordost-Passat und Südost-Passat.',
    'Nordost-Passat': 'Passat der Nordhalbkugel. Er kommt aus Nordosten und weht zum Äquator.',
    'Südost-Passat': 'Passat der Südhalbkugel. Er kommt aus Südosten und weht zum Äquator.'
  });
})();
