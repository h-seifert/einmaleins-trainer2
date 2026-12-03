# Einmaleins-Trainer

## Name
Einmaleins-Trainer – Übungsprogramm für das kleine Einmaleins mit einstellbarem Zeitziel

## Fach
Mathematik

## Zielgruppe
Schülerinnen und Schüler der Grundschule, vor allem Jahrgangsstufen 2 bis 4 (Erarbeitung, Festigung und Automatisierung des kleinen Einmaleins), außerdem zur Wiederholung in Jahrgangsstufe 5. Die genaue Zuordnung legt die Lehrkraft fest.

## Lernziele
Die Lernenden …
- nennen die Ergebnisse der Einmaleins-Reihen von 1 bis 10 sicher,
- rufen diese Ergebnisse schnell aus dem Gedächtnis ab (Automatisierung),
- leiten vergessene Ergebnisse aus Kernaufgaben ab (Verdoppeln, Halbieren, Nachbaraufgaben, Tauschaufgaben),
- lösen die zugehörigen Geteiltaufgaben mithilfe der Umkehraufgabe.

## Didaktischer Einsatz
- Kurze Übungsphasen im Unterricht (Einzel- oder Partnerarbeit, auch am interaktiven Display)
- Selbstständige Wiederholung zu Hause
- Ersetzt nicht das Lehrwerk und dient nicht der Leistungsbewertung oder Notengebung.

## Funktionen
- **Auswahl der Reihen** (1er bis 10er einzeln) mit Schnellauswahl „Kernreihen (1, 2, 5, 10)“, „Alle Reihen“, „Keine“.
- **Aufgabenart**: Malaufgaben, Geteiltaufgaben oder gemischt. Bei Malaufgaben wird die Reihenfolge der Faktoren zufällig gewählt (Tauschaufgaben). Doppelte Aufgaben (z. B. 2 · 5 aus der 2er- und 5er-Reihe) kommen in einer Auswahl nur einmal vor. Die Null kommt nicht vor (keine Division durch null).
- **Anzahl**: 10, 20 oder 30 Aufgaben in zufälliger Reihenfolge.
- **Eingabe** über die Tastatur (Enter prüft) oder über große Zifferntasten auf dem Bildschirm (für Touch und interaktive Tafeln).
- **Sofortige Rückmeldung** mit Text und Symbol (✓ / ✗ / ⏱), nicht nur über Farbe. Die richtige Lösung wird immer angezeigt.
- **Rechenwege** bei falschen Antworten: Ableitung aus Kernaufgaben (z. B. „7 · 8 = 5 · 8 + 2 · 8 = 40 + 16 = 56“, „9 · 6 = 10 · 6 − 1 · 6“), Hinweis auf die Tauschaufgabe, bei Geteiltaufgaben die passende Malaufgabe.
- **Hinweise auf typische Fehler**: addiert statt multipliziert, „einen Einer zu viel/zu wenig“ (Nachbaraufgabe), bei Geteiltaufgaben Probe mit der Malaufgabe.
- **Punktefeld** als Veranschaulichung bei falschen Antworten (Reihen × Punkte, in Fünferbündeln gegliedert).
- **Wiederholung**: Falsche und zu langsam gelöste Aufgaben kommen am Ende der Runde einmal wieder. Nach der Runde können diese Aufgaben gezielt geübt werden.
- **Einmaleins-Tafel** (1 · 1 bis 10 · 10) zum Nachschlagen; Kernreihen und Quadratzahlen hervorgehoben.
- **Auswertung** nur zur Selbstkontrolle („beim ersten Versuch richtig: x von y“, „davon innerhalb des Zeitziels: z“), ohne Noten, ohne Bestenliste, ohne Punkte- oder Belohnungssystem.
- **Ergebnisbericht** am Ende jeder Runde (auch bei vorzeitigem Beenden): Datum und Uhrzeit, Aufgabenart und Reihen, Zeitziel, Anzahl der bearbeiteten Aufgaben, „beim ersten Versuch richtig“ und „davon im Zeitziel“ sowie eine Tabelle der falschen und der richtigen, aber zu langsamen Aufgaben mit der eigenen Antwort (✓/✗ und benötigte Zeit), der richtigen Lösung mit Rechenweg und dem Ergebnis der Wiederholung. Ohne Note, ohne Bewertung.
- **Drucken / als PDF sichern**: Die Schaltfläche „Bericht drucken oder als PDF sichern“ öffnet den Druckdialog des Browsers (`window.print()`). Die Druckansicht zeigt nur den Bericht, schwarz auf weiß, mit einer leeren Zeile „Name: ____ Klasse: ____“ zum Ausfüllen von Hand. Als PDF sichern geht über den Druckdialog („Als PDF speichern“). So können Lernende ihr Ergebnis der Lehrkraft zeigen oder abgeben, ohne dass die Anwendung Daten speichert oder überträgt.
- **Optional**: Nach einer richtigen Antwort automatisch nach 1,5 Sekunden weiter (abschaltbar).

