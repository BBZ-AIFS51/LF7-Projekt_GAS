# CLAUDE.md — Projekt GAS (Security/Access Circuit)

Guidance für Claude Code in diesem Projekt. Schulprojekt (LF07) — Umfang klein
halten, nichts überdimensionieren.

## Überblick

Arduino-basierte Zugangs-/Sicherheitsschaltung. Nutzer gibt einen Code über
ein 4x4-Keypad ein, Rückmeldung über OLED und passiven Buzzer, ein
Bewegungssensor erkennt Anwesenheit.

- Mikrocontroller: **Arduino Uno R3**
- Hardware-Spezifikation: [MDs/aufbau.md](MDs/aufbau.md) (Stand 10.11.2026, fertiges
  Gerät; stimmt mit der Pin-Tabelle weiter unten überein, bei Änderungen beide
  anpassen)
- Schaltplan: [Schaltplan/](Schaltplan/). `SCHALTPLAN.png/.svg` ist der
  Cirkit-Designer-Export des Versuchsaufbaus (großes Breadboard, Quelle nicht
  im Repo). Die Batterie an VIN/GND ist im SVG von Hand nachgetragen und die
  PNG daraus gerendert; das Cirkit-Projekt selbst hat sie noch am Hohlstecker,
  ein neuer Export von dort würde das überschreiben. Für den Einbau ins Gehäuse gilt
  `steckplan_gehaeuse.svg` (von Hand gezeichnet: Mini-Breadboard, Batterie an
  VIN). Ändert sich die Belegung, Steckplan, `docs/wiring.svg` und
  `buildCase()` im Viewer gemeinsam anpassen.
- Teileliste: [Teile.xlsx](Teile.xlsx)
- Gedruckt auf dem **Snapmaker Artisan** der Berufsschule (nur die rechte Düse
  funktioniert), Slicer **Snapmaker Luban**.

## Ordnerstruktur

- `Code/` — Arduino-Sketches. Jeder Sketch in eigenem Unterordner gleichen Namens
  (Arduino-Vorgabe), z. B. `Code/hardware_test/hardware_test.ino`.
- `Fotos/` — Fotos vom echten Aufbau, Fotoliste in `Fotos/README.md`.
- `MDs/` — Dokumentation (u. a. [MDs/abschlussplan.md](MDs/abschlussplan.md):
  Plan bis zur Abgabe, nach Phasen abarbeiten; [MDs/entwicklungsverlauf.md](MDs/entwicklungsverlauf.md):
  Protokoll der Prompts und Antworten aus der Entwicklung mit Claude Code)
- `Schaltplan/` — Schaltplan
- `Gehaeuse/` — 3D-druckbares Gehäuse: `gehaeuse.scad` (OpenSCAD, parametrisch,
  Teil über `part` wählen), fertige STLs in `stl/`, Bilder in `bilder/`.
  **Ist gedruckt** (Stand 28.10.2026), Änderungen an den Druckteilen also nur
  noch, wenn wirklich neu gedruckt wird.
  Zwei Gehäuse: Bedienteil außen (Uno, Keypad, OLED, RC522, Buzzer,
  Mini-Breadboard SYB-170, 9-V-Batterie an VIN) und
  Sensorteil innen (HC-SR501, auf einem 60°-Keil `sensor_wedge` zur Tür
  gedreht, damit er den Eingang abdeckt), verbunden per 3-adrigem Kabel. Planung und
  Druck-/Bauanleitung: [MDs/gehaeuse.md](MDs/gehaeuse.md). Modulmaße stammen
  aus Datenblättern, nicht vom echten Aufbau. **Ändert sich ein Bauteil oder
  dessen Position, STLs neu exportieren, danach `node tools/stl2viewer.mjs` und
  `node tools/render.mjs`** (Viewer-Daten und Bilder, s. `tools/`). Die Bilder in
  `bilder/` sind gerendert, nicht von Hand bearbeiten (Ausnahme: `montage.svg`,
  von Hand gezeichnet; bei Änderung am Sensor-Keil oder der Sensorposition
  von Hand nachziehen).
