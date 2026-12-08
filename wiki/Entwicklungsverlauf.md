<!-- Diese Seite wird automatisch aus dem Ordner wiki/ im Repository erzeugt. Änderungen im Wiki-Editor werden beim nächsten Abgleich überschrieben. Bearbeiten: https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/tree/main/wiki -->
# 🧭 Entwicklungsverlauf

Die Firmware, das 3D-Modell und das Gehäuse sind Schritt für Schritt entstanden,
mit dem KI-Assistenten **Claude Code** als Hilfsmittel (siehe
[KI-Einsatz](KI-Einsatz)). Diese Seite zeigt den Verlauf als Zeitleiste: pro
Arbeitsschritt, was wir erreichen wollten oder welches Problem auftrat, und was
dabei herauskam.

> [!TIP]
> Das ausführliche Arbeitsprotokoll liegt im Repository unter
> [MDs/entwicklungsverlauf.md](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md).
> Unter jeder Karte führt ein Link direkt zum passenden Eintrag.

| **42** | **13** | **5** | **2** |
|:---:|:---:|:---:|:---:|
| Arbeitsschritte | Sitzungen | Fehler gefunden und behoben | Anregungen der Lehrkraft umgesetzt |

## Überblick

### Zeitleiste

```mermaid
timeline
    title Projekt GAS – Arbeitsschritte nach Sitzung
    section Firmware
        ab 08.09. : S1 Komplette Firmware
                  : S2 Display zeigt Pixelmüll
                  : S3 Dokumentation
                  : S4 Neustarts und Speicher
                  : S5 RFID-Begriffe erklärt
                  : S6 Admin-Menü für Karten
        22.09. : S7 RFID-Reset
    section Darstellung und Gehäuse
        23.09. : S8 README und 3D-Modell
               : S9 Alles auf Englisch
               : S10 Gehäuse-Entwurf
        29.09. : S11 Sensor-Keil 30 Grad
               : S12 Sensor-Keil 60 Grad
        30.09. : S13 Gehäuse im 3D-Modell
               : S14 Banner mit Gehäuse
               : S15 Holo-Look
    section Feinschliff
        06.10. : S16 Bugfix Alarm
               : S17 Projekt-Wiki
               : S18 Doku nach Vorgaben
               : S19 Wiki automatisch
    section Einbau
        28.10. : S20 Batterie an VIN, Mini-Breadboard
        03.11. : S21 Stabilere Sensor-Zapfen
               : S22 Schaltplan mit VIN
    section Abschluss
        10.11. : S23 Abschlussplan
               : S24 Fotos, Quellen nach IEEE
               : S25 Aufräumen, Wiki gekürzt
        17.11. : S26 Fotos vom echten Aufbau
               : S27 Tests bestanden
               : S28 Alarm verlängern
               : S29 Beispiel-PINs im Code
        24.11. : S30 Platte und Batterie gestrichen
               : S31 Projektdokumentation
               : S32 Präsentation
               : S33 Nur Stichpunkte
               : S34 Vortragsversion
               : S35 Stoppuhr-Fix
        01.12. : S36 Neue Farben
               : S37 Drei Farbvarianten
               : S38 Druckstruktur im 3D-Modell
               : S39 Varianten Storm und Glacier
               : S40 Storm gewählt, Feinschliff
        08.12. : S41 Code-Folien mit Vergleichen
               : S42 Präsentation gekürzt
```

### Wie die Schritte aufeinander aufbauen

Kaum ein Schritt steht für sich. Meist hat ein Ergebnis die nächste Frage
ausgelöst: ein Fehler beim Testen, eine Anregung der Lehrkraft oder eine neue
Idee.

```mermaid
flowchart LR
    P1["💻 S1<br/>Firmware"]
    P2["🐞 S2<br/>Pixelmüll"]
    P3["📝 S3<br/>Protokoll"]
    P4["🐞 S4<br/>Neustarts"]
    P5["💡 S5<br/>RFID-Begriffe"]
    P6["💻 S6<br/>Admin-Menü"]
    P7["💻 S7<br/>RFID-Reset"]
    P8["🎨 S8<br/>README + 3D"]
    P9["🎨 S9<br/>Englisch"]
    P10["📦 S10<br/>Gehäuse"]
    P11["📦 S11<br/>Keil 30°"]
    P12["📦 S12<br/>Keil 60°"]
    P13["🎨 S13<br/>Gehäuse im 3D"]
    P14["🎨 S14<br/>Banner"]
    P15["🎨 S15<br/>Holo-Look"]
    P16["🐞 S16<br/>Bugfix Alarm"]
    P17["📝 S17<br/>Wiki"]
    P18["📝 S18<br/>Vorgaben"]
    P19["📝 S19<br/>Wiki-Workflow"]
    P20["📦 S20<br/>Batterie an VIN"]
    P21["🐞 S21<br/>Sensor-Zapfen"]
    P22["📝 S22<br/>Schaltplan VIN"]
    P23["📝 S23<br/>Abschlussplan"]
    P24["📝 S24<br/>Fotos, Quellen"]
    P25["📝 S25<br/>Aufräumen"]
    P26["📝 S26<br/>Fotos"]
    P27["📝 S27<br/>Tests"]
    P28["💻 S28<br/>Alarm verlängern"]
    P29["📝 S29<br/>Beispiel-PINs"]
    P30["📝 S30<br/>ohne Platte"]
    P31["📝 S31<br/>Doku in Word"]
    P32["🎨 S32<br/>Präsentation"]
    P33["🎨 S33<br/>Stichpunkte"]
    P34["🎨 S34<br/>Vortragsversion"]
    P35["🐞 S35<br/>Stoppuhr"]
    P36["🎨 S36<br/>Farben"]
    P37["🎨 S37<br/>Farbvarianten"]
    P38["🎨 S38<br/>Druckstruktur"]
    P39["🎨 S39<br/>60/30/10"]
    P40["🎨 S40<br/>Storm"]
    P41["🎨 S41<br/>Vergleiche"]
    P42["🎨 S42<br/>Kürzer"]

    P1 -- "Test am Gerät" --> P2 -- "zu wenig SRAM" --> P4
    P1 -. "Lehrkraft" .-> P5 --> P6
    P6 -. "Lehrkraft" .-> P7
    P1 -- "Test am Gerät" --> P16
    P8 --> P9
    P8 --> P13
    P10 --> P11 --> P12 --> P13
    P12 -- "gedruckt" --> P20
    P12 -- "Test am Druck" --> P21
    P20 --> P22
    P13 --> P14 --> P15
    P3 --> P17
    P17 -. "Lehrkraft" .-> P18
    P18 --> P19
    P18 -. "Termine" .-> P23
    P23 --> P24 --> P25 --> P26 --> P27
    P16 --> P28
    P27 -- "Test am Gerät" --> P28 --> P29
    P27 --> P30 --> P31 --> P32 --> P33 --> P34
    P34 -- "Test am Notebook" --> P35
    P34 --> P36 -- "wirkte generisch" --> P37 --> P38
    P37 --> P39 --> P40
    P33 -- "zu tiefgründig" --> P41
    P41 -- "Testlauf zu lang" --> P42
    P13 --> P32

    classDef fw fill:#d0e7ff,stroke:#0969da,color:#0a3069
    classDef bug fill:#ffd8d3,stroke:#cf222e,color:#82071e
    classDef info fill:#fff1c2,stroke:#9a6700,color:#4d2d00
    classDef vis fill:#ead9ff,stroke:#8250df,color:#3e1f79
    classDef box fill:#d2f4dc,stroke:#1a7f37,color:#044f1e
    classDef doc fill:#e6e9ed,stroke:#59636e,color:#1f2328
    class P1,P6,P7,P28 fw
    class P2,P4,P16,P21,P35 bug
    class P5 info
    class P8,P9,P13,P14,P15,P32,P33,P34,P36,P37,P38,P39,P40,P41,P42 vis
    class P10,P11,P12,P20 box
    class P3,P17,P18,P19,P22,P23,P24,P25,P26,P27,P29,P30,P31 doc
```

