/**
 * NordicVMS – Therapeuten-Registrierung (deutsch)
 * Empfängt die Formulardaten von anmeldung/index.html und schreibt sie
 * als neue Zeile in das Tabellenblatt "Anmeldungen".
 * Optional: Benachrichtigung per E-Mail bei jeder neuen Anmeldung.
 */

const BENACHRICHTIGUNG_AN = 'patrick@visvitalis.nl'; // leer lassen ('') = keine E-Mail
const BLATT = 'Anmeldungen';

// Spalten: [Überschrift in der Tabelle, Feldname aus dem Formular]
const SPALTEN = [
  ['Eingang', null],
  ['Status (angelegt?)', null],
  ['Anrede', 'anrede'], ['Gender (Nordic)', 'gender_en'],
  ['Titel', 'titel'], ['Vorname', 'vorname'], ['Nachname', 'nachname'],
  ['Geburtsdatum', 'geburtsdatum'], ['E-Mail', 'email'], ['Telefon', 'telefon'],
  ['Beruf', 'beruf'], ['Profession (Nordic)', 'profession_en'],
  ['Praxis / Firma', 'firma'], ['Straße', 'strasse'], ['Adresszusatz', 'zusatz'],
  ['PLZ', 'plz'], ['Ort', 'ort'], ['Land', 'land'], ['Country (Nordic)', 'country_en'],
  ['USt-IdNr.', 'ustid'],
  ['Interessen', 'interessen'], ['Interests (Nordic)', 'interests_en'],
  ['Supplemente', 'supplemente'], ['Patienten/Woche', 'patienten'],
  ['Quelle', 'quelle'], ['Source (Nordic)', 'source_en'],
  ['Sprache', 'sprache'], ['Einwilligung Datenschutz', 'datenschutz']
];

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.website) return ok_();                 // Spam-Falle
  if (!p.email || !p.vorname || !p.nachname) return ok_();

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(BLATT) || ss.insertSheet(BLATT);
    if (sh.getLastRow() === 0) {
      sh.appendRow(SPALTEN.map(s => s[0]));
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, SPALTEN.length).setFontWeight('bold');
    }
    const zeile = SPALTEN.map(([titel, feld]) => {
      if (titel === 'Eingang') return new Date();
      if (!feld) return '';
      return sauber_(p[feld]);
    });
    sh.appendRow(zeile);
  } finally {
    lock.releaseLock();
  }

  if (BENACHRICHTIGUNG_AN) {
    MailApp.sendEmail(
      BENACHRICHTIGUNG_AN,
      'Neue Therapeuten-Anmeldung: ' + p.vorname + ' ' + p.nachname,
      'Neue Anmeldung über das deutsche Formular:\n\n' +
      p.vorname + ' ' + p.nachname + ' – ' + (p.beruf || '') + '\n' +
      (p.email || '') + '\n\nAlle Angaben stehen in der Tabelle "' + BLATT + '".'
    );
  }
  return ok_();
}

// verhindert, dass Eingaben als Tabellenformel ausgeführt werden
function sauber_(v) {
  v = String(v || '').slice(0, 500);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function ok_() {
  return ContentService.createTextOutput('ok');
}
