// מאגר העסקים של קהילת פלוס מינוס – כל הקוד בקובץ אחד (פרויקט חדש ונקי).
// הצטרפות ועדכון עסקים, רשימת העסקים לאתר ולציטי, הרשמה להתראות, ועדכון פרטים עם קוד אימות במייל.
const SHEET_ID = '1dml3dUp-rIR2GZPvdNMb23vW13glCm3L8LEQHUoPPf0';
let SS__ = null;
function SS_() { return SS__ || (SS__ = SpreadsheetApp.openById(SHEET_ID)); }

// טופס הצטרפות לקהילת פלוס מינוס -> גיליון "עסקים", וגם מקור המאגר של ציטי.
// ציטי קורא את העסקים מהרשימה הציבורית (?list=1), בלי מפתח.
// בפרויקט יש גם את remind.gs, שבו doPost: בקשות התראה מטופלות שם, והשאר עוברות ל־joinPost כאן.
const SHEET_F = 'עסקים';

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
      const n = Math.max(0, ...all.map(r => Number(r[0]) || 0)) + 1; // מספר רץ: הגבוה במאגר + 1
      const vals = [n, c(p.field || 'אחר'), c(p.name), "'" + c(p.phone), c(p.services), c(p.audience), c(p.contact), c(p.notes), c(p.unique), c(p.collab), new Date(), UPD ? 'עדכון – עסק לא נמצא, נוסף כחדש' : 'טופס הצטרפות'];
      // עסק חדש נכנס מעל "עסקים שנדרש עדכון פרטים" (אם יש כזו שורה), ולא בתחתית
      if (sep) { sh.insertRowBefore(sep); sh.getRange(sep, 1, 1, 12).setValues([vals]); sh.getRange(sep, 4).setNumberFormat('@'); }
      else sh.appendRow(vals);
    }
    try { CacheService.getScriptCache().remove('list'); } catch (err) {}
    try {
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(), (updated ? 'עסק עדכן פרטים: ' : UPD ? 'עדכון לעסק שלא נמצא (נוסף כחדש): ' : 'עסק חדש הצטרף: ') + p.name,
        'תחום: ' + (p.field || '') + '\nטלפון: ' + p.phone + (p.oldphone ? '\nטלפון קודם: ' + p.oldphone : '') + '\nשירותים: ' + (p.services || '') + '\n\n' + SS_().getUrl());
    } catch (err) {}
    return out({ ok: true });
  } finally {}
}

// ציטי קורא מכאן את כל העסקים (רק עם המפתח)
function listGet(e) {
  // מאגר העסקים באתר (biz.html): רק הפרטים הציבוריים, בלי הערות פנימיות
  if (e && e.parameter && e.parameter.list) {
    const cache = CacheService.getScriptCache();
    const hit = cache.get('list');
    if (hit) return ContentService.createTextOutput(hit).setMimeType(ContentService.MimeType.JSON);
    const sh = SS_().getSheetByName(SHEET_F);
    const last = sh.getLastRow();
    const rows = last < 3 ? [] : sh.getRange(3, 1, last - 2, 10).getDisplayValues()
      .filter(r => r[2] && r[3] && !/^לא ידוע/.test(r[2]))
      .map(r => ({ field: r[1], name: r[2], phone: r[3], services: r[4], audience: r[5], contact: r[6], unique: r[8], collab: r[9] }));
    const txt = JSON.stringify({ ok: true, rows });
    try { cache.put('list', txt, 300); } catch (err) {}
    return ContentService.createTextOutput(txt).setMimeType(ContentService.MimeType.JSON);
  }
  return out({ ok: false });
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// קובץ "תזכורת" ב־Apps Script: הרשמה להתראה מציטי.
// doPost / doGet נמצאים עכשיו בקובץ "עדכון" (edit.gs). כאן השמות שונו ל־remindPostOld / remindGetOld.
// בקובץ של הקוד הישיר (ישיר.gs) השמות הם joinPost ו־listGet (ולא doPost / doGet). כל השאר עובר אליהם מכאן.
// 1. לקוח נרשם (שם, מה מחפשים, וואטסאפ או מייל לבחירתו) -> שורה בלשונית "ממתינים לאיש מקצוע".
//    מייל: אישור אוטומטי ללקוח. וואטסאפ: יוסי מקבל מייל עם כפתור שפותח וואטסאפ עם הודעת אישור מוכנה.
// 2. עסק חדש מצטרף -> בודקים התאמה לממתינים -> מייל ליוסי עם כפתור "אשר ושלח ללקוח".
// 3. יוסי לוחץ -> מייל: הלקוח מקבל מייל עם פרטי העסק. וואטסאפ: נפתח וואטסאפ עם הודעה מוכנה. הסטטוס משתנה ל"נשלחה הודעה".

const RM_TAB = 'ממתינים לאיש מקצוע';
const RM_HEAD = ['תאריך', 'מה מחפשים', 'שם', 'טלפון', 'מייל', 'עדכון ב', 'סטטוס'];

const rmClean_ = v => String(v || '').trim().slice(0, 600).replace(/^[=+\-@]/, "'$&");
const rmEsc_ = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rmMailOk_ = m => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(m || '').trim());