### Zeitziel (Umgang mit dem Zeitlimit)
- **Didaktische Begründung:** Ziel des Einmaleins-Trainings ist die Automatisierung. Ein Ergebnis, das innerhalb von etwa 4 Sekunden kommt, wird in der Regel aus dem Gedächtnis abgerufen und nicht mehr abgezählt oder abgeleitet. Das Zeitziel zeigt den Lernenden, welche Aufgaben schon „sitzen“.
- **Einstellbar und abschaltbar:** 4 Sekunden (Standard), 8 Sekunden, 15 Sekunden oder „Ohne Zeit“.
- **Kein Abbruch:** Wenn die Zeit abgelaufen ist, bleibt die Aufgabe stehen. Es erscheint der ruhige Hinweis „Die 4 Sekunden sind um. Rechne in Ruhe weiter.“ Damit ist das Zeitlimit für niemanden eine Hürde, die Bearbeitung verhindert (vgl. WCAG 2.2, Kriterium 2.2.1).
- **Wertung:** Eine richtige, aber zu langsame Antwort zählt als richtig. Die Rückmeldung lautet freundlich „Richtig! … Das Ergebnis stimmt, es geht nur noch nicht ganz so schnell.“ mit Merkhilfe; die Aufgabe wird am Ende wiederholt.
- **Darstellung:** Ein schrumpfender Balken und ein Text („Noch 3 Sekunden“). Kein Rot, kein Blinken, kein Ton. Bei `prefers-reduced-motion` wird der Balken nur einmal pro Sekunde aktualisiert statt fließend.
- Wechselt man den Browser-Tab, wird die Zeitmessung angehalten.
- Die Zeit wird nur im Arbeitsspeicher gemessen, im Ergebnisbericht der laufenden Runde angezeigt und nicht gespeichert.

## Technik
- HTML5, CSS3, JavaScript (ohne Frameworks, ohne Build-Schritt)
- Dateien: `index.html`, `style.css`, `script.js`, `assets/icon.svg`
- Läuft auf jedem statischen Webspace; einfach alle Dateien hochladen.
- Content-Security-Policy per `<meta>`-Tag: `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'`
- Benutzereingaben werden nur als Zahl ausgewertet und nie als HTML interpretiert (ausschließlich `textContent`/DOM-Methoden, kein `innerHTML`, kein `eval`).
- Systemschriften, keine Webfonts.

### Empfehlung für den Server (nicht Teil des Projekts, ungeprüft)
Einige Schutzmaßnahmen lassen sich nur als HTTP-Header setzen, z. B. `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff` und `Referrer-Policy: no-referrer`. Ob und wie das möglich ist, hängt vom Hosting ab (bei GitHub Pages nicht einstellbar).

## Abhängigkeiten
Keine. Es werden keine externen Bibliotheken verwendet; daher ist keine `THIRD_PARTY_LICENSES.md` nötig.

## Datenverarbeitung
- Die Anwendung fragt keine Namen, E-Mail-Adressen oder sonstigen personenbezogenen Daten ab.
- Eingaben, Antwortzeiten und Ergebnisse werden ausschließlich im Arbeitsspeicher des Browsers verarbeitet und beim Neuladen oder Schließen der Seite verworfen.
- Es werden keine Cookies, kein Local Storage, kein Session Storage und keine IndexedDB verwendet.
- Kein Tracking, keine Telemetrie, keine Werbung, keine Bestenlisten, keine Lern- oder Verhaltensprofile.
- **Ergebnisbericht:** Der Bericht wird nur im Browserfenster angezeigt und erst dann gedruckt oder als PDF gesichert, wenn die Nutzerin oder der Nutzer das selbst im Druckdialog auslöst. Die Anwendung fragt keinen Namen ab; auf dem Ausdruck steht nur eine leere Zeile zum handschriftlichen Ausfüllen. Ein gespeichertes PDF liegt danach auf dem jeweiligen Gerät und nicht bei der Anwendung oder dem Betreiber. Wenn Lernende ausgefüllte Berichte abgeben, liegt der weitere Umgang damit (Aufbewahrung, Vernichtung) bei der Lehrkraft bzw. Schule.
- **Hinweis:** Beim Abruf der Website verarbeitet der Webserver bzw. Hostinganbieter technisch bedingt Zugriffsdaten (z. B. IP-Adresse, Zeitpunkt, abgerufene Datei, Browserkennung). Diese Verarbeitung liegt außerhalb der Anwendung und muss in der Datenschutzerklärung des Betreibers beschrieben werden.

