# Abschlussplan — Projekt GAS

Stand: 24.11.2026. Plan für alles, was bis zur Abgabe noch passieren muss.
Grundlage sind die Vorgaben der Lehrkraft ([vorgaben.md](vorgaben.md): zehn
Kapitel, Präsentation, Regeln zum KI-Einsatz) und der aktuelle Stand im
Repository.

Hinter jeder Aufgabe steht, wer sie erledigen kann:

- **(Team)** braucht Hände am Gerät, eure Meinung oder Wissen, das nur ihr habt
- **(Claude)** kann in einer Claude-Code-Sitzung erledigt werden, sobald ihr die
  Angaben liefert
- **(Lehrkraft)** muss gefragt werden

## Termine

| Datum | Was | Bedeutung für uns |
|---|---|---|
| **Di 24.11.2026** | Abgabe Präsentation | Präsentation als **HTML-Datei** fertig und abgegeben |
| **Di 01.12.2026** | Start der Präsentationen | ab hier kann unsere Gruppe dran sein, Gerät muss vorführbereit sein |
| **Di 15.12.2026** | Abgabe Projektdokumentation | Link aufs **ganze Repository** und die Doku als **PDF** (aus Word) abgeben |

## Abgabeform (geklärt am 10.11.2026)

- **Abgegeben wird das komplette Repository, als Link.** Das Repository ist
  öffentlich, die Lehrkraft braucht keinen Zugang. Der Sourcecode ist damit als
  eigene Dateien dabei (`Code/`), wie die Vorgabe es verlangt.
- **Das Arbeitsprotokoll `MDs/entwicklungsverlauf.md`** (Prompts im Wortlaut)
  darf im Repository bleiben, kommt aber **nicht in die Doku**.
- **Die Dokumentation muss ein PDF sein.** Geschrieben wird sie als
  **Word-Dokument** (geändert am 10.11.2026, vorher war ein PDF-Export aus dem
  Wiki geplant). Darin lassen sich Änderungen bequemer machen. Zum Schluss
  wird es als PDF exportiert und der Lehrkraft **zusammen mit dem Link**
  gegeben. Die README verweist nicht darauf.
- **Das Wiki ist nur noch Projekt-Wiki**, nicht die Abgabe. Abgabe-Seiten
  (Team, Zeitplan, Kosten, Fazit, Sourcecode), Kapitelnummern und
  ✏️-Platzhalter sind dort entfernt (Schritt 25). Was ins Word-Dokument muss,
  steht in Phase 3.
- **Präsentiert wird auf Jans Notebook.** Animationen und 3D im Browser laufen
  dort flüssig (ausprobiert), die neue Präsentation darf also Motion Graphics
  nutzen.
- **Termin:** Annahme ist der erste Präsentationstag, **Di 01.12.2026**.
- **Dauer:** laut Vorgabe **mindestens 10 Minuten pro Person**, bei uns also
  **mindestens 20 Minuten** (vorher stand hier 15, korrigiert am 24.11.2026).
  Jeder hat einen erkennbar eigenen Teil.
- **Umfang der Doku:** laut Lehrkraft etwa 10 Seiten, wir bleiben bei
  **höchstens 15**.
- **Zitierweise:** wie an der Hochschule üblich, nummeriert nach **IEEE**.
  Im Text steht die Nummer in eckigen Klammern, z. B. „laut Datenblatt [4]“,
  im Quellenverzeichnis die vollständige Angabe.
- **Die Präsentation darf HTML sein.** Sie liegt im Repository unter
  `praesentation/` und wird als eine einzelne, offline lauffähige HTML-Datei
  abgegeben.

Folgen für den Plan:

- Weil das ganze Repository abgegeben wird, gehört alles darin zur Abgabe.
  Veraltete oder verwirrende Dateien müssen aufgeräumt werden (Phase 2).
- Das Word-Dokument wird in Phase 3 von Claude als Startfassung aus den
  Wiki-Texten angelegt, danach arbeitet ihr darin weiter.

## Roter Faden

Die Präsentation muss **vor** der Dokumentation abgegeben werden. Damit beides
zusammenpasst, gilt diese Reihenfolge:

```text
Gerät fertig + getestet  →  Doku inhaltlich fertig  →  Präsentation aus der Doku bauen
     (bis 20.11.)               (bis 22.11.)              (20.–24.11.)
                                                                │
          Doku abgeben  ←  Feedback aus der Präsentation einarbeiten  ←  vortragen
           (15.12.)                  (bis 13.12.)                        (ab 01.12.)
```