- `Teile.xlsx` — Bauteilliste
- `docs/` — README-Grafiken als animierte SVGs (`how-it-works.svg`, `wiring.svg`
  handgeschrieben, CSS-Animationen; `banner.svg` wird von `tools/render.mjs` aus
  der Vorlage `tools/banner.svg` erzeugt: X-ray-Render des Gehäuses plus
  animierte SVG-Ebenen — **Vorlage bearbeiten, nicht `docs/banner.svg`**) und
  `docs/viewer/`: 3D-Modell
  (three.js, `three.min.js` liegt bei) mit nachgebauter Firmware-Logik aus
  `alarm_system.ino` (Beispiel-PINs `1234`/`0000`, dieselben wie im Sketch). Wird per
  `.github/workflows/pages.yml` auf GitHub Pages veröffentlicht. **Ändert sich
  Verhalten, Zeit oder Pin in der Firmware, den Viewer mitziehen.**
  Zwei Tabs: „Breadboard“ (Teile lose nach Schaltplan) und „Enclosure“
  (`#enclosure`, dieselben Teile im Gehäuse, Gehäuse massiv/X-ray/ausgeblendet,
  aufklappbar). Die Gehäuseteile kommen aus `docs/viewer/enclosure.js`, das
  `tools/stl2viewer.mjs` aus den STLs erzeugt (nicht von Hand ändern). Die
  Modul-Positionen im Gehäuse rechnet `buildCase()` mit denselben Formeln wie
  `gehaeuse.scad` — Layout-Änderungen dort auch hier nachziehen.
  `index.html?shot` ist ein versteckter Modus nur für `tools/render.mjs`.
  `docs/social-preview.png` (1280 × 640, < 1 MB) ist das GitHub-Social-Preview,
  wird von Hand unter Settings → General → Social preview hochgeladen.
- `praesentation/` — **Präsentation** als offline lauffähige HTML-Dateien,
  beide gebaut, nicht von Hand ändern: `Praesentation_GAS.html` (Abgabe, nur
  Folien, ohne Notizen) und `Praesentation_GAS_Vortrag.html` (zum Vortragen:
  Sprechernotizen, Taste P öffnet die Referentenansicht im zweiten Fenster mit
  aktueller und nächster Folie, Notizen, Stoppuhr). Folien nur mit Stichpunkten,
  Code-Folien zusätzlich mit einem Kasten „Vergleich“ (Alltagsbild für
  Zuschauer ohne Programmierkenntnisse, Klasse `.vgl`),
  ausführliche Erklärungen (Code Zeile für Zeile, für das Team, das den
  Arduino-Code nicht selbst geschrieben hat) in den Notizen. Quelle in
  `praesentation/src/`: `index.html` (Folien, Sprechernotizen in
  `aside.notes`), `scenes.js` (was das 3D-Modell pro Folie zeigt), `scene.js`
  (detaillierte 3D-Modelle aller Bauteile, Gehäuse aus `docs/viewer/enclosure.js`
  mit prozeduraler Druckstruktur in `plaMaterial()`: STL-z = Druckrichtung,
  Modulpositionen mit denselben Formeln wie `gehaeuse.scad`), `oled.js`
  (Display-Symbole wie im Sketch), `themes.js` (Farbvarianten), `deck.js`/`deck.css`. Gebaut mit
  `node praesentation/build.mjs` (bettet Schriften, Fotos aus `Fotos/`, three.js
  und `enclosure.js` ein). Schrift wie die Word-Doku: Calibri (Carlito eingebettet), keine
  Gedankenstriche. Farben (seit 01.12.2026, nicht mehr wie die Word-Doku):
  Variante **Storm** nach der 60/30/10-Regel: 60 % Storm Grey #5A6068
  (Hintergrund), 30 % Matte Black #1C1D20 (Gehäuse im 3D-Modell, Tabellenköpfe,
  Boxen, Code-Blöcke), 10 % Safety Orange #FF5F00 (Akzent und Sensor-Keil).
  Orange nie als Schrift auf dem grauen Hintergrund (2,1:1), nur als Fläche
  oder auf Schwarz; Rot heißt nur Alarm, Grün nur ok; keine Verläufe, kein
  Glow. Alle Farben laufen über Variablen aus `src/themes.js`; dort stehen
  noch die verworfenen Varianten (Signal, Polar, Indigo, Glacier), im
  Quellordner per `index.html?theme=…` umschaltbar, `DEFAULT_THEME` in
  `build.mjs` ist `storm`. Folie „KI-Einsatz“ zeigt das Claude-Code-Maskottchen
  als Pixel-SVG. Die Tastenfarben (blau/rot) zeigen das echte Keypad und
  bleiben. Person A = Jan, Person B = Hugo. **Ändert sich Verhalten,
  Zeit, Pin oder Code in der Firmware, Folien und `scenes.js` mitziehen und neu
  bauen.**
