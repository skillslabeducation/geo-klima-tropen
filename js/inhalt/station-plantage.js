/* Station 6: Plantage (Borneo). Anbau und Nutzung von Palmöl, Buch S. 64/65. Checkliste 2. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});

  var M4_KURZ = '<p><strong>M4 Nutzung von Palmöl</strong> (Buch S. 65): Biokraftstoff, Kerzen, Süßwaren, Kosmetik, Backwaren, Margarine, Seife und Waschmittel. ' +
    'Palmöl ist sehr hitzebeständig, schmilzt besonders gut, bleibt bei Raumtemperatur fest und ist länger haltbar als andere Pflanzenfette.</p>';

  W.stationen.push({
    id: 'plantage', nr: 6, titel: 'Plantage', ort: 'Borneo', thema: 'Anbau und Nutzung von Palmöl', buch: 'S. 64/65', checkliste: 2,
    pilotin: 'Landeanflug auf Borneo. Links Regenwald, rechts Ölpalmen in Reih und Glied, dazwischen eine auffällig gerade Grenze.',
    leitfrage: 'Wie werden Ölpalmen auf Plantagen angebaut, wofür wird Palmöl genutzt, und welche Folgen hat die Monokultur?',

    karten: [
      {
        titel: 'Der Regenwald ist bedroht',
        text: '<p>Jedes Jahr wird eine Fläche von bis zu <strong>60 000 km²</strong> tropischer Regenwald zerstört. Das entspricht <strong>35 Fußballfeldern alle zwei Minuten</strong>.</p>' +
          '<p>Die Gründe sind vielfältig. Regenwald wird abgeholzt,</p>' +
          '<ul><li>um Edelhölzer zu gewinnen,</li><li>um Erze abbauen zu können,</li><li>für den Bau von Straßen,</li>' +
          '<li>vor allem aber für die Anlage von <strong>Plantagen</strong> und <strong>Rinderfarmen</strong>.</li></ul>' +
          '<p>Diese <dfn>Rodung</dfn> führt zu der Frage, mit der das Buch beginnt: Welche Folgen haben solche Plantagen für Mensch und Umwelt? Hier geht es zuerst um den Anbau und die Nutzung von Palmöl. Die Sicht der Menschen kommt an der nächsten Station, dem runden Tisch.</p>',
        merk: 'Jedes Jahr werden bis zu 60 000 km² tropischer Regenwald zerstört, das sind 35 Fußballfelder alle zwei Minuten. Gründe: Edelhölzer, Erzabbau, Straßenbau, vor allem aber Plantagen und Rinderfarmen.',
        achtung: '<strong>Aufgepasst:</strong> Die 35 Fußballfelder gelten für <em>alle zwei Minuten</em>, nicht für einen Tag. Im ganzen Jahr sind es bis zu 60 000 km².'
      },
      {
        titel: 'Plantagenwirtschaft und Monokultur',
        foto: 'palmoelplantage',
        text: '<p>Im tropischen Regenwald gibt es nicht nur Kleinbauern, sondern auch Großbetriebe: die Plantagen. Eine <dfn>Plantage</dfn> nimmt riesige Flächen ein, auf denen dieselbe Pflanzenart angebaut wird. ' +
          'Das nennt man <dfn>Monokultur</dfn> (griechisch „mono“: einzeln; lateinisch „cultura“: Anbau).</p>' +
          '<p>Wichtige Plantagenpflanzen sind zum Beispiel Zuckerrohr, Bananen, Kakao, Ananas, Ölpalmen, Kaffee und Soja.</p>' +
          '<p>Für die Bearbeitung der Plantagen werden, wenn möglich, <strong>Maschinen</strong> eingesetzt. Die großen Felder sind dafür gut geeignet. Da nur eine bestimmte Frucht angebaut wird, nutzt man die dafür geeigneten speziellen Maschinen.</p>' +
          '<p>Das Foto zeigt eine Ölpalmenplantage in Malaysia: überall dieselbe Pflanze, in Reihen gepflanzt.</p>',
        merk: 'Plantagen sind Großbetriebe, die auf riesigen Flächen dieselbe Pflanzenart anbauen: Monokultur („mono“: einzeln, „cultura“: Anbau). Beispiele: Ölpalmen, Zuckerrohr, Bananen, Kakao, Ananas, Kaffee, Soja.',
        achtung: '<strong>Aufgepasst:</strong> Im Regenwald gibt es nicht nur Plantagen, sondern auch Kleinbauern. Plantage heißt: Großbetrieb mit Monokultur auf riesiger Fläche.'
      },
      {
        titel: 'Cash Crop',
        text: '<p>Plantagen gehören oft <strong>finanzstarken Firmen</strong>, die die Kosten für das Anlegen dieser Großbetriebe aufbringen können:</p>' +
          '<ul><li>Zu einer Plantage gehören oft umfangreiche <strong>Verarbeitungsanlagen</strong> für die Anbaufrüchte.</li>' +
          '<li>Es müssen <strong>Straßen</strong> und manchmal auch <strong>Eisenbahnlinien</strong> gebaut werden.</li></ul>' +
          '<p>Dennoch lohnt sich der Aufwand, denn die Produkte der Plantagen werden in alle Welt verkauft. Sie sind für den <strong>Export</strong> bestimmt. ' +
          'Solche Produkte nennt man <dfn>Cash Crop</dfn> (englisch „cash“: Bargeld, „crop“: Ernte).</p>' +
          '<p>Palmöl ist ein Beispiel dafür: Es wird auf Borneo erzeugt und in alle Welt verkauft, auch nach Deutschland.</p>',
        merk: 'Plantagen gehören oft finanzstarken Firmen. Dazu gehören Verarbeitungsanlagen, Straßen und manchmal Eisenbahnlinien. Die Produkte werden in alle Welt verkauft und sind für den Export bestimmt: Cash Crop.',
        achtung: '<strong>Aufgepasst:</strong> Cash Crop ist keine Pflanzenart. Der Begriff sagt, wofür angebaut wird: für den Verkauf in alle Welt.'
      },
      {
        titel: 'Die Ölpalme',
        abb: 'oelpalme',
        text: '<p>Eine Plantagenpflanze ist die <dfn>Ölpalme</dfn>. Sie kommt ursprünglich aus den tropischen Regenwäldern <strong>Westafrikas</strong> und kann in allen tropischen Regionen der Erde angebaut werden, zum Beispiel auf Borneo.</p>' +
          '<ul><li>Bis die Palme das erste Mal Früchte trägt, dauert es <strong>drei Jahre</strong>.</li>' +
          '<li>Die <strong>pflaumengroßen</strong> Früchte können dann <strong>das ganze Jahr über</strong> geerntet werden.</li>' +
          '<li>Eine <dfn>Fruchttraube</dfn> ist bis zu <strong>50 kg</strong> schwer und kann bis zu <strong>1000</strong> einzelne Früchte enthalten.</li>' +
          '<li>Nach <strong>30 bis 40 Jahren</strong> trägt der Baum keine Früchte mehr und muss ersetzt werden.</li></ul>' +
          '<p>Aus den Früchten wird ein pflanzliches Öl gewonnen: <dfn>Palmöl</dfn>. Es ist sehr preiswert und wird zur Herstellung vielfältiger Produkte genutzt.</p>' +
          '<p><em>Zusatz, nicht im Buch:</em> Im Schnitt siehst du das orangefarbene Fruchtfleisch und den Kern. Palmöl wird aus dem Fruchtfleisch gepresst, aus dem Kern gewinnt man Palmkernöl.</p>',
        merk: 'Die Ölpalme stammt aus Westafrika. Sie trägt nach drei Jahren das erste Mal Früchte, wird das ganze Jahr über geerntet und muss nach 30 bis 40 Jahren ersetzt werden. Eine Fruchttraube wiegt bis zu 50 kg und hat bis zu 1000 pflaumengroße Früchte.',
        achtung: '<strong>Aufgepasst:</strong> Die Ölpalme stammt aus Westafrika, nicht aus Südostasien. Auf Borneo wächst sie, weil sie in allen tropischen Regionen angebaut werden kann.'
      },
      {
        titel: 'Nutzung und Eigenschaften von Palmöl',
        abb: 'palmoel',
        text: '<p>Palmöl steckt in vielen Produkten (M4):</p>' +
          '<ul><li><strong>Lebensmittel:</strong> Süßwaren, Backwaren, Margarine</li>' +
          '<li><strong>andere Produkte:</strong> Kosmetik, Seife und Waschmittel, Kerzen, Biokraftstoff</li></ul>' +
          '<p>Warum gerade Palmöl? Es ist sehr preiswert, und es hat praktische Eigenschaften:</p>' +
          '<ul><li>Es ist sehr <strong>hitzebeständig</strong> und eignet sich daher gut zum Kochen und Braten.</li>' +
          '<li>Es <strong>schmilzt besonders gut</strong>.</li>' +
          '<li>Es bleibt bei Raumtemperatur <strong>fest</strong>. Andere Pflanzenöle müssen dafür erst speziell bearbeitet werden.</li>' +
          '<li>Es ist <strong>länger haltbar</strong> als andere Pflanzenfette.</li></ul>' +
          '<p>Palmöl ist also nicht nur ein Speisefett, sondern ein Rohstoff für Lebensmittel, Pflegeprodukte, Haushaltsprodukte und Treibstoff.</p>',
        merk: 'Palmöl steckt in Süßwaren, Backwaren, Margarine, Kosmetik, Seife und Waschmitteln, Kerzen und Biokraftstoff. Es ist preiswert, sehr hitzebeständig, schmilzt gut, bleibt bei Raumtemperatur fest und ist länger haltbar als andere Pflanzenfette.',
        achtung: '<strong>Aufgepasst:</strong> Palmöl ist bei Raumtemperatur fest. Andere Pflanzenöle müssen erst speziell bearbeitet werden, damit sie fest bleiben.'
      },
      {
        titel: 'Folgen der Monokultur',
        abb: 'monokultur',
        text: '<p>Monokulturen haben Folgen für den Boden, die Pflanzen und das Wasser. Das Schema hat zwei Äste: links über den Boden, rechts über die Pflanzen. Lies es von oben nach unten:</p>' +
          '<ul><li>Bei der Monokultur werden dem Boden immer <strong>dieselben Mineralstoffe</strong> entzogen. <strong>Deshalb</strong> wird die Bodenfruchtbarkeit mit <dfn>Mineraldünger</dfn> erhöht.</li>' +
          '<li>Die Monokulturen sind besonders <strong>anfällig für Krankheiten und Schädlinge</strong>. <strong>Deshalb</strong> werden <dfn>Pflanzenschutzmittel</dfn> eingesetzt.</li>' +
          '<li>Ein Teil davon kann ins <strong>Grundwasser</strong> gelangen und andere Gebiete verunreinigen.</li></ul>' +
          '<p>Mit dieser Kette beantwortest du Aufgabe 1 auf S. 65: „Erkläre, was man unter einer Monokultur versteht.“</p>',
        merk: 'In der Monokultur werden dem Boden immer dieselben Mineralstoffe entzogen, deshalb Mineraldünger. Die Pflanzen sind anfällig für Krankheiten und Schädlinge, deshalb Pflanzenschutzmittel, die ins Grundwasser gelangen können.',
        achtung: '<strong>Aufgepasst:</strong> Mineraldünger ersetzt die entzogenen Mineralstoffe. Pflanzenschutzmittel wirken gegen Krankheiten und Schädlinge. Verwechsle die beiden nicht.'
      },
      {
        titel: 'Borneo verorten',
        abb: 'welt', abbOpts: { orte: ['kuching', 'hamburg'], beschriftet: true, nur: ['aequator', 'wendekreis_n', 'wendekreis_s'] }, legende: 'klima',
        text: '<p>Die Plantage dieser Station liegt auf <strong>Borneo</strong>, einer großen Insel in <strong>Südostasien</strong>.</p>' +
          '<ul><li>Der <strong>Äquator</strong> verläuft quer über die Insel. Borneo liegt also zwischen den Wendekreisen in der <strong>tropischen Zone</strong>.</li>' +
          '<li>Weil Borneo direkt am Äquator liegt, gehört es zu den <strong>immerfeuchten Tropen</strong>. Dort wächst tropischer Regenwald.</li>' +
          '<li>Ein Teil Borneos gehört zu <strong>Malaysia</strong> (M3). Dort liegt <strong>Kuching</strong>, im Westen der Insel, knapp nördlich des Äquators.</li></ul>' +
          '<p>Auf der Karte ist Kuching der Punkt am Äquator ganz rechts. Der Punkt im Norden ist Hamburg, wo der Flug begonnen hat.</p>',
        merk: 'Borneo ist eine Insel in Südostasien. Der Äquator verläuft quer über die Insel. Sie liegt in der tropischen Zone, in den immerfeuchten Tropen mit tropischem Regenwald.',
        achtung: '<strong>Aufgepasst:</strong> Die Ölpalme stammt zwar aus Westafrika, Borneo liegt aber in Südostasien, nicht in Afrika.'
      }
    ],

    ueben: [
      {
        id: 'plantage-u1', typ: 'zahl',
        frage: 'Jedes Jahr werden bis zu 60 000 km² tropischer Regenwald zerstört. Wie viele Fußballfelder sind das laut Buch alle zwei Minuten?',
        antwort: 35, einheit: 'Fußballfelder',
        erkl: 'Bis zu 60 000 km² im Jahr entsprechen 35 Fußballfeldern alle zwei Minuten.'
      },
      {
        id: 'plantage-u2', typ: 'liste',
        frage: 'Nenne drei Gründe, warum tropischer Regenwald gerodet wird.',
        gruppen: [
          ['Plantagen', 'Plantage', 'für Plantagen', 'Anlage von Plantagen', 'Plantagen anlegen', 'Ölpalmen', 'Ölpalmenplantagen'],
          ['Rinderfarmen', 'Rinderfarm', 'für Rinderfarmen', 'Anlage von Rinderfarmen', 'Rinder', 'Viehweiden'],
          ['Edelhölzer', 'Edelholz', 'Edelhölzer gewinnen', 'um Edelhölzer zu gewinnen', 'Holz', 'Hölzer'],
          ['Erze', 'Erzabbau', 'Erze abbauen', 'um Erze abzubauen', 'Bergbau'],
          ['Straßen', 'Straßenbau', 'Bau von Straßen', 'für den Bau von Straßen', 'Straßen bauen']
        ],
        anzahl: 3,
        erkl: 'Das Buch nennt Edelhölzer, Erzabbau und Straßenbau, vor allem aber die Anlage von Plantagen und Rinderfarmen.'
      },
      {
        id: 'plantage-u3', typ: 'luecke',
        frage: 'Plantagenwirtschaft: Wähle die passenden Wörter.',
        text: 'Im tropischen Regenwald gibt es nicht nur Kleinbauern, sondern auch {Großbetriebe|Kleinbetriebe|Familienbetriebe}, die Plantagen. Sie nehmen {riesige|kleine|wechselnde} Flächen ein, auf denen {dieselbe Pflanzenart|jedes Jahr eine andere Pflanzenart|viele verschiedene Pflanzenarten} angebaut wird. Das nennt man {Monokultur|Mischkultur|Fruchtfolge}. Für die Bearbeitung setzt man, wenn möglich, {Maschinen|Zugtiere|nur Handarbeit} ein.',
        erkl: '„mono“ heißt einzeln, „cultura“ Anbau: Auf der ganzen Fläche wächst dieselbe Pflanzenart. Die großen Felder eignen sich gut für Maschinen.'
      },
      {
        id: 'plantage-u4', typ: 'wahl',
        foto: 'palmoelplantage',
        frage: 'Das Foto zeigt eine Ölpalmenplantage in Malaysia. Woran erkennst du, dass hier eine Monokultur angebaut wird?',
        optionen: [
          'Überall wächst dieselbe Pflanzenart, in gleichmäßigen Reihen gepflanzt.',
          'Viele verschiedene Baumarten wachsen in mehreren Stockwerken übereinander.',
          'Hohes Gras wächst mit einzelnen, verstreuten Baumgruppen dazwischen.'
        ],
        richtig: 0,
        erkl: 'Monokultur heißt: dieselbe Pflanzenart auf der ganzen Fläche. Viele Baumarten in Stockwerken wären Regenwald, hohes Gras mit Baumgruppen eine Savanne.'
      },
      {
        id: 'plantage-u5', typ: 'sortieren',
        frage: 'Großbetrieb oder kleiner Betrieb? Was passt zur Plantage, was zum Kleinbauern?',
        kategorien: ['Plantage', 'Kleinbauer'],
        items: [
          ['nimmt riesige Flächen ein', 0],
          ['gehört oft einer finanzstarken Firma', 0],
          ['hat eigene Verarbeitungsanlagen für die Anbaufrüchte', 0],
          ['baut auf riesiger Fläche nur eine Pflanzenart an', 0],
          ['setzt spezielle Maschinen für eine bestimmte Frucht ein', 0],
          ['bewirtschaftet nur eine kleine Fläche', 1],
          ['arbeitet selbst auf den eigenen Feldern', 1]
        ],
        erkl: 'Plantagen sind Großbetriebe (S. 64). Viele Plantagenarbeiter haben früher selbst Landwirtschaft auf eigenen Feldern betrieben (M2).'
      },
      {
        id: 'plantage-u6', typ: 'eingabe',
        frage: 'Wie nennt man Produkte von Plantagen, die in alle Welt verkauft werden und für den Export bestimmt sind?',
        akzeptiert: ['Cash Crop', 'Cash Crops', 'Cashcrop', 'Cash-Crop'],
        nicht: ['Monokultur', 'Plantage'],
        erkl: 'Cash Crop (englisch „cash“: Bargeld, „crop“: Ernte). Monokultur beschreibt dagegen, wie angebaut wird: dieselbe Pflanzenart auf riesiger Fläche.'
      },
      {
        id: 'plantage-u7', typ: 'behauptung',
        aussage: 'Die Ölpalme stammt ursprünglich aus Südostasien. Deshalb wird sie auf Borneo angebaut.',
        stimmt: false,
        gruende: [
          'Sie stammt aus den tropischen Regenwäldern Westafrikas und kann in allen tropischen Regionen angebaut werden.',
          'Sie stammt aus den Subtropen am Mittelmeer und verträgt deshalb auch Frost.',
          'Sie stammt aus Südamerika und wächst nur dort, wo es eine Trockenzeit gibt.'
        ],
        richtig: 0,
        erkl: 'Herkunft Westafrika, angebaut in allen tropischen Regionen, zum Beispiel auf Borneo.'
      },
      {
        id: 'plantage-u8', typ: 'beschriften',
        frage: 'Beschrifte die Ölpalme.',
        abb: 'oelpalme',
        strukturen: ['wedel', 'stamm', 'traube', 'frucht'],
        erkl: 'Eine Fruchttraube wiegt bis zu 50 kg und enthält bis zu 1000 pflaumengroße Früchte.'
      },
      {
        id: 'plantage-u9', typ: 'luecke',
        frage: 'Steckbrief Ölpalme: Wähle die richtigen Angaben.',
        text: 'Die Ölpalme trägt nach {drei|zehn|einem} Jahren das erste Mal Früchte. Die {pflaumengroßen|erbsengroßen|kokosnussgroßen} Früchte werden {das ganze Jahr über|nur in der Regenzeit|einmal im Jahr} geerntet. Eine Fruchttraube ist bis zu {50 kg|5 kg|500 kg} schwer und enthält bis zu {1000|100|10 000} Früchte. Nach {30 bis 40|10 bis 15|80 bis 100} Jahren muss die Palme ersetzt werden.',
        erkl: 'Drei Jahre, pflaumengroß, ganzjährig, 50 kg, 1000 Früchte, 30 bis 40 Jahre: Diese Zahlen aus dem Buch solltest du kennen.'
      },
      {
        id: 'plantage-u10', typ: 'zahl',
        frage: 'Eine Ölpalme trägt nach drei Jahren das erste Mal Früchte. Nach 40 Jahren trägt sie keine Früchte mehr. Wie viele Jahre lang trägt sie höchstens Früchte?',
        antwort: 37, einheit: 'Jahre',
        erkl: '40 minus 3 ergibt 37 Jahre. Laut Buch trägt der Baum nach 30 bis 40 Jahren keine Früchte mehr und muss ersetzt werden.'
      },
      {
        id: 'plantage-u11', typ: 'reihenfolge',
        frage: 'Vom Regenwald zum Palmöl: Bring die Schritte in die richtige Reihenfolge.',
        schritte: [
          'Regenwald wird gerodet, um Platz für die Plantage zu schaffen.',
          'Junge Ölpalmen werden auf der riesigen Fläche gepflanzt.',
          'Nach drei Jahren trägt die Palme das erste Mal Früchte.',
          'Die Fruchttrauben werden das ganze Jahr über geerntet.',
          'In den Verarbeitungsanlagen wird aus den Früchten Palmöl gewonnen.',
          'Das Palmöl wird in alle Welt verkauft.',
          'Nach 30 bis 40 Jahren trägt der Baum keine Früchte mehr und wird ersetzt.'
        ],
        erkl: 'Erst roden und pflanzen, nach drei Jahren ernten, dann verarbeiten und exportieren. Nach 30 bis 40 Jahren beginnt es mit neuen Palmen von vorn.'
      },
      {
        id: 'plantage-u12', typ: 'zuordnen',
        frage: 'Produkte zuordnen: Zu welcher Produktgruppe aus M4 gehört jedes Beispiel?',
        paare: [
          ['Schokoriegel', 'Süßwaren'],
          ['Kekse und Kuchen', 'Backwaren'],
          ['Lippenstift und Hautcreme', 'Kosmetik'],
          ['Treibstoff für Motoren', 'Biokraftstoff'],
          ['Waschpulver', 'Seife und Waschmittel'],
          ['Teelichter', 'Kerzen'],
          ['Brotaufstrich aus Pflanzenfett', 'Margarine']
        ],
        erkl: 'M4 nennt sieben Produktgruppen. Palmöl steckt also nicht nur in Lebensmitteln, sondern auch in Kosmetik, Waschmitteln, Kerzen und Biokraftstoff.'
      },
      {
        id: 'plantage-u13', typ: 'mehrfach',
        frage: 'Welche Eigenschaften hat Palmöl laut M4? Wähle alle richtigen.',
        optionen: [
          'sehr hitzebeständig, gut zum Kochen und Braten',
          'schmilzt besonders gut',
          'bleibt bei Raumtemperatur fest',
          'länger haltbar als andere Pflanzenfette',
          'bei Raumtemperatur flüssig wie Speiseöl',
          'verdirbt schneller als andere Pflanzenfette'
        ],
        richtig: [0, 1, 2, 3],
        erkl: 'Palmöl bleibt bei Raumtemperatur fest und ist länger haltbar. Andere Pflanzenöle müssen erst speziell bearbeitet werden, damit sie fest bleiben.'
      },
      {
        id: 'plantage-u14', typ: 'beschriften',
        frage: 'Wofür wird Palmöl genutzt? Beschrifte die Abbildung nach M4.',
        abb: 'palmoel',
        strukturen: ['biokraftstoff', 'kerzen', 'suesswaren', 'kosmetik', 'backwaren', 'margarine', 'seife'],
        erkl: 'Biokraftstoff, Kerzen, Süßwaren, Kosmetik, Backwaren, Margarine, Seife und Waschmittel: Das sind die Produkte aus M4.'
      },
      {
        id: 'plantage-u15', typ: 'zuordnen',
        frage: 'Ursache und Folge: Ordne jeder Ursache die passende Folge zu.',
        paare: [
          ['Auf der riesigen Fläche wächst nur eine bestimmte Frucht.', 'Man nutzt spezielle Maschinen für diese Frucht.'],
          ['Dem Boden werden immer dieselben Mineralstoffe entzogen.', 'Die Bodenfruchtbarkeit wird mit Mineraldünger erhöht.'],
          ['Die Pflanzen sind besonders anfällig für Krankheiten und Schädlinge.', 'Es werden Pflanzenschutzmittel eingesetzt.'],
          ['Die Produkte werden in alle Welt verkauft.', 'Der hohe Aufwand für Straßen und Verarbeitungsanlagen lohnt sich.']
        ],
        erkl: 'Mineraldünger gleicht die entzogenen Mineralstoffe aus, Pflanzenschutzmittel richten sich gegen Krankheiten und Schädlinge.'
      },
      {
        id: 'plantage-u16', typ: 'antippen',
        frage: 'Monokultur-Kette: Tippe auf den Kasten, der erklärt, <strong>warum</strong> auf Plantagen Mineraldünger nötig ist.',
        abb: 'monokultur',
        auswahl: ['flaeche', 'mineral', 'anfaellig', 'duenger', 'schutz', 'grundwasser'],
        richtig: 'mineral',
        erkl: 'Der Grund ist, dass dem Boden immer dieselben Mineralstoffe entzogen werden. Der Mineraldünger selbst ist die Folge.'
      },
      {
        id: 'plantage-u17', typ: 'antippen',
        frage: 'Unsere Plantage liegt auf Borneo. Tippe auf Borneo (Punkt bei der Stadt Kuching).',
        abb: 'welt', abbOpts: { orte: ['kuching', 'manaus', 'jaunde', 'ouargla'] },
        auswahl: ['ort_kuching', 'ort_manaus', 'ort_jaunde', 'ort_ouargla'],
        richtig: 'ort_kuching',
        erkl: 'Borneo ist eine Insel in Südostasien, der Äquator verläuft quer über sie. Manaus (Südamerika) und Jaunde (Afrika) liegen auch nahe am Äquator, Ouargla in der Sahara.'
      },
      {
        id: 'plantage-u18', typ: 'behauptung',
        aussage: 'Auf einer Plantage braucht man keine Pflanzenschutzmittel, weil der Mineraldünger die Pflanzen gesund hält.',
        stimmt: false,
        gruende: [
          'Mineraldünger ersetzt nur die entzogenen Mineralstoffe. Gegen Krankheiten und Schädlinge werden Pflanzenschutzmittel eingesetzt.',
          'Pflanzenschutzmittel braucht man nur in kleinen Gärten, nicht auf großen Plantagen.',
          'Mineraldünger und Pflanzenschutzmittel sind zwei Namen für dasselbe Mittel.'
        ],
        richtig: 0,
        erkl: 'Zwei Ketten, zwei Mittel: Boden ausgelaugt, deshalb Mineraldünger. Pflanzen anfällig, deshalb Pflanzenschutzmittel.'
      },
      {
        id: 'plantage-u19', typ: 'behauptung',
        aussage: 'Plantagen lohnen sich, obwohl Verarbeitungsanlagen, Straßen und manchmal Eisenbahnlinien gebaut werden müssen.',
        stimmt: true,
        gruende: [
          'Die Produkte werden in alle Welt verkauft. Sie sind für den Export bestimmt (Cash Crop).',
          'Der Staat bezahlt alle Kosten für den Bau der Anlagen.',
          'Die Ernte wird vor allem auf der Plantage selbst verbraucht.'
        ],
        richtig: 0,
        erkl: 'Plantagen gehören oft finanzstarken Firmen, die die Kosten aufbringen können. Der Aufwand lohnt sich durch den Verkauf in alle Welt.'
      }
    ],

    erklaeren: [
      {
        id: 'plantage-e1', operator: 'erklaeren',
        frage: 'Erkläre, was man unter einer Monokultur versteht. (S. 65, Aufgabe 1)',
        foto: 'palmoelplantage',
        tipp: 'Erkläre zuerst das Wort („mono“, „cultura“), dann die Folgen für den Boden und für die Pflanzen. Verbinde Ursache und Folge mit „deshalb“.',
        begriffe: [
          { name: 'Monokultur', muster: ['monokultur'] },
          { name: 'Plantage', muster: ['plantage'] },
          { name: 'Mineralstoffe', muster: ['mineralstoff'] },
          { name: 'Mineraldünger', muster: ['mineralduenger', 'duenger'] },
          { name: 'Schädlinge', muster: ['schaedling'] },
          { name: 'Pflanzenschutzmittel', muster: ['pflanzenschutz'] },
          { name: 'Grundwasser', muster: ['grundwasser'] }
        ],
        punkte: [
          { text: 'Begriff erklärt: Auf einer riesigen Fläche wird dieselbe Pflanzenart angebaut („mono“: einzeln, „cultura“: Anbau).', p: 2 },
          { text: 'Beispiel genannt: Plantagen, etwa mit Ölpalmen, Zuckerrohr, Bananen, Kakao, Ananas, Kaffee oder Soja.', p: 1 },
          { text: 'Folge für den Boden: Ihm werden immer dieselben Mineralstoffe entzogen, deshalb wird mit Mineraldünger gedüngt.', p: 2 },
          { text: 'Folge für die Pflanzen: besonders anfällig für Krankheiten und Schädlinge, deshalb Pflanzenschutzmittel, die ins Grundwasser gelangen können.', p: 2 }
        ],
        muster: '<p>Eine Monokultur ist eine große Fläche, auf der nur dieselbe Pflanzenart angebaut wird. Der Begriff kommt von „mono“ (einzeln) und „cultura“ (Anbau). Monokulturen gibt es vor allem auf Plantagen, also Großbetrieben im tropischen Regenwald, zum Beispiel mit Ölpalmen, Zuckerrohr oder Kaffee. Die großen Felder eignen sich gut für spezielle Maschinen.</p>' +
          '<p>Eine Monokultur hat Folgen. Weil immer dieselbe Pflanze wächst, werden dem Boden immer dieselben Mineralstoffe entzogen. Deshalb muss die Bodenfruchtbarkeit mit Mineraldünger erhöht werden. Außerdem sind Monokulturen besonders anfällig für Krankheiten und Schädlinge. Deshalb werden Pflanzenschutzmittel eingesetzt. Ein Teil davon kann ins Grundwasser gelangen und andere Gebiete verunreinigen.</p>'
      },
      {
        id: 'plantage-e2', operator: 'beschreiben',
        frage: 'Beschreibe den Anbau und die Nutzung von Palmöl.',
        abb: 'palmoel', abbOpts: { beschriftet: true },
        tipp: 'Gliedere in zwei Teile: zuerst der Anbau (Plantage, Ölpalme, Ernte), dann die Nutzung (Produkte und Eigenschaften aus M4). Nenne die Zahlen aus dem Buch.',
        begriffe: [
          { name: 'Plantage', muster: ['plantage'] },
          { name: 'Monokultur', muster: ['monokultur'] },
          { name: 'Westafrika', muster: ['westafrika'] },
          { name: 'Fruchttraube', muster: ['fruchttraube'] },
          { name: 'Cash Crop', muster: ['cash crop', 'cashcrop', 'export'] },
          { name: 'hitzebeständig', muster: ['hitzebestaendig'] },
          { name: 'haltbar', muster: ['haltbar'] }
        ],
        punkte: [
          { text: 'Anbau auf Plantagen in Monokultur; die Ölpalme stammt aus Westafrika und wächst in allen tropischen Regionen.', p: 1 },
          { text: 'Erste Früchte nach drei Jahren, Ernte das ganze Jahr über.', p: 1 },
          { text: 'Fruchttraube bis zu 50 kg mit bis zu 1000 pflaumengroßen Früchten.', p: 1 },
          { text: 'Nach 30 bis 40 Jahren keine Früchte mehr, der Baum muss ersetzt werden.', p: 1 },
          { text: 'Aus den Früchten wird Palmöl gewonnen; es ist sehr preiswert und wird in alle Welt verkauft (Cash Crop).', p: 1 },
          { text: 'Mindestens vier Produkte aus M4 genannt (Biokraftstoff, Kerzen, Süßwaren, Kosmetik, Backwaren, Margarine, Seife und Waschmittel).', p: 1 },
          { text: 'Mindestens zwei Eigenschaften genannt (hitzebeständig, schmilzt gut, bei Raumtemperatur fest, länger haltbar).', p: 1 }
        ],
        muster: '<p>Palmöl wird aus den Früchten der Ölpalme gewonnen. Die Ölpalme stammt ursprünglich aus den tropischen Regenwäldern Westafrikas, kann aber in allen tropischen Regionen angebaut werden, zum Beispiel auf Borneo. Sie ist eine Plantagenpflanze: Auf riesigen Flächen wachsen nur Ölpalmen (Monokultur). Nach drei Jahren trägt die Palme zum ersten Mal Früchte. Die pflaumengroßen Früchte können dann das ganze Jahr über geerntet werden. Eine Fruchttraube ist bis zu 50 kg schwer und enthält bis zu 1000 Früchte. Nach 30 bis 40 Jahren trägt der Baum keine Früchte mehr und muss ersetzt werden.</p>' +
          '<p>Palmöl ist sehr preiswert und wird in alle Welt verkauft (Cash Crop). Es steckt in vielen Produkten, zum Beispiel in Süßwaren, Backwaren, Margarine, Kosmetik, Seife und Waschmitteln, Kerzen und Biokraftstoff. Dafür eignet es sich wegen seiner Eigenschaften: Es ist sehr hitzebeständig und deshalb gut zum Kochen und Braten, es schmilzt besonders gut, bleibt bei Raumtemperatur fest und ist länger haltbar als andere Pflanzenfette.</p>'
      }
    ],

    bericht: {
      wissen: [
        {
          id: 'plantage-bw1', typ: 'wahl',
          frage: 'Was versteht man unter einer Monokultur?',
          optionen: [
            'den Anbau derselben Pflanzenart auf einer großen Fläche',
            'den Anbau vieler verschiedener Pflanzen auf einem Feld',
            'den jährlichen Wechsel der Pflanzenart auf einem Feld'
          ],
          richtig: 0,
          erkl: '„mono“: einzeln, „cultura“: Anbau. Auf Plantagen wächst auf riesiger Fläche dieselbe Pflanzenart.'
        },
        {
          id: 'plantage-bw2', typ: 'zahl',
          frage: 'Bis zu wie viel Kilogramm wiegt eine Fruchttraube der Ölpalme?',
          antwort: 50, einheit: 'kg',
          erkl: 'Eine Fruchttraube wiegt bis zu 50 kg und enthält bis zu 1000 Früchte.'
        },
        {
          id: 'plantage-bw3', typ: 'mehrfach',
          frage: 'Welche dieser Produkte nennt M4 als Nutzung von Palmöl?',
          optionen: ['Biokraftstoff', 'Kerzen', 'Kosmetik', 'Margarine', 'Glas', 'Zement'],
          richtig: [0, 1, 2, 3],
          erkl: 'M4: Biokraftstoff, Kerzen, Süßwaren, Kosmetik, Backwaren, Margarine, Seife und Waschmittel.'
        },
        {
          id: 'plantage-bw4', typ: 'eingabe',
          frage: 'Aus welcher Region der Erde stammt die Ölpalme ursprünglich?',
          akzeptiert: ['Westafrika', 'West-Afrika', 'aus Westafrika', 'Regenwälder Westafrikas', 'tropische Regenwälder Westafrikas'],
          nicht: ['Südostasien', 'Asien', 'Borneo', 'Südamerika'],
          erkl: 'Die Ölpalme stammt aus den tropischen Regenwäldern Westafrikas. Angebaut wird sie heute in allen tropischen Regionen.'
        },
        {
          id: 'plantage-bw5', typ: 'luecke',
          text: 'Die Produkte der Plantagen sind für den {Export|eigenen Bedarf|Tauschhandel} bestimmt. Solche Produkte nennt man {Cash Crop|Monokultur|Mineraldünger}. Plantagen gehören oft {finanzstarken Firmen|Familien von Kleinbauern|nomadisierenden Jägern}.',
          erkl: 'Plantagen gehören oft finanzstarken Firmen. Ihre Produkte werden in alle Welt verkauft: Cash Crop.'
        },
        {
          id: 'plantage-bw6', typ: 'reihenfolge',
          frage: 'Bring die Folgen der Monokultur in die richtige Reihenfolge (Ursache vor Folge).',
          schritte: [
            'Auf riesiger Fläche wächst dieselbe Pflanzenart.',
            'Die Pflanzen sind besonders anfällig für Krankheiten und Schädlinge.',
            'Es werden Pflanzenschutzmittel eingesetzt.',
            'Ein Teil davon kann ins Grundwasser gelangen.'
          ],
          erkl: 'Monokultur, deshalb anfällig, deshalb Pflanzenschutzmittel, davon gelangt ein Teil ins Grundwasser.'
        }
      ],
      schreiben: [
        {
          id: 'plantage-bs1', operator: 'beschreiben',
          frage: 'Beschreibe den Anbau der Ölpalme und die Nutzung von Palmöl. Nutze auch M4.',
          material: M4_KURZ,
          begriffe: [
            { name: 'Plantage', muster: ['plantage'] },
            { name: 'Monokultur', muster: ['monokultur'] },
            { name: 'Westafrika', muster: ['westafrika'] },
            { name: 'Fruchttraube', muster: ['fruchttraube'] },
            { name: 'Cash Crop', muster: ['cash crop', 'cashcrop', 'export'] },
            { name: 'hitzebeständig', muster: ['hitzebestaendig'] }
          ],
          punkte: [
            { text: 'Anbau auf Plantagen in Monokultur; Herkunft Westafrika, Anbau in allen tropischen Regionen.', p: 1 },
            { text: 'Erste Früchte nach drei Jahren, Ernte das ganze Jahr über.', p: 1 },
            { text: 'Fruchttraube bis zu 50 kg mit bis zu 1000 pflaumengroßen Früchten.', p: 1 },
            { text: 'Nach 30 bis 40 Jahren keine Früchte mehr, der Baum wird ersetzt.', p: 1 },
            { text: 'Palmöl aus den Früchten, sehr preiswert, in alle Welt verkauft (Cash Crop).', p: 1 },
            { text: 'Mindestens vier Produkte aus M4 genannt.', p: 1 },
            { text: 'Mindestens zwei Eigenschaften aus M4 genannt.', p: 1 }
          ],
          muster: '<p>Die Ölpalme stammt aus den tropischen Regenwäldern Westafrikas und wird heute in allen tropischen Regionen angebaut, zum Beispiel auf Borneo. Sie wächst auf Plantagen, also Großbetrieben, die auf riesigen Flächen nur diese eine Pflanze anbauen (Monokultur). Bis die Palme das erste Mal Früchte trägt, dauert es drei Jahre. Danach werden die pflaumengroßen Früchte das ganze Jahr über geerntet. Eine Fruchttraube wiegt bis zu 50 kg und hat bis zu 1000 Früchte. Nach 30 bis 40 Jahren trägt der Baum keine Früchte mehr und muss ersetzt werden.</p>' +
            '<p>Aus den Früchten wird Palmöl gewonnen. Es ist sehr preiswert und wird in alle Welt verkauft (Cash Crop). Laut M4 steckt es in Biokraftstoff, Kerzen, Süßwaren, Kosmetik, Backwaren, Margarine sowie Seife und Waschmitteln. Palmöl ist so beliebt, weil es sehr hitzebeständig ist, besonders gut schmilzt, bei Raumtemperatur fest bleibt und länger haltbar ist als andere Pflanzenfette.</p>'
        }
      ]
    },

    funk: [
      { id: 'plantage-f1', aussage: 'Die Ölpalme stammt ursprünglich aus Westafrika.', stimmt: true, erkl: 'Aus den tropischen Regenwäldern Westafrikas. Angebaut wird sie in allen tropischen Regionen.' },
      { id: 'plantage-f2', aussage: 'Eine Ölpalme trägt schon im ersten Jahr Früchte.', stimmt: false, erkl: 'Erst nach drei Jahren trägt sie das erste Mal Früchte.' },
      { id: 'plantage-f3', aussage: 'Die Früchte der Ölpalme werden das ganze Jahr über geerntet.', stimmt: true, erkl: 'Ganzjährige Ernte, das macht die Ölpalme so ertragreich.' },
      { id: 'plantage-f4', aussage: 'Palmöl bleibt bei Raumtemperatur flüssig.', stimmt: false, erkl: 'Es bleibt fest. Andere Pflanzenöle müssen dafür erst speziell bearbeitet werden.' },
      { id: 'plantage-f5', aussage: 'Cash Crops sind Produkte, die für den Export bestimmt sind.', stimmt: true, erkl: 'Sie werden in alle Welt verkauft.' },
      { id: 'plantage-f6', aussage: 'In einer Monokultur wachsen viele verschiedene Pflanzenarten nebeneinander.', stimmt: false, erkl: 'Monokultur heißt: dieselbe Pflanzenart auf der ganzen Fläche.' },
      { id: 'plantage-f7', aussage: 'Weil Monokulturen anfällig für Schädlinge sind, werden Pflanzenschutzmittel eingesetzt.', stimmt: true, erkl: 'Ein Teil davon kann ins Grundwasser gelangen.' },
      { id: 'plantage-f8', aussage: 'Eine Fruchttraube der Ölpalme wiegt bis zu 5 kg.', stimmt: false, erkl: 'Bis zu 50 kg, mit bis zu 1000 Früchten.' },
      { id: 'plantage-f9', aussage: 'Nach 30 bis 40 Jahren trägt eine Ölpalme keine Früchte mehr.', stimmt: true, erkl: 'Dann muss der Baum ersetzt werden.' },
      { id: 'plantage-f10', aussage: 'Mineraldünger wird gegen Schädlinge eingesetzt.', stimmt: false, erkl: 'Mineraldünger ersetzt die entzogenen Mineralstoffe. Gegen Schädlinge helfen Pflanzenschutzmittel.' },
      { id: 'plantage-f11', aussage: 'Jedes Jahr werden bis zu 60 000 km² tropischer Regenwald zerstört.', stimmt: true, erkl: 'Das sind 35 Fußballfelder alle zwei Minuten.' }
    ],

    souvenirs: [
      {
        id: 'plantage-s1', titel: 'Wo heute die meisten Ölpalmen wachsen',
        text: '<p>Die Ölpalme stammt aus Westafrika, das meiste Palmöl kommt heute aber aus Südostasien. <strong>Indonesien</strong> und <strong>Malaysia</strong> sind die größten Erzeuger der Welt. Zusammen liefern sie mehr als 80 Prozent des Palmöls.</p>' +
          '<p>Beide Länder haben Anteil an Borneo: Der größte Teil der Insel gehört zu Indonesien, der Norden zu Malaysia und zum kleinen Staat Brunei.</p>',
        nachweis: 'U.S. Department of Agriculture, Foreign Agricultural Service: „Oilseeds: World Markets and Trade“ (2024); FAO, FAOSTAT'
      },
      {
        id: 'plantage-s2', titel: 'Palmöl auf der Zutatenliste',
        text: '<p>In der Frucht der Ölpalme stecken zwei Öle: Aus dem orangefarbenen Fruchtfleisch wird Palmöl gepresst, aus dem harten Kern Palmkernöl.</p>' +
          '<p>Seit Dezember 2014 muss in der EU auf verpackten Lebensmitteln stehen, aus welcher Pflanze ein Öl oder Fett stammt. Auf der Zutatenliste findest du Palmöl deshalb zum Beispiel als „Palmöl“, „Palmfett“, „Palmkernöl“ oder „pflanzliches Fett (Palm)“.</p>',
        nachweis: 'Verordnung (EU) Nr. 1169/2011 betreffend die Information der Verbraucher über Lebensmittel (Lebensmittelinformationsverordnung), Anhang VII, anzuwenden seit 13.12.2014; Verbraucherzentrale (verbraucherzentrale.de)'
      }
    ]
  });

  Object.assign(W.lexikon, {
    'Rodung': 'Das Abholzen und Entfernen von Wald, um die Fläche anders zu nutzen, zum Beispiel für Plantagen oder Rinderfarmen.',
    'Plantage': 'Landwirtschaftlicher Großbetrieb in den Tropen, der auf riesigen Flächen dieselbe Pflanzenart anbaut. Die Produkte werden in alle Welt verkauft.',
    'Monokultur': 'Anbau derselben Pflanzenart auf einer großen Fläche (griechisch „mono“: einzeln, lateinisch „cultura“: Anbau).',
    'Kleinbauer': 'Landwirt, der einen kleinen Betrieb mit wenig Land selbst bewirtschaftet.',
    'Cash Crop': 'Anbauprodukt, das für den Verkauf in alle Welt (Export) bestimmt ist, zum Beispiel Palmöl (englisch „cash“: Bargeld, „crop“: Ernte).',
    'Ölpalme': 'Plantagenpflanze aus den tropischen Regenwäldern Westafrikas. Aus ihren pflaumengroßen Früchten wird Palmöl gewonnen.',
    'Fruchttraube': 'Fruchtstand der Ölpalme: bis zu 50 kg schwer, mit bis zu 1000 einzelnen Früchten.',
    'Palmöl': 'Pflanzliches Öl aus den Früchten der Ölpalme. Es ist preiswert, sehr hitzebeständig, bei Raumtemperatur fest und lange haltbar.',
    'Mineraldünger': 'Dünger, der dem Boden Mineralstoffe zuführt. In der Monokultur ersetzt er die Mineralstoffe, die immer dieselben Pflanzen dem Boden entziehen.',
    'Pflanzenschutzmittel': 'Mittel gegen Krankheiten und Schädlinge von Pflanzen. Ein Teil davon kann ins Grundwasser gelangen.'
  });
})();
