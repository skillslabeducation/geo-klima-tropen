/* Station 5: Oase Ouargla. Oasen in der Wüste (Buch S. 50/51).
   Checkliste 7: „die Nutzung von Oasen bewerten“.
   Einwohnerzahlen nach M6. Die Jahreszahl 1998 ist auf dem Buchfoto unscharf; Aufgaben rechnen deshalb nicht mit ihr. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});

  W.stationen.push({
    id: 'oase', nr: 5, titel: 'Oase', ort: 'Ouargla', thema: 'Oasen in der Wüste', buch: 'S. 50/51', checkliste: 7,
    pilotin: 'Landung mitten in der Sahara, 800 km südlich von Algier. Unten siehst du das Grün der Oase Ouargla, rundherum Sand und Stein.',
    leitfrage: 'Woher kommt das Wasser in der Wüste, wie hat sich die Oase Ouargla verändert, und wie ist ihre heutige Nutzung zu bewerten?',

    karten: [
      {
        titel: 'Wasser in der Wüste',
        foto: 'oase', diagramm: 'ouargla',
        text: '<p><dfn>Oasen</dfn> sind Wasserstellen in der Wüste. Weil Pflanzen Wasser zum Wachstum benötigen, bilden Oasen grüne Inseln im Meer der ansonsten pflanzenlosen Wüste. Auch Menschen leben nur dort dauerhaft, wo es Wasser gibt.</p>' +
          '<p>Das Wasser gelangt auf zwei Wegen in die Oase: über oberirdische Flüsse, die es in die Wüste transportieren (<dfn>Flussoase</dfn>), oder als Grundwasser (<dfn>Grundwasseroase</dfn>). Durch Brunnen oder die Entnahme aus dem Fluss wird es unter anderem für die Landwirtschaft genutzt.</p>' +
          '<p>In der Sahara gibt es große Wasservorräte in <strong>1000 bis 4000 m Tiefe</strong>. Dieses Wasser ist etwa <strong>20 000 Jahre</strong> alt und stammt aus einer Zeit, in der es dort mehr regnete als heute. Man nennt es <dfn>fossiles Wasser</dfn>. Weil es in der Sahara heute nur sehr wenig regnet, erneuern sich diese Vorräte kaum. Wie wenig Niederschlag fällt, zeigt das Klimadiagramm von Ouargla.</p>',
        merk: 'Oasen sind Wasserstellen in der Wüste. Ihr Wasser kommt aus Flüssen (Flussoase) oder aus dem Grundwasser (Grundwasseroase). Fossiles Wasser liegt in der Sahara in 1000 bis 4000 m Tiefe, ist etwa 20 000 Jahre alt und erneuert sich heute kaum.',
        achtung: '<strong>Aufgepasst:</strong> „Fossil“ heißt hier nicht „aus Fossilien“. Es heißt: Das Wasser stammt aus einer früheren Zeit, in der es mehr regnete.'
      },
      {
        titel: 'Drei Oasenarten',
        abb: 'oasenarten',
        text: '<p>Im Querschnitt siehst du, woher das Wasser einer Oase kommt (Buch S. 50, M2):</p>' +
          '<ul><li><dfn>artesische Brunnenoase</dfn>: Das Grundwasser wird durch einen Überdruck aus der wasserführenden Schicht an die Oberfläche gedrückt. In der Zeichnung kommt die Schicht von höher gelegenen Gebieten, in denen es regnet.</li>' +
          '<li><dfn>Grundwasseroase</dfn>: Das Grundwasser ist der Wasserlieferant. Es stammt aus Niederschlag in entfernten Regionen und wird über Brunnen gefördert.</li>' +
          '<li><dfn>Flussoase</dfn>: Der Fluss liefert das Wasser aus regenreichen Gebieten. Die Oase zieht sich am Flussufer entlang. Im Bild pumpt eine Motorpumpe das Wasser auf die Felder.</li></ul>' +
          '<p>Die <dfn>wasserführende Schicht</dfn> speichert Grundwasser und leitet es weiter. Eine <dfn>wasserundurchlässige Schicht</dfn> lässt kein Wasser durch.</p>',
        merk: 'Artesische Brunnenoase: Überdruck drückt das Grundwasser aus der wasserführenden Schicht an die Oberfläche. Grundwasseroase: Brunnen fördern Grundwasser aus entfernten Regionen. Flussoase: Ein Fluss bringt Wasser aus regenreichen Gebieten, die Oase liegt am Ufer.',
        achtung: '<strong>Aufgepasst:</strong> Auch die artesische Brunnenoase bekommt Grundwasser. Es steigt dort aber durch den Überdruck von selbst nach oben. Im Buch (M2) heißt nur die Oase, bei der ein Brunnen das Wasser holen muss, „Grundwasseroase“.'
      },
      {
        titel: 'Ouargla früher',
        abb: 'ouargla-wandel', abbOpts: { zeit: 'frueher', beschriftet: true },
        text: '<p>Die Oase <strong>Ouargla</strong> liegt in Algerien, 800 km südlich der Hauptstadt Algier, mitten in der Sahara (Buch S. 51, M3).</p>' +
          '<p>Früher diente die Oase als <strong>Versorgungsstation für Karawanen</strong> und als <strong>Handelsplatz</strong>. <dfn>Nomaden</dfn> tauschten hier unter anderem Felle und Fleisch gegen Anbaufrüchte und Wasser. In der Oase selbst bauten die Bauern auch Gemüse und Getreide an.</p>' +
          '<p>Wasser war kostbar. Ein Oasenbauer erinnert sich (M5): Man musste immer sparsam mit dem Wasser umgehen. Ein <dfn>Wasserwächter</dfn> passte auf, dass niemand zu viel Wasser auf seine Felder leitete.</p>',
        merk: 'Früher war Ouargla Versorgungsstation für Karawanen und Handelsplatz. Nomaden tauschten Felle und Fleisch gegen Anbaufrüchte und Wasser. Mit dem Wasser ging man sparsam um.',
        achtung: '<strong>Aufgepasst:</strong> Ouargla liegt nicht am Mittelmeer wie Algier, sondern 800 km südlich davon mitten in der Wüste.'
      },
      {
        titel: 'Ouargla heute',
        abb: 'ouargla-wandel', abbOpts: { zeit: 'heute', beschriftet: true },
        text: '<p>Als erstmals <strong>Asphaltstraßen</strong> durch die Wüste gebaut wurden, änderte sich das Leben in der Oase (M3):</p>' +
          '<ul><li><strong>Lkw</strong> übernahmen den Transport von Waren.</li>' +
          '<li>Der Anbau von Gemüse und Getreide lohnte sich nicht mehr, denn die Lebensmittel wurden günstig aus dem Norden in die Oase transportiert.</li>' +
          '<li>Viele Bauern spezialisierten sich auf den Anbau von <strong>Datteln</strong>, um sie ins Ausland zu verkaufen (<dfn>Export</dfn>).</li>' +
          '<li>Für neue Arbeitsplätze wurde ein <strong>Gewerbegebiet</strong> eingerichtet, mit Staatsbetrieben und Zulieferfirmen für die <strong>Erdöl- und Erdgasfelder</strong> südlich der Stadt.</li>' +
          '<li>Am Rand der Oase entstanden <strong>Hotelanlagen mit Swimmingpools</strong>. Die Regierung ließ <strong>Pumpstationen</strong> bauen, um die Landwirtschaft zu <dfn>intensivieren</dfn>. Mit dem Wasser werden auch die Pools gefüllt (M5).</li></ul>' +
          '<p>Heute ist Ouargla eine Oasenstadt mit über 200 000 Einwohnern und das Verwaltungszentrum der östlich-algerischen Sahara.</p>',
        merk: 'Heute: Asphaltstraßen und Lkw, Datteln für den Export, ein Gewerbegebiet für die Erdöl- und Erdgasfelder, Hotels mit Pools und Pumpstationen. Ouargla hat über 200 000 Einwohner.',
        achtung: '<strong>Aufgepasst:</strong> Gemüse und Getreide wachsen in Ouargla durchaus. Ihr Anbau lohnt sich nur nicht mehr, weil die Lebensmittel günstig aus dem Norden kommen.'
      },
      {
        titel: 'Ouargla wächst',
        abb: 'ouargla-einwohner', abbOpts: { ohneWerte: false },
        text: '<p>Das Diagramm (nach M6) zeigt, wie die Zahl der Einwohner der Oase Ouargla gestiegen ist: von 42 100 im Jahr 1977 auf 200 000 im Jahr 2019. Das ist fast das Fünffache.</p>' +
          '<p>So liest du ein Liniendiagramm:</p>' +
          '<ul><li><strong>Titel und Achsen:</strong> Was ist dargestellt? Hier die Einwohner (senkrecht) und die Jahre (waagerecht).</li>' +
          '<li><strong>Verlauf:</strong> Wo steigt die Linie steil, wo flach? Zwischen 1998 und 2008 wuchs die Zahl kaum, danach wieder stark.</li>' +
          '<li><strong>Rechnen:</strong> zum Beispiel die Zunahme 1977 bis 2019: 200 000 − 42 100 = 157 900 Einwohner.</li></ul>' +
          '<p>Mehr Menschen brauchen mehr Wasser, mehr Nahrung und mehr Wohnraum. Für eine Oase, die Wasser aus der Tiefe pumpt, ist das eine wichtige Frage (Buch S. 51, A4).</p>',
        merk: 'Die Einwohnerzahl von Ouargla stieg von 42 100 (1977) auf 200 000 (2019), also auf fast das Fünffache. Mehr Menschen brauchen mehr Wasser.',
        achtung: '<strong>Aufgepasst:</strong> „Stark gestiegen“ allein ist zu ungenau. Nenne Zahlen: Zwischen 2008 und 2019 kamen 67 000 Einwohner hinzu, mehr als in jedem Abschnitt davor.'
      },
      {
        titel: 'Ein Oasenbauer berichtet',
        text: '<p>Im Buch (M5) erzählt ein Oasenbauer aus Ouargla, wie sich sein Leben verändert hat. Das Wichtigste:</p>' +
          '<ul><li>Am Rand der Oase sind <strong>Hotelanlagen mit Swimmingpools</strong> entstanden. Er sieht das nicht gern, denn früher musste man immer sparsam mit dem Wasser umgehen.</li>' +
          '<li>Früher achtete ein <strong>Wasserwächter</strong> darauf, dass niemand zu viel Wasser auf seine Felder leitete. Heute scheint das nicht mehr wichtig, weil man angeblich genügend Wasser in der Tiefe gefunden hat.</li>' +
          '<li>Die algerische Regierung ließ <strong>Pumpstationen</strong> errichten, um die Landwirtschaft zu intensivieren. Mit dem Wasser werden auch die Pools gefüllt.</li>' +
          '<li>Für Touristen gibt es Kamelsafaris mit Übernachtung im Zelt, Allradtouren auf Sandpisten und Ballonfahrten über die Wüste.</li>' +
          '<li>Sein Sohn will nicht von der Landwirtschaft leben. Er möchte lieber in einem Hotel arbeiten: Dort verdiene man besser, und es sei ein sicherer Job.</li></ul>' +
          '<p>Achte auf das Wort „angeblich“: Der Bauer zweifelt, ob das Wasser in der Tiefe wirklich reicht. Das ist seine Sicht.</p>',
        merk: 'Der Oasenbauer (M5) sieht den Wandel kritisch: früher sparsamer Umgang mit Wasser und ein Wasserwächter, heute Pumpstationen, Pools und Tourismus. Sein Sohn will lieber im Hotel arbeiten, weil man dort besser verdient.',
        achtung: '<strong>Aufgepasst:</strong> M5 ist die Sicht einer einzelnen Person. Du kannst sie im Urteil nutzen, nenne sie dann aber als Meinung des Oasenbauern.'
      },
      {
        titel: 'So bewertest du die Nutzung einer Oase',
        abb: 'ouargla-wandel', abbOpts: { beschriftet: true, nur: ['karawane', 'handelsplatz', 'hotel', 'datteln', 'pumpstation', 'erdoel'] },
        text: '<p>„<strong>Bewerte</strong>“ heißt: erst sachlich abwägen, dann ein eigenes Urteil mit einem offen genannten <dfn>Maßstab</dfn>. So gehst du vor:</p>' +
          '<ul><li><strong>1. Vorteile</strong> mit Beispielen aus dem Material: Arbeitsplätze in Hotels, im Gewerbegebiet und bei Erdöl und Erdgas, Einkommen aus dem Dattelexport und dem Tourismus, Asphaltstraßen und günstige Lebensmittel aus dem Norden.</li>' +
          '<li><strong>2. Nachteile:</strong> hoher Wasserverbrauch für Pools und intensive Landwirtschaft aus Vorräten, die sich kaum erneuern, Aufgabe des Gemüse- und Getreideanbaus, Abhängigkeit vom Export und vom Tourismus, immer mehr Einwohner. Bewässerung kann zum Teil zu Versalzung führen.</li>' +
          '<li><strong>3. Abwägen</strong> nach Kriterien: ökologisch (Wasser, Boden), ökonomisch (Arbeit, Einkommen), sozial (Lebensweise, Zukunft der Familien). Das ist das <dfn>Sachurteil</dfn>.</li>' +
          '<li><strong>4. Maßstab und Urteil:</strong> Sag, was dir am wichtigsten ist, zum Beispiel „Mir ist wichtig, dass auch die nächste Generation noch Wasser hat“ oder „Für mich zählt, dass die Menschen Arbeit haben“. Dann urteilst du: eher dafür, eher dagegen oder nur unter Bedingungen. Das ist das <dfn>Werturteil</dfn>.</li></ul>' +
          '<p>Es gibt nicht das eine richtige Urteil. Gut ist ein Urteil, das beide Seiten kennt und begründet ist.</p>',
        merk: 'Bewerten: Vorteile und Nachteile mit Beispielen abwägen (Sachurteil), dann den eigenen Maßstab nennen und begründet urteilen (Werturteil).',
        achtung: '<strong>Aufgepasst:</strong> „Ich finde Pools blöd“ ist noch kein Werturteil. Ein Werturteil nennt den Maßstab und begründet ihn mit Fakten aus dem Material.'
      }
    ],

    ueben: [
      {
        id: 'oase-u1', typ: 'beschriften', abb: 'oasenarten',
        frage: 'Welche Oasenart zeigt welcher Querschnitt? Ordne die Namen zu.',
        strukturen: ['art_artesisch', 'art_grundwasser', 'art_fluss'],
        erkl: 'Wasser, das von selbst aufsteigt: artesische Brunnenoase. Ein Brunnen holt Grundwasser: Grundwasseroase. Ein Fluss mit Pumpe: Flussoase.'
      },
      {
        id: 'oase-u2', typ: 'beschriften', abb: 'oasenarten',
        frage: 'Beschrifte die Teile in den Querschnitten.',
        strukturen: ['wasserfuehrend', 'undurchlaessig', 'ueberdruck', 'brunnen', 'motorpumpe'],
        erkl: 'Die wasserführende Schicht (blau gepunktet) speichert Grundwasser, die wasserundurchlässige Schicht darunter lässt nichts durch.'
      },
      {
        id: 'oase-u3', typ: 'wahl',
        frage: 'In einer Oase gibt es keinen Fluss, und das Wasser steigt nicht von selbst auf. Die Bauern holen es aus einem tiefen Schacht nach oben. Welche Oasenart ist das?',
        optionen: ['Grundwasseroase', 'artesische Brunnenoase', 'Flussoase'],
        richtig: 0,
        erkl: 'Bei der Grundwasseroase wird das Grundwasser über Brunnen gefördert. Bei der artesischen Brunnenoase drückt der Überdruck das Wasser von selbst nach oben.'
      },
      {
        id: 'oase-u4', typ: 'zuordnen',
        frage: 'Ordne die Begriffe ihren Erklärungen zu.',
        paare: [
          ['Oase', 'Wasserstelle in der Wüste, eine grüne Insel'],
          ['fossiles Wasser', 'etwa 20 000 Jahre altes Grundwasser aus einer regenreicheren Zeit'],
          ['wasserführende Schicht', 'speichert Grundwasser und leitet es weiter'],
          ['wasserundurchlässige Schicht', 'lässt kein Wasser durch']
        ],
        erkl: 'Fossiles Wasser ist sehr altes Grundwasser. Es liegt in wasserführenden Schichten tief unter der Sahara.'
      },
      {
        id: 'oase-u5', typ: 'eingabe',
        frage: 'Wie nennt man das etwa 20 000 Jahre alte Grundwasser unter der Sahara, das aus einer regenreicheren Zeit stammt?',
        akzeptiert: ['fossiles Wasser', 'fossiles Grundwasser', 'fossil'],
        nicht: ['Grundwasser', 'Flusswasser', 'Regenwasser'],
        erkl: 'Man nennt es fossiles Wasser, weil es aus einer früheren Zeit stammt.'
      },
      {
        id: 'oase-u6', typ: 'behauptung',
        aussage: 'Fossiles Wasser erneuert sich schnell.',
        stimmt: false,
        gruende: [
          'Es stammt aus einer Zeit, in der es in der Sahara mehr regnete. Heute regnet es dort kaum, deshalb erneuert es sich kaum.',
          'In jeder Regenzeit füllen sich die Vorräte wieder auf, weil die ITC über die Sahara zieht.',
          'Die Flüsse aus den Bergen füllen die Vorräte jedes Jahr vollständig auf.'
        ],
        richtig: 0,
        erkl: 'Fossiles Wasser ist etwa 20 000 Jahre alt. Was heute gepumpt wird, kommt kaum wieder nach. Die Sahara liegt weitgehend außerhalb des Regengürtels der ITC.'
      },
      {
        id: 'oase-u7', typ: 'antippen', abb: 'afrika', abbOpts: { orte: ['ouargla', 'tahoua', 'ouagadougou', 'jaunde'] },
        frage: 'Wo liegt <strong>Ouargla</strong>? Tippe die Nummer an.',
        auswahl: ['ort_ouargla', 'ort_tahoua', 'ort_ouagadougou', 'ort_jaunde'], richtig: 'ort_ouargla',
        erkl: 'Ouargla liegt in Algerien mitten in der Sahara, 800 km südlich von Algier an der Mittelmeerküste. Die anderen Orte liegen weiter im Süden, in den Savannen und am Äquator.'
      },
      {
        id: 'oase-u8', typ: 'wahl',
        frage: 'Welche Lagebeschreibung passt zu Ouargla?',
        optionen: [
          'in Algerien, 800 km südlich der Hauptstadt Algier, mitten in der Sahara',
          'in Algerien, direkt an der Mittelmeerküste neben der Hauptstadt Algier',
          'im Niger, am Südrand der Sahara, in der Dornstrauchsavanne',
          'in Ägypten, am Ufer des Nils, 800 km südlich von Kairo'
        ],
        richtig: 0,
        erkl: 'Laut Buch (M3) liegt die Ouargla-Oase in Algerien, 800 km südlich der Hauptstadt Algier, mitten in der Sahara.'
      },
      {
        id: 'oase-u9', typ: 'sortieren',
        frage: 'Gehört das zu Ouargla früher oder heute? Sortiere.',
        kategorien: ['früher', 'heute'],
        items: [
          ['Versorgungsstation für Karawanen', 0],
          ['Nomaden tauschen Felle und Fleisch gegen Anbaufrüchte und Wasser', 0],
          ['ein Wasserwächter achtet auf die Verteilung des Wassers', 0],
          ['Gemüse und Getreide für die Oase', 0],
          ['Lkw transportieren Waren auf Asphaltstraßen', 1],
          ['Datteln für den Export', 1],
          ['Pumpstationen der Regierung', 1],
          ['Hotelanlagen mit Swimmingpools', 1],
          ['Gewerbegebiet für die Erdöl- und Erdgasfelder', 1]
        ],
        erkl: 'Früher: Karawanen, Handel, sparsame Wasserverteilung, Anbau für die Oase. Heute: Straßen, Export, Pumpen, Tourismus, Erdöl und Erdgas.'
      },
      {
        id: 'oase-u10', typ: 'mehrfach',
        frage: 'Welche Veränderungen in Ouargla nennt das Buch in M3? Wähle alle richtigen Antworten.',
        optionen: [
          'Asphaltstraßen und Lkw-Transport',
          'Spezialisierung auf Datteln für den Export',
          'ein Gewerbegebiet für die Erdöl- und Erdgasfelder',
          'Reisanbau auf großen Feldern',
          'ein Kanal mit Wasser vom Mittelmeer'
        ],
        richtig: [0, 1, 2],
        erkl: 'M3 nennt Straßen und Lkw, den Dattelanbau für den Export und das Gewerbegebiet. Reisanbau und einen Kanal erwähnt das Buch nicht.'
      },
      {
        id: 'oase-u11', typ: 'wahl',
        frage: 'Warum lohnte sich der Anbau von Gemüse und Getreide in Ouargla nicht mehr?',
        optionen: [
          'Lebensmittel wurden günstig aus dem Norden in die Oase transportiert.',
          'Das Grundwasser unter der Oase war vollständig aufgebraucht.',
          'Gemüse und Getreide wachsen in der Hitze der Sahara gar nicht.',
          'Die Regierung verbot den Anbau, um Platz für Hotels zu schaffen.'
        ],
        richtig: 0,
        erkl: 'Mit den Asphaltstraßen kamen die Lebensmittel günstig per Lkw aus dem Norden. Deshalb spezialisierten sich viele Bauern auf Datteln für den Export.'
      },
      {
        id: 'oase-u12', typ: 'luecke',
        frage: 'Was erzählt der Oasenbauer (M5)? Wähle die passenden Wörter.',
        text: 'Früher achtete ein {Wasserwächter|Hotelbesitzer|Karawanenführer} darauf, dass niemand zu viel Wasser auf seine Felder leitete. Die Regierung ließ {Pumpstationen|Staudämme|Kanäle} errichten, um die Landwirtschaft zu {intensivieren|verkleinern}. Sein Sohn möchte lieber {im Hotel|im Gewerbegebiet|auf dem Dattelfeld} arbeiten.',
        erkl: 'Der Wasserwächter sorgte für sparsame Verteilung. Heute pumpen Pumpstationen Wasser aus der Tiefe, und der Sohn zieht die Arbeit im Hotel vor.'
      },
      {
        id: 'oase-u13', typ: 'behauptung',
        aussage: 'Mit dem Wasser der Pumpstationen in Ouargla werden nicht nur Felder bewässert.',
        stimmt: true,
        gruende: [
          'Laut dem Oasenbauer werden mit dem Wasser auch die Swimmingpools der Hotels gefüllt.',
          'Das Wasser wird vor allem nach Algier geleitet, um dort Gemüse anzubauen.',
          'Die Pumpstationen fördern vor allem Erdöl für das Gewerbegebiet.'
        ],
        richtig: 0,
        erkl: 'M5: Die Regierung ließ Pumpstationen bauen, um die Landwirtschaft zu intensivieren. Mit dem Wasser werden auch die Pools gefüllt.'
      },
      {
        id: 'oase-u14', typ: 'wahl', abb: 'ouargla-einwohner', abbOpts: { ohneWerte: true },
        frage: 'Lies aus dem Diagramm ab: Ungefähr wie viele Einwohner hatte Ouargla im Jahr 1987?',
        optionen: ['etwa 80 000', 'etwa 40 000', 'etwa 130 000', 'etwa 200 000'],
        richtig: 0,
        erkl: 'Der Punkt für 1987 liegt zwischen den Linien für 50 000 und 100 000, näher an 100 000. Genau sind es laut Buch 81 700.'
      },
      {
        id: 'oase-u15', typ: 'zahl', abb: 'ouargla-einwohner',
        frage: 'Um wie viele Einwohner ist Ouargla von 1977 bis 2019 gewachsen? Schreib die Zahl ohne Leerzeichen, zum Beispiel 12500.',
        antwort: 157900, auch: [157.9], tol: 0, einheit: 'Einwohner',
        erkl: '200 000 − 42 100 = 157 900 Einwohner.'
      },
      {
        id: 'oase-u16', typ: 'antippen', abb: 'ouargla-einwohner', abbOpts: { ohneWerte: false },
        frage: 'In welchem Abschnitt wuchs die Einwohnerzahl am langsamsten? Tippe die Nummer an.',
        auswahl: ['abschnitt_1', 'abschnitt_2', 'abschnitt_3', 'abschnitt_4'], richtig: 'abschnitt_3',
        erkl: 'Zwischen 129 400 und 133 000 liegen nur 3600 Einwohner. Dort verläuft die Linie fast waagerecht.'
      },
      {
        id: 'oase-u17', typ: 'wahl',
        frage: 'Welche Folge des Bevölkerungswachstums ist für die Oase Ouargla besonders wichtig?',
        optionen: [
          'Der Wasserbedarf steigt, obwohl sich das Wasser aus der Tiefe kaum erneuert.',
          'Es regnet mehr, weil mehr Menschen in der Oase leben und Wasser verdunsten.',
          'Es werden weniger Datteln gebraucht, deshalb können Palmen gefällt werden.',
          'Die Wüste rund um die Oase wird kühler, weil mehr Häuser Schatten werfen.'
        ],
        richtig: 0,
        erkl: 'Mehr Menschen brauchen mehr Wasser. Wenn es aus fossilen Vorräten stammt, kommt kaum neues nach.'
      },
      {
        id: 'oase-u18', typ: 'sortieren',
        frage: 'Ist das bei der heutigen Nutzung von Ouargla eher ein Vorteil oder eher ein Nachteil? Sortiere.',
        kategorien: ['eher Vorteil', 'eher Nachteil'],
        items: [
          ['neue Arbeitsplätze im Gewerbegebiet und in Hotels', 0],
          ['Einnahmen aus dem Dattelexport', 0],
          ['bessere Verbindungen durch Asphaltstraßen', 0],
          ['hoher Wasserverbrauch für Pools und intensive Landwirtschaft', 1],
          ['fossiles Wasser erneuert sich kaum', 1],
          ['Abhängigkeit vom Export und vom Tourismus', 1]
        ],
        erkl: 'Arbeit, Einkommen und Verkehrswege sprechen dafür. Dagegen sprechen der hohe Verbrauch von Wasser, das kaum nachkommt, und die Abhängigkeit.'
      },
      {
        id: 'oase-u19', typ: 'sortieren', operatorTraining: true,
        frage: 'Sachurteil oder Werturteil? Ein Werturteil nennt einen eigenen Maßstab („mir ist wichtig“, „für mich zählt“). Sortiere.',
        kategorien: ['Sachurteil', 'Werturteil'],
        items: [
          ['Ökonomisch bringt der Dattelexport Ouargla Einnahmen, er macht die Bauern aber vom Verkauf ins Ausland abhängig.', 0],
          ['Ökologisch ist es problematisch, Pools mit Wasser aus der Tiefe zu füllen, weil es sich kaum erneuert.', 0],
          ['Sozial schaffen die Hotels neue Arbeitsplätze. Laut M5 verdient man dort besser als in der Landwirtschaft.', 0],
          ['Mir ist wichtig, dass auch meine Enkel noch Wasser haben. Deshalb lehne ich Swimmingpools in der Wüste ab.', 1],
          ['Für mich zählt vor allem, dass die Menschen in Ouargla Arbeit haben. Darum halte ich die Hotels für richtig.', 1],
          ['Mir ist Gerechtigkeit wichtig. Ich halte es für ungerecht, dass Touristen im Pool baden, während die Bauern früher jeden Tropfen zählten.', 1]
        ],
        erkl: 'Ein Sachurteil wägt nach Kriterien ab (ökologisch, ökonomisch, sozial). Ein Werturteil sagt zusätzlich, welcher Maßstab für dich zählt.'
      },
      {
        id: 'oase-u20', typ: 'wahl', operatorTraining: true,
        frage: 'Die Aufgabe lautet: „<strong>Bewerte</strong> die heutige Nutzung der Oase Ouargla.“ Welcher Schluss erfüllt den Arbeitsauftrag am besten?',
        optionen: [
          'Ouargla hat heute über 200 000 Einwohner, Hotels mit Pools, ein Gewerbegebiet für Erdöl und Erdgas und viele Dattelpalmen für den Export.',
          'Einerseits schaffen Hotels und Dattelexport Arbeit, andererseits wird Wasser verbraucht, das kaum nachkommt. Mir ist wichtig, dass auch spätere Generationen Wasser haben. Deshalb halte ich die Nutzung nur mit strengem Wassersparen für vertretbar.',
          'Ich finde Ouargla heute viel schöner als früher, weil es dort Hotels mit Swimmingpools, Kamelsafaris und Ballonfahrten über die Wüste gibt.',
          'Einerseits gibt es neue Arbeitsplätze, andererseits sinken die Wasservorräte. Insgesamt überwiegen die Vorteile, weil viele Menschen in Ouargla davon leben.'
        ],
        richtig: 1,
        erkl: 'Bewerten heißt: abwägen und einen eigenen Maßstab offen nennen. Die erste Antwort beschreibt nur, die dritte ist eine Meinung ohne Abwägung, die vierte ist ein Sachurteil ohne Maßstab (das wäre „beurteilen“).'
      }
    ],

    erklaeren: [
      {
        id: 'oase-e1', operator: 'beschreiben',
        frage: 'Beschreibe die Oase in der Zeichnung und ordne sie einer Oasenart zu (nach Buch S. 51, A1).',
        abb: 'oase-tal',
        tipp: 'Im Buch beschreibst du das Foto M1, hier eine Zeichnung. Beschreibe von außen nach innen: Umgebung, Tal, Wasser, Pflanzen, Siedlung. Dann nenne die Oasenart und begründe sie mit dem, was du siehst.',
        begriffe: [
          { name: 'Wüste', muster: ['wueste'] },
          { name: 'Tal', muster: ['tal'] },
          { name: 'Fluss', muster: ['fluss'] },
          { name: 'Palmen', muster: ['palme', 'dattel'] },
          { name: 'Flussoase', muster: ['flussoase'] }
        ],
        punkte: [
          { text: 'Umgebung: Wüste mit Sand und Felsen, hohe Felswände oder Hochflächen auf beiden Seiten, die Oase liegt in einem Tal.', p: 1 },
          { text: 'In der Mitte des Tals fließt ein Fluss. Entlang der Ufer zieht sich ein grüner Streifen aus Palmen und Feldern.', p: 1 },
          { text: 'Am Rand des grünen Streifens liegen kleine Siedlungen mit flachen Häusern.', p: 1 },
          { text: 'Zuordnung: Flussoase.', p: 1 },
          { text: 'Begründung: Der Fluss liefert das Wasser, die Oase zieht sich am Flussufer entlang.', p: 1 }
        ],
        muster: '<p>Die Zeichnung zeigt eine Oase in einem Tal mitten in der Wüste. Links und rechts erheben sich steile, kahle Felswände, oben liegen flache Hochflächen. Pflanzen wachsen dort nicht.</p>' +
          '<p>Durch die Mitte des Tals fließt ein Fluss. Entlang seiner Ufer zieht sich ein grüner Streifen aus Dattelpalmen und Feldern. Am Rand des grünen Streifens, wo die Wüste beginnt, liegen kleine Siedlungen mit flachen Häusern.</p>' +
          '<p>Die Oase ist eine Flussoase. Das erkennt man daran, dass ein Fluss das Wasser liefert und sich die Oase am Flussufer entlangzieht. Brunnen oder aufsteigendes Grundwasser sind nicht zu sehen.</p>'
      },
      {
        id: 'oase-e2', operator: 'erlaeutern',
        frage: 'Erläutere die Veränderungen in der Oase Ouargla (Buch S. 51, A2).',
        abb: 'ouargla-wandel', abbOpts: { beschriftet: true },
        tipp: 'Stell früher und heute gegenüber. Nenne zu jeder Veränderung den Grund und ein Beispiel aus dem Material (M3, M5, M6).',
        begriffe: [
          { name: 'Karawane', muster: ['karawane'] },
          { name: 'Asphaltstraße', muster: ['asphalt', 'strasse'] },
          { name: 'Datteln', muster: ['dattel'] },
          { name: 'Export', muster: ['export'] },
          { name: 'Gewerbegebiet', muster: ['gewerbe'] },
          { name: 'Pumpstation', muster: ['pump'] },
          { name: 'Tourismus', muster: ['touris', 'hotel'] }
        ],
        punkte: [
          { text: 'Früher: Versorgungsstation für Karawanen und Handelsplatz, Nomaden tauschten Felle und Fleisch gegen Anbaufrüchte und Wasser.', p: 1 },
          { text: 'Asphaltstraßen und Lkw übernehmen den Transport, Lebensmittel kommen günstig aus dem Norden.', p: 1 },
          { text: 'Deshalb lohnt sich Gemüse- und Getreideanbau nicht mehr, Bauern spezialisieren sich auf Datteln für den Export.', p: 1 },
          { text: 'Gewerbegebiet mit Staatsbetrieben und Zulieferern für die Erdöl- und Erdgasfelder schafft Arbeitsplätze.', p: 1 },
          { text: 'Tourismus: Hotels mit Pools, Kamelsafaris, Ballonfahrten. Pumpstationen fördern Wasser, auch für die Pools (M5).', p: 1 },
          { text: 'Früher sparsamer Umgang mit Wasser (Wasserwächter), heute scheint Wasser reichlich vorhanden. Die Einwohnerzahl stieg auf über 200 000.', p: 1 }
        ],
        muster: '<p>Ouargla hat sich von einer Versorgungsstation für Karawanen zu einer großen Oasenstadt entwickelt. Früher war die Oase ein Handelsplatz: Nomaden tauschten dort Felle und Fleisch gegen Anbaufrüchte und Wasser. Mit dem Wasser ging man sparsam um, ein Wasserwächter achtete auf die Verteilung.</p>' +
          '<p>Mit den Asphaltstraßen änderte sich das. Lkw übernahmen den Transport, und Lebensmittel kamen günstig aus dem Norden. Deshalb lohnte sich der Anbau von Gemüse und Getreide nicht mehr, und viele Bauern spezialisierten sich auf Datteln für den Export. Für neue Arbeitsplätze entstand ein Gewerbegebiet mit Staatsbetrieben und Zulieferfirmen für die Erdöl- und Erdgasfelder.</p>' +
          '<p>Außerdem kam der Tourismus: Es entstanden Hotels mit Swimmingpools, und es gibt Kamelsafaris und Ballonfahrten. Die Regierung ließ Pumpstationen bauen, deren Wasser auch die Pools füllt. Der Oasenbauer in M5 sieht das kritisch. Gleichzeitig wuchs die Stadt stark: von 42 100 Einwohnern 1977 auf 200 000 im Jahr 2019.</p>'
      },
      {
        id: 'oase-e3', operator: 'bewerten',
        frage: 'Bewerte die heutige Nutzung der Oase Ouargla.',
        tipp: 'Erst Vorteile und Nachteile mit Beispielen, dann abwägen. Zum Schluss nennst du deinen Maßstab („Mir ist wichtig, dass …“) und dein begründetes Urteil.',
        begriffe: [
          { name: 'fossiles Wasser', muster: ['fossil'] },
          { name: 'Arbeitsplätze', muster: ['arbeit'] },
          { name: 'Export', muster: ['export'] },
          { name: 'Tourismus', muster: ['touris', 'hotel'] },
          { name: 'Maßstab', muster: ['massstab', 'mir ist wichtig', 'fuer mich'] },
          { name: 'einerseits/andererseits', muster: ['einerseits', 'andererseits'] }
        ],
        punkte: [
          { text: 'Vorteile mit Beispielen: Arbeitsplätze (Hotels, Gewerbegebiet, Erdöl und Erdgas), Einkommen aus Dattelexport und Tourismus.', p: 1, art: 'sach' },
          { text: 'Weitere Vorteile: Asphaltstraßen, günstige Lebensmittel aus dem Norden, Ouargla als Verwaltungszentrum.', p: 1, art: 'sach' },
          { text: 'Nachteil Wasser: hoher Verbrauch für Pools und intensive Landwirtschaft, fossiles Wasser erneuert sich kaum.', p: 1, art: 'sach' },
          { text: 'Weitere Nachteile: Aufgabe des Gemüse- und Getreideanbaus, Abhängigkeit von Export und Tourismus, wachsende Bevölkerung braucht mehr Wasser.', p: 1, art: 'sach' },
          { text: 'Abwägung nach Kriterien (ökologisch, ökonomisch, sozial), z. B. mit „einerseits … andererseits“.', p: 1, art: 'sach' },
          { text: 'Eigener Maßstab offen genannt (z. B. Wasser für kommende Generationen, Arbeit für die Menschen).', p: 1, art: 'wert' },
          { text: 'Begründetes eigenes Urteil, das zum Maßstab passt.', p: 1, art: 'wert' },
          { text: 'Folgerung oder Bedingung, z. B. Wasser sparen, Pools begrenzen, nur so viel pumpen wie nötig.', p: 1, art: 'wert' }
        ],
        muster: '<p>Die heutige Nutzung der Oase Ouargla hat Vorteile und Nachteile. Einerseits bietet sie vielen Menschen Arbeit: in den Hotels, im Gewerbegebiet und bei den Zulieferfirmen für die Erdöl- und Erdgasfelder. Der Dattelexport und der Tourismus bringen Einkommen. Durch die Asphaltstraßen kommen Lebensmittel günstig aus dem Norden, und Ouargla ist ein wichtiges Verwaltungszentrum.</p>' +
          '<p>Andererseits wird sehr viel Wasser verbraucht, für die intensive Landwirtschaft und sogar für Swimmingpools. Dieses Wasser stammt aus der Tiefe und ist zum Teil fossiles Wasser, das sich kaum erneuert. Außerdem wurde der Anbau von Gemüse und Getreide aufgegeben, und die Oase hängt vom Export und vom Tourismus ab. Weil die Einwohnerzahl auf über 200 000 gestiegen ist, wird noch mehr Wasser gebraucht. Ökonomisch überwiegen also die Vorteile, sozial ist das Bild gemischt, ökologisch überwiegen die Nachteile.</p>' +
          '<p>Mir ist wichtig, dass auch die nächste Generation in Ouargla noch Wasser hat. Deshalb halte ich die heutige Nutzung nur unter Bedingungen für vertretbar: Pools in der Wüste sollten begrenzt werden, und es sollte nur so viel Wasser gepumpt werden, wie für die Menschen und die Felder nötig ist. Die Arbeitsplätze möchte ich erhalten, aber nicht auf Kosten der Wasservorräte.</p>'
      }
    ],

    bericht: {
      wissen: [
        {
          id: 'oase-bw1', typ: 'antippen', abb: 'oasenarten',
          frage: 'Welcher Querschnitt zeigt die <strong>Grundwasseroase</strong> aus M2, bei der das Wasser mit einem Brunnen gefördert wird? Tippe die Nummer an.',
          auswahl: ['art_artesisch', 'art_grundwasser', 'art_fluss'], richtig: 'art_grundwasser',
          erkl: 'Bei der Grundwasseroase holt ein Brunnen das Grundwasser nach oben.'
        },
        {
          id: 'oase-bw2', typ: 'wahl',
          frage: 'Wie alt ist das fossile Wasser unter der Sahara ungefähr?',
          optionen: ['etwa 20 000 Jahre', 'etwa 2000 Jahre', 'etwa 200 Jahre', 'etwa 200 000 Jahre'],
          richtig: 0,
          erkl: 'Laut Buch ist das Wasser in 1000 bis 4000 m Tiefe etwa 20 000 Jahre alt.'
        },
        {
          id: 'oase-bw3', typ: 'wahl',
          frage: 'Woher kommt das Wasser einer Flussoase?',
          optionen: [
            'aus einem Fluss, der Wasser aus regenreichen Gebieten bringt',
            'aus Regen, der jedes Jahr in der Oase selbst fällt',
            'aus Meerwasser, das in die Wüste gepumpt wird',
            'aus einer wasserführenden Schicht, durch Überdruck'
          ],
          richtig: 0,
          erkl: 'Bei der Flussoase liefert der Fluss das Wasser aus regenreichen Gebieten. Überdruck gehört zur artesischen Brunnenoase.'
        },
        {
          id: 'oase-bw4', typ: 'sortieren',
          frage: 'Ouargla früher oder heute? Sortiere.',
          kategorien: ['früher', 'heute'],
          items: [
            ['Handelsplatz für Nomaden', 0],
            ['Kamelsafaris und Ballonfahrten für Touristen', 1],
            ['sparsame Wasserverteilung durch einen Wasserwächter', 0],
            ['Zulieferfirmen für die Erdöl- und Erdgasfelder', 1]
          ],
          erkl: 'Früher Handel und sparsame Wasserverteilung, heute Tourismus und Erdöl- und Erdgaswirtschaft.'
        },
        {
          id: 'oase-bw5', typ: 'zahl', abb: 'ouargla-einwohner',
          frage: 'Um wie viele Einwohner wuchs Ouargla zwischen 2008 und 2019? Schreib die Zahl ohne Leerzeichen.',
          antwort: 67000, auch: [67], tol: 0, einheit: 'Einwohner',
          erkl: '200 000 − 133 000 = 67 000 Einwohner.'
        },
        {
          id: 'oase-bw6', typ: 'behauptung',
          aussage: 'Weil Ouargla Pumpstationen hat, ist das Wasser dort unbegrenzt vorhanden.',
          stimmt: false,
          gruende: [
            'Die Pumpen fördern Wasser aus der Tiefe, das sich kaum erneuert. Der Vorrat ist begrenzt.',
            'Pumpstationen gewinnen neues Wasser aus der Luft über der Wüste.',
            'In Ouargla regnet es so viel, dass sich die Vorräte jedes Jahr füllen.'
          ],
          richtig: 0,
          erkl: 'Pumpen machen das Wasser nur verfügbar, sie erzeugen keins. Fossiles Wasser kommt kaum nach.'
        },
        {
          id: 'oase-bw7', typ: 'wahl',
          frage: 'In welchem Land liegt die Oase Ouargla?',
          optionen: ['Algerien', 'Ägypten', 'Niger', 'Marokko'],
          richtig: 0,
          erkl: 'Ouargla liegt in Algerien, 800 km südlich der Hauptstadt Algier.'
        }
      ],
      schreiben: [
        {
          id: 'oase-bs1', operator: 'bewerten',
          frage: 'Bewerte die heutige Nutzung der Oase Ouargla.',
          tipp: 'Vorteile und Nachteile mit Beispielen abwägen, dann deinen Maßstab nennen und begründet urteilen.',
          begriffe: [
            { name: 'fossiles Wasser', muster: ['fossil'] },
            { name: 'Arbeitsplätze', muster: ['arbeit'] },
            { name: 'Export', muster: ['export'] },
            { name: 'Tourismus', muster: ['touris', 'hotel'] },
            { name: 'Maßstab', muster: ['massstab', 'mir ist wichtig', 'fuer mich'] },
            { name: 'einerseits/andererseits', muster: ['einerseits', 'andererseits'] }
          ],
          punkte: [
            { text: 'Vorteile mit Beispielen: Arbeitsplätze (Hotels, Gewerbegebiet, Erdöl und Erdgas), Einkommen aus Dattelexport und Tourismus.', p: 1, art: 'sach' },
            { text: 'Weitere Vorteile: Asphaltstraßen, günstige Lebensmittel aus dem Norden, Verwaltungszentrum.', p: 1, art: 'sach' },
            { text: 'Nachteil Wasser: hoher Verbrauch für Pools und intensive Landwirtschaft, fossiles Wasser erneuert sich kaum.', p: 1, art: 'sach' },
            { text: 'Weitere Nachteile: Aufgabe des Gemüse- und Getreideanbaus, Abhängigkeit von Export und Tourismus, wachsende Bevölkerung.', p: 1, art: 'sach' },
            { text: 'Abwägung nach Kriterien (ökologisch, ökonomisch, sozial).', p: 1, art: 'sach' },
            { text: 'Eigener Maßstab offen genannt.', p: 1, art: 'wert' },
            { text: 'Begründetes eigenes Urteil, passend zum Maßstab.', p: 1, art: 'wert' },
            { text: 'Folgerung oder Bedingung (z. B. Wasser sparen, Pools begrenzen).', p: 1, art: 'wert' }
          ],
          muster: '<p>Die heutige Nutzung der Oase Ouargla hat zwei Seiten. Einerseits gibt sie vielen Menschen Arbeit, in Hotels, im Gewerbegebiet und bei den Zulieferfirmen für die Erdöl- und Erdgasfelder. Dattelexport und Tourismus bringen Geld in die Oase, und über die Asphaltstraßen kommen günstige Lebensmittel aus dem Norden.</p>' +
            '<p>Andererseits wird viel Wasser verbraucht, für intensive Landwirtschaft und sogar für Swimmingpools. Das Wasser kommt aus der Tiefe und ist zum Teil fossiles Wasser, das sich kaum erneuert. Der Gemüse- und Getreideanbau wurde aufgegeben, und die Oase ist vom Export und vom Tourismus abhängig. Mit über 200 000 Einwohnern steigt der Wasserbedarf weiter. Ökonomisch überwiegen die Vorteile, sozial ist das Bild gemischt, ökologisch überwiegen die Nachteile.</p>' +
            '<p>Für mich ist entscheidend, dass auch spätere Generationen in Ouargla Wasser haben. Deshalb halte ich die heutige Nutzung nur unter Bedingungen für richtig: Wasser für Pools sollte stark begrenzt werden, und Felder sollten sparsam bewässert werden. Arbeitsplätze sind wichtig, aber ohne Wasser hat die Oase keine Zukunft.</p>'
        }
      ]
    },

    funk: [
      { id: 'oase-f1', aussage: 'Oasen sind Wasserstellen in der Wüste.', stimmt: true, erkl: 'Weil es dort Wasser gibt, wachsen Pflanzen, und Menschen können dauerhaft leben.' },
      { id: 'oase-f2', aussage: 'Fossiles Wasser ist etwa 20 000 Jahre alt.', stimmt: true, erkl: 'Es stammt aus einer Zeit, in der es in der Sahara mehr regnete.' },
      { id: 'oase-f3', aussage: 'Fossiles Wasser füllt sich jedes Jahr in der Regenzeit wieder auf.', stimmt: false, erkl: 'In der Sahara regnet es heute kaum. Fossiles Wasser erneuert sich kaum.' },
      { id: 'oase-f4', aussage: 'Bei der artesischen Brunnenoase drückt Überdruck das Wasser an die Oberfläche.', stimmt: true, erkl: 'Das Wasser kommt aus der wasserführenden Schicht von selbst nach oben.' },
      { id: 'oase-f5', aussage: 'Eine Flussoase bekommt ihr Wasser aus Brunnen.', stimmt: false, erkl: 'Bei der Flussoase liefert ein Fluss das Wasser aus regenreichen Gebieten. Brunnen gehören zur Grundwasseroase.' },
      { id: 'oase-f6', aussage: 'Ouargla liegt 800 km südlich von Algier.', stimmt: true, erkl: 'Mitten in der Sahara, in Algerien.' },
      { id: 'oase-f7', aussage: 'Ouargla hat heute weniger als 50 000 Einwohner.', stimmt: false, erkl: 'Ouargla hat über 200 000 Einwohner. 1977 waren es 42 100.' },
      { id: 'oase-f8', aussage: 'Früher war Ouargla eine Versorgungsstation für Karawanen.', stimmt: true, erkl: 'Und ein Handelsplatz, auf dem Nomaden tauschten.' },
      { id: 'oase-f9', aussage: 'Die Bauern in Ouargla haben sich auf Bananen für den Export spezialisiert.', stimmt: false, erkl: 'Sie haben sich auf Datteln spezialisiert.' },
      { id: 'oase-f10', aussage: 'Die großen Wasservorräte der Sahara liegen in 1000 bis 4000 m Tiefe.', stimmt: true, erkl: 'So steht es im Buch auf S. 50.' },
      { id: 'oase-f11', aussage: 'In Ouargla werden mit gepumptem Wasser auch Swimmingpools gefüllt.', stimmt: true, erkl: 'Das berichtet der Oasenbauer in M5.' },
      { id: 'oase-f12', aussage: 'Das Grundwasser einer Grundwasseroase stammt aus Regen, der direkt über der Oase fällt.', stimmt: false, erkl: 'Es stammt aus Niederschlag in entfernten Regionen.' }
    ],

    souvenirs: [
      {
        id: 'oase-s1', titel: 'Palmen bestäuben von Hand',
        text: '<p>Dattelpalmen sind entweder männlich oder weiblich. Datteln tragen nur die weiblichen Palmen. Damit die Früchte sicher ansetzen, bestäuben Oasenbauern die Blüten oft von Hand: Sie klettern in die Krone und bringen Blütenstaub von männlichen Palmen in die Blütenstände der weiblichen.</p>' +
          '<p>So reicht in einer Pflanzung schon eine kleine Zahl männlicher Palmen für viele weibliche.</p>',
        nachweis: 'FAO: Date Palm Cultivation (Plant Production and Protection Paper 156, 2002); Encyclopaedia Britannica, Stichwort „date palm“'
      },
      {
        id: 'oase-s2', titel: 'Als die Sahara grün war',
        text: '<p>Die Sahara war nicht immer so trocken wie heute. Vor etwa 11 000 bis 5000 Jahren war sie viel feuchter: Es gab Seen, Grasland und Tiere wie Giraffen und Elefanten. Fachleute nennen diese Zeit die „Afrikanische Feuchtzeit“.</p>' +
          '<p>Davon erzählen Felsbilder im Tassili n’Ajjer im Südosten Algeriens. Dort sind Tiere zu sehen, die heute in der Wüste nicht mehr leben könnten. Das Gebiet ist seit 1982 UNESCO-Welterbe.</p>',
        nachweis: 'UNESCO-Welterbeliste: Tassili n’Ajjer (1982); deMenocal u. a., Quaternary Science Reviews 19 (2000); Tierney u. a., Science Advances 3 (2017)'
      }
    ]
  });

  Object.assign(W.lexikon, {
    'Oasen': 'Wasserstellen in der Wüste. Weil es dort Wasser gibt, wachsen Pflanzen, und Menschen können dauerhaft leben: „grüne Inseln“ in der Wüste.',
    'Flussoase': 'Oase, deren Wasser ein Fluss aus regenreichen Gebieten liefert. Sie zieht sich am Flussufer entlang.',
    'Grundwasseroase': 'Oase, deren Wasser aus dem Grundwasser stammt. Es kommt aus Niederschlag in entfernten Regionen und wird über Brunnen gefördert.',
    'artesische Brunnenoase': 'Oase, in der das Grundwasser durch Überdruck aus der wasserführenden Schicht von selbst an die Oberfläche gedrückt wird.',
    'fossiles Wasser': 'Grundwasser, das sehr alt ist (in der Sahara etwa 20 000 Jahre) und aus einer regenreicheren Zeit stammt. Es erneuert sich heute kaum.',
    'wasserführende Schicht': 'Gesteinsschicht im Boden, die Grundwasser speichert und weiterleitet.',
    'wasserundurchlässige Schicht': 'Gesteinsschicht im Boden, durch die kein Wasser hindurchdringt.',
    'Nomaden': 'Menschen, die mit ihren Herden von Ort zu Ort ziehen und keinen festen Wohnsitz haben.',
    'Wasserwächter': 'Person, die in einer Oase darauf achtet, dass das Wasser gerecht und sparsam auf die Felder verteilt wird.',
    'Export': 'Verkauf von Waren ins Ausland, zum Beispiel Datteln aus Ouargla.',
    'intensivieren': 'Hier: aus derselben Fläche mehr Ertrag holen, zum Beispiel durch mehr Bewässerung.',
    'Maßstab': 'Beim Bewerten: das, was dir am wichtigsten ist, zum Beispiel Wasser für kommende Generationen oder Arbeit für die Menschen.',
    'Sachurteil': 'Urteil, das Vor- und Nachteile nach sachlichen Kriterien abwägt (ökologisch, ökonomisch, sozial), ohne eigene Wertmaßstäbe.',
    'Werturteil': 'Urteil, das zusätzlich einen eigenen, offen genannten Maßstab nutzt, zum Beispiel: „Mir ist wichtig, dass …“.'
  });
})();
