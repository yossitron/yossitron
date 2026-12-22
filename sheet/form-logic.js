// טופס הצטרפות לקהילת פלוס מינוס -> גיליון "עסקים", וגם מקור המאגר של ציטי.
// הלוגיקה של הטופס. נטענת אוטומטית על ידי הקוד הקצר שב־Apps Script (sheet/apps-script.gs).
// KEY מגיע מהקוד הקצר, ולא נשמר כאן.
const SHEET = 'עסקים';

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.website) return out({ ok: true }); // מלכודת לבוטים
  // בלי מנעול: בקוד שנטען מהאתר המנעול של Google נתקע. מעט הרשמות, אז אין סכנה ממשית.
  try {
    const cc = v => String(v || '').trim().slice(0, 600).replace(/^[=+\-@]/, "'$&");
    // בקשת תזכורת: לקוח שציטי לא מצא לו איש מקצוע. נשמר בלשונית נפרדת, ויוסי מקבל מייל
    if (p.mode === 'remind') {
      const dg = String(p.phone || '').replace(/\D/g, '');
      if (!p.need || dg.length < 9 || dg.length > 12) return out({ ok: false, error: 'missing need/phone' });
      const ss = SpreadsheetApp.getActive(), T = 'ממתינים לאיש מקצוע';
      let rs = ss.getSheetByName(T);
      if (!rs) {
        rs = ss.insertSheet(T); rs.getRange(1, 1, 1, 5).setValues([['תאריך', 'מה מחפשים', 'שם', 'טלפון', 'סטטוס']]);
        try { rs.setRightToLeft(true); rs.setTabColor('#FFC21A');
        rs.getRange(1, 1, 1, 5).setFontWeight('bold').setFontSize(12).setBackground('#17123F').setFontColor('#FFD24A').setHorizontalAlignment('center').setVerticalAlignment('middle');
        rs.setRowHeight(1, 34); rs.setFrozenRows(1);
        [140, 320, 160, 140, 110].forEach((w, i) => rs.setColumnWidth(i + 1, w));
        rs.getRange('A2:A').setNumberFormat('dd/MM/yyyy HH:mm');
        rs.getRange('D2:D').setNumberFormat('@');
        rs.getRange('E2:E').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['ממתין', 'נמצא איש מקצוע', 'נשלחה הודעה'], true).build()); } catch (e) {} // עיצוב בלבד
      }
      const nr = rs.getLastRow() + 1;
      const row = rs.getRange(nr, 1, 1, 5).setValues([[new Date(), cc(p.need), cc(p.name), cc(p.phone), 'ממתין']]);
      try { row.setVerticalAlignment('middle').setWrap(true).setBackground(nr % 2 ? '#FFFFFF' : '#FFF8E6'); } catch (e) {}
      try { MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'בקשת תזכורת: ' + String(p.need).slice(0, 60), 'מישהו ביקש תזכורת כשיהיה איש מקצוע מתאים.\n\nמה מחפשים: ' + p.need + '\nשם: ' + (p.name || '') + '\nטלפון: ' + p.phone + '\n\nהרשימה בלשונית "' + T + '" בגיליון.'); } catch (e) {}
      return out({ ok: true });
    }
    const UPD = p.mode === 'update'; // עדכון פרטים לעסק קיים
    for (const k of UPD ? ['name', 'phone', 'consent'] : ['name', 'field', 'phone', 'services', 'consent']) if (!p[k]) return out({ ok: false, error: 'missing ' + k });
    const c = v => String(v || '').trim().slice(0, 600).replace(/^[=+\-@]/, "'$&");
    const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
    const last = sh.getLastRow();
    // מוצאים עסק קיים: לפי הטלפון הישן, לפי הטלפון, ובעדכון גם לפי השם
    const norm = x => { let d = String(x || '').replace(/\D/g, ''); if (d.startsWith('972')) d = '0' + d.slice(3); return d; };
    const nn = x => String(x || '').replace(/["'׳״`’‘“”]/g, '').replace(/[–—-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
    const all = last >= 3 ? sh.getRange(3, 1, last - 2, 12).getDisplayValues() : [];
    const find = test => { for (let i = 0; i < all.length; i++) if (test(all[i])) return i + 3; return 0; };
    const ph = norm(p.phone), old = norm(p.oldphone), nm = nn(p.name);
    let row = 0;
    if (old.length >= 9) row = find(r => norm(r[3]) === old);
    if (!row && ph.length >= 9) row = find(r => norm(r[3]) === ph);
    if (!row && UPD && nm.length >= 3) row = find(r => !/^▸/.test(r[2]) && nn(r[2]) === nm) || find(r => { const x = nn(r[2]); return x.length >= 4 && !/^לא ידוע/.test(x) && !/^▸/.test(r[2]) && (x.indexOf(nm) === 0 || nm.indexOf(x) === 0); });
    const updated = !!row;
    // שורת ההפרדה "⬇️ עסקים שנדרש עדכון פרטים"
    let sep = 0;
    for (let i = 0; i < all.length; i++) if (/^⬇️/.test(all[i][1]) || /^⬇️/.test(all[i][2])) { sep = i + 3; break; }
    if (row) {
      const cur = sh.getRange(row, 1, 1, 12).getValues()[0];
      const set = (col, v) => { if (String(v || '').trim()) cur[col - 1] = c(v); };
      if (p.field && (p.field !== 'אחר' || !String(cur[1]).trim() || /^תמונה/.test(String(cur[1])))) set(2, p.field);
      set(3, p.name);
      set(5, p.services); set(6, p.audience); set(7, p.contact); set(8, p.notes); set(9, p.unique); set(10, p.collab);
      cur[10] = new Date(); cur[11] = 'עודכן בטופס';
      cur[3] = "'" + c(p.phone);
      sh.getRange(row, 1, 1, 12).setValues([cur]);
      sh.getRange(row, 4).setNumberFormat('@');
      // עסק מתחת לשורת ההפרדה שהשלים פרטים: עולה מעליה, אל העסקים הפעילים
      if (sep && row > sep && String(cur[4]).trim()) sh.moveRows(sh.getRange(row + ':' + row), sep);
    } else {
      const n = (Number(sh.getRange(last, 1).getValue()) || last - 2) + 1;
      const vals = [n, c(p.field || 'אחר'), c(p.name), "'" + c(p.phone), c(p.services), c(p.audience), c(p.contact), c(p.notes), c(p.unique), c(p.collab), new Date(), UPD ? 'עדכון – עסק לא נמצא, נוסף כחדש' : 'טופס הצטרפות'];
      // עסק חדש נכנס מעל "עסקים שנדרש עדכון פרטים" (אם יש כזו שורה), ולא בתחתית
      if (sep) { sh.insertRowBefore(sep); sh.getRange(sep, 1, 1, 12).setValues([vals]); sh.getRange(sep, 4).setNumberFormat('@'); }
      else sh.appendRow(vals);
    }
    try { CacheService.getScriptCache().remove('list'); } catch (err) {}
    try {
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(), (updated ? 'עסק עדכן פרטים: ' : UPD ? 'עדכון לעסק שלא נמצא (נוסף כחדש): ' : 'עסק חדש הצטרף: ') + p.name,
        'תחום: ' + (p.field || '') + '\nטלפון: ' + p.phone + (p.oldphone ? '\nטלפון קודם: ' + p.oldphone : '') + '\nשירותים: ' + (p.services || '') + '\n\n' + SpreadsheetApp.getActive().getUrl());
    } catch (err) {}
    return out({ ok: true });
  } finally {}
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
