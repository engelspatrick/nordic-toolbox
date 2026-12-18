# Einrichtung: Formular mit Google-Tabelle verbinden

Das Formular (`index.html`) schickt jede Anmeldung an eine Google-Tabelle. Einmalig einrichten, ca. 10 Minuten:

1. **Tabelle anlegen** – in Google Drive (patrick@visvitalis.nl) eine neue Google-Tabelle anlegen, z. B. „NordicVMS Anmeldungen DE“.
2. **Skript einfügen** – in der Tabelle: *Erweiterungen → Apps Script*. Den vorhandenen Code löschen und den kompletten Inhalt von `google-apps-script.gs` einfügen. Speichern.
3. **Veröffentlichen** – oben rechts *Bereitstellen → Neue Bereitstellung*. Typ: **Web-App**.
   - Ausführen als: **Ich**
   - Zugriff: **Jeder**
   - *Bereitstellen* klicken und die Berechtigungen bestätigen (Google warnt evtl. „App nicht überprüft“ → *Erweitert → Weiter*; das ist dein eigenes Skript).
4. **Adresse kopieren** – die angezeigte Web-App-URL (endet auf `/exec`) kopieren.
5. **Im Formular eintragen** – in `index.html` ganz unten die Zeile `const ENDPOINT = "";` suchen und die URL zwischen die Anführungszeichen setzen.

Danach landet jede Anmeldung als neue Zeile im Blatt „Anmeldungen“. Die Spalten „Gender/Profession/Country/Interests/Source (Nordic)“ enthalten die englischen Begriffe genau so, wie sie im NordicVMS-System auszuwählen sind. Die Spalte „Status“ ist für deinen Vermerk, wenn das Konto angelegt ist.

Die E-Mail-Benachrichtigung abschalten: in Zeile 8 des Skripts `BENACHRICHTIGUNG_AN = ''` setzen.

Formular-Adresse: https://engelspatrick.github.io/nordic-toolbox/anmeldung/
