# Entwicklungsverlauf — Projekt GAS

Dokumentation der Firmware-Entwicklung mit Claude Code (Claude Opus 5).
Chronologisches Protokoll: Prompts (Jan Mummert) und Antworten (Claude).

- Projekt: LF07 — Mini-Sicherheitssystem / Access Lock (Arduino Uno R3)
- Daten der Sitzungen: 08.09.2026, 22.09.2026, 23.09.2026 (inkl. Gehäuse),
  29.09.2026, 30.09.2026, 06.10.2026, 28.10.2026, 03.11.2026,
  10.11.2026, 17.11.2026, 24.11.2026
- Grundlagen im Kontext: [../CLAUDE.md](../CLAUDE.md), [aufbau.md](aufbau.md)

---

## 1. Prompt — Auftrag: komplette Firmware

> Use @CLAUDE.md und @MDs/aufbau.md.
>
> Programmiere den kompletten Code für unser Projekt.
>
> Was wir wollen: Ein mini Sicherheitssystem/Doorlock/Access Lock.
> Der Buzzer soll einen Alarmton abspielen, wenn der Motion sensor ausgelöst
> ist. Man soll die Alarmanlage mit einem Pin (später auch mit rfid, aber das
> ist nur eine Idee für ein feature wenn alles läuft) entschärfen können und
> auch wieder mit dem Pin scharf schalten können. Das Display soll im scharfen
> zustand einen Totenkopf anzeigen, wenn man Pin eingibt sollen anstelle des
> Pins nur Sternchen "*" angezeigt werden, die Eingabe des Pins soll man mit
> "#" bestätigen können. Bei richtigem Pin soll ein heller angenehmer
> Bestätigungston kommen, Bei Falsch eingabe ein Rauer längerer Ton (3sek).
> Bei 3 facher fehleingabe soll der Alarm der Anlage ertönen.
> Im Entsperrten zustand soll das Display ein Herz anzeigen.
>
> Im Unscharfen zustand soll der Motion Sensor natürlich keinen Alarm auslösen,
> nur wenn die Anlage scharf ist.
> Der Alarm soll extrem laut und schrill sein, er soll 30 sekunden dauern.

### Antwort

Fertig: [../Code/alarm_system/alarm_system.ino](../Code/alarm_system/alarm_system.ino)
— die komplette Firmware, Pins genau wie in aufbau.md/CLAUDE.md
(SDA=A4, SCL=A5, SH1106 @0x3C).

**Zustände**

- `UNSCHARF` — Herz auf dem Display, Bewegungssensor wird ignoriert.
- `SCHARF IN xs` — Ausgangsverzögerung (10 s, Piep pro Sekunde), damit du nach
  dem Scharfschalten den Raum verlassen kannst, ohne dich selbst auszulösen.
  Das hattest du nicht verlangt, ohne das löst die Anlage aber sofort beim
  eigenen Zurücktreten aus — Wert steht als `EXIT_DELAY_MS` oben, auf 0 setzen
  wenn du es nicht willst.
- `SCHARF` — Totenkopf, Bewegung (steigende Flanke auf D11) löst Alarm aus.
- `ALARM` — blinkendes „ALARM!!", Totenkopf, Restsekunden; Sirene 30 s, danach
  automatisch wieder scharf.

**Bedienung am Keypad**

- `0-9` PIN eingeben, auf dem Display nur `*` (Größe 2, mittig)
- `#` bestätigen → richtiger PIN schaltet scharf/unscharf und beendet den
  laufenden Alarm sofort
- `*` Eingabe löschen; halb getippte PIN verfällt nach 10 s von selbst
- PIN steht oben als `const char PIN_CODE[] = "1234";`

**Töne** (nicht-blockierend, Keypad bleibt währenddessen bedienbar)

- Richtig: zwei helle kurze Noten (G6 → C7)
- Falsch: rauer tiefer Brummton, 3 s (schnelles Wechseln 95/135 Hz)
- 3× falsch: voller Alarm — das gilt in jedem Zustand, also auch im unscharfen
  (Sabotage). Wenn du das nur im scharfen Zustand willst, sag Bescheid.
- Alarm: Sirenen-Sweep 2500↔3700 Hz, bewusst im lautesten Bereich des Piezos,
  30 s

**Nicht verifiziert:** Ich konnte den Sketch hier nicht kompilieren —
arduino-cli ist auf dem Rechner nicht vorhanden. Bitte einmal in der Arduino
IDE bauen und hochladen; die Bibliotheken sind dieselben wie beim
`hardware_test`.

---

## 2. Prompt — Display zeigt Pixelmüll

> Das Display bugt ein wenig, es zeigt weder das herz, noch einen totenkopf
> oder ähnliches an. Auch der Code etc. wird nicht richtig angezeigt. man kann
> die sekundne timer erahnen, aber das wars. Das display hat diese specs:
>
> - Module dimensions: 36 mm x 34 mm x 3 mm
> - Dot Matrix: 128 x 64
> - Pixel size: 0.21 mm × 0.21 mm
> - Pixel pitch: 0.23 mm × 0.23 mm
> - Display Mode: Passive Matrix
> - Duty: 1/64 Duty
> - Display Color: Blue
> - Interface: I2C
> - Power consumption: Less then 11mA
> - Size: 1.3 inch

### Antwort

Das klingt nach einem Anzeige-/Speicherproblem, nicht nach falscher Geometrie —
1,3" 128x64 I2C ist praktisch immer der SH1106, und der `hardware_test` lief ja.
Ich mache zwei Dinge: einen isolierten Display-Test zum Eingrenzen und die
Hauptfirmware deutlich RAM-sparsamer.

Der wahrscheinlichste Verdacht: Der Uno hat 2 KB SRAM, der Framebuffer belegt
davon allein 1 KB. `snprintf("%lu")` und die Text-Literale im RAM treiben den
Stack so weit hoch, dass er in den Framebuffer läuft — das ergibt genau so ein
Bild, in dem man Reste (die Sekundenzahlen) noch erahnen kann.

Zwei Sachen, bitte in dieser Reihenfolge testen:

**1. [../Code/display_test/display_test.ino](../Code/display_test/display_test.ino)
hochladen** (nur das Display, sonst nichts). Er zeigt im 2-Sekunden-Takt:
Rahmen+Text → Herz → Totenkopf → `****`, und schreibt vor jedem Bild den freien
SRAM in den Seriellen Monitor.

- Sehen die vier Bilder korrekt aus → das Display kann alles, das Problem ist
  der Speicher im Hauptsketch (siehe Punkt 2).
- Sind sie auch hier kaputt → es liegt am Display selbst; dann sag mir bitte,
  *wie* kaputt (verschoben, gestreift, Rauschen) und was der Rahmen macht. Dann
  ist der Controller vermutlich doch kein SH1106, und ich baue auf SSD1306 bzw.
  auf einen Spaltenversatz um.

**2. [../Code/alarm_system/alarm_system.ino](../Code/alarm_system/alarm_system.ino)
ist überarbeitet.** Was ich geändert habe und warum:

Der Uno hat 2048 Byte SRAM, davon frisst der OLED-Framebuffer allein 1024. Dazu
Keypad-Library, Wire- und Serial-Puffer — es bleiben nur ein paar hundert Byte
Stack. `snprintf("%lu")` braucht davon über 100 Byte auf einen Schlag, und die
Text-Literale `"UNSCHARF"` usw. lagen zusätzlich im RAM. Wenn der Stack in den
Framebuffer läuft, sieht man genau das, was du beschreibst: Pixelmüll, in dem
man Reste (deine Sekundenzahlen) noch erahnen kann.

Deshalb jetzt:

- kein `snprintf` mehr — der Countdown wird direkt mit `display.print()`
  ausgegeben
- alle Display-Texte über `F(...)` im Flash statt im RAM
- keine temporären `char`-Puffer mehr (die Sternchen werden in einer Schleife
  gedruckt)
- `setup()` gibt `free SRAM:` über Serial aus — der Wert sollte deutlich über
  250 liegen

Der Funktionsumfang ist unverändert. Die Icons habe ich zusätzlich leicht
anders positioniert, damit sich Totenkopf und die Sternchen-Zeile nicht mehr
überlappen.

Melde mir die vier Testbilder und den SRAM-Wert, dann weiß ich, in welche
Richtung es geht. Kompilieren kann ich hier weiterhin nicht — auf dem Rechner
ist keine arduino-cli installiert.

---

## 3. Prompt — Dokumentation

> Packe alle Prompts von mir und deine antworten in einer .md datei. wir
> brauchen das als dokumentation

### Antwort

Dieses Dokument. Es wird bei weiteren Änderungen fortgeschrieben.

---

## 4. Prompt — Resets beim Scharfschalten, Text soll weg

> Funktioniert soweit.
>
> 1. Sehr oft, nachdem es einmal armed und disarmed wurde kann man es nicht
>    erneut armen. Es zeigt im serial pin wrong an obwohl dieser richtig
>    eingegeben wurde:
>
>    ```
>    free SRAM: 205
>    [PIN] wrong 1
>    [PIN] correct
>    [STATE] arming - exit de=== Alarm system ready (disarmed) ===
>    PIN + '#' arms / disarms, '*' clears the entry.
>    free SRAM: 205
>    [PIN] wrong 1
>    ```
>
> 2. Entferne den Text bei den Symbolen, es soll nur Totenkopf oder Herz ohne
>    Text angezeigt werden. Der Sekundentimer ist etwas zu groß, die hälfte der
>    Zahl verschwindet weil es über den display rand hinaus geht.

### Antwort

**Zu 1 — der Arduino startet neu.** Im Log bricht die Zeile
`[STATE] arming - exit de` mitten im Wort ab und danach kommt wieder der
Startbanner `=== Alarm system ready ===`. Das ist ein Reset, kein Logikfehler.
Ursache ist der freie SRAM: **205 Byte**. Davon muss der komplette Stack leben,
inklusive der Interrupts, die `tone()` erzeugt (bei 3700 Hz sind das 7400
Interrupts pro Sekunde). Wenn so ein Interrupt zuschlägt, während der
Display-Code tief im Stack steht, läuft der Stack in den Framebuffer und in die
globalen Variablen — mal gibt es einen Reset, mal wird nur `entry[]` verfälscht,
und dann meldet der Sketch „PIN wrong" obwohl richtig getippt wurde. Das erklärt
auch, warum es erst *nach* dem ersten Scharfschalten auftritt: vorher hat noch
kein Ton gespielt.

Der größte Speicherfresser nach dem Framebuffer war die **Keypad-Library**: sie
hält 10 `Key`-Objekte, eine Bitmap und die Keymap im RAM, zusammen rund 120 Byte.
Die habe ich rausgeworfen und den 4x4-Scan selbst geschrieben — für eine Matrix
sind das ungefähr 30 Zeilen:

- Zeilen auf `INPUT_PULLUP`, Spalten hochohmig (`INPUT`)
- pro Scan eine Spalte auf `OUTPUT`/LOW ziehen und die vier Zeilen lesen
- Keymap liegt jetzt im Flash (`PROGMEM` + `pgm_read_byte`)
- eigenes Entprellen (20 ms), eine Taste wird genau einmal beim Drücken gemeldet

Damit sollten rund **320–330 Byte** frei sein. Der Wert steht wie vorher beim
Start im Seriellen Monitor — bitte einmal nachsehen und mir sagen, was dasteht.
Zusätzlich gibt der Sketch jetzt jede erkannte Taste (`[KEY] 4`) und die
komplette Eingabe vor der Prüfung (`[PIN] entered: 1234`) aus. Falls doch noch
etwas verschluckt wird, sieht man es damit sofort.

Die Keypad-Library wird für diesen Sketch nicht mehr gebraucht; der
`hardware_test` benutzt sie weiterhin, also bitte installiert lassen.

**Zu 2 — Anzeige.** Aller Statustext ist raus, es gibt nur noch die Icons:

- UNSCHARF: Herz, mittig
- SCHARF: Totenkopf, mittig
- Ausgangsverzögerung: Totenkopf + Countdown darunter
- ALARM: Totenkopf, der im 250-ms-Takt das ganze Display invertiert, darunter
  die Restsekunden (auch das „ALARM!!" ist weg — sagt Bescheid, wenn ihr das
  Wort zurückhaben wollt)

Der abgeschnittene Countdown war ein vertikales Problem, kein horizontales: die
Zahl stand in Größe 2 auf y = 52, das sind 16 Pixel Höhe bis y = 68 — das
Display hört bei 63 auf, also fehlte die untere Hälfte. Jetzt sitzt sie auf
y = 46 bzw. y = 47 und passt.

Während der PIN-Eingabe zeigt das Display nur noch die Sternchen, groß und
mittig. Grund: Totenkopf und Sternchen brauchen zusammen mehr als 64 Pixel Höhe,
sie hätten sich sonst überlappt.

---

## 5. Prompt — Kollisionserkennung und Rechtevergabe bei RFID

> Erkläre uns was unsere Lehrerin mit Kollisionserkennung und Rechtevergabe im
> bezug auf RFID meint

### Antwort

Zwei verschiedene Ebenen, die beim RFID-Teil oft durcheinander geworfen werden:

**Kollisionserkennung — Protokoll-Ebene (ISO 14443A)**

Liegen mehrere Karten gleichzeitig im Feld des RC522, würden bei einer
einfachen Anfrage alle gleichzeitig antworten — das ist eine *Kollision*. Der
ISO-14443A-Standard löst das über ein Anti-Kollisions-Verfahren: Der Reader
fragt die UID Bit für Bit in Kaskaden ab, bis genau eine Karte eindeutig
identifiziert ist. Bei uns läuft das komplett innerhalb der MFRC522-Library ab,
über die Aufrufe

```cpp
mfrc522.PICC_IsNewCardPresent()
mfrc522.PICC_ReadCardSerial()
```