- Die Präsentation erzählt dieselbe Geschichte wie die Doku, in derselben
  Reihenfolge (Kapitel 2 → 9). Wer die Präsentation gesehen hat, findet jede
  Folie in der Doku wieder.
- Zahlen, Fotos und Begriffe stehen zuerst in der Doku und werden von dort in
  die Präsentation übernommen, nicht umgekehrt.
- Die Präsentation wird **komplett neu** gebaut, als letzter großer Schritt.

## Übersicht

```mermaid
gantt
    title Abschluss Projekt GAS
    dateFormat YYYY-MM-DD
    axisFormat %d.%m.
    tickInterval 1week
    todayMarker off

    section Klären
    Fragen an die Lehrkraft          :a0, 2026-11-10, 3d

    section Gerät
    Tests über USB, Fotos            :a1, 2026-11-10, 8d
    Batterie, Montage (entfallen)    :a1b, 2026-11-16, 8d
    Code-Freeze v1.0                 :milestone, m1, 2026-11-20, 0d

    section Doku
    Doku-Inhalte sammeln             :a2, 2026-11-10, 13d
    Word-Dokument anlegen            :a2b, 2026-11-12, 6d
    Doku inhaltlich fertig           :milestone, m2, 2026-11-22, 0d

    section Präsentation
    Präsentation neu bauen           :a3, 2026-11-20, 4d
    Abgabe Präsentation              :milestone, m3, 2026-11-24, 0d
    Proben                           :a4, 2026-11-25, 6d
    Vortrag ab                       :milestone, m4, 2026-12-01, 0d

    section Abschluss
    Feedback einarbeiten, Endkontrolle :a5, 2026-12-02, 12d
    Abgabe Doku                      :milestone, m5, 2026-12-15, 0d
```

Puffer: zwischen „Doku inhaltlich fertig“ (22.11.) und der Doku-Abgabe
(15.12.) liegen fast vier Wochen. Wenn etwas länger dauert, verschiebt sich die
Doku, **nicht** die Präsentation.

---

## Phase 0 · Sofort klären (bis Fr 13.11.)

Die Fragen zur Abgabeform sind beantwortet (siehe oben). Offen ist noch:

- [x] **(Lehrkraft)** Form der Doku → **PDF**
- [x] **(Lehrkraft)** Form des Sourcecodes → **ganzes Repository**
- [x] **(Lehrkraft)** Format der Präsentation → **egal, HTML ist in Ordnung**
- [x] **(Lehrkraft)** Wie wird das Repository geschickt? → **als Link**, das
      Repository ist öffentlich
- [x] **(Lehrkraft)** Arbeitsprotokoll `MDs/entwicklungsverlauf.md` im
      Repository? → **darf bleiben, aber nicht ins PDF**
- [x] **(Team)** Präsentationsrechner → **Jans Notebook**, Animationen und 3D
      im Browser laufen dort gut
- [x] **(Team)** Termin → Annahme **Di 01.12.2026**
- [x] **(Team)** Dauer → **mindestens 10 Minuten pro Person**, also 20 Minuten
      (laut Vorgabe, am 24.11. korrigiert, vorher 15)
- [x] **(Team)** Zitierformat → **IEEE** (nummeriert, wie an der Hochschule)
- [x] **(Team)** Arbeitsweise: Alles wird auf dem Branch
      `claude/trusting-knuth-awmzj8` erledigt. Wenn alles fertig ist, kommt es
      mit **einem Pull Request** nach `main` (spätestens in Phase 6).
      Zwischenstand am 17.11.2026 direkt nach `main` übernommen (Fast-Forward),
      Wiki und 3D-Modell sind damit aktuell. Nach Schritt 29 noch einmal
      per Fast-Forward nach `main` übernommen (17.11.2026), nach Schritt 34
      mit der Präsentation ein drittes Mal (24.11.2026). Danach wieder: Bis zum nächsten
      Übernehmen ist das GitHub-Wiki auf dem alten Stand, weil es nur bei Änderungen
      an `main` aktualisiert wird.

## Phase 1 · Gerät fertig bauen und testen (bis Fr 20.11.)

Ohne fertiges Gerät keine Fotos, keine Messwerte und keine Demo. Deshalb zuerst.

**Fotos** kommen in den Ordner [`Fotos/`](../Fotos/). Dort steht die Fotoliste
mit Dateinamen und wie man hochlädt.

