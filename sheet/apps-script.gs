// טופס הצטרפות לקהילת פלוס מינוס -> גיליון "עסקים", וגם מקור המאגר של ציטי.
// מדביקים ב: הרחבות > Apps Script, שומרים, ופורסים כ"אפליקציית אינטרנט".
const SHEET = 'עסקים';
const KEY = 'PUT_KEY_HERE'; // מפתח קריאה לציטי בלבד (לא סיסמה של גוגל)

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = e.parameter || {};
    if (p.website) return out({ ok: true }); // מלכודת לבוטים
    for (const k of ['name', 'field', 'phone', 'services', 'consent']) if (!p[k]) return out({ ok: false, error: 'missing ' + k });
    const c = v => String(v || '').trim().slice(0, 600).replace(/^[=+\-@]/, "'$&");
    const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
    const last = sh.getLastRow();
    const n = (Number(sh.getRange(last, 1).getValue()) || last - 2) + 1;
    sh.appendRow([n, c(p.field), c(p.name), "'" + c(p.phone), c(p.services), c(p.audience), c(p.contact), c(p.notes), c(p.unique), c(p.collab), new Date(), 'טופס הצטרפות']);
    try {
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'עסק חדש הצטרף: ' + p.name,
        'תחום: ' + p.field + '\nטלפון: ' + p.phone + '\nשירותים: ' + p.services + '\n\n' + SpreadsheetApp.getActive().getUrl());
    } catch (err) {}
    return out({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// ציטי קורא מכאן את כל העסקים (רק עם המפתח)
function doGet(e) {
  if (!e || !e.parameter || e.parameter.k !== KEY) return out({ ok: false });
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const last = sh.getLastRow();
  if (last < 3) return out({ ok: true, rows: [] });
  const rows = sh.getRange(3, 1, last - 2, 10).getDisplayValues()
    .filter(r => r[2] && r[3])
    .map(r => r.slice(1)); // תחום, שם, טלפון, שירותים, קהל, פרטים, הערות, ייחוד, שת"פ
  return out({ ok: true, rows });
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