- `.claude/skills/frontend-design/` — Gestaltungs-Skill von Anthropic (Apache 2.0),
  für Arbeiten an der Präsentation und den Grafiken.
- `tools/` — Node-Skripte: `stl2viewer.mjs` (STL → `enclosure.js`, ohne
  Abhängigkeiten), `render.mjs` (rendert `Gehaeuse/bilder/*.png` und das Social
  Preview und `docs/banner.svg` über den Viewer, braucht Playwright + Chromium),
  `social-preview.html` und `banner.svg` (Vorlagen für Social Preview und Banner).
- `wiki/` — **Quelle des GitHub-Wikis.** `.github/workflows/wiki.yml` überträgt
  den Ordner bei jedem Push nach `main` (Pfad `wiki/**`) als Spiegel
  ins Wiki-Repo `BBZ-AIFS51/LF7-Projekt_GAS.wiki.git` (Branch `master`).
  **Wiki nur hier bearbeiten**, nicht im Wiki-Web-Editor — der wird beim
  nächsten Lauf überschrieben (jede Seite trägt dazu einen HTML-Kommentar).
  Fotos vom echten Aufbau liegen in `Fotos/` (Fotoliste in `Fotos/README.md`;
  vor dem Einbinden verkleinern und Metadaten/GPS entfernen, das Repo ist
  öffentlich) und werden per `raw.githubusercontent.com`-URL
  (`…/main/Fotos/…`) eingebunden. Projekt-Wiki auf **Deutsch**, **nicht die
  Abgabe-Dokumentation** (die wird seit 10.11.2026 als Word-Dokument
  geschrieben und als PDF abgegeben, s. `MDs/abschlussplan.md`; das
  Word-Dokument liegt **nur beim Team, nicht im Repository**, höchstens
  15 Seiten, Stil „technisch“, keine Gedankenstriche; Vorgaben der Lehrkraft
  in [MDs/vorgaben.md](MDs/vorgaben.md)). Seiten:
  `Home`, `Idee-und-Zielsetzung`, `Funktionsbeschreibung`,
  `Verwendete-Bauteile`, `Aufbau-und-Schaltplan`, `Wichtige-Codeabschnitte`,
  `Herausforderungen`, `Projektphasen`, `Entwicklungsverlauf`, `KI-Einsatz`,
  `Quellenverzeichnis` (IEEE). Keine Kapitelnummern, keine ✏️-TODO-Platzhalter
  fürs Team, keine Abgabe-Seiten (Team, Zeitplan, Kosten, Reflexion).
  **Prompts werden im Wiki nicht abgedruckt** — dort heißen sie „Schritt“ und
  werden nur zusammengefasst. Bilder per
  `raw.githubusercontent.com`-URL aus diesem Repo einbinden. **Neuer Eintrag in `entwicklungsverlauf.md` → in
  `wiki/Entwicklungsverlauf.md` eine Karte ergänzen und Zeitleiste, Diagramme und
  Zahlen (Schritte, Sitzungen, auch auf `Home.md`) anpassen.
  Ändert sich Verhalten, Zeit, Pin oder Code in der Firmware →
  `Funktionsbeschreibung.md` (Zustandsdiagramm), `Aufbau-und-Schaltplan.md`
  und in `Wichtige-Codeabschnitte.md` die Auszüge und die Tabelle
  „Einstellungen im Code“ mitziehen.**

## Angeschlossene Bauteile & Pin-Belegung

| Bauteil | Anschluss am Uno |
|---|---|
| 4x4 Keypad — Reihen R1..R4 | D9, D8, D7, D6 |
| 4x4 Keypad — Spalten C1..C4 | D5, D4, D3, D2 |
| Passiver Buzzer — Signal | D10 |
| Bewegungssensor — OUT | **A2** (war D11, s. u.) |
| OLED — SDA | **A4** |
| OLED — SCL | **A5** |
| RFID-RC522 — SDA/SS | **A0** |
| RFID-RC522 — RST | **A1** |
| RFID-RC522 — MOSI | **D11** (fest, Hardware-SPI) |
| RFID-RC522 — MISO | **D12** (fest, Hardware-SPI) |
| RFID-RC522 — SCK | **D13** (fest, Hardware-SPI) |
| RFID-RC522 — IRQ | nicht angeschlossen |
| RFID-RC522 — VCC | **3.3V** (nicht 5V!) |
| 9-V-Batterie — Plus (rot) | **VIN** (über das Mini-Breadboard, s. u.) |
| 9-V-Batterie — Minus (schwarz) | GND (GND-Spalte des Mini-Breadboards) |
| Alle übrigen VCC | 5V |
| Alle GND | GND |

