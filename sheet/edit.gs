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

function edSheet_() { return SpreadsheetApp.getActive().getSheetByName(SHEET_F); }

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
  const ss = SpreadsheetApp.getActive();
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
  const ts = SpreadsheetApp.getActive().getSheetByName(ED_TAB), nr = Number(p.edok);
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