<sub>Durchgezogene Pfeile: Ergebnis führt direkt zum nächsten Schritt · gestrichelt: Anregung der Lehrkraft</sub>

### Themenbereiche

<table>
<tr>
<td width="55%">

| | Bereich | Schritte |
|:---:|---|---|
| 💻 | Firmware-Funktionen | 1, 6, 7, 28 |
| 🐞 | Fehlerbehebung | 2, 4, 16, 21, 35 |
| 💡 | Erklärung / Wissen | 5 |
| 🎨 | Darstellung (README, 3D-Modell, Grafiken, Präsentation) | 8, 9, 13, 14, 15, 32, 33, 34, 36, 37, 38, 39, 40, 41, 42 |
| 📦 | Gehäuse | 10, 11, 12, 20 |
| 📝 | Dokumentation | 3, 17, 18, 19, 22, 23, 24, 25, 26, 27, 29, 30, 31 |

</td>
<td width="45%">

```mermaid
pie
    "Firmware" : 4
    "Fehlerbehebung" : 5
    "Erklärung" : 1
    "Darstellung" : 15
    "Gehäuse" : 4
    "Dokumentation" : 13
```

</td>
</tr>
</table>

---

## 📆 Ab 08.09.2026 · Die Firmware entsteht

<sub>Die Schritte 1–6 sind im Protokoll nicht einzeln datiert. Sie liegen zwischen der ersten Sitzung am 08.09. und dem 22.09.</sub>

### 💻 Schritt 1 — Auftrag: komplette Firmware

**Wir wollten:** die komplette Firmware für unser Mini-Sicherheitssystem, mit PIN, Totenkopf und Herz, Tönen und 30-Sekunden-Alarm.

**Ergebnis**
- Zustandsautomat: Unscharf → Ausgangsverzögerung → Scharf → Alarm
- PIN-Eingabe mit `*`-Maske, Bestätigung mit <kbd>#</kbd>, Löschen mit <kbd>*</kbd>
- Nicht blockierende Töne: heller Doppelton, rauer Fehlerton, Sirenen-Sweep 30 s
- **Von der KI ergänzt:** 10 s Ausgangsverzögerung, damit man sich beim Verlassen des Raums nicht selbst auslöst

> [!WARNING]
> **Offen:** Der Sketch konnte von der KI nicht kompiliert werden. Bauen und Testen in der Arduino IDE lag bei uns.

<sub>📄 [`alarm_system.ino`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/Code/alarm_system/alarm_system.ino) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#1-prompt--auftrag-komplette-firmware)</sub>

### 🐞 Schritt 2 — Display zeigt Pixelmüll

**Problem:** Das Display zeigt weder Herz noch Totenkopf, nur der Sekunden-Countdown ist zu erahnen.

**Ergebnis**
- **Ursache:** zu wenig Arbeitsspeicher. Der Uno hat 2048 Byte, das Display belegt allein 1024. Der Stack lief in den Display-Puffer.
- Neuer isolierter Test [`display_test.ino`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/Code/display_test/display_test.ino), der den freien SRAM ausgibt
- Firmware sparsamer: alle Texte mit `F()` im Flash, kein `snprintf`, keine Textpuffer

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#2-prompt--display-zeigt-pixelmüll)</sub>

### 📝 Schritt 3 — Dokumentation

**Wir wollten:** alle Arbeitsschritte und Ergebnisse als Protokoll festhalten.

**Ergebnis**
- Das Protokoll [`entwicklungsverlauf.md`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md). Es wird seitdem bei jeder Änderung fortgeschrieben und ist die Grundlage dieser Seite.

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#3-prompt--dokumentation)</sub>

### 🐞 Schritt 4 — Neustarts beim Scharfschalten, Text soll weg

**Problem:** Nach einmal Scharf- und Unscharfschalten wird die richtige PIN als falsch erkannt. Außerdem soll das Display nur Symbole zeigen, und der Countdown ist abgeschnitten.

**Ergebnis**
- **Diagnose aus unserem Log:** Die Zeile bricht mitten im Wort ab, danach erscheint wieder der Startbildschirm. Der Arduino startet also neu, weil nur 205 Byte SRAM frei sind.
- Keypad-Library entfernt, die Tastenmatrix wird selbst gescannt (spart ~120 Byte)
- Display zeigt nur noch Symbole. Der Countdown ragte unten über den Rand und sitzt jetzt höher.

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#4-prompt--resets-beim-scharfschalten-text-soll-weg)</sub>

### 💡 Schritt 5 — Kollisionserkennung und Rechtevergabe bei RFID

**Frage:** Was meint unsere Lehrerin mit „Kollisionserkennung“ und „Rechtevergabe“ bei RFID?

**Ergebnis**

| Begriff | Ebene | Bei uns |
|---|---|---|
| **Kollisionserkennung** | Protokoll (ISO 14443A): Liegen mehrere Karten im Feld, fragt der Leser die UID Bit für Bit ab, bis genau eine Karte übrig bleibt | erledigt die MFRC522-Library, `PICC_HaltA()` schickt die gelesene Karte schlafen |
| **Rechtevergabe** | Anwendung: Wer darf was? | damals nur eine feste Liste erlaubter Karten im Code |

Bewusst nur erklärt, nicht umgesetzt. Die Umsetzung folgte in Schritt 6.

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#5-prompt--kollisionserkennung-und-rechtevergabe-bei-rfid)</sub>

### 💻 Schritt 6 — Rechtevergabe umsetzen: Karten außerhalb des Codes verwalten

**Wir wollten:** Karten hinzufügen und sperren können, ohne den Code zu ändern. Erst planen, dann umsetzen.

**Ergebnis**
- 💬 **Rückfrage der KI** zur Bedienung. Unsere Entscheidung: nur über Keypad und Display (kein PC), Löschen statt Sperrliste
- Karten liegen im **EEPROM** und überstehen ein neues Hochladen, maximal 8 Karten
- **Admin-Menü:** <kbd>A</kbd> + Admin-PIN, dann <kbd>1</kbd> Karte anlernen (einfach auflegen) und <kbd>2</kbd> Liste durchblättern / mit <kbd>D</kbd> löschen
- Eine falsche Admin-PIN zählt als Fehlversuch (Schutz gegen Durchprobieren)

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#6-prompt--rechtevergabe-umsetzen-uids-außerhalb-des-codes-verwalten)</sub>

