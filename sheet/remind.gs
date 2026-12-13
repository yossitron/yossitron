// קובץ "תזכורת" ב־Apps Script: הרשמה להתראה מציטי.
// עדכון פרטים לעסק קיים: בקובץ "עדכון" (edit.gs).
// בקובץ של הקוד הישיר (ישיר.gs) השמות הם joinPost ו־listGet (ולא doPost / doGet). כל השאר עובר אליהם מכאן.
// 1. לקוח נרשם (שם, מה מחפשים, וואטסאפ או מייל לבחירתו) -> שורה בלשונית "ממתינים לאיש מקצוע".
//    מייל: אישור אוטומטי ללקוח. וואטסאפ: יוסי מקבל מייל עם כפתור שפותח וואטסאפ עם הודעת אישור מוכנה.
// 2. עסק חדש מצטרף -> בודקים התאמה לממתינים -> מייל ליוסי עם כפתור "אשר ושלח ללקוח".
// 3. יוסי לוחץ -> מייל: הלקוח מקבל מייל עם פרטי העסק. וואטסאפ: נפתח וואטסאפ עם הודעה מוכנה. הסטטוס משתנה ל"נשלחה הודעה".

const RM_TAB = 'ממתינים לאיש מקצוע';
const RM_HEAD = ['תאריך', 'מה מחפשים', 'שם', 'טלפון', 'מייל', 'עדכון ב', 'סטטוס'];

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.mode === 'remind') return rmPost_(p);
  if (p.mode === 'update') return edPost_(p); // עדכון עסק קיים: רק עם קוד מהמייל, או באישור של יוסי (קובץ עדכון)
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

const rmClean_ = v => String(v || '').trim().slice(0, 600).replace(/^[=+\-@]/, "'$&");
const rmEsc_ = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rmMailOk_ = m => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(m || '').trim());

function rmSheet_() {
  const ss = SpreadsheetApp.getActive();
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
  const rs = SpreadsheetApp.getActive().getSheetByName(RM_TAB);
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
  const rs = SpreadsheetApp.getActive().getSheetByName(RM_TAB);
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