- [x] **(Team)** **Pflichtfoto** für Kapitel 5: Bedienteil **offen**, alle
      Kabel und das Mini-Breadboard sichtbar → `Fotos/aufbau_offen.jpg`.
      Dazu der erste Aufbau auf dem großen Breadboard →
      `Fotos/aufbau_breadboard.jpg` (17.11.2026)
- [x] **(Team)** Sensorteil offen → `Fotos/sensorteil_offen.jpg` (17.11.2026)
- [x] **(Team)** Fotos vom Drucker → `Fotos/druck.jpg`, `druck_nah.jpg`,
      `druck_misslungen.jpg` (17.11.2026)
- [x] **(Claude)** Fotos verkleinert (max. 1600 px), Metadaten entfernt und
      ins Wiki eingebaut (17.11.2026). Ins Word-Dokument kommen sie, sobald
      es in Phase 3 angelegt wird.
- [x] **(Team)** Misslungener Druck (`druck_misslungen.jpg`): Frontplatte des
      Bedienteils und alle Teile des Sensorteils, Ursache unbekannt. Gedruckt
      auf dem Snapmaker Artisan der Berufsschule, bei dem nur die rechte Düse
      funktioniert, Slicer Snapmaker Luban.

**Einbau:**

- [x] **(Team)** Bedienteil und Sensorteil verkabelt und verschraubt
      (10.11.2026), noch lose, nicht auf einer Platte
- [x] **(Team)** Notiert, was beim Druck nicht gepasst hat: Der Drucker ist
      nicht der beste, am Deckel des Sensorgehäuses sind die Schraubpunkte
      abgebrochen. Verstärkt in Schritt 21 (03.11.2026, auf `main`), neu
      gedruckt und eingebaut. Steht im Wiki unter „Herausforderungen“.
- [x] **(Team)** ~~Beide Teile auf die **Holzplatte** montieren~~ →
      **entfällt** (24.11.2026). Die Holzlatten sind nicht gekommen, das
      Gerät funktioniert auch lose. In Doku und Präsentation kommt das Foto
      vom Gehäuse (`geraet_vorne.jpg`) statt vom Brett.
- [x] **(Team)** ~~9-V-Batterie mitbringen~~ → **entfällt** (24.11.2026),
      es gibt keine. Das Gerät läuft über USB (Notebook oder Powerbank), die
      Laufzeit mit Batterie ist nur geschätzt (T10). Falls doch noch eine
      Batterie dazukommt: Polung an VIN prüfen (kein Verpolungsschutz!), erst
      dann anstecken

**Tests am fertigen Gerät.** T1–T9 gehen auch **ohne Batterie über USB**, also
schon vor der Montage. Nur T10 braucht die Batterie, er wird nicht gemessen, sondern geschätzt (keine Batterie vorhanden). **T1–T9 bestanden am 17.11.2026.** (Ergebnis im Wiki auf der Seite
[Projektphasen](../wiki/Projektphasen.md) unter „Stand und offene Punkte“
abhaken, Messwerte eintragen):

| # | Test | Erwartet | Ergebnis |
|---|---|---|---|
| T1 | PIN + `#` im Zustand UNSCHARF | 10 s Ausgangsverzögerung, dann Totenkopf | ✅ |
| T2 | Bewegung im Zustand SCHARF | Sirene 30 s, Totenkopf blinkt | ✅ |
| T3 | Richtige PIN im Alarm | Sirene aus, Herz | ✅ |
| T4 | Falsche PIN / falsche Karte im Alarm (Schritt 16, geändert in Schritt 28) | kein Fehlerton, Sirene läuft weiter, Restzeit springt auf 30 s zurück | ✅ (neu getestet 17.11.) |
| T5 | 3 × falsche PIN im Zustand UNSCHARF | Alarm | ✅ |
| T6 | Bekannte Karte auflegen | schaltet scharf bzw. unscharf | ✅ |
| T7 | Admin-Menü: `A` + Admin-PIN, Karte anlernen, löschen | Karte wird gespeichert, bleibt nach Neustart | ✅ |
| T8 | RFID-Reset `B` mit kurz abgezogenem Leser | Leser antwortet danach wieder (nicht 0x00/0xFF; unser Klon meldet 0xB2) | ✅ |
| T9 | Serieller Monitor beim Start | `free SRAM:` Wert notieren | ✅ **252 Byte** |
| T10 | Laufzeit mit frischer 9-V-Batterie | grob 3–5 h | ⏭️ nicht gemessen, **geschätzt 3–5 h** (~100 mA aus 400–500 mAh) |

Ausgabe im seriellen Monitor beim Start (17.11.2026):

