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

// מילים שלא אומרות כלום על התחום
const RM_STOP = 'מחפש מחפשת מחפשים צריך צריכה צריכים אשמח רוצה רוצים איש אשת אנשי מקצוע מקצועי מקצועית בעל בעלת בעלי עסק עסקים שירות שירותים טוב טובה טובים מומלץ מומלצת עבור בשביל באזור אזור משהו מישהו מישהי שיכול שיכולה לעשות לעזור עזרה המלצה'.split(' ');
function rmWords_(t) {
  return String(t || '').replace(/["'׳״`’‘“”]/g, '').split(/[^֐-׿a-zA-Z0-9]+/).map(w => w.trim().toLowerCase())
    .filter(w => w.length >= 3 && RM_STOP.indexOf(w) < 0)
    .map(w => (w.length >= 5 && /^[הובלמשכ]/.test(w)) ? [w, w.slice(1)] : [w]).reduce((a, b) => a.concat(b), []);
}

function matchNew_(p) {
  const rs = SS_().getSheetByName(RM_TAB);
  if (!rs || rs.getLastRow() < 2) return;
  const biz = [p.name, p.field, p.services, p.unique, p.audience].join(' ').replace(/["'׳״`’‘“”]/g, '').toLowerCase();
  const rows = rs.getRange(2, 1, rs.getLastRow() - 1, 7).getDisplayValues();
  const hits = [];
  rows.forEach((r, i) => {
    const WA = String(r[5]).trim() === 'וואטסאפ', c = WA ? String(r[3]).replace(/\D/g, '') : String(r[4]).trim();
    if (String(r[6]).trim() === 'סגור' || (WA ? !rmWa_(c) : !rmMailOk_(c))) return;
    const ws = rmWords_(r[1]).filter(w => biz.indexOf(w) >= 0);
    if (ws.length) hits.push({ row: i + 2, need: r[1], name: r[2], mail: c, wa: WA, ws: ws });
  });
  if (!hits.length) return;
  const base = ScriptApp.getService().getUrl();
  const items = hits.slice(0, 10).map(h => {
    const q = { approve: '1', ch: h.wa ? 'wa' : 'mail', r: String(h.row), m: h.mail, bn: String(p.name || ''), bf: String(p.field || ''), bp: String(p.phone || ''), bs: String(p.services || '').slice(0, 300) };
    q.t = rmSign_([q.ch, q.r, q.m, q.bn, q.bp].join('|'));
    const link = base + '?' + Object.keys(q).map(k => k + '=' + encodeURIComponent(q[k])).join('&');
    return '<div style="margin:0 0 14px;padding:14px;border:1px solid #E7E2F3;border-radius:12px">' +
      '<b>' + rmEsc_(h.name || 'לקוח') + '</b> (' + (h.wa ? 'וואטסאפ ' : 'מייל ') + '<span dir="ltr">' + rmEsc_(h.mail) + '</span>) מחפש: <b>' + rmEsc_(h.need) + '</b>' +
      '<div style="color:#6B6790;font-size:13px;margin:4px 0 10px">מילים משותפות: ' + rmEsc_(h.ws.join(', ')) + '</div>' +
      '<a href="' + rmEsc_(link) + '" style="display:inline-block;background:#FFC21A;color:#17123F;font-weight:800;text-decoration:none;padding:10px 16px;border-radius:10px">' + (h.wa ? 'אשר ושלח בוואטסאפ' : 'אשר ושלח במייל') + '</a></div>';
  }).join('');
  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    subject: 'התאמה אפשרית: ' + (p.name || 'עסק חדש') + ' ← ' + hits.length + ' ממתינים',
    htmlBody: rmMail_('נמצאה התאמה אפשרית', 'הצטרף עסק חדש: <b>' + rmEsc_(p.name) + '</b> (' + rmEsc_(p.field || '') + ')<br>' + rmEsc_(String(p.services || '').slice(0, 300)) +
      '<br><br>הוא אולי מתאים ללקוחות שמחכים לאיש מקצוע. בדוק, ולחץ "אשר ושלח" רק למי שמתאים:<br><br>' + items, [])
  });
}

function rmSign_(s) {
  const pr = PropertiesService.getScriptProperties();
  let k = pr.getProperty('rmSecret');
  if (!k) { k = Utilities.getUuid() + Utilities.getUuid(); pr.setProperty('rmSecret', k); }
  return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(s, k)).replace(/=+$/, '');
}

function approve_(p) {
  const page = (t, b) => HtmlService.createHtmlOutput('<div dir="rtl" style="font-family:Arial,sans-serif;max-width:520px;margin:40px auto;padding:24px;border-radius:16px;background:#FFF8E6;color:#17123F;text-align:center"><h2 style="margin:0 0 10px">' + t + '</h2><div>' + b + '</div></div>').setTitle(t).addMetaTag('viewport', 'width=device-width, initial-scale=1');
  const WA = p.ch === 'wa';
  if (!p.t || p.t !== rmSign_([p.ch, p.r, p.m, p.bn, p.bp].join('|'))) return page('הקישור לא תקין', 'אפשר לבקש ממני קישור חדש.');
  const key = 'sent_' + rmSign_(p.r + '|' + p.m + '|' + p.bp).slice(0, 20);
  const pr = PropertiesService.getScriptProperties();
  if (pr.getProperty(key) && !WA) return page('כבר נשלח ✓', 'ההודעה על ' + rmEsc_(p.bn) + ' כבר נשלחה ל־' + rmEsc_(p.m) + '.');
  const rs = SS_().getSheetByName(RM_TAB);
  let row = Number(p.r), name = '', need = '';
  if (rs) {
    const all = rs.getLastRow() >= 2 ? rs.getRange(2, 1, rs.getLastRow() - 1, 7).getDisplayValues() : [];
    const who = r => WA ? String(r[3]).replace(/\D/g, '') : String(r[4]).trim();
    if (!all[row - 2] || who(all[row - 2]) !== p.m) { row = 0; all.forEach((r, i) => { if (!row && who(r) === p.m) row = i + 2; }); }
    if (row) { name = all[row - 2][2]; need = all[row - 2][1]; }
  }
  const ph = String(p.bp || '').replace(/\D/g, ''), wa = ph.length >= 9 ? 'https://wa.me/972' + ph.replace(/^972/, '').replace(/^0/, '') : '';
  if (WA) { // וואטסאפ: מסמנים כנשלח ופותחים הודעה מוכנה
    const msg = (name ? 'שלום ' + name + ',' : 'שלום,') + '\nכאן יוסי ציטרון מקהילת פלוס מינוס 👋\n' + (need ? 'ביקשת שנעדכן אותך כשיהיה לנו איש מקצוע ל' + need + '.\n' : '') +
      'הצטרף לקהילה עסק שיכול להתאים לך:\n*' + p.bn + '*' + (p.bf ? ' – ' + p.bf : '') + (p.bs ? '\n' + p.bs : '') + (ph ? '\nטלפון: ' + p.bp + (wa ? '\nוואטסאפ: ' + wa : '') : '') + '\nבהצלחה!';
    if (rs && row) try { rs.getRange(row, 7).setValue('נשלחה הודעה'); } catch (e) {}
    pr.setProperty(key, '1');
    return page('ההודעה מוכנה', 'לחיצה על הכפתור פותחת וואטסאפ ללקוח עם ההודעה על <b>' + rmEsc_(p.bn) + '</b>. נשאר רק לשלוח.<br><br><a target="_top" href="' + rmEsc_(rmWa_(p.m) + '?text=' + encodeURIComponent(msg)) + '" style="display:inline-block;background:#25D366;color:#fff;font-weight:800;text-decoration:none;padding:12px 20px;border-radius:12px">פתח וואטסאפ ושלח</a>');
  }
  MailApp.sendEmail({
    to: p.m, name: 'קהילת פלוס מינוס', replyTo: Session.getEffectiveUser().getEmail(),
    subject: 'מצאנו לך איש מקצוע: ' + p.bn,
    htmlBody: rmMail_('מצאנו לך איש מקצוע', (name ? 'שלום ' + rmEsc_(name) + ',' : 'שלום,') +
      '<br><br>' + (need ? 'ביקשת שנעדכן אותך כשיהיה לנו איש מקצוע ל: <b>' + rmEsc_(need) + '</b>.<br>' : '') +
      'הצטרף לקהילת פלוס מינוס עסק שיכול להתאים לך:' +
      '<div style="margin:14px 0;padding:14px;background:#FFF8E6;border-right:4px solid #FFC21A;border-radius:8px"><b style="font-size:17px">' + rmEsc_(p.bn) + '</b>' + (p.bf ? '<br>' + rmEsc_(p.bf) : '') + (p.bs ? '<br><span style="color:#4A4570">' + rmEsc_(p.bs) + '</span>' : '') + (ph ? '<br>טלפון: <span dir="ltr">' + rmEsc_(p.bp) + '</span>' : '') + '</div>' +
      'בהצלחה!<br>יוסי ציטרון, קהילת פלוס מינוס',
      wa ? [['לפנות בוואטסאפ ל' + String(p.bn).split(' – ')[0].slice(0, 30), wa + '?text=' + encodeURIComponent('שלום, הגעתי דרך קהילת פלוס מינוס')]] : [])
  });
  pr.setProperty(key, '1');
  if (rs && row) try { rs.getRange(row, 7).setValue('נשלחה הודעה'); } catch (e) {}
  return page('נשלח ✓', 'הפרטים של <b>' + rmEsc_(p.bn) + '</b> נשלחו ל־' + rmEsc_(p.m) + '.');
}

// מייל מעוצב בצבעי האתר
function rmMail_(title, body, buttons) {
  const btn = (buttons || []).map(b => '<a href="' + rmEsc_(b[1]) + '" style="display:block;margin:10px 0 0;background:#17123F;color:#FFD24A;font-weight:800;text-decoration:none;text-align:center;padding:12px;border-radius:12px">' + rmEsc_(b[0]) + '</a>').join('');
  return '<div dir="rtl" style="background:#F4F1FA;padding:20px 10px;font-family:Arial,Helvetica,sans-serif">' +
    '<div style="max-width:520px;margin:0 auto;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 4px 14px rgba(23,18,63,.08)">' +
    '<div style="background:#17123F;color:#FFD24A;padding:18px 20px;font-size:20px;font-weight:800">' + rmEsc_(title) + '<div style="color:#fff;font-size:13px;font-weight:400;margin-top:2px">מאגר העסקים של קהילת פלוס מינוס</div></div>' +
    '<div style="padding:20px;color:#17123F;font-size:15.5px;line-height:1.7">' + body + btn + '</div></div></div>';
}

// קובץ "עדכון" ב־Apps Script: עדכון פרטים לעסק קיים, עם אימות.
// 1. מחפשים את העסק לפי טלפון או מייל ומציגים את הפרטים שכבר במאגר.
// 2. אם יש לעסק מייל (בעמודה M "מייל לאימות", או מייל שמופיע בפרטים שלו): שולחים קוד בן 6 ספרות למייל, ורק אחרי הקוד אפשר לעדכן.
// 3. אם אין לעסק מייל: העדכון נשמר בלשונית "עדכונים לאישור", ויוסי מקבל מייל עם כפתור "אשר עדכון".
// כאן גם doPost / doGet של כל הפרויקט. בקובץ תזכורת2 השמות שלהם שונו ל־remindPostOld / remindGetOld.

// הניתוב של כל הבקשות לגיליון (במקום doPost / doGet שבקובץ תזכורת2)
function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.mode === 'remind') return rmPost_(p);
  if (p.mode === 'update') return edPost_(p); // עדכון עסק קיים: רק עם קוד מהמייל, או באישור של יוסי
  if (!p.website && edExists_(p)) return out({ ok: false, exists: true }); // הטלפון כבר במאגר: לא דורסים
  const res = joinPost(e);
  if (!p.website && p.name && p.phone && p.consent) {
    try { edSetMail_(p.phone, p.email); } catch (err) {}
    try { matchNew_(p); } catch (err) {}
  }
  return res;
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.approve) return approve_(p);
  if (p.edok) return edApprove_(p);
  if (p.find != null || p.sendcode || p.verify) return edGet_(p);
  return listGet(e);
}

