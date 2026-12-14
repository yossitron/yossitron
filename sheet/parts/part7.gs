// ===== חלק 7: פורום משודרג (מחליף את חלק 6, שנשאר בלי שימוש) =====
// נושאים כלליים: יוסי פותח, או בעל עסק מבקש ויוסי מאשר בקישור מהמייל.
// תתי־נושאים: כל חבר יכול לפתוח. יוסי מקבל מייל על כל פתיחה, ועוד התרעה כשפותחים למרות שיש נושא דומה.
// הצטרפות לפורום: שם, עסק, תחום ומייל, עם קוד אימות במייל. הטלפון בדפדפן שומר טוקן.
// מנהל: מי שמצטרף עם המייל של בעל הגיליון (יוסי) – פותח נושאים, מאשר בקשות ומסתיר תכנים מתוך האפליקציה.
// הקובץ הזה נוסף אחרון בפרויקט: doPost ו-doGet כאן מחליפים את הקודמים וכוללים את כל המסלולים.

const FZ_T = 'פורום – נושאים', FZ_M = 'פורום – הודעות', FZ_U = 'פורום – חברים';
const FZ_HEAD = {
  [FZ_T]: ['מזהה', 'תחום', 'כותרת', 'סוג', 'נושא אב', 'סטטוס', 'נפתח ע"י', 'מזהה חבר', 'נוצר', 'הודעות', 'עדכון אחרון'],
  [FZ_M]: ['מזהה', 'נושא', 'שם', 'מזהה חבר', 'עסק', 'הודעה', 'זמן', 'סטטוס'],
  [FZ_U]: ['מזהה', 'שם', 'מייל', 'תחום', 'עסק', 'טלפון', 'הצטרף', 'טוקן (חתום)', 'דמות']
};