```text
[RFID] version 0xB2
=== Alarm system ready (disarmed) ===
PIN + '#' or a known RFID card arms / disarms.
stored RFID cards: 2
free SRAM: 252
```

- **0xB2** statt 0x91/0x92: Der Leser ist ein Nachbau des RC522. Die Firmware
  wertet nur 0x00/0xFF als Fehler, deshalb läuft er normal.
- **252 Byte** statt der geschätzten ~320: Die Schätzung stammt aus Schritt 4,
  vor dem RFID-Leser und dem Admin-Menü (Kartenliste mit 8 × 4 Byte,
  Leser-Objekt, Variablen fürs Menü). Bei 205 Byte gab es damals Neustarts,
  252 Byte laufen in allen Tests stabil. Mehr Speicher sollte die Firmware
  aber nicht mehr brauchen, ein Grund mehr für den Code-Freeze.

- [x] **(Team)** Kurzes **Video** vom Ablauf → kein eigenes Video vom
      ganzen Ablauf, aber Videos vom Gerät liegen auf dem Handy (24.11.2026).
      Reichen als Ersatz, falls die Live-Demo ausfällt, kommen nicht ins
      Repository.
- [x] **(Team)** Bedienteil von vorne → `Fotos/geraet_vorne.jpg` (17.11.2026)
- [x] **(Team)** ~~Foto nach der Montage → `Fotos/geraet_brett.jpg`~~ →
      entfällt mit der Montage, `geraet_vorne.jpg` ersetzt es

## Phase 2 · Code-Freeze (bis Fr 20.11.)

Ab hier wird die Firmware nicht mehr geändert, sonst stimmen Doku, Präsentation
und 3D-Modell nicht mehr überein.

- [x] **(Team)** Fehlerton: **2 s**, festgelegt. Code, Kommentare, Viewer,
      Wiki und Doku sagen überall 2 s.
- [x] **(Team)** Fehler aus den Tests in Phase 1 beheben → keine gefunden,
      T1–T9 bestanden (17.11.2026)
- [x] **(Claude)** Letzte Änderung vor dem Freeze (Schritt 28, 17.11.2026):
      Falsche PIN oder Karte im Alarm startet die 30 s neu. Kostet keinen
      zusätzlichen SRAM (keine neue Variable), nur ein paar Byte Flash.
      3D-Modell, Wiki, README und Anleitung sind nachgezogen.
- [x] **(Team)** T4 mit der neuen Firmware wiederholen (17.11.2026, funktioniert): Alarm auslösen,
      nach ~15 s falsche PIN + `#` → Restzeit springt auf 30, Sirene läuft
      ohne Fehlerton weiter; danach richtige PIN → Herz. Beim Start
      `free SRAM:` ablesen, es sollten weiter **252 Byte** sein.
- [x] **(Claude)** Echte PINs und die echte Karten-UID aus dem Code entfernt,
      im Repository stehen jetzt Beispielwerte: PIN `1234`, Admin-PIN `0000`,
      Werkskarte `3F A1 7C 02` (wie im 3D-Modell), Schritt 29 (17.11.2026)
- [ ] **(Team)** Endstand kompilieren und aufs Gerät laden, kurzer Test.
      **Vorher die eigenen PINs lokal oben im Sketch eintragen und nicht
      committen**, sonst gilt auf dem Gerät `1234`/`0000`. Die angelernten
      Karten bleiben im EEPROM, die müssen nicht neu angelernt werden.
- [ ] **(Team)** Git-Tag `v1.0` auf `main` setzen = Stand der Firmware

**Repository aufräumen** (es wird komplett abgegeben):

- [x] **(Claude)** `Code/alarm_system/alarm_system.ino.bak` entfernt (alte
      Sicherung)
- [x] **(Claude)** `Gehaeuse/bilder/druckplatte.png` verkleinert (488 → 159 kB)
- [x] **(Claude)** `MDs/aufbau.md` auf den Stand des fertigen Geräts gebracht
      (Bauteile, Pins, Mini-Breadboard, Hinweise)
- [x] **(Claude)** README: Status Gehäuse ergänzt, Beschreibung des Wikis
      angepasst. Kein Verweis aufs Doku-PDF, das bekommt die Lehrkraft direkt.
      Die Tabelle „Project structure“ dient als Wegweiser.
- [x] **(Claude)** Wiki aufs Projekt-Wiki gekürzt (siehe Abgabeform)
- [x] **(Claude)** README: `praesentation/` in die Tabelle „Project structure“
      aufgenommen (24.11.2026, Schritt 32)