Damit ist die Pinbelegung des Uno fast ausgereizt — frei sind nur noch A3 und
D0/D1 (Serial).

**Mini-Breadboard im Bedienteil (SYB-170, 17 Spalten, je 2 × 5 Löcher, keine
Stromschienen):** nur Stromverteilung, Signale gehen direkt zum Uno. Spalten
von links gezählt, Blick ins offene Rückteil mit dem Uno unten. Steckplan:
[Schaltplan/steckplan_gehaeuse.svg](Schaltplan/steckplan_gehaeuse.svg).

| Spalte | Hälfte | Netz | Was steckt drin |
|---|---|---|---|
| 13 | oben | +5 V | Uno 5V, OLED VCC, Buzzer +, PIR VCC (Kabel) |
| 15 | oben | GND | Uno GND, OLED GND, Buzzer −, PIR GND (Kabel), Batterie − |
| 17 | unten | +9 V | Batterie +, Brücke → Uno VIN |

RC522 3,3 V und GND gehen direkt an den Uno (3V3 und zweiter GND-Pin), nicht
übers Breadboard.

Raw-Pin-Mapping fürs Keypad (nicht ändern, außer die Verdrahtung ändert sich):

```cpp
const byte ROW_PINS[4] = {9, 8, 7, 6};
const byte COL_PINS[4] = {5, 4, 3, 2};
```

## Wichtige Hardware-Fakten (verifiziert am Aufbau)

- **OLED-Controller: SH1106**, 128x64, I2C-Adresse **0x3C**. NICHT SSD1306.
  Verwende `Adafruit_SH1106G` aus der Library `Adafruit SH110X`.
- **I2C-Pins am Uno sind fest: SDA = A4, SCL = A5.** (Im ersten Cirkit-Export
  waren SDA/SCL vertauscht notiert, die reale Verdrahtung war immer A4/A5.)
- Bewegungssensor: OUT ist **active HIGH** bei erkannter Bewegung. Sitzt seit
  dem RFID-Umbau auf **A2**, weil D11 fest der SPI-MOSI-Pin ist. `A2` ist am
  Uno einfach Digitalpin 16 und funktioniert normal mit `digitalRead()`.
- **RFID-RC522 läuft auf 3,3 V.** 5 V an VCC zerstört das Modul. Der 3,3V-Pin
  des Uno liefert 50 mA, der RC522 zieht 13–26 mA — reicht. Die SPI-Leitungen
  sind 5V-Logik vom Uno; laut Datenblatt außerhalb der Spezifikation, in der
  Praxis funktioniert es.
- **`SPI.begin()` schaltet D10 (den AVR-SS-Pin) auf OUTPUT HIGH** — und D10 ist
  der Buzzer. Deshalb in `setup()` erst `SPI.begin()`, danach `pinMode()` /
  `digitalWrite(BUZZER_PIN, LOW)`, sonst bleibt der Buzzer-Pin auf HIGH.
- **RC522-Polling blockiert ~25 ms**, wenn keine Karte davor liegt (interner
  Antwort-Timeout). Deshalb nicht in jedem `loop()`-Durchlauf pollen, sondern
  nur alle `RFID_POLL_MS` (200 ms) — sonst wird das Keypad träge und der
  Sirenen-Sweep stockt.
- `VersionReg` des RC522 antwortet beim Original **0x91 oder 0x92**, unser
  verbauter Nachbau meldet **0xB2** (läuft normal, die Firmware wertet nur
  0x00/0xFF als Fehler). 0x00 oder 0xFF heißt: Modul antwortet nicht
  (Verdrahtung oder 5 V statt 3,3 V).
- **Freier SRAM beim Start: 252 Byte** (gemessen am fertigen Gerät,
  17.11.2026). Alle Tests T1–T9 laufen damit stabil, aber keinen weiteren
  SRAM-Verbrauch mehr einbauen.
