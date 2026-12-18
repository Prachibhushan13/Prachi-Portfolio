/**
 * Google Apps Script Web App for Prachi Portfolio "Send A Signal" form.
 *
 * Setup:
 * 1. Open your Google Sheet:
 *    https://docs.google.com/spreadsheets/d/1buc_TIWvN0GPAooGhARkF5-omCs8rr8fkVEjX9n_9SU/edit
 * 2. Go to Extensions -> Apps Script.
 * 3. Replace the contents of Code.gs with this file and click Save.
 * 4. Click Deploy -> New deployment.
 *    - Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Authorize the script when prompted and copy the Web App URL (ends with /exec).
 * 6. Add that URL as GOOGLE_SHEET_WEBHOOK_URL in:
 *    - Local: .env.local
 *    - Production (Vercel / Netlify / etc.): Environment Variables
 */

const SPREADSHEET_ID = "1buc_TIWvN0GPAooGhARkF5-omCs8rr8fkVEjX9n_9SU";
const HEADERS = [
  "Timestamp",
  "Player Name",
  "Signal Address (Email)",
  "Message"
];

function getTargetSheet_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheets()[0];

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }

  return sheet;
}

function sanitizeCell_(value) {
  const text = String(value || "").trim();
  // Prevent Google Sheets formula injection from untrusted form input.
  if (/^[=+\-@\t\r]/.test(text)) {
    return "'" + text;
  }
  return text;
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  try {
    const sheet = getTargetSheet_();
    return jsonResponse_({
      ok: true,
      sheetName: sheet.getName(),
      rows: sheet.getLastRow()
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: err && err.message ? err.message : String(err)
    });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(rawBody);

    const timestamp =
      sanitizeCell_(data.timestamp) ||
      new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    const name = sanitizeCell_(data.name);
    const email = sanitizeCell_(data.email);
    const message = sanitizeCell_(data.message);

    if (!name || !email || !message) {
      return jsonResponse_({
        success: false,
        error: "Name, email, and message are required."
      });
    }

    const sheet = getTargetSheet_();
    sheet.appendRow([timestamp, name, email, message]);

    return jsonResponse_({
      success: true,
      message: "Saved to Google Sheet."
    });
  } catch (err) {
    return jsonResponse_({
      success: false,
      error: err && err.message ? err.message : String(err)
    });
  } finally {
    if (lock.hasLock()) {
      lock.releaseLock();
    }
  }
}
