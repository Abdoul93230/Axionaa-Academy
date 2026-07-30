/**
 * Axionaa Academy — Google Apps Script Inscriptions
 * ──────────────────────────────────────────────────
 * 1. Google Sheets → Extensions → Apps Script
 * 2. Collez ce code, sauvegardez
 * 3. Déployer → Nouveau déploiement → Web App
 *    - Exécuter en tant que : Moi
 *    - Accès : Tout le monde (anonyme)
 * 4. Copiez l'URL → .env → VITE_APPS_SCRIPT_URL
 */

const SHEET_NAME = 'Inscriptions';

function getSpreadsheet() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('SPREADSHEET_ID');
  if (id) {
    try { return SpreadsheetApp.openById(id); } catch(e) {}
  }
  const ss = SpreadsheetApp.create('Axionaa Academy — Inscriptions');
  props.setProperty('SPREADSHEET_ID', ss.getId());
  return ss;
}

function buildResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function doOptions() {
  return buildResponse({ ok: true });
}

function doPost(e) {
  try {
    const body    = JSON.parse(e.postData.contents);
    const prenom  = (body.prenom  || '').trim();
    const nom     = (body.nom     || '').trim();
    const tel     = (body.tel     || '').trim();

    if (!prenom || !nom || !tel) {
      return buildResponse({ success: false, error: 'Champs requis manquants' });
    }

    const ss    = getSpreadsheet();
    let sheet   = ss.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

    // En-têtes si vide
    if (sheet.getLastRow() === 0 || sheet.getRange(1, 1).getValue() !== '#') {
      sheet.insertRowBefore(1);
      sheet.getRange(1, 1, 1, 7).setValues([['#', 'Prénom', 'Nom', 'Téléphone', 'Statut', 'Date', 'Heure']]);
      sheet.getRange(1, 1, 1, 7)
        .setFontWeight('bold')
        .setBackground('#1a4bff')
        .setFontColor('#ffffff');
      [50,160,160,160,120,120,80].forEach((w,i) => sheet.setColumnWidth(i+1, w));
      // Forcer colonne Téléphone (D) en texte brut
      sheet.getRange(2, 4, 10000, 1).setNumberFormat('@');
    }

    const lastRow = Math.max(sheet.getLastRow(), 1);
    const newNum  = lastRow;

    const now  = new Date();
    const date = Utilities.formatDate(now, 'UTC+1', 'dd/MM/yyyy');
    const time = Utilities.formatDate(now, 'UTC+1', 'HH:mm');

    sheet.appendRow([newNum, prenom, nom, String(tel), 'Nouveau', date, time]);
    // Forcer la cellule téléphone en texte pour éviter l'interprétation comme nombre/formule
    const telCell = sheet.getRange(sheet.getLastRow(), 4);
    telCell.setNumberFormat('@');
    telCell.setValue(String(tel));

    const row = sheet.getLastRow();
    if (row % 2 === 0) {
      sheet.getRange(row, 1, 1, 7).setBackground('#f0f4ff');
    }

    return buildResponse({ success: true, numero: newNum });

  } catch (err) {
    return buildResponse({ success: false, error: err.toString() });
  }
}

function doGet() {
  try {
    const ss    = getSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME);
    const hasHeader = sheet && sheet.getLastRow() > 0 && sheet.getRange(1,1).getValue() === '#';
    const count = sheet ? Math.max(sheet.getLastRow() - (hasHeader ? 1 : 0), 0) : 0;
    return buildResponse({ success: true, count });
  } catch (err) {
    return buildResponse({ success: false, count: 0, error: err.toString() });
  }
}
