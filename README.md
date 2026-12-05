# Kurs Äquator – Lern- und Übungsseite Geographie (Klasse 7)

Interaktive Lernseite zur Vorbereitung auf eine Geographiearbeit zu Klima, Klimazonen, Vegetationszonen der Tropen, Passatkreislauf, Oasen und Palmöl. Optimiert für Handy und Tablet.

**Online:** https://skillslabeducation.github.io/geo-klima-tropen/

## Die Geschichte

Ein Forschungsflug von Hamburg nach Borneo. An sieben Stationen lernst du als Co-Pilotin alles für die Arbeit. Jede geschaffte Station bringt einen Stempel in den Reisepass. Die Flugkarte färbt sich unterwegs ein: erst die Klimazonen, dann die Vegetationszonen Afrikas. Nach der Landung schreibst du den Forschungsbericht, eine Probearbeit mit 40 Punkten. Ab 80 % gibt es die Expeditionsurkunde.

## Inhalt

| Station | Ort | Thema | Buch |
|---------|-----|-------|------|
| 1 Wetterstation | Hamburg | Wetter, Witterung, Klima; Klimaelemente und Klimafaktoren; Klimadiagramm lesen, zeichnen, auswerten | S. 12/13 |
| 2 Reiseflughöhe | über der Erde | Einfallswinkel, Breitenkreise, die fünf Klimazonen verorten und benennen | S. 22 |
| 3 Querflug Afrika | Sahara bis Äquator | Klima und Vegetation, Vegetationszonen der Tropen, Anbaugrenzen | S. 24–27 |
| 4 Wetterballon | Jaunde | Zenitstand, Passatkreislauf, ITC, Gliederung der Tropen | S. 46/47 |
| 5 Oase | Ouargla | Oasenarten, fossiles Wasser, Wandel in Ouargla, Nutzung bewerten | S. 50/51 |
| 6 Plantage | Borneo | Plantagenwirtschaft, Monokultur, Ölpalme, Nutzung von Palmöl | S. 64/65 |
| 7 Runder Tisch | Kuching | Perspektiven im Rollenspiel, Nachhaltigkeitsdreieck, Palmöl beurteilen | S. 64/65 |

Jede Station hat drei Bereiche:
- **Verstehen:** Karten mit Merksätzen, Karten, Grafiken, Fotos und antippbaren Fachbegriffen
- **Üben:** Auswahl, Lückentext, Zuordnen, Sortieren, Reihenfolge, Tabellen, Beschriften, Verorten auf Karten (Antippen), Rechnen, Behauptungen prüfen
- **Schreiben:** Schreibaufgaben mit Arbeitsauftrag (Operator), Fachbegriff-Radar, Erwartungshorizont zum Abhaken und Musterantwort

Dazu kommen:
- **Klimadiagramm-Werkstatt:** Klimadiagramme nach Daten selbst zeichnen (Säulen und Kurve mit dem Finger, T und N ausrechnen) mit Bewertung, eine Vorlage zum Zeichnen auf Papier mit Lösung und Checkliste, und eine geführte Auswertung in vier Schritten.
- **Turbulenzen:** Falsch gelöste Aufgaben kommen wieder, bis sie zweimal hintereinander sitzen.
- **Forschungsbericht:** Probearbeit mit Teil A Wissen, Teil B Klimadiagramm zeichnen und auswerten, Teil C Schreiben. Mit Timer, Selbstbewertung und Note als Richtwert. Eine laufende Probearbeit übersteht das Neuladen.
- **Funkspruch, Souvenirs, Logbuch und Flugplan:** 60 Sekunden „stimmt oder nicht?“, Zusatzwissen zum Freischalten mit Meilen, ein Spickzettel zum Drucken und ein Lernplan bis zum Datum der Arbeit.

Inhalte, die nicht im Schulbuch stehen, sind als **„Zusatz“** markiert und kommen in der Probearbeit nicht vor.

## Technik

- Reines HTML, CSS und JavaScript, ohne Build-Schritt und ohne externe Dienste
- Karten, Schaubilder und Klimadiagramme sind selbst gezeichnetes SVG
- Fortschritt nur lokal im Browser (localStorage), kein Konto, kein Tracking
- Auf dem iPhone oder iPad in Safari „Teilen → Zum Home-Bildschirm“ wählen, dann startet die Seite wie eine App

