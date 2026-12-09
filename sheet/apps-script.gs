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
    // עסק שכבר קיים (לפי מספר הטלפון): מעדכנים את השורה שלו במקום להוסיף שורה כפולה
    const norm = x => { let d = String(x || '').replace(/\D/g, ''); if (d.startsWith('972')) d = '0' + d.slice(3); return d; };
    const ph = norm(p.phone);
    let row = 0, phones = [];
    if (ph.length >= 9 && last >= 3) {
      phones = sh.getRange(3, 4, last - 2, 1).getDisplayValues();
      for (let i = 0; i < phones.length; i++) if (norm(phones[i][0]) === ph) { row = i + 3; break; }
    }
    const updated = !!row;
    if (row) {
      const cur = sh.getRange(row, 1, 1, 12).getValues()[0];
      const set = (col, v) => { if (String(v || '').trim()) cur[col - 1] = c(v); };
      if (p.field !== 'אחר' || !String(cur[1]).trim()) set(2, p.field);
      set(3, p.name);
      set(5, p.services); set(6, p.audience); set(7, p.contact); set(8, p.notes); set(9, p.unique); set(10, p.collab);
      cur[10] = new Date(); cur[11] = 'עודכן בטופס';
      cur[3] = "'" + phones[row - 3][0];
      sh.getRange(row, 1, 1, 12).setValues([cur]);
    } else {
      const n = (Number(sh.getRange(last, 1).getValue()) || last - 2) + 1;
      sh.appendRow([n, c(p.field), c(p.name), "'" + c(p.phone), c(p.services), c(p.audience), c(p.contact), c(p.notes), c(p.unique), c(p.collab), new Date(), 'טופס הצטרפות']);
    }
    try {
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(), (updated ? 'עסק עדכן פרטים: ' : 'עסק חדש הצטרף: ') + p.name,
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
