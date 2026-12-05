/* Station 7: Runder Tisch (Kuching, Borneo). Palmöl aus verschiedenen Perspektiven darstellen und beurteilen.
   Buch S. 64/65 (M2, M3, M4) und das Rollenspiel aus dem Unterricht. Checkliste 3.
   Die Rollenkarten der Klasse liegen nicht vor: Die Rollen sind nachgebaut, die Argumente stammen aus dem Buch
   oder sind allgemein bekannte Positionen. Keine Namen realer Personen. */
(function () {
  'use strict';
  var W = (window.W = window.W || {});

  var M3_KURZ = '<p><strong>M3 Nachteile für die Ureinwohner</strong> (Buch S. 65, zusammengefasst): Auf Borneo gibt es über 400 Volksgruppen. Eine davon sind die Penan, die als nomadisierende Jäger und Sammler in Regenwaldgebieten leben. ' +
    'Der Regenwald ist ihre Heimat und gibt ihnen Nahrung: Früchte, Wildtiere und Fische. Seit Jahrzehnten wird der Wald von der Holzwirtschaft ausgebeutet, heute leiden die Penan vor allem unter dem Ölpalmenanbau. ' +
    'Die Regierung Malaysias verfolgt ihre Expansionspläne und verkauft das Land, damit dort Ölpalmen angepflanzt werden. Die Penan wehren sich mit Protesten und Klagen vor Gericht, haben aber keine Besitzurkunden. ' +
    'Es kam zu Enteignungen und Umsiedlungen. Die Autoren schreiben: Für die Regierung „scheint der Profit aus dem Palmölgeschäft wichtiger zu sein als das Wohlergehen“ der Penan.</p>';

  W.stationen.push({
    id: 'tisch', nr: 7, titel: 'Runder Tisch', ort: 'Kuching, Borneo', thema: 'Palmöl: Perspektiven und Urteil', buch: 'S. 64/65 und Rollenspiel', checkliste: 3,
    pilotin: 'Am runden Tisch in Kuching hat jede Seite ihre Gründe. Deine Aufgabe ist nicht, am lautesten zu sein, sondern am besten abzuwägen.',
    leitfrage: 'Wer gewinnt und wer verliert beim Palmöl, und wie kommst du zu einem begründeten Urteil?',

    karten: [
      {
        titel: 'Der runde Tisch',
        abb: 'runder-tisch',
        text: '<p>In Kuching auf Borneo sitzen sechs Beteiligte an einem runden Tisch. Die Frage lautet: <strong>Soll der Ölpalmenanbau auf Borneo weiter ausgebaut werden?</strong></p>' +
          '<p>Jede Rolle hat ihre eigene <dfn>Perspektive</dfn>, also ihren Blick auf das Problem, und verfolgt ein eigenes <dfn>Interesse</dfn>.</p>' +
          '<ul><li><strong>aus dem Buch:</strong> Plantagenarbeiter (M2), Penan (M3), Regierung Malaysias (M3), Plantagenbetreiber (S. 64)</li>' +
          '<li><strong>ergänzt:</strong> Umweltschützerin (nach S. 64) und Verbraucherin in Deutschland (nach M4)</li></ul>' +
          '<p>Die Rollen und ihre Sätze sind für dieses Rollenspiel formuliert. Die Argumente stammen aus dem Buch oder sind allgemein bekannte Positionen. ' +
          '<strong>Eure Rollen im Unterricht können anders heißen.</strong> Wichtig ist, dass du Argumente einer Perspektive zuordnen und gegeneinander abwägen kannst.</p>',
        merk: 'Am runden Tisch vertritt jede Rolle eine Perspektive mit eigenen Interessen. Wer urteilen will, muss alle Perspektiven kennen.',
        achtung: '<strong>Aufgepasst:</strong> Eine Perspektive darstellen heißt nicht, ihr zuzustimmen. Du gibst die Sicht sachlich wieder, auch wenn du selbst anders urteilst.'
      },
      {
        titel: 'Rollenkarten: Arbeiter, Penan, Regierung',
        text: '<p><strong>Plantagenarbeiter</strong> (M2). Interessen: Arbeit, Einkommen, Sicherheit bei Krankheit.</p>' +
          '<ul><li>„Die Plantage bietet uns Arbeit und Einkommen.“</li>' +
          '<li>„Wir werden nach der Erntemenge bezahlt und arbeiten lange und hart. Wenn ich krank werde, verdiene ich kein Geld.“</li>' +
          '<li>„Früher hatten viele von uns eigene Felder. Das Land wurde an die Plantagenbesitzer verkauft.“</li></ul>' +
          '<p><strong><dfn>Penan</dfn></strong> (M3): eine von über 400 Volksgruppen auf Borneo, nomadisierende <dfn>Jäger und Sammler</dfn>. Interessen: ihr Land und den Regenwald als Heimat und Nahrungsquelle behalten. <span class="tag tag--zusatz">Zusatz</span> Viele Penan leben heute in festen Dörfern.</p>' +
          '<ul><li>„Der Regenwald gibt uns Früchte, Wildtiere und Fische aus den Flüssen.“</li>' +
          '<li>„Ohne den Wald können wir uns nicht mehr selbst ernähren.“</li>' +
          '<li>„Wir protestieren und klagen vor Gericht. Aber wir haben keine Besitzurkunden.“</li></ul>' +
          '<p><strong>Regierung Malaysias</strong> (M3, S. 64). Interessen: Einnahmen aus dem Palmölgeschäft, Arbeitsplätze, Ausbau der Plantagen.</p>' +
          '<ul><li>„Palmöl wird in alle Welt verkauft und bringt Geld ins Land.“</li>' +
          '<li>„Die Plantagen schaffen Arbeit und Einkommen.“</li>' +
          '<li>„Wir bauen die Plantagen aus und verkaufen dafür Land.“</li></ul>',
        merk: 'Arbeiter: Arbeit und Einkommen, aber harte Arbeit ohne soziale Absicherung. Penan: Der Regenwald ist Heimat und Nahrungsquelle, sie verlieren ihre Lebensgrundlage. Regierung: Einnahmen aus dem Palmölgeschäft und Ausbau der Plantagen.',
        achtung: '<strong>Aufgepasst:</strong> Der Satz „Für die Regierung scheint der Profit aus dem Palmölgeschäft wichtiger zu sein als das Wohlergehen der Penan“ steht in M3. Er ist die Einschätzung der Autoren, keine Aussage der Regierung. Achte auf das Wort „scheint“.'
      },
      {
        titel: 'Rollenkarten: Betreiber, Umwelt, Verbraucherin',
        text: '<p><strong>Plantagenbetreiber</strong> (S. 64). Interessen: Gewinn durch den Verkauf in alle Welt, eine sichere Ernte.</p>' +
          '<ul><li>„Eine Plantage kostet viel: Verarbeitungsanlagen, Straßen, manchmal sogar Eisenbahnlinien.“</li>' +
          '<li>„Der Aufwand lohnt sich, denn wir verkaufen das Palmöl in alle Welt.“</li>' +
          '<li>„Auf den großen Feldern setzen wir Maschinen ein. Mit Mineraldünger und Pflanzenschutzmitteln sichern wir die Ernte.“</li></ul>' +
          '<p><strong>Umweltschützerin</strong> (ergänzt, nach S. 64). Interessen: Regenwald, Boden und Grundwasser schützen.</p>' +
          '<ul><li>„Weltweit werden jedes Jahr bis zu 60 000 km² Regenwald zerstört, vor allem für Plantagen und Rinderfarmen.“</li>' +
          '<li>„Pflanzenschutzmittel aus den Monokulturen können ins Grundwasser gelangen.“</li>' +
          '<li>„Wo der Wald gerodet wird, verlieren Tiere und Pflanzen ihren Lebensraum.“</li></ul>' +
          '<p><strong>Verbraucherin in Deutschland</strong> (ergänzt, nach M4). Interessen: gute, preiswerte Produkte, aber auch wissen, woher sie kommen.</p>' +
          '<ul><li>„Palmöl steckt in Süßwaren, Margarine, Kosmetik, Seife und vielem mehr.“</li>' +
          '<li>„Es ist preiswert und lange haltbar. Das ist praktisch.“</li>' +
          '<li>„Ich frage mich, wie viel Verantwortung ich mit meinem Einkauf trage.“</li></ul>',
        merk: 'Plantagenbetreiber: Gewinn durch weltweiten Verkauf (Cash Crop). Umweltschützerin: Schutz von Regenwald, Boden und Grundwasser. Verbraucherin: preiswerte, praktische Produkte und die Frage nach der eigenen Verantwortung.',
        achtung: '<strong>Aufgepasst:</strong> Umweltschützerin und Verbraucherin stehen nicht als Personen im Buch. Ihre Argumente stützen sich aber auf S. 64 und M4.'
      },
      {
        titel: 'Das Nachhaltigkeitsdreieck',
        abb: 'nachhaltigkeit',
        text: '<p>Ein Problem wie das Palmöl hat mehrere Seiten. Das <dfn>Nachhaltigkeitsdreieck</dfn> hilft dir, keine zu vergessen:</p>' +
          '<ul><li><strong><dfn>ökologisch</dfn></strong> (Natur und Umwelt): Regenwald, Boden, Grundwasser, Lebensraum von Tieren und Pflanzen</li>' +
          '<li><strong><dfn>ökonomisch</dfn></strong> (Wirtschaft und Geld): Gewinn, Export, Kosten, Preise</li>' +
          '<li><strong><dfn>sozial</dfn></strong> (Menschen und Zusammenleben): Arbeitsbedingungen, soziale Absicherung, Rechte, Heimat und Lebensgrundlage</li></ul>' +
          '<p>Eine Nutzung gilt als <dfn>nachhaltig</dfn>, wenn alle drei Seiten berücksichtigt werden. Wer nur auf eine Seite schaut, urteilt einseitig. ' +
          'Aufgabe 3 auf S. 65 verlangt, mit dem Dreieck zu bewerten. Die Buchseite mit dem Dreieck liegt hier nicht vor, du siehst die übliche Fassung.</p>',
        merk: 'Nachhaltigkeitsdreieck: ökologisch (Natur und Umwelt), ökonomisch (Wirtschaft und Geld), sozial (Menschen und Zusammenleben). Nachhaltig ist, was alle drei Seiten berücksichtigt.',
        achtung: '<strong>Aufgepasst:</strong> ökologisch (Natur) und ökonomisch (Wirtschaft) klingen ähnlich, bedeuten aber Verschiedenes. Manche Argumente passen zu zwei Seiten: „Arbeit und Einkommen“ ist ökonomisch und sozial.'
      },
      {
        titel: 'Pro und Kontra',
        text: '<p>Ob ein Argument Pro oder Kontra ist, hängt von der Frage ab. Hier lautet sie: Soll der Ölpalmenanbau weiter ausgebaut werden?</p>' +
          '<table><thead><tr><th>Pro (dafür)</th><th>Kontra (dagegen)</th></tr></thead><tbody>' +
          '<tr><td>Arbeit und Einkommen (M2)</td><td>Rodung des Regenwalds, vor allem für Plantagen und Rinderfarmen</td></tr>' +
          '<tr><td>Export in alle Welt: Gewinn und Einnahmen (Cash Crop)</td><td>Monokultur mit Mineraldünger und Pflanzenschutzmitteln, die ins Grundwasser gelangen können</td></tr>' +
          '<tr><td>preiswertes, vielseitiges Öl (M4)</td><td>Penan verlieren ihre Lebensgrundlage, <dfn>Enteignung</dfn> und Umsiedlung (M3)</td></tr>' +
          '<tr><td>hoher Ertrag: Ernte das ganze Jahr, Fruchttrauben bis zu 50 kg</td><td>harte Arbeit, Lohn nach Erntemenge, keine soziale Absicherung (M2)</td></tr>' +
          '<tr><td></td><td>Abhängigkeit: Wer sein Land verloren hat, findet oft keine andere Arbeit (M2)</td></tr></tbody></table>' +
          '<p>Was für die einen ein Vorteil ist, kann für andere ein Nachteil sein: Der Verkauf von Land bringt der Regierung Geld, die Penan verlieren dadurch ihre Heimat.</p>',
        merk: 'Pro: Arbeit und Einkommen, Export und Gewinn, preiswertes, vielseitiges Öl, hoher Ertrag. Kontra: Rodung des Regenwalds, Dünger und Pflanzenschutzmittel, Penan verlieren ihre Lebensgrundlage, harte Arbeit ohne soziale Absicherung, Abhängigkeit.',
        achtung: '<strong>Aufgepasst:</strong> Mehr Argumente auf einer Seite heißt nicht automatisch, dass diese Seite gewinnt. Entscheidend ist, wie schwer ein Argument wiegt.'
      },
      {
        titel: 'So beurteilst du',
        text: '<p>Bei <strong>beurteilen</strong> fällst du ein <dfn>Sachurteil</dfn>. So gehst du vor:</p>' +
          '<ul><li><strong>1. Frage klären:</strong> Was genau wird beurteilt? Zum Beispiel die Palmölnutzung auf Borneo.</li>' +
          '<li><strong>2. Argumente sammeln:</strong> Pro und Kontra aus den verschiedenen Perspektiven.</li>' +
          '<li><strong>3. Ordnen:</strong> nach ökologisch, ökonomisch und sozial.</li>' +
          '<li><strong>4. Abwägen:</strong> Welche Argumente wiegen schwerer, und warum? „Einerseits … andererseits …“</li>' +
          '<li><strong>5. Fazit:</strong> ein begründetes Urteil, zum Beispiel „eher dafür“, „eher dagegen“ oder „nur unter Bedingungen“. Ohne „Ich finde …“.</li></ul>' +
          '<p>Bei <strong>bewerten</strong> kommt ein <dfn>Werturteil</dfn> dazu: Du nennst offen deinen eigenen Maßstab, zum Beispiel „Mir ist wichtig, dass niemand seine Heimat verliert“ oder „Mir ist wichtig, dass die Familien auf Borneo Arbeit haben“, und urteilst danach.</p>' +
          '<p>Verschiedene Urteile können richtig sein, wenn sie gut begründet sind. Wenn ihr im Unterricht andere Schritte gelernt habt, gelten eure.</p>',
        merk: 'Beurteilen: Sachurteil. Pro und Kontra nach ökologisch, ökonomisch und sozial ordnen, abwägen, begründetes Fazit ohne „Ich finde“. Bewerten: zusätzlich den eigenen Maßstab offen nennen.',
        achtung: '<strong>Aufgepasst:</strong> Ein Fazit ohne Begründung („Palmöl ist schlecht.“) ist kein Urteil, sondern nur eine Meinung.'
      }
    ],

    ueben: [
      {
        id: 'tisch-u1', typ: 'zuordnen',
        frage: 'Wer sagt das am runden Tisch? Ordne jede Aussage einer Rolle zu.',
        abb: 'runder-tisch', abbOpts: { beschriftet: true },
        paare: [
          ['„Wir werden nach der Erntemenge bezahlt. Wenn ich krank bin, verdiene ich nichts.“', 'Plantagenarbeiter'],
          ['„Der Regenwald ist unsere Heimat und gibt uns Nahrung.“', 'Penan'],
          ['„Wir bauen die Plantagen aus, denn das Palmölgeschäft bringt Geld ins Land.“', 'Regierung Malaysias'],
          ['„Straßen und Verarbeitungsanlagen kosten viel, aber wir verkaufen das Öl in alle Welt.“', 'Plantagenbetreiber'],
          ['„Pflanzenschutzmittel aus den Monokulturen können ins Grundwasser gelangen.“', 'Umweltschützerin'],
          ['„Palmöl steckt in vielen Dingen, die ich kaufe, und es ist preiswert.“', 'Verbraucherin in Deutschland']
        ],
        erkl: 'Achte auf die Interessen: Lohn und Absicherung (Arbeiter), Heimat (Penan), Einnahmen fürs Land (Regierung), Gewinn trotz hoher Kosten (Betreiber), Natur (Umweltschützerin), Einkauf (Verbraucherin).'
      },
      {
        id: 'tisch-u2', typ: 'sortieren',
        frage: 'Spricht das Argument für (Pro) oder gegen (Kontra) einen weiteren Ausbau des Ölpalmenanbaus?',
        kategorien: ['Pro', 'Kontra'],
        items: [
          ['Die Plantagen bieten Arbeit und Einkommen.', 0],
          ['Palmöl wird in alle Welt verkauft und bringt Geld ins Land.', 0],
          ['Palmöl ist preiswert und vielseitig verwendbar.', 0],
          ['Die Früchte können das ganze Jahr über geerntet werden.', 0],
          ['Für neue Plantagen wird Regenwald gerodet.', 1],
          ['Pflanzenschutzmittel können ins Grundwasser gelangen.', 1],
          ['Die Penan verlieren ihre Lebensgrundlage.', 1],
          ['Die Arbeiter haben keine soziale Absicherung.', 1]
        ],
        erkl: 'Viele Pro-Argumente sind ökonomisch, viele Kontra-Argumente ökologisch oder sozial. Deshalb musst du abwägen.'
      },
      {
        id: 'tisch-u3', typ: 'sortieren',
        frage: 'Ökologisch, ökonomisch oder sozial? Ordne jedes Argument einer Seite des Nachhaltigkeitsdreiecks zu.',
        kategorien: ['ökologisch', 'ökonomisch', 'sozial'],
        items: [
          ['Regenwald wird gerodet.', 0],
          ['Dem Boden werden immer dieselben Mineralstoffe entzogen.', 0],
          ['Pflanzenschutzmittel können ins Grundwasser gelangen.', 0],
          ['Die Plantagenfirmen machen Gewinn.', 1],
          ['Palmöl wird exportiert und in alle Welt verkauft.', 1],
          ['Straßen und Verarbeitungsanlagen kosten viel Geld.', 1],
          ['Die Penan werden enteignet und umgesiedelt.', 2],
          ['Die Arbeiter haben keine soziale Absicherung.', 2],
          ['Die Penan verlieren ihre Heimat.', 2]
        ],
        erkl: 'Ökologisch: Natur und Umwelt. Ökonomisch: Wirtschaft und Geld. Sozial: Menschen, ihre Arbeitsbedingungen, Rechte und ihre Heimat.'
      },
      {
        id: 'tisch-u4', typ: 'zuordnen',
        frage: 'Welches Interesse verfolgt welche Rolle? Ordne zu.',
        paare: [
          ['Plantagenarbeiter', 'ein sicheres Einkommen, auch bei Krankheit'],
          ['Penan', 'das Land und den Regenwald als Heimat behalten'],
          ['Regierung Malaysias', 'die Plantagen ausbauen und Einnahmen für das Land erzielen'],
          ['Plantagenbetreiber', 'Gewinn, damit sich Straßen und Verarbeitungsanlagen lohnen'],
          ['Umweltschützerin', 'Regenwald, Boden und Grundwasser schützen'],
          ['Verbraucherin in Deutschland', 'preiswerte, praktische Produkte kaufen']
        ],
        erkl: 'Ein Interesse ist das, was eine Rolle erreichen oder schützen will. Aus den Interessen ergeben sich ihre Argumente.'
      },
      {
        id: 'tisch-u5', typ: 'behauptung',
        aussage: 'Die Penan können ihr Land vor Gericht leicht verteidigen, weil sie schon lange im Regenwald leben.',
        stimmt: false,
        gruende: [
          'Ihre Chancen sind schlecht, weil sie keine Besitzurkunden haben. Es kam schon zu Enteignungen und Umsiedlungen.',
          'Die Penan haben nie protestiert oder geklagt, weil sie mit den Plantagen einverstanden sind.',
          'Das Land gehört laut M3 schon lange den Plantagenarbeitern, nicht den Penan.'
        ],
        richtig: 0,
        erkl: 'M3: Die Penan wehren sich mit Protesten und Klagen, haben aber keine Besitzurkunden. Die unklare Landbesitzfrage führte zu Enteignungen und Umsiedlungen.'
      },
      {
        id: 'tisch-u6', typ: 'behauptung',
        frage: 'Lies den Satz aus M3 genau.',
        material: '<p>„Für die Regierung scheint der Profit aus dem Palmölgeschäft wichtiger zu sein als das Wohlergehen der Penan.“ (M3)</p>',
        aussage: 'In diesem Satz sagt die Regierung Malaysias selbst, dass ihr der Profit wichtiger ist als die Penan.',
        stimmt: false,
        gruende: [
          'Der Satz ist eine Einschätzung der Autoren von M3. Das Wort „scheint“ zeigt, dass es eine Deutung ist.',
          'Der Satz stammt von dem Plantagenarbeiter aus M2.',
          'Der Satz ist ein Zitat der Penan aus einer Klage vor Gericht.'
        ],
        richtig: 0,
        erkl: 'Bei Material immer fragen: Wer sagt das? Du kannst die Einschätzung nutzen, musst sie aber als Meinung der Autoren kennzeichnen.'
      },
      {
        id: 'tisch-u7', typ: 'luecke',
        frage: 'Das Sachurteil: Wähle die passenden Wörter.',
        text: 'Wenn du {beurteilst|beschreibst|nennst}, fällst du ein Sachurteil. Du sammelst {Pro- und Kontra-Argumente|nur Argumente dafür|nur Zahlen} und ordnest sie nach {ökologisch, ökonomisch und sozial|Norden, Süden und Osten|Anbau, Ernte und Export}. Dann {wägst du sie gegeneinander ab|zählst du sie nur|lässt du die schwachen weg} und ziehst ein {begründetes Fazit|kurzes Beispiel|offenes Rätsel}. Einen eigenen Maßstab wie „Mir ist wichtig, dass …“ nennst du erst beim {Bewerten|Beschreiben|Verorten}.',
        erkl: 'Beurteilen ist ein Sachurteil nach Kriterien. Bewerten ist ein Sachurteil plus offen genannter eigener Maßstab.'
      },
      {
        id: 'tisch-u8', typ: 'wahl', operatorTraining: true,
        frage: 'Welcher Satz gehört in eine <strong>Bewertung</strong>, aber nicht in eine reine Beurteilung?',
        optionen: [
          'Mir ist wichtig, dass niemand seine Heimat verliert. Deshalb lehne ich neue Plantagen ab.',
          'Einerseits schaffen Plantagen Arbeit, andererseits wird für sie Regenwald gerodet.',
          'Palmöl ist sehr hitzebeständig, schmilzt gut und ist länger haltbar als andere Fette.'
        ],
        richtig: 0,
        erkl: 'Nur beim Bewerten nennst du deinen eigenen Maßstab („Mir ist wichtig, dass …“). Abwägen gehört zu beiden. Eigenschaften aufzählen ist Beschreiben.'
      },
      {
        id: 'tisch-u9', typ: 'matrix', operatorTraining: true,
        frage: 'Was gehört zu „beurteilen“, was zu „bewerten“? Kreuze an. Manches gehört zu beiden.',
        zeilenKopf: 'Schritt', spaltenKopf: 'gehört zu',
        zeilen: ['Pro- und Kontra-Argumente sammeln', 'Argumente nach ökologisch, ökonomisch und sozial ordnen', 'Argumente gegeneinander abwägen', 'ein begründetes Fazit ziehen', 'den eigenen Wertmaßstab offen nennen'],
        spalten: ['beurteilen', 'bewerten'],
        richtig: [[true, true], [true, true], [true, true], [true, true], [false, true]],
        erkl: 'Bewerten enthält alles vom Beurteilen. Dazu kommt der eigene, offen genannte Maßstab.'
      },
      {
        id: 'tisch-u10', typ: 'behauptung', operatorTraining: true,
        frage: 'Lies die Aufgabe und die Antwort eines Mitschülers.',
        material: '<p><strong>Aufgabe:</strong> Beurteile die Palmölnutzung.</p><p><strong>Antwort:</strong> „Palmöl steckt in Süßwaren, Kosmetik und Biokraftstoff. Es ist hitzebeständig und lange haltbar. Die Ölpalme stammt aus Westafrika.“</p>',
        aussage: 'Die Antwort erfüllt den Auftrag „beurteilen“.',
        stimmt: false,
        gruende: [
          'Sie beschreibt nur die Nutzung. Pro und Kontra, das Abwägen und ein begründetes Fazit fehlen.',
          'Sie ist im Grunde richtig, nur etwas zu kurz geraten.',
          'Ein Sachurteil darf keine Fakten enthalten, deshalb ist sie falsch.'
        ],
        richtig: 0,
        erkl: 'Hier wurde nur beschrieben, nicht beurteilt. Fakten sind wichtig, aber erst Abwägen und Fazit machen daraus ein Urteil.'
      },
      {
        id: 'tisch-u11', typ: 'beschriften',
        frage: 'Beschrifte das Nachhaltigkeitsdreieck.',
        abb: 'nachhaltigkeit',
        strukturen: ['oekologisch', 'oekonomisch', 'sozial', 'nachhaltig'],
        erkl: 'Blatt: ökologisch. Münzen: ökonomisch. Menschen: sozial. In der Mitte: Nachhaltig ist, was alle drei Seiten berücksichtigt.'
      },
      {
        id: 'tisch-u12', typ: 'antippen',
        frage: 'Wer sitzt wo? Tippe auf den Platz der Rolle, die sagt: „Wir haben keine Besitzurkunden, aber der Wald ist unsere Heimat.“',
        abb: 'runder-tisch',
        auswahl: ['arbeiter', 'penan', 'regierung', 'betreiber', 'umwelt', 'verbraucherin'],
        richtig: 'penan',
        erkl: 'Das sagen die Penan (M3). Ihr Symbol am Tisch: Wald und Fluss, denn der Regenwald gibt ihnen Früchte, Wildtiere und Fische.'
      },
      {
        id: 'tisch-u13', typ: 'mehrfach',
        frage: 'Was erfährst du in M3 über die Penan? Wähle alle richtigen Aussagen.',
        optionen: [
          'Sie sind eine von über 400 Volksgruppen auf Borneo.',
          'Sie leben als nomadisierende Jäger und Sammler in Regenwaldgebieten.',
          'Sie ernähren sich von Früchten, Wildtieren und Fischen.',
          'Sie wehren sich mit Protesten und Klagen vor Gericht.',
          'Sie besitzen Urkunden für ihr ganzes Land.',
          'Sie betreiben selbst große Ölpalmenplantagen.'
        ],
        richtig: [0, 1, 2, 3],
        erkl: 'Laut M3 haben die Penan keine Besitzurkunden. Sie leiden unter dem Ölpalmenanbau, statt ihn zu betreiben.'
      },
      {
        id: 'tisch-u14', typ: 'wahl', operatorTraining: true,
        frage: 'Welcher Schlusssatz ist ein begründetes Sachurteil?',
        optionen: [
          'Nur unter Bedingungen vertretbar: ohne neue Rodung und mit Rechten für die Penan, sonst überwiegen die ökologischen und sozialen Nachteile.',
          'Palmöl ist einfach schlecht für alle, und deshalb sollte es auf der ganzen Welt niemand mehr kaufen oder verwenden.',
          'Palmöl steckt in Kerzen, Seife, Margarine, Kosmetik und vielen anderen Produkten, weil es preiswert und haltbar ist.'
        ],
        richtig: 0,
        erkl: 'Ein Sachurteil nennt ein Ergebnis und begründet es mit Argumenten. Auch „eher dafür“ oder „eher dagegen“ wäre richtig, wenn es so begründet ist.'
      },
      {
        id: 'tisch-u15', typ: 'eingabe',
        frage: 'Wie heißt das Modell mit den drei Seiten ökologisch, ökonomisch und sozial?',
        akzeptiert: ['Nachhaltigkeitsdreieck', 'Dreieck der Nachhaltigkeit', 'Nachhaltigkeits-Dreieck'],
        erkl: 'Mit dem Nachhaltigkeitsdreieck prüfst du, ob alle drei Seiten berücksichtigt sind.'
      },
      {
        id: 'tisch-u16', typ: 'luecke',
        frage: 'Der Plantagenarbeiter in M2: Wähle die passenden Wörter.',
        text: 'Die Plantage bietet {Arbeit und Einkommen|Land und Häuser|Schule und Ausbildung}. Bezahlt wird nach der {Erntemenge|Arbeitszeit|Größe der Familie}. Es gibt keine {soziale Absicherung|Maschinen|Arbeit}: Wer krank wird, verdient kein Geld. Früher haben viele Arbeiter {selbst Landwirtschaft betrieben|in der Stadt gearbeitet|als Fischer gelebt}.',
        erkl: 'M2 zeigt beide Seiten: Arbeit und Einkommen, aber lange, harte Arbeit ohne soziale Absicherung und oft keine andere Möglichkeit zum Arbeiten.'
      }
    ],

    erklaeren: [
      {
        id: 'tisch-e1', operator: 'darstellen',
        frage: 'Stelle die Problematik der Palmölnutzung aus Sicht der Penan und aus Sicht der Regierung Malaysias dar.',
        material: M3_KURZ,
        tipp: 'Schreibe zwei Absätze, für jede Perspektive einen. Gib sachlich wieder, was die Seite will und warum, ohne selbst zu urteilen.',
        begriffe: [
          { name: 'Penan', muster: ['penan'] },
          { name: 'Regenwald', muster: ['regenwald'] },
          { name: 'Lebensgrundlage', muster: ['lebensgrundlage', 'heimat'] },
          { name: 'Besitzurkunden', muster: ['besitzurkunde', 'urkunde'] },
          { name: 'Regierung', muster: ['regierung'] },
          { name: 'Gewinn oder Export', muster: ['gewinn', 'profit', 'export', 'einnahme'] },
          { name: 'Plantagen', muster: ['plantage'] }
        ],
        punkte: [
          { text: 'Penan: Der Regenwald ist Heimat und Nahrungsquelle (Früchte, Wildtiere, Fische); sie leben als nomadisierende Jäger und Sammler.', p: 1 },
          { text: 'Penan: Durch den Ölpalmenanbau verlieren sie ihre Lebensgrundlage und geraten in Armut.', p: 1 },
          { text: 'Penan: Proteste und Klagen, aber keine Besitzurkunden; Enteignungen und Umsiedlungen.', p: 1 },
          { text: 'Regierung: will die Plantagen ausbauen und verkauft dafür Land.', p: 1 },
          { text: 'Regierung: Gewinn und Einnahmen aus dem Palmölgeschäft (Export), Arbeitsplätze.', p: 1 },
          { text: 'Den Konflikt zwischen Regierung und Penan benannt.', p: 1 },
          { text: 'Sachlich dargestellt, ohne eigenes Urteil; die Einschätzung der Autoren von M3 als solche gekennzeichnet.', p: 1 }
        ],
        muster: '<p><strong>Sicht der Penan:</strong> Die Penan sind eine von über 400 Volksgruppen auf Borneo. Sie leben als nomadisierende Jäger und Sammler in Regenwaldgebieten. Der Regenwald ist ihre Heimat und ihre Nahrungsquelle: Sie ernähren sich von Früchten, Wildtieren und Fischen aus den Flüssen. Wird der Wald für Ölpalmenplantagen gerodet, verlieren sie ihre Lebensgrundlage, können sich nicht mehr selbst ernähren und geraten in Armut. Sie wehren sich mit Protesten und Klagen vor Gericht gegen die Landverkäufe. Ihre Chancen sind aber schlecht, weil sie keine Besitzurkunden haben. Es kam bereits zu Enteignungen und Umsiedlungen.</p>' +
          '<p><strong>Sicht der Regierung Malaysias:</strong> Die Regierung möchte den Ölpalmenanbau ausbauen. Palmöl wird in alle Welt verkauft und bringt Gewinn und Einnahmen ins Land. Die Plantagen bieten außerdem Arbeit und Einkommen. Deshalb verkauft die Regierung Land, damit dort Ölpalmen angepflanzt werden, auch Land, auf dem die Penan leben. Weil die Besitzfrage unklar ist, setzt sie ihre Pläne durch. Das führt zu Konflikten mit den Penan. Die Autoren von M3 meinen, dass der Regierung der Profit wichtiger zu sein scheint als das Wohlergehen der Penan. Das ist ihre Einschätzung, keine Aussage der Regierung.</p>'
      },
      {
        id: 'tisch-e2', operator: 'beurteilen',
        frage: 'Beurteile die Palmölnutzung anhand von Pro- und Kontra-Argumenten.',
        abb: 'nachhaltigkeit', abbOpts: { beschriftet: true },
        tipp: 'Gehe nach den Schritten vor: Frage nennen, Pro und Kontra nach ökologisch, ökonomisch und sozial ordnen, abwägen, begründetes Fazit. Kein „Ich finde“.',
        begriffe: [
          { name: 'ökologisch', muster: ['oekolog'] },
          { name: 'ökonomisch', muster: ['oekonom'] },
          { name: 'sozial', muster: ['sozial'] },
          { name: 'Rodung', muster: ['rodung', 'gerodet'] },
          { name: 'Monokultur', muster: ['monokultur'] },
          { name: 'Penan', muster: ['penan'] },
          { name: 'Export oder Cash Crop', muster: ['export', 'cash crop', 'cashcrop'] }
        ],
        punkte: [
          { text: 'Einleitung: Gegenstand genannt (Palmölnutzung, zum Beispiel Ölpalmenanbau auf Borneo).', p: 1 },
          { text: 'Mindestens zwei Pro-Argumente, zum Beispiel Arbeit und Einkommen (M2), Export und Gewinn (Cash Crop), preiswertes, vielseitiges Öl (M4), Ernte das ganze Jahr.', p: 2 },
          { text: 'Mindestens zwei Kontra-Argumente, zum Beispiel Rodung des Regenwalds, Dünger und Pflanzenschutzmittel im Grundwasser, Penan verlieren ihre Lebensgrundlage, harte Arbeit ohne soziale Absicherung.', p: 2 },
          { text: 'Argumente den Seiten ökologisch, ökonomisch und sozial zugeordnet.', p: 1 },
          { text: 'Abgewogen: gesagt, welche Argumente schwerer wiegen und warum (einerseits … andererseits).', p: 1 },
          { text: 'Begründetes Fazit ohne „Ich finde“ (eher dafür, eher dagegen oder nur unter Bedingungen).', p: 1 }
        ],
        muster: '<p>Palmöl wird zum Beispiel auf Borneo auf großen Plantagen gewonnen. Ob diese Nutzung sinnvoll ist, lässt sich nach ökologischen, ökonomischen und sozialen Gesichtspunkten beurteilen.</p>' +
          '<p>Für die Palmölnutzung sprechen vor allem ökonomische Argumente. Palmöl ist ein Cash Crop: Es wird in alle Welt verkauft und bringt den Plantagenfirmen Gewinn und dem Staat Einnahmen. Die Ölpalme bringt einen hohen Ertrag, denn ihre Früchte werden das ganze Jahr über geerntet. Das Öl ist preiswert und vielseitig, es steckt in Lebensmitteln, Kosmetik, Waschmitteln und Biokraftstoff. Sozial spricht dafür, dass die Plantagen vielen Menschen Arbeit und Einkommen bieten.</p>' +
          '<p>Dagegen sprechen ökologische Argumente. Für Plantagen wird tropischer Regenwald gerodet. Weltweit werden jedes Jahr bis zu 60 000 km² Regenwald zerstört, vor allem für Plantagen und Rinderfarmen. In der Monokultur werden Mineraldünger und Pflanzenschutzmittel eingesetzt, die ins Grundwasser gelangen können. Auch sozial gibt es Nachteile: Die Penan verlieren ihre Heimat und Lebensgrundlage und werden enteignet oder umgesiedelt. Die Arbeiter werden nach Erntemenge bezahlt, arbeiten lange und haben keine soziale Absicherung.</p>' +
          '<p>Einerseits sind die wirtschaftlichen Vorteile groß. Andererseits lässt sich gerodeter Regenwald nicht schnell zurückholen, und die Penan verlieren ihre Lebensgrundlage dauerhaft. Insgesamt ist die Palmölnutzung deshalb nur unter Bedingungen vertretbar: wenn für neue Plantagen kein Regenwald mehr gerodet wird, die Rechte der Penan beachtet werden und die Arbeiter sozial abgesichert sind.</p>' +
          '<p><em>Auch ein anderes Fazit, etwa „eher dafür“ oder „eher dagegen“, ist richtig, wenn es so begründet ist.</em></p>'
      },
      {
        id: 'tisch-e3', operator: 'bewerten',
        frage: 'Bewerte mithilfe des Nachhaltigkeitsdreiecks den Ölpalmenanbau. (S. 65, Aufgabe 3)',
        abb: 'nachhaltigkeit', abbOpts: { beschriftet: true },
        tipp: 'Ordne zuerst Argumente den drei Seiten zu. Nenne dann deinen Maßstab („Mir ist wichtig, dass …“) und urteile danach. Sag auch, ob der Anbau nachhaltig ist.',
        begriffe: [
          { name: 'ökologisch', muster: ['oekolog'] },
          { name: 'ökonomisch', muster: ['oekonom'] },
          { name: 'sozial', muster: ['sozial'] },
          { name: 'nachhaltig', muster: ['nachhaltig'] },
          { name: 'Maßstab', muster: ['massstab', 'mir ist wichtig', 'wichtig'] },
          { name: 'Regenwald', muster: ['regenwald'] }
        ],
        punkte: [
          { text: 'Ökologische Seite dargestellt: Rodung des Regenwalds, Monokultur mit Mineraldünger und Pflanzenschutzmitteln, Grundwasser.', p: 2, art: 'sach' },
          { text: 'Ökonomische Seite dargestellt: Gewinn und Export (Cash Crop), preiswertes, vielseitiges Öl, hohe Kosten der Plantagen.', p: 1, art: 'sach' },
          { text: 'Soziale Seite dargestellt: Arbeit und Einkommen, aber harte Arbeit ohne soziale Absicherung; Penan verlieren ihre Lebensgrundlage.', p: 2, art: 'sach' },
          { text: 'Eigener Maßstab offen genannt (zum Beispiel „Mir ist wichtig, dass …“).', p: 1, art: 'wert' },
          { text: 'Eigenes Urteil, das zum Maßstab passt und mit Argumenten begründet ist; gesagt, ob der Anbau nachhaltig ist.', p: 2, art: 'wert' }
        ],
        muster: '<p><strong>Ökologisch</strong> ist der Ölpalmenanbau problematisch. Für Plantagen wird tropischer Regenwald gerodet. In der Monokultur werden dem Boden immer dieselben Mineralstoffe entzogen, deshalb wird Mineraldünger eingesetzt. Weil die Pflanzen anfällig für Krankheiten und Schädlinge sind, kommen Pflanzenschutzmittel dazu, die ins Grundwasser gelangen können.</p>' +
          '<p><strong>Ökonomisch</strong> ist der Anbau erfolgreich. Palmöl ist preiswert und vielseitig und wird als Cash Crop in alle Welt verkauft. Die Plantagenfirmen machen Gewinn, und das Land nimmt Geld ein, auch wenn eine Plantage zuerst viel kostet.</p>' +
          '<p><strong>Sozial</strong> fällt die Bilanz gemischt aus. Die Plantagen bieten Arbeit und Einkommen. Die Arbeit ist aber hart, wird nach Erntemenge bezahlt und ist nicht sozial abgesichert. Die Penan verlieren ihre Heimat und Lebensgrundlage.</p>' +
          '<p>Nachhaltig ist der Ölpalmenanbau in dieser Form nicht, weil die ökologische Seite und ein Teil der sozialen Seite zu kurz kommen. <strong>Mir ist wichtig, dass die Menschen auf Borneo Arbeit haben und ihre Familien ernähren können.</strong> Deshalb bin ich eher dafür, den Anbau weiterzuführen, aber nur auf Flächen, die schon Plantagen sind, mit sozialer Absicherung für die Arbeiter und ohne dass die Penan ihr Land verlieren.</p>' +
          '<p><em>Wer einen anderen Maßstab hat, zum Beispiel den Schutz des Regenwalds für kommende Generationen, kommt vielleicht zu „eher dagegen“. Auch das ist richtig, wenn es begründet ist.</em></p>'
      }
    ],

    bericht: {
      wissen: [
        {
          id: 'tisch-bw1', typ: 'sortieren',
          frage: 'Pro oder Kontra zu einem weiteren Ausbau des Ölpalmenanbaus? Ordne zu.',
          kategorien: ['Pro', 'Kontra'],
          items: [
            ['Palmöl ist lange haltbar und hitzebeständig.', 0],
            ['Plantagenfirmen verkaufen das Öl in alle Welt.', 0],
            ['Die Plantage bietet den Arbeitern ein Einkommen.', 0],
            ['Die Penan werden umgesiedelt.', 1],
            ['Bezahlt wird nach Erntemenge, die Arbeitszeiten sind lang.', 1],
            ['Dem Boden werden immer dieselben Mineralstoffe entzogen.', 1]
          ],
          erkl: 'Vorteile sind vor allem Einkommen, Export und die Eigenschaften des Öls. Nachteile betreffen Natur, Penan und Arbeitsbedingungen.'
        },
        {
          id: 'tisch-bw2', typ: 'zuordnen',
          frage: 'Wer könnte das sagen? Ordne zu.',
          paare: [
            ['„Viele von uns hatten früher eigene Felder.“', 'Plantagenarbeiter'],
            ['„Ohne den Wald können wir uns nicht selbst ernähren.“', 'Penan'],
            ['„Auf den großen Feldern setzen wir Maschinen ein.“', 'Plantagenbetreiber'],
            ['„Weltweit werden jedes Jahr bis zu 60 000 km² Regenwald zerstört.“', 'Umweltschützerin']
          ],
          erkl: 'Eigene Felder früher: M2. Wald als Nahrungsquelle: M3. Maschinen: Plantagenbetreiber (S. 64). Zerstörung des Regenwalds: Umweltschützerin.'
        },
        {
          id: 'tisch-bw3', typ: 'sortieren',
          frage: 'Ordne die Folgen den Seiten des Nachhaltigkeitsdreiecks zu.',
          kategorien: ['ökologisch', 'ökonomisch', 'sozial'],
          items: [
            ['Regenwald wird für Plantagen gerodet.', 0],
            ['Pflanzenschutzmittel können ins Grundwasser gelangen.', 0],
            ['Palmöl bringt Einnahmen aus dem Export.', 1],
            ['Plantagen brauchen teure Verarbeitungsanlagen.', 1],
            ['Die Penan verlieren ihre Lebensgrundlage.', 2],
            ['Arbeiter haben lange Arbeitszeiten.', 2]
          ],
          erkl: 'Ökologisch: Natur. Ökonomisch: Geld und Wirtschaft. Sozial: Menschen und ihre Lebens- und Arbeitsbedingungen.'
        },
        {
          id: 'tisch-bw4', typ: 'wahl',
          frage: 'Was unterscheidet „bewerten“ von „beurteilen“?',
          optionen: [
            'Beim Bewerten nennst du zusätzlich offen deinen eigenen Maßstab.',
            'Beim Bewerten lässt du die Kontra-Argumente einfach weg.',
            'Beim Bewerten brauchst du für dein Urteil keine Begründung.'
          ],
          richtig: 0,
          erkl: 'Beurteilen: Sachurteil. Bewerten: Sachurteil plus eigener, offen genannter Maßstab.'
        },
        {
          id: 'tisch-bw5', typ: 'behauptung',
          aussage: 'Die Chancen der Penan, sich vor Gericht gegen die Landverkäufe zu wehren, sind gut.',
          stimmt: false,
          gruende: [
            'Sie verfügen über keine Besitzurkunden für ihr Land.',
            'Sie haben nie gegen die Landverkäufe geklagt.',
            'Die Gerichte in Malaysia sind nur für Plantagenfirmen zuständig.'
          ],
          richtig: 0,
          erkl: 'M3: Die Penan klagen, haben aber keine Besitzurkunden. Die unklare Landbesitzfrage führte zu Enteignungen und Umsiedlungen.'
        },
        {
          id: 'tisch-bw6', typ: 'wahl',
          frage: 'Welcher Schlusssatz ist ein begründetes Sachurteil?',
          optionen: [
            'Eher dafür, wenn kein weiterer Regenwald gerodet wird: Dann wiegen Arbeit, Einkommen und Exporteinnahmen schwerer als die Nachteile.',
            'Ich finde Ölpalmen schön und Palmöl praktisch, deshalb bin ich für noch mehr Plantagen auf Borneo.',
            'Die Ölpalme trägt nach drei Jahren Früchte, wird ganzjährig geerntet und liefert preiswertes Palmöl.'
          ],
          richtig: 0,
          erkl: 'Ein Sachurteil nennt ein Ergebnis und begründet es mit Argumenten, ohne „Ich finde“. Ein Fazit „eher dagegen“ wäre ebenso richtig, wenn es begründet ist.'
        },
        {
          id: 'tisch-bw7', typ: 'mehrfach',
          frage: 'Welche Ziele verfolgt die Regierung Malaysias laut M3?',
          optionen: ['die Plantagen weiter ausbauen', 'Gewinn aus dem Palmölgeschäft', 'den Regenwald unter Schutz stellen', 'das Land an die Penan zurückgeben'],
          richtig: [0, 1],
          erkl: 'M3: Die Regierung verfolgt ihre Expansionspläne und verkauft das Land für Ölpalmen. Es geht um den Profit aus dem Palmölgeschäft.'
        }
      ],
      schreiben: [
        {
          id: 'tisch-bs1', operator: 'beurteilen',
          frage: 'Beurteile die Palmölnutzung anhand von Pro- und Kontra-Argumenten.',
          tipp: 'Frage nennen, Pro und Kontra nach ökologisch, ökonomisch und sozial, abwägen, begründetes Fazit.',
          begriffe: [
            { name: 'ökologisch', muster: ['oekolog'] },
            { name: 'ökonomisch', muster: ['oekonom'] },
            { name: 'sozial', muster: ['sozial'] },
            { name: 'Rodung', muster: ['rodung', 'gerodet'] },
            { name: 'Penan', muster: ['penan'] },
            { name: 'Cash Crop oder Export', muster: ['export', 'cash crop', 'cashcrop'] }
          ],
          punkte: [
            { text: 'Einleitung: Gegenstand genannt (Palmölnutzung, zum Beispiel Ölpalmenanbau auf Borneo).', p: 1 },
            { text: 'Mindestens zwei Pro-Argumente (zum Beispiel Arbeit und Einkommen, Export und Gewinn, preiswertes, vielseitiges Öl, ganzjährige Ernte).', p: 2 },
            { text: 'Mindestens zwei Kontra-Argumente (zum Beispiel Rodung, Dünger und Pflanzenschutzmittel im Grundwasser, Penan verlieren ihre Lebensgrundlage, keine soziale Absicherung).', p: 2 },
            { text: 'Argumente nach ökologisch, ökonomisch und sozial geordnet.', p: 1 },
            { text: 'Abgewogen: gesagt, welche Argumente schwerer wiegen und warum.', p: 1 },
            { text: 'Begründetes Fazit ohne „Ich finde“.', p: 1 }
          ],
          muster: '<p>Palmöl wird auf großen Plantagen im tropischen Regenwald gewonnen, zum Beispiel auf Borneo. Im Folgenden werden Pro- und Kontra-Argumente nach ökologischen, ökonomischen und sozialen Gesichtspunkten abgewogen.</p>' +
            '<p>Für die Palmölnutzung spricht ökonomisch, dass Palmöl als Cash Crop in alle Welt verkauft wird. Die Plantagenfirmen machen Gewinn, und das Land nimmt Geld ein. Die Ölpalme wird das ganze Jahr über geerntet, und das Öl ist preiswert und vielseitig. Sozial spricht dafür, dass viele Menschen auf den Plantagen Arbeit und Einkommen finden.</p>' +
            '<p>Gegen die Palmölnutzung spricht ökologisch, dass für Plantagen Regenwald gerodet wird. Weltweit werden jedes Jahr bis zu 60 000 km² tropischer Regenwald zerstört, vor allem für Plantagen und Rinderfarmen. In der Monokultur werden Mineraldünger und Pflanzenschutzmittel eingesetzt, die ins Grundwasser gelangen können. Sozial verlieren die Penan ihre Heimat und Lebensgrundlage, und die Arbeiter haben lange Arbeitszeiten und keine soziale Absicherung. Viele sind abhängig, weil es oft keine andere Arbeit gibt.</p>' +
            '<p>Einerseits bringt das Palmöl Geld und Arbeit. Andererseits sind die Schäden für den Regenwald und für die Penan kaum rückgängig zu machen, während das Einkommen der Arbeiter unsicher bleibt. Insgesamt überwiegen deshalb die Nachteile: Ein weiterer Ausbau der Plantagen auf Kosten des Regenwalds ist eher abzulehnen.</p>' +
            '<p><em>Ein anderes Fazit, zum Beispiel „nur unter Bedingungen“ oder „eher dafür“, ist ebenfalls richtig, wenn es so begründet ist.</em></p>'
        }
      ]
    },

    funk: [
      { id: 'tisch-f1', aussage: 'Die Penan sind eine von über 400 Volksgruppen auf Borneo.', stimmt: true, erkl: 'So steht es in M3.' },
      { id: 'tisch-f2', aussage: 'Die Penan haben Besitzurkunden für ihr Land.', stimmt: false, erkl: 'Sie haben keine. Deshalb stehen ihre Chancen vor Gericht schlecht.' },
      { id: 'tisch-f3', aussage: 'Der Plantagenarbeiter in M2 bekommt auch bei Krankheit seinen Lohn.', stimmt: false, erkl: 'Es gibt keine soziale Absicherung. Wer krank ist, verdient kein Geld.' },
      { id: 'tisch-f4', aussage: 'Ökonomisch heißt: Es geht um Wirtschaft und Geld.', stimmt: true, erkl: 'Ökologisch ist die Natur, sozial sind die Menschen.' },
      { id: 'tisch-f5', aussage: 'Ökologisch heißt: Es geht um Wirtschaft und Geld.', stimmt: false, erkl: 'Ökologisch betrifft Natur und Umwelt. Wirtschaft ist ökonomisch.' },
      { id: 'tisch-f6', aussage: 'Beim Bewerten nennst du deinen eigenen Maßstab offen.', stimmt: true, erkl: 'Zum Beispiel: „Mir ist wichtig, dass …“' },
      { id: 'tisch-f7', aussage: 'Ein Sachurteil beginnt am besten mit „Ich finde …“.', stimmt: false, erkl: 'Ein Sachurteil wägt sachlich ab und kommt ohne „Ich finde“ aus.' },
      { id: 'tisch-f8', aussage: 'Laut M3 verkauft die Regierung Malaysias Land, damit dort Ölpalmen angepflanzt werden.', stimmt: true, erkl: 'Das führt zu Konflikten mit den Penan.' },
      { id: 'tisch-f9', aussage: 'Ein Argument ist für alle Beteiligten entweder Pro oder Kontra.', stimmt: false, erkl: 'Der Landverkauf bringt der Regierung Geld, die Penan verlieren dadurch ihre Heimat.' },
      { id: 'tisch-f10', aussage: 'Die Penan wehren sich mit Protesten und Klagen vor Gericht.', stimmt: true, erkl: 'So beschreibt es M3.' },
      { id: 'tisch-f11', aussage: 'Die Plantagenarbeiter in M2 werden nach Arbeitsstunden bezahlt.', stimmt: false, erkl: 'Sie werden nach der erbrachten Erntemenge bezahlt.' }
    ],

    souvenirs: [
      {
        id: 'tisch-s1', titel: 'Ein echter runder Tisch: das RSPO-Siegel',
        text: '<p>Seit 2004 gibt es den „Runden Tisch für nachhaltiges Palmöl“ (englisch Roundtable on Sustainable Palm Oil, kurz <strong>RSPO</strong>). Dort sitzen Plantagenfirmen, Händler, Lebensmittelhersteller und Umweltverbände zusammen. Sie haben Regeln für den Anbau aufgestellt.</p>' +
          '<p>Palmöl, das nach diesen Regeln erzeugt wurde, darf das RSPO-Siegel tragen. Ob die Regeln streng genug sind, darüber wird bis heute gestritten.</p>',
        nachweis: 'Roundtable on Sustainable Palm Oil (rspo.org); WWF Deutschland, Hintergrundinformationen zu Palmöl'
      },
      {
        id: 'tisch-s2', titel: 'Orang-Utans auf Borneo',
        text: '<p>Auf Borneo lebt der Borneo-Orang-Utan, ein Menschenaffe, den es nur auf dieser Insel gibt. Seit 2016 führt ihn die Weltnaturschutzunion IUCN auf ihrer Roten Liste als „vom Aussterben bedroht“.</p>' +
          '<p>Als wichtigste Gründe nennt sie den Verlust seines Lebensraums durch Holzeinschlag und die Umwandlung von Wald in Plantagen, zum Beispiel für Ölpalmen, und die Jagd.</p>',
        nachweis: 'IUCN Red List of Threatened Species: Pongo pygmaeus, Bewertung von 2016'
      }
    ]
  });

  Object.assign(W.lexikon, {
    'Perspektive': 'Blickwinkel einer Person oder Gruppe auf ein Problem. Er hängt von ihren Interessen ab.',
    'Interesse': 'Das, was eine Person oder Gruppe erreichen oder schützen will, zum Beispiel ein sicheres Einkommen oder die eigene Heimat.',
    'Penan': 'Volksgruppe auf Borneo, eine von über 400. Laut Buch (M3) leben die Penan als nomadisierende Jäger und Sammler in Regenwaldgebieten. Zusatz, nicht im Buch: Viele Penan leben heute auch in festen Dörfern.',
    'Jäger und Sammler': 'Menschen, die sich von dem ernähren, was sie jagen, fischen und sammeln. Nomadisierend heißt: Sie ziehen dabei von Ort zu Ort.',
    'Besitzurkunde': 'Dokument, das zeigt, wem ein Stück Land gehört. Die Penan haben laut M3 keine.',
    'Enteignung': 'Jemandem wird sein Land oder Besitz gegen seinen Willen genommen, zum Beispiel durch den Staat.',
    'Nachhaltigkeitsdreieck': 'Modell mit drei Seiten: ökologisch (Natur und Umwelt), ökonomisch (Wirtschaft und Geld) und sozial (Menschen und Zusammenleben). Es hilft, ein Problem von allen Seiten zu betrachten.',
    'ökologisch': 'die Natur und Umwelt betreffend, zum Beispiel Wald, Boden, Wasser, Tiere und Pflanzen.',
    'ökonomisch': 'die Wirtschaft betreffend, zum Beispiel Gewinn, Kosten, Preise und Export.',
    'sozial': 'die Menschen und ihr Zusammenleben betreffend, zum Beispiel Arbeitsbedingungen, Rechte, Gesundheit und Heimat.',
    'nachhaltig': 'so, dass ökologische, ökonomische und soziale Seite gleichermaßen berücksichtigt werden, damit auch spätere Generationen gut leben können.',
    'Sachurteil': 'Urteil beim Beurteilen: Pro und Kontra nach sachlichen Kriterien abwägen und ein begründetes Fazit ziehen, ohne „Ich finde“.',
    'Werturteil': 'Urteil beim Bewerten: wie ein Sachurteil, aber zusätzlich nach einem eigenen, offen genannten Maßstab.'
  });
})();
