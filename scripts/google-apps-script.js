/**
 * Google Apps Script for RSVP → Google Sheet
 *
 * Setup:
 * 1. Create a Google Sheet named "Invitati Sorin Alexandrina"
 * 2. First row headers:
 *    Timestamp | Nume | Confirmare | Partener | Nr copii | Meniu standard | Meniu vegetarian | Meniu de post | Mentiuni | Telefon | Cazare
 * 3. Extensions → Apps Script → paste this file
 * 4. Deploy → New deployment → Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL into VITE_RSVP_WEBAPP_URL
 */

const HEADERS = [
  'Timestamp',
  'Nume',
  'Confirmare',
  'Partener',
  'Nr copii',
  'Meniu standard',
  'Meniu vegetarian',
  'Meniu de post',
  'Mențiuni',
  'Telefon',
  'Cazare',
]

function ensureHeaders(sheet) {
  const firstRow = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0]
  const missing = firstRow.every((cell) => cell === '')
  const outdated = firstRow.join('|') !== HEADERS.join('|')

  if (missing || outdated) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
  }
}

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
  ensureHeaders(sheet)
  const data = JSON.parse(e.postData.contents)

  sheet.appendRow([
    new Date(),
    data.name || '',
    data.attendance || '',
    data.partner || '',
    data.children || 0,
    data.menuStandard || 0,
    data.menuVegetarian || 0,
    data.menuLent || 0,
    data.notes || '',
    data.phone || '',
    data.accommodation || '',
  ])

  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
    ContentService.MimeType.JSON,
  )
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
    ContentService.MimeType.JSON,
  )
}
