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
      // עסק חדש נכנס מעל "עסקים שנדרש עדכון פרטים" (אם יש כזו שורה), ולא בתחתית
      const bc = sh.getRange(1, 2, last, 2).getDisplayValues();
      let sep = 0;
      for (let i = 0; i < bc.length; i++) if (/^⬇️/.test(bc[i][0]) || /^⬇️/.test(bc[i][1])) { sep = i + 1; break; }
      const vals = [n, c(p.field), c(p.name), "'" + c(p.phone), c(p.services), c(p.audience), c(p.contact), c(p.notes), c(p.unique), c(p.collab), new Date(), 'טופס הצטרפות'];
      if (sep) { sh.insertRowBefore(sep); sh.getRange(sep, 1, 1, 12).setValues([vals]); sh.getRange(sep, 4).setNumberFormat('@'); }
      else sh.appendRow(vals);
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
  // מאגר העסקים באתר (biz.html): רק הפרטים הציבוריים, בלי הערות פנימיות
  if (e && e.parameter && e.parameter.list) {
    const cache = CacheService.getScriptCache();
    const hit = cache.get('list');
    if (hit) return ContentService.createTextOutput(hit).setMimeType(ContentService.MimeType.JSON);
    const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
    const last = sh.getLastRow();
    const rows = last < 3 ? [] : sh.getRange(3, 1, last - 2, 10).getDisplayValues()
      .filter(r => r[2] && r[3] && !/^לא ידוע/.test(r[2]))
      .map(r => ({ field: r[1], name: r[2], phone: r[3], services: r[4], audience: r[5], contact: r[6], unique: r[8], collab: r[9] }));
    const txt = JSON.stringify({ ok: true, rows });
    try { cache.put('list', txt, 300); } catch (err) {}
    return ContentService.createTextOutput(txt).setMimeType(ContentService.MimeType.JSON);
  }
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
