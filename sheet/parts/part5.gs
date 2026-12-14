// מאגר פלוס מינוס – חלק 5: תחומים חדשים מהפרופיל בציטי
// קובץ נוסף בסוף הפרויקט. מחליף את doPost/doGet שבחלק 2 (אותו דבר + תחומים חדשים).
// משתמש שכותב בפרופיל תחום שאין ברשימה -> נספר בלשונית "תחומים מבוקשים".
// כשתחום מגיע ל־CAT_MIN משתמשים: נכנס לרשימת התחומים בציטי, ויוסי מקבל מייל שכדאי ליצור לו דמות.
const CAT_TAB = 'תחומים מבוקשים';
const CAT_MIN = 3;

function catClean_(t) { return String(t || '').replace(/[<>"'`=+@\r\n\t]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40); }

function catSheet_() {
  const ss = SS_();
  let s = ss.getSheetByName(CAT_TAB);
  if (!s) {
    s = ss.insertSheet(CAT_TAB);
    s.getRange(1, 1, 1, 4).setValues([['תחום', 'מספר משתמשים', 'עודכן', 'סטטוס']]);
    try { s.setRightToLeft(true); s.setFrozenRows(1); s.getRange(1, 1, 1, 4).setFontWeight('bold').setBackground('#17123F').setFontColor('#FFD24A'); } catch (e) {}
  }
  return s;
}

function catPost_(p) {
  const name = catClean_(p.name);
  if (name.length < 2 || p.website) return out({ ok: true });
  const s = catSheet_(), last = s.getLastRow();
  const rows = last >= 2 ? s.getRange(2, 1, last - 1, 4).getValues() : [];
  const key = name.replace(/["'׳״]/g, '');
  let i = rows.findIndex(r => String(r[0]).replace(/["'׳״]/g, '') === key);
  let n = 1, row;
  if (i < 0) { row = last + 1; s.getRange(row, 1, 1, 4).setValues([[name, 1, new Date(), 'ממתין']]); }
  else { row = i + 2; n = Number(rows[i][1]) + 1; s.getRange(row, 2, 1, 2).setValues([[n, new Date()]]); }
  if (n >= CAT_MIN && String(s.getRange(row, 4).getValue()) === 'ממתין') {
    s.getRange(row, 4).setValue('נוסף לציטי');
    try { CacheService.getScriptCache().remove('cats'); } catch (e) {}
    try {
      MailApp.sendEmail({ to: Session.getEffectiveUser().getEmail(), subject: 'תחום חדש בציטי: ' + name,
        htmlBody: rmMail_('תחום חדש בציטי', '<b>' + rmEsc_(name) + '</b> – ' + n + ' משתמשים כתבו את התחום הזה בפרופיל.<br><br>הוספתי אותו לרשימת התחומים בציטי.<br>כרגע הוא מקבל דמות כללית. כדאי ליצור לו דמות משלו (אפשר לבקש מ־Claude מה ליצור).') });
    } catch (e) {}
  }
  return out({ ok: true });
}

function catGet_() {
  const c = CacheService.getScriptCache(), hit = c.get('cats');
  if (hit) return ContentService.createTextOutput(hit).setMimeType(ContentService.MimeType.JSON);
  const s = SS_().getSheetByName(CAT_TAB), last = s ? s.getLastRow() : 0;
  const cats = last >= 2 ? s.getRange(2, 1, last - 1, 4).getValues().filter(r => r[3] === 'נוסף לציטי').map(r => catClean_(r[0])).filter(Boolean) : [];
  const txt = JSON.stringify({ ok: true, cats });
  try { c.put('cats', txt, 600); } catch (e) {}
  return ContentService.createTextOutput(txt).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.mode === 'cat') return catPost_(p);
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
  if (p.cats) return catGet_();
  if (p.approve) return approve_(p);
  if (p.edok) return edApprove_(p);
  if (p.find != null || p.sendcode || p.verify) return edGet_(p);
  return listGet(e);
}
// ✓ סוף חלק 5