const ED_TAB = 'עדכונים לאישור';
const ED_MAILCOL = 13; // עמודה M: מייל לאימות (לא מוצג במאגר)

const edNorm_ = x => { let d = String(x || '').replace(/\D/g, ''); if (d.startsWith('972')) d = '0' + d.slice(3); return d; };
const edMailRe_ = /[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}/;

function edSheet_() { return SS_().getSheetByName(SHEET_F); }

// כל העסקים: [מספר שורה, ערכים 1..13]
function edAll_() {
  const sh = edSheet_(), last = sh.getLastRow();
  if (last < 3) return [];
  return sh.getRange(3, 1, last - 2, ED_MAILCOL).getDisplayValues().map((r, i) => ({ row: i + 3, r: r }));
}

// המייל לאימות של עסק: עמודה M, ואם אין, מייל שמופיע בפרטים שלו
function edMailOf_(r) {
  const m = String(r[ED_MAILCOL - 1] || '').match(edMailRe_);
  if (m) return m[0].toLowerCase();
  const x = [r[6], r[4], r[7], r[8], r[9]].join(' ').match(edMailRe_);
  return x ? x[0].toLowerCase() : '';
}

// מוצאים עסק לפי טלפון או מייל
function edFind_(q) {
  q = String(q || '').trim();
  const all = edAll_();
  if (q.indexOf('@') > 0) {
    const m = q.toLowerCase();
    return all.find(o => o.r[3] && edMailOf_(o.r) === m) || all.find(o => o.r[3] && o.r.join(' ').toLowerCase().indexOf(m) >= 0) || null;
  }
  const ph = edNorm_(q);
  if (ph.length < 9) return null;
  return all.find(o => edNorm_(o.r[3]) === ph) || null;
}