in [readRfidUid()](../Code/alarm_system/alarm_system.ino#L326). Der Aufruf
[mfrc522.PICC_HaltA()](../Code/alarm_system/alarm_system.ino#L339) danach
schickt die gelesene Karte in den HALT-Zustand, damit sie nicht bei jedem
Poll-Zyklus erneut "kollidiert" bzw. neu gelesen wird, solange sie liegen
bleibt.

**Rechtevergabe — Anwendungsebene (Access Control)**

Unsere jetzige Logik ist rein binär: Eine UID steht in
[ALLOWED_UIDS](../Code/alarm_system/alarm_system.ino#L77) oder nicht, geprüft
in [isAllowedUid()](../Code/alarm_system/alarm_system.ino#L350) — jede erlaubte
Karte darf alles, was das System kann (scharf/unscharf schalten). Mit
"Rechtevergabe" ist vermutlich eine feinere Unterscheidung gemeint, z. B.:

- unterschiedliche Rollen pro Karte (manche dürfen nur entschärfen, andere
  auch neue Karten anlernen)
- Karten zur Laufzeit hinzufügen/entziehen können, statt sie fest im Code
  (`PROGMEM`) zu hinterlegen
- Protokollierung, wer wann welche Karte benutzt hat, statt nur ja/nein

Für den Umfang dieses Schulprojekts bleibt es bei der einfachen
Allow-List-Prüfung — das oben ist als konzeptionelle Erklärung für die
Dokumentation/Präsentation gedacht, nicht als Implementierungsauftrag.

---

## 6. Prompt — Rechtevergabe umsetzen: UIDs außerhalb des Codes verwalten

> Thema Rechtevergabe. Man soll die uids außerhalb des Codes verändern, bzw.
> sperren oder hinzufügen können. Wie könnte man das lösen. Plane erst

### Antwort

Aufbauend auf Eintrag 5 (dort nur konzeptionell besprochen, bewusst nicht
umgesetzt) jetzt tatsächlich implementiert, nach Rückfrage zur Bedienung:

- Admin-Interface komplett über Keypad + OLED (keine Serial-Kommandos, kein
  PC nötig)
- Löschen entfernt eine UID sofort, keine separate Sperrliste

**Speicherung:** UIDs liegen jetzt im internen EEPROM des Uno statt fest im
Code (`DEFAULT_UIDS` bleibt nur als Werksvorgabe fürs allererste Booten).
Kein Zusatzmodul (z. B. SD-Karte) nötig und laut CLAUDE.md auch gar nicht
möglich — kein Pin mehr frei. EEPROM übersteht ein Neu-Hochladen des Sketches.

**Bedienung:** Taste `A` im UNSCHARF-Zustand + eine eigene `ADMIN_PIN` + `#`
öffnet einen neuen Zustand `STATE_ADMIN` mit kleinem Text-Menü auf dem OLED
(bisher zeigte das Display nur Icons — hier bewusste Ausnahme, siehe
[Code/alarm_system/alarm_system.ino](../Code/alarm_system/alarm_system.ino#L885)):

- `1` Karte anlernen — auflegen genügt, kein manuelles Abtippen der Hex-UID
  mehr (das war vorher nötig, siehe `rfid_test.ino`)
- `2` Liste durchblättern (`#`), Karte löschen (`D`)
- `*` Menü verlassen; nach `ADMIN_IDLE_TIMEOUT_MS` (20 s) auch automatisch

Eine falsche Admin-PIN läuft über denselben `accessDenied()`-Pfad wie eine
falsche normale PIN — zählt also zu den 3 Fehlversuchen und löst genauso
Alarm aus (Bruteforce-Schutz für beide PINs einheitlich).

`MAX_STORED_UIDS` bewusst klein (8) gewählt wegen des knappen SRAMs (siehe
Memory Note in CLAUDE.md) — mehr Platz wäre im EEPROM (1024 Byte) locker da,
das RAM ist der eigentliche Engpass.

Vor der Änderung wurde eine Kopie der alten Version unter
`Code/alarm_system/alarm_system.ino.bak` gesichert.

**Offener Punkt:** Wie in Eintrag 4 — kein `arduino-cli` auf diesem Rechner,
der Sketch wurde nicht kompiliert. Vor dem Hochladen in der Arduino IDE
verifizieren und danach die Punkte aus dem Plan durchgehen (u. a.: passt
`free SRAM` noch, wandert die bestehende `DEFAULT_UIDS`-Karte korrekt ins
EEPROM, funktioniert Anlernen/Löschen, löst 3x falsche Admin-PIN den Alarm
aus, übersteht eine neue Karte ein erneutes Hochladen).

---

## 7. Prompt — RFID-Reset (22.09.2026)

> Unsere Lehrerin hat bei einer anderen Gruppe angemerkt, dass sie keinen
> RFID-Reset haben, da sich das RFID-Modul wohl öfters mal aufhängen kann.
> Wie könnten wir sowas bei uns einbauen, bzw. ist das überhaupt nötig? Falls
> ja könnte man da ja auch z. B. den Buchstaben B beim Tastenfeld setzen.

### Antwort

Ja, sinnvoll: RC522-Klone können SPI-seitig hängen bleiben (`VersionReg`
antwortet dann wieder mit `0x00`/`0xFF` statt `0x91`/`0x92`), erkennbar an
Karten, die plötzlich nicht mehr gelesen werden — sonst hilft nur ein
kompletter Neustart des Uno. `RST_PIN` (A1) ist bei uns ohnehin schon
verdrahtet, ein Reset zur Laufzeit ist also reine Software.

Rückfrage, ob nur manuell per Taste, zusätzlich automatisch im Hintergrund,
oder gar nicht — Antwort: nur manuell. Umgesetzt in
[../Code/alarm_system/alarm_system.ino](../Code/alarm_system/alarm_system.ino):

- Neue Funktion `resetRfid()` (`PCD_Reset()` + `PCD_Init()`, danach
  `VersionReg` neu geprüft und `rfidOk` aktualisiert; OK-/Fehlerton als
  Feedback)
- Taste `B` im Zustand UNSCHARF ruft `resetRfid()` auf — bisher unbelegt,
  analog zur `A`-Abfrage fürs Admin-Menü (nur bei `entryLen == 0`)
- Kopf-Kommentar im Sketch und [../CLAUDE.md](../CLAUDE.md) (Abschnitt
  „Sketches") entsprechend ergänzt

**Offener Punkt:** wie in den vorherigen Einträgen nicht kompiliert (kein
`arduino-cli` auf dem Rechner) — vor dem nächsten Hochladen in der Arduino
IDE prüfen, außerdem am echten Aufbau testen, ob `B` den Reader nach einem
gezielten Verbindungsabbruch (z. B. RST kurz trennen) tatsächlich wiederbelebt.

---

## 8. Prompt — 3D-Animationen und neue README (23.09.2026)

> Schaue dir dieses Github Repo von einem freund an:
> https://github.com/BBZ-AIFS51/LF7-MiniCasino
>
> Ich möchte das in dem Github repo von diesem Projekt auch so coole 3d
> animationen wie bei denen sind. Verwende dafür unsere dokumentation. Dabei
> kannst du Auch gleich die README unseres Projekts einmal komplett überarbeiten

### Antwort

Das MiniCasino-Repo nutzt zwei Dinge: animierte SVG-Grafiken direkt in der
README (CSS-Animationen, laufen auch auf GitHub) und einen three.js-3D-Viewer,
der über GitHub Pages läuft. Beides gibt es jetzt auch bei uns, aufgebaut aus
CLAUDE.md, aufbau.md, anleitung.md, dem Schaltplan und der Firmware:

- [../docs/banner.svg](../docs/banner.svg): isometrisches Gerät, das in 10 s
  einmal UNSCHARF → PIN → SCHARF → ALARM durchläuft. Herz und Totenkopf mit
  denselben Koordinaten wie `drawHeart()`/`drawSkull()`, die Alarm-Anzeige
  invertiert wie im Sketch, dazu eine schwebende RFID-Karte.
- [../docs/how-it-works.svg](../docs/how-it-works.svg): Zustandsautomat mit
  laufenden Pfeilen, dem jeweils aktiven Zustand und Fortschrittsbalken für
  10 s / 30 s.
- [../docs/wiring.svg](../docs/wiring.svg): Verdrahtung am Uno, Signalpulse
  zeigen die Richtung, Hinweis auf 3,3 V beim RC522.
- [../docs/viewer/index.html](../docs/viewer/index.html): 3D-Modell des
  Steckbrett-Aufbaus nach dem Schaltplan. Die Firmware-Logik ist 1:1 nach
  JavaScript übertragen (Zustände, Zeiten, Töne über WebAudio, OLED als
  128x64-Framebuffer mit denselben GFX-Aufrufen, Admin-Menü, EEPROM im
  localStorage). Tasten, Karten und PIR sind anklickbar, Signalpulse laufen
  über die Kabel. Im Modell gelten Demo-PINs (`1234`/`0000`), nicht die echten.
- [../.github/workflows/pages.yml](../.github/workflows/pages.yml): veröffentlicht
  den Viewer auf GitHub Pages.
- [../README.md](../README.md) komplett neu geschrieben.

Getestet: SVGs und Viewer im Edge (headless) gerendert, die Viewer-Logik mit
einem Skript durchgespielt (PIN, Ausgangszeit, Bewegung → Alarm,
3 Fehlversuche, Admin-PIN, Karte anlernen/löschen, 7-Byte-UID abgelehnt,
Eingabe-Timeout). Alle Prüfungen sind bestanden.

**Offener Punkt:** GitHub Pages muss einmalig unter *Settings → Pages →
Source: GitHub Actions* aktiviert werden. Der Fehlerton dauert laut Sketch
`ERROR_TONE_MS = 2000` (2 s), Kommentare und CLAUDE.md sagen noch 3 s.

---

## 9. Prompt — README, Grafiken und Viewer auf Englisch (23.09.2026)

> Ändere die Readme auf englisch
>
> Ja stelle auch den viewer auf englisch um und pushe alles dann

### Antwort

[../README.md](../README.md) ins Englische übersetzt (Inhalt unverändert,
deutsche Doku-Links mit „(German)“ markiert). Alle Texte in den drei SVGs unter
[../docs/](../docs/) und die komplette Oberfläche des 3D-Viewers (Seitenleiste,
Tooltips, Beschriftungen, Kartenaufdrucke) sind jetzt englisch. Die OLED- und
Serial-Texte waren schon englisch, weil sie aus dem Sketch stammen. Grafik und
Viewer danach erneut gerendert und geprüft.

---

## 10. Prompt — Gehäuse für den 3D-Druck (23.09.2026)

> Plane und entwerfe ein Gehäuse. Das Gehäuse soll 3D gedruckt werden. Ich habe
> 0 Erfahrung was sowas angeht.
>
> Wichtig ist, dass der Bewegungssensor auf der anderen seite sein muss, also
> quasi ist alles vorne an einer tür/Türrahmen und auch der anderen seite ist
> der bewegungssensor, sodass er halt erst was erkennt wenn man den raum
> betritt und nicht auslöst wenn man nur an den türrahmen rantritt um es zu
> entsperren.
>
> Plane erst das Gehäuse, dann entwerfe es

### Antwort

Zwei Gehäuse statt einem: **Bedienteil** außen neben der Tür (Uno, Keypad,
OLED, RC522, Buzzer, 90 × 176 × 45 mm) und **Sensorteil** innen im Raum
(HC-SR501, 52 × 44 × 35 mm), verbunden über ein 3-adriges Kabel. Der PIR sieht
nur in direkter Sichtlinie, die Wand verdeckt also die Person am Bedienteil.

- [gehaeuse.md](gehaeuse.md): Planung (Konzept, Aufteilung, Montageort) und
  Einsteiger-Anleitung (Nachmessen, Slicen, Einkaufsliste, Zusammenbau,
  Anpassen in OpenSCAD).
- [../Gehaeuse/gehaeuse.scad](../Gehaeuse/gehaeuse.scad): parametrisches
  OpenSCAD-Modell, alle Maße oben als Variablen.
- [../Gehaeuse/stl/](../Gehaeuse/stl/): vier fertige Druckteile, bereits in
  Druckrichtung, ohne Stützstrukturen druckbar.

Mit OpenSCAD 2021.01 gerendert: alle vier STLs sind geschlossen („Simple:
yes“). Die Frontansicht wurde auf nicht gespiegelte Gravuren geprüft.
**Offener Punkt:** Die Modulmaße stammen aus Datenblättern und sind nicht am
echten Aufbau gemessen. Außerdem ist noch nichts gedruckt.

---

## 11. Prompt — Sensor schräg zur Tür (29.09.2026)

> Passe montage.svg so an, dass der Sensor den Eingang abschirmt (grob im
> Bild angezeichnet). Passe außerdem sensor.png und die 3D-Dateien so an,
> dass der Sensor ein wenig angewinkelt an der Wand sitzt, sodass er den
> kompletten Eingang abschirmt.

### Antwort

Neues Druckteil **Keil** (`sensor_wedge`, 30°, 5–31 mm dick): wird mit zwei
Laschen an die Wand geschraubt, das unveränderte Sensor-Rückteil sitzt mit
2 Schrauben 3 × 10 mm darauf. Das dünne Ende zeigt zur Tür; bei 110°
Öffnungswinkel liegt die türseitige Kante des Erfassungsbereichs dann fast
parallel zur Wand, der ganze Eingang ist im Sichtfeld. Für die andere Türseite
wird der Keil um 180° gedreht.

- `montage.svg`: Erfassungsbereich um 30° zur Tür gedreht, Keil eingezeichnet.
  Außerdem das Türscharnier auf die andere Seite gelegt — sonst stünde die
  geöffnete Tür genau zwischen Sensor und Eingang.
- `sensor.png`, `explosion.png`, `zusammengebaut.png` neu gerendert,
  `stl/sensor_wedge.stl` neu (geschlossen, „Simple: yes“). Die übrigen STLs
  sind unverändert.
- [gehaeuse.md](gehaeuse.md): Keil, Montage, Einkaufsliste ergänzt.

---

## 12. Prompt — Sensor noch stärker zur Tür (29.09.2026)

> Noch mehr die Tür abdecken, sodass sich der Sensorbereich stark mit der
> Wand überschneidet.

### Antwort

Keil von 30° auf **60°** (`su_angle`), jetzt 5–50 mm dick. Die türseitige
Kante des Erfassungsbereichs läuft damit ca. 25° in die Wand hinein, die
andere zeigt fast gerade in den Raum. Damit die Schraubenlöcher am dicken
Ende nicht hinten aus dem Keil kommen, hat er dort 4 mm zusätzliches Material
(`wedge_back`). `montage.svg` (Kegel an der Wandaußenseite abgeschnitten, weil
der PIR nicht durch die Wand sieht), `sensor.png`, `explosion.png`,
`zusammengebaut.png` und `stl/sensor_wedge.stl` („Simple: yes“) neu erzeugt.

---

## 13. Prompt — Vorschaubilder, Gehäuse im 3D-Viewer, Social Preview (30.09.2026)

> 1. Überarbeite Optisch nochmal die Vorschauen für das 3D-Druck Modell.
> 2. Ergänze beim 3D-Modell im Browser noch einen Tab, in welchem das ganze
>    nicht nur lose da liegt, sondern auch im Gehäuse ist. Das Gehäuse soll bei
>    diesem Modell dann quasi durchsichtig oder umschaltbar sein
> 3. Erstelle ein Passendes Social Media Preview nach den vorgaben von gitbhub

### Antwort

**Gehäuse im 3D-Viewer:** neuer Tab **Enclosure** (Direktlink
`…/LF7-Projekt_GAS/#enclosure`). Bedienteil vorne auf einem Demo-Brett (spielt
die Wand), Sensorteil auf dem 60°-Keil auf der Rückseite, 3-adriges Kabel durch
das Brett. Innen sitzen Uno, Keypad, OLED, RC522, Buzzer und ein Mini-Breadboard
an den Positionen aus `gehaeuse.scad`, alle Kabel sind verlegt. Das Gehäuse lässt
sich **Solid / X-ray / Hidden** schalten und mit **Open** aufklappen. Die
Firmware läuft weiter: Tasten, Karten (fliegen ans RFID-Feld), Bewegungsmelder
(Signal läuft sichtbar übers Kabel, der Erfassungsbereich leuchtet auf).
Die Gehäuseteile sind keine Nachbauten, sondern die echten STL-Dateien:
`tools/stl2viewer.mjs` packt sie kompakt in `docs/viewer/enclosure.js` (233 KB,
funktioniert auch offline). Nebenbei die Befestigungslöcher des Uno im Viewer
auf die echten R3-Maße korrigiert, damit er auf den Abstandshaltern sitzt.

**Vorschaubilder:** alle sechs Bilder in `Gehaeuse/bilder/` neu, jetzt im Stil
der README-Grafiken (dunkler Hintergrund, weiche Schatten, Studio-Licht,
Beschriftungen auf Deutsch) und mit den detaillierten Bauteilen aus dem Viewer
statt der groben OpenSCAD-Platzhalter. Neu dazu `druckplatte.png`: alle fünf
Teile so, wie sie auf dem Druckbett liegen (in `gehaeuse.md` bei „Slicen“).
Erzeugt werden die Bilder von `tools/render.mjs` über den Viewer (Playwright),
optional mit pngquant verkleinert (je 35–115 KB).

**Social Preview:** `docs/social-preview.png`, 1280 × 640 px (GitHub-Empfehlung,
Minimum 640 × 320), PNG unter 1 MB (135 KB), wichtige Inhalte mit Abstand zum
Rand. Titel, Kurzbeschreibung und die vier Funktionen wie im Banner, rechts das
Gehäuse im X-ray-Modus. Vorlage: `tools/social-preview.html`. **Muss von Hand
hochgeladen werden:** Repository → Settings → General → Social preview → Edit →
Upload an image (dafür gibt es keine API).

---

## 14. Prompt — Banner und Social Preview mit Gehäuse (30.09.2026)

> dann aktualisiere auch docs/banner.svg, sodass auch dort sowie auf dem social
> preview banner das ganze im gehäuse drauf ist

### Antwort

- `docs/banner.svg`: Statt der flachen Platine zeigt das Banner jetzt das
  Bedienteil im Gehäuse (isometrisch, stehend) und daneben das Sensorteil auf
  dem 60°-Keil. Alle Positionen stammen aus `gehaeuse.scad`: OLED-Fenster,
  Schalllöcher, „GAS“- und „RFID“-Gravur, Keypad, Kabelschlitz, Schrauben.
  Die Animation läuft wie vorher: Herz, PIN-Eingabe mit Tastendrücken,
  Totenkopf, Alarm mit Blinken, rotem Schein und Ringen an Buzzer und
  Bewegungsmelder. Die Karte schwebt vor dem RFID-Feld. Weiterhin reines SVG
  mit CSS-Animation (19 KB), keine eingebetteten Bilder.
- `docs/social-preview.png`: Gehäuse jetzt massiv statt X-ray, damit klar das
  fertige Gerät zu sehen ist (1280 × 640, 110 KB). Muss danach wieder unter
  Settings → General → Social preview hochgeladen werden.

---

## 15. Prompt — Holo-Look für Banner und Social Preview (30.09.2026)

> Mace es so im holo look, also durchsichtig wie auf dem social preview
> *(dazu ein Screenshot des Social Preview mit dem durchsichtigen X-ray-Gehäuse)*

### Antwort

- `docs/banner.svg` zeigt das Gehäuse jetzt im X-ray-Look: Bedienteil und
  Sensorteil durchsichtig, innen sind Uno, OLED, RC522, Breadboard und die
  Kabel zu sehen. Die Grafik ist ein Render aus dem 3D-Viewer, als Bild ins
  SVG eingebettet (120 KB). Die Animation liegt als SVG-Ebenen passgenau
  darüber: OLED (Herz → `****` → Totenkopf → Alarm), Tastendrücke, pulsierendes
  RFID-Feld, Karte, Ringe an Buzzer und Bewegungsmelder im Alarm.
- Das Banner wird jetzt erzeugt: `node tools/render.mjs banner` füllt die
  Vorlage `tools/banner.svg`. Die Lage der Ebenen rechnet das Skript aus dem
  3D-Modell aus (Punkte der Frontplatten werden auf das Bild projiziert).
- `docs/social-preview.png` wieder mit durchsichtigem Gehäuse (136 KB), wie
  vorher.

---

## 16. Prompt — Falsche Eingabe bricht den Alarm ab (06.10.2026)

> Wenn der Alarm ausgelöst wurde und man einen Falschen Code oder Falsche
> karte eingibt. Dann geht kurz der Buzzer mit dem "Falsch" Ton, der alarm
> geht aber nicht weiter danach.
>
> Der Alarm soll während die Anlage ausgelöst ist natürlich nicht unterbrochen
> oder abgebrochen werden können, außer durch die eingabe des richtigen
> Codes/Karte

### Antwort

**Ursache:** `accessDenied()` hat bei jeder Fehleingabe `startSound(SOUND_ERROR)`
gerufen. Das hat die Sirene durch den Fehlerton ersetzt. Nach dessen Ende war
Stille, obwohl der Zustand noch ALARM war.

**Fix:** In
[../Code/alarm_system/alarm_system.ino](../Code/alarm_system/alarm_system.ino)
kehrt `accessDenied()` im Zustand `STATE_ALARM` sofort zurück. Die Sirene läuft
weiter, es gibt keinen Fehlerton, keinen Neustart des Alarms und keinen
gezählten Fehlversuch. Nur die richtige PIN oder eine bekannte Karte beendet
den Alarm (über `accessGranted()`). Serial meldet
`[ALARM] wrong entry ignored, siren keeps running`. Gleiche Änderung im
3D-Viewer ([../docs/viewer/index.html](../docs/viewer/index.html)) und ein Satz
in [../CLAUDE.md](../CLAUDE.md).

Unverändert: Nach `ALARM_MS` (30 s) geht die Sirene weiterhin von selbst aus
und die Anlage ist wieder scharf (so in Eintrag 1 gewünscht).

**Offener Punkt:** nicht kompiliert und nicht am Aufbau getestet.

---

## 17. Prompt — Projekt-Wiki (06.10.2026)

Vorher in derselben Sitzung: Vorschläge, wie man das GitHub-Wiki sinnvoll
nutzen kann, ein Plan für die Projektdokumentation und welche
Gestaltungsmittel das Wiki erlaubt. Dann:

> Wiki page ist erstellt. Tob dich aus.
>
> Plane erst genau was du reinpacken willst, damit nichts vergessen wird.
> Packe platzhalter für dinge rein die wir später reinschreiben sollen. Halte
> dich an die vorgaben der claude.md im repository.
>
> Die Reflexion schreiben wir später, packe einen platzhalter rein
> Der Entwicklungsverlauf aus entwicklungsverlauf.md ist wichtig. Er soll schön
> visualisiert in der Wiki auftauchen.

### Antwort

Das Wiki (eigenes Git-Repo `LF7-Projekt_GAS.wiki.git`) enthält jetzt die
Projektdokumentation auf Deutsch: Home, Projektauftrag, Team und Rollen,
Zeitplan, Kosten, Umsetzung, Entwicklungsverlauf, KI-Einsatz, Fazit und
Reflexion, dazu Seitenleiste und Fußzeile.

- **Keine doppelte Technik-Doku:** Pins, Code und Bauanleitung bleiben im
  Repository, das Wiki verlinkt darauf. Bilder werden direkt aus dem Repo
  eingebunden, nicht kopiert.
- **Entwicklungsverlauf:** Zeitleiste nach Sitzungen, ein Diagramm, wie die
  Prompts aufeinander aufbauen, Verteilung nach Themen und pro Prompt eine
  Karte (Anlass, Prompt im Wortlaut zum Aufklappen, Ergebnis, offene Punkte,
  Link auf den vollen Eintrag hier).
- **Diagramme** als Mermaid direkt im Wiki: Gantt-Diagramm (Ist-Ablauf),
  Systemüberblick, Zustandsautomat, Arbeitsablauf mit der KI.
- **Platzhalter** (`✏️ TODO`) für alles, was nur das Team weiß: Team und
  Rollen, Projektauftrag im Wortlaut, Preise, Soll-Zeitplan, Fotos und die
  Reflexion.
- [../CLAUDE.md](../CLAUDE.md) beschreibt das Wiki jetzt und sagt, was bei
  Änderungen mitgezogen werden muss. Die README verlinkt es.

**Offener Punkt:** Die Prompts 1–6 sind hier nicht einzeln datiert. Im
Gantt-Diagramm stehen sie deshalb als ein Zeitraum vom 08.09. bis 22.09.

---

## 18. Prompt — Projektdoku nach den Vorgaben (06.10.2026)

Mit angehängt: die Vorgaben der Lehrkraft „Projektdokumentation und
Präsentation“ (zehn Kapitel von Deckblatt bis Quellenverzeichnis, Regeln zum
KI-Einsatz, Ablauf der Präsentation).

> Das hier sind unsere Projektvorgaben. Du kannst ja in der Wiki nochmal den
> Rest vervollständigen den du da noch raus nehmen kannst.
>
> Entwerfe einen Plan/Idee wie man die ganze abgabe des Projekts gestalten
> könnte

### Antwort

Das Wiki folgt jetzt den zehn Kapiteln der Vorgabe. Seitenleiste und
Startseite sind danach nummeriert, jede Kapitelseite hat Vor-/Zurück-Links.

| Kapitel | Wiki-Seite |
|---|---|
| 1 Deckblatt | `Home` (Titel, Gruppe, Klasse, Datum als ✏️ TODO) |
| 2 Idee und Zielsetzung | `Idee-und-Zielsetzung` (vorher `Projektauftrag`) |
| 3 Funktionsbeschreibung | `Funktionsbeschreibung` (neu: Alltag, Zustände, Rückmeldungen, Admin-Menü) |
| 4 Verwendete Bauteile | `Verwendete-Bauteile` (neu) |
| 5 Aufbau und Schaltplan | `Aufbau-und-Schaltplan` (neu: Schaltplan, Pin-Zuordnung, Platz fürs Foto) |
| 6 Sourcecode | `Sourcecode` (neu: Dateiliste, Konstanten) |
| 7 Wichtige Codeabschnitte | `Wichtige-Codeabschnitte` (neu: 8 Abschnitte mit kurzen Auszügen) |
| 8 Herausforderungen | `Herausforderungen` (neu: Situation, Ursache, Lösung pro Bauteil) |
| 9 Fazit und Ausblick | `Fazit-und-Ausblick` (vorher `Fazit-und-Reflexion`) |
| 10 Quellenverzeichnis | `Quellenverzeichnis` (neu) |

Team, Zeitplan, Kosten, Projektphasen (vorher `Umsetzung`), Entwicklungsverlauf
und KI-Einsatz stehen als Anhang.

- **Prompts nicht abdrucken:** Die Vorgabe verbietet Prompts in der
  Dokumentation. Die Prompts im Wortlaut sind aus dem Wiki entfernt, die
  Karten im Entwicklungsverlauf heißen „Schritt“ statt „Prompt“.
- **Technik im Wiki:** Die Vorgabe verlangt Pin-Zuordnung und Code-Erklärungen
  in der Dokumentation. Die Regel „keine Technik-Doku im Wiki“ in
  [../CLAUDE.md](../CLAUDE.md) ist entsprechend angepasst.
- **Korrektur:** Neben D0/D1 ist am Uno auch A3 noch frei (CLAUDE.md und
  README sagten „nur D0/D1“).
- Dazu ein Vorschlag für die gesamte Abgabe (Abgabepaket, Präsentation,
  Live-Demo), nur im Chat.

**Offene Punkte:** Klären, ob dieses Protokoll mit den Prompts im Wortlaut als
Anhang erlaubt ist. Fehlerton weiterhin 2 s statt der geforderten 3 s.

---

## 19. Prompt — Wiki automatisch veröffentlichen (06.10.2026)

Vorher: Claude Code kann aus der Cloud-Sitzung nicht direkt ins Wiki-Repo
pushen, die Seiten mussten als ZIP von Hand hochgeladen werden. Auf die Frage

> wie kann ich am besten die wiki aktualisieren, ohne alles manuell auf github
> zu pasten

kam der Vorschlag, die Seiten im Repo abzulegen und per GitHub Action zu
veröffentlichen. Dann:

> Ja dann mach das, also setze es um mit dem workflow usw

### Antwort

- **[../wiki/](../wiki/)** enthält jetzt alle 18 Wiki-Seiten (Stand aus
  Eintrag 18). Jede Seite beginnt mit einem HTML-Kommentar, dass sie aus
  diesem Ordner erzeugt wird, die Fußzeile hat einen Link „Wiki bearbeiten“.
- **[../.github/workflows/wiki.yml](../.github/workflows/wiki.yml)** läuft bei
  jedem Push nach `main`, der `wiki/` ändert (oder von Hand über „Run
  workflow“): Wiki-Repo klonen, `wiki/` hineinspiegeln (alles außer `.git` löschen, dann kopieren),
  committen, pushen. Kein fremdes Action-Paket, nur der eingebaute
  `github.token` mit `contents: write`. Ohne Änderungen wird nichts committet.
- Weil gespiegelt wird, verschwinden die umbenannten alten Seiten
  (Projektauftrag, Umsetzung, Fazit und Reflexion) beim ersten Lauf aus dem
  Wiki.
- Hinweise in den Seiten angepasst: eigene Bilder nach `wiki/images/`, Einbindung
  per `raw.githubusercontent.com`-URL.
- [../CLAUDE.md](../CLAUDE.md) und README beschreiben den neuen Ablauf.

**Wichtig fürs Team:** Das Wiki ab jetzt nur noch im Ordner `wiki/` bearbeiten
(auf GitHub: Datei öffnen → Stift-Symbol). Änderungen im Wiki-Web-Editor werden
beim nächsten Lauf überschrieben.

---

## 20. Prompt — Batterie an VIN und Mini-Breadboard (28.10.2026)

Mit angehängt: ein Foto des gedruckten Rückteils mit eingeschraubtem Uno und
eingeklebtem Mini-Breadboard (SYB-170).

> Steht in der claude.md eigentlich, das in @MDs/entwicklungsverlauf.md bzw
> @wiki/Entwicklungsverlauf.md dokumentiert werden soll?
>
> Dann zum eigentlichen, wir haben jetzt das gehäuse gedruckt und machen
> folgende änderung: wir werden den arudino anders mit strom versorgen und zwar
> per Batterie, aber nicht über den normalen stromanschluss sondern über den
> vin pin, weil sonst die batterie oder das kabel außerhalb des kastens wäre.
> Passe bitte alles im projekt an was damit zu tun hat. vergesse nix. Wir haben
> jz außerdem folgendes breadboard verbaut, passe bitte auf dieses die
> verkabelung an und auch alle dateien die damit zu tun haben.

### Antwort

**Zur Frage:** Nur indirekt. [../CLAUDE.md](../CLAUDE.md) sagte, was bei einem
neuen Eintrag hier im Wiki nachzuziehen ist, aber nicht, dass jeder Prompt
einen Eintrag bekommt. Das steht jetzt als eigene Regel unter „Konventionen“.

**Stromversorgung:** 9-V-Block innen links neben dem Mini-Breadboard, auf der
schmalen Seite, Clip oben. Rot → VIN, schwarz → GND, jeweils über das
Breadboard. Wichtig dabei:

- **VIN hat keinen Verpolungsschutz**, die Schutzdiode sitzt nur hinter dem
  Hohlstecker. Vertauscht = Uno kaputt.
- VIN braucht 7–12 V. Laufzeit grob 3–5 h (ca. 100 mA bei ~400–500 mAh),
  reicht für Tests und die Vorführung. Aus = Clip abziehen.
- USB darf zum Hochladen gleichzeitig stecken, der Uno schaltet automatisch um.
- Die Hohlstecker-Öffnung im gedruckten Rückteil bleibt einfach frei, die
  Druckteile ändern sich nicht.

**Steckplan Mini-Breadboard** (17 Spalten, je 2 × 5 Löcher, keine Schienen):
Spalte 13 oben = +5 V (Uno 5V, OLED, Buzzer, Sensor), Spalte 15 oben = GND
(dieselben + Batterie −), Spalte 17 unten = +9 V (Batterie +, Brücke → VIN).
Die 9 V liegen bewusst auf der anderen Hälfte, weit weg von der 5-V-Spalte.
Signale gehen weiter direkt an den Uno.

Geändert bzw. neu:

- **Neu:** [../Schaltplan/steckplan_gehaeuse.svg](../Schaltplan/steckplan_gehaeuse.svg),
  von Hand gezeichneter Steckplan. Der Cirkit-Schaltplan zeigt weiterhin den
  Versuchsaufbau (Batterie am Hohlstecker), die Quelle liegt nicht im Repo.
- [../docs/viewer/index.html](../docs/viewer/index.html): Batterie in beiden
  Tabs an VIN statt am Hohlstecker. Im Tab Enclosure sitzt sie im Gehäuse, das
  Breadboard hat die 9-V-Spalte und die neue Belegung. Neuer Legenden-Eintrag.
- [../docs/wiring.svg](../docs/wiring.svg): Batterie an VIN, VIN-Pin ergänzt.
  Dabei korrigiert: Neben D0/D1 ist auch A3 frei.
- [../Gehaeuse/gehaeuse.scad](../Gehaeuse/gehaeuse.scad): nur Kommentare und
  Vorschau-Dummys für Breadboard und Batterie, die Druckgeometrie ist
  unverändert (keine neuen STLs nötig).
- Bilder neu gerendert: `explosion.png`, `rueckteil.png` (Label
  „Hohlstecker (frei)“), `zusammengebaut.png`, `docs/social-preview.png`,
  `docs/banner.svg`.
- Doku: [../CLAUDE.md](../CLAUDE.md), [aufbau.md](aufbau.md),
  [gehaeuse.md](gehaeuse.md) (neuer Abschnitt Stromversorgung, Einkaufsliste,
  Zusammenbau), [anleitung.md](anleitung.md) (Ein/Aus, Batteriewechsel),
  [../README.md](../README.md) und das Wiki (Aufbau und Schaltplan, Bauteile,
  Kosten, Herausforderungen, Status „gedruckt“, Foto des Rückteils).

**Offene Punkte:**

- Nicht am Aufbau getestet. Vor dem ersten Anstecken der Batterie die Polung
  an VIN prüfen.
- Die PDF-Anleitung in `Anleitung/` muss aus `anleitung.md` neu erzeugt werden
  (neuer Abschnitt Stromversorgung).
- `SCHALTPLAN.png/.svg` im Cirkit Designer auf VIN umstecken und neu exportieren.
- Social Preview neu hochladen (Settings → General → Social preview).
- Laufzeit der Batterie einmal messen. `Teile.xlsx` enthält Batterie und
  Breadboard noch nicht.

---

## 21. Prompt — Schraubzapfen am Sensorteil brechen ab (03.11.2026)

> Passe @Gehaeuse/stl/sensor_front.stl etwas an. Die aufnahmen für die
> schrauben vom sensor sind zu instabil, selbst bei kleinen schrauben brechen
> sie ab.

### Antwort

**Ursache:** Die beiden Zapfen für den HC-SR501 waren freistehende Zylinder
mit Ø 4 mm und einem 1,6-mm-Vorbohrloch, also nur 1,2 mm Wand bei 3 mm Höhe.
Dazu war das Loch nur 4 mm tief (3 mm Zapfen + 1 mm Deckel). Eine M2×6-Schraube
ragt nach der 1,2-mm-Platine aber 4,8 mm hinein, lief also auf Grund und hat
den Zapfen zusätzlich auseinandergedrückt.

**Änderung** in [../Gehaeuse/gehaeuse.scad](../Gehaeuse/gehaeuse.scad),
`sensor_front()`:

- Nach innen ist kein Platz (der 24 × 24 mm große Linsenrahmen des Sensors
  liegt direkt am Zapfen an). Deshalb wächst jeder Zapfen **nach außen zu
  einem massiven Steg**, der bis in die Lippe des Deckels reicht (8 mm breit).
  Der Zapfen hängt damit nicht mehr frei am Deckel, sondern ist mit Deckel und
  Lippe verbunden.
- Vorbohrloch auf 4,8 mm vertieft (bis 0,6 mm vor die Sichtseite), M2×6 passt
  jetzt ganz hinein.

Neu erzeugt: `Gehaeuse/stl/sensor_front.stl` (OpenSCAD 2021),
`docs/viewer/enclosure.js` und `Gehaeuse/bilder/druckplatte.png`. Die anderen
Bilder zeigen die Innenseite des Sensordeckels nicht und blieben unverändert.

**Offene Punkte:**

- `sensor_front.stl` neu drucken (≈ 30 min) und mit dem Sensor testen.
- `druckplatte.png` ist unkomprimiert (~490 kB statt ~120 kB), weil auf dem
  Rechner kein `pngquant` installiert ist. Bei Gelegenheit mit `pngquant` neu
  rendern.

---

## 22. Prompt — Batterie im Schaltplan an VIN (03.11.2026)

> commit alles, auf main
>
> Fixe vorher noch dem @Schaltplan/SCHALTPLAN.svg , dort ist die batterie noch
> nicht auf VIN angeschlossen

### Antwort

Offener Punkt aus Schritt 20. Das Cirkit-Designer-Projekt liegt nicht im Repo,
deshalb ist der Export
[../Schaltplan/SCHALTPLAN.svg](../Schaltplan/SCHALTPLAN.svg) direkt bearbeitet:

- Die beiden grünen Leitungen Batterie → Hohlstecker entfernt.
- Neu: **rot** Batterie + → **VIN**, **schwarz** Batterie − → **GND** (der
  GND-Pin direkt neben VIN, auf dem auch die GND-Leitung des RC522 endet).
- Pin-Markierungen angepasst: VIN rot, Hohlstecker grau (frei).
- [../Schaltplan/SCHALTPLAN.png](../Schaltplan/SCHALTPLAN.png) aus dem SVG
  neu gerendert (gleiche Größe 3000 × 3039, Chromium über Playwright).

Doku: [../CLAUDE.md](../CLAUDE.md), [../README.md](../README.md), Wiki
(Aufbau und Schaltplan: Hinweis und TODO entfernt, Herausforderungen).

Danach alles aus Schritt 21 und 22 auf `main` committet.

**Offene Punkte:**

- Das Cirkit-Projekt selbst hat die Batterie noch am Hohlstecker. Wird von
  dort neu exportiert, ist die Änderung weg. Dann im Cirkit Designer umstecken.

---

## 23. Prompt — Abschlussplan (10.11.2026)

Mit angehängt: die Vorgaben der Lehrkraft „Projektdokumentation und
Präsentation“, jetzt mit Terminen (Abgabe Präsentation 24.11.2026, Start der
Präsentationen 01.12.2026, Abgabe Projektdokumentation 15.12.2026).

> Plane wie wir die Abgabe unseres Projekts gestalten, also Plane es komplett
> durch. Wir haben auf der anderen Branch zwar schon zum test eine Präsentation
> mit dir erstellt. Die Präsentation an sich machen wir aber nochmal neu und
> stellen sie ganz ans ende, damit es einen roten faden gibt.
>
> Also Plane einmal die komplettn abschluss des Projekts durch, was noch alles
> gemacht werden muss usw.

### Antwort

Neuer Plan [abschlussplan.md](abschlussplan.md) mit Rückwärtsplanung ab den
drei Terminen. Grundidee für den roten Faden: Da die Präsentation **vor** der
Doku abgegeben wird, wird zuerst das Gerät fertig, dann die Doku inhaltlich,
und erst daraus die Präsentation gebaut. Nach dem Vortrag fließt das Feedback
in die Doku.

| Phase | Bis | Inhalt |
|---|---|---|
| 0 Klären | 13.11. | Fragen an die Lehrkraft: Abgabeform Doku/Code/Präsentation, Prompt-Protokoll als Anhang, Termin, Zitierformat |
| 1 Gerät | 15.11. | Fotos vor dem Zuschrauben, Einbau nach Steckplan, Testtabelle T1–T10 (u. a. Bugfix Schritt 16, RFID-Reset, SRAM-Wert, Laufzeit), Demo-Video |
| 2 Code-Freeze | 17.11. | Fehlerton 2 s/3 s entscheiden, `.bak` entfernen, Tag `v1.0` |
| 3 Doku | 20.11. | alle ✏️ TODO im Wiki, Kapitel für Kapitel mit Zuständigkeit (Team/Claude), Teile.xlsx, PDF-Anleitung, Social Preview |
| 4 Präsentation | 24.11. | neu bauen, Ablauf ≈ 22 min nach den Doku-Kapiteln mit Aufteilung auf zwei Personen, Demo-Drehbuch, Plan B (Video, 3D-Modell), PDF-Sicherung |
| 5 Proben | ab 01.12. | Durchläufe mit Stoppuhr, typische Prüfungsfragen, Packliste |
| 6 Abschluss | 15.12. | Feedback einarbeiten, Endkontrolle, ggf. PDF/ZIP-Export, Abgabe |

Dazu: Abgabepaket als Tabelle und was bewusst nicht mehr passiert (keine
neuen Funktionen nach dem Code-Freeze, kein Neudruck).

**Offene Punkte:**

- Fragen aus Phase 0 an die Lehrkraft stellen.
- Den Plan selbst nicht ins Wiki übernehmen, er ist eine Arbeitsliste fürs
  Team, kein Teil der Dokumentation.

### Nachtrag in derselben Sitzung

> Wir können ihr als abgabe das ganze repo schicken, die dokumentation soll als
> pdf sein und die präsentation ist egal, kann also html sein

### Antwort

Plan angepasst: neuer Abschnitt „Abgabeform“, Phase 0 abgehakt bis auf ZIP
oder Link, Prompt-Protokoll im Repository und Präsentationsrechner.

- **Doku als PDF:** Neue Aufgabe in Phase 3, ein Export-Skript
  `tools/wiki2pdf.mjs` früh zu bauen (Wiki-Seiten in Reihenfolge der
  Seitenleiste, Mermaid als Grafik, lokale Bilder, Sprünge im PDF) und ein
  Probe-PDF zu prüfen. Bekannte Stolpersteine: animierte SVGs zeigen nur ein
  Standbild, Emojis, aufklappbare Abschnitte. Ergebnis:
  `Projektdokumentation_GAS.pdf` im Repository.
- **Ganzes Repository als Abgabe:** Aufräumen in Phase 2 (`.bak` raus, Hinweis
  in `aufbau.md`, dass es der Stand vor dem RFID-Umbau ist, README mit
  Wegweiser für die Lehrkraft). Abgabe als ZIP vom Tag `v1.0`.
- **Präsentation als HTML:** eine Datei, offline lauffähig, in
  `praesentation/`. Keine PDF-Sicherung mehr nötig.
- Im Wiki eingetragen: Abgabedatum 15.12.2026 (Deckblatt, Fazit, Zielsetzung,
  Zeitplan mit den drei Terminen) und die Abgabeform im Kapitel Sourcecode.

### Zweiter Nachtrag

> Als link, zugriff braucht sie nicht, es ist öffentlich.
> @MDs/entwicklungsverlauf.md kann im repo bleiben, aber dann nicht in die doku
> pdf.
> Wir präsentieren denke ich auf meinem NB, die andere motion graphic
> präsentation die ich im anderen branch als test erstellt hatte läuft
> hierdrauf gut.
>
> Was sind noch alles für ToDos da?, wir wollen es am besten nach der
> reihenfolge im plan abarbeiten damit alles gut läuft

### Antwort

Plan angepasst: Abgabe als Link auf den Tag `v1.0` (vorher nicht angemeldet
prüfen), Arbeitsprotokoll bleibt im Repository, das PDF-Skript bindet es nicht
ein. Präsentation auf dem eigenen Notebook, Animationen und 3D laufen dort und sind
damit erlaubt, Packliste um Netzteil, HDMI und
Energiesparmodus ergänzt. In der Wiki-Karte zu Schritt 18 ist die offene Frage
zum Protokoll als geklärt markiert. Im Chat: alle offenen Aufgaben in der
Reihenfolge des Plans.

**Offene Punkte:** In Phase 0 sind nur noch der Präsentationstermin und das
Zitierformat offen.

---

## 24. Prompt — Phase 0 abgeschlossen, Fotos, Quellen nach IEEE (10.11.2026)

> Dann arbeiten wir in dieser Branch, bis alles soweit fertig ist und packen es
> dann auf main (wie nennt man das dann eig? PR?)
>
> Phase 0:
>
> 1. Wann wir dran sind ist egal, annahme ist der 01.12. Änder die dauer der
>    Präsentation insgesamt auf min. 15 minuten.
> 2. Nehm als Zitierformat einf so wie man es auch an der uni machen müsste
>    oder so
> 3. Nein die Protokolleinträge kommen nicht nach main, die branch lösch ich
>    irgendwann, ich hab da nur ein wenig rumgespielt. ignorier die branch einf
>    komplett.
>
> Phase 1:
>
> 5. Leg einen Ordner an in den ich die fotos einfügen kann
> 6. Batterie sollte funktionieren, leider hat heute niemand eine dabei also
>    können wir es grad nicht testen
> 7. Alles ist im gehäuse verschraubt und verkabelt, aber lose, also nicht an
>    einer holzplatte montiert, das wollen wir nächste woche
> 8. Abgesehen davon, das der drucker hier nicht der beste ist mussten wir bei
>    der frontplatte vom sensorgehäuse die verschraubungspunkte für den sensor
>    etwas erweitern, damit sie nicht abbrechen, das ist aber schon die
>    aktuelle datei im repo

### Antwort

Ja, das ist ein **Pull Request** (PR): Alles bleibt auf diesem Branch, zum
Schluss wird er per PR nach `main` gemergt. Bis dahin zeigt das GitHub-Wiki
noch den alten Stand.

**Phase 0 im Plan abgeschlossen:** Termin 01.12.2026 (Annahme), Präsentation
insgesamt mindestens 15 Minuten (Ablauf auf ≈ 17 Minuten gekürzt, Proben-Ziel
16–18), Zitierweise IEEE. Der Test-Branch wird ignoriert, alle Verweise darauf
sind aus Plan und Protokolleintrag 23 entfernt.

- **Quellenverzeichnis** auf IEEE umgestellt: Herausgeber, „Titel“, Art.
  [Online]. Verfügbar: URL [Zugriff am: …]. Neue Aufgabe in Phase 3: Quellen im
  Text mit [n] zitieren.
- **Neuer Ordner [../Fotos/](../Fotos/)** mit Fotoliste (Dateinamen, wofür,
  Status) und Anleitung zum Hochladen auf diesen Branch. Das vorhandene Foto
  `gehaeuse_innen.jpg` ist von `wiki/images/` dorthin umgezogen, alle Links,
  [../CLAUDE.md](../CLAUDE.md) und README angepasst. Fotos werden vor dem
  Einbinden verkleinert und ohne Metadaten gespeichert (GPS, das Repository ist
  öffentlich).
- **Phase 1 im Plan:** Einbau erledigt, neu: Montage auf der Holzplatte
  (KW 47), Batterie mitbringen, Tests T1–T9 gehen schon über USB. Phase 1 und
  Code-Freeze bis 20.11., Doku bis 22.11.
- **Wiki:** Gehäuse-Status (eingebaut, Test und Montage offen) in Zielsetzung,
  Fazit, Zeitplan und Projektphasen. Neue Herausforderung „Schraubpunkte am
  Sensordeckel zu schwach“ in Kapitel 8.

**Abweichung gemeldet (falsch, siehe Nachtrag):** In `gehaeuse.scad` und
`sensor_front.stl` dieses Branches hatten die Schraubpunkte noch 4 mm
Durchmesser.

### Nachtrag in derselben Sitzung

Mit angehängt: ein Screenshot von Commit `d9e3693` auf `main`
(„Stronger sensor screw posts, battery on VIN in the schematic“).

> wurde doch hier gemacht

### Antwort

Stimmt. Die verstärkten Schraubpunkte sind seit Schritt 21 (03.11.2026) auf
`main`. Dieser Branch war vom Stand davor abgezweigt, und `main` war vor dem
Vergleich nicht neu geholt worden. Deshalb `main` in den Branch gemergt:

- Die Einträge vom 03.11. behalten ihre Nummern 21 und 22. Die beiden
  Einträge dieser Sitzung heißen jetzt 23 und 24, im Wiki Schritt 23 und 24.
- Kapitel 8 beschreibt die Schraubpunkte jetzt mit der tatsächlichen Ursache
  (1,2 mm Wand, zu kurzes Schraubloch) und Lösung (massiver Steg bis zur
  Deckellippe, Loch für M2 × 6) aus Schritt 21. Der neu gedruckte Deckel ist
  eingebaut, die Platzhalter dazu sind entfernt.
- Schritt 22 hat schon den Schaltplan auf VIN umgestellt, die Aufgabe ist im
  Plan abgehakt.

**Offene Punkte:**

- Fotos hochladen, Batterie testen, Montage auf der Holzplatte.

---

## 25. Prompt — Phase 2: Aufräumen, Wiki gekürzt, Word statt Wiki-PDF (10.11.2026)

> Wir arbeiten im bestehenden Branch claude/trusting-knuth-awmzj8 weiter,
> nicht in einem neuen.
> Erst diesen Branch auschecken, dann origin/main holen und mergen, falls dort
> etwas Neues ist.
> Lies MDs/abschlussplan.md und die letzten Einträge in
> MDs/entwicklungsverlauf.md (23 und 24).
> Wir arbeiten den Plan Phase für Phase ab. Als Nächstes: <eure Aufgabe>

Branch ausgecheckt, auf `main` war nichts Neues. Weil die Aufgabe nur als
Platzhalter dastand, hat Claude die nächsten offenen Punkte aus dem Plan
aufgezählt und nachgefragt.

> Ich würde sagen, für die dokumentation die wir abgeben, nehmen wir nicht die
> wiki oder bauen sie um, sondern erstellen ein word dokument, so können wir
> auch angenehmer änderungen vornehmen. diese exportieren wir dann zum schluss
> einfach als pdf.
>
> Dann kannst du eig mit Phase 2 starten:
> Entfern sonst auch einfach aus der aktuellen wiki alles unnötige, das
> brauchen wir dann ja sowieso nicht für die abgabe. die nicht aktuelle
> aufbau.md auf den aktuellen stand bringen. In der readme kein wegweiser zur
> pdf, die geben wir am ende der lehrerin so mit.
> Der Fehlerton soll solange dauern wie es im aktuellen code steht
> @Code/alarm_system/alarm_system.ino .

Auf Rückfrage entschieden: Aus dem Wiki kommt das ganze Abgabe-Gerüst raus
(Seiten Team und Rollen, Zeitplan, Kosten, Fazit und Ausblick, Sourcecode,
alle ✏️-Platzhalter und die Kapitelnummern). Das Word-Dokument legt Claude
erst in Phase 3 an.

### Antwort

**Doku als Word-Dokument:** Plan umgestellt. Die Abgabe-Doku wird als
Word-Dokument geschrieben, am Ende als PDF exportiert und der Lehrkraft
zusammen mit dem Link gegeben. Statt des PDF-Skripts `tools/wiki2pdf.mjs`
steht in Phase 3 jetzt: Claude erzeugt eine Startfassung (`.docx`, zehn
Kapitel, Texte und Grafiken aus dem Wiki, offene Stellen markiert), danach
arbeitet das Team darin weiter. Was das Team ins Word-Dokument schreiben muss,
steht weiter in der Tabelle in Phase 3.

**Phase 2 erledigt (Claude-Teil):**

- **Fehlerton bleibt 2 s** (`ERROR_TONE_MS = 2000UL`). Viewer und Wiki
  hatten schon 2 s. Zwei Kommentare in
  [../Code/alarm_system/alarm_system.ino](../Code/alarm_system/alarm_system.ino)
  sagten noch „3 s“, korrigiert (nur Kommentare, kein Verhalten geändert).
- `Code/alarm_system/alarm_system.ino.bak` gelöscht.
- `Gehaeuse/bilder/druckplatte.png` von 488 auf 159 kB verkleinert (Palette
  mit 256 Farben, kein sichtbarer Unterschied; pngquant war nicht vorhanden).
- [aufbau.md](aufbau.md) neu geschrieben, auf Deutsch: Bauteile mit
  Kenndaten, Aufteilung auf Bedien- und Sensorteil, Pin-Belegung,
  Mini-Breadboard, Tastenbelegung, Hinweise (3,3 V, A2, SPI und Buzzer,
  Batterie an VIN). Die Cirkit-IDs und die alten Anweisungen an die KI sind
  raus, der alte Stand liegt in der Git-Historie.
- **Wiki gekürzt** auf ein Projekt-Wiki: Fünf Seiten gelöscht, die
  Konstanten-Tabelle aus „Sourcecode“ steht jetzt unter „Wichtige
  Codeabschnitte“. Auf allen Seiten Platzhalter, Kapitelnummern und
  Deckblatt-Angaben entfernt, Startseite und Seitenleiste neu, Navigation
  unten auf den Seiten angepasst, Quellenverzeichnis ohne die zwei leeren
  Einträge neu nummeriert. In „KI-Einsatz“ steht jetzt, dass 2 s bewusst so
  bleiben und dass alle Module ins Gehäuse passen. Alle Links im Wiki geprüft.
- README: Status des Gehäuses (gedruckt und eingebaut), Absatz zum Wiki
  angepasst. Kein Verweis auf das Doku-PDF.
- [../CLAUDE.md](../CLAUDE.md): Rolle des Wikis, `aufbau.md` ist aktuell,
  Fehlerton 2 s. [../Fotos/README.md](../Fotos/README.md): Fotos sind für
  Word-Doku, Wiki und Präsentation.

**Hinweis:** Am Ende von `alarm_system.ino` steht die Zeile `//Hugo war hier`
(aus Commit `8e4ef1c`). Sie stört nicht, ist aber Teil des abgegebenen
Codes. Nicht angefasst.

**Offene Punkte:**

- Phase 2, Team: Fehler aus den Tests beheben, Endstand hochladen, Tag `v1.0`.
- Ablage des Word-Dokuments festlegen (im Repository oder nur bei euch).
- Fotos, Tests T1–T10, Montage auf der Holzplatte (Phase 1).

### Nachtrag (11.11.2026)

> wo steht denn bitte das unsere lehrkraft 3s fordert? und warum sollten wir
> nur 2s machen?

> das thema hatten wir schon 3 mal und du hast mir mehfach versichert, dass
> alles mittlerweile gleich ist. Der Ton geht 2 Sekunden lang, du hast sogar in
> diesem chat selber geschrieben das du es in den md und so berichtigt hast

### Antwort

Die Lehrkraft fordert keine 3 s, das hatte Claude in der Zusammenfassung
falsch geschrieben. Die 3 s stammten aus dem ersten eigenen Prompt
(Schritt 1). Der Fehlerton dauert **2 s**, das ist festgelegt. Entfernt wurden
die letzten Stellen, die 2 s noch als Abweichung behandelten: die
Begründungs-Aufgabe im Abschlussplan (Phase 2 und Kapitel 6 in Phase 3), die
Zeile „Abweichung von der Anforderung“ im Wiki unter „KI-Einsatz“ und der
Zusatz in [../CLAUDE.md](../CLAUDE.md). Code, Viewer, Wiki und Plan sagen jetzt
überall nur noch 2 s.

## 26. Prompt — Fotos vom echten Aufbau (17.11.2026)

> Arbeite in dieser branch weiter, erstelle keine neue.
>
> Wir machen gerade @abschlussplan.md
> Hier sind die Fotos, wir haben noch keine Holzlatten, deshalb kann der
> Aufbau noch nicht an einer holzplatte montiert werden

Dazu acht Fotos: Bedienteil offen und von vorne, Sensorteil offen, drei Fotos
vom Drucker (zwei während des Drucks, ein misslungener Druck), das Rückteil mit
Uno und Mini-Breadboard und der erste Aufbau auf dem großen Breadboard.

### Antwort

- **Fotos zugeordnet** nach der Liste in [../Fotos/README.md](../Fotos/README.md):
  `aufbau_offen.jpg` (Pflichtfoto Kap. 5), `aufbau_breadboard.jpg`,
  `sensorteil_offen.jpg`, `geraet_vorne.jpg`, dazu neu `druck.jpg`,
  `druck_nah.jpg` und `druck_misslungen.jpg`. Das Foto vom Rückteil ist
  dasselbe wie das schon vorhandene `gehaeuse_innen.jpg` und wurde nicht
  doppelt abgelegt.
- **Verkleinert** auf höchstens 1600 px (je 120–400 kB) und **alle Metadaten
  entfernt** (EXIF; GPS war in den hochgeladenen Dateien nicht enthalten).
- **Im Wiki eingebaut:** Startseite (Gerät von vorne), „Aufbau und
  Schaltplan“ (neuer Abschnitt „Der echte Aufbau“, Gerät von vorne beim
  Gehäuse), „Projektphasen“ (erster Aufbau in Phase 1, Druck, Einbau und
  fertiges Gerät in Phase 5, Hinweis auf die fehlenden Holzlatten),
  „Herausforderungen“ (Sensorteil offen bei den Schraubpunkten).
- **Abschlussplan:** Fotos abgehakt, Montage auf der Holzplatte verschoben
  (Holzlatten fehlen, spätestens 30.11.). Gearbeitet wurde versehentlich auf
  `claude/charming-faraday-17lzyv`, siehe Nachtrag zu Schritt 27.
- **Auf den Fotos aufgefallen:** Im Gehäuse steckt ein Elegoo UNO R3, beim
  ersten Einpassen (28.10.) war es noch ein Original-Arduino. Gedruckt wurde
  auf einem Snapmaker. Beides als Frage für Kapitel 4 bzw. den Anhang „Team
  und Rollen“ in den Plan geschrieben.

**Offene Punkte:**

- Was ist beim misslungenen Druck passiert, welches Teil war es? (Kap. 8)
- Welches Board ist verbaut, welches Snapmaker-Modell und welcher Slicer?
- Holzplatte, `geraet_brett.jpg`, Tests T1–T10.

## 27. Prompt — Tests T1–T9 bestanden, Board und Drucker (17.11.2026)

> 1. Es ist der Elegoo UNO R3, sind ja aber baugleich
> 2. Was passiert ist weis wohl nur der Drucker, auf jeden fall nichts gutes.
>    Es war die Frontplate vom steuerteil und alles vom sensor auf der
>    druckplatte
> 3. Es ist der Snapmaker Artisan 3 in 1, bei dem nur die rechte düse vom
>    druckkopf funktioniert. Als slicer haben wir Snapmaker Luban verwendet.
>    der Drucker wurde uns von unser Berufsschule zur verfügung gestellt.
>
> Die Tests können wir eig auch alle abhaken (T1-T9). und beim start sind 252
> sram frei, hier direkt aus dem serial monitor, was beim start aufploppt:
>
> ```text
> [RFID] version 0xB2
> === Alarm system ready (disarmed) ===
> PIN + '#' or a known RFID card arms / disarms.
> stored RFID cards: 2
> free SRAM: 252
> ```

### Antwort

- **Tests:** T1–T9 im Abschlussplan abgehakt, Startausgabe dort abgelegt. Im
  Wiki unter „Projektphasen → Stand und offene Punkte“ abgehakt. Fehler sind
  keine aufgefallen, der Punkt „Fehler beheben“ in Phase 2 ist damit erledigt.
- **SRAM 252 Byte** statt der geschätzten ~320: Die Schätzung stammt aus
  Schritt 4, vor RFID-Leser und Admin-Menü (Kartenliste 8 × 4 Byte,
  Leser-Objekt, Menü-Variablen). Bei 205 Byte gab es Neustarts, 252 laufen
  stabil. Eingetragen in Wiki (Herausforderungen), `aufbau.md`, CLAUDE.md und
  im Kommentar der Firmware.
- **RFID-Version 0xB2:** Der Leser ist ein Nachbau, ein Original meldet 0x91
  oder 0x92. Die Firmware prüft nur auf 0x00/0xFF, deshalb kein Problem. Die
  Stellen, die 0x91/0x92 als einzig gültige Werte nannten, sind angepasst
  (README, `aufbau.md`, CLAUDE.md, Kommentare in `alarm_system.ino` und
  `rfid_test.ino`, Testtabelle). Das 3D-Modell gibt jetzt auch 0xB2 aus.
  An der Firmware selbst hat sich nur der Kommentar geändert.
- **Board:** Elegoo UNO R3 unter „Verwendete Bauteile“ und in CLAUDE.md.
- **Drucker:** Snapmaker Artisan der Berufsschule (nur die rechte Düse geht),
  Slicer Snapmaker Luban. Beides im Quellenverzeichnis als [25] und [26] und
  unter „Projektphasen“. Bildunterschrift zum misslungenen Druck ergänzt
  (Frontplatte und Sensorteil).

**Offene Punkte:**

- T10 Laufzeit mit Batterie, Montage auf der Holzplatte, `geraet_brett.jpg`.
- Endstand hochladen und Tag `v1.0` (Phase 2).

### Nachtrag (17.11.2026)

> kannst du dann bitte wieder zu der branach "claude-trusting-knuth-awmzj8"
> mergen? da wo du auch eigentlich arbeiten solltest

### Antwort

Die Schritte 26 und 27 waren auf `claude/charming-faraday-17lzyv` entstanden.
Beide Branches hatten denselben Ausgangsstand, deshalb ließ sich
`claude/trusting-knuth-awmzj8` ohne Konflikte nachziehen (Fast-Forward). Die
Hinweise auf den anderen Branch in [abschlussplan.md](abschlussplan.md) und
[../Fotos/README.md](../Fotos/README.md) sind zurückgenommen, gearbeitet wird
weiter auf `claude/trusting-knuth-awmzj8`.

> warte bevor ich das mach, können wir eigentlich auch diesen branch hier auf
> main raufhauen. mach das

`main` hatte keine eigenen neuen Commits, deshalb wurde der Branch ohne
Konflikte als Fast-Forward nach `main` übernommen. Damit liefen die Workflows
für das Wiki und das 3D-Modell auf GitHub Pages, die Fotos sind jetzt auch im
GitHub-Wiki zu sehen.


## 28. Prompt — Falsche Eingabe im Alarm startet ihn neu (17.11.2026)

> Wir arbeiten im bestehenden Branch claude/trusting-knuth-awmzj8 weiter,
> nicht in einem neuen. Erst diesen Branch auschecken, dann origin/main holen
> und mergen, falls dort etwas Neues ist.
> Lies MDs/abschlussplan.md und die letzten Einträge in
> MDs/entwicklungsverlauf.md (26 und 27).
> Als Nächstes: würden wir gerne, wenn es dann ram technisch überhaupt geht noch etwas am code ändern bevor wir ihn freezen.
>
> Und zwar kann man, während der alarm ausgelöst ist falsche codes und karten eingeben und einlesen, ohne das was passiert und nach dem alarm ist der count für wrong tries wieder bei 0. Deshalb soll, wenn während dem alarm eine falsche eingabe kommt, der alarm resettet werden, also wieder auf die 30sek springen

### Antwort

- **Branch:** `claude/trusting-knuth-awmzj8` auf den Stand von `origin`
  gebracht (Fast-Forward). `origin/main` hatte nichts Neues, kein Merge nötig.
- **Firmware:** In `accessDenied()` setzt eine falsche PIN oder eine
  unbekannte Karte im Zustand ALARM jetzt `stateStart = millis()`. Die
  Restzeit springt damit auf 30 s zurück, die Anzeige wird neu gezeichnet.
  Weiterhin **kein Fehlerton** (der würde die Sirene ersetzen, s. Schritt 16)
  und kein Zähler: Der Alarm selbst ist die Strafe. Die Sirene läuft ohne
  Unterbrechung weiter, ihr Ton hängt an `soundStart`, nicht an `stateStart`.
- **SRAM:** geht. Es kommt **keine neue Variable** dazu, `stateStart` gibt es
  schon. Der neue Serial-Text liegt mit `F()` im Flash. Der freie SRAM beim
  Start sollte also weiter bei 252 Byte liegen, Flash wächst um ein paar Byte.
- **3D-Modell** (`docs/viewer/index.html`) gleich geändert und im Browser
  geprüft: Alarm auslösen, 1 s warten, falsche Eingabe → `stateStart` springt
  neu, Zustand bleibt ALARM, Zähler bleibt 0.
- **Nachgezogen:** README, CLAUDE.md, `anleitung.md`, Abschlussplan (T4 als
  neu zu testen, Demo-Drehbuch, Phase 2), Wiki: Funktionsbeschreibung (Tabelle
  und Zustandsdiagramm mit Übergang Alarm → Alarm), Wichtige Codeabschnitte
  (Auszug, Erklärung, Tabelle „Einstellungen im Code“), Herausforderungen,
  Projektphasen, Entwicklungsverlauf (Karte 28, Zahlen), Home (28 Schritte).

**Offene Punkte:**

- Nicht kompiliert (keine arduino-cli in der Sitzung). In der Arduino IDE
  kompilieren, hochladen und T4 wiederholen, `free SRAM:` ablesen.
  → erledigt, vom Team am Gerät getestet (Schritt 29).
- PDF der Anleitung neu erzeugen (stand schon im Plan, jetzt auch mit dem
  neuen Satz zum Alarm).
- Danach Code-Freeze und Tag `v1.0`.

## 29. Prompt — Beispielwerte statt echter PINs, alles auf main (17.11.2026)

> Ich habs getestet es funktioniert. Hau alles auf main. wenn du schon dabei bist kannst du einmal die pins und uids die in tatsächlichen code sind auf standart mustercodes und uids umändern. schau das das 3d modell auch danach noch funktioniert. alles auf main

### Antwort

- **Test aus Schritt 28** vom Team am Gerät bestanden, T4 im Abschlussplan
  und im Wiki (Projektphasen) abgehakt.
- **Beispielwerte im Code:** In `alarm_system.ino` standen die echten PINs
  und die UID des Schlüsselanhängers. Ersetzt durch dieselben Werte, die das
  3D-Modell schon hatte: PIN `1234`, Admin-PIN `0000`, Werkskarte
  `3F A1 7C 02` (im Modell „Card A“). Sketch und Modell stimmen damit überein.
  Auch das UID-Beispiel im Kommentar von `printUidHex()` ist geändert. Die
  alten Werte stehen weiterhin in der Git-Historie, das lässt sich ohne
  Umschreiben der Historie nicht ändern.
- **Hinweis zum Hochladen:** Wer den Sketch so hochlädt, hat am Gerät
  `1234`/`0000`. Die echten PINs vor dem Hochladen lokal eintragen und nicht
  committen. Angelernte Karten liegen im EEPROM und bleiben erhalten,
  `DEFAULT_UIDS` wirkt nur bei leerem EEPROM.
- **3D-Modell:** Nur Kommentare und der Hinweistext („the same example PINs
  as in the sketch“) geändert. Im Browser durchgespielt: `1234#` schaltet
  scharf und wieder unscharf, Card A ebenso, Card B zählt als Fehlversuch,
  `A` + `0000#` öffnet das Admin-Menü, falsche PIN zählt hoch. Keine Fehler in
  der Konsole, auch der Tab „Enclosure“ lädt.
- **Doku:** README (Hinweis auf Beispielwerte), CLAUDE.md, Abschlussplan
  (Phase 2), Wiki: Wichtige Codeabschnitte (Tabelle „Einstellungen im Code“
  um PIN, Admin-PIN und Werkskarte ergänzt), Entwicklungsverlauf (Karte 29,
  Zahlen), Home (29 Schritte).
- **`main`:** Der Branch ist nach `main` übernommen, damit laufen die
  Workflows für Wiki und 3D-Modell.

**Offene Punkte:**

- Endstand mit den eigenen PINs (lokal) hochladen, danach Tag `v1.0`.
- Laufzeit mit Batterie (T10), Montage auf der Holzplatte.

## 30. Prompt — Holzplatte, Batterie und Video gestrichen (24.11.2026)

> wir haben leider immernoch keine platte und keine 9v batterie. Das ignorieren wir einf mal, den es funktioniert trzdm alles. Schreib wegen der Batterie einf die geschätze laufdauer rein. Das Video vom gesamten ablauf ist auch egal, ich hab aber welche aufm handy zur not, hak den punkt auch einf ab.
>
> Was ist dann als nächstes dran?

### Antwort

- **Holzplatte:** Montage gestrichen, die Holzlatten sind nicht gekommen und
  das Gerät funktioniert auch lose. Im Abschlussplan abgehakt (entfällt), im
  Wiki (Projektphasen) als gestrichen vermerkt, `geraet_brett.jpg` in der
  Fotoliste entfällt, `geraet_vorne.jpg` ersetzt es auf dem Deckblatt.
- **Batterie / T10:** nicht gemessen. Eingetragen ist die Schätzung
  **3–5 h** (~100 mA aus 400–500 mAh) im Abschlussplan (T10), im Wiki
  (Aufbau und Schaltplan, Projektphasen) und in der Anleitung, jeweils als
  „geschätzt“ gekennzeichnet. Getestet und vorgeführt wird über USB, die
  Packliste sagt jetzt USB-Kabel und Notebook/Powerbank statt Batterie.
- **Video:** abgehakt, Videos vom Gerät liegen auf dem Handy und dienen als
  Plan B für die Demo.
- **Was als Nächstes dran ist:** laut Plan ist heute (24.11.) die Abgabe
  der Präsentation, und `praesentation/` gibt es noch nicht. Auch die
  Startfassung des Word-Dokuments (Phase 3) fehlt noch.

**Offene Punkte:**

- Präsentation als HTML bauen (Phase 4), Abgabe heute.
- Endstand mit eigenen PINs hochladen, Tag `v1.0`.
- Word-Dokument (Phase 3).


## 31. Prompt — Startfassung der Projektdokumentation (24.11.2026)

> Wir fangen mit dem Word-Dokument an und machen dann die Präsentation. Lass uns ertsmal planen in welchem stil es sein wird und wie es gegliedert sein soll. Geb mir mal ein paar beispiele

> Ich wusst jz nicht ob du hier die genaue vorgabe für die doukemtation hast, aber hier ist ist. Unsere Lehererin meinte so ca. 10 seiten, also mach bitte nicht mehr als 15. Ich würde Sagen wir nehmen Stil B mit etwas weniger AI Slop und du sollst /humanizer:humanizer verwenden und auch nicht diese längere "-".
> Mach die Gliederung so wie du es gut findest, am besten in der reihenfolge die auch in der vorgabe unser lehrerin drinne steht. Bei Namen oder anderem, dass du nicht weißt pack nen platzhalter rein. Das Word Dokument liegt nur bei uns und der lehrerin später. Falls du dir meinen schreibstil oder so irgendwo gespeichert hast, versuch meinen stil in die doku einzubringen. Falls du was recherchieren musst kannst du firecrawl verwenden.

(Dazu die Vorgaben der Lehrkraft als Datei, jetzt unter `MDs/vorgaben.md`.)

### Antwort

- **Stilvorschläge:** drei Muster (klassisch, technisch, modern), jeweils
  Deckblatt und eine Beispielseite, als Bild. Das Team hat sich für den
  technischen Stil (B) entschieden.
- **Startfassung `Projektdokumentation_GAS.docx`:** 14 Seiten, Kapitel 1–10
  genau in der Reihenfolge der Vorgabe, kein Anhang (sonst über 15 Seiten).
  Calibri, Blau als Akzent, Kopf- und Fußzeile mit Seitenzahl, gefülltes
  Inhaltsverzeichnis, Codekästen, Hinweisbox. Zustandsdiagramm neu
  gezeichnet, Schaltplan (zugeschnitten), Foto vom Gerät auf dem Deckblatt,
  zwei Fotos vom Aufbau. Quellen nach IEEE mit denselben Nummern wie im Wiki.
- **Texte:** aus dem Wiki übernommen und gekürzt, nach der Humanizer-Anleitung
  überarbeitet (keine Gedankenstriche, keine Floskeln, kaum Fettdruck).
  Als Vorbild für den Ton diente der einzige vom Team selbst geschriebene
  Absatz im Wiki („Hugo und ich haben uns für eine Alarmanlage
  entschieden …“): „wir“-Form, schlichte Sätze. Recherche war nicht nötig.
- **Platzhalter (gelb):** Nachnamen, Lehrkraft, Schule, 8.1, 8.6, 9.1, 9.2
  (Reflexion, ohne KI), 9.3, 9.4, fehlende Quellen.
- **Ablage:** Das Dokument liegt nur beim Team, nicht im Repository.
- **Vorgabe gelesen:** Die Präsentation muss **mindestens 10 Minuten pro
  Person** dauern, also 20 Minuten. Im Abschlussplan standen 15, jetzt
  korrigiert, der Ablaufvorschlag ist auf etwa 22 Minuten gestreckt.
- Abschlussplan (Phase 3, Anhang entfällt) und CLAUDE.md nachgezogen.

**Offene Punkte:**

- Team füllt die gelben Stellen aus und schreibt die Reflexion selbst.
- Präsentation als HTML (Phase 4), Abgabe laut Plan heute.

## 32. Prompt — Präsentation als HTML mit 3D-Modell (24.11.2026)

> Stand Projekt GAS (24.11.2026), Kontext aus der letzten Sitzung. Alles Weitere steht im Repo (CLAUDE.md, MDs/abschlussplan.md, MDs/vorgaben.md, wiki/).
>
> Branch: Arbeite auf claude/trusting-knuth-awmzj8. Dort liegt der neueste Stand (Schritte 30 und 31), main ist noch nicht aktualisiert.
>
> Erledigt seit dem letzten Stand:
> - Schritt 30: Die Montage auf der Holzplatte und die Batterie sind gestrichen, das Gerät läuft auch lose. Die Laufzeit ist nur geschätzt (3 bis 5 h, nicht gemessen). Vorgeführt wird über USB (Notebook oder Powerbank). Ein eigenes Demo-Video gibt es nicht, als Plan B dienen Videos auf meinem Handy. Statt geraet_brett.jpg nehmen wir Fotos/geraet_vorne.jpg.
> - Schritt 31: Die Projektdokumentation ist als Word-Dokument angelegt (hänge ich an). Sie hat 14 Seiten, Kapitel 1 bis 10 in der Reihenfolge der Vorgabe, keinen Anhang und ist im Stil „technisch“ gehalten: Calibri, Dunkelblau #0B3D6E und Blau #0969DA als Akzent. Die Texte sind ohne Gedankenstriche und ohne KI-Floskeln geschrieben (Humanizer). Die Word-Datei liegt nur bei uns und kommt NICHT ins Repo. Die gelb markierten Platzhalter darin füllen wir selbst aus, die bitte ignorieren.
> - Die Vorgaben der Lehrkraft liegen jetzt in MDs/vorgaben.md. Wichtig: Die Präsentation muss mindestens 10 Minuten pro Person dauern, also mindestens 20 Minuten. Der Ablaufvorschlag in Phase 4 des Abschlussplans ist schon auf ca. 22 Minuten angepasst.
>
> Jetzt dran: Phase 4, Präsentation neu bauen. Laut Plan ist heute Abgabe.
> - Eine einzelne HTML-Datei, offline lauffähig (alles eingebettet), Quelle in praesentation/. Danach die README-Tabelle „Project structure“ ergänzen.
> - Inhalte und Reihenfolge aus der angehängten Doku, passend zu ihrem Stil (gleiche Farben, keine Gedankenstriche, Humanizer). Präsentiert wird auf meinem Notebook, Motion Graphics und 3D sind erlaubt, jede Folie muss aber auch ohne Animation verständlich sein.
> - Person A ist Jan, Person B ist Hugo.
> - Wie immer: Eintrag in MDs/entwicklungsverlauf.md plus Wiki-Karte.
>
> /next lass und die präsentation bauen. Gerne kannst du sachen wir den frontend skill von anthropic installieren oder vercel oder was auch immer hierfür passend ist.
>
> Wir stellen uns die Präsentation Folgendermaßen vor: Das 3D Modell vom Gerät ist immer irgendwo im Bild (oder baut sich im Laufe der Präsentation immer weiter zusammen bis zu den folien wo es dann um das fertige produkt geht). Die Präsentation soll in html sein, das kannst du am besten. Es soll eine Motion Graphic Präsentation sein, aber trotzdem dezent.
> Wir könnten Quasi einmal das gesamte Projekt von beginn bis ende mit allen hürden auf dem Weg durchgehen.
>
> Du sollst auch noch ausgearbeitete 3D-Modelle generieren, welche dann für die Präsi verwendet werden, sie sollen wirklich gut aussehen und realistisch. Ich stell mir das ganze auf einem Schwarzen hintergrund vor.  Installiere dafür im Projekt auch den apple design skill (aber nur wenn er hier sinnvoll ist). https://github.com/dickwu/apple-design-skill.

(Dazu ein Bildschirmfoto der Vorgaben zum KI-Einsatz und zur Präsentation.)

### Antwort

- **Skills:** Den Gestaltungs-Skill `frontend-design` von Anthropic in
  `.claude/skills/` installiert und danach gearbeitet (Schrift und Farben der
  Doku, sparsame Bewegung, keine Schablonen-Elemente). Den Apple-Design-Skill
  nicht installiert: Er prüft App-Oberflächen gegen Apples Human Interface
  Guidelines (iOS, macOS), für eine Folienpräsentation bringt er nichts. Ein
  Skill von Vercel war nicht nötig.
- **Datei:** [`praesentation/Praesentation_GAS.html`](../praesentation/Praesentation_GAS.html),
  eine Datei mit allem eingebettet (Schriften, Fotos, three.js, Gehäusedaten),
  läuft offline per Doppelklick, rund 2,8 MB. Quelle in `praesentation/src/`,
  gebaut mit `node praesentation/build.mjs`. Bedienung in
  [`praesentation/README.md`](../praesentation/README.md).
- **Inhalt:** 34 Folien in der Reihenfolge der Vorgabe und der Doku (Kapitel 1
  bis 10, Kapitelnummer oben links), Sprecher oben rechts: Jan Idee und
  Funktion, Code I und die Firmware-Herausforderungen, Hugo Bauteile, Aufbau,
  Code II, die Hardware-Herausforderungen und das Fazit, die Demo beide.
  Zielzeiten in den Notizen ergeben etwa 23 Minuten, je etwa 10 pro Person
  plus Demo. Die Herausforderungen
  beginnen mit einer Zeitleiste von September bis heute, dazu baut sich das
  Gerät in der echten Reihenfolge auf. Code-Ausschnitte sind wörtlich aus
  `alarm_system.ino`, nur ohne Testausgaben. Das Word-Dokument kam nicht mit
  an, die Texte stammen deshalb aus dem Wiki, aus dem die Doku entstanden ist.
- **3D-Modell:** neu und detailliert gebaut (three.js): Uno mit Leiterbahnen,
  DIP-Chip, Quarz, USB-Buchse und Stiftleisten, Keypad mit blauen und roten
  Tasten wie am echten Gerät, OLED mit Glas und den Symbolen aus der Firmware,
  RC522 mit Antenne, HC-SR501 mit Fresnel-Linse, Buzzer, orangenes
  Mini-Breadboard, 9-V-Block, Jumper-Kabel. Das Gehäuse kommt aus den echten
  STL-Dateien, in schwarzem PLA mit feinen Druckschichten. Es ist auf jeder
  Folie zu sehen: fertiges Gerät, an der Wand, als Explosionsansicht, Teil für
  Teil, mit wachsenden Kabeln pro Bus, aufgeklappt wie auf dem Foto, durchsichtig
  mit laufenden Signalen, und das Display zeigt immer den passenden Zustand.
- **Wand und Keil:** Draufsicht wie im Montageplan als Skizze auf den Folien 5
  und 28, beim Keil dreht sie sich von flach über 30° auf 60°.
- **Ohne Animation verständlich:** Jede Folie steht auch mit
  <kbd>M</kbd> (Animationen aus) vollständig da. Töne auf zwei Folien mit den
  Frequenzen aus der Firmware.
- Geprüft mit Playwright: alle Folien und Schritte als Screenshot, keine
  Fehler in der Konsole, Bedienung mit Tastatur.
- README (Project structure), Abschlussplan (Phase 4, Person A = Jan, B =
  Hugo), CLAUDE.md, Wiki (Entwicklungsverlauf, Startseite) nachgezogen.

**Offene Punkte:**

- Folien gegen das Word-Dokument prüfen, eigene Stellen füllen (SH1106
  erkannt, Erfahrungen beim Bau, Fazit, Erweiterungen), Notizen in eigenen
  Worten.
- Auf Jans Notebook am Beamer testen, HTML-Datei abgeben.

## 33. Prompt — Folien nur mit Stichpunkten, Selbstkritik (24.11.2026)

> Sieht schon sehr gut aus. Entferne bitte alles an Text/Sätzen, es soll nur stichpunkte geben. Passe dann auch die Schriftgröße an, wenn weniger Text dasteht, damit man es gut lesen kann, es ist ja eine Präsentation. Und dann schau dir danach selber nochmal mit kritischem blick die präsentation an und bewerte sie mal selber

### Antwort

- **Nur Stichpunkte:** Auf allen 34 Folien stehen keine ganzen Sätze mehr,
  nur kurze Stichpunkte, Tabellen und Code. Was dabei wegfiel (Begründungen,
  Zahlen, Beispiele), steht jetzt in den Sprechernotizen (<kbd>N</kbd>),
  ebenfalls als Stichpunkte.
- **Größere Schrift:** Stichpunkte 42 statt 32 px, Tabellen 33 statt 27 px,
  Problem/Ursache/Lösung 41 statt 30 px, Zustandsdiagramm, Zeitleiste,
  Bildunterschriften, 3D-Beschriftungen und Kopfzeile ebenfalls größer (bezogen
  auf 1920 × 1080). Zwei Code-Ausschnitte gekürzt, damit sie größer werden
  können: beim Zustandsautomaten nur der Alarm-Zweig (Ausgangsverzögerung
  läuft genauso), bei „Zugriff“ nur `accessDenied()`.
- **Kritische Durchsicht** aller Folien als Bild. Direkt behoben:
  - Begriff und Text bei Problem/Ursache/Lösung brauchten zwei Klicks, jetzt einer
  - In der Bauteile-Liste waren am Ende alle Punkte außer dem letzten ausgegraut
  - Folie 18 schnitt das Gerät oben ab
  - Folien 19 und 28 zeigen statt der Wandszene das Sensorteil groß, beim
    Keil dreht es sich im Modell von flach über 30° auf 60°
  - Unschöner Umbruch auf Folie 29, Überschrift auf Folie 25 in die
    Vergangenheit gesetzt, Hinweis auf die Quellen auf der letzten Folie
- **Selbstbewertung (Note 2+):** Vorgaben, roter Faden und Gestaltung
  sehr gut, Lesbarkeit nach dem Umbau gut. Schwächen: 34 Folien in etwa
  23 Minuten sind viel (rund 40 Sekunden pro Folie), Code auf vier Folien
  ist mit 20 bis 22 px für die letzte Reihe knapp, die Wandszenen auf den
  Folien 3 und 5 sind im Modell die schwächsten Bilder, auf dem Notebook am
  Beamer ist die Präsentation noch nicht getestet, und Fazit und Reflexion
  müssen noch von uns selbst kommen.

**Offene Punkte:**

- Fazit, Reflexion, Erweiterungen und die SH1106-Geschichte in eigenen Worten
  (Notizen der Folien 23, 29, 30, 31).
- Probe mit Stoppuhr: Falls es zu lang wird, zuerst die Folien 13, 19 und 21
  kürzer halten.
- Test auf Jans Notebook am Beamer.

## 34. Prompt — Vortragsversion mit Referentenansicht und Sprechernotizen (24.11.2026)

> gut, pack auch die präsi mit ins repository rein. Und dann erstelle eine version von der präsi, für uns zum präsentieren.
> Dort soll wie in powerpoint in einem zweiten fenster eine übersicht sein, mit aktueller und nächster folie. Erstelle dazu noch sprechernotizen, diese sollen dort natürlich auch zu sehen sein. schreibe die sprechernotizen mit /humanizer:humanizer und denk daran, das publikum ist unsere berufsschulklasse und kein altenheim. Das Übersichtsfenster muss nicht schön sein, nur funktionell und übersichtlich. Erkläre vorallem die folien mit dem code gut ,weil wir haben kein plan vom arduino code xD

### Antwort

- **Im Repository:** Die Präsentation liegt seit Schritt 32 in
  `praesentation/` auf dem Arbeitsbranch. Nach `main` kommt sie mit dem
  nächsten Übernehmen.
- **Zwei Dateien** aus derselben Quelle (`node praesentation/build.mjs`):
  `Praesentation_GAS.html` zur Abgabe, nur Folien, ohne Notizen.
  `Praesentation_GAS_Vortrag.html` zum Vortragen, mit Notizen und
  Referentenansicht.
- **Referentenansicht:** Taste <kbd>P</kbd> öffnet ein zweites Fenster wie
  bei PowerPoint: aktuelle Folie mit Live-Bild vom 3D-Modell, darunter der
  nächste Klick oder die nächste Folie, rechts die Notizen. Oben Stoppuhr,
  Zielzeit bis zum Folienende (orange bei Verzug), Uhrzeit, Liste zum
  Springen, „Bild schwarz“, Schriftgröße der Notizen. Gesteuert wird aus
  beiden Fenstern, auch mit einem Presenter. Tasten, die auf dem Beamer
  etwas einblenden würden (Notizen, Übersicht), wirken aus der
  Referentenansicht nicht.
- **Sprechernotizen** für alle 34 Folien, nach der Humanizer-Anleitung
  geschrieben: gesprochene Sprache, „wir“, für die eigene Klasse. Code-Folien
  in drei Teilen: „So erklärt ihr es“, „Zeile für Zeile“ (jede Zeile in
  normalen Worten, auch `%`, `&&`, `return`, `enum`, Pull-up, Flanke) und
  „Falls jemand fragt“. Auf der letzten Folie Antworten auf typische Fragen.
  Wo eigene Erfahrung gefragt ist (SH1106 erkannt, Bauen, Fazit,
  Reflexion), steht `[Euer Teil: ...]`.
- Geprüft mit Playwright: Referentenfenster öffnet, Steuerung aus beiden
  Fenstern, Vorschau mit 3D-Bild, keine Fehler in der Konsole. Die
  Abgabe-Datei hat keine Notizen und öffnet kein zweites Fenster.
- README (Ordner `praesentation/` und Hauptseite), CLAUDE.md, Abschlussplan,
  Wiki nachgezogen.

**Offene Punkte:**

- Code-Folien mit den Notizen lernen und frei erklären, die Lehrkraft prüft
  das Verständnis.
- `[Euer Teil: ...]` in den Notizen füllen.
- Auf Jans Notebook mit Beamer testen (Bildschirm erweitern, Popups erlauben).

> hau alles auf main rauf, hast meine erlaubnis

`main` hatte keine eigenen neuen Commits, deshalb wurde der Branch ohne
Konflikte als Fast-Forward nach `main` übernommen. Damit sind die Schritte 30
bis 34 und die Präsentation auf `main`, die Workflows für das Wiki und das
3D-Modell auf GitHub Pages laufen mit diesem Stand.

---

## 35. Prompt — Stoppuhr in der Referentenansicht steht still (24.11.2026)

> der sekunden zähler in der P ansicht aktualisiert nicht selber, er aktualisiert sich erst wenn man die folie wechselt

### Antwort

- **Ursache:** Die Stoppuhr der Referentenansicht wurde vom Folienfenster aus
  weitergezählt (Timer alle 250 ms). Liegt das Folienfenster verdeckt hinter
  der Referentenansicht oder ist es minimiert, bremst der Browser dort die
  Timer stark oder hält sie an. Die Anzeige wurde dann nur noch beim
  Blättern neu geschrieben.
- **Fix:** Die Referentenansicht hat jetzt einen eigenen Timer
  (`pw.setInterval` in `openPresenter()` in `praesentation/src/deck.js`). Sie
  ist das Fenster, das vor einem liegt, deshalb zählt die Uhr dort ohne
  Bremse weiter. Beim erneuten Drücken von <kbd>P</kbd> wird der alte Timer
  vorher gestoppt, es läuft immer nur einer.
- Geprüft mit Playwright: Im Folienfenster wurden die Timer abgeschaltet, wie
  bei einem stark gebremsten Fenster. Mit dem alten Stand blieb die Uhr bei
  00:00 stehen, mit dem neuen zählt sie im Sekundentakt weiter, auch nach
  zweimal <kbd>P</kbd>. Keine Fehler in der Konsole.
- Beide HTML-Dateien neu gebaut. In `praesentation/README.md` ergänzt: Das
  Live-Bild vom 3D-Modell in der Vorschau läuft nur, solange das
  Folienfenster sichtbar ist. Am Beamer ist das der Fall, beim Üben mit nur
  einem Bildschirm kann es stehen bleiben.

**Offene Punkte:**

- Am Notebook noch einmal prüfen: Referentenansicht öffnen, weiterklicken,
  die Sekunden müssen von selbst weiterlaufen.

> jo auch auf main

Wieder als Fast-Forward nach `main` übernommen, `main` hatte keine eigenen
neuen Commits.

---

## 36. Prompt — Neue Farben für die Präsentation (01.12.2026)

> Passe die Farben von unser Präsentation an. Nutze Folgende Farben:
>
> Hintergrund: Full Black
> Mitternachtsindigo, welches in Gletscherminze übergeht: #582EFF, #52FFA5
> Dazu ein Polarlicht blauer schimmer: 38B6FF

### Antwort

- Die Farben stehen als CSS-Variablen oben in `praesentation/src/deck.css`:
  `--indigo` #582EFF, `--mint` #52FFA5, `--aurora` #38B6FF und der Verlauf
  `--grad` (Indigo → Minze). Die alten Namen `--navy`, `--blue`,
  `--blue-hi` zeigen jetzt auf die neuen Farben, damit nichts übersehen wird.
  Hintergrund bleibt reines Schwarz.
- **Verlauf Indigo → Minze:** Aufzählungspunkte, Fortschrittsbalken unten,
  linker Rand von Code-Blöcken und Zitaten, großer Titel auf Deckblatt und
  „Fragen?“-Folie (dort Indigo → Polarlicht-Blau → Minze als Schriftfarbe).
- **Indigo:** Tabellenköpfe, Kapitelnummer oben links, Nummernkreise,
  Pfeile im Zustandsdiagramm, Rahmen und Flächen (dunkle Indigo-Töne statt
  Blaugrau).
- **Minze:** Häkchen, „ok“ in Tabellen, freier SRAM im Speicherbalken
  (dunkle Schrift, weil Weiß auf Minze schlecht lesbar ist), Zahlen im Code.
- **Polarlicht-Blau:** Zwischenüberschriften, Punkte an den 3D-Beschriftungen,
  Zeitleiste, Schlüsselwörter im Code, aktiver Zustand. Dazu ein weicher
  Schimmer am oberen Rand, der langsam hin und her zieht (aus bei
  „Bewegung reduzieren“ im System und mit Taste M).
- 3D-Modell: blaues Streiflicht auf Polarlicht-Blau, Reflexion hinten auf
  Indigo, Druck auf der RFID-Karte in den neuen Farben. Bauteilfarben
  (Keypad-Tasten, Platinen, OLED-Hellblau) bleiben echt.
- Referentenansicht (Taste P) auf Schwarz/Indigo umgestellt.
- Beide HTML-Dateien neu gebaut, mit Playwright mehrere Folien angesehen,
  keine Fehler in der Konsole. `CLAUDE.md` angepasst (Farben nicht mehr wie
  die Word-Doku).

**Offene Punkte:**

- Am Beamer prüfen, ob Indigo auf Schwarz hell genug ist (Beamer schlucken
  oft dunkle Blau- und Violetttöne). Falls nicht: `--indigo` in `deck.css`
  etwas heller stellen und neu bauen.
- `praesentation/vorschau.jpg` (Bild im Wiki) zeigt noch die alten Farben.
- Abgelöst durch Schritt 37.

---

## 37. Prompt — Drei Farbvarianten nach Apples Gestaltungsregeln (01.12.2026)

> dadurch sieht es jetzt irgendwie nach ai slop aus.Lade diesen skill: https://github.com/dickwu/apple-design-skill.
>
> Passe damit die Präsentation an und wähle ein professionell aber dennoch aufregenes colorscheme aus. hintergrund soll am besten schwarz bleiben. die farbe des Modells kannst du gerne anpassen, es muss nicht schwarz sein. Erstelle 2-3 varianten der präsentation

### Antwort

- Skill geladen (Design-Review nach Apples Human Interface Guidelines, MIT,
  nur für diese Sitzung, nicht ins Repository übernommen). Gelesen:
  `color.md`, `dark-mode.md`, `branding.md`, `typography.md`, `motion.md`
  und der „Design improvement mode“.
- **Befund zu Schritt 36:** Drei Akzentfarben plus Verlauf für dieselbe
  Rolle widersprechen „Avoid using the same color to mean different
  things“ (`color.md › Best practices`). Verlaufstext im Titel,
  Verlaufs-Aufzählungspunkte und der Glow sind genau die Muster, die der
  Skill als Template-Look nennt. #582EFF hat auf Schwarz nur 3,3:1 und ist
  damit für Text zu dunkel (gefordert 4,5:1).
- **Neues System** (`praesentation/src/deck.css`): schwarzer Hintergrund,
  Text und Flächen in neutralen Grautönen (#F5F5F7 mit 19,3:1, #A1A1A6 mit
  8,2:1, #86868B mit 5,8:1), **eine** Akzentfarbe für „aktuell/wichtig“
  (Kapitelnummer, aktueller Abschnitt im Fortschrittsbalken,
  Zwischenüberschriften, aktiver Zustand, markierte Codezeilen,
  Schlüsselwörter). Rot steht nur für Alarm, Grün nur für ok. Tabellenköpfe
  ohne Farbfläche, Aufzählungspunkte grau, Titel weiß. Verläufe und Glow
  sind entfernt.
- **Das Gehäuse ist das eine auffällige Element:** Im 3D-Modell hat es die
  Farbe der Variante, die Akzentfarbe der Folien passt dazu. Streiflicht,
  Reflexionen, Erfassungsfächer des Melders und RFID-Karte folgen der
  Variante. Die Tastenfarben bleiben, sie zeigen das echte Keypad.
- **Drei Varianten** in `praesentation/src/themes.js`:
  - **Signal:** Gehäuse orange, Akzent #FF8A1F (8,9:1). Farbe von Warn- und
    Alarmtechnik.
  - **Polar:** Gehäuse hellgrau-weiß, Akzent #7FD7FF (13,1:1), das Eisblau
    der OLED-Pixel.
  - **Indigo:** Gehäuse Mitternachtsindigo, Akzent #9D8CFF (7,6:1), „ok“ in
    Gletscherminze #52FFA5. Nimmt die Farben aus Schritt 36 auf, aber
    sparsam.
- `build.mjs` baut die beiden Hauptdateien in der Variante `DEFAULT_THEME`
  (zurzeit Signal) und jede Variante mit Sprechernotizen nach
  `praesentation/varianten/`. Die Referentenansicht übernimmt die Variante.
- Mit Playwright je Variante mehrere Folien angesehen, keine Fehler in der
  Konsole. Indigo-Gehäuse dabei zweimal dunkler gestellt (wirkte zuerst wie
  Spielzeug-Blau), das weiße Gehäuse leicht abgedunkelt, damit es auf
  Schwarz nicht strahlt (`dark-mode.md`).

**Offene Punkte:**

- Variante auswählen, in `build.mjs` als `DEFAULT_THEME` eintragen, neu
  bauen und die beiden anderen Dateien in `varianten/` löschen.
- Am Beamer prüfen.
- `praesentation/vorschau.jpg` (Bild im Wiki) zeigt noch die alten Farben.

---

## 38. Prompt — Druckstruktur am 3D-Gehäuse (01.12.2026)

> könne wir das 3d Objekt noch besser gestalten? Aktuell fehlt da irgendwie die textur bei dem ganzen

### Antwort

- **Ursache:** Das Gehäuse-Material hatte zwar Schichtlinien, blendete sie
  aber aus, sobald eine Schicht kleiner als etwa 5 Pixel war. In allen
  Folien, auch in den Nahaufnahmen, sah man deshalb nur glatten Kunststoff.
- **Vorbild:** das Foto `Fotos/geraet_vorne.jpg`. Die Seiten zeigen
  Schichtlinien, die Vorderseite die Bahnen der Druckschicht, die das Licht
  streifig spiegeln.
- **Neuer Shader** in `plaMaterial()` (`praesentation/src/scene.js`), ohne
  Bilddateien, direkt aus der Lage im STL berechnet (STL-Achsen =
  Druckachsen):
  - Seitenwände: Schichtlinien alle 0,2 mm, einzelne Schichten leicht
    unterschiedlich im Ton, dazu gerade Schichtbänder über einige Millimeter.
  - Vorderseite (lag auf dem Druckbett): Bahnen der ersten Schicht diagonal
    im Abstand von 0,42 mm, etwas glänzender. Oberseiten: Bahnen in der
    anderen Diagonale.
  - Glanzstreifen entlang der Bahnen, leichte Farbschwankungen im Filament,
    feines Korn in Nahaufnahmen.
  - Kanten fangen eine feine Aufhellung, wie die leicht runden Kanten eines
    echten Drucks.
  - Feine Linien werden nur gezeichnet, solange sie groß genug sind, sonst
    würden sie flimmern. Weiter weg bleiben die gröberen Effekte (Streifen,
    Bänder) sichtbar.
- Indigo-Gehäuse mit neutralerem Glanz, wirkte vorher lila-blau.
- Alle drei Varianten neu gebaut und in 1920 × 1080 angesehen (Deckblatt,
  Zustände, Gehäuse, Nahaufnahme, Sensor-Keil), keine Fehler in der Konsole.
  Die kantige Linse des Bewegungsmelders bleibt absichtlich so, sie zeigt
  die Fresnel-Facetten.

**Offene Punkte:**

- Am Beamer prüfen, ob die Streifen dort flimmern (vor allem beim Drehen
  des Modells).

---

## 39. Prompt — Zwei Farbvarianten nach der 60/30/10-Regel (01.12.2026)

> Mach nochmal 2 farbvarianten folgendermaßen:
>
> 1. Strom Grey (#5a6068), Matte Black (#1c1d20), Safety Orange (ff5f00). In der verteilung 60,30,10 %.
> 2. polar white (f1f3f4), glacier blue (#9cc6e0), racing red (e4002b). Auch 60,30,10 % verteilung.

### Antwort

- Zwei neue Varianten in `praesentation/src/themes.js`, gebaut nach
  `praesentation/varianten/Praesentation_GAS_Storm.html` und
  `…_Glacier.html`. Die drei bisherigen bleiben.
- **Umsetzung von 60/30/10:**

  | Anteil | Storm | Glacier |
  |---|---|---|
  | 60 %: Hintergrund der Folien und der 3D-Szene | Storm Grey #5A6068 | Polar White #F1F3F4 |
  | 30 %: Gehäuse im Modell, Tabellenköpfe, Zustandsboxen, Beschriftungen, Speicherbalken | Matte Black #1C1D20 (auch Code-Blöcke) | Glacier Blue #9CC6E0 |
  | 10 %: Kapitelnummer, Fortschritt, Aufzählungspunkte, markierte Codezeilen, Schlüsselwörter, Sensor-Keil | Safety Orange #FF5F00 | Racing Red #E4002B |

- **Kontraste nachgerechnet:** Weiß auf Storm Grey 6,4:1. Safety Orange auf
  Storm Grey nur 2,1:1, deshalb dort nie als Schrift, nur als Fläche oder
  auf Matte Black (5,5:1). Bei Glacier Schrift Mattschwarz auf Polar White
  15:1, Racing Red 4,4:1 (nur große, fette Schrift) und Weiß auf Racing Red
  4,9:1. Glacier Blue ist zu hell für Schrift und nur Fläche. Code-Blöcke
  sind bei Glacier weiß, weil Rot auf Glacier Blue nur 2,7:1 hätte.
- **Glacier ist eine helle Präsentation.** Dafür laufen jetzt alle Farben im
  Stylesheet über Variablen (Hintergrund, Abdunklung hinter dem Text,
  Code-Farben, Boxen, Speicherbalken, Draufsicht). Die bisherigen
  Varianten sehen unverändert aus.
- 3D-Szene: Hintergrund in der Variantenfarbe, der Sensor-Keil im Akzent
  (wie ein zweifarbig gedrucktes Teil). Auf farbigem Hintergrund zeigte der
  Boden eine harte Horizontlinie, dort wird jetzt nur noch der Schatten des
  Modells gezeichnet.
- In Glacier sind Akzent und Alarm dasselbe Rot. Der Alarm ist trotzdem
  eindeutig, weil er immer mit Text („Alarm“) erscheint.
- Mit Playwright in 1920 × 1080 angesehen (Deckblatt, Zustände,
  Pin-Zuordnung, Code, Arbeitsspeicher), keine Fehler in der Konsole.

**Offene Punkte:**

- Variante auswählen (jetzt fünf), in `build.mjs` als `DEFAULT_THEME`
  eintragen und neu bauen.
- Glacier am Beamer prüfen: Helle Folien wirken im abgedunkelten Raum
  grell, dafür sind sie bei Tageslicht besser lesbar.

---

## 40. Prompt — Storm als Farbschema, Feinschliff, Maskottchen auf der KI-Folie (01.12.2026)

> Wir nehmen storm. Geb storm nochmal nen feinschliff und check es durch. vergiss nicht die version mit dem 2. fenster mit den sprechernotizen usw.

Während der Arbeit nachgeschoben:

> Entferne auf der vorletzen folie (die KI folie) die tabelle und füg einfach das claude code maskottchen als grafik dort ein.

### Antwort

- **Storm ist Standard:** `DEFAULT_THEME = 'storm'` in
  `praesentation/build.mjs`. Gebaut werden nur noch die beiden Hauptdateien,
  der Ordner `praesentation/varianten/` ist gelöscht. Die verworfenen
  Paletten bleiben in `src/themes.js`, falls doch noch umgeschaltet wird.
- **Durchgesehen:** alle 34 Folien in 1920 × 1080 (jeweils mit allen
  Klicks), dazu in der Vortragsversion die Referentenansicht (Taste P),
  Notizen (N), Übersicht (O) und Hilfe (H). Die Abgabe-Datei hat keine
  Notizen, P öffnet dort nichts. Keine Fehler in der Konsole.
- **Feinschliff nach der Durchsicht:**
  - Erfassungsbereich des Melders (Folien 3, 5, 28) war eine große
    braun-orange Fläche, damit weit über den 10 % Akzent. Jetzt nur noch
    angedeutet.
  - Hervorgehobene Tabellenzeile (Folie 13) und aktiver Zustand (Folie 6)
    waren bräunlich, weil Orange halbtransparent über Grau lag. Jetzt
    schwarzer Grund mit orangem Rand.
  - Wo das Modell unten in die Fortschrittsleiste ragt (Folien 6, 15, 21,
    23 bis 25), blendet ein Verlauf es aus, damit „Fazit“ und „Demo“ lesbar
    bleiben.
  - Schatten der 3D-Teile leichter, auf Grau fielen weit entfernte Schatten
    auf.
  - Referentenansicht: Die Vorschau der nächsten Folie hatte noch einen
    schwarzen Hintergrund, jetzt Storm Grey.
  - Notizen und Übersicht sind jetzt deckend.
- **KI-Folie (Folie 32):** Tabelle „Wir / Claude Code“ entfernt, an ihrer
  Stelle das Maskottchen von Claude Code als Pixelgrafik (SVG direkt in der
  Folie, Claude-Orange #D97757), nachgezeichnet nach der Blockgrafik im
  Startbildschirm. Die Blockpixel im Terminal sind doppelt so hoch wie
  breit, das ist übernommen. Die Aufteilung, wer was gemacht hat, steht
  weiter in den Sprechernotizen.
- `praesentation/vorschau.jpg` (Bild im Wiki) neu: Pin-Zuordnung in Storm.

**Offene Punkte:**

- Am Beamer prüfen (Storm Grey kann je nach Beamer heller oder bläulicher
  wirken), einmal komplett mit Referentenansicht durchproben.

> auf main übernehmen

Schritte 36 bis 40 als Fast-Forward nach `main` übernommen, `main` hatte
keine eigenen neuen Commits.

---

## 41. Prompt — Code-Folien einfacher erklärt, mit Vergleichen (08.12.2026)

> So, guten Morgen, Claude. Pass doch mal bitte unsere Präsentation an. Und zwar die Code-Folien in der Präsentation. Die sind ein bisschen zu tiefgründig. Das erklärt das Ganze mal so ein bisschen simpler, einfacher. Stell Vergleiche auf, irgendwie sowas, damit das einfach verständlich ist für einen Zuschauer, der sich mit dem Code vielleicht nicht so auskennt, was der Code da an den Stellen macht. Denk an die Sprechernotizen und die beiden Versionen von der Präsentation, also die normale und unsere Vortragsversion.

### Antwort

- **Folien 13 bis 21** (Sourcecode bis Admin-Menü): Jede Folie hat jetzt
  einen schwarzen Kasten „Vergleich“ mit einem Bild aus dem Alltag. Die
  Code-Auszüge bleiben (die Lehrkraft prüft, ob wir den Code erklären
  können), die Stichpunkte darunter sind ohne Fachbegriffe formuliert.

  | Folie | Vergleich |
  |---|---|
  | 13 Sourcecode | Bibliotheken sind Fertigteile |
  | 14 `loop()` | Wachmann auf Rundgang: überall kurz nachsehen, nirgends stehen bleiben |
  | 15 Zustandsautomat | Ampel: immer genau ein Zustand, beim Umschalten läuft eine Stoppuhr |
  | 16 Zugriff | Geldautomat: dreimal falsch, dann ist Schluss |
  | 17 Töne | Martinshorn: hoch, runter, zweimal pro Sekunde |
  | 18 Tastenfeld | Schiffe versenken: Spalte 2, Reihe 2 ist die 5 |
  | 19 Bewegung | Glocke an der Ladentür: bimmelt einmal beim Reinkommen |
  | 20 RFID/EEPROM | EEPROM als Notizbuch, das ohne Strom nichts vergisst |
  | 21 Admin-Menü | Hotelrezeption: Karten anlernen und löschen |

- Folie 17: Stichpunkt zum Fehlerton durch den Vergleich ersetzt (die
  Frequenzen stehen weiter in den Notizen). Folie 20: EEPROM-Tabelle durch
  den Vergleich ersetzt, der Aufbau des EEPROM steht in den Notizen. Einige
  Code-Blöcke etwas kleiner gesetzt, damit der Kasten Platz hat.
- **Sprechernotizen** neu gegliedert: zuerst „Vergleich“, dann „So erklärt
  ihr es“ in einfacher Sprache mit weiteren Bildern (Nudelnkochen statt
  `delay()`, Uhrzeiger für Modulo, Gitarrensaite für den Buzzer, springender
  Ball fürs Entprellen, Whiteboard und Notizbuch für Arbeitsspeicher und
  EEPROM). „Zeile für Zeile“ heißt jetzt „Zum Nachschlagen“, ist einfacher
  formuliert und mit „Nicht vorlesen“ markiert. „Falls jemand fragt“ bleibt.
- Neue CSS-Klasse `.vgl` in `deck.css` (Storm: Matte Black mit orangem
  Rand, Orange nur auf Schwarz).
- Beide Dateien neu gebaut. Die Abgabe-Version hat die Kästen, aber keine
  Notizen; die Vortragsversion hat beides. Alle neun Folien in 1920 × 1080
  geprüft (Admin-Menü auch mit allen Klicks), nichts überlappt.

**Offene Punkte:**

- Einmal laut durchsprechen: Die Notizen sind einfacher, aber die Zeiten pro
  Folie (`data-min`) sind unverändert.

---

## 42. Prompt — Präsentation kürzer, weniger Klicks (08.12.2026)

> uns ist aufgefallen, dass es relativ anstregend ist unsere präsentation vorzutragen, mit teilweise den kleinen einzelschritten auf folien. kann man das auf einigen folien reduzieren? Außerdem haben wir bei letzten testlauf fast 15 min länger gebraucht als geplant. was könnte man ändern?

### Antwort

- **Ursache der Überzeit:** Die gesprochenen Teile der Notizen hatten
  zusammen gut 4000 Wörter, bei normalem Sprechtempo (rund 120 Wörter pro
  Minute) über 30 Minuten plus Demo. Die Zielzeiten auf den Folien rechneten
  mit 23 Minuten, passten also nicht zu den Notizen.
- **6 Folien gestrichen, 34 → 28:**

  | Folie | wohin der Inhalt ging |
  |---|---|
  | Symbole und Töne | Anforderungen, Live-Demo |
  | Stromversorgung | Stichpunkt und Notizen beim Gehäuse |
  | Töne ohne Warten | ein Satz und eine Rückfrage bei `loop()` |
  | Admin-Menü | Notizen bei RFID und EEPROM, Live-Demo |
  | Der Weg | entfällt, die Problem-Folien erzählen ihn selbst |
  | Der RFID-Leser | Rückfragen bei „Zwei Bauteile, ein Pin“ |

- **Klicks 48 → 9:** Bauteile, Pin-Tabelle, Gehäuse, Display und
  Alarm-Bugfix zeigen alles auf einmal (3D-Modell mit neuen Szenen
  `parts-all` mit Beschriftung, `pins-run`, `sh-cycle`). Pin-Konflikt und
  Keil haben nur noch einen Klick (Keil: flach, dann 60°), „Dazu“ zu
  `SPI.begin()` steht in den Rückfragen. Geblieben sind die 5 Klicks bei den
  Zuständen (ein Zustand pro Klick, das ist die Erklärung), der Schaltplan
  und der Speicherbalken.
- **Notizen etwa halbiert**, gesprochen jetzt rund 2000 Wörter. Was nur für
  Rückfragen gebraucht wird, steht unter „Falls jemand fragt“ (neu auch bei
  Gehäuse und Pin-Konflikt). Stellen zum Selbstfüllen auf je einen Satz
  begrenzt.
- **Zielzeiten neu berechnet** aus der Länge der Notizen (120 Wörter pro
  Minute plus 0,1 min pro Folie), Demo 3 Minuten: zusammen etwa 21,5
  Minuten, Jan 8,8 und Hugo 9,0 plus die gemeinsamen Folien, also jeder über
  10 Minuten. Ablauf-Folie: 3, 8, 4, 2 und 3 Minuten.
- Beide Versionen neu gebaut, alle Folien durchgeklickt, Referentenansicht
  geprüft, keine Fehler in der Konsole. README und Abschlussplan
  (Foliennummern der eigenen Stellen) angepasst.

**Offene Punkte:**

- Einen Testlauf mit Stoppuhr machen. Wer frei spricht und ausschmückt, ist
  schnell wieder 20 bis 30 % über der Zielzeit: Die Stoppuhr in der
  Referentenansicht wird orange, sobald ihr 30 Sekunden drüber seid.
- Fallen die gestrichenen Folien doch auf (zum Beispiel die Ton-Buttons),
  lassen sie sich aus dem Git-Verlauf zurückholen.

> auf main übernehmen

Schritte 41 und 42 als Fast-Forward nach `main` übernommen, `main` hatte
keine eigenen neuen Commits.

---

## Anhang — Stand der Dateien

| Datei | Zweck |
|---|---|
| [../Code/hardware_test/hardware_test.ino](../Code/hardware_test/hardware_test.ino) | Bring-up-Test aller Bauteile (vor dieser Sitzung entstanden) |
| [../Code/alarm_system/alarm_system.ino](../Code/alarm_system/alarm_system.ino) | Hauptfirmware: Zustandsautomat, PIN, Icons, Töne |
| [../Code/display_test/display_test.ino](../Code/display_test/display_test.ino) | Isolierter OLED-Test + SRAM-Anzeige zur Fehlersuche |
| [../CLAUDE.md](../CLAUDE.md) | Projektvorgaben, Pinbelegung, Hardware-Fakten, SRAM-Hinweis |

**Offener Punkt:** Die Reset-Diagnose (zu wenig freier SRAM) gilt erst als
bestätigt, wenn der neue `free SRAM:`-Wert im Seriellen Monitor deutlich über
300 liegt und die Resets ausbleiben. Kein Sketch
dieser Sitzung wurde kompiliert, da auf dem Rechner keine arduino-cli vorhanden
ist.