## Phase 3 · Doku inhaltlich fertig (bis So 22.11.)

Die Doku entsteht als **Word-Dokument** mit den zehn Kapiteln der Vorgabe.
Claude legt eine Startfassung an (siehe „Doku als Word-Dokument“ unten), die
Texte kommen aus dem Wiki. Was nur ihr wissen könnt, ist mit **(Team)**
markiert und im Word-Dokument als offene Stelle hervorgehoben; den Rest kann
Claude einarbeiten, sobald die Angaben da sind. Im Wiki stehen diese
Platzhalter nicht mehr.

### Kapitel 1–10 (Pflicht laut Vorgabe)

| Kapitel | Was fehlt | Wer |
|---|---|---|
| 1 Deckblatt | Titel, Gruppe, Klasse, Abgabedatum, Foto vom Gerät (`geraet_vorne.jpg`) | Claude |
| 2 Idee und Zielsetzung | Projektstart beim Zeitraum, K5 Gehäuse auf ✅ setzen (gebaut, Montage auf der Platte entfällt) | Team (Projektstart), Claude |
| 3 Funktionsbeschreibung | aus dem Wiki übernehmen | Claude |
| 4 Verwendete Bauteile | prüfen, ob Batterie, Clip, Mini-Breadboard und Kabel vollständig drin sind. Verbaut ist ein **Elegoo UNO R3** (baugleich zum Arduino Uno R3), steht seit 17.11. im Wiki | Team prüft |
| 5 Aufbau und Schaltplan | Laufzeit als **Schätzung** (3–5 h, nicht gemessen) übernehmen. Fotos vom Aufbau sind seit 17.11. da, Schaltplan mit Batterie an VIN seit Schritt 22 | Claude |
| 6 Sourcecode | Dateien und Abgabeform (Code liegt im Repository) | Claude |
| 7 Wichtige Codeabschnitte | gemessener SRAM-Wert: **252 Byte** (17.11.), steht im Wiki | Claude |
| 8 Herausforderungen | wie ihr den SH1106 erkannt habt, Probleme beim RC522-Verdrahten, eigene Probleme (Druck, Einbau, Teamarbeit) | **Team** |
| 9 Fazit und Ausblick | Soll/Ist (Zeit, Kosten, Gehäuse), Fazit 2–3 Sätze, **Reflexion selbst schreiben, ohne KI**, 2–4 Erweiterungsideen auswählen | **Team** |
| 10 Quellenverzeichnis | Keypad- und Buzzer-Quelle (Händlerseite), Library-Versionen (Library Manager → „Installiert“), eigene Tutorials/Videos. Slicer und Drucker sind drin ([25], [26]). Format IEEE ist umgestellt (10.11.) | Team sammelt, Claude formatiert |
| alle Kapitel | Quellen **im Text zitieren** mit [n], z. B. bei Bauteilen (Datenblätter), Codeabschnitten (Bibliotheken, `tone()`, `PROGMEM`) und Herausforderungen | Claude |

### Anhang

**Entfällt** (24.11.2026). Die Vorgabe verlangt nur Kapitel 1–10, und mit
Anhang wäre die Doku über 15 Seiten gekommen. Kosten und Zeitaufwand stehen
als offene Stelle in Kapitel 9.1, der KI-Einsatz kurz in Kapitel 9.3.

### Doku als Word-Dokument

- [x] **(Claude)** Startfassung `Projektdokumentation_GAS.docx` erzeugt
      (24.11.2026, Schritt 31):
  - Stil „technisch“: Calibri, Blau als Akzentfarbe, Kopfzeile, farbige
    Tabellenköpfe, Codekästen. Keine Gedankenstriche, Texte ohne KI-Floskeln
  - Deckblatt, Inhaltsverzeichnis, Kapitel 1–10 in der Reihenfolge der
    Vorgabe, **14 Seiten** (Ziel ca. 10, höchstens 15), kein Anhang
  - Zustandsdiagramm neu gezeichnet, Schaltplan, Fotos vom Aufbau
  - offene Stellen gelb markiert: Nachnamen, Lehrkraft, Schule, 8.1 (wie
    der SH1106 erkannt wurde), 8.6 (eigene Erfahrungen), 9.1 (Soll/Ist,
    Kosten), 9.2 (Reflexion, **ohne KI**), 9.3 (Prüfen des Codes), 9.4
    (Ideen auswählen), 10 (fehlende Quellen)
  - ohne Prompts
- [x] **(Team)** Ablage → **nur bei uns** (und später bei der Lehrkraft),
      nicht im Repository