const edMask_ = m => { const a = m.split('@'); return a[0].slice(0, 2) + '•••@' + a[1]; };
const edPub_ = r => ({ field: r[1], name: r[2], phone: r[3], services: r[4], audience: r[5], contact: r[6], unique: r[8], collab: r[9] });

function edGet_(p) {
  if (p.find != null) {
    const o = edFind_(p.find);
    if (!o) return out({ ok: true, found: false });
    const m = edMailOf_(o.r);
    return out({ ok: true, found: true, id: edNorm_(o.r[3]), biz: edPub_(o.r), mail: m ? edMask_(m) : '' });
  }
  if (p.sendcode) return edSend_(String(p.sendcode));
  if (p.verify) return edVerify_(String(p.verify), String(p.code || ''));
  return out({ ok: false });
}

function edSend_(id) {
  const o = edFind_(id);
  if (!o) return out({ ok: false, error: 'notfound' });
  const m = edMailOf_(o.r);
  if (!m) return out({ ok: false, error: 'nomail' });
  const cache = CacheService.getScriptCache(), nk = 'edn_' + id;
  const n = Number(cache.get(nk) || 0);
  if (n >= 3) return out({ ok: false, error: 'limit' });
  cache.put(nk, String(n + 1), 1800);
  const code = String(Math.floor(100000 + Math.random() * 900000));
  cache.put('edc_' + id, JSON.stringify({ c: code, t: 0 }), 600);
  MailApp.sendEmail({
    to: m, name: 'קהילת פלוס מינוס',
    subject: 'קוד לעדכון פרטי העסק: ' + code,
    htmlBody: rmMail_('קוד לעדכון פרטי העסק', 'שלום,<br><br>ביקשת לעדכן את הפרטים של <b>' + rmEsc_(o.r[2]) + '</b> במאגר העסקים של קהילת פלוס מינוס.<br>הקוד שלך:' +
      '<div style="margin:14px 0;padding:14px;background:#FFF8E6;border-radius:10px;text-align:center;font-size:30px;font-weight:800;letter-spacing:6px">' + code + '</div>' +
      'הקוד בתוקף ל־10 דקות.<br>אם לא ביקשת לעדכן, אפשר להתעלם מהמייל הזה. בלי הקוד אף אחד לא יכול לשנות את הפרטים.', [])
  });
  return out({ ok: true, mail: edMask_(m) });
}