- Board: **Elegoo UNO R3** (baugleich zum Arduino Uno R3).
- **Stromversorgung: 9-V-Block an VIN, nicht am Hohlstecker.** Mit Hohlstecker
  hinge Batterie oder Kabel außen am Gehäuse, so liegt die Batterie innen
  links neben dem Breadboard. Der Uno macht aus VIN mit seinem Regler die 5 V.
  - **VIN hat keinen Verpolungsschutz** (die Schutzdiode sitzt nur hinter dem
    Hohlstecker). Plus und Minus vertauscht = Uno kaputt.
  - VIN braucht 7–12 V. Ein frischer 9-V-Block hat ~9,5 V, unter ~7 V wird es
    unzuverlässig → Batterie wechseln.
  - Laufzeit grob 3–5 h (Uno ~50 mA, OLED, RC522 und Buzzer zusammen ~100 mA,
    Alkali-9-V ~400–500 mAh). Reicht für Tests und die Vorführung, nicht für
    Dauerbetrieb. Ausschalten = Clip abziehen (kein Schalter verbaut).
  - USB darf zum Hochladen gleichzeitig stecken: Der Uno schaltet automatisch
    auf VIN um, sobald dort mehr als ~6,6 V anliegen.
  - Die Hohlstecker-Öffnung im Rückteil bleibt ungenutzt, USB-B wird nur zum
    Hochladen gebraucht.
- Passiver Buzzer: direkt an D10, kein Treiber/Transistor. Ansteuerung mit
  `tone()` / `noTone()`.
- **SRAM ist knapp**: Uno hat 2048 Byte, der OLED-Framebuffer belegt allein
  1024. Deshalb alle Strings mit `F(...)` ins Flash, kein `snprintf`, keine
  temporären Textpuffer — sonst wächst der Stack in den Framebuffer und die
  Anzeige wird zu Pixelmüll.
- Keypad-Layout (Standard 4x4):
  `1 2 3 A` / `4 5 6 B` / `7 8 9 C` / `* 0 # D`

## Benötigte Libraries (Arduino IDE — Library Manager)

| Library | Zweck |
|---|---|
| **Keypad** (Mark Stanley / Alexander Brevig) | 4x4 Tastenfeld — nur noch für `hardware_test` |
| **Adafruit SH110X** | OLED (SH1106) |
| **Adafruit GFX Library** | Text/Grafik (Abhängigkeit) |
| **Adafruit BusIO** | I2C-Hilfsschicht (Abhängigkeit) |
| **MFRC522** (GithubCommunity) | RFID-RC522 |
| `Wire`, `SPI`, `EEPROM` | in der Arduino IDE enthalten |

Beim Installieren von „Adafruit SH110X" die Abhängigkeiten mitinstallieren.
Adafruit SSD1306 wird nicht benötigt. Die MFRC522-Library kostet nur ~15 Byte
statisches SRAM (im Wesentlichen die `Uid`-Struktur), Flash rund 5–7 kB.

## Build / Upload

- Arduino IDE: Board = „Arduino Uno", korrekten Port wählen, Upload.
- Serieller Monitor: **9600 Baud** (Testausgaben).

## Sketches

- `Code/hardware_test/hardware_test.ino` — Bring-up-Test: prüft OLED, Keypad,
  Buzzer und Bewegungssensor einzeln, Ausgabe über Seriellen Monitor + OLED.
  Status: funktioniert, alle Bauteile ok.
- `Code/display_test/display_test.ino` — isolierter OLED-Test (nur Display):
  zeigt Rahmen/Text, Herz, Totenkopf und `****` im Wechsel und gibt den freien
  SRAM über Serial aus. Zum Eingrenzen, wenn die Anzeige im Hauptsketch spinnt.
- `Code/rfid_test/rfid_test.ino` — isolierter RC522-Test: prüft `VersionReg`
  und gibt die UID jeder aufgelegten Karte über Serial aus. Nützlich zur
  Fehlersuche (z. B. prüfen, ob eine Karte überhaupt korrekt gelesen wird),
  auch wenn Karten inzwischen über den Admin-Modus angelernt werden (s. u.)
  statt von Hand eingetippt.
