/**
 * Google Apps Script — Backend Gratis Ucapan Tamu & RSVP (Google Sheets)
 *
 * Cara Pasang (2 menit):
 * 1. Buka Google Sheets baru, beri nama sheet pertama: "Ucapan"
 * 2. Buat baris header (A1:F1): id | name | attendance | guests | message | createdAt
 * 3. Klik menu Extensions -> Apps Script, tempel seluruh kode ini lalu Simpan.
 * 4. Klik Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Salin Web App URL yang muncul, lalu tempel ke properti `rsvpApiUrl`
 *    di file `src/config/weddingData.js`.
 */

const SHEET_NAME = 'Ucapan';

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  const sheet = getSheet_();
  const rows = sheet.getDataRange().getValues();
  if (rows.length <= 1) return jsonResponse_({ ok: true, wishes: [] });

  const wishes = rows
    .slice(1)
    .filter((r) => r[1] && r[4])
    .map((r) => ({
      id: String(r[0]),
      name: String(r[1]),
      attendance: String(r[2] || 'Hadir'),
      guests: Number(r[3] || 0),
      message: String(r[4]),
      createdAt: String(r[5] || new Date().toISOString()),
    }))
    .reverse();

  return jsonResponse_({ ok: true, wishes });
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    const name = String(body.name || '').trim().slice(0, 50);
    const message = String(body.message || '').trim().slice(0, 300);
    if (!name || !message) {
      return jsonResponse_({ ok: false, error: 'Data tidak lengkap.' });
    }

    const row = [
      String(body.id || 'wish-' + Date.now()),
      name,
      String(body.attendance || 'Hadir'),
      Number(body.guests || 0),
      message,
      String(body.createdAt || new Date().toISOString()),
    ];

    getSheet_().appendRow(row);
    return jsonResponse_({ ok: true });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  }
}
