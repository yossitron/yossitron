// ===== חלק 8: פורום + ניהול הבוט (מחליף את חלקים 6 ו־7, שנשארים בלי שימוש) =====
// נושאים כלליים: יוסי פותח, או בעל עסק מבקש ויוסי מאשר בקישור מהמייל.
// תתי־נושאים: כל חבר יכול לפתוח. יוסי מקבל מייל על כל פתיחה, ועוד התרעה כשפותחים למרות שיש נושא דומה.
// הצטרפות לפורום: שם, עסק, תחום ומייל, עם קוד אימות במייל. הטלפון בדפדפן שומר טוקן.
// מנהל: מי שמצטרף עם המייל של בעל הגיליון (יוסי) – פותח נושאים, מאשר בקשות ומסתיר תכנים מתוך האפליקציה.
// הקובץ הזה נוסף אחרון בפרויקט: doPost ו-doGet כאן מחליפים את הקודמים וכוללים את כל המסלולים.

const FY_T = 'פורום – נושאים', FY_M = 'פורום – הודעות', FY_U = 'פורום – חברים';
const FY_HEAD = {
  [FY_T]: ['מזהה', 'תחום', 'כותרת', 'סוג', 'נושא אב', 'סטטוס', 'נפתח ע"י', 'מזהה חבר', 'נוצר', 'הודעות', 'עדכון אחרון'],
  [FY_M]: ['מזהה', 'נושא', 'שם', 'מזהה חבר', 'עסק', 'הודעה', 'זמן', 'סטטוס'],
  [FY_U]: ['מזהה', 'שם', 'מייל', 'תחום', 'עסק', 'טלפון', 'הצטרף', 'טוקן (חתום)', 'דמות']
};