---

## 📆 22.09.2026 · RFID-Reset

### 💻 Schritt 7 — RFID-Reset

**Anlass:** Die Lehrerin hat bei einer anderen Gruppe angemerkt, dass sich das RFID-Modul aufhängen kann.

**Ergebnis**
- 💬 **Rückfrage der KI:** manuell, automatisch oder gar nicht? Unsere Entscheidung: nur manuell
- Taste <kbd>B</kbd> im Zustand Unscharf startet den Leser neu und prüft danach, ob er wieder antwortet (OK- oder Fehlerton)
- Reine Software-Lösung, die Reset-Leitung war schon verdrahtet

> [!WARNING]
> **Offen:** am echten Aufbau testen, ob <kbd>B</kbd> einen hängenden Leser wirklich wiederbelebt.

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#7-prompt--rfid-reset-22092026)</sub>

---

## 📆 23.09.2026 · README, 3D-Modell und Gehäuse

### 🎨 Schritt 8 — 3D-Animationen und neue README

**Anlass:** Das Repository einer befreundeten Gruppe ([LF7-MiniCasino](https://github.com/BBZ-AIFS51/LF7-MiniCasino)) hatte animierte 3D-Grafiken. So etwas wollten wir auch.

**Ergebnis**
- Drei animierte SVG-Grafiken für die README: Banner, Zustandsautomat, Verdrahtung
- **Interaktives 3D-Modell** im Browser (three.js). Die Firmware-Logik ist nach JavaScript übertragen, Tasten, Karten und Bewegungsmelder sind anklickbar.
- Veröffentlichung über GitHub Pages, README komplett neu

<p align="center"><img src="https://raw.githubusercontent.com/BBZ-AIFS51/LF7-Projekt_GAS/main/docs/how-it-works.svg" alt="Animierter Zustandsautomat aus der README" width="85%"></p>

<sub>▶ [3D-Modell öffnen](https://bbz-aifs51.github.io/LF7-Projekt_GAS/) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#8-prompt--3d-animationen-und-neue-readme-23092026)</sub>

### 🎨 Schritt 9 — README, Grafiken und 3D-Modell auf Englisch

**Wir wollten:** README und 3D-Modell auf Englisch, damit das Repository auch international verständlich ist.

**Ergebnis**
- README, alle drei SVG-Grafiken und die komplette Oberfläche des 3D-Modells übersetzt
- Die deutschen Dokumente bleiben deutsch und sind in der README als „(German)“ markiert

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#9-prompt--readme-grafiken-und-viewer-auf-englisch-23092026)</sub>

### 📦 Schritt 10 — Gehäuse für den 3D-Druck

**Wir wollten:** ein Gehäuse für den 3D-Druck, ohne Vorerfahrung. Der Bewegungsmelder muss auf der anderen Seite der Tür sitzen, damit er nicht schon beim Entsperren auslöst.

**Ergebnis**
- **Zwei Gehäuse, ein Kabel:** Bedienteil außen (90 × 176 × 45 mm), Sensorteil innen. Der Bewegungsmelder sieht nicht durch die Wand.
- Parametrisches OpenSCAD-Modell, alle Maße als Variablen
- Druckteile ohne Stützstrukturen, dazu eine Einsteiger-Anleitung: Nachmessen, Slicen, Einkaufsliste, Zusammenbau

> [!WARNING]
> **Offen:** Die Modulmaße stammen aus Datenblättern und sind nicht nachgemessen. Gedruckt ist noch nichts.

<sub>📄 [`gehaeuse.md`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/gehaeuse.md) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#10-prompt--gehäuse-für-den-3d-druck-23092026)</sub>

---

## 📆 29.09.2026 · Der Sensor dreht sich zur Tür

### 📦 Schritt 11 — Sensor schräg zur Tür

**Wir wollten:** Der Sensor soll leicht angewinkelt sitzen und den ganzen Eingang abdecken.

**Ergebnis**
- Neues Druckteil: **Keil mit 30°**, auf den das Sensorteil geschraubt wird
- Montageskizze angepasst, das Türscharnier liegt jetzt auf der anderen Seite (sonst stünde die offene Tür im Sichtfeld)

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#11-prompt--sensor-schräg-zur-tür-29092026)</sub>

### 📦 Schritt 12 — Sensor noch stärker zur Tür

**Wir wollten:** noch mehr Abdeckung der Tür. Der Erfassungsbereich soll sich stark mit der Wand überschneiden.

**Ergebnis**
- Keil von 30° auf **60°**. Die türseitige Kante des Erfassungsbereichs läuft jetzt ca. 25° in die Wand hinein.

<table>
  <tr>
    <td align="center" width="50%"><img src="https://raw.githubusercontent.com/BBZ-AIFS51/LF7-Projekt_GAS/main/Gehaeuse/bilder/montage.svg" alt="Montage von oben mit Erfassungsbereich"><br><sub>Draufsicht: Erfassungsbereich</sub></td>
    <td align="center" width="50%"><img src="https://raw.githubusercontent.com/BBZ-AIFS51/LF7-Projekt_GAS/main/Gehaeuse/bilder/sensor.png" alt="Sensorteil auf dem 60-Grad-Keil"><br><sub>Sensorteil auf dem 60°-Keil</sub></td>
  </tr>
</table>

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#12-prompt--sensor-noch-stärker-zur-tür-29092026)</sub>

---

## 📆 30.09.2026 · Das Gehäuse kommt ins 3D-Modell

### 🎨 Schritt 13 — Vorschaubilder, Gehäuse im 3D-Modell, Social Preview

**Wir wollten:** schönere Vorschaubilder, das Gehäuse im 3D-Modell (durchsichtig oder umschaltbar) und ein Vorschaubild für GitHub.

**Ergebnis**
- Neuer Tab **Enclosure** im 3D-Modell, gebaut aus den echten STL-Dateien. Das Gehäuse lässt sich massiv, durchsichtig oder ausgeblendet zeigen und aufklappen.
- Alle Gehäusebilder neu gerendert, dazu ein neues Bild der Druckplatte
- Social Preview im GitHub-Format (1280 × 640 px)

<sub>▶ [Enclosure-Tab öffnen](https://bbz-aifs51.github.io/LF7-Projekt_GAS/#enclosure) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#13-prompt--vorschaubilder-gehäuse-im-3d-viewer-social-preview-30092026)</sub>

### 🎨 Schritt 14 — Banner und Social Preview mit Gehäuse

**Wir wollten:** Auch Banner und Social Preview sollen das Gerät im Gehäuse zeigen.

**Ergebnis**
- Das Banner zeigt das Bedienteil im Gehäuse und daneben das Sensorteil auf dem Keil, die Animation läuft wie vorher
- Social Preview mit massivem Gehäuse

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#14-prompt--banner-und-social-preview-mit-gehäuse-30092026)</sub>

### 🎨 Schritt 15 — Holo-Look für Banner und Social Preview

**Wir wollten:** das Gehäuse durchsichtig zeigen, wie im X-ray-Modus des 3D-Modells.

**Ergebnis**
- Das Banner ist jetzt ein Render aus dem 3D-Modell mit durchsichtigem Gehäuse. Die Animation liegt als eigene Ebene passgenau darüber.
- Das Banner wird per Skript erzeugt (`node tools/render.mjs banner`)

<p align="center"><img src="https://raw.githubusercontent.com/BBZ-AIFS51/LF7-Projekt_GAS/main/docs/social-preview.png" alt="Social Preview im Holo-Look" width="70%"></p>

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#15-prompt--holo-look-für-banner-und-social-preview-30092026)</sub>

---

## 📆 06.10.2026 · Feinschliff und Wiki

### 🐞 Schritt 16 — Falsche Eingabe bricht den Alarm ab

**Problem:** Gibt man während des Alarms eine falsche PIN ein oder hält eine falsche Karte vor, kommt kurz der Fehlerton, danach ist die Sirene aus.

**Ergebnis**
- **Ursache:** Der Fehlerton hat die Sirene ersetzt. Nach seinem Ende war Stille, obwohl die Anlage noch im Alarm war.
- **Fix:** Während des Alarms werden falsche Eingaben ignoriert. Nur die richtige PIN oder eine bekannte Karte beendet ihn.
- Das 3D-Modell verhält sich gleich (Logik dort mitgezogen)

> [!WARNING]
> **Offen:** nicht kompiliert und nicht am Aufbau getestet.

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#16-prompt--falsche-eingabe-bricht-den-alarm-ab-06102026)</sub>

### 📝 Schritt 17 — Projekt-Wiki

**Wir wollten:** die Wiki-Seite des Repositorys sinnvoll nutzen: erst Vorschläge, dann ein Plan, dann die Umsetzung als saubere Projektdokumentation.

**Ergebnis**
- Dieses Wiki: 8 Seiten mit Seitenleiste und Fußzeile
- Diagramme direkt im Wiki (Mermaid): Zeitleiste, Gantt, Zustandsautomat, Systemüberblick
- Platzhalter (✏️ TODO) für alles, was nur das Team wissen kann: Team, Kosten, Fotos, Reflexion

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#17-prompt--projekt-wiki-06102026)</sub>

### 📝 Schritt 18 — Doku nach den Vorgaben der Lehrkraft

**Anlass:** Die Vorgaben für Projektdokumentation und Präsentation lagen vor: zehn feste Kapitel, und Prompts werden nicht in der Dokumentation abgedruckt.

**Ergebnis**
- Wiki nach den zehn Kapiteln umgebaut. Neu: Funktionsbeschreibung, Verwendete Bauteile, Aufbau und Schaltplan, Sourcecode, Wichtige Codeabschnitte, Herausforderungen, Quellenverzeichnis. Planung, Kosten und Verlauf stehen jetzt im Anhang.
- Prompts im Wortlaut aus dem Wiki entfernt, die Karten auf dieser Seite heißen jetzt „Schritt“
- Vorschlag, wie die gesamte Abgabe und die Präsentation aussehen können
- Nebenbei korrigiert: Am Uno ist neben D0/D1 auch A3 noch frei

> [!NOTE]
> **Geklärt am 10.11.2026:** Das Arbeitsprotokoll darf im Repository bleiben, kommt aber nicht in die Dokumentation.

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#18-prompt--projektdoku-nach-den-vorgaben-06102026)</sub>

### 📝 Schritt 19 — Wiki automatisch veröffentlichen

**Problem:** Die Wiki-Seiten mussten bisher als ZIP heruntergeladen und von Hand ins Wiki hochgeladen werden.

**Ergebnis**
- Die Wiki-Seiten liegen jetzt im Repository im Ordner [`wiki/`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/tree/main/wiki)
- Ein GitHub-Workflow überträgt den Ordner bei jedem Push nach `main` automatisch ins Wiki
- Bearbeitet wird nur noch in `wiki/`, Änderungen im Wiki-Editor werden überschrieben

<sub>⚙️ [`wiki.yml`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/.github/workflows/wiki.yml) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#19-prompt--wiki-automatisch-veröffentlichen-06102026)</sub>

---

## 📆 28.10.2026 · Das Gehäuse ist gedruckt

### 📦 Schritt 20 — Batterie an VIN und Mini-Breadboard

**Anlass:** Das Gehäuse ist gedruckt. Am Hohlstecker hätte die Batterie außen am Gehäuse gehangen, außerdem ist jetzt ein Mini-Breadboard (SYB-170) eingebaut.

**Ergebnis**
- Die **9-V-Batterie** liegt innen links neben dem Breadboard und speist den Uno über den Pin **VIN**. Die Öffnung für den Hohlstecker bleibt frei, die Druckteile ändern sich nicht.
- **Steckplan fürs Mini-Breadboard:** Spalte 13 = 5 V, Spalte 15 = GND, Spalte 17 (untere Hälfte) = 9 V zur VIN. Die Signale gehen weiter direkt an den Uno.
- 3D-Modell, Verdrahtungsgrafik, Gehäusebilder, Anleitung und Wiki angepasst
- Nebenbei: Im Projekt steht jetzt ausdrücklich, dass jeder Arbeitsschritt im Protokoll landet

<p align="center"><img src="https://raw.githubusercontent.com/BBZ-AIFS51/LF7-Projekt_GAS/main/Schaltplan/steckplan_gehaeuse.svg" alt="Steckplan des Mini-Breadboards im Bedienteil" width="85%"></p>

> [!WARNING]
> **Offen:** nicht am Aufbau getestet. VIN hat keinen Verpolungsschutz, also vor dem ersten Anstecken die Polung prüfen. Die PDF-Anleitung und der Cirkit-Schaltplan müssen noch nachgezogen werden.

<sub>📄 [`steckplan_gehaeuse.svg`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/Schaltplan/steckplan_gehaeuse.svg) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#20-prompt--batterie-an-vin-und-mini-breadboard-28102026)</sub>

---

## 📆 03.11.2026 · Nachbessern am Druck

### 🐞 Schritt 21 — Schraubzapfen am Sensorteil brechen ab

**Problem:** Die beiden Zapfen in der Sensor-Frontplatte, an die der Bewegungsmelder geschraubt wird, brechen schon bei kleinen Schrauben ab.

**Ergebnis**
- **Ursache:** Die Zapfen waren dünne, freistehende Röhrchen mit nur 1,2 mm Wand. Außerdem war das Schraubloch kürzer als die Schraube, sie lief auf Grund und hat den Zapfen auseinandergedrückt.
- **Fix:** Jeder Zapfen ist jetzt ein massiver Steg bis zum Rand des Deckels (nach innen ist wegen des Linsenrahmens kein Platz). Das Schraubloch ist tief genug für M2 × 6 mm.
- STL neu exportiert, 3D-Modell und Bild der Druckplatte aktualisiert

<p align="center"><img src="https://raw.githubusercontent.com/BBZ-AIFS51/LF7-Projekt_GAS/main/Gehaeuse/bilder/druckplatte.png" alt="Druckplatte mit der neuen Sensor-Frontplatte" width="85%"></p>

> [!NOTE]
> **Erledigt:** Die neue Frontplatte ist gedruckt und mit dem Sensor eingebaut (Stand 10.11.2026).

<sub>📄 [`sensor_front.stl`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/Gehaeuse/stl/sensor_front.stl) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#21-prompt--schraubzapfen-am-sensorteil-brechen-ab-03112026)</sub>

### 📝 Schritt 22 — Batterie im Schaltplan an VIN

**Anlass:** Seit Schritt 20 hängt die Batterie an VIN, der Schaltplan zeigte sie aber noch am Hohlstecker.

**Ergebnis**
- Im Schaltplan geht die Batterie jetzt mit **rot an VIN** und **schwarz an GND**, der Hohlstecker ist frei
- Der Export wurde direkt bearbeitet und das PNG daraus neu erzeugt, weil das Cirkit-Designer-Projekt nicht im Repository liegt
- Hinweis und TODO auf der Seite [Aufbau und Schaltplan](Aufbau-und-Schaltplan) entfernt

<p align="center"><img src="https://raw.githubusercontent.com/BBZ-AIFS51/LF7-Projekt_GAS/main/Schaltplan/SCHALTPLAN.png" alt="Schaltplan mit der Batterie an VIN" width="70%"></p>

> [!WARNING]
> **Offen:** Das Cirkit-Projekt selbst zeigt noch den alten Stand. Ein neuer Export von dort würde die Änderung überschreiben.

<sub>📄 [`SCHALTPLAN.svg`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/Schaltplan/SCHALTPLAN.svg) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#22-prompt--batterie-im-schaltplan-an-vin-03112026)</sub>

---

## 📆 10.11.2026 · Abschluss planen

### 📝 Schritt 23 — Abschlussplan

**Anlass:** Die Termine stehen fest: Abgabe der Präsentation am 24.11., Vorträge ab 01.12., Abgabe der Dokumentation am 15.12.2026.

**Ergebnis**
- Ein Plan für alles, was bis zur Abgabe noch fehlt, in sechs Phasen: klären, Gerät fertig und getestet, Code-Freeze, Doku fertig, Präsentation, Proben, Abschluss
- **Roter Faden:** Erst wird das Gerät fertig, dann die Doku, und erst daraus die Präsentation. Sie folgt denselben Kapiteln wie die Doku.
- Die Präsentation wird neu gebaut, als letzter großer Schritt.
- Für jede offene Stelle steht fest, ob das Team, die KI oder die Lehrkraft gefragt ist
- Abgabeform geklärt: Abgegeben wird der Link aufs öffentliche Repository, die Doku darin als PDF (aus diesem Wiki erzeugt), die Präsentation als HTML-Datei. Das Arbeitsprotokoll mit den Prompts bleibt im Repository, kommt aber nicht ins PDF. Abgabetermine im Wiki eingetragen.

> [!NOTE]
> **Geklärt in Schritt 24:** Präsentation am 01.12.2026 (Annahme), Zitierweise IEEE.
>
> **Geändert in Schritt 25:** Die Doku wird als Word-Dokument geschrieben und am Ende als PDF abgegeben, nicht mehr aus diesem Wiki erzeugt.

<sub>📄 [`abschlussplan.md`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/abschlussplan.md) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#23-prompt--abschlussplan-10112026)</sub>

### 📝 Schritt 24 — Fotos, Quellen nach IEEE, Stand des Gehäuses

**Anlass:** Die offenen Fragen aus dem Abschlussplan sind beantwortet (Termin, Dauer, Zitierweise), und das Gehäuse ist verkabelt und verschraubt.

**Ergebnis**
- Präsentation: insgesamt mindestens 15 Minuten, angenommener Termin 01.12.2026
- Das [Quellenverzeichnis](Quellenverzeichnis) folgt jetzt der Zitierweise **IEEE**, wie an Hochschulen üblich
- Neuer Ordner [`Fotos/`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/tree/main/Fotos) mit einer Liste der Fotos, die für die Dokumentation noch fehlen
- Die stabileren Schraubpunkte aus Schritt 21 stehen jetzt auch unter [Herausforderungen](Herausforderungen#schraubpunkte-am-sensordeckel-brechen-ab)

> [!WARNING]
> **Offen:** Fotos, der Test mit Batterie und die Montage auf der Holzplatte.

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#24-prompt--phase-0-abgeschlossen-fotos-quellen-nach-ieee-10112026)</sub>

### 📝 Schritt 25 — Aufräumen, Wiki als Projekt-Wiki

**Anlass:** Die Doku für die Abgabe wird als Word-Dokument geschrieben, nicht mehr aus dem Wiki erzeugt. Damit beginnt Phase 2 des Abschlussplans: Code-Freeze vorbereiten und das Repository aufräumen, weil es komplett abgegeben wird.

**Ergebnis**
- Fehlerton bleibt bei **2 s** (`ERROR_TONE_MS`), zwei Kommentare in der Firmware, die noch „3 s“ sagten, korrigiert
- Alte Sicherung `alarm_system.ino.bak` gelöscht, Gehäusebild `druckplatte.png` von 488 auf 159 kB verkleinert
- [`MDs/aufbau.md`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/aufbau.md) neu geschrieben: Bauteile, Pin-Belegung, Stromverteilung und Hinweise auf dem Stand des fertigen Geräts
- Wiki gekürzt: Die Seiten Team und Rollen, Zeitplan, Kosten, Fazit und Ausblick sowie Sourcecode sind raus, ebenso alle Platzhalter und die Kapitelnummern der Abgabe-Vorgabe. Die Konstanten aus „Sourcecode“ stehen jetzt unter [Wichtige Codeabschnitte](Wichtige-Codeabschnitte#einstellungen-im-code).
- README: Status des Gehäuses ergänzt, Beschreibung des Wikis angepasst

> [!WARNING]
> **Offen:** Fotos, Tests am Gerät, Montage auf der Holzplatte. Das Word-Dokument wird in Phase 3 angelegt.

<sub>📄 [`aufbau.md`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/aufbau.md) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#25-prompt--phase-2-aufräumen-wiki-gekürzt-word-statt-wiki-pdf-10112026)</sub>

## 📆 17.11.2026 · Fotos vom echten Aufbau

### 📝 Schritt 26 — Fotos vom echten Aufbau

**Anlass:** Das Gerät ist eingebaut und verkabelt, die Fotos für Dokumentation und Präsentation sind gemacht. Die Montage auf der Holzplatte muss warten, die Holzlatten fehlen noch.

**Ergebnis**
- Sieben Fotos im Ordner [`Fotos/`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/tree/main/Fotos): erster Aufbau auf dem Breadboard, Bedienteil offen und von vorne, Sensorteil offen, Druck und ein misslungener Druck
- Alle verkleinert und ohne Metadaten, weil das Repository öffentlich ist
- Eingebaut auf der Startseite, unter [Aufbau und Schaltplan](Aufbau-und-Schaltplan#der-echte-aufbau), [Projektphasen](Projektphasen#5--gehäuse) und [Herausforderungen](Herausforderungen#schraubpunkte-am-sensordeckel-brechen-ab)

<p align="center">
  <img src="https://raw.githubusercontent.com/BBZ-AIFS51/LF7-Projekt_GAS/main/Fotos/aufbau_offen.jpg" alt="Bedienteil offen und fertig verkabelt" width="35%">
</p>

> [!WARNING]
> **Offen:** Montage auf der Holzplatte (Holzlatten fehlen), Tests am Gerät.

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#26-prompt--fotos-vom-echten-aufbau-17112026)</sub>

### 📝 Schritt 27 — Tests am fertigen Gerät bestanden

**Anlass:** Alle Funktionen wurden am eingebauten Gerät über USB getestet, und die Angaben zu Board und Drucker standen noch aus.

**Ergebnis**
- Tests T1–T9 bestanden: Scharfschalten mit PIN und Karte, Alarm, Alarm beenden, Fehleingaben im Alarm, 3 Fehlversuche, Admin-Menü, RFID-Reset
- Freier Arbeitsspeicher beim Start: **252 Byte**. Weniger als die alte Schätzung (~320), weil RFID-Leser und Admin-Menü danach dazukamen, aber stabil
- Der RFID-Leser ist ein Nachbau und meldet die Version `0xB2` statt `0x91`/`0x92`. Die Firmware akzeptiert das, die Doku sagt es jetzt auch
- Verbaut ist ein **Elegoo UNO R3** (baugleich), gedruckt wurde auf dem **Snapmaker Artisan** der Berufsschule mit dem Slicer **Snapmaker Luban**, beides im [Quellenverzeichnis](Quellenverzeichnis#werkzeuge)

> [!WARNING]
> **Offen:** Laufzeit mit Batterie (T10), Montage auf der Holzplatte.

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#27-prompt--tests-t1t9-bestanden-board-und-drucker-17112026)</sub>

### 💻 Schritt 28 — Falsche Eingabe verlängert den Alarm

**Problem:** Beim Testen ist eine Lücke aufgefallen. Während des Alarms konnte man beliebig viele falsche PINs und Karten ausprobieren, ohne dass etwas passierte, und nach dem Alarm stand der Zähler für Fehlversuche wieder bei 0.

**Ergebnis**
- Jede falsche Eingabe im Alarm startet die 30 Sekunden neu, die Restzeit auf dem Display springt zurück. Weiterhin kein Fehlerton, die Sirene läuft durch (siehe Schritt 16)
- Eine Zeile in `accessDenied()`: `stateStart = millis()`. Keine neue Variable, also **kein zusätzlicher Arbeitsspeicher**
- Das 3D-Modell verhält sich gleich
- Am Gerät getestet, funktioniert

<sub>📄 [`alarm_system.ino`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/Code/alarm_system/alarm_system.ino) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#28-prompt--falsche-eingabe-im-alarm-startet-ihn-neu-17112026)</sub>

### 📝 Schritt 29 — Beispielwerte statt echter PINs, alles auf `main`

**Anlass:** Das Repository ist öffentlich und wird so abgegeben. Im Code standen aber unsere echten PINs und die UID unseres Schlüsselanhängers.

**Ergebnis**
- Im Code stehen jetzt Beispielwerte: PIN `1234`, Admin-PIN `0000`, Werkskarte `3F A1 7C 02`. Das sind dieselben Werte wie im 3D-Modell, Sketch und Modell passen damit zusammen
- Die echten Werte tragen wir vor dem Hochladen nur lokal ein. Angelernte Karten liegen im EEPROM und bleiben beim Hochladen erhalten
- 3D-Modell im Browser geprüft: PIN, Admin-PIN und Karte funktionieren wie vorher
- Der Stand mit Schritt 28 und 29 ist auf `main` übernommen

<sub>📄 [`alarm_system.ino`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/Code/alarm_system/alarm_system.ino) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#29-prompt--beispielwerte-statt-echter-pins-alles-auf-main-17112026)</sub>

## 📆 24.11.2026 · Ohne Platte und Batterie

### 📝 Schritt 30 — Holzplatte und Batterie gestrichen

**Anlass:** Bis kurz vor der Präsentation sind weder die Holzlatten für die Montage noch eine 9-V-Batterie gekommen. Das Gerät funktioniert aber vollständig.

**Ergebnis**
- Die Montage auf der Holzplatte ist gestrichen. Für Deckblatt und Präsentation nehmen wir das Foto vom Bedienteil von vorne
- Die Laufzeit mit Batterie ist nicht gemessen, sondern **geschätzt: 3–5 Stunden** (etwa 100 mA aus einem 9-V-Block mit 400–500 mAh). Getestet und vorgeführt wird über USB
- Statt eines eigenen Demo-Videos gibt es Videos vom Gerät auf dem Handy, falls die Live-Demo ausfällt

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#30-prompt--holzplatte-batterie-und-video-gestrichen-24112026)</sub>

### 📝 Schritt 31 — Projektdokumentation als Word-Dokument

**Anlass:** Die Projektdokumentation wird als Word-Dokument geschrieben und als PDF abgegeben. Laut Lehrkraft soll sie etwa 10 Seiten haben, wir wollten höchstens 15.

**Ergebnis**
- Aus drei Stilvorschlägen haben wir einen schlichten, technischen Stil ausgewählt: Calibri, Blau als Akzentfarbe, Tabellen und Codekästen
- Die Startfassung hat 14 Seiten mit den zehn Kapiteln in der Reihenfolge der Vorgabe. Die Texte kommen aus diesem Wiki, gekürzt und ohne Prompts
- Was nur wir wissen können, ist gelb markiert, zum Beispiel unsere Reflexion, die wir ohne KI schreiben
- Beim Lesen der Vorgabe ist aufgefallen, dass die Präsentation mindestens 10 Minuten pro Person dauern muss, also 20 Minuten statt der bisher geplanten 15

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#31-prompt--startfassung-der-projektdokumentation-24112026)</sub>

### 🎨 Schritt 32 — Präsentation mit 3D-Modell

**Anlass:** Am 24.11. war die Präsentation abzugeben, als eine HTML-Datei, die ohne Internet läuft. Sie sollte dieselbe Geschichte wie die Doku erzählen, und das Gerät sollte als 3D-Modell immer im Bild sein.

**Ergebnis**
- 34 Folien in der Reihenfolge der Vorgabe, oben links das Kapitel der Doku, oben rechts, wer spricht. Jan übernimmt Idee, Funktion, den ersten Code-Teil und die Firmware-Probleme, Hugo Bauteile, Aufbau, den zweiten Code-Teil, Hardware und Gehäuse und das Fazit
- Neues, detailliertes 3D-Modell auf schwarzem Hintergrund: Alle Bauteile sind nachgebaut, das Gehäuse kommt aus unseren STL-Dateien. Bei den Bauteilen fliegt Teil für Teil ins Bild, bei der Pin-Zuordnung wachsen die Kabel pro Bus, beim Gehäuse schließt sich der Deckel
- Bei den Herausforderungen führt eine Zeitleiste von September bis heute durch das Projekt, das Modell baut sich dabei in der echten Reihenfolge auf
- Jede Folie ist auch ohne Animation verständlich, Notizen mit Stoppuhr helfen beim Proben
- Eine einzige Datei mit allen Schriften, Fotos und dem Modell, läuft per Doppelklick

<p align="center">
  <img src="https://raw.githubusercontent.com/BBZ-AIFS51/LF7-Projekt_GAS/main/praesentation/vorschau.jpg" alt="Folie aus der Präsentation: Pin-Zuordnung neben dem 3D-Modell mit farbigen Kabeln" width="70%">
</p>

> [!WARNING]
> **Offen:** Folien mit dem Word-Dokument abgleichen, eigene Stellen füllen, am Beamer testen.

<sub>📁 [`praesentation/`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/tree/main/praesentation) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#32-prompt--präsentation-als-html-mit-3d-modell-24112026)</sub>

### 🎨 Schritt 33 — Folien nur mit Stichpunkten

**Anlass:** Auf den Folien stand noch zu viel Text in ganzen Sätzen. Für eine Präsentation sollten es Stichpunkte in einer Schrift sein, die man auch hinten im Raum lesen kann.

**Ergebnis**
- Auf allen 34 Folien nur noch Stichpunkte, Tabellen und Code. Was wegfiel, steht in den Sprechernotizen
- Schrift deutlich größer, zwei Code-Ausschnitte gekürzt, damit sie größer werden
- Kritische Durchsicht aller Folien: kleine Fehler behoben, zum Beispiel zwei Klicks für eine Zeile und ein abgeschnittenes Modell. Beim Bewegungsmelder dreht sich das Sensorteil im Modell jetzt sichtbar auf den 60°-Keil
- Selbstbewertung: Note 2+. Stark bei Vorgaben, rotem Faden und Gestaltung. Schwächer: viele Folien für die Zeit, etwas kleiner Code auf vier Folien, Test am Beamer steht noch aus

> [!WARNING]
> **Offen:** Fazit und Reflexion in eigenen Worten, Probe mit Stoppuhr, Test am Beamer.

<sub>🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#33-prompt--folien-nur-mit-stichpunkten-selbstkritik-24112026)</sub>

### 🎨 Schritt 34 — Vortragsversion mit Referentenansicht

**Anlass:** Zum Vortragen wollten wir wie bei PowerPoint ein zweites Fenster mit aktueller und nächster Folie und mit Sprechernotizen. Den Arduino-Code haben wir nicht selbst geschrieben, deshalb sollten die Notizen gerade die Code-Folien gut erklären.

**Ergebnis**
- Zwei Dateien: `Praesentation_GAS.html` zur Abgabe ohne Notizen, `Praesentation_GAS_Vortrag.html` zum Vortragen
- Taste P öffnet die Referentenansicht: aktuelle Folie mit dem 3D-Modell, nächster Klick, Notizen, Stoppuhr mit Zielzeit, Uhrzeit, Sprung-Liste. Gesteuert wird aus beiden Fenstern, auch mit Presenter
- Sprechernotizen zu allen 34 Folien, in gesprochener Sprache für unsere Klasse. Code-Folien mit „So erklärt ihr es“, „Zeile für Zeile“ und „Falls jemand fragt“
- Eigene Erfahrungen und Reflexion bleiben als Platzhalter für uns

> [!WARNING]
> **Offen:** Code mit den Notizen lernen und frei erklären, Platzhalter füllen, Test am Beamer.

<sub>📁 [`praesentation/`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/tree/main/praesentation) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#34-prompt--vortragsversion-mit-referentenansicht-und-sprechernotizen-24112026)</sub>

### 🐞 Schritt 35 — Stoppuhr in der Referentenansicht steht still

**Problem:** Beim Ausprobieren am Notebook zählte die Stoppuhr in der Referentenansicht nicht von selbst weiter. Sie sprang erst beim Folienwechsel auf die richtige Zeit.

**Ergebnis**
- **Ursache:** Die Uhr wurde vom Folienfenster aus weitergezählt. Liegt das verdeckt im Hintergrund, bremst der Browser dort die Timer oder hält sie an
- **Fix:** Die Referentenansicht zählt jetzt mit einem eigenen Timer, sie liegt ja vorne
- Nachgestellt und geprüft: Mit abgeschalteten Timern im Folienfenster blieb die Uhr vorher bei 00:00 stehen, jetzt läuft sie weiter

> [!WARNING]
> **Offen:** am Notebook noch einmal ausprobieren.

<sub>📄 [`deck.js`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/praesentation/src/deck.js) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#35-prompt--stoppuhr-in-der-referentenansicht-steht-still-24112026)</sub>

## 📆 01.12.2026 · Neue Farben

### 🎨 Schritt 36 — Neue Farben für die Präsentation

**Anlass:** Die Präsentation sollte eigene Farben bekommen statt der blauen Töne aus der Word-Doku: schwarzer Hintergrund, Mitternachtsindigo, das in Gletscherminze übergeht, und ein blauer Polarlicht-Schimmer.

**Ergebnis**
- Neue Palette: Indigo #582EFF, Minze #52FFA5, Polarlicht-Blau #38B6FF, Hintergrund reines Schwarz
- Verlauf Indigo → Minze bei Aufzählungspunkten, Fortschrittsbalken, Code-Rand und dem großen Titel
- Polarlicht-Blau für Akzente und als weicher Schimmer am oberen Rand
- Im 3D-Modell Streiflicht und RFID-Karte angepasst, echte Bauteilfarben bleiben

> [!WARNING]
> **Offen:** am Beamer prüfen, ob Indigo auf Schwarz hell genug ist.

<sub>📄 [`deck.css`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/praesentation/src/deck.css) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#36-prompt--neue-farben-für-die-präsentation-01122026)</sub>

### 🎨 Schritt 37 — Drei Farbvarianten nach Apples Gestaltungsregeln

**Anlass:** Die Farben aus Schritt 36 wirkten generisch, wie typische KI-Gestaltung. Mit einem Gestaltungs-Skill nach Apples Human Interface Guidelines sollte ein professionelles, aber trotzdem aufregendes Farbschema entstehen, in zwei bis drei Varianten.

**Ergebnis**
- Befund: Drei Akzentfarben für dieselbe Aufgabe, Verläufe und Leuchten sind typische Template-Muster. Das Indigo war für Text auf Schwarz zu dunkel
- Neues System: Grautöne, **eine** Akzentfarbe, Rot nur für Alarm, Grün nur für ok, keine Verläufe
- Das Gehäuse im 3D-Modell wird farbig und ist das eine auffällige Element, die Akzentfarbe passt dazu
- Drei Varianten zum Vergleichen: **Signal** (orange), **Polar** (weiß, eisblau wie das Display) und **Indigo** (dunkles Indigo)
- Alle Textfarben mit mindestens 4,5:1 Kontrast auf Schwarz nachgerechnet

> [!WARNING]
> **Offen:** Variante auswählen, am Beamer prüfen.

<sub>📄 [`themes.js`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/praesentation/src/themes.js) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#37-prompt--drei-farbvarianten-nach-apples-gestaltungsregeln-01122026)</sub>

### 🎨 Schritt 38 — Druckstruktur am 3D-Gehäuse

**Anlass:** Das Gehäuse im 3D-Modell wirkte wie glattes Spielzeug, die typische Struktur eines 3D-Drucks fehlte.

**Ergebnis**
- Vorbild war unser Foto vom fertigen Gerät: Schichtlinien an den Seiten, streifig glänzende Druckbahnen auf der Vorderseite
- Seitenwände mit Schichtlinien und Schichtbändern, Vorder- und Oberseiten mit diagonalen Druckbahnen, leichte Farbschwankungen im Filament, Kanten mit feiner Aufhellung
- Alles wird im Shader aus der Druckrichtung der STL-Dateien berechnet, ohne Bilddateien
- Feine Linien nur aus der Nähe, weiter weg bleiben Streifen und Bänder, damit nichts flimmert

> [!WARNING]
> **Offen:** am Beamer prüfen, ob beim Drehen etwas flimmert.

<sub>📄 [`scene.js`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/praesentation/src/scene.js) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#38-prompt--druckstruktur-am-3d-gehäuse-01122026)</sub>

### 🎨 Schritt 39 — Zwei Farbvarianten nach der 60/30/10-Regel

**Anlass:** Zwei weitere Farbvarianten mit vorgegebenen Paletten, verteilt nach der 60/30/10-Regel: Storm Grey, Matte Black und Safety Orange sowie Polar White, Glacier Blue und Racing Red.

**Ergebnis**
- 60 % Hintergrund, 30 % Gehäuse und Flächen wie Tabellenköpfe und Zustandsboxen, 10 % Akzent für Kapitelnummer, Aufzählungspunkte, markierte Codezeilen und den Sensor-Keil
- **Storm:** grauer Hintergrund, schwarzes Gehäuse wie beim echten Gerät, orange Akzente
- **Glacier:** heller Hintergrund, eisblaues Gehäuse, rote Akzente. Dafür laufen jetzt alle Farben über Variablen
- Kontraste nachgerechnet: Orange nie als Schrift auf Grau, Rot nur in großer, fetter Schrift
- Im 3D-Modell auf farbigem Hintergrund nur noch der Schatten, ohne sichtbare Bodenkante

> [!WARNING]
> **Offen:** Variante auswählen, helle Variante am Beamer prüfen.

<sub>📄 [`themes.js`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/praesentation/src/themes.js) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#39-prompt--zwei-farbvarianten-nach-der-603010-regel-01122026)</sub>

### 🎨 Schritt 40 — Storm als Farbschema, Feinschliff

**Anlass:** Wir haben uns für die Variante Storm entschieden. Sie sollte noch einmal durchgesehen und verfeinert werden, auch die Vortragsversion mit Referentenansicht. Auf der KI-Folie sollte statt der Tabelle das Maskottchen von Claude Code stehen.

**Ergebnis**
- Storm ist jetzt Standard, die übrigen Varianten werden nicht mehr gebaut
- Alle 34 Folien, Referentenansicht, Notizen und Übersicht durchgesehen
- Feinschliff: weniger Orange beim Erfassungsbereich des Melders, ruhigere Hervorhebungen, Fortschrittsleiste bleibt lesbar, Vorschau in der Referentenansicht im richtigen Grau
- KI-Folie: Maskottchen von Claude Code als Pixelgrafik statt Tabelle

> [!WARNING]
> **Offen:** am Beamer prüfen und einmal komplett mit Referentenansicht proben.

<sub>📁 [`praesentation/`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/tree/main/praesentation) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#40-prompt--storm-als-farbschema-feinschliff-maskottchen-auf-der-ki-folie-01122026)</sub>

## 📆 08.12.2026 · Code einfacher erklärt

### 🎨 Schritt 41 — Code-Folien mit Vergleichen aus dem Alltag

**Anlass:** Die Code-Folien der Präsentation waren für Zuschauer ohne Programmierkenntnisse zu tiefgründig. Sie sollten einfacher werden, mit Vergleichen, in beiden Versionen und in den Sprechernotizen.

**Ergebnis**
- Jede Code-Folie hat einen Kasten „Vergleich“: Wachmann auf Rundgang (`loop()`), Ampel mit Stoppuhr (Zustände), Geldautomat (drei Fehlversuche), Martinshorn (Sirene), Schiffe versenken (Tastenfeld), Ladenglocke (Bewegung), Notizbuch (EEPROM), Hotelrezeption (Admin-Menü)
- Code-Auszüge bleiben, Stichpunkte ohne Fachbegriffe
- Sprechernotizen: zuerst der Vergleich, dann die Erklärung in einfacher Sprache, die Erklärung Zeile für Zeile nur noch zum Nachschlagen
- Abgabe- und Vortragsversion neu gebaut

> [!WARNING]
> **Offen:** einmal laut durchsprechen und die Zeiten pro Folie prüfen.

<sub>📄 [`index.html`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/praesentation/src/index.html) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#41-prompt--code-folien-einfacher-erklärt-mit-vergleichen-08122026)</sub>

### 🎨 Schritt 42 — Präsentation kürzer, weniger Klicks

**Anlass:** Beim Testlauf hat der Vortrag fast 15 Minuten länger gedauert als geplant, und die vielen einzelnen Klicks auf manchen Folien waren anstrengend.

**Ergebnis**
- Ursache: Die Sprechernotizen waren für über 30 Minuten Reden geschrieben, die Zielzeiten rechneten mit 23
- 6 Folien gestrichen (34 → 28), ihr Inhalt steckt in anderen Folien, den Rückfragen oder der Live-Demo
- Klicks von 48 auf 9: Die meisten Folien zeigen alles auf einmal, nur Zustände, Schaltplan, Speicherbalken, Pin-Konflikt und Keil haben noch Klicks
- Sprechernotizen etwa halbiert, Rückfragen getrennt unter „Falls jemand fragt“
- Zielzeiten aus der Länge der Notizen neu berechnet: etwa 21,5 Minuten mit Demo, jeder über 10 Minuten

> [!WARNING]
> **Offen:** Testlauf mit Stoppuhr wiederholen.

<sub>📄 [`index.html`](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/praesentation/src/index.html) · 🔗 [Vollständiger Eintrag](https://github.com/BBZ-AIFS51/LF7-Projekt_GAS/blob/main/MDs/entwicklungsverlauf.md#42-prompt--präsentation-kürzer-weniger-klicks-08122026)</sub>

---

<p align="center"><sub>Wie wir mit der KI gearbeitet haben und was wir selbst geprüft haben: <a href="KI-Einsatz">🤖 KI-Einsatz</a></sub></p>