function edVerify_(id, code) {
  const cache = CacheService.getScriptCache(), k = 'edc_' + id, s = cache.get(k);
  if (!s) return out({ ok: false, error: 'expired' });
  const o = JSON.parse(s);
  if (o.t >= 5) { cache.remove(k); return out({ ok: false, error: 'expired' }); }
  if (String(code).replace(/\D/g, '') !== o.c) { o.t++; cache.put(k, JSON.stringify(o), 600); return out({ ok: false, error: 'wrong' }); }
  cache.remove(k);
  const exp = Date.now() + 2 * 3600 * 1000;
  return out({ ok: true, token: id + '.' + exp + '.' + rmSign_('ed|' + id + '|' + exp) });
}

function edTokenOk_(t) {
  const a = String(t || '').split('.');
  if (a.length !== 3 || Number(a[1]) < Date.now()) return '';
  return rmSign_('ed|' + a[0] + '|' + a[1]) === a[2] ? a[0] : '';
}

// שומרים מייל לאימות בעמודה M, לפי הטלפון של העסק
function edSetMail_(phone, mail) {
  mail = String(mail || '').trim().toLowerCase();
  if (!rmMailOk_(mail)) return;
  const sh = edSheet_();
  if (!String(sh.getRange(2, ED_MAILCOL).getValue()).trim()) sh.getRange(2, ED_MAILCOL).setValue('מייל לאימות (לא מוצג)');
  const o = edAll_().find(x => edNorm_(x.r[3]) === edNorm_(phone));
  if (o) sh.getRange(o.row, ED_MAILCOL).setValue(mail);
}