function foSheet_(n) {
  const ss = SS_();
  let s = ss.getSheetByName(n);
  if (!s) {
    s = ss.insertSheet(n);
    s.getRange(1, 1, 1, FY_HEAD[n].length).setValues([FY_HEAD[n]]).setFontWeight('bold').setBackground('#17123F').setFontColor('#FFD24A');
    s.setFrozenRows(1);
    s.setRightToLeft(true);
  } else if (s.getLastColumn() < FY_HEAD[n].length) s.getRange(1, 1, 1, FY_HEAD[n].length).setValues([FY_HEAD[n]]);
  return s;
}
function foRows_(n) { const s = foSheet_(n), l = s.getLastRow(); return l < 2 ? [] : s.getRange(2, 1, l - 1, FY_HEAD[n].length).getValues(); }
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
  if (hit) { const h = JSON.parse(hit); return c.get('fokick_' + h.id) ? null : h; }
  const r = foRows_(FY_U).filter(x => x[7] === 's' + sig || x[7] === sig)[0];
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
  const stop = { 'של': 1, 'על': 1, 'עם': 1, 'את': 1, 'או': 1, 'גם': 1, 'איך': 1, 'מה': 1, 'למה': 1, 'כל': 1, 'זה': 1, 'אני': 1, 'יש': 1, 'לא': 1, 'כן': 1, 'עסק': 1, 'עסקים': 1, 'נושא': 1, 'תחום': 1 };
  return String(t || '').toLowerCase().replace(/שת["״'׳]?פ/g, 'שיתופי פעולה').replace(/["'׳״`.,!?:;()\-–—/]/g, ' ').split(/\s+/)
    .map(w => w.replace(/(ים|ות)$/, ''))
    .filter(w => w.length > 1 && !stop[w]);
}
// אותה מילה, גם עם אות שימוש בהתחלה (ו, ה, ב, ל, מ, ש, כ)
function foSame_(a, b) {
  if (a === b) return true;
  const P = /^[והבלמשכ]/, ca = [a], cb = [b];
  if (a.length > 3 && P.test(a)) ca.push(a.slice(1));
  if (b.length > 3 && P.test(b)) cb.push(b.slice(1));
  return ca.some(x => cb.indexOf(x) >= 0);
}
function foSim_(a, b) {
  const A = Array.from(new Set(foWords_(a))), B = Array.from(new Set(foWords_(b)));
  if (!A.length || !B.length) return 0;
  const common = A.filter(w => B.some(v => foSame_(w, v))).length;
  return Math.max(2 * common / (A.length + B.length), common && common >= Math.min(A.length, B.length) ? 0.7 : 0); // גם כשכל המילים של אחד נמצאות בשני
}
// נושאים כלליים דומים באותו תחום (פתוחים או ממתינים)
function foMainSim_(f, title) {
  return foRows_(FY_T).filter(r => String(r[1]) === f && String(r[3]) === 'כללי' && /^(פתוח|ממתין)$/.test(String(r[5])))
    .map(r => ({ id: String(r[0]), t: String(r[2]), st: String(r[5]) === 'פתוח' ? 'open' : 'pend', s: foSim_(title, String(r[2])) }))
    .filter(x => x.s >= 0.6).sort((a, b) => b.s - a.s).slice(0, 3);
}

// ===== קריאה =====
function foAll_() {
  const c = CacheService.getScriptCache(), hit = c.get('fo_all');
  if (hit) return JSON.parse(hit);
  const t = foRows_(FY_T).filter(r => r[0] && String(r[5]) === 'פתוח')
    .map(r => ({ id: String(r[0]), f: String(r[1]), t: String(r[2]), k: String(r[3]) === 'תת' ? 'sub' : 'main', p: String(r[4] || ''), by: String(r[6] || ''), u: String(r[7] || ''), n: Number(r[9]) || 0, at: r[10] ? new Date(r[10]).getTime() : (r[8] ? new Date(r[8]).getTime() : 0) }));
  const m = {};
  const ics = {};
  foRows_(FY_U).forEach(r => { const f = String(r[3]); ics[String(r[0])] = foIc_(r[8]); if (r[0] && f && String(r[7]) !== 'הוסר') (m[f] = m[f] || []).push({ n: String(r[1]), b: String(r[4]), ic: foIc_(r[8]) }); });
  const o = { topics: t, members: m, ics };
  try { c.put('fo_all', JSON.stringify(o), 120); } catch (e) {}
  return o;
}
function foGet_(p) {
  if (p.forum) return out(Object.assign({ ok: true }, foAll_()));
  if (p.ft) {
    const id = String(p.ft), t = foAll_().topics.filter(x => x.id === id)[0];
    if (!t) return out({ ok: false, error: 'notfound' });
    const msgs = foRows_(FY_M).filter(r => String(r[1]) === id && String(r[7]) !== 'מוסתר')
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
  if (m === 'ffield') return foField_(u, p);
  if (/^f(mem|kick|fhide)$/.test(m) && !u.adm) return out({ ok: false, error: 'auth' });
  if (m === 'fmem') return out({ ok: true, items: foRows_(FY_U).filter(r => r[0] && String(r[7]) !== 'הוסר').map(r => ({ id: String(r[0]), n: String(r[1]), f: String(r[3]), b: String(r[4]), ic: foIc_(r[8]), at: r[6] ? new Date(r[6]).getTime() : 0, adm: String(r[2]).toLowerCase() === String(foMail_()).toLowerCase() })) });
  if (m === 'fkick') return foKick_(u, p);
  if (m === 'ffhide') return foFieldHide_(p);
  if (m === 'fpend') return u.adm ? out({ ok: true, items: foRows_(FY_T).filter(r => String(r[5]) === 'ממתין').map(r => ({ id: String(r[0]), f: String(r[1]), t: String(r[2]), by: String(r[6]) }))
    .concat(foCats_().filter(c => c.st === 'ממתין').map(c => ({ id: 'c:' + c.name, k: 'c', f: 'תחום חדש', t: c.name, by: c.n > 1 ? c.n + ' בקשות' : 'בקשה אחת' }))) }) : out({ ok: false, error: 'auth' });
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
  const sh = foSheet_(FY_U), rows = foRows_(FY_U);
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
  const sh = foSheet_(FY_T), rows = foRows_(FY_T), i = rows.findIndex(r => String(r[0]) === tid && String(r[5]) === 'פתוח');
  if (i < 0) return out({ ok: false, error: 'notfound' });
  const now = new Date();
  foSheet_(FY_M).appendRow([foId_(), tid, u.n, u.id, u.b, x, now, 'מוצג']);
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
  foSheet_(FY_T).appendRow([id, pt.f, title, 'תת', par, 'פתוח', u.n + (u.b ? ' – ' + u.b : ''), u.id, now, first ? 1 : 0, now]);
  if (first) foSheet_(FY_M).appendRow([foId_(), id, u.n, u.id, u.b, first, now, 'מוצג']);
  foBust_();
  const dup = force && sim.length;
  try {
    MailApp.sendEmail({ to: foMail_(), subject: (dup ? '⚠️ תת־נושא שדומה לקיים: ' : 'תת־נושא חדש בפורום: ') + title,
      htmlBody: rmMail_(dup ? 'נפתח תת־נושא דומה לקיים' : 'תת־נושא חדש בפורום',
        '<b>' + rmEsc_(title) + '</b><br>בנושא: ' + rmEsc_(pt.t) + ' (' + rmEsc_(pt.f) + ')<br>נפתח ע"י: ' + rmEsc_(u.n) + (u.b ? ' – ' + rmEsc_(u.b) : '') +
        (first ? '<br><br>' + rmEsc_(first).replace(/\n/g, '<br>') : '') +
        (dup ? '<br><br><b>ציטי הציע לו נושאים דומים, והוא בחר לפתוח בכל זאת:</b><br>' + sim.map(x => '• ' + rmEsc_(x.t)).join('<br>') : '') +
        '<br><br>כדי להסתיר: בגיליון, לשונית "' + FY_T + '", לשנות את הסטטוס ל"מוסתר".', []) });
  } catch (e) {}
  return out({ ok: true, id });
}

// בקשה לנושא כללי: נשמר כ"ממתין", ויוסי מאשר בקישור מהמייל
function foReq_(u, p) {
  const f = foTxt_(p.field, 60), title = foTxt_(p.title, 80), why = foTxt_(p.text, 600);
  if (title.length < 3 || f.length < 2) return out({ ok: false, error: 'title' });
  const sim = foMainSim_(f, title), dup = p.force === '1' && sim.length;
  if (sim.length && !dup) return out({ ok: false, similar: sim });
  if (!foRate_('for_' + u.id, 3, 3600)) return out({ ok: false, error: 'limit' });
  const id = foId_(), now = new Date();
  foSheet_(FY_T).appendRow([id, f, title, 'כללי', '', 'ממתין', u.n + (u.b ? ' – ' + u.b : ''), u.id, now, 0, now]);
  const link = ScriptApp.getService().getUrl() + '?fok=' + id + '&t=' + rmSign_('fok|' + id);
  try {
    MailApp.sendEmail({ to: foMail_(), subject: (dup ? '⚠️ בקשה לנושא שדומה לקיים: ' : 'בקשה לנושא חדש בפורום: ') + title,
      htmlBody: rmMail_('בקשה לנושא כללי חדש', '<b>' + rmEsc_(title) + '</b><br>תחום: ' + rmEsc_(f) + '<br>ביקש: ' + rmEsc_(u.n) + (u.b ? ' – ' + rmEsc_(u.b) : '') +
        (why ? '<br><br>' + rmEsc_(why).replace(/\n/g, '<br>') : '') +
        (dup ? '<br><br><b>ציטי הציע לו נושאים דומים, והוא ביקש בכל זאת:</b><br>' + sim.map(x => '• ' + rmEsc_(x.t)).join('<br>') : '') + '<br><br>לחיצה על הכפתור פותחת את הנושא בפורום.', [['פתיחת הנושא בפורום ✓', link]]) });
  } catch (e) {}
  return out({ ok: true, pending: true });
}

function foApprove_(p) {
  const page = (t, b) => HtmlService.createHtmlOutput('<div dir="rtl" style="font-family:Arial,sans-serif;max-width:520px;margin:40px auto;padding:24px;border-radius:16px;background:#FFF8E6;color:#17123F;text-align:center"><h2 style="margin:0 0 10px">' + t + '</h2><div>' + b + '</div></div>').setTitle(t).addMetaTag('viewport', 'width=device-width, initial-scale=1');
  const id = String(p.fok);
  if (!p.t || p.t !== rmSign_('fok|' + id)) return page('הקישור לא תקין', '');
  const sh = foSheet_(FY_T), rows = foRows_(FY_T), i = rows.findIndex(r => String(r[0]) === id);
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
  const sim = foMainSim_(f, title);
  if (sim.length && p.force !== '1') return out({ ok: false, similar: sim });
  const id = foId_(), now = new Date();
  foSheet_(FY_T).appendRow([id, f, title, 'כללי', '', 'פתוח', 'יוסי ציטרון', u.id, now, 0, now]);
  foBust_();
  return out({ ok: true, id });
}
// הסתרה: מנהל מסתיר כל נושא או הודעה; חבר מסתיר רק הודעה שלו
function foHide_(u, p) {
  const id = String(p.id || ''), isMsg = p.kind === 'm', n = isMsg ? FY_M : FY_T, col = isMsg ? 8 : 6;
  const rows = foRows_(n), i = rows.findIndex(r => String(r[0]) === id);
  if (i < 0) return out({ ok: false, error: 'notfound' });
  if (!u.adm && !(isMsg && String(rows[i][3]) === u.id)) return out({ ok: false, error: 'auth' });
  foSheet_(n).getRange(i + 2, col).setValue('מוסתר');
  if (isMsg) { const ts = foSheet_(FY_T), tr = foRows_(FY_T), k = tr.findIndex(r => String(r[0]) === String(rows[i][1])); if (k >= 0) ts.getRange(k + 2, 10).setValue(Math.max(0, (Number(tr[k][9]) || 0) - 1)); }
  foBust_();
  return out({ ok: true });
}
// מנהל: אישור או דחייה של בקשה לנושא, מתוך האפליקציה
function foApp_(u, p) {
  if (!u.adm) return out({ ok: false, error: 'auth' });
  if (/^c:/.test(String(p.id || ''))) return foCatSet_(String(p.id).slice(2), p.ok === '1') ? out({ ok: true }) : out({ ok: false, error: 'notfound' });
  const sh = foSheet_(FY_T), rows = foRows_(FY_T), i = rows.findIndex(r => String(r[0]) === String(p.id || ''));
  if (i < 0) return out({ ok: false, error: 'notfound' });
  sh.getRange(i + 2, 6).setValue(p.ok === '1' ? 'פתוח' : 'נדחה');
  foBust_();
  return out({ ok: true });
}

// ===== תחומים חדשים לפורום: בעל עסק מציע, יוסי מאשר (באפליקציה או בקישור מהמייל) =====
function foCats_() {
  const s = catSheet_(), last = s.getLastRow();
  return (last >= 2 ? s.getRange(2, 1, last - 1, 4).getValues() : []).map((r, i) => ({ row: i + 2, name: catClean_(r[0]), n: Number(r[1]) || 0, st: String(r[3]) })).filter(c => c.name);
}
function foCatSet_(name, ok) {
  const c = foCats_().filter(x => x.name === name)[0];
  if (!c) return false;
  catSheet_().getRange(c.row, 4).setValue(ok ? 'נוסף לציטי' : 'נדחה');
  try { CacheService.getScriptCache().remove('cats'); } catch (e) {}
  return true;
}
function foField_(u, p) {
  const name = catClean_(p.name);
  if (name.length < 2) return out({ ok: false, error: 'title' });
  const have = String(p.have || '').split('|').map(catClean_).filter(Boolean).concat(foCats_().filter(c => c.st !== 'נדחה').map(c => c.name));
  const same = have.filter(h => h === name)[0];
  const sim = same ? [same] : have.filter((h, i) => have.indexOf(h) === i && foSim_(name, h) >= 0.6).slice(0, 3);
  if (same || (sim.length && p.force !== '1')) return out({ ok: false, similar: sim.map(t => ({ t })), exact: !!same });
  if (!u.adm && !foRate_('fof_' + u.id, 3, 3600)) return out({ ok: false, error: 'limit' });
  const s = catSheet_();
  s.appendRow([name, 1, new Date(), u.adm ? 'נוסף לציטי' : 'ממתין']);
  if (u.adm) { try { CacheService.getScriptCache().remove('cats'); } catch (e) {} return out({ ok: true, added: true }); }
  const link = ScriptApp.getService().getUrl() + '?fcat=' + encodeURIComponent(name) + '&t=' + rmSign_('fcat|' + name);
  try {
    MailApp.sendEmail({ to: foMail_(), subject: (sim.length ? '⚠️ בקשה לתחום שדומה לקיים: ' : 'בקשה לתחום חדש בפורום: ') + name,
      htmlBody: rmMail_('בקשה לתחום חדש', '<b>' + rmEsc_(name) + '</b><br>ביקש: ' + rmEsc_(u.n) + (u.b ? ' – ' + rmEsc_(u.b) : '') +
        (sim.length ? '<br><br><b>ציטי הציע לו תחומים דומים, והוא ביקש בכל זאת:</b><br>' + sim.map(x => '• ' + rmEsc_(x)).join('<br>') : '') +
        '<br><br>אפשר לאשר כאן, או באפליקציה: פורום ← בקשות ממתינות.', [['הוספת התחום ✓', link]]) });
  } catch (e) {}
  return out({ ok: true, pending: true });
}
// מנהל: הסרת חבר מהפורום (ההודעות שלו נשארות, אבל הוא לא יכול לכתוב יותר)
function foKick_(u, p) {
  const id = String(p.id || ''), rows = foRows_(FY_U), i = rows.findIndex(r => String(r[0]) === id);
  if (i < 0 || id === u.id) return out({ ok: false, error: 'notfound' });
  foSheet_(FY_U).getRange(i + 2, 8).setValue('הוסר');
  try { CacheService.getScriptCache().put('fokick_' + id, '1', 21600); } catch (e) {}
  foBust_();
  return out({ ok: true });
}
// מנהל: הסתרה או החזרה של תחום (גם תחום קבוע מהרשימה של ציטי)
function foFieldHide_(p) {
  const name = catClean_(p.name);
  if (name.length < 2) return out({ ok: false, error: 'title' });
  const c = foCats_().filter(x => x.name === name)[0], st = p.on === '1' ? 'מוסתר' : 'נוסף לציטי';
  if (c) catSheet_().getRange(c.row, 4).setValue(st); else catSheet_().appendRow([name, 0, new Date(), st]);
  try { CacheService.getScriptCache().remove('cats'); } catch (e) {}
  return out({ ok: true });
}
// מחליף את catGet_ מחלק 5: מחזיר גם תחומים מוסתרים
function catGet_() {
  const c = CacheService.getScriptCache(), hit = c.get('cats');
  if (hit) return ContentService.createTextOutput(hit).setMimeType(ContentService.MimeType.JSON);
  const all = foCats_();
  const txt = JSON.stringify({ ok: true, cats: all.filter(x => x.st === 'נוסף לציטי').map(x => x.name), hide: all.filter(x => x.st === 'מוסתר').map(x => x.name) });
  try { c.put('cats', txt, 600); } catch (e) {}
  return ContentService.createTextOutput(txt).setMimeType(ContentService.MimeType.JSON);
}
function foCatOk_(p) {
  const name = catClean_(p.fcat), page = t => HtmlService.createHtmlOutput('<div dir="rtl" style="font-family:Arial,sans-serif;max-width:520px;margin:40px auto;padding:24px;border-radius:16px;background:#FFF8E6;color:#17123F;text-align:center"><h2 style="margin:0">' + t + '</h2><p>' + rmEsc_(name) + '</p></div>').setTitle(t).addMetaTag('viewport', 'width=device-width, initial-scale=1');
  if (!p.t || p.t !== rmSign_('fcat|' + name)) return page('הקישור לא תקין');
  return page(foCatSet_(name, true) ? 'התחום נוסף לפורום ✓' : 'התחום לא נמצא');
}

// ===== מסלולים: כוללים את כל החלקים הקודמים =====
function doPost(e) {
  const p = (e && e.parameter) || {};
  if (/^f(join|ver|post|sub|req|me|hide|pend|app|field|mem|kick|fhide)$/.test(p.mode || '')) return foPost_(p);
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
  if (p.fcat) return foCatOk_(p);
  if (p.cats) return catGet_();
  if (p.approve) return approve_(p);
  if (p.edok) return edApprove_(p);
  if (p.find != null || p.sendcode || p.verify) return edGet_(p);
  return listGet(e);
}
// ✓ סוף חלק 8
