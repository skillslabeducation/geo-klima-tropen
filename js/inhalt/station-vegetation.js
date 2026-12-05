/* Station 3: Querflug Afrika, Vegetationszonen der Tropen (Buch S. 24–27) */
(function () {
  'use strict';
  var W = (window.W = window.W || {});

  var NIEDERSCHLAG = ['über 1500 mm', 'über 1000 mm', '500–1000 mm', '250–500 mm', 'unter 250 mm'];
  var REGENZEIT = ['ganzjährig feucht', '6–10 Monate', '4–6 Monate', 'bis 4 Monate, oft Dürre', 'sehr kurz, oft Dürre'];

  W.stationen.push({
    id: 'vegetation', nr: 3, titel: 'Querflug Afrika', ort: 'Sahara bis Äquator', thema: 'Vegetationszonen der Tropen', buch: 'S. 24–27', checkliste: 5,
    pilotin: 'Wir fliegen tief von der Sahara nach Süden bis zum Äquator. Schau aus dem Fenster: Mit jeder Flugstunde wird es unter uns grüner.',
    leitfrage: 'Warum passen Klima und Pflanzen zusammen, und wie ändert sich die Vegetation vom Wendekreis bis zum Äquator?',

    karten: [
      {
        titel: 'Klima und Pflanzen passen zusammen',
        text: '<p>Pflanzen benötigen für ihr Wachstum insbesondere <strong>Wärme und Feuchtigkeit</strong>. Daher hängt es vom Klima ab, wie viele und welche Pflanzen in einem Gebiet vorkommen.</p>' +
          '<ul><li>Eine <strong>Buche</strong> gedeiht in der gemäßigten Zone bei niedrigeren Temperaturen und benötigt mehr Feuchtigkeit.</li>' +
          '<li>Ein <strong>Kaktus</strong> wächst zum Beispiel in der subtropischen Zone.</li></ul>' +
          '<p>Die Pflanzendecke eines Gebiets nennt man <dfn>Vegetation</dfn>. Gebiete mit gleicher oder ähnlicher Pflanzendecke werden zu einer <dfn>Vegetationszone</dfn> zusammengefasst. Die Vegetationszonen ziehen sich, ebenso wie die Klimazonen, gürtelartig um die Erde. Deutschland liegt zum Beispiel in der Vegetationszone der sommergrünen Laub- und Mischwälder.</p>',
        merk: 'Pflanzen brauchen vor allem Wärme und Feuchtigkeit. Deshalb bestimmt das Klima, welche Pflanzen wachsen. Gebiete mit ähnlicher Pflanzendecke bilden eine Vegetationszone.',
        achtung: '<strong>Aufgepasst:</strong> Klimazone und Vegetationszone sind nicht dasselbe. Die Klimazonen unterscheidet man nach der Temperatur, die Vegetationszonen nach den Pflanzen. In der tropischen Klimazone gibt es zum Beispiel mehrere Vegetationszonen: den Regenwald und verschiedene Savannen.'
      },
      {
        titel: 'Anbaugrenzen: Was wo wächst',
        text: '<p>Genau wie die natürliche Vegetation haben auch Feldfrüchte unterschiedliche Ansprüche an Temperatur und Niederschlag. Viele Nutzpflanzen, zum Beispiel <strong>Bananen und Oliven</strong>, vertragen keinen Frost. Sie können nur in den Tropen oder Subtropen angebaut werden. Jede Nutzpflanze hat deshalb eine <dfn>Anbaugrenze</dfn>.</p>' +
          '<p>Auf dem Satellitenbild im Buch (S. 24, M3) sind die nördlichen Anbaugrenzen in Europa eingezeichnet: Kartoffeln wachsen am weitesten im Norden, danach folgen Winterweizen und Wein. Der Ölbaum (Olive) wächst nur im Süden, am Mittelmeer.</p>' +
          '<p>Das Klima beeinflusst also auch die Landwirtschaft. Landwirtschaftliche Nutzpflanzen haben in weiten Teilen der Welt die <dfn>natürliche Vegetation</dfn> zurückgedrängt. In Deutschland gab es vor 1500 Jahren noch dichte Wälder mit Buchen, Eichen und Tannen. Pflanzen aus der Mittelmeerregion findet man bei uns normalerweise nicht in der Natur.</p>',
        merk: 'Nutzpflanzen haben Anbaugrenzen. Bananen und Oliven vertragen keinen Frost und wachsen nur in den Tropen oder Subtropen.',
        achtung: '<strong>Aufgepasst:</strong> Natürliche Vegetation ist das, was ohne den Menschen wachsen würde. In Deutschland wären das vor allem Laub- und Mischwälder, auch wenn heute dort oft Felder liegen.'
      },
      {
        titel: 'Vom Wendekreis zum Äquator',
        abb: 'querschnitt', abbOpts: { beschriftet: true },
        text: '<p>Im Regenwald und in den Savannen ist es das ganze Jahr warm: Die Jahresdurchschnittstemperatur liegt über 24 °C, es gibt keine Jahreszeiten. Den Unterschied macht der <strong>Niederschlag</strong>. Vom Äquator zu den Wendekreisen nehmen die Niederschläge und die Zahl der Regenmonate ab. Deshalb folgen in beide Richtungen aufeinander: tropischer Regenwald, Feuchtsavanne, Trockensavanne, Dornstrauchsavanne und Wüste.</p>' +
          '<p>Am Äquator ist es <dfn>immerfeucht</dfn>, es regnet das ganze Jahr. In den Savannen ist es <dfn>wechselfeucht</dfn>: Auf eine <dfn>Regenzeit</dfn> folgt eine <dfn>Trockenzeit</dfn>. Eine <dfn>Savanne</dfn> ist Grasland mit einzeln oder in Gruppen stehenden Bäumen und Sträuchern. Je kürzer die Regenzeit, desto niedriger das Gras und desto weniger Bäume.</p>' +
          '<p>Zwischen Trockensavanne und Dornstrauchsavanne verläuft die <dfn>Trockengrenze des Regenfeldbaus</dfn>. Richtung Wüste reicht der Regen danach nicht mehr für Ackerbau ohne Bewässerung. Warum die Regenmonate abnehmen, erklärt der Passatkreislauf an Station 4.</p>',
        merk: 'Vom Äquator zu den Wendekreisen nehmen Niederschlag und Regenmonate ab: tropischer Regenwald, Feuchtsavanne, Trockensavanne, Dornstrauchsavanne, Wüste.',
        achtung: '<strong>Aufgepasst:</strong> Warm ist es im Regenwald und in allen Savannen. Was sich vom Äquator zum Wendekreis ändert, ist vor allem der Niederschlag.'
      },
      {
        titel: 'Tropischer Regenwald und Feuchtsavanne',
        foto: 'regenwald',
        text: '<p><strong>Tropischer Regenwald</strong> (immerfeucht)</p>' +
          '<ul><li>über 1500 mm Niederschlag, ganzjährig feucht, Pflanzenwachstum das ganze Jahr</li>' +
          '<li>Schlingpflanzen, über 40 000 immergrüne Baumarten, darunter <dfn>Edelhölzer</dfn> wie Teak und Mahagoni</li>' +
          '<li>ununterbrochener Anbau möglich, aber zum Teil schlechte Böden</li>' +
          '<li>Anbau: Maniok, Bananen, Kakao, Kaffee, Zuckerrohr, Edelhölzer</li></ul>' +
          '<p><strong>Feuchtsavanne</strong> (wechselfeucht)</p>' +
          '<ul><li>über 1000 mm Niederschlag, 6–10 Monate Regenzeit, Wachstum an mehr als 300 Tagen</li>' +
          '<li>(über)mannshohes Gras, Baumgruppen, Wälder</li>' +
          '<li>zwei Ernten im Jahr, zum Teil schlechte Böden</li>' +
          '<li>Anbau: Maniok, Mais, Erdnüsse, Baumwolle. Viehhaltung: Rinder</li></ul>',
        merk: 'Tropischer Regenwald: über 1500 mm, ganzjährig feucht, immergrüne Bäume. Feuchtsavanne: über 1000 mm, 6–10 Regenmonate, (über)mannshohes Gras und Wälder.',
        achtung: '<strong>Aufgepasst:</strong> Das Buch nennt das Gras der Feuchtsavanne auf S. 25 „übermannshoch“, auf S. 27 „mannshoch“. Beides gilt als richtig.'
      },
      {
        titel: 'Trockensavanne, Dornstrauchsavanne und Wüste',
        foto: 'trockensavanne',
        text: '<p><strong>Trockensavanne</strong> (wechselfeucht)</p>' +
          '<ul><li>500–1000 mm, 4–6 Monate Regenzeit, Wachstum an mehr als 180 Tagen</li>' +
          '<li>brusthohes Gras, Bäume wie die <dfn>Schirmakazie</dfn> und der <dfn>Affenbrotbaum</dfn></li>' +
          '<li>eine Ernte, dürregefährdet. Anbau: Hirse, Mais, Erdnüsse, Baumwolle. Vieh: Rinder, Schafe</li></ul>' +
          '<p><strong>Dornstrauchsavanne</strong> (wechselfeucht)</p>' +
          '<ul><li>250–500 mm, bis 4 Monate Regenzeit, oft Dürre, Wachstum an weniger als 180 Tagen</li>' +
          '<li>kniehohes Gras, Sträucher, vereinzelt Bäume</li>' +
          '<li>Anbau nur mit Bewässerung (zum Teil <dfn>Versalzung</dfn>): Reis, Baumwolle. Vieh: Schafe, Ziegen, Rinder, Kamele (<dfn>Nomadismus</dfn>)</li></ul>' +
          '<p><strong>Wüste und Halbwüste</strong></p>' +
          '<ul><li>weniger als 250 mm, sehr kurze Regenzeit, oft Dürre, Wachstum an weniger als 60 Tagen</li>' +
          '<li>vegetationslos oder vereinzelte Zwergsträucher und Gräser</li>' +
          '<li>Anbau nur mit Bewässerung: Oasenkulturen, Baumwolle, Reis. Vieh: Kamele, Schafe</li></ul>',
        merk: 'Trockensavanne: 500–1000 mm, 4–6 Regenmonate, brusthohes Gras. Dornstrauchsavanne: 250–500 mm, bis 4 Regenmonate, kniehohes Gras. Wüste: unter 250 mm, kaum Pflanzen.',
        achtung: '<strong>Aufgepasst:</strong> Die Tabelle im Buch (S. 26/27) stellt die Wüste zu den Subtropen, mit deutlichen Temperaturunterschieden zwischen Sommer und Winter. Auf S. 46 zählen Teile der Wüsten zu den trockenen Tropen. Beides passt zusammen: Die großen Wüsten liegen an den Wendekreisen, im Grenzbereich von Tropen und Subtropen.'
      },
      {
        titel: 'Die Vegetationszonen Afrikas verorten',
        abb: 'afrika', abbOpts: { beschriftet: true, nur: ['aequator', 'wendekreis_n', 'wendekreis_s'] }, legende: 'vegetation',
        text: '<p>In Afrika sieht man die Abfolge besonders gut (Karte M2 im Buch, S. 24). Der tropische Regenwald liegt beiderseits des Äquators im Kongobecken und an der Küste Westafrikas. Nach Norden und nach Süden folgen Feuchtsavanne, Trockensavanne und Dornstrauchsavanne. Am nördlichen Wendekreis liegt die Wüste Sahara. Auch im Südwesten Afrikas, nahe dem südlichen Wendekreis, gibt es Wüste.</p>' +
          '<p>Wie die Klimazonen verlaufen auch die Vegetationszonen nicht genau parallel. In Ostafrika ist es zum Beispiel auch nahe am Äquator recht trocken, und es gibt ein Hochland.</p>' +
          '<p>Beim Verorten nennst du die Lage zum Äquator, zu den Wendekreisen und zu den Nachbarzonen, zum Beispiel: „Die Trockensavanne liegt nördlich und südlich der Feuchtsavanne, zwischen Regenwald und Wüste.“</p>',
        merk: 'In Afrika folgen auf den Regenwald am Äquator nach Norden und Süden Feuchtsavanne, Trockensavanne, Dornstrauchsavanne und Wüste. Die Sahara liegt am nördlichen Wendekreis.',
        achtung: '<strong>Aufgepasst:</strong> Die Wüste liegt nicht am Äquator, sondern an den Wendekreisen. Am Äquator ist es am feuchtesten.'
      },
      {
        titel: 'Überblick: alle Vegetationszonen der Erde',
        text: '<p>Die Tabelle im Buch (S. 26/27) zeigt alle Klima- und Vegetationszonen im Überblick. Geübt werden hier die Tropen. Den Rest brauchst du nur zum Nachschlagen.</p>' +
          '<table><thead><tr><th>Klimazone</th><th>Vegetationszonen</th></tr></thead><tbody>' +
          '<tr><td>polare Zone</td><td><dfn>Tundra</dfn> und polare Kältewüste (Zwergsträucher)</td></tr>' +
          '<tr><td>subpolare Zone</td><td>nördlicher Nadelwald (Lärchen, Fichten, Moore)</td></tr>' +
          '<tr><td>gemäßigte Zone</td><td>sommergrüner Laub- und Mischwald (Eichen, Buchen, Tannen), <dfn>Steppe</dfn> (bis übermannshohes Gras)</td></tr>' +
          '<tr><td>Subtropen</td><td><dfn>Hartlaubgehölze</dfn> (Zypressen, Pinien), Wüste und Halbwüste</td></tr>' +
          '<tr><td>Tropen</td><td>Dornstrauch-, Trocken- und Feuchtsavanne (wechselfeucht), tropischer Regenwald (immerfeucht)</td></tr></tbody></table>' +
          '<p>Das Pflanzenwachstum wird in den kalten Zonen vor allem durch <strong>Kälte</strong> eingeschränkt, in Steppe, Wüste und Savannen durch <strong>Trockenheit</strong>.</p>',
        merk: 'Jede Klimazone hat typische Vegetationszonen: polar Tundra, subpolar nördlicher Nadelwald, gemäßigt Laub- und Mischwald und Steppe, Subtropen Hartlaubgehölze und Wüste, Tropen Savannen und Regenwald.',
        achtung: '<strong>Aufgepasst:</strong> Steppe und Savanne sind beide Grasland. Die Steppe liegt aber in der gemäßigten Zone mit kalten Wintern, die Savanne in den Tropen.'
      }
    ],

    ueben: [
      {
        id: 'vegetation-u1', typ: 'wahl',
        frage: 'Eine Buche wächst in der gemäßigten Zone, ein Kaktus zum Beispiel in der subtropischen Zone. Was steckt laut Buch dahinter?',
        optionen: [
          'Die Buche gedeiht bei niedrigeren Temperaturen und braucht mehr Feuchtigkeit als ein Kaktus.',
          'Die Buche braucht mehr Wärme und weniger Feuchtigkeit als ein Kaktus.',
          'Die Buche wurde vom Menschen gepflanzt, der Kaktus wächst von Natur aus.',
          'Die Buche verträgt keinen Wind, deshalb wächst sie nicht in den Subtropen.'
        ],
        richtig: 0,
        erkl: 'Pflanzen brauchen vor allem Wärme und Feuchtigkeit, aber jede Art in anderem Maß. Deshalb passen Klima und Pflanzen zusammen.'
      },
      {
        id: 'vegetation-u2', typ: 'eingabe',
        frage: 'Wie nennt man ein Gebiet mit gleicher oder ähnlicher Pflanzendecke, das sich gürtelartig um die Erde zieht?',
        akzeptiert: ['Vegetationszone', 'Vegetationszonen'],
        nicht: ['Klimazone', 'Klimazonen', 'Anbaugrenze'],
        erkl: 'Vegetationszone: gleiche oder ähnliche Pflanzendecke. Die Klimazone richtet sich dagegen nach der Temperatur.'
      },
      {
        id: 'vegetation-u3', typ: 'reihenfolge',
        frage: 'Auf dem Satellitenbild im Buch (S. 24, M3) sind die nördlichen Anbaugrenzen in Europa eingezeichnet. Ordne die Nutzpflanzen von der nördlichsten zur südlichsten Anbaugrenze.',
        schritte: ['Kartoffeln', 'Winterweizen', 'Wein', 'Ölbaum (Oliven)'],
        erkl: 'Kartoffeln kommen am weitesten nach Norden. Oliven vertragen keinen Frost und wachsen nur im Süden, am Mittelmeer.'
      },
      {
        id: 'vegetation-u4', typ: 'mehrfach',
        frage: 'Welche Nutzpflanzen vertragen laut Buch keinen Frost und können nur in den Tropen oder Subtropen angebaut werden?',
        optionen: ['Bananen', 'Oliven', 'Kartoffeln', 'Roggen'],
        richtig: [0, 1],
        erkl: 'Bananen und Oliven brauchen ein frostfreies Klima. Kartoffeln und Roggen werden in der gemäßigten Zone angebaut, auch in Deutschland.'
      },
      {
        id: 'vegetation-u5', typ: 'reihenfolge',
        frage: 'Du fliegst in Afrika vom Äquator nach Norden bis zum Wendekreis. Ordne die Vegetationszonen in der Reihenfolge, in der du sie überfliegst.',
        schritte: ['tropischer Regenwald', 'Feuchtsavanne', 'Trockensavanne', 'Dornstrauchsavanne', 'Wüste'],
        erkl: 'Vom Äquator zum Wendekreis nehmen Niederschlag und Regenmonate ab, deshalb wird die Vegetation immer niedriger und spärlicher.'
      },
      {
        id: 'vegetation-u6', typ: 'beschriften', abb: 'querschnitt',
        frage: 'Beschrifte den Querschnitt vom Wendekreis zum Äquator.',
        strukturen: ['wueste', 'dornstrauchsavanne', 'trockensavanne', 'feuchtsavanne', 'regenwald', 'trockengrenze'],
        erkl: 'Von links nach rechts: Wüste, Dornstrauchsavanne, Trockensavanne, Feuchtsavanne, tropischer Regenwald. Die rote Linie ist die Trockengrenze des Regenfeldbaus.'
      },
      {
        id: 'vegetation-u7', typ: 'tabelle',
        frage: 'Fülle die Tabelle nach dem Buch (S. 26/27) aus.',
        spalten: ['', 'Niederschlag im Jahr', 'Regenzeit'],
        zeilen: [
          { kopf: 'tropischer Regenwald', zellen: [{ optionen: NIEDERSCHLAG, richtig: 0 }, { optionen: REGENZEIT, richtig: 0 }] },
          { kopf: 'Feuchtsavanne', zellen: [{ optionen: NIEDERSCHLAG, richtig: 1 }, { optionen: REGENZEIT, richtig: 1 }] },
          { kopf: 'Trockensavanne', zellen: [{ optionen: NIEDERSCHLAG, richtig: 2 }, { optionen: REGENZEIT, richtig: 2 }] },
          { kopf: 'Dornstrauchsavanne', zellen: [{ optionen: NIEDERSCHLAG, richtig: 3 }, { optionen: REGENZEIT, richtig: 3 }] },
          { kopf: 'Wüste und Halbwüste', zellen: [{ optionen: NIEDERSCHLAG, richtig: 4 }, { optionen: REGENZEIT, richtig: 4 }] }
        ],
        erkl: 'Vom Regenwald zur Wüste nehmen Niederschlag und Regenmonate Schritt für Schritt ab. Die Feuchtsavanne hat mehr Regenmonate als die Trockensavanne.'
      },
      {
        id: 'vegetation-u8', typ: 'zuordnen',
        frage: 'Welche Pflanzen sind typisch für welche Zone? Ordne zu.',
        paare: [
          ['Schlingpflanzen, über 40 000 immergrüne Baumarten, Edelhölzer', 'tropischer Regenwald'],
          ['(über)mannshohes Gras, Baumgruppen, Wälder', 'Feuchtsavanne'],
          ['brusthohes Gras, Schirmakazien, Affenbrotbäume', 'Trockensavanne'],
          ['kniehohes Gras, Sträucher, vereinzelt Bäume', 'Dornstrauchsavanne'],
          ['vegetationslos oder vereinzelte Zwergsträucher und Gräser', 'Wüste und Halbwüste']
        ],
        erkl: 'Merke die Höhe des Grases: kniehoch in der Dornstrauchsavanne, brusthoch in der Trockensavanne, (über)mannshoch in der Feuchtsavanne.'
      },
      {
        id: 'vegetation-u9', typ: 'antippen', abb: 'afrika',
        frage: 'Wo liegt die Trockensavanne nördlich des Äquators? Tippe die richtige Nummer an.',
        auswahl: ['regenwald', 'feuchtsavanne', 'trockensavanne', 'dornstrauchsavanne', 'wueste'], richtig: 'trockensavanne',
        erkl: 'Die Trockensavanne liegt zwischen Feuchtsavanne und Dornstrauchsavanne. In Westafrika liegt zum Beispiel Ouagadougou in ihr.'
      },
      {
        id: 'vegetation-u10', typ: 'antippen', abb: 'afrika',
        frage: 'Wo liegt die Feuchtsavanne nördlich des Äquators?',
        auswahl: ['feuchtsavanne', 'trockensavanne', 'regenwald', 'dornstrauchsavanne'], richtig: 'feuchtsavanne',
        erkl: 'Die Feuchtsavanne schließt direkt an den Regenwald an. Nach Norden folgt dann die Trockensavanne.'
      },
      {
        id: 'vegetation-u11', typ: 'antippen', abb: 'afrika',
        frage: 'Welcher dieser Orte liegt in der Dornstrauchsavanne am Südrand der Sahara?',
        auswahl: ['ort_tahoua', 'ort_ouagadougou', 'ort_jaunde', 'ort_ouargla'], richtig: 'ort_tahoua',
        erkl: 'Tahoua im Niger liegt auf etwa 15° N am Südrand der Sahara. Weiter südlich liegt Ouagadougou in der Trockensavanne, Ouargla liegt mitten in der Wüste, Jaunde im Regenwald.'
      },
      {
        id: 'vegetation-u12', typ: 'wahl', foto: 'feuchtsavanne',
        frage: 'Zu welcher Vegetationszone passt das Foto?',
        optionen: ['Feuchtsavanne', 'Trockensavanne', 'Dornstrauchsavanne', 'tropischer Regenwald'],
        richtig: 0,
        erkl: 'Typisch für die Feuchtsavanne: hohes Gras, Baumgruppen und kleine Wälder. Im Regenwald steht dagegen dichter Wald mit mehreren Stockwerken.'
      },
      {
        id: 'vegetation-u13', typ: 'wahl', foto: 'dornstrauchsavanne',
        frage: 'Zu welcher Vegetationszone passt das Foto?',
        optionen: ['Dornstrauchsavanne', 'Trockensavanne', 'Feuchtsavanne', 'Wüste und Halbwüste'],
        richtig: 0,
        erkl: 'Typisch für die Dornstrauchsavanne: Sträucher, vereinzelt niedrige Bäume und höchstens kniehohes Gras. In der Wüste gäbe es fast gar keine Pflanzen.'
      },
      {
        id: 'vegetation-u14', typ: 'wahl', abb: 'klimadiagramm', abbOpts: { ort: 'bangui', anonym: 'A' },
        frage: 'Zu welcher Vegetationszone passt Klimadiagramm A? Achte auf N und zähle die Monate, in denen die Säule über die Kurve ragt.',
        optionen: ['Feuchtsavanne', 'Trockensavanne', 'Dornstrauchsavanne', 'tropischer Regenwald'],
        richtig: 0,
        erkl: 'N = 1459 mm, also über 1000 mm, und 9 Regenmonate (März bis November): Das passt zur Feuchtsavanne (6–10 Monate). Für den Regenwald fehlen über 1500 mm und die ganzjährige Feuchte. Das Diagramm gehört zu Bangui.'
      },
      {
        id: 'vegetation-u15', typ: 'wahl', abb: 'klimadiagramm', abbOpts: { ort: 'tahoua', anonym: 'B' },
        frage: 'Zu welcher Vegetationszone passt Klimadiagramm B?',
        optionen: ['Dornstrauchsavanne', 'Trockensavanne', 'Feuchtsavanne', 'Wüste und Halbwüste'],
        richtig: 0,
        erkl: 'N = 372 mm (250–500 mm) und nur 3 Regenmonate (Juli bis September): Dornstrauchsavanne. Für die Wüste wären es unter 250 mm. Das Diagramm gehört zu Tahoua im Niger.'
      },
      {
        id: 'vegetation-u16', typ: 'sortieren',
        frage: 'Was wird wo angebaut oder gehalten? Ordne nach der Tabelle im Buch (S. 26/27) zu.',
        kategorien: ['Regenwald', 'Trockensavanne', 'Wüste'],
        items: [
          ['Kakao', 0], ['Edelhölzer', 0], ['Zuckerrohr', 0],
          ['Hirse', 1], ['Erdnüsse', 1], ['Rinder', 1],
          ['Oasenkulturen', 2], ['Kamele', 2]
        ],
        erkl: 'Im Regenwald: Kakao, Zuckerrohr, Edelhölzer. In der Trockensavanne eine Ernte, zum Beispiel Hirse und Erdnüsse, dazu Rinder und Schafe. In der Wüste Anbau nur mit Bewässerung in Oasen, dazu Kamele und Schafe.'
      },
      {
        id: 'vegetation-u17', typ: 'sortieren',
        frage: 'Ist hier Anbau ohne Bewässerung möglich, also Regenfeldbau? Ordne zu.',
        kategorien: ['ohne Bewässerung', 'nur mit Bewässerung'],
        items: [
          ['Kakao und Kaffee im tropischen Regenwald', 0],
          ['Maniok und Mais in der Feuchtsavanne', 0],
          ['Hirse und Erdnüsse in der Trockensavanne', 0],
          ['Reis und Baumwolle in der Dornstrauchsavanne', 1],
          ['Oasenkulturen in der Wüste', 1]
        ],
        erkl: 'Die Trockengrenze des Regenfeldbaus liegt zwischen Trockensavanne und Dornstrauchsavanne. Dahinter reicht der Regen nicht, Anbau ist nur mit Bewässerung möglich, zum Teil mit Versalzung.'
      },
      {
        id: 'vegetation-u18', typ: 'luecke',
        frage: 'Die Trockengrenze des Regenfeldbaus: Wähle die passenden Wörter.',
        text: 'Die Trockengrenze des Regenfeldbaus verläuft zwischen der {Trockensavanne|Feuchtsavanne|Wüste} und der {Dornstrauchsavanne|Feuchtsavanne|Regenwald}. Auf der Seite zum Äquator hin reicht der {Regen|Wind|Schatten} für den Ackerbau aus. In Richtung Wüste ist Anbau nur mit {Bewässerung|Dünger|Maschinen} möglich.',
        erkl: 'Regenfeldbau heißt Ackerbau nur mit Regenwasser. In der Dornstrauchsavanne und in der Wüste geht das nicht mehr.'
      },
      {
        id: 'vegetation-u19', typ: 'behauptung',
        aussage: 'Je näher ein Ort am Äquator liegt, desto weniger Regenmonate hat er.',
        stimmt: false,
        gruende: [
          'Umgekehrt: Zum Äquator hin nehmen Niederschlag und Regenmonate zu. Am trockensten ist es an den Wendekreisen.',
          'Das stimmt, denn am Äquator ist es am heißesten, deshalb verdunstet der Regen dort sofort.',
          'Das stimmt, denn der Regenwald braucht wenig Regen, weil seine Bäume viel Wasser speichern.'
        ],
        richtig: 0,
        erkl: 'Regenwald am Äquator: ganzjährig feucht. Wüste an den Wendekreisen: sehr kurze Regenzeit, oft Dürre.'
      },
      {
        id: 'vegetation-u20', typ: 'wahl', operatorTraining: true,
        frage: 'Die Aufgabe lautet: „<strong>Beschreibe</strong> die Trockensavanne.“ Welche Antwort erfüllt den Arbeitsauftrag am besten?',
        optionen: [
          'In der Trockensavanne fallen 500–1000 mm Niederschlag, die Regenzeit dauert 4–6 Monate. Es wächst brusthohes Gras mit Schirmakazien und Affenbrotbäumen. Möglich ist eine Ernte im Jahr.',
          'Die Regenzeit ist in der Trockensavanne kürzer als in der Feuchtsavanne. Deshalb wächst das Gras nicht so hoch, und deshalb ist auch nur eine Ernte im Jahr möglich.',
          'Die Trockensavanne liegt in Afrika zwischen Feuchtsavanne und Dornstrauchsavanne, nördlich und südlich des Regenwalds, zum Beispiel bei Ouagadougou.',
          'Ich finde die Trockensavanne am schönsten von allen Zonen, weil man dort Schirmakazien, Affenbrotbäume und weites Grasland sehen kann.'
        ],
        richtig: 0,
        erkl: 'Beschreiben heißt: genau und geordnet wiedergeben, wie etwas ist. Die zweite Antwort erklärt Ursachen, die dritte verortet nur, die vierte ist eine Meinung.'
      },
      {
        id: 'vegetation-u21', typ: 'zuordnen',
        frage: 'Überblick über die Erde (S. 26/27): Ordne jeder Klimazone eine typische Vegetationszone zu.',
        paare: [
          ['polare Zone', 'Tundra und polare Kältewüste'],
          ['subpolare Zone', 'nördlicher Nadelwald'],
          ['gemäßigte Zone', 'sommergrüner Laub- und Mischwald'],
          ['Subtropen', 'Hartlaubgehölze'],
          ['Tropen (immerfeucht)', 'tropischer Regenwald']
        ],
        erkl: 'Je kälter, desto spärlicher die Vegetation: Tundra im Norden, dann Nadelwald, dann Laub- und Mischwald. Die Hartlaubgehölze wachsen in den Subtropen, zum Beispiel am Mittelmeer.'
      }
    ],

    erklaeren: [
      {
        id: 'vegetation-e1', operator: 'erlaeutern',
        frage: 'Erläutere, warum Klima und Pflanzen zusammenpassen. (Buch S. 25, A1b)',
        tipp: 'Starte mit dem, was Pflanzen zum Wachsen brauchen. Belege dann mit Beispielen: Buche und Kaktus, die Zonen der Tropen, Bananen und Oliven.',
        begriffe: [
          { name: 'Wärme', muster: ['waerme', 'temperatur'] },
          { name: 'Feuchtigkeit', muster: ['feucht', 'niederschlag', 'regen'] },
          { name: 'Vegetationszone', muster: ['vegetationszone'] },
          { name: 'Klimazone', muster: ['klimazone'] },
          { name: 'Anbaugrenze', muster: ['anbaugrenze'] }
        ],
        punkte: [
          { text: 'Pflanzen benötigen für ihr Wachstum vor allem Wärme und Feuchtigkeit.', p: 1 },
          { text: 'Deshalb hängt es vom Klima ab, wie viele und welche Pflanzen in einem Gebiet wachsen.', p: 1 },
          { text: 'Beispiel: Die Buche gedeiht in der gemäßigten Zone bei niedrigeren Temperaturen und braucht mehr Feuchtigkeit als ein Kaktus in der subtropischen Zone.', p: 1 },
          { text: 'Beispiel Tropen: Bei über 1500 mm und ganzjähriger Feuchte wächst Regenwald. Mit weniger Regenmonaten wird das Gras niedriger (Savannen), unter 250 mm wachsen kaum Pflanzen (Wüste).', p: 1 },
          { text: 'Gebiete mit ähnlicher Pflanzendecke bilden Vegetationszonen. Sie ziehen sich wie die Klimazonen gürtelartig um die Erde.', p: 1 },
          { text: 'Auch Nutzpflanzen haben Ansprüche: Bananen und Oliven vertragen keinen Frost und haben deshalb Anbaugrenzen.', p: 1 }
        ],
        muster: '<p>Pflanzen benötigen für ihr Wachstum vor allem Wärme und Feuchtigkeit. Deshalb hängt es vom Klima ab, wie viele und welche Pflanzen in einem Gebiet wachsen. Eine Buche zum Beispiel gedeiht in der gemäßigten Zone bei niedrigeren Temperaturen und braucht mehr Feuchtigkeit als ein Kaktus, der in der subtropischen Zone wächst.</p>' +
          '<p>Das zeigt sich auch in den Tropen: Am Äquator fallen über 1500 mm Niederschlag, und es ist ganzjährig feucht. Dort wächst tropischer Regenwald. Je weniger Regenmonate es gibt, desto niedriger wird das Gras, von der Feuchtsavanne bis zur Dornstrauchsavanne. In der Wüste mit weniger als 250 mm wachsen kaum Pflanzen.</p>' +
          '<p>Gebiete mit ähnlicher Pflanzendecke bilden Vegetationszonen. Sie ziehen sich wie die Klimazonen gürtelartig um die Erde. Auch Nutzpflanzen passen zum Klima: Bananen und Oliven vertragen keinen Frost und haben deshalb Anbaugrenzen.</p>'
      },
      {
        id: 'vegetation-e2', operator: 'beschreiben',
        frage: 'Beschreibe die Vegetationszonen der Tropen vom Äquator zum Wendekreis.',
        abb: 'querschnitt',
        tipp: 'Gehe Zone für Zone vor. Nenne jeweils Niederschlag, Regenzeit und typische Pflanzen. Vergiss die Trockengrenze des Regenfeldbaus nicht.',
        begriffe: [
          { name: 'tropischer Regenwald', muster: ['regenwald'] },
          { name: 'Feuchtsavanne', muster: ['feuchtsavanne'] },
          { name: 'Trockensavanne', muster: ['trockensavanne'] },
          { name: 'Dornstrauchsavanne', muster: ['dornstrauch'] },
          { name: 'Wüste', muster: ['wueste'] },
          { name: 'Trockengrenze', muster: ['trockengrenze'] }
        ],
        punkte: [
          { text: 'Am Äquator: tropischer Regenwald, über 1500 mm, ganzjährig feucht, immergrüne Bäume und Schlingpflanzen.', p: 1 },
          { text: 'Feuchtsavanne: über 1000 mm, 6–10 Monate Regenzeit, (über)mannshohes Gras, Baumgruppen und Wälder.', p: 1 },
          { text: 'Trockensavanne: 500–1000 mm, 4–6 Monate Regenzeit, brusthohes Gras, Schirmakazien und Affenbrotbäume.', p: 1 },
          { text: 'Zwischen Trockensavanne und Dornstrauchsavanne verläuft die Trockengrenze des Regenfeldbaus.', p: 1 },
          { text: 'Dornstrauchsavanne: 250–500 mm, bis 4 Monate Regenzeit, kniehohes Gras, Sträucher, vereinzelt Bäume.', p: 1 },
          { text: 'An den Wendekreisen: Wüste und Halbwüste, unter 250 mm, kaum Pflanzen.', p: 1 },
          { text: 'Zusammenfassung: Vom Äquator zum Wendekreis nehmen Niederschlag und Regenmonate ab, die Vegetation wird niedriger und spärlicher.', p: 1 }
        ],
        muster: '<p>Am Äquator liegt der tropische Regenwald. Dort fallen über 1500 mm Niederschlag, und es ist ganzjährig feucht. Es wachsen Schlingpflanzen und über 40 000 immergrüne Baumarten. Daran schließt die Feuchtsavanne an. Sie erhält über 1000 mm Niederschlag bei 6–10 Monaten Regenzeit. Hier wächst (über)mannshohes Gras mit Baumgruppen und Wäldern.</p>' +
          '<p>Es folgt die Trockensavanne mit 500–1000 mm und 4–6 Monaten Regenzeit. Typisch sind brusthohes Gras, Schirmakazien und Affenbrotbäume. Zwischen Trockensavanne und Dornstrauchsavanne verläuft die Trockengrenze des Regenfeldbaus. In der Dornstrauchsavanne fallen nur 250–500 mm, die Regenzeit dauert höchstens 4 Monate. Es wachsen kniehohes Gras, Sträucher und vereinzelt Bäume.</p>' +
          '<p>An den Wendekreisen liegen Wüsten und Halbwüsten mit weniger als 250 mm, in denen kaum Pflanzen wachsen. Vom Äquator zum Wendekreis nehmen also Niederschlag und Regenmonate ab, und die Vegetation wird immer niedriger und spärlicher.</p>'
      },
      {
        id: 'vegetation-e3', operator: 'vergleichen',
        frage: 'Vergleiche die Feuchtsavanne mit der Trockensavanne.',
        tipp: 'Nenne zuerst Gemeinsamkeiten. Vergleiche dann Punkt für Punkt: Niederschlag, Regenzeit, Pflanzen, Wachstum und Ernten, Anbau und Vieh. Satzbausteine: „Beide …“, „Während …, …“.',
        begriffe: [
          { name: 'wechselfeucht', muster: ['wechselfeucht'] },
          { name: 'Regenzeit', muster: ['regenzeit', 'regenmonat'] },
          { name: 'Niederschlag', muster: ['niederschlag', ' mm'] },
          { name: 'Ernte', muster: ['ernte'] },
          { name: 'mannshoch / brusthoch', muster: ['mannshoh', 'brusthoh'] }
        ],
        punkte: [
          { text: 'Gemeinsam: Beide sind wechselfeucht, liegen in den Tropen (über 24 °C), haben Regen- und Trockenzeit, Anbau ohne Bewässerung ist möglich.', p: 1 },
          { text: 'Niederschlag: Feuchtsavanne über 1000 mm, Trockensavanne 500–1000 mm.', p: 1 },
          { text: 'Regenzeit: Feuchtsavanne 6–10 Monate, Trockensavanne nur 4–6 Monate.', p: 1 },
          { text: 'Pflanzen: (über)mannshohes Gras, Baumgruppen und Wälder gegenüber brusthohem Gras mit Schirmakazien und Affenbrotbäumen.', p: 1 },
          { text: 'Wachstum: mehr als 300 Tage und zwei Ernten gegenüber mehr als 180 Tagen und einer Ernte, dürregefährdet.', p: 1 },
          { text: 'Anbau und Vieh: beide Mais, Erdnüsse, Baumwolle; Maniok und Rinder in der Feuchtsavanne, Hirse, Rinder und Schafe in der Trockensavanne.', p: 1 },
          { text: 'Lage: Die Feuchtsavanne liegt näher am Äquator, die Trockensavanne näher am Wendekreis.', p: 1 }
        ],
        muster: '<p>Feuchtsavanne und Trockensavanne liegen beide in den wechselfeuchten Tropen. In beiden ist es ganzjährig warm, und auf eine Regenzeit folgt eine Trockenzeit. In beiden ist Anbau ohne Bewässerung möglich, zum Beispiel von Mais, Erdnüssen und Baumwolle.</p>' +
          '<p>Während die Feuchtsavanne über 1000 mm Niederschlag und 6–10 Monate Regenzeit hat, erhält die Trockensavanne nur 500–1000 mm bei 4–6 Monaten Regenzeit. Deshalb wächst in der Feuchtsavanne (über)mannshohes Gras mit Baumgruppen und Wäldern, in der Trockensavanne dagegen nur brusthohes Gras mit Schirmakazien und Affenbrotbäumen. In der Feuchtsavanne wachsen Pflanzen an mehr als 300 Tagen, zwei Ernten sind möglich. In der Trockensavanne sind es mehr als 180 Tage und nur eine Ernte, die zudem dürregefährdet ist. In der Feuchtsavanne wird außerdem Maniok angebaut, in der Trockensavanne Hirse. Dort hält man neben Rindern auch Schafe.</p>' +
          '<p>Die Feuchtsavanne liegt näher am Äquator, die Trockensavanne näher am Wendekreis.</p>'
      },
      {
        id: 'vegetation-e4', operator: 'verorten',
        abb: 'afrika', abbOpts: { linien: true, beschriftet: true, nur: ['aequator', 'wendekreis_n', 'wendekreis_s'] },
        frage: 'Verorte die Trockensavanne in Afrika.',
        tipp: 'Nutze die Karte: Gib an, auf welchen Seiten des Äquators sie liegt, ungefähr auf welcher Breite, und zwischen welchen anderen Zonen. Ein Beispielort hilft.',
        begriffe: [
          { name: 'Äquator', muster: ['aequator'] },
          { name: 'nördliche Breite', muster: ['noerdlich', ' n '] },
          { name: 'Feuchtsavanne', muster: ['feuchtsavanne'] },
          { name: 'Dornstrauchsavanne', muster: ['dornstrauch'] },
          { name: 'Wendekreis', muster: ['wendekreis'] }
        ],
        punkte: [
          { text: 'Die Trockensavanne liegt in Afrika nördlich und südlich des Äquators, in den wechselfeuchten Tropen.', p: 1 },
          { text: 'Im Norden etwa zwischen 10° und 13° nördlicher Breite, als breiter Gürtel von Westafrika bis in den Osten (Sahel-Süden).', p: 1 },
          { text: 'Sie liegt zwischen der Feuchtsavanne (zum Äquator hin) und der Dornstrauchsavanne (zur Sahara hin).', p: 1 },
          { text: 'Im Süden etwa von 12° südlicher Breite bis zum südlichen Wendekreis; dazu Teile Ostafrikas (zum Beispiel die Serengeti in Tansania).', p: 1 },
          { text: 'Beispielort: Ouagadougou in Burkina Faso (etwa 12° N).', p: 1 }
        ],
        muster: '<p>Die Trockensavanne liegt in Afrika auf beiden Seiten des Äquators und gehört zu den wechselfeuchten Tropen. Im Norden erstreckt sie sich als breiter Gürtel von Westafrika bis in den Osten, ungefähr zwischen 10° und 13° nördlicher Breite. Zum Äquator hin grenzt sie an die Feuchtsavanne, zur Sahara hin an die Dornstrauchsavanne.</p>' +
          '<p>Im Süden liegt die Trockensavanne ungefähr zwischen 12° südlicher Breite und dem südlichen Wendekreis, außerdem in Teilen Ostafrikas wie der Serengeti in Tansania. Ein Ort in der Trockensavanne ist zum Beispiel Ouagadougou in Burkina Faso auf etwa 12° nördlicher Breite.</p>'
      }
    ],

    bericht: {
      wissen: [
        {
          id: 'vegetation-bw1', typ: 'antippen', abb: 'afrika',
          frage: 'Wo liegt die Dornstrauchsavanne nördlich des Äquators?',
          auswahl: ['dornstrauchsavanne', 'trockensavanne', 'feuchtsavanne', 'wueste', 'regenwald'], richtig: 'dornstrauchsavanne',
          erkl: 'Die Dornstrauchsavanne liegt am Südrand der Sahara, zwischen Wüste und Trockensavanne.'
        },
        {
          id: 'vegetation-bw2', typ: 'antippen', abb: 'afrika',
          frage: 'Wo liegt der tropische Regenwald?',
          auswahl: ['regenwald', 'feuchtsavanne_s', 'trockensavanne', 'wueste'], richtig: 'regenwald',
          erkl: 'Der tropische Regenwald liegt beiderseits des Äquators, wo es ganzjährig feucht ist.'
        },
        {
          id: 'vegetation-bw3', typ: 'wahl', abb: 'klimadiagramm', abbOpts: { ort: 'ouesso', anonym: 'C' },
          frage: 'Zu welcher Vegetationszone passt Klimadiagramm C?',
          optionen: ['tropischer Regenwald', 'Feuchtsavanne', 'Trockensavanne', 'Dornstrauchsavanne'],
          richtig: 0,
          erkl: 'N = 1635 mm, also über 1500 mm, und alle 12 Monate feucht: tropischer Regenwald. Das Diagramm gehört zu Ouesso im Kongobecken.'
        },
        {
          id: 'vegetation-bw4', typ: 'zuordnen',
          frage: 'Ordne jeder Beschreibung die passende Vegetationszone zu.',
          paare: [
            ['über 1500 mm, ganzjährig feucht', 'tropischer Regenwald'],
            ['über 1000 mm, 6–10 Monate Regenzeit', 'Feuchtsavanne'],
            ['500–1000 mm, 4–6 Monate Regenzeit', 'Trockensavanne'],
            ['250–500 mm, bis 4 Monate Regenzeit', 'Dornstrauchsavanne']
          ],
          erkl: 'Je mehr Niederschlag und Regenmonate, desto näher liegt die Zone am Äquator.'
        },
        {
          id: 'vegetation-bw5', typ: 'luecke',
          frage: 'Klima und Pflanzen: Wähle die passenden Wörter.',
          text: 'Pflanzen benötigen für ihr Wachstum vor allem {Wärme|Wind|Kälte} und {Feuchtigkeit|Trockenheit|Schatten}. Gebiete mit gleicher oder ähnlicher Pflanzendecke heißen {Vegetationszonen|Klimazonen|Anbaugrenzen}.',
          erkl: 'Weil Pflanzen Wärme und Feuchtigkeit brauchen, bestimmt das Klima die Vegetation.'
        },
        {
          id: 'vegetation-bw6', typ: 'behauptung',
          aussage: 'Die Trockengrenze des Regenfeldbaus liegt zwischen Regenwald und Feuchtsavanne.',
          stimmt: false,
          gruende: [
            'Sie liegt zwischen Trockensavanne und Dornstrauchsavanne. Richtung Wüste ist Anbau nur mit Bewässerung möglich.',
            'Das stimmt, denn in der Feuchtsavanne regnet es zu wenig für den Ackerbau.',
            'Sie liegt zwischen Dornstrauchsavanne und Wüste, denn nur in der Wüste braucht man Bewässerung.'
          ],
          richtig: 0,
          erkl: 'In der Trockensavanne ist noch eine Ernte ohne Bewässerung möglich, in der Dornstrauchsavanne nicht mehr.'
        },
        {
          id: 'vegetation-bw7', typ: 'reihenfolge',
          frage: 'Ordne die Vegetationszonen vom Wendekreis bis zum Äquator.',
          schritte: ['Wüste', 'Dornstrauchsavanne', 'Trockensavanne', 'Feuchtsavanne', 'tropischer Regenwald'],
          erkl: 'Zum Äquator hin nehmen Niederschlag und Regenmonate zu.'
        }
      ],
      schreiben: [
        {
          id: 'vegetation-bs1', operator: 'beschreiben',
          frage: 'Du fliegst in Afrika vom nördlichen Wendekreis nach Süden bis zum Äquator. Beschreibe, wie sich die Vegetation unterwegs verändert. Nenne für jede Zone Niederschlag, Regenzeit und typische Pflanzen.',
          begriffe: [
            { name: 'Wüste', muster: ['wueste'] },
            { name: 'Dornstrauchsavanne', muster: ['dornstrauch'] },
            { name: 'Trockensavanne', muster: ['trockensavanne'] },
            { name: 'Feuchtsavanne', muster: ['feuchtsavanne'] },
            { name: 'tropischer Regenwald', muster: ['regenwald'] },
            { name: 'Trockengrenze', muster: ['trockengrenze'] }
          ],
          punkte: [
            { text: 'Am Wendekreis: Wüste (Sahara), unter 250 mm, sehr kurze Regenzeit, kaum Pflanzen.', p: 1 },
            { text: 'Dornstrauchsavanne: 250–500 mm, bis 4 Monate Regenzeit, kniehohes Gras, Sträucher, vereinzelt Bäume.', p: 1 },
            { text: 'Danach die Trockengrenze des Regenfeldbaus: Ab hier ist Anbau ohne Bewässerung möglich.', p: 1 },
            { text: 'Trockensavanne: 500–1000 mm, 4–6 Monate Regenzeit, brusthohes Gras, Schirmakazien, Affenbrotbäume.', p: 1 },
            { text: 'Feuchtsavanne: über 1000 mm, 6–10 Monate Regenzeit, (über)mannshohes Gras, Baumgruppen, Wälder.', p: 1 },
            { text: 'Am Äquator: tropischer Regenwald, über 1500 mm, ganzjährig feucht, immergrüne Bäume, Schlingpflanzen.', p: 1 },
            { text: 'Zusammenfassung: Nach Süden nehmen Niederschlag und Regenmonate zu, die Vegetation wird höher und dichter.', p: 1 }
          ],
          muster: '<p>Am nördlichen Wendekreis überfliege ich die Wüste Sahara. Hier fallen weniger als 250 mm Niederschlag, die Regenzeit ist sehr kurz, und es wachsen kaum Pflanzen. Weiter südlich folgt die Dornstrauchsavanne mit 250–500 mm und höchstens 4 Monaten Regenzeit. Dort wachsen kniehohes Gras, Sträucher und vereinzelt Bäume.</p>' +
            '<p>Danach überquere ich die Trockengrenze des Regenfeldbaus. In der Trockensavanne fallen 500–1000 mm bei 4–6 Monaten Regenzeit. Hier wächst brusthohes Gras mit Schirmakazien und Affenbrotbäumen. In der Feuchtsavanne sind es über 1000 mm und 6–10 Monate Regenzeit. Das Gras ist (über)mannshoch, dazu kommen Baumgruppen und Wälder.</p>' +
            '<p>Am Äquator erreiche ich den tropischen Regenwald mit über 1500 mm Niederschlag. Er ist ganzjährig feucht, es wachsen Schlingpflanzen und immergrüne Bäume. Auf dem Weg nach Süden nehmen also Niederschlag und Regenmonate zu, und die Vegetation wird immer höher und dichter.</p>'
        }
      ]
    },

    funk: [
      { id: 'vegetation-f1', aussage: 'Pflanzen benötigen für ihr Wachstum vor allem Wärme und Feuchtigkeit.', stimmt: true, erkl: 'Richtig. Deshalb bestimmt das Klima die Vegetation.' },
      { id: 'vegetation-f2', aussage: 'Vom Äquator zum Wendekreis nehmen die Niederschläge zu.', stimmt: false, erkl: 'Sie nehmen ab. Am Äquator ist es am feuchtesten.' },
      { id: 'vegetation-f3', aussage: 'Die Feuchtsavanne hat 6 bis 10 Monate Regenzeit.', stimmt: true, erkl: 'Richtig, bei über 1000 mm Niederschlag im Jahr.' },
      { id: 'vegetation-f4', aussage: 'In der Dornstrauchsavanne wächst brusthohes Gras.', stimmt: false, erkl: 'Dort ist das Gras kniehoch. Brusthoch ist es in der Trockensavanne.' },
      { id: 'vegetation-f5', aussage: 'Der tropische Regenwald erhält über 1500 mm Niederschlag im Jahr.', stimmt: true, erkl: 'Richtig, und er ist ganzjährig feucht.' },
      { id: 'vegetation-f6', aussage: 'Die Trockengrenze des Regenfeldbaus liegt zwischen Feuchtsavanne und Trockensavanne.', stimmt: false, erkl: 'Sie liegt zwischen Trockensavanne und Dornstrauchsavanne.' },
      { id: 'vegetation-f7', aussage: 'Bananen und Oliven vertragen keinen Frost.', stimmt: true, erkl: 'Richtig. Deshalb wachsen sie nur in den Tropen oder Subtropen.' },
      { id: 'vegetation-f8', aussage: 'In der Trockensavanne sind zwei Ernten im Jahr möglich.', stimmt: false, erkl: 'Nur eine Ernte, und die ist dürregefährdet. Zwei Ernten gibt es in der Feuchtsavanne.' },
      { id: 'vegetation-f9', aussage: 'Schirmakazien und Affenbrotbäume sind typisch für die Trockensavanne.', stimmt: true, erkl: 'Richtig, zusammen mit brusthohem Gras.' },
      { id: 'vegetation-f10', aussage: 'Klimazone und Vegetationszone sind dasselbe.', stimmt: false, erkl: 'Klimazonen richten sich nach der Temperatur, Vegetationszonen nach den Pflanzen.' },
      { id: 'vegetation-f11', aussage: 'Ohne den Menschen wären in Deutschland vor allem Laub- und Mischwälder.', stimmt: true, erkl: 'Richtig. Deutschland liegt in der Zone der sommergrünen Laub- und Mischwälder.' },
      { id: 'vegetation-f12', aussage: 'Die Wüste Sahara liegt am Äquator.', stimmt: false, erkl: 'Die Sahara liegt am nördlichen Wendekreis. Am Äquator wächst Regenwald.' }
    ],

    souvenirs: [
      {
        id: 'vegetation-s1', titel: 'Ein Baum, älter als 2000 Jahre',
        text: '<p>Der Affenbrotbaum, auch Baobab genannt, ist der typische Baum der Trockensavanne. In seinem dicken Stamm speichert er Wasser.</p>' +
          '<p>Einzelne Affenbrotbäume werden sehr alt. Forschende haben das Alter mit der Radiokarbonmethode bestimmt: Der Baum „Panke“ in Simbabwe war über 2000 Jahre alt, als er um 2011 abstarb.</p>',
        nachweis: 'Alter: A. Patrut u. a., „The demise of the largest and oldest African baobabs“, Nature Plants 4 (2018), S. 423–426. Wasserspeicher: S. M. Chapotin u. a., „Baobab trees (Adansonia) in Madagascar use stored water to flush new leaves …“, New Phytologist (2006)'
      },
      {
        id: 'vegetation-s2', titel: 'Ein Wort aus der Karibik',
        text: '<p>Das Wort „Savanne“ kommt nicht aus Afrika. Es stammt aus dem Spanischen (sabana). Die Spanier haben es aus dem Taíno übernommen, einer indigenen Sprache der Karibik (zavana).</p>' +
          '<p>Heute nennt man so überall auf der Welt tropisches Grasland mit einzeln oder in Gruppen stehenden Bäumen und Sträuchern, auch in Afrika.</p>',
        nachweis: 'Duden online, Stichwort „Savanne“ (Bedeutung und Herkunft), 2026'
      }
    ]
  });

  Object.assign(W.lexikon, {
    'Vegetation': 'Pflanzendecke eines Gebiets, also alle Pflanzen, die dort wachsen.',
    'Vegetationszone': 'Gebiet mit gleicher oder ähnlicher Pflanzendecke. Vegetationszonen ziehen sich wie die Klimazonen gürtelartig um die Erde.',
    'natürliche Vegetation': 'Die Pflanzen, die ohne Eingriffe des Menschen in einem Gebiet wachsen würden. In Deutschland wären das vor allem Laub- und Mischwälder.',
    'Anbaugrenze': 'Grenze, bis zu der eine Nutzpflanze wegen Temperatur oder Niederschlag noch angebaut werden kann. Bananen und Oliven vertragen zum Beispiel keinen Frost.',
    'immerfeucht': 'Das ganze Jahr feucht, ohne Trockenzeit. Typisch für den tropischen Regenwald am Äquator.',
    'wechselfeucht': 'Regenzeit und Trockenzeit wechseln sich im Lauf des Jahres ab. Typisch für die Savannen.',
    'Regenzeit': 'Zeit im Jahr mit viel Niederschlag. Im Klimadiagramm ragen dann die Niederschlagssäulen über die Temperaturkurve.',
    'Trockenzeit': 'Zeit im Jahr mit wenig oder keinem Niederschlag.',
    'Savanne': 'Tropisches Grasland mit einzeln oder in Gruppen stehenden Bäumen und Sträuchern, in den wechselfeuchten Tropen. Je mehr Regenmonate, desto höher das Gras und desto mehr Bäume.',
    'Trockengrenze des Regenfeldbaus': 'Grenze zwischen Trockensavanne und Dornstrauchsavanne. Richtung Wüste reicht der Regen danach nicht mehr für Ackerbau ohne Bewässerung.',
    'Regenfeldbau': 'Ackerbau ohne künstliche Bewässerung. Die Pflanzen bekommen ihr Wasser nur aus dem Regen.',
    'Edelhölzer': 'Wertvolle Hölzer aus dem tropischen Regenwald, zum Beispiel Teak und Mahagoni.',
    'Schirmakazie': 'Baum der Savanne mit flacher, schirmförmiger Krone.',
    'Affenbrotbaum': 'Baum der Trockensavanne mit sehr dickem Stamm, auch Baobab genannt.',
    'Versalzung': 'Anreicherung von Salz im Boden. Sie kann entstehen, wenn in heißen, trockenen Gebieten bewässert wird: Das Wasser verdunstet, das Salz bleibt zurück.',
    'Nomadismus': 'Wirtschaftsform, bei der Viehhalter mit ihren Herden von Weideplatz zu Weideplatz ziehen.',
    'Tundra': 'Vegetationszone der polaren Zone: pflanzenarm, nur Moose, Flechten und Zwergsträucher.',
    'Steppe': 'Grasland der gemäßigten Zone mit kalten Wintern, heißen Sommern und weniger als 600 mm Niederschlag.',
    'Hartlaubgehölze': 'Vegetationszone der Subtropen mit Winterregen, zum Beispiel mit Zypressen und Pinien am Mittelmeer.'
  });
})();