## Netzwerkverbindungen
Nach dem Laden von `index.html`, `style.css`, `script.js` und `assets/icon.svg` stellt die Anwendung keine weiteren Netzwerkverbindungen her (im Test geprüft: alle Anfragen gingen nur an den eigenen Server).

## Barrierefreiheit
Umgesetzt:
- Semantisches HTML (Überschriftenhierarchie, `fieldset`/`legend`, beschriftetes Eingabefeld, Tabelle mit Zeilen- und Spaltenköpfen)
- Vollständig per Tastatur bedienbar; Enter prüft bzw. geht weiter; sichtbare Fokusmarkierung
- Die Aufgabe wird für Screenreader als Text vorgelesen („7 mal 8 gleich“), Rückmeldungen über eine Statusregion (`role="status"`)
- Richtig/falsch zusätzlich durch Text, Symbol und Rahmenart (durchgezogen/gestrichelt) gekennzeichnet
- Zeitziel einstellbar und abschaltbar, keine Unterbrechung bei Zeitablauf (siehe oben)
- Helles und dunkles Farbschema (folgt der Systemeinstellung); Kontraste auf AA ausgelegt
- Schriftgrößen in `rem`, Bedienung bei Browser-Zoom und auf schmalen Bildschirmen (ab 320 px) möglich
- Große Schaltflächen (mind. 44–56 px hoch), geeignet für Touch und interaktive Tafeln
- Keine Animationen, nichts blinkt; `prefers-reduced-motion` wird berücksichtigt

Grenzen / nicht geprüft:
- Der Ergebnisbericht ist nicht fälschungssicher. Er ist eine Selbstauskunft zur Selbstkontrolle und kein Nachweis.
- Die Druckansicht wurde nur als PDF in Chromium geprüft, nicht mit echten Druckern, Safari/iPad oder Browsern auf interaktiven Tafeln. Manche Geräte bieten keinen Druckdialog; dann kann der Bericht am Bildschirm gezeigt oder per Bildschirmfoto festgehalten werden.
- Auf schmalen Bildschirmen (unter 560 px) wird die Berichtstabelle als Karten untereinander dargestellt; dabei können Screenreader die Tabellenstruktur verlieren. Die Spaltennamen stehen sichtbar über jedem Wert.
- Der Countdown wird Screenreadern bewusst nicht laufend vorgelesen (das wäre störend). Wer einen Screenreader nutzt, sollte „Ohne Zeit“ oder 15 Sekunden wählen; das Programm empfiehlt das nicht automatisch.
- Das automatische Weiterschalten nach einer richtigen Antwort kann eine Screenreader-Ansage abschneiden; es lässt sich in den Einstellungen ausschalten.
- Auf Smartphones erscheint beim Eingabefeld zusätzlich die Bildschirmtastatur des Geräts.
- Die Kontrastwerte wurden nach Farbwerten ausgewählt, aber nicht mit einem Messwerkzeug vollständig nachgeprüft.
- Ein Test mit echten Screenreadern (NVDA, VoiceOver, TalkBack) wurde noch nicht durchgeführt.
- Eine formale WCAG-2.2-Prüfung hat nicht stattgefunden; die Anwendung orientiert sich an Stufe AA, eine Konformität wird nicht zugesichert.

## Nutzung
1. Alle Dateien (inklusive Ordner `assets`) auf einen statischen Webspace hochladen oder lokal öffnen.
2. `index.html` im Browser aufrufen.
3. Reihen, Aufgabenart, Zeitziel und Anzahl wählen und „Übung starten“ drücken.

Hinweis: Beim direkten Öffnen der Datei vom Datenträger (`file://`) kann die Content-Security-Policy in einzelnen Browsern das Laden von `script.js` verhindern. Auf einem Webserver tritt das nicht auf.

## Lizenz
Die Lizenz des Projekts legt der Entwickler fest (noch nicht festgelegt). Alle Inhalte – Aufgaben, Texte, Rechenwege, Programmcode und das Icon – sind selbst erstellt; es wurden keine Inhalte aus Schulbüchern oder Verlagsmaterialien übernommen. Das Einmaleins selbst ist allgemeines mathematisches Wissen.