## Tests

```
node tests/text.test.js        # Eingaben, Umlaute, Tippfehler, Fachbegriff-Radar
node tests/logic.test.js       # Stationen, Werkstatt-Pflicht, Turbulenzen, Meilen, Lernplan, Speicher
node tests/aufgaben.test.js    # alle Aufgabentypen
node tests/klima.test.js       # Klimadiagramme: Rechnen, Zonen, Achsen, Bewertung einer Zeichnung
node tests/schreiben.test.js   # Operatoren, Sach- und Werturteil
node tests/inhalt.test.js      # alle Stationen: vollständig, jede Aufgabe mit ihrer Lösung lösbar, Klimadaten passen zu den Buchtabellen
node tests/bericht.test.js     # Probearbeit: 40 Punkte, Varianten, Auswertung
node tests/extras.test.js      # Funksprüche und Souvenirs
node tests/privat.test.js      # keine privaten Namen im Projekt
```

## Quellen

**Klimadaten** (Monatsmittel der Temperatur und Monatssummen des Niederschlags, gerundet):
- Hamburg: Deutscher Wetterdienst, vieljährige Mittelwerte 1991–2020, Station Hamburg-Fuhlsbüttel ([opendata.dwd.de](https://opendata.dwd.de/climate_environment/CDC/observations_germany/climate/multi_annual/mean_91-20/))
- Algier, Ouargla, Tahoua, Ouagadougou, Bangui, Ouesso, Manaus, Kiruna, Barrow (Utqiaġvik): WMO Climatological Standard Normals 1991–2020, NOAA NCEI Accession 0253808 ([ncei.noaa.gov](https://www.ncei.noaa.gov/products/wmo-climate-normals)). Die Koordinaten von Ouagadougou sind nach der Lage des Flughafens angegeben (1°31'W), weil das Datenblatt 2°11'W nennt.

**Karten:** Küstenlinien nach [Natural Earth](https://www.naturalearthdata.com/) (gemeinfrei). Klima- und Vegetationszonen sind eigene, vereinfachte Zeichnungen.

**Fotos** (Wikimedia Commons, auf 900 px Breite verkleinert):
- Tropischer Regenwald im Kongobecken, JosepMGracia, CC BY-SA 4.0, [Commons](https://commons.wikimedia.org/wiki/File:Primary_rainforest_in_Sangha_Trinational.jpg), `bilder/regenwald.jpg`
- Feuchtsavanne im Comoé-Nationalpark, ETF89, CC BY-SA 4.0, [Commons](https://commons.wikimedia.org/wiki/File:Comoe_savannah.jpg), `bilder/feuchtsavanne.jpg`
- Trockensavanne in der Serengeti, Bjørn Christian Tørrissen, CC BY-SA 3.0, [Commons](https://commons.wikimedia.org/wiki/File:Serengeti-Landscape-2012.JPG), `bilder/trockensavanne.jpg`
- Dornstrauchsavanne bei Bermo (Niger), Ibrahimassoumane, CC0 1.0, [Commons](https://commons.wikimedia.org/wiki/File:La_commune_rurale_de_Bermo_13.jpg), `bilder/dornstrauchsavanne.jpg`
- Wüste im Ahaggar (Algerien), Hamza-sia, CC BY-SA 3.0, [Commons](https://commons.wikimedia.org/wiki/File:Dune_de_sable_au_parc_Culturel_De_l%27Ahaggar.jpg), `bilder/wueste.jpg`
- Oase Taghit (Algerien), LBM1948, CC BY-SA 4.0, [Commons](https://commons.wikimedia.org/wiki/File:Taghit_04.jpg), `bilder/oase.jpg`
- Ölpalmenplantage in Malaysia, Craig, gemeinfrei, [Commons](https://commons.wikimedia.org/wiki/File:Oilpalm_malaysia.jpg), `bilder/palmoelplantage.jpg`

Die verkleinerten Fotos stehen unter derselben Lizenz wie das jeweilige Original. Es werden keine Bilder aus dem Schulbuch verwendet.

**Schriften:** Atkinson Hyperlegible (Braille Institute of America), Barlow Condensed (The Barlow Project Authors) und IBM Plex Mono (IBM), jeweils SIL Open Font License 1.1 (siehe `fonts/`).