- `Code/alarm_system/alarm_system.ino` — **Hauptfirmware**: Zustandsautomat
  (UNSCHARF → Ausgangsverzögerung → SCHARF → ALARM → ADMIN), PIN über Keypad
  (Maskierung mit `*`, Bestätigung mit `#`, Abbruch mit `*`), Totenkopf/Herz
  auf dem OLED, nicht-blockierende Töne (OK / Fehler 2 s / Sirene 30 s). Der Fehlerton
  dauert **2 s**, das ist festgelegt und überall so dokumentiert — nicht
  wieder als Abweichung oder offenen Punkt aufführen.
  PIN und Zeiten stehen als Konstanten oben im Sketch. Im Repository stehen
  nur **Beispielwerte** (PIN `1234`, Admin-PIN `0000`, Werks-UID
  `3F A1 7C 02`, dieselben wie im 3D-Modell), die echten Werte trägt das Team
  vor dem Hochladen lokal ein und committet sie nicht (Schritt 29).
  **Kein Keypad-Library-Einsatz**: der Sketch scannt die Matrix selbst
  (`scanKeypad()`, Keymap im PROGMEM). Die Library kostete ~120 Byte SRAM,
  wodurch nur ~205 Byte frei blieben — das führte zu sporadischen Resets und
  verfälschten Tasteneingaben.
  Scharf/Unscharf geht auf zwei Wegen: PIN + `#` am Keypad **oder** eine
  gespeicherte Karte an den RC522 halten. Beide laufen über `accessGranted()` /
  `accessDenied()`, 3 Fehlversuche (falsche PIN oder unbekannte Karte) lösen
  den Alarm aus. Während ALARM zählen falsche PIN/Karten nicht als
  Fehlversuch (kein Fehlerton, Sirene läuft weiter), setzen aber die
  Alarmzeit auf `ALARM_MS` zurück (`stateStart = millis()`, Schritt 28) —
  Durchprobieren im Alarm verlängert ihn also nur. Nur richtige PIN oder
  Karte beendet ihn vorzeitig. Ohne Eingabe endet der Alarm nach `ALARM_MS` (30 s) von selbst,
  die Anlage bleibt danach SCHARF.
  **RFID-Rechtevergabe (Admin-Modus):** Erlaubte UIDs stehen nicht mehr fest
  im Code, sondern im internen EEPROM des Uno (`loadUidsFromEeprom()` /
  `saveUidsToEeprom()`, Layout: Magic-Byte, Anzahl, dann `UID_LEN`-Byte-Blöcke)
  — sie überstehen also ein Neu-Hochladen des Sketches. `DEFAULT_UIDS`
  (PROGMEM) ist nur die Werksvorgabe, mit der ein leeres EEPROM beim allerersten
  Start gefüllt wird. Verwaltet wird komplett über Keypad + OLED, ohne PC:
  Taste `A` im Zustand UNSCHARF + `ADMIN_PIN` + `#` öffnet das Menü
  (`STATE_ADMIN`, `handleAdminKeypad()`/`handleAdminRfid()`) mit `1` = Karte
  anlernen (auflegen genügt, kein manuelles Eintippen der Hex-UID mehr), `2` =
  Liste durchblättern/löschen (`D` löscht sofort, keine Sperrliste), `*` =
  verlassen. Menü schließt nach `ADMIN_IDLE_TIMEOUT_MS` Inaktivität automatisch.
  Eine falsche Admin-PIN zählt als Fehlversuch wie eine falsche normale PIN
  (Bruteforce-Schutz, gleicher Alarm nach 3 Versuchen). `MAX_STORED_UIDS` (8)
  ist bewusst klein gehalten, wegen des knappen SRAMs (s. Memory Note); nach
  dem Lesen einer Karte wird weiterhin `PICC_HaltA()` gerufen, damit eine
  liegengelassene Karte nicht dauerhaft neu triggert.
  **RFID-Reset:** Taste `B` im Zustand UNSCHARF ruft `resetRfid()` auf
  (`PCD_Reset()` + `PCD_Init()`, danach `VersionReg` neu prüfen). Manuelle
  Abhilfe, falls der RC522-Klon mal nicht mehr auf SPI antwortet (0x00/0xFF
  statt einer gültigen Version) — ohne das bliebe nur ein kompletter Neustart des Uno.

## Konventionen

- **Jeder Prompt wird protokolliert:** Nach jeder Änderung einen neuen
  Eintrag in [MDs/entwicklungsverlauf.md](MDs/entwicklungsverlauf.md) anlegen
  (Prompt im Wortlaut, Antwort zusammengefasst, Datum, offene Punkte) und
  danach die Karte im Wiki ergänzen (siehe `wiki/` oben).
- Kommentare auf Englisch.
- Kein Feature-Overkill — Schulprojekt.