function foSheet_(n) {
  const ss = SS_();
  let s = ss.getSheetByName(n);
  if (!s) {
    s = ss.insertSheet(n);
    s.getRange(1, 1, 1, FZ_HEAD[n].length).setValues([FZ_HEAD[n]]).setFontWeight('bold').setBackground('#17123F').setFontColor('#FFD24A');
    s.setFrozenRows(1);
    s.setRightToLeft(true);
  } else if (s.getLastColumn() < FZ_HEAD[n].length) s.getRange(1, 1, 1, FZ_HEAD[n].length).setValues([FZ_HEAD[n]]);
  return s;
}
function foRows_(n) { const s = foSheet_(n), l = s.getLastRow(); return l < 2 ? [] : s.getRange(2, 1, l - 1, FZ_HEAD[n].length).getValues(); }
// טקסט נקי: בלי נוסחאות ובלי תווי שליטה
function foTxt_(v, max) { return String(v || '').replace(/[\u0000-\u0008\u000B-\u001F\u200B-\u200F\u202A-\u202E]/g, '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, max).replace(/^[=+\-@]/, "'$&"); }
function foId_() { return 't' + Utilities.getUuid().replace(/-/g, '').slice(0, 10); } // מתחיל באות, שהגיליון לא יהפוך למספר
function foIc_(v) { v = String(v || ''); return /^[a-z]\d{1,2}$/.test(v) ? v : ''; }
function foMail_() { return Session.getEffectiveUser().getEmail(); }
function foBust_() { try { CacheService.getScriptCache().removeAll(['fo_all']); } catch (e) {} }

// מי החבר לפי הטוקן
function foWho_(tok) {
  tok = String(tok || '');
  if (tok.length < 20) return null;
  const sig = rmSign_('fo|' + tok), c = CacheService.getScriptCache(), ck = 'fow_' + sig.slice(0, 30), hit = c.get(ck);
  if (hit) return JSON.parse(hit);
  const r = foRows_(FZ_U).filter(x => x[7] === 's' + sig || x[7] === sig)[0];
  if (!r) return null;
  const u = { id: String(r[0]), n: String(r[1]), f: String(r[3]), b: String(r[4]), ic: foIc_(r[8]), adm: String(r[2]).toLowerCase() === String(foMail_()).toLowerCase() };
  c.put(ck, JSON.stringify(u), 3600);
  return u;
}
// הגבלת קצב פשוטה לכל חבר
function foRate_(k, max, sec) {
  const c = CacheService.getScriptCache(), n = Number(c.get(k) || 0);
  if (n >= max) return false;
  c.put(k, String(n + 1), sec);
  return true;
}

// דמיון בין כותרות: מילים משותפות אחרי ניקוי תחיליות
function foWords_(t) {
  const stop = { 'של': 1, 'על': 1, 'עם': 1, 'את': 1, 'או': 1, 'גם': 1, 'איך': 1, 'מה': 1, 'למה': 1, 'כל': 1, 'זה': 1, 'אני': 1, 'יש': 1, 'לא': 1, 'כן': 1, 'עסק': 1, 'עסקים': 1, 'נושא': 1 };
  return String(t || '').toLowerCase().replace(/["'׳״`.,!?:;()\-–—/]/g, ' ').split(/\s+/)
    .map(w => (w.length > 3 && /^[הובלמשכ]/.test(w)) ? w.slice(1) : w)
    .map(w => w.replace(/(ים|ות)$/, ''))
    .filter(w => w.length > 1 && !stop[w]);
}
function foSim_(a, b) {
  const A = foWords_(a), B = foWords_(b);
  if (!A.length || !B.length) return 0;
  const sb = {}; B.forEach(w => sb[w] = 1);
  const common = A.filter((w, i) => sb[w] && A.indexOf(w) === i).length;
  return 2 * common / (new Set(A).size + new Set(B).size);
}

// ===== קריאה =====
function foAll_() {
  const c = CacheService.getScriptCache(), hit = c.get('fo_all');
  if (hit) return JSON.parse(hit);
  const t = foRows_(FZ_T).filter(r => r[0] && String(r[5]) === 'פתוח')
    .map(r => ({ id: String(r[0]), f: String(r[1]), t: String(r[2]), k: String(r[3]) === 'תת' ? 'sub' : 'main', p: String(r[4] || ''), by: String(r[6] || ''), u: String(r[7] || ''), n: Number(r[9]) || 0, at: r[10] ? new Date(r[10]).getTime() : (r[8] ? new Date(r[8]).getTime() : 0) }));
  const m = {};
  const ics = {};
  foRows_(FZ_U).forEach(r => { const f = String(r[3]); ics[String(r[0])] = foIc_(r[8]); if (r[0] && f) (m[f] = m[f] || []).push({ n: String(r[1]), b: String(r[4]), ic: foIc_(r[8]) }); });
  const o = { topics: t, members: m, ics };
  try { c.put('fo_all', JSON.stringify(o), 120); } catch (e) {}
  return o;
}
function foGet_(p) {
  if (p.forum) return out(Object.assign({ ok: true }, foAll_()));
  if (p.ft) {
    const id = String(p.ft), t = foAll_().topics.filter(x => x.id === id)[0];
    if (!t) return out({ ok: false, error: 'notfound' });
    const msgs = foRows_(FZ_M).filter(r => String(r[1]) === id && String(r[7]) !== 'מוסתר')
      .map(r => ({ id: String(r[0]), u: String(r[3]), n: String(r[2]), b: String(r[4]), x: String(r[5]).replace(/^'/, ''), at: new Date(r[6]).getTime() })).slice(-150);
    const ics = foAll_().ics || {};
    msgs.forEach(m => { m.ic = ics[m.u] || ''; });
    return out({ ok: true, topic: t, msgs });
  }
  if (p.fok) return foApprove_(p);
  return out({ ok: false });
}

// ===== כתיבה =====
function foPost_(p) {
  if (p.website) return out({ ok: true });
  const m = p.mode;
  if (m === 'fjoin') return foJoin_(p);
  if (m === 'fver') return foVerify_(p);
  const u = foWho_(p.token);
  if (!u) return out({ ok: false, error: 'auth' });
  if (m === 'fpost') return foMsg_(u, p);
  if (m === 'fsub') return foSub_(u, p);
  if (m === 'freq') return u.adm ? foMain_(u, p) : foReq_(u, p);
  if (m === 'fme') return out({ ok: true, n: u.n, f: u.f, b: u.b, ic: u.ic, adm: u.adm, id: u.id });
  if (m === 'fhide') return foHide_(u, p);
  if (m === 'fpend') return u.adm ? out({ ok: true, items: foRows_(FZ_T).filter(r => String(r[5]) === 'ממתין').map(r => ({ id: String(r[0]), f: String(r[1]), t: String(r[2]), by: String(r[6]) })) }) : out({ ok: false, error: 'auth' });
  if (m === 'fapp') return foApp_(u, p);
  return out({ ok: false });
}

function foJoin_(p) {
  const mail = String(p.email || '').trim().toLowerCase().slice(0, 120);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) return out({ ok: false, error: 'mail' });
  const n = foTxt_(p.name, 40), f = foTxt_(p.field, 60);
  if (n.length < 2 || f.length < 2) return out({ ok: false, error: 'missing' });
  const c = CacheService.getScriptCache(), key = rmSign_('fj|' + mail).slice(0, 30);
  if (!foRate_('fjn_' + key, 3, 1800)) return out({ ok: false, error: 'limit' });
  const code = String(Math.floor(100000 + Math.random() * 900000));
  c.put('fjc_' + key, JSON.stringify({ c: code, t: 0, n, f, b: foTxt_(p.biz, 60), ph: foTxt_(p.phone, 20), m: mail, ic: foIc_(p.ic) }), 600);
  MailApp.sendEmail({
    to: mail, name: 'ציטי – קהילת פלוס מינוס', subject: 'קוד להצטרפות לפורום: ' + code,
    htmlBody: rmMail_('הצטרפות לפורום בעלי העסקים', 'שלום ' + rmEsc_(n) + ',<br><br>זה הקוד להצטרפות לפורום של ציטי:' +
      '<div style="margin:14px 0;padding:14px;background:#FFF8E6;border-radius:10px;text-align:center;font-size:30px;font-weight:800;letter-spacing:6px">' + code + '</div>' +
      'הקוד בתוקף ל־10 דקות. אם לא ביקשת, אפשר להתעלם מהמייל.', [])
  });
  return out({ ok: true });
}

function foVerify_(p) {
  const mail = String(p.email || '').trim().toLowerCase();
  const c = CacheService.getScriptCache(), key = rmSign_('fj|' + mail).slice(0, 30), s = c.get('fjc_' + key);
  if (!s) return out({ ok: false, error: 'expired' });
  const o = JSON.parse(s);
  if (o.t >= 5) { c.remove('fjc_' + key); return out({ ok: false, error: 'expired' }); }
  if (String(p.code || '').replace(/\D/g, '') !== o.c) { o.t++; c.put('fjc_' + key, JSON.stringify(o), 600); return out({ ok: false, error: 'wrong' }); }
  c.remove('fjc_' + key);
  const tok = Utilities.getUuid() + Utilities.getUuid().slice(0, 8), sig = 's' + rmSign_('fo|' + tok); // מתחיל באות, שהגיליון לא יקרא את זה כנוסחה
  const sh = foSheet_(FZ_U), rows = foRows_(FZ_U);
  const i = rows.findIndex(r => String(r[2]).toLowerCase() === o.m);
  let id;
  if (i >= 0) { id = String(rows[i][0]); sh.getRange(i + 2, 2, 1, 8).setValues([[o.n, o.m, o.f, o.b, o.ph, new Date(), sig, o.ic]]); }
  else { id = foId_(); sh.appendRow([id, o.n, o.m, o.f, o.b, o.ph, new Date(), sig, o.ic]); }
  foBust_();
  return out({ ok: true, token: tok, id, n: o.n, f: o.f, adm: o.m === String(foMail_()).toLowerCase() });
}

function foMsg_(u, p) {
  const tid = String(p.topic || ''), x = foTxt_(p.text, 1500);
  if (x.length < 2) return out({ ok: false, error: 'empty' });
  if (!foRate_('fom_' + u.id, 12, 600)) return out({ ok: false, error: 'limit' });
  const sh = foSheet_(FZ_T), rows = foRows_(FZ_T), i = rows.findIndex(r => String(r[0]) === tid && String(r[5]) === 'פתוח');
  if (i < 0) return out({ ok: false, error: 'notfound' });
  const now = new Date();
  foSheet_(FZ_M).appendRow([foId_(), tid, u.n, u.id, u.b, x, now, 'מוצג']);
  sh.getRange(i + 2, 10, 1, 2).setValues([[(Number(rows[i][9]) || 0) + 1, now]]);
  foBust_();
  return out({ ok: true });
}

// תת־נושא: בודקים אם יש דומה. אם יש ולא ביקשו "בכל זאת" – מחזירים את הדומים
function foSub_(u, p) {
  const par = String(p.parent || ''), title = foTxt_(p.title, 80), first = foTxt_(p.text, 1500);
  if (title.length < 3) return out({ ok: false, error: 'title' });
  const all = foAll_().topics, pt = all.filter(x => x.id === par && x.k === 'main')[0];
  if (!pt) return out({ ok: false, error: 'notfound' });
  const sim = all.filter(x => x.f === pt.f && x.k === 'sub').map(x => ({ id: x.id, t: x.t, k: x.k, p: x.p, s: foSim_(title, x.t) }))
    .filter(x => x.s >= 0.6).sort((a, b) => b.s - a.s).slice(0, 3);
  const force = p.force === '1';
  if (sim.length && !force) return out({ ok: false, similar: sim });
  if (!foRate_('fos_' + u.id, 5, 3600)) return out({ ok: false, error: 'limit' });
  const id = foId_(), now = new Date();
  foSheet_(FZ_T).appendRow([id, pt.f, title, 'תת', par, 'פתוח', u.n + (u.b ? ' – ' + u.b : ''), u.id, now, first ? 1 : 0, now]);
  if (first) foSheet_(FZ_M).appendRow([foId_(), id, u.n, u.id, u.b, first, now, 'מוצג']);
  foBust_();
  const dup = force && sim.length;
  try {
    MailApp.sendEmail({ to: foMail_(), subject: (dup ? '⚠️ תת־נושא שדומה לקיים: ' : 'תת־נושא חדש בפורום: ') + title,
      htmlBody: rmMail_(dup ? 'נפתח תת־נושא דומה לקיים' : 'תת־נושא חדש בפורום',
        '<b>' + rmEsc_(title) + '</b><br>בנושא: ' + rmEsc_(pt.t) + ' (' + rmEsc_(pt.f) + ')<br>נפתח ע"י: ' + rmEsc_(u.n) + (u.b ? ' – ' + rmEsc_(u.b) : '') +
        (first ? '<br><br>' + rmEsc_(first).replace(/\n/g, '<br>') : '') +
        (dup ? '<br><br><b>ציטי הציע לו נושאים דומים, והוא בחר לפתוח בכל זאת:</b><br>' + sim.map(x => '• ' + rmEsc_(x.t)).join('<br>') : '') +
        '<br><br>כדי להסתיר: בגיליון, לשונית "' + FZ_T + '", לשנות את הסטטוס ל"מוסתר".', []) });
  } catch (e) {}
  return out({ ok: true, id });
}

// בקשה לנושא כללי: נשמר כ"ממתין", ויוסי מאשר בקישור מהמייל
function foReq_(u, p) {
  const f = foTxt_(p.field, 60), title = foTxt_(p.title, 80), why = foTxt_(p.text, 600);
  if (title.length < 3 || f.length < 2) return out({ ok: false, error: 'title' });
  if (!foRate_('for_' + u.id, 3, 3600)) return out({ ok: false, error: 'limit' });
  const id = foId_(), now = new Date();
  foSheet_(FZ_T).appendRow([id, f, title, 'כללי', '', 'ממתין', u.n + (u.b ? ' – ' + u.b : ''), u.id, now, 0, now]);
  const link = ScriptApp.getService().getUrl() + '?fok=' + id + '&t=' + rmSign_('fok|' + id);
  try {
    MailApp.sendEmail({ to: foMail_(), subject: 'בקשה לנושא חדש בפורום: ' + title,
      htmlBody: rmMail_('בקשה לנושא כללי חדש', '<b>' + rmEsc_(title) + '</b><br>תחום: ' + rmEsc_(f) + '<br>ביקש: ' + rmEsc_(u.n) + (u.b ? ' – ' + rmEsc_(u.b) : '') +
        (why ? '<br><br>' + rmEsc_(why).replace(/\n/g, '<br>') : '') + '<br><br>לחיצה על הכפתור פותחת את הנושא בפורום.', [['פתיחת הנושא בפורום ✓', link]]) });
  } catch (e) {}
  return out({ ok: true, pending: true });
}

function foApprove_(p) {
  const page = (t, b) => HtmlService.createHtmlOutput('<div dir="rtl" style="font-family:Arial,sans-serif;max-width:520px;margin:40px auto;padding:24px;border-radius:16px;background:#FFF8E6;color:#17123F;text-align:center"><h2 style="margin:0 0 10px">' + t + '</h2><div>' + b + '</div></div>').setTitle(t).addMetaTag('viewport', 'width=device-width, initial-scale=1');
  const id = String(p.fok);
  if (!p.t || p.t !== rmSign_('fok|' + id)) return page('הקישור לא תקין', '');
  const sh = foSheet_(FZ_T), rows = foRows_(FZ_T), i = rows.findIndex(r => String(r[0]) === id);
  if (i < 0) return page('הנושא לא נמצא', '');
  if (String(rows[i][5]) === 'פתוח') return page('כבר פתוח ✓', rmEsc_(rows[i][2]));
  sh.getRange(i + 2, 6).setValue('פתוח');
  foBust_();
  return page('הנושא נפתח ✓', '<b>' + rmEsc_(rows[i][2]) + '</b><br>בתחום ' + rmEsc_(rows[i][1]));
}

// מנהל: פתיחת נושא כללי מיד, בלי אישור
function foMain_(u, p) {
  const f = foTxt_(p.field, 60), title = foTxt_(p.title, 80);
  if (title.length < 3 || f.length < 2) return out({ ok: false, error: 'title' });
  const id = foId_(), now = new Date();
  foSheet_(FZ_T).appendRow([id, f, title, 'כללי', '', 'פתוח', 'יוסי ציטרון', u.id, now, 0, now]);
  foBust_();
  return out({ ok: true, id });
}
// הסתרה: מנהל מסתיר כל נושא או הודעה; חבר מסתיר רק הודעה שלו
function foHide_(u, p) {
  const id = String(p.id || ''), isMsg = p.kind === 'm', n = isMsg ? FZ_M : FZ_T, col = isMsg ? 8 : 6;
  const rows = foRows_(n), i = rows.findIndex(r => String(r[0]) === id);
  if (i < 0) return out({ ok: false, error: 'notfound' });
  if (!u.adm && !(isMsg && String(rows[i][3]) === u.id)) return out({ ok: false, error: 'auth' });
  foSheet_(n).getRange(i + 2, col).setValue('מוסתר');
  if (isMsg) { const ts = foSheet_(FZ_T), tr = foRows_(FZ_T), k = tr.findIndex(r => String(r[0]) === String(rows[i][1])); if (k >= 0) ts.getRange(k + 2, 10).setValue(Math.max(0, (Number(tr[k][9]) || 0) - 1)); }
  foBust_();
  return out({ ok: true });
}
// מנהל: אישור או דחייה של בקשה לנושא, מתוך האפליקציה
function foApp_(u, p) {
  if (!u.adm) return out({ ok: false, error: 'auth' });
  const sh = foSheet_(FZ_T), rows = foRows_(FZ_T), i = rows.findIndex(r => String(r[0]) === String(p.id || ''));
  if (i < 0) return out({ ok: false, error: 'notfound' });
  sh.getRange(i + 2, 6).setValue(p.ok === '1' ? 'פתוח' : 'נדחה');
  foBust_();
  return out({ ok: true });
}

// ===== מסלולים: כוללים את כל החלקים הקודמים =====
function doPost(e) {
  const p = (e && e.parameter) || {};
  if (/^f(join|ver|post|sub|req|me|hide|pend|app)$/.test(p.mode || '')) return foPost_(p);
  if (p.mode === 'cat') return catPost_(p);
  if (p.mode === 'remind') return rmPost_(p);
  if (p.mode === 'update') return edPost_(p);
  if (!p.website && edExists_(p)) return out({ ok: false, exists: true });
  const res = joinPost(e);
  if (!p.website && p.name && p.phone && p.consent) {
    try { edSetMail_(p.phone, p.email); } catch (err) {}
    try { matchNew_(p); } catch (err) {}
  }
  return res;
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.forum || p.ft || p.fok) return foGet_(p);
  if (p.cats) return catGet_();
  if (p.approve) return approve_(p);
  if (p.edok) return edApprove_(p);
  if (p.find != null || p.sendcode || p.verify) return edGet_(p);
  return listGet(e);
}
// ✓ סוף חלק 7