const ED_KEYS = ['name', 'field', 'phone', 'contact', 'services', 'audience', 'unique', 'collab', 'notes', 'email'];

// עדכון בפועל: דרך joinPost, עם הטלפון של העסק המאומת כ"טלפון קודם"
function edApply_(id, p) {
  const q = { mode: 'update', consent: 'כן', oldphone: id };
  ED_KEYS.forEach(k => { if (p[k] != null) q[k] = String(p[k]); });
  joinPost({ parameter: q });
  edSetMail_(q.phone, q.email);
}

function edPost_(p) {
  if (p.website) return out({ ok: true });
  for (const k of ['name', 'phone', 'consent']) if (!p[k]) return out({ ok: false, error: 'missing ' + k });
  const id = edTokenOk_(p.token);
  if (id) { edApply_(id, p); return out({ ok: true, done: true }); }
  // בלי קוד: מותר רק לעסק שאין לו מייל לאימות, ואז זה עובר לאישור של יוסי
  const o = edFind_(p.id);
  if (!o) return out({ ok: false, error: 'notfound' });
  if (edMailOf_(o.r)) return out({ ok: false, error: 'needcode' });
  const ss = SS_();
  let ts = ss.getSheetByName(ED_TAB);
  if (!ts) {
    ts = ss.insertSheet(ED_TAB);
    ts.getRange(1, 1, 1, 6).setValues([['תאריך', 'עסק', 'טלפון במאגר', 'השינויים', 'נתונים', 'סטטוס']]);
    try { ts.setRightToLeft(true); ts.setFrozenRows(1); ts.getRange(1, 1, 1, 6).setFontWeight('bold').setBackground('#17123F').setFontColor('#FFD24A'); ts.getRange('C2:C').setNumberFormat('@'); } catch (e) {}
  }
  const data = {}; ED_KEYS.forEach(k => { if (p[k] != null) data[k] = rmClean_(p[k]); });
  const LBL = { name: 'שם', field: 'תחום', phone: 'טלפון', contact: 'פרטים', services: 'שירותים', audience: 'קהל יעד', unique: 'ייחוד', collab: 'שת"פ', email: 'מייל לאימות' };
  const COL = { field: 1, name: 2, phone: 3, services: 4, audience: 5, contact: 6, unique: 8, collab: 9 };
  const diff = Object.keys(LBL).filter(k => data[k] && (COL[k] == null || String(o.r[COL[k]]).trim() !== String(data[k]).trim()))
    .map(k => [LBL[k], COL[k] == null ? '' : String(o.r[COL[k]]), data[k]]);
  const nr = ts.getLastRow() + 1;
  ts.getRange(nr, 1, 1, 6).setValues([[new Date(), rmClean_(o.r[2]), "'" + o.r[3], diff.map(d => d[0] + ': ' + d[2]).join('\n'), JSON.stringify(data), 'ממתין']]);
  const link = ScriptApp.getService().getUrl() + '?edok=' + nr + '&t=' + rmSign_('edok|' + nr + '|' + edNorm_(o.r[3]));
  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    subject: 'בקשת עדכון לאישור: ' + o.r[2],
    htmlBody: rmMail_('בקשת עדכון לאישור', 'התקבלה בקשה לעדכן את <b>' + rmEsc_(o.r[2]) + '</b> (<span dir="ltr">' + rmEsc_(o.r[3]) + '</span>).<br>לעסק אין מייל לאימות, לכן העדכון מחכה לאישור שלך.<br><br>' +
      (diff.length ? diff.map(d => '<div style="margin:0 0 10px"><b>' + rmEsc_(d[0]) + '</b><br>' + (d[1] ? '<span style="color:#A33;text-decoration:line-through">' + rmEsc_(d[1]) + '</span><br>' : '') + '<span style="color:#1E7A46">' + rmEsc_(d[2]) + '</span></div>').join('') : 'לא שונה כלום.') +
      '<br>כדאי לוודא מול בעל העסק (למשל בוואטסאפ) שהוא זה שביקש.', [['אשר עדכון', link]])
  });
  return out({ ok: true, pending: true });
}

