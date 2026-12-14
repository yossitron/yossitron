// מאגר פלוס מינוס – חלק 4: עמודת "מייל (מוצג במאגר)"
// קובץ נוסף בסוף הפרויקט. הפונקציות כאן מחליפות את אלה שבחלקים 1 ו־3 (בקובץ האחרון, הגרסה האחרונה קובעת).
// עמודת "מייל (מוצג במאגר)" היא נוסחה, והקוד לא כותב בה. היא יכולה לשבת בכל מקום (כרגע אחרי "קהל יעד").
// הקוד עובד תמיד בסדר הישן (A..M בלי העמודה הזו), והפונקציות כאן מדלגות עליה בקריאה ובכתיבה.
let BIZ_SH__ = null;
function bizShown_(sh) { // מיקום העמודה (0 = A), או -1
  if (BIZ_SH__ !== null) return BIZ_SH__;
  const h = sh.getRange(2, 1, 1, sh.getLastColumn()).getDisplayValues()[0];
  return (BIZ_SH__ = h.findIndex(x => /^מייל \(מוצג/.test(String(x).trim())));
}
function bizCol_(sh, c) { const s = bizShown_(sh); return s >= 0 && c - 1 >= s ? c + 1 : c; } // עמודה לוגית -> עמודה בגיליון
function bizRead_(sh, row, n, w, disp) {
  const s = bizShown_(sh), x = s >= 0 && s < w ? 1 : 0;
  const rg = sh.getRange(row, 1, n, w + x), v = disp ? rg.getDisplayValues() : rg.getValues();
  return x ? v.map(r => r.slice(0, s).concat(r.slice(s + 1))) : v;
}
function bizWrite_(sh, row, vals) {
  const s = bizShown_(sh);
  if (s < 0 || s >= vals.length) { sh.getRange(row, 1, 1, vals.length).setValues([vals]); return; }
  if (s > 0) sh.getRange(row, 1, 1, s).setValues([vals.slice(0, s)]);
  sh.getRange(row, s + 2, 1, vals.length - s).setValues([vals.slice(s)]);
}

function joinPost(e) { // נקרא מ־doPost שבקובץ remind.gs
  const p = (e && e.parameter) || {};
  if (p.website) return out({ ok: true }); // מלכודת לבוטים
  // בלי מנעול: בקוד שנטען מהאתר המנעול של Google נתקע. מעט הרשמות, אז אין סכנה ממשית.
  try {
    const UPD = p.mode === 'update'; // עדכון פרטים לעסק קיים
    for (const k of UPD ? ['name', 'phone', 'consent'] : ['name', 'field', 'phone', 'services', 'consent']) if (!p[k]) return out({ ok: false, error: 'missing ' + k });
    const c = v => String(v || '').trim().slice(0, 600).replace(/^[=+\-@]/, "'$&");
    const sh = SS_().getSheetByName(SHEET_F);
    const last = sh.getLastRow();
    // מוצאים עסק קיים: לפי הטלפון הישן, לפי הטלפון, ובעדכון גם לפי השם
    const norm = x => { let d = String(x || '').replace(/\D/g, ''); if (d.startsWith('972')) d = '0' + d.slice(3); return d; };
    const nn = x => String(x || '').replace(/["'׳״`’‘“”]/g, '').replace(/[–—-]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
    const all = last >= 3 ? bizRead_(sh, 3, last - 2, 12, true) : [];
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
      const cur = bizRead_(sh, row, 1, 12)[0];
      const set = (col, v) => { if (String(v || '').trim()) cur[col - 1] = c(v); };
      if (p.field && (p.field !== 'אחר' || !String(cur[1]).trim() || /^תמונה/.test(String(cur[1])))) set(2, p.field);
      set(3, p.name);
      set(5, p.services); set(6, p.audience); set(7, p.contact); set(8, p.notes); set(9, p.unique); set(10, p.collab);
      cur[10] = new Date(); cur[11] = 'עודכן בטופס';
      cur[3] = "'" + c(p.phone);
      bizWrite_(sh, row, cur);
      sh.getRange(row, 4).setNumberFormat('@');
      // עסק מתחת לשורת ההפרדה שהשלים פרטים: עולה מעליה, אל העסקים הפעילים
      if (sep && row > sep && String(cur[4]).trim()) sh.moveRows(sh.getRange(row + ':' + row), sep);
    } else {
      const n = Math.max(0, ...all.map(r => Number(r[0]) || 0)) + 1; // מספר רץ: הגבוה במאגר + 1
      const vals = [n, c(p.field || 'אחר'), c(p.name), "'" + c(p.phone), c(p.services), c(p.audience), c(p.contact), c(p.notes), c(p.unique), c(p.collab), new Date(), UPD ? 'עדכון – עסק לא נמצא, נוסף כחדש' : 'טופס הצטרפות'];
      // עסק חדש נכנס מעל "עסקים שנדרש עדכון פרטים" (אם יש כזו שורה), ולא בתחתית
      if (sep) { sh.insertRowBefore(sep); bizWrite_(sh, sep, vals); sh.getRange(sep, 4).setNumberFormat('@'); }
      else bizWrite_(sh, last + 1, vals);
    }
    try { CacheService.getScriptCache().remove('list'); } catch (err) {}
    try {
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(), (updated ? 'עסק עדכן פרטים: ' : UPD ? 'עדכון לעסק שלא נמצא (נוסף כחדש): ' : 'עסק חדש הצטרף: ') + p.name,
        'תחום: ' + (p.field || '') + '\nטלפון: ' + p.phone + (p.oldphone ? '\nטלפון קודם: ' + p.oldphone : '') + '\nשירותים: ' + (p.services || '') + '\n\n' + SS_().getUrl());
    } catch (err) {}
    return out({ ok: true });
  } finally {}
}

function listGet(e) {
  // מאגר העסקים באתר (biz.html): רק הפרטים הציבוריים, בלי הערות פנימיות
  if (e && e.parameter && e.parameter.list) {
    const cache = CacheService.getScriptCache();
    const hit = cache.get('list');
    if (hit) return ContentService.createTextOutput(hit).setMimeType(ContentService.MimeType.JSON);
    const sh = SS_().getSheetByName(SHEET_F);
    const last = sh.getLastRow();
    const rows = last < 3 ? [] : bizRead_(sh, 3, last - 2, 10, true)
      .filter(r => r[2] && r[3] && !/^לא ידוע/.test(r[2]))
      .map(r => ({ field: r[1], name: r[2], phone: r[3], services: r[4], audience: r[5], contact: r[6], unique: r[8], collab: r[9] }));
    const txt = JSON.stringify({ ok: true, rows });
    try { cache.put('list', txt, 300); } catch (err) {}
    return ContentService.createTextOutput(txt).setMimeType(ContentService.MimeType.JSON);
  }
  return out({ ok: false });
}

function edAll_() {
  const sh = edSheet_(), last = sh.getLastRow();
  if (last < 3) return [];
  return bizRead_(sh, 3, last - 2, ED_MAILCOL, true).map((r, i) => ({ row: i + 3, r: r }));
}

function edSetMail_(phone, mail) {
  mail = String(mail || '').trim().toLowerCase();
  if (!rmMailOk_(mail)) return;
  const sh = edSheet_(), mc = bizCol_(sh, ED_MAILCOL);
  if (!String(sh.getRange(2, mc).getValue()).trim()) sh.getRange(2, mc).setValue('מייל לאימות (לא מוצג)');
  const o = edAll_().find(x => edNorm_(x.r[3]) === edNorm_(phone));
  if (o) sh.getRange(o.row, mc).setValue(mail);
}
// ✓ סוף חלק 4