- [ ] **(Team)** Im Word-Dokument weiterschreiben. Was ihr dort ändert, muss
      nicht zurück ins Wiki, außer es ist technisch falsch.
- [ ] **(Team)** Probefassung durchblättern: Seitenumbrüche, Lesbarkeit der
      Diagramme, Umfang. Rückmeldung an Claude.

### Außerhalb der Doku

- [ ] **(Team)** `Teile.xlsx`: 9-V-Batterie, Clip, Mini-Breadboard SYB-170
      ergänzen, Preise passend zur Kostenseite
- [ ] **(Claude)** PDF-Anleitung `Anleitung/Mini Security System Manual.pdf`
      aus `MDs/anleitung.md` neu erzeugen (Abschnitt Stromversorgung fehlt)
- [ ] **(Team)** Social Preview neu hochladen (Settings → General → Social
      preview, Datei `docs/social-preview.png`)

## Phase 4 · Präsentation neu bauen (Fr 20.11. – Di 24.11.)

Inhalte werden aus der Doku übernommen. Fotos und Messwerte, die bis zum 22.11.
noch dazukommen, werden zuletzt eingesetzt.

### Rahmen

- Insgesamt **mindestens 20 Minuten** (10 pro Person), Ziel 21–23 Minuten mit Demo. Jeder
  hat einen **erkennbar eigenen Teil** (je etwa die Hälfte).
- Ablauf nach Vorgabe: Idee → Aufbau und Code → Herausforderungen → Fazit →
  Live-Demo
- **Jeder muss den ganzen Code erklären können**, nicht nur seinen Teil. Das
  wird in der Präsentation geprüft.
- **Format: HTML**, als **eine einzige Datei**, die ohne Internet läuft
  (Schriften, Bilder und Skripte eingebettet). Quelle in `praesentation/`,
  die fertige Datei wird abgegeben und liegt ebenfalls im Repository.
- Präsentiert wird auf Jans Notebook. 3D und Motion Graphics laufen dort
  flüssig und sind deshalb erlaubt. Gebaut wird komplett neu, nach dem Ablauf
  unten.
- Trotzdem: Das echte Gerät ist der Höhepunkt, nicht die Effekte. Jede Folie
  muss auch ohne Animation verständlich sein.

### Vorschlag für den Ablauf (≈ 22 min + Fragen)

Person A ist **Jan**, Person B ist **Hugo** (festgelegt am 24.11.2026). So ist
es auch in der Präsentation umgesetzt, oben rechts auf jeder Folie steht, wer
spricht.

| # | Teil | Inhalt | Doku | Min | Wer |
|---|---|---|---|---:|---|
| 1 | Einstieg | Problem und Idee, Ziel in einem Satz, Muss-/Kann-Anforderungen | Kap. 2 | 2 | Person A |
| 2 | So funktioniert's | Zustände aus Anwendersicht: Herz, Ausgangsverzögerung, Totenkopf, Alarm, Admin | Kap. 3 | 2 | Person A |
| 3 | Bauteile und Aufbau | Bauteile, Schaltplan, Pin-Zuordnung (I²C, SPI), Foto vom Aufbau, Gehäuse, Batterie an VIN | Kap. 4, 5 | 4 | Person B |
| 4 | Code I | Zustandsautomat, nicht-blockierende Töne mit `millis()` | Kap. 7 | 3 | Person A |
| 5 | Code II | Keypad selbst scannen statt Library, RFID mit EEPROM und Admin-Menü, RFID-Polling alle 200 ms | Kap. 7 | 3 | Person B |
| 6 | Herausforderungen | knapper SRAM (Pixelmüll, Neustarts), `SPI.begin()` und der Buzzer an D10, RC522 nur 3,3 V, Bugfix Alarm, Gehäuse und Druck | Kap. 8 | 4 | beide, je die Hälfte |
| 7 | Fazit und Ausblick | Soll/Ist, was wir gelernt haben, Erweiterungen, kurz: wie wir KI genutzt haben | Kap. 9 | 1,5 | Person B |
| 8 | Live-Demo | nach Demo-Drehbuch unten | — | 2,5 | A bedient, B erklärt |
| 9 | Fragen | | | | beide |

Jede Folie bekommt in der Ecke die Kapitelnummer aus der Doku, das ist der
sichtbare rote Faden.

### Demo-Drehbuch