function rmSheet_() {
  const ss = SS_();
  let rs = ss.getSheetByName(RM_TAB);
  if (!rs) {
    rs = ss.insertSheet(RM_TAB);
    rs.getRange(1, 1, 1, 7).setValues([RM_HEAD]);
    try {
      rs.setRightToLeft(true); rs.setTabColor('#FFC21A');
      rs.setRowHeight(1, 34); rs.setFrozenRows(1);
      rs.getRange('A2:A').setNumberFormat('dd/MM/yyyy HH:mm');
      rs.getRange('D2:D').setNumberFormat('@');
    } catch (e) {}
  } else { // גרסה קודמת של הלשונית: בלי עמודות מייל וערוץ
    if (String(rs.getRange(1, 5).getValue()) !== 'מייל') { rs.insertColumnBefore(5); rs.getRange(1, 5).setValue('מייל'); }
    if (String(rs.getRange(1, 6).getValue()) !== 'עדכון ב') { rs.insertColumnBefore(6); rs.getRange(1, 6).setValue('עדכון ב'); }
  }
  try {
    rs.getRange(1, 1, 1, 7).setFontWeight('bold').setFontSize(12).setBackground('#17123F').setFontColor('#FFD24A').setHorizontalAlignment('center').setVerticalAlignment('middle');
    [140, 300, 150, 130, 220, 90, 130].forEach((w, i) => rs.setColumnWidth(i + 1, w));
    rs.getRange('G2:G').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['ממתין', 'נשלחה הודעה', 'סגור'], true).build());
  } catch (e) {}
  return rs;
}

const rmWa_ = ph => { const d = String(ph || '').replace(/\D/g, ''); return d.length >= 9 && d.length <= 12 ? 'https://wa.me/972' + d.replace(/^972/, '').replace(/^0/, '') : ''; };

function rmPost_(p) {
  if (p.website) return out({ ok: true }); // מלכודת לבוטים
  const mail = String(p.email || '').trim(), WA = p.via !== 'email', wa = rmWa_(p.phone);
  if (!p.need || (WA ? !wa : !rmMailOk_(mail))) return out({ ok: false, error: 'missing need/contact' });
  try {
    const rs = rmSheet_();
    const nr = rs.getLastRow() + 1;
    const row = rs.getRange(nr, 1, 1, 7).setValues([[new Date(), rmClean_(p.need), rmClean_(p.name), rmClean_(p.phone), rmClean_(mail), WA ? 'וואטסאפ' : 'מייל', 'ממתין']]);
    try { row.setVerticalAlignment('middle').setWrap(true).setBackground(nr % 2 ? '#FFFFFF' : '#FFF8E6'); } catch (e) {}
    const hi = p.name ? 'שלום ' + p.name + ',' : 'שלום,';
    if (!WA) { // אישור אוטומטי במייל
      try {
        MailApp.sendEmail({
          to: mail, name: 'קהילת פלוס מינוס', replyTo: Session.getEffectiveUser().getEmail(),
          subject: 'קיבלנו את הבקשה שלך: ' + String(p.need).slice(0, 60),
          htmlBody: rmMail_('הבקשה שלך התקבלה', rmEsc_(hi) +
            '<br><br>קיבלנו את הבקשה שלך במאגר העסקים של קהילת פלוס מינוס:' +
            '<div style="margin:14px 0;padding:12px 14px;background:#FFF8E6;border-right:4px solid #FFC21A;border-radius:8px;font-weight:700">' + rmEsc_(p.need) + '</div>' +
            'כשיצטרף לקהילה איש מקצוע שמתאים לך, נשלח לך מייל עם הפרטים שלו.<br><br>' +
            'בינתיים אפשר לבקש המלצה בקבוצת הוואטסאפ של העצמאים פלוס מינוס, או לכתוב ליוסי ישירות.',
            [['לבקש המלצה בקבוצה', 'https://chat.whatsapp.com/CIRntwdvGCIK522TJScUFO'], ['לכתוב ליוסי בוואטסאפ', 'https://wa.me/972585671970']])
        });
      } catch (e) {}
    }
    // מייל ליוסי. בוואטסאפ: כפתור שפותח הודעת אישור מוכנה ללקוח
    const conf = hi + '\nכאן יוסי ציטרון מקהילת פלוס מינוס 👋\nקיבלנו את הבקשה שלך: ' + p.need + '.\nכשיצטרף לקהילה איש מקצוע שמתאים לך, נעדכן אותך כאן בוואטסאפ.\nבינתיים אפשר לבקש המלצה גם בקבוצת העצמאים פלוס מינוס: https://chat.whatsapp.com/CIRntwdvGCIK522TJScUFO';
    try {
      MailApp.sendEmail({
        to: Session.getEffectiveUser().getEmail(),
        subject: 'בקשת התראה' + (WA ? ' (וואטסאפ)' : ' (מייל)') + ': ' + String(p.need).slice(0, 60),
        htmlBody: rmMail_('בקשת התראה חדשה', 'מה מחפשים: <b>' + rmEsc_(p.need) + '</b><br>שם: ' + rmEsc_(p.name || '') + '<br>' +
          (WA ? 'וואטסאפ: <span dir="ltr">' + rmEsc_(p.phone) + '</span><br><br>הלקוח בחר עדכון בוואטסאפ. לחיצה על הכפתור פותחת וואטסאפ עם הודעת אישור מוכנה, ונשאר רק לשלוח.'
              : 'מייל: ' + rmEsc_(mail) + '<br><br>הלקוח קיבל מייל אישור אוטומטי.') +
          '<br>הרשימה בלשונית "' + RM_TAB + '" בגיליון.', WA ? [['שלח אישור ללקוח בוואטסאפ', wa + '?text=' + encodeURIComponent(conf)]] : [])
      });
    } catch (e) {}
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}
// ✓ סוף חלק 1
