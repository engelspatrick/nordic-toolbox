# Einrichtung: Formular mit der Google-Tabelle verbinden

Das Skript ist bereits mit deiner Tabelle verknüpft (ID `1Dy5Va2jjYYscMA5QAT20aI0_y2Jd-OVln9-fpXNMkjY`). Einmalig noch, ca. 5 Minuten:

1. **Tabelle öffnen** (Konto patrick@visvitalis.nl) → *Erweiterungen → Apps Script*.
2. **Skript einfügen** – den vorhandenen Code löschen, den kompletten Inhalt von `google-apps-script.gs` einfügen, speichern (Disketten-Symbol).
3. **Veröffentlichen** – oben rechts *Bereitstellen → Neue Bereitstellung* → Zahnrad → **Web-App**.
   - Ausführen als: **Ich**
   - Zugriff: **Jeder**
   - *Bereitstellen* klicken, Berechtigungen erlauben (bei „App nicht überprüft“: *Erweitert → Weiter* – das ist dein eigenes Skript).
4. **Adresse kopieren** – die Web-App-URL (endet auf `/exec`) an Claude schicken oder selbst in `index.html` bei `const ENDPOINT = "";` eintragen.

Jede Anmeldung erscheint danach als neue Zeile im Blatt „Anmeldungen“ (wird beim ersten Eintrag automatisch angelegt). Die Spalten „(Nordic)“ enthalten die englischen Begriffe, wie sie im NordicVMS-System auszuwählen sind. Die Spalte „Status“ ist für deinen Vermerk, wenn das Konto angelegt ist.

E-Mail-Benachrichtigung abschalten: im Skript `BENACHRICHTIGUNG_AN = ''` setzen.

Formular-Adresse: https://engelspatrick.github.io/nordic-toolbox/anmeldung/