1. Gerät läuft, Herz auf dem Display (UNSCHARF)
2. Karte auflegen → OK-Ton, 10 s Ausgangsverzögerung → Totenkopf (SCHARF)
3. Hand vor den Bewegungsmelder → Sirene, Totenkopf blinkt (ALARM)
4. Falsche PIN eingeben → Sirene läuft weiter, Restzeit springt auf 30 s zurück
5. Richtige PIN + `#` → Herz (UNSCHARF)
6. Optional, wenn Zeit ist: `A` + Admin-PIN, neue Karte anlernen

**Plan B**, falls die Hardware streikt: Videos vom Handy zeigen, danach das
3D-Modell im Browser (https://bbz-aifs51.github.io/LF7-Projekt_GAS/) — dort läuft
dieselbe Logik.

### Aufgaben

- [x] **(Team)** Aufteilung festlegen → Person A = Jan, Person B = Hugo
- [x] **(Claude)** Präsentation nach dem Ablauf oben als HTML gebaut
      (24.11.2026, Schritt 32): [`praesentation/Praesentation_GAS.html`](../praesentation/Praesentation_GAS.html),
      34 Folien, Zielzeiten in den Notizen zusammen etwa 23 Minuten (Jan 10,
      Hugo gut 10, Demo 2,5). Inhalte aus dem Wiki (die
      Word-Datei kam nicht mit an), Kapitelnummer oben links, Sprecher oben
      rechts. 3D-Modell des Geräts auf jeder Folie, baut sich bei den
      Bauteilen auf und schließt sich beim Gehäuse. Steuerung mit Pfeiltasten
      oder Presenter, <kbd>F</kbd> Vollbild, <kbd>N</kbd> Notizen mit
      Stoppuhr, <kbd>O</kbd> Übersicht, <kbd>M</kbd> Animationen aus.
      Bedienung: [`praesentation/README.md`](../praesentation/README.md)
- [x] **(Claude)** Folien auf Stichpunkte umgestellt, Schrift vergrößert,
      Details in die Sprechernotizen verschoben, Selbstkritik (24.11.2026,
      Schritt 33)
- [x] **(Claude)** Vortragsversion `praesentation/Praesentation_GAS_Vortrag.html`
      mit ausführlichen Sprechernotizen (Code Zeile für Zeile erklärt) und
      Referentenansicht im zweiten Fenster wie bei PowerPoint (Taste
      <kbd>P</kbd>). Die Abgabe-Datei `Praesentation_GAS.html` hat keine
      Notizen (24.11.2026, Schritt 34)
- [ ] **(Team)** Folien gegen das Word-Dokument prüfen: Stimmen Reihenfolge,
      Zahlen und Begriffe? Wo die Doku etwas anders sagt, Folie anpassen
      (Texte in `praesentation/src/index.html`, danach
      `node praesentation/build.mjs`) oder Claude Bescheid geben
- [ ] **(Team)** Folien durchgehen, in eigenen Worten Stichpunkte für die
      Sprechernotizen schreiben
- [ ] **(Team)** Präsentation auf Jans Notebook **am Beamer im Raum**
      testen: Anschluss (HDMI/Adapter), Auflösung, Vollbild, läuft sie offline
- [ ] **(Team)** Eigene Stellen auf den Folien füllen: Wie ihr den SH1106
      erkannt habt (Folie 18), eigene Erfahrungen beim Bauen (Folie 23), euer
      Fazit (Folie 24) und was ihr mitnehmt (Folie 25), jeweils ein oder zwei
      Sätze. In den
      Notizen (<kbd>N</kbd>) ist jeweils markiert, wo das hingehört
- [ ] **(Team)** HTML-Datei abgeben, **Abgabe bis Di 24.11.**

## Phase 5 · Proben und Vortrag (25.11. – ab 01.12.)

- [ ] **(Team)** Mindestens zwei komplette Durchläufe mit Stoppuhr (Ziel 21–23 min, nie unter 20).
      Erster Testlauf dauerte rund 15 Minuten zu lang, daraufhin am
      08.12.2026 auf 28 Folien gekürzt (Schritt 42), Zielzeit jetzt etwa
      21,5 Minuten
- [ ] **(Team)** Code-Folien mit den Sprechernotizen lernen (Abschnitte
      „So erklärt ihr es“ und „Zeile für Zeile“). In der Präsentation frei
      erklären, nicht ablesen: Die Lehrkraft prüft, ob jeder den Code versteht
- [ ] **(Team)** Gegenseitig abfragen: Jeder erklärt die Codeabschnitte des
      anderen. Typische Fragen üben:
  - Warum keine Keypad-Library? (SRAM, ~120 Byte, Neustarts)
  - Warum `millis()` statt `delay()`?
  - Warum hängt der Bewegungsmelder an A2 und nicht mehr an D11?
  - Warum läuft der RC522 an 3,3 V, und warum funktioniert SPI trotzdem mit 5-V-Logik?
  - Wo sind die Karten gespeichert, und was passiert nach einem Neu-Hochladen?
  - Was hat die KI gemacht, was habt ihr selbst gemacht und geprüft?
- [ ] **(Team)** Packliste am Vortag:
  - [ ] Stromversorgung: Gerät über **USB** am Notebook oder an einer
        Powerbank (keine 9-V-Batterie vorhanden). Kabel lang genug, dass
        man das Bedienteil hochhalten kann
  - [ ] RFID-Karten (mindestens eine angelernt, eine unbekannte für die Demo)
  - [ ] PIN und Admin-PIN auf einem Zettel
  - [ ] USB-Kabel (Typ B) und Laptop mit Arduino IDE, falls neu geladen werden muss
  - [ ] Präsentation als HTML-Datei auf USB-Stick (zusätzlich zum Notebook)
  - [ ] Netzteil fürs Notebook, HDMI-Kabel bzw. Adapter
  - [ ] Energiesparmodus und Benachrichtigungen am Notebook aus
  - [ ] Videos auf dem Handy, Handy geladen

## Phase 6 · Feedback einarbeiten und abgeben (02.12. – Di 15.12.)

- [ ] **(Team)** Fragen und Hinweise aus der Präsentation notieren
- [ ] **(Team + Claude)** Hinweise in die Doku einarbeiten (z. B. Fragen, die
      sie noch nicht beantwortet hat)
- [ ] **(Team)** Zeitplan und Meilensteine auf den tatsächlichen Stand bringen
      (Präsentation gehalten am ✏️)
- [ ] **(Team + Claude)** Endkontrolle:
  - [ ] keine gelb markierten offenen Stellen mehr im Word-Dokument,
        Inhaltsverzeichnis aktualisiert
  - [ ] alle Bilder im Wiki laden, alle Links funktionieren
  - [ ] Pins, Zeiten und Zahlen sind überall gleich (Firmware, Wiki, README,
        3D-Modell, Präsentation)
  - [ ] keine Prompts in der Doku und im Wiki (Vorgabe)
  - [ ] Rechtschreibung
- [ ] **(Team)** Word-Dokument als PDF exportieren (Datei → Exportieren →
      PDF), Name `Projektdokumentation_GAS.pdf`, und das PDF ein letztes Mal
      komplett durchlesen
- [ ] **(Team)** Alles nach `main` mergen, dann Tag `v1.0` auf den
      Endstand setzen bzw. neu setzen (falls nach dem Code-Freeze noch etwas
      geändert wurde)
- [ ] **(Team)** Link schicken, am besten direkt auf den Tag:
      `https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/tree/v1.0`. Vorher in
      einem privaten Browserfenster (nicht angemeldet) prüfen, dass Code und
      Präsentation zu sehen sind und sich öffnen lassen.
- [ ] **(Team)** Das PDF der Doku zusammen mit dem Link an die Lehrkraft geben
- [ ] **(Team)** **Abgabe bis Di 15.12.2026**

---

## Abgabepaket (Endstand)

Abgegeben werden der Link aufs öffentliche Repository (Stand Tag `v1.0`) und
das PDF der Doku:

| Teil | Wo im Repository | Form |
|---|---|---|
| **Projektdokumentation** (Kap. 1–10, max. 15 Seiten) | wird direkt an die Lehrkraft gegeben | PDF, aus dem Word-Dokument exportiert |
| **Sourcecode** | `Code/` | eigene `.ino`-Dateien, in der Doku nur verlinkt |
| **Präsentation** | `praesentation/` | eine HTML-Datei, offline lauffähig (schon am 24.11. abgegeben) |
| Ergänzend | `Schaltplan/`, `Gehaeuse/`, `Anleitung/`, `docs/viewer/` (3D-Modell), `Teile.xlsx`, `wiki/` (Projekt-Wiki), `MDs/entwicklungsverlauf.md` (Arbeitsprotokoll, nicht in der Doku) | im Repository |

## Was bewusst nicht mehr passiert

Schulprojekt, die Zeit ist knapp:

- keine neuen Funktionen in der Firmware nach dem Code-Freeze
- kein Neudruck des Gehäuses, außer etwas passt gar nicht
- die Erweiterungsideen landen in Kapitel 9 als Ausblick, nicht im Code