function edApprove_(p) {
  const page = (t, b) => HtmlService.createHtmlOutput('<div dir="rtl" style="font-family:Arial,sans-serif;max-width:520px;margin:40px auto;padding:24px;border-radius:16px;background:#FFF8E6;color:#17123F;text-align:center"><h2 style="margin:0 0 10px">' + t + '</h2><div>' + b + '</div></div>').setTitle(t).addMetaTag('viewport', 'width=device-width, initial-scale=1');
  const ts = SS_().getSheetByName(ED_TAB), nr = Number(p.edok);
  if (!ts || !(nr >= 2) || nr > ts.getLastRow()) return page('הקישור לא תקין', '');
  const r = ts.getRange(nr, 1, 1, 6).getDisplayValues()[0], id = edNorm_(r[2]);
  if (p.t !== rmSign_('edok|' + nr + '|' + id)) return page('הקישור לא תקין', '');
  if (r[5] === 'אושר') return page('כבר אושר ✓', 'העדכון של ' + rmEsc_(r[1]) + ' כבר נכנס למאגר.');
  edApply_(id, JSON.parse(r[4]));
  ts.getRange(nr, 6).setValue('אושר');
  return page('העדכון אושר ✓', 'הפרטים של <b>' + rmEsc_(r[1]) + '</b> עודכנו במאגר.');
}

// הצטרפות חדשה עם טלפון שכבר במאגר: לא דורסים, מפנים לעדכון עם אימות
function edExists_(p) { return edNorm_(p.phone).length >= 9 && !!edFind_(p.phone); }
