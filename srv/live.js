// קוד השרת החי של ציטי (נטען אוטומטית ע"י חלק 33 – הטוען).
// כל מה שכאן דורס את הפונקציות בעלות אותו שם ב-Apps Script. בלי סודות! הקובץ ציבורי.
// עדכון: עורכים כאן, מפרסמים את האתר, ותוך עד 5 דקות השרת משתמש בגרסה החדשה.

// --- מיילים ללקוח (היה חלק 32) ---
const NT_APP = 'https://yossitron.github.io/yossitron/index.html?app=1';
const ntMailRe_ = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
function ntUserMail_(id) {
  id = String(id || '');
  if (!id || /^(citi|anon_)/.test(id)) return '';
  const r = foRows_(FY_U).filter(x => String(x[0]) === id)[0], m = r ? String(r[2] || '').trim() : '';
  return ntMailRe_.test(m) ? m : '';
}
function ntFirst_(n) { return String(n || '').split(' – ')[0].trim().split(/\s+/)[0] || ''; }
// נושא שהלקוח ביקש נפתח
function ntTopicOk_(row) {
  const mail = ntUserMail_(row[7]);
  if (!mail) return;
  const first = ntFirst_(row[6]);
  ntSend_(mail, 'הנושא שביקשת נפתח בפורום ✓', 'הנושא שלך נפתח ✓',
    (first ? 'היי ' + rmEsc_(first) + ',<br><br>' : '') + 'אישרנו את הבקשה שלך, והנושא <b>' + rmEsc_(row[2]) + '</b> פתוח עכשיו בפורום' + (row[1] ? ' בתחום ' + rmEsc_(row[1]) : '') + '.<br>אפשר להיכנס ולפתוח את הדיון הראשון.',
    ['כניסה לנושא', NT_APP + '#fot=' + encodeURIComponent(String(row[0]))]);
}
// עדכון פרטים של עסק אושר. הכתובת נלקחת לפני העדכון (ואם העדכון שינה מייל – גם אחריו)
function ntBizMail_(ph) { try { const o = edFind_(ph); return o ? edMailOf_(o.r) : ''; } catch (e) { return ''; } }
function ntEdOk_(r, before) {
  const mail = ntBizMail_(sfIdOf_(r[2], r[1])) || before;
  if (!mail) return;
  ntSend_(mail, 'העדכון שלך אושר ✓', 'הפרטים עודכנו במאגר ✓',
    'היי,<br><br>אישרנו את העדכון שביקשת, והפרטים של <b>' + rmEsc_(r[1]) + '</b> כבר מעודכנים במאגר העסקים של הקהילה.',
    ['לצפייה במאגר', 'https://yossitron.github.io/yossitron/biz.html']);
}
// תגובה בדיון של הלקוח / תשובה ישירה להודעה שלו
function ntReply_(u, trow, M, repOk, text) {
  const tid = String(trow[0]), to = {};
  const owner = String(trow[7] || '');
  if (owner && owner !== u.id) to[owner] = 'בדיון שפתחת';
  if (repOk) { const r = M.filter(x => String(x[0]) === repOk)[0], a = r ? String(r[3] || '') : ''; if (a && a !== u.id && !to[a]) to[a] = 'להודעה שלך'; }
  const c = CacheService.getScriptCache();
  Object.keys(to).forEach(id => {
    const k = 'ntm_' + tid + '_' + id;
    if (c.get(k)) return;
    const mail = ntUserMail_(id);
    if (!mail) return;
    c.put(k, '1', 1800);
    const snip = String(text || '').slice(0, 300) + (String(text || '').length > 300 ? '…' : '');
    ntSend_(mail, 'תגובה חדשה: ' + String(trow[2]).slice(0, 60), 'יש תגובה חדשה ' + to[id],
      'תגובה חדשה מ־<b>' + rmEsc_(u.n) + '</b> ' + to[id] + (to[id] === 'בדיון שפתחת' ? ' <b>' + rmEsc_(trow[2]) + '</b>' : ' בדיון <b>' + rmEsc_(trow[2]) + '</b>') + ':<br><div style="margin:10px 0 4px;padding:12px 14px;border-radius:12px;background:#F4F1FA">' + rmEsc_(snip).replace(/\n/g, '<br>') + '</div>',
      ['לקריאה ולתגובה', NT_APP + '#fot=' + encodeURIComponent(tid)]);
  });
}

function foApp_(u, p) {
  if (!u.adm) return out({ ok: false, error: 'auth' });
  if (/^c:/.test(String(p.id || ''))) return foCatSet_(String(p.id).slice(2), p.ok === '1') ? out({ ok: true }) : out({ ok: false, error: 'notfound' });
  const sh = foSheet_(FY_T), rows = foRows_(FY_T), i = rows.findIndex(r => String(r[0]) === String(p.id || ''));
  if (i < 0) return out({ ok: false, error: 'notfound' });
  const was = String(rows[i][5]);
  sh.getRange(i + 2, 6).setValue(p.ok === '1' ? 'פתוח' : 'נדחה');
  if (p.ok === '1' && was !== 'פתוח') ntTopicOk_(rows[i]);
  foBust_();
  return out({ ok: true });
}

function foApprove_(p) {
  const page = (t, b) => HtmlService.createHtmlOutput('<div dir="rtl" style="font-family:Arial,sans-serif;max-width:520px;margin:40px auto;padding:24px;border-radius:16px;background:#FFF8E6;color:#17123F;text-align:center"><h2 style="margin:0 0 10px">' + t + '</h2><div>' + b + '</div></div>').setTitle(t).addMetaTag('viewport', 'width=device-width, initial-scale=1');
  const id = String(p.fok);
  if (!p.t || p.t !== rmSign_('fok|' + id)) return page('הקישור לא תקין', '');
  const sh = foSheet_(FY_T), rows = foRows_(FY_T), i = rows.findIndex(r => String(r[0]) === id);
  if (i < 0) return page('הנושא לא נמצא', '');
  if (String(rows[i][5]) === 'פתוח') return page('כבר פתוח ✓', rmEsc_(rows[i][2]));
  sh.getRange(i + 2, 6).setValue('פתוח');
  ntTopicOk_(rows[i]);
  foBust_();
  return page('הנושא נפתח ✓', '<b>' + rmEsc_(rows[i][2]) + '</b><br>בתחום ' + rmEsc_(rows[i][1]));
}

function faEdSet_(p) {
  const es = SS_().getSheetByName(ED_TAB), nr = Number(p.row);
  if (!es || !(nr >= 2) || nr > es.getLastRow()) return out({ ok: false, error: 'notfound' });
  const r = es.getRange(nr, 1, 1, 6).getDisplayValues()[0];
  if (r[5] === 'אושר' || r[5] === 'נדחה') return out({ ok: true });
  const mb = p.ok === '1' ? ntBizMail_(sfIdOf_(r[2], r[1])) : '';
  if (p.ok === '1') edApply_(sfIdOf_(r[2], r[1]), JSON.parse(r[4]));
  es.getRange(nr, 6).setValue(p.ok === '1' ? 'אושר' : 'נדחה');
  if (p.ok === '1') ntEdOk_(r, mb);
  return out({ ok: true });
}

function edApprove_(p) {
  const page = (t, b) => HtmlService.createHtmlOutput('<div dir="rtl" style="font-family:Arial,sans-serif;max-width:520px;margin:40px auto;padding:24px;border-radius:16px;background:#FFF8E6;color:#17123F;text-align:center"><h2 style="margin:0 0 10px">' + t + '</h2><div>' + b + '</div></div>').setTitle(t).addMetaTag('viewport', 'width=device-width, initial-scale=1');
  const ts = SS_().getSheetByName(ED_TAB), nr = Number(p.edok);
  if (!ts || !(nr >= 2) || nr > ts.getLastRow()) return page('הקישור לא תקין', '');
  const r = ts.getRange(nr, 1, 1, 6).getDisplayValues()[0], id = edNorm_(r[2]);
  if (p.t !== rmSign_('edok|' + nr + '|' + id)) return page('הקישור לא תקין', '');
  if (r[5] === 'אושר') return page('כבר אושר ✓', 'העדכון של ' + rmEsc_(r[1]) + ' כבר נכנס למאגר.');
  const bi = sfIdOf_(r[2], r[1]), mb = ntBizMail_(bi);
  edApply_(bi, JSON.parse(r[4]));
  ts.getRange(nr, 6).setValue('אושר');
  ntEdOk_(r, mb);
  return page('העדכון אושר ✓', 'הפרטים של <b>' + rmEsc_(r[1]) + '</b> עודכנו במאגר.');
}

function foMsg_(u, p) {
  const tid = String(p.topic || ''), x = foTxt_(p.text, 1500);
  if (p.wa === '1') {
  const rows = foRows_(FY_T), i = rows.findIndex(r => String(r[0]) === tid && String(r[5]) === 'פתוח');
  if (i < 0) return out({ ok: false, error: 'notfound' });
  const tf = String(rows[i][1] || '');
  if (tf.indexOf('דרושים · ') !== 0 || String(rows[i][7]) === u.id) return out({ ok: false, error: 'notfound' });
  if (!u.adm) {
  const cat = tf.split(' · ')[1] || '', b = rqbBiz_(u);
  if (!b.ok) return out({ ok: false, error: 'biz', cat: cat });
  if (cat && cat !== 'אחר' && b.cats.indexOf(cat) < 0) return out({ ok: false, error: 'bizcat', cat: cat });
  }
  return rqbWa_(u, rows, i);
  }
  if (x.length < 2) return out({ ok: false, error: 'empty' });
  if (!foRate_('fom_' + u.id, 12, 600)) return out({ ok: false, error: 'limit' });
  const lk = LockService.getScriptLock(); // שתי תגובות באותו רגע לא דורסות זו את המונה של זו
  try { lk.waitLock(10000); } catch (e) { return out({ ok: false, error: 'busy' }); }
  let rows, i, M, repOk, id;
  try {
  const sh = foSheet_(FY_T); rows = foRows_(FY_T); i = rows.findIndex(r => String(r[0]) === tid && String(r[5]) === 'פתוח');
  if (i < 0) return out({ ok: false, error: 'notfound' });
  // לוח "דרושים": מי שאינו בעל עסק מאומת מהתחום (ואינו מי שפרסם או מנהל) – נשמר בשמו בלבד, בלי תג אימות ובלי שם העסק
  const tf = String(rows[i][1] || '');
  let wn = u.n, wid = u.id, wb = u.b;
  if (tf.indexOf('דרושים · ') === 0 && !u.adm && String(rows[i][7]) !== u.id) {
  const cat = tf.split(' · ')[1] || '', b = rqbBiz_(u);
  if (!b.ok || (cat && cat !== 'אחר' && b.cats.indexOf(cat) < 0)) { wid = 'anon_' + u.id; wb = ''; }
  }
  M = fxM_(); const rep = String(p.rep || ''); repOk = rep && M.some(r => String(r[0]) === rep && String(r[1]) === tid) ? rep : '';
  const now = new Date(); id = foId_();
  foSheet_(FY_M).appendRow([id, tid, wn, wid, wb, x, now, 'מוצג', '', repOk, fxMent_(p.ment, u.id), '']);
  sh.getRange(i + 2, 10, 1, 2).setValues([[(Number(rows[i][9]) || 0) + 1, now]]);
  foBust_();
  } finally { SpreadsheetApp.flush(); lk.releaseLock(); }
  try { ntReply_(u, rows[i], M, repOk, x); } catch (e) {}
  return out({ ok: true, id });
}

// --- רשימת המתנה ("מחכה בקוצר רוח"): כמו חלק 31, ובנוסף מייל אישור למי שנרשם ---
function lnAdd_(p) {
  const f = String(p.feat || '');
  if (!LN_FEAT[f]) return out({ ok: false, error: 'feat' });
  const u = foWho_(p.token);
  if (!u) return out({ ok: false, error: 'auth' });
  if (!foRate_('lnday', 500, 86400)) return out({ ok: false, error: 'limit' });
  const me = foRows_(FY_U).filter(r => String(r[0]) === u.id)[0] || [], mail = String(me[2] || '').trim();
  if (!ntMailRe_.test(mail)) return out({ ok: false, error: 'mail' });
  const lock = LockService.getScriptLock();
  try { lock.waitLock(10000); } catch (e) { return out({ ok: false, error: 'busy' }); }
  let dup = false;
  try {
    const s = lnSheet_(), last = s.getLastRow();
    const rows = last >= 2 ? s.getRange(2, 1, last - 1, 5).getValues() : [];
    dup = rows.some(r => String(r[1]) === LN_FEAT[f] && String(r[4]) === u.id);
    if (!dup) s.appendRow([new Date(), LN_FEAT[f], u.n, mail, u.id, String(u.b || ''), '']);
  } finally { lock.releaseLock(); }
  if (!dup) {
    // תזכורת נפרדת לכל פיצ'ר: נושא, כותרת ותוכן משלה
    const first = ntFirst_(u.n), hi = first ? 'היי ' + rmEsc_(first) + ',<br><br>' : '';
    const T = f === 'fo' ? ['תזכורת לפורום בעלי העסקים נשמרה', 'נשמרה לך תזכורת לפורום',
      hi + 'ברגע ש<b>פורום בעלי העסקים</b> של ציטי ייפתח, נשלח לך מייל לכתובת הזו.<br><br>' +
      'מה מחכה שם: שאלות ותשובות בין בעלי עסקים מהקהילה, היכרות עם שותפים לפרויקטים, ועדכונים מהתחום שלך.<br>' +
      'מי שנרשם עכשיו נכנס ראשון.']
      : ['תזכורת לבקשות מאנשי מקצוע נשמרה', 'נשמרה לך תזכורת לבקשות',
      hi + 'ברגע ש<b>בקשת זמינות ומחיר מאנשי מקצוע</b> תיפתח בציטי, נשלח לך מייל לכתובת הזו.<br><br>' +
      'איך זה יעבוד: מתארים פעם אחת מה צריך, ואנשי המקצוע המתאימים בקהילה חוזרים אליך עם זמינות ומחיר. ' +
      'ובעלי עסקים יראו את הבקשות שנשלחו בתחום שלהם.'];
    ntSend_(mail, T[0], T[1], T[2], ['לאפליקציה של ציטי', NT_APP]);
  }
  return out({ ok: true, dup: dup });
}

// --- נגד ספאם: כל מייל יוצא גם עם גרסת טקסט רגיל, שם שולח שתואם לכתובת, בלי סמלים בנושא ועם כפתור אחד ---
const NT_FROM = 'יוסי ציטרון – ציטי';
function ntText_(html) {
  return String(html || '').replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div)>/gi, '\n').replace(/<a [^>]*href="([^"]+)"[^>]*>([^<]*)<\/a>/gi, '$2: $1')
    .replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\n{3,}/g, '\n\n').trim();
}
// שורה קטנה בסוף כל מייל: שמירת ציטי באנשי הקשר (קובץ איש קשר) כדי שהמיילים יגיעו לדואר הנכנס
const NT_SAVE = '<br><br><span style="font-size:13px;color:#666">כדי שהמיילים של ציטי תמיד יגיעו לדואר הנכנס: ' +
  '<a href="https://yossitron.github.io/yossitron/citi.vcf" style="color:#2E2A6B;font-weight:700">שמירת ציטי באנשי הקשר</a>' +
  '. ואם מייל הגיע לספאם, לוחצים בו על "זה לא ספאם".</span>';
function ntSend_(to, subject, title, body, btn) {
  if (!to || !foRate_('ntmail_day', 50, 86400) || !mailCap_()) return; // התראות: עד 50 ביום, כדי שתמיד יישאר מקום לקודי אימות
  const html = rmMail_(title, body + NT_SAVE, btn ? [btn] : []);
  try { MailApp.sendEmail({ to: to, name: NT_FROM, subject: String(subject).replace(/[^\u0000-\u2000\u0590-\u05FF\s]/g, '').trim(), htmlBody: html, body: ntText_(html) }); } catch (e) {}
}
// מייל קוד האימות (כמו חלק 14), עם גרסת טקסט וכפתור אחד
function foJoin_(p) {
  const mail = String(p.email || '').trim().toLowerCase().slice(0, 120);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) return out({ ok: false, error: 'mail' });
  const n = foTxt_(p.name, 40), f = foTxt_(p.field, 60);
  if (n.length < 2 || f.length < 2) return out({ ok: false, error: 'missing' });
  const c = CacheService.getScriptCache(), key = rmSign_('fj|' + mail).slice(0, 30);
  if (!foRate_('fjn_' + key, 3, 1800)) return out({ ok: false, error: 'limit' });
  const code = String(Math.floor(100000 + Math.random() * 900000));
  c.put('fjc_' + key, JSON.stringify({ c: code, t: 0, n, f, b: foTxt_(p.biz, 60), ph: foTxt_(p.phone, 20), m: mail, ic: foIc_(p.ic) }), 600);
  const html = rmMail_('קוד האימות שלך', 'שלום ' + rmEsc_(n) + ',<br><br>זה קוד האימות שלך באפליקציה של ציטי, קהילת פלוס מינוס:' +
    '<div style="margin:14px 0 4px;padding:14px;background:#FFF8E6;border-radius:10px;text-align:center;font-size:30px;font-weight:800;letter-spacing:6px" dir="ltr">' + code + '</div>' +
    '<br>מזינים את הקוד באפליקציה, או לוחצים על הכפתור והאימות נעשה לבד. הקוד בתוקף ל־10 דקות.<br>' +
    'קיבלת את המייל כי ביקשת להירשם לציטי. אם לא ביקשת, אפשר להתעלם ממנו.' + NT_SAVE,
    [['לאישור בלחיצה', 'https://yossitron.github.io/yossitron/index.html?app=1&vc=' + code]]);
  MailApp.sendEmail({ to: mail, name: NT_FROM, subject: 'קוד האימות שלך בציטי: ' + code, htmlBody: html, body: ntText_(html) });
  return out({ ok: true });
}

// ===== סטטוסים לבעלי עסקים =====
// בעל עסק מאומת (העסק שלו במאגר) מעלה סטטוס: טקסט ו/או תמונה. סטטוס חדש מחליף את הקודם (עד פעמיים ביום), ונמחק אחרי 7 ימים.
// עיצוב הסטטוס (גופן, גודל, צבע, מיקום, מדבקות): בונים אותו מחדש רק מהשדות המותרים, עם מספרים בטווח
function stSy_(v) {
  try {
    const o = JSON.parse(String(v || '').slice(0, 1600)); if (!o || typeof o !== 'object') return '';
    const n = (x, a, b, d) => { x = Number(x); return isFinite(x) ? Math.max(a, Math.min(b, Math.round(x * 100) / 100)) : d; };
    const r = { f: n(o.f, 0, 20, 0) | 0, z: n(o.z, .4, 3, 1), r: n(o.r, -180, 180, 0) | 0, x: n(o.x, 0, 100, 50), y: n(o.y, 0, 100, 50), c: n(o.c, 0, 10, 0) | 0, c2: n(o.c2, 0, 10, 2) | 0, v: n(o.v, 0, 2, 0) | 0, m: n(o.m, 0, 3, 0) | 0, h: n(o.h, 0, 4, 0) | 0, a: n(o.a, 0, 2, 1) | 0, p: n(o.p, 0, 12, 0) | 0, g: n(o.g, 0, 200, 0) | 0 };
    if (o.w) r.w = 1; // עוצב על ידי ציטי: מציגים קרדיט
    r.k = (Array.isArray(o.k) ? o.k : []).slice(0, 8).filter(k => Array.isArray(k)).map(k => [n(k[0], 0, 2000, 0) | 0, n(k[1], 0, 100, 50), n(k[2], 0, 100, 50), n(k[3], .3, 4, 1), n(k[4], -180, 180, 0) | 0, n(k[5], 0, 2, 0) | 0]);
    if (o.q && typeof o.q === 'object') { // שינויים ידניים: שורה שנייה, שם העסק, שלט
      const q = {};
      ['h', 's', 'n', 'b'].forEach(w => { const a = o.q[w]; if (Array.isArray(a)) q[w] = [n(a[0], -100, 100, 0), n(a[1], -100, 100, 0), n(a[2], .3, 4, 1), n(a[3], -180, 180, 0) | 0, n(a[4], 0, 10, 10) | 0, n(a[5], -1, 20, -1) | 0, n(a[6], 0, 1, 0) | 0]; });
      if (Object.keys(q).length) r.q = q;
    }
    return JSON.stringify(r);
  } catch (e) { return ''; }
}
// שורה אחת לכל משתמש, כך שהגיליון לא גדל. הרשימה נשמרת בזיכרון דקה, וכל תמונה נטענת רק כשפותחים את הסטטוס.
const ST_TAB = 'סטטוסים';
const ST_HEAD = ['מזהה', 'עסק', 'טלפון', 'תחום', 'טקסט', 'זמן', 'רקע', 'שם', 'תמונה?', 'תמונה 1', 'תמונה 2', 'העלאות היום'];
const ST_OPEN = false; // בשלב הבדיקה רק מנהל מעלה סטטוסים ורואה אותם
// חשבונות בודקים (בנוסף למנהל): טביעת SHA-256 של המייל, לא המייל עצמו (הקובץ הזה ציבורי)
const ST_TEST = ['c247e1eb368515b506c8cb5c6e9574d47d5cefce6fffbb712b5a6e705d9f9aed'];
function stHex_(t) { return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, t, Utilities.Charset.UTF_8).map(b => ((b + 256) % 256).toString(16).padStart(2, '0')).join(''); }
// ===== קישור בדיקה (test.html): מי שנכנס דרכו רואה את מה שעדיין "בקרוב" =====
// כאן רק טביעת SHA-256 של הקוד שבקישור, לא הקוד עצמו. ביטול קישור: מוחקים את השורה. till = היום האחרון.
const TST = [
  { h: '1159610d71a31b22b43b811bb4ed7586f7afbb68ad2174201682bfe95619d4b8', till: '2027-01-31' }
];
function tstOn_(h) { return TST.filter(x => x.h === h && Date.now() < Date.parse(x.till + 'T22:00:00Z'))[0] || null; }
function tstKey_(k) { k = String(k || '').trim(); return k.length < 12 || k.length > 40 ? null : tstOn_(stHex_(k)); }
// חשבון שנכנס דרך הקישור נרשם כבודק, כדי שהבדיקה תעבוד גם באפליקציה המותקנת ובמכשיר אחר
function tstUser_(u) { return u ? tstOn_(String(PropertiesService.getScriptProperties().getProperty('tst_' + u.id) || '')) : null; }
function tstAdd_(u, k) {
  const t = tstKey_(k);
  if (u && t && !tstUser_(u)) PropertiesService.getScriptProperties().setProperty('tst_' + u.id, t.h);
  return t || tstUser_(u);
}
// בקשה לאנשי מקצוע מבודק: לא נשלחת לעסקים. המייל מגיע רק לבודק עצמו, כדי שיראה איך זה נראה
function tstRq_(p, u) {
  const msg = String(p.msg || '').replace(/\r/g, '').trim().slice(0, 1500), ph = String(p.to || '').split(',').map(x => edNorm_(x)).filter((x, i, a) => x.length >= 9 && a.indexOf(x) === i).slice(0, 15);
  if (msg.length < 10 || !ph.length) return out({ ok: false, error: 'empty' });
  if (!foRate_('rqu_' + u.id, 4, 3600) || !foRate_('rqd_' + u.id, 8, 86400)) return out({ ok: false, error: 'limit' });
  const all = edAll_(), has = x => all.some(o => edNorm_(o.r[3]) === x && edMailOf_(o.r)), mailed = ph.filter(has), nomail = ph.filter(x => !has(x));
  const me = foRows_(FY_U).filter(r => String(r[0]) === u.id)[0] || [], mail = String(me[2] || '').trim();
  try {
    if (mail && MailApp.getRemainingDailyQuota() > 20) MailApp.sendEmail({ to: mail, name: 'קהילת פלוס מינוס', subject: 'בדיקה: כך בעל העסק מקבל את הבקשה שלך',
      htmlBody: rmMail_('בדיקה: בקשה חדשה מלקוח', 'זה מייל בדיקה שנשלח רק אליך. שום עסק לא קיבל את הבקשה. בזמן אמת היא הייתה נשלחת במייל ל־' + mailed.length + ' עסקים.' +
        '<div style="margin:14px 0;padding:14px;background:#F4F5FA;border-radius:12px;line-height:1.7">' + rmEsc_(msg).replace(/\*([^*\n]+)\*/g, '<b>$1</b>').replace(/\n/g, '<br>') + '</div>', []) });
  } catch (e) {}
  return out({ ok: true, test: true, mailed: mailed, nomail: nomail });
}
// משוב מבודקים: מגיע למייל של יוסי
function tstFb_(p) {
  const u = foWho_(p.token);
  if (!tstKey_(p.k) && !tstUser_(u)) return out({ ok: false, error: 'auth' });
  const cl = (x, n) => String(x || '').replace(/[\u0000-\u0009\u000b-\u001f]/g, ' ').trim().slice(0, n), x = cl(p.x, 1500), n = u ? u.n : cl(p.n, 60), ab = cl(p.ab, 40);
  if (x.length < 3) return out({ ok: false, error: 'empty' });
  if (!foRate_('tstfb', 40, 86400) || (u && !foRate_('tstfb_' + u.id, 10, 86400))) return out({ ok: false, error: 'limit' });
  MailApp.sendEmail({ to: Session.getEffectiveUser().getEmail(), subject: 'משוב מבדיקה: ' + (ab || 'כללי') + (n ? ' – ' + n : ''), body: x + '\n\nמאת: ' + (n || 'לא צוין') + '\nמכשיר: ' + cl(p.ua, 200) });
  return out({ ok: true });
}
// דירוג שיחה עם ציטי: נשמר בגיליון בלשונית נפרדת. רק הדירוג, הסיבות והמשפט הקצר. בלי שם, בלי מכשיר ובלי תוכן השיחה
function chFb_(p) {
  const cl = (x, n) => String(x || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n).replace(/^(?=[=+\-@])/, "'"), s = Number(p.s);
  if (!(s >= 1 && s <= 5) || s % 1) return out({ ok: false, error: 'empty' });
  if (!foRate_('chfb', 200, 86400)) return out({ ok: false, error: 'limit' });
  jrTab_('משוב על ציטי', ['תאריך', 'כוכבים', 'סיבות', 'משפט קצר', 'סוג השיחה']).appendRow([new Date(), s, cl(p.r, 80), cl(p.x, 140), { yo: 'ייעוץ עסקי', pm: 'אנשי מקצוע', co: 'שיתופי פעולה' }[p.m] || '']);
  return out({ ok: true });
}
// הפורום ובקשות המחיר: עד הפתיחה לכולם רק המנהל ומי שקיבל את קישור הבדיקה, גם בשרת. לפתיחה: FO_OPEN = true (ובאתר CITI_SOON, SOON)
const FO_OPEN = false;
// שימוש בפורום כבעל עסק (דיון עסקי, תחום חדש, תשובה לאחרים, פנייה פרטית): רק חשבון מאומת שהעסק שלו במאגר עם כל הפרטים.
// לקוח מאומת שואל בפורום הלקוחות ובלוח "דרושים", וממשיך בדיון שלו. כבוי עד "מאשר" של יוסי; להפעלה: true, יחד עם העיצוב הכחול
const FO_BIZ_FULL = true;
// מה חסר בשורת העסק. המייל לא נבדק כאן: בלעדיו אין התאמה בין החשבון לעסק
function bfMiss_(r) {
  const v = i => String(r[i] || '').replace(/^'/, '').trim(), m = [];
  if (!v(2)) m.push('name');
  if (!v(1) || /^תמונה/.test(v(1))) m.push('field');
  if (edNorm_(r[3]).length < 9) m.push('phone');
  if (!v(4)) m.push('services');
  if (!/אזור(ים)?:\s*[^\s·]/.test(v(6))) m.push('area');
  return m;
}
function bfOk_(u) { return stBizAll_(u).some(b => !b.miss.length); }
function bfTopic_(id) { return foRows_(FY_T).filter(r => String(r[0]) === String(id || ''))[0] || null; }
// true = חסום. חשבון לא מאומת לא מטופל כאן: הפעולות עצמן מחזירות auth
function bfStop_(p) {
  if (!/^(fpost|fsub|freq|ffield|fciti)$/.test(p.mode || '')) return false;
  const u = foWho_(p.token);
  if (!u || u.adm || (!FO_BIZ_FULL && !fqIs_(u))) return false; // לקוח בלי אימות מוגבל תמיד, גם כשהמתג כבוי
  if (p.mode === 'fpost' || p.mode === 'fciti') { const t = bfTopic_(p.topic); return !!t && String(t[7]) !== u.id && !bfOk_(u); }
  if (p.mode !== 'ffield') {
    const t = p.parent ? bfTopic_(p.parent) : null, f = String(p.parent ? (t ? t[1] : '') : p.field || '').split(' · ')[0].trim();
    if (f === 'לקוחות' || f === 'דרושים') return false;
  }
  return !bfOk_(u);
}
// דיון חדש: כמו חלק 27, ובנוסף נעילה בזמן הכתיבה ותקרה יומית למיילים ליוסי, כדי שהצפה בפורום לא תגמור את מכסת המיילים של קודי האימות
function foSub_(u, p) {
  const par = String(p.parent || ''), title = foTxt_(p.title, 80), first = foTxt_(p.text, 1500);
  if (title.length < 3) return out({ ok: false, error: 'title' });
  const lk = LockService.getScriptLock();
  try { lk.waitLock(10000); } catch (e) { return out({ ok: false, error: 'busy' }); }
  let f = '', where = '', sim = [], id = '';
  const force = p.force === '1';
  try {
    const all = foAll_().topics;
    if (par) {
      const pt = all.filter(x => x.id === par && x.k === 'main')[0];
      if (!pt) return out({ ok: false, error: 'notfound' });
      f = pt.f; where = pt.t + ' (' + foWhere_(pt.f) + ')';
    } else {
      f = foTxt_(p.field, 60);
      if (f.length < 2) return out({ ok: false, error: 'notfound' });
      where = foWhere_(f);
    }
    sim = all.filter(x => x.f === f && x.k === 'sub').map(x => ({ id: x.id, t: x.t, k: x.k, p: x.p, s: foSim_(title, x.t) }))
      .filter(x => x.s >= 0.6).sort((a, b) => b.s - a.s).slice(0, 3);
    if (sim.length && !force) return out({ ok: false, similar: sim });
    if (!foRate_('fos_' + u.id, 5, 3600)) return out({ ok: false, error: 'limit' });
    const now = new Date(); id = foId_();
    foSheet_(FY_T).appendRow([id, f, title, 'תת', par, 'פתוח', u.n + (u.b ? ' – ' + u.b : ''), u.id, now, first ? 1 : 0, now]);
    if (first) foSheet_(FY_M).appendRow([foId_(), id, u.n, u.id, u.b, first, now, 'מוצג']);
    foBust_();
  } finally { SpreadsheetApp.flush(); lk.releaseLock(); }
  const dup = force && sim.length;
  try {
    if (foRate_('fomail_day', 15, 86400)) {
      const del = ScriptApp.getService().getUrl() + '?fodel=' + encodeURIComponent(id) + '&t=' + rmSign_('fodel|' + id);
      MailApp.sendEmail({ to: foMail_(), subject: (dup ? 'דיון שדומה לקיים: ' : 'דיון חדש בפורום: ') + title,
        htmlBody: rmMail_(dup ? 'נפתח דיון דומה לקיים' : 'דיון חדש בפורום',
          '<b>' + rmEsc_(title) + '</b><br>ב: ' + rmEsc_(where) + '<br>נפתח ע"י: ' + rmEsc_(u.n) + (u.b ? ' – ' + rmEsc_(u.b) : '') +
          (first ? '<br><br>' + rmEsc_(first).replace(/\n/g, '<br>') : '') +
          (dup ? '<br><br><b>ציטי הציע דיונים דומים, ונבחר לפתוח בכל זאת:</b><br>' + sim.map(x => '• ' + rmEsc_(x.t)).join('<br>') : '') +
          '<br><br><span style="color:#666;font-size:13px">נשלחים עד 15 מיילים כאלה ביום. את כל הדיונים רואים בפורום.</span>',
          [['פתיחת הדיון', FO_SITE + '#fo-t-' + encodeURIComponent(id)], ['מחיקת הדיון', del]]) });
    }
  } catch (e) {}
  return out({ ok: true, id });
}

// ===== לקוח שואל בלי אימות: רק שם. מזהה שמתחיל ב־q_, בלי מייל, בלי שם עסק ובלי תג אימות =====
const FQ_OK = /^(fquick|fsub|fpost|fciti|fme|fedit|fundo|fmydel|fment|fwseen|fhide|fjoin|fver|fgoogle)$/;
function fqIs_(u) { return !!u && /^q_/.test(String(u.id)); }
function fqNew_(p) {
  if (p.website) return out({ ok: true });
  const n = foTxt_(p.name, 40).replace(/\s+/g, ' ');
  if (n.length < 2) return out({ ok: false, error: 'missing' });
  if (/ציטי|מנהל|הנהלת|פלוס מינוס|citi|admin|https?:|www\.|\d{7}/i.test(n)) return out({ ok: false, error: 'name' });
  if (!foRate_('fqk_h', 30, 3600) || !foRate_('fqk_d', 120, 86400)) return out({ ok: false, error: 'limit' }); // לכל האתר יחד, נגד הצפה
  const tok = Utilities.getUuid() + Utilities.getUuid().slice(0, 8), id = 'q_' + foId_();
  foSheet_(FY_U).appendRow([id, n, '', 'לקוחות', '', '', new Date(), 's' + rmSign_('fo|' + tok), '']);
  foBust_();
  return out({ ok: true, token: tok, id: id, n: n });
}
// מזהה טלפון, מייל או כתובת אתר בכל צורת כתיבה (נקודות, סוגריים, +972, ספרות רחבות). תאריכים ומחירים עוברים
function fqLink_(x) {
  let t = String(x || ''); try { t = t.normalize('NFKC'); } catch (e) {}
  t = t.replace(/[\u200B-\u200F\u202A-\u202E\u2060\uFEFF]/g, '').replace(/[־‐‑‒–—−]/g, '-');
  if (/https?:|www\s*\.|[^\s@]+\s*@\s*[^\s@]+\s*\.\s*[a-z]{2,}/i.test(t)) return true;
  if (/[a-z0-9-](?:\s?\.\s?(?:co\.il|org\.il|net\.il|com|net|org)|\.(?:il|io|me|ly|gg|tv|info|biz|shop|store|site|online|app|link|page|xyz|club|live|dev|gl|to))(?![a-z0-9])/i.test(t)) return true;
  t = t.replace(/(^|[^\d.\/-])\d{1,2}([.\/-])\d{1,2}\2\d{2,4}(?![\d.\/-]*\d)/g, '$1 ; ');
  return /(?:^|[^\d])(?:\+?\s?972|0)(?:[\s().+-]{0,3}\d){8,10}(?!\d)/.test(t) || /(?:^|[^\d])1[\s-]?[5789]00(?:[\s().-]{0,3}\d){6}(?!\d)/.test(t);
}
// פעולה של לקוח בלי אימות: true/שם שגיאה = חסום
function fqStop_(p) {
  if (!p.token || /^(fquick|fver|fgoogle|fjoin)$/.test(p.mode || '')) return '';
  const u = foWho_(p.token);
  // טלפון או קישור: אסור לכל לקוח, גם מאומת. עסק מאומת עם פרטים מלאים ומנהל יכולים
  if (u && !u.adm && /^(fsub|fpost|fedit)$/.test(p.mode || '') && fqLink_(String(p.title || '') + ' \n ' + String(p.text || '')) && (fqIs_(u) || !bfOk_(u))) return 'links';
  if (!fqIs_(u)) return '';
  if (!FQ_OK.test(p.mode || '')) return 'auth';
  return '';
}
// לקוח שאימת אחר כך במייל: השאלות שלו עוברות לחשבון המאומת
function fqMove_(old, id) {
  const u = foWho_(old);
  if (!fqIs_(u) || !id || id === u.id) return;
  const lk = LockService.getScriptLock(); lk.waitLock(15000);
  try {
  [[FY_T, 7], [FY_M, 3]].forEach(x => { const sh = foSheet_(x[0]); foRows_(x[0]).forEach((r, i) => { if (String(r[x[1]]) === u.id) sh.getRange(i + 2, x[1] + 1).setValue(id); }); });
  const i = foRows_(FY_U).findIndex(r => String(r[0]) === u.id);
  if (i >= 0) foSheet_(FY_U).getRange(i + 2, 8).setValue('הוחלף');
  } finally { SpreadsheetApp.flush(); lk.releaseLock(); }
  try { CacheService.getScriptCache().put('fokick_' + u.id, '1', 21600); } catch (e) {}
  foBust_();
}
const FO_SHUT = /^(fpost|fsub|freq|fciti|fedit|fundo|frq|fquick)$/;
function preOk_(p) { if (tstKey_(p.k)) return true; const u = p.token ? foWho_(p.token) : null; return !!u && (u.adm || !!tstUser_(u)); }
function stCan_(u) {
  if (!u) return false;
  if (ST_OPEN || u.adm || tstUser_(u)) return true;
  const r = foRows_(FY_U).filter(x => String(x[0]) === u.id)[0] || [], m = String(r[2] || '').trim().toLowerCase();
  return !!m && ST_TEST.indexOf(stHex_(m)) >= 0;
}
const ST_DAYS = 7; // אחרי 7 ימים הסטטוס יורד מהרשימה
const ST_PER_DAY = 1; // כמה סטטוסים ביום לכל עסק (לפי הטלפון של העסק, מכל החשבונות יחד). מנהל בלי מגבלה
const ST_BIZ = 3; // כמה עסקים של אותו חשבון יכולים להחזיק סטטוס פעיל בבת אחת
// התראה ליוסי על חשד לעקיפת המגבלה (כמה פרופילים לאותו עסק, או חשבון עם הרבה עסקים). פעם אחת לשבוע לכל מקרה
function stAlert_(key, title, lines) {
  try {
    const P = PropertiesService.getScriptProperties(), k = 'sta_' + key.slice(0, 80), last = Number(P.getProperty(k) || 0);
    if (Date.now() - last < 7 * 864e5) return;
    P.setProperty(k, String(Date.now()));
    MailApp.sendEmail({ to: Session.getEffectiveUser().getEmail(), subject: 'ציטי – חשד לעקיפת מגבלת הסטטוסים: ' + title, body: lines.join('\n') });
  } catch (e) {}
}
const ST_MAX = 3, ST_MAX_ADM = 10; // כמה סטטוסים פעילים לעסק בבת אחת. חדש מעבר לזה מוריד את הישן ביותר
// מזהה סטטוס: מזהה המשתמש~זמן. שורות ישנות: רק מזהה המשתמש
function stUid_(id) { return String(id).split('~')[0]; }
// מפתח היום לפי שעון ישראל, וכמה זמן נשאר עד חצות
function stDay_() { return Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'); }
function stNext_() { const t = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'H:m:s').split(':').map(Number); return Date.now() + (86400 - t[0] * 3600 - t[1] * 60 - t[2]) * 1000; }
function stSheet_() {
  const ss = SS_();
  let s = ss.getSheetByName(ST_TAB);
  if (!s) { s = ss.insertSheet(ST_TAB); s.getRange(1, 1, 1, ST_HEAD.length).setValues([ST_HEAD]).setFontWeight('bold'); s.setFrozenRows(1); }
  else if (!s.getRange(1, ST_HEAD.length).getValue()) s.getRange(1, ST_HEAD.length).setValue(ST_HEAD[ST_HEAD.length - 1]).setFontWeight('bold');
  return s;
}
function stIds_(s) { const l = s.getLastRow(); return l < 2 ? [] : s.getRange(2, 1, l - 1, 1).getValues().map(r => String(r[0])); }
// כל העסקים במאגר עם המייל של החשבון (לבעל עסק יכולים להיות כמה עסקים על אותו מייל)
function stBizAll_(u) {
  if (!u) return [];
  const me = foRows_(FY_U).filter(r => String(r[0]) === u.id)[0] || [], mail = String(me[2] || '').trim().toLowerCase();
  if (!mail) return [];
  return edAll_().filter(x => edMailOf_(x.r) === mail).map(o => ({ n: String(o.r[2] || ''), ph: edNorm_(o.r[3]), f: String(o.r[1] || ''), miss: bfMiss_(o.r) }));
}
// העסק שממנו עולה הסטטוס: זה שנבחר (ph), ואם לא נבחר: הראשון
function stBiz_(u, ph) {
  const all = stBizAll_(u), want = ph ? edNorm_(ph) : '';
  return (want && all.filter(b => b.ph === want)[0]) || all[0] || null;
}
function stBust_(id) { try { CacheService.getScriptCache().removeAll(['st_list', 'sti_' + id]); } catch (e) {} }
function stList_() {
  const c = CacheService.getScriptCache(), hit = c.get('st_list');
  if (hit) return ContentService.createTextOutput(hit).setMimeType(ContentService.MimeType.JSON);
  // כל סטטוס מוצג 7 ימים. לעסק יכולים להיות כמה סטטוסים (שורה לכל סטטוס)
  const s = stSheet_(), l = s.getLastRow(), min = Date.now() - ST_DAYS * 864e5;
  const L = (l < 2 ? [] : s.getRange(2, 1, l - 1, 10).getValues()).map(r => ({
    id: String(r[0]), u: stUid_(r[0]), n: String(r[1]), ph: String(r[2]), f: String(r[3]), t: String(r[4]), at: new Date(r[5]).getTime() || 0, bg: parseInt(String(r[6]), 10) || 0, sy: String(r[6]).split('|')[1] || '', by: String(r[7]), im: Number(r[8]) === 1, vk: Number(r[8]) === 2 ? String(r[9]).replace(/^v:/, '') : ''
  })).filter(x => x.u && x.at > min).sort((a, b) => b.at - a.at);
  const j = JSON.stringify({ ok: true, st: L });
  try { c.put('st_list', j, 60); } catch (e) {}
  return ContentService.createTextOutput(j).setMimeType(ContentService.MimeType.JSON);
}
function stImg_(id) {
  id = String(id || '').slice(0, 40);
  const c = CacheService.getScriptCache(), k = 'sti_' + id, hit = c.get(k);
  if (hit != null) return out({ ok: true, img: hit });
  const s = stSheet_(), i = stIds_(s).indexOf(id);
  if (i < 0) return out({ ok: false, error: 'notfound' });
  const v = s.getRange(i + 2, 10, 1, 2).getValues()[0], img = v.map(x => String(x || '').replace(/^b:/, '')).join('');
  try { c.put(k, img, 21600); } catch (e) {}
  return out({ ok: true, img: img });
}
function stPut_(p) {
  const u = foWho_(p.token);
  if (!u) return out({ ok: false, error: 'auth' });
  if (!stCan_(u)) return out({ ok: false, error: 'nobiz' });
  const bizN = stBizAll_(u).length;
  if (bizN > ST_BIZ && !u.adm) stAlert_('many_' + u.id, (u.n || '') + ' – ' + bizN + ' עסקים על חשבון אחד', ['לחשבון אחד רשומים ' + bizN + ' עסקים במאגר (לפי המייל).', 'החשבון: ' + (u.n || '') + ' · ' + u.id, 'העסקים: ' + stBizAll_(u).map(x => x.n + ' (' + x.ph + ')').join(', ')]);
  let b = stBiz_(u, p.ph);
  // נבחר עסק (טלפון) שלא רשום עם המייל של החשבון: לא מעלים בשקט בשם עסק אחר
  const want = p.ph ? edNorm_(p.ph) : '';
  if (want && b && b.ph !== want) {
    if (u.adm) b = { n: foTxt_(p.pn || u.b || u.n || '', 80), ph: want, f: foTxt_(p.pf || '', 60) }; // מנהל: בשם העסק של הפרופיל הפתוח
    else if (stBizAll_(u).length > 1) return out({ ok: false, error: 'pick' }); // כמה עסקים: שיבחר מהרשימה
  }
  if (!b) { if (!u.adm) return out({ ok: false, error: 'nobiz' }); b = { n: String(u.b || u.n || ''), ph: '', f: '' }; }
  const t = foTxt_(p.t, 220), vid = String(p.vid || '');
  let img = vid ? '' : String(p.img || '');
  // סרטון: המפתח באחסון של Cloudflare. השרת של ציטי יוצר אותו עם מזהה המשתמש, כך שאי אפשר להשתמש בסרטון של מישהו אחר
  if (vid && (!/^[A-Za-z0-9_-]{1,40}~[a-z0-9]{6,24}\.(mp4|webm|mov)$/.test(vid) || vid.split('~')[0] !== String(u.id).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40))) return out({ ok: false, error: 'vid' });
  if (img && (!/^data:image\/(jpeg|webp|png);base64,[A-Za-z0-9+\/=]+$/.test(img) || img.length > 98000)) return out({ ok: false, error: 'img' });
  const sy = stSy_(p.sy);
  if (!t && !img && !vid && !(sy && JSON.parse(sy).k.length)) return out({ ok: false, error: 'empty' });
  if (!u.adm && !foRate_('stput_' + u.id, 6, 3600)) return out({ ok: false, error: 'limit' }); // מנהל: בלי הגבלה
  const bg = Math.max(0, Math.min(99, parseInt(p.bg, 10) || 0));
  const lock = LockService.getScriptLock();
  try { lock.waitLock(10000); } catch (e) { return out({ ok: false, error: 'busy' }); }
  try {
    const s = stSheet_(), l = s.getLastRow(), day = stDay_(), min = Date.now() - ST_DAYS * 864e5;
    // הסטטוסים של העסק הזה: כמה הועלו היום (לפי שעון ישראל), ומה כבר פג
    const all = (l < 2 ? [] : s.getRange(2, 1, l - 1, 12).getValues()).map((v, k) => ({ row: k + 2, id: String(v[0]), u: stUid_(v[0]), n: String(v[1]), ph: edNorm_(v[2]), f: String(v[3]), by: String(v[7]), at: new Date(v[5]).getTime() || 0, d: String(v[11] || '').split(':')[0] }));
    const bph = edNorm_(b.ph), sameBiz = x => bph ? x.ph === bph : x.u === u.id;
    // הסטטוסים שלי של העסק הזה (למחיקת ישנים), וכל הסטטוסים של העסק הזה מכל החשבונות (למגבלה היומית)
    const mine = all.filter(x => x.u === u.id && sameBiz(x)), biz = all.filter(sameBiz);
    const today = biz.filter(x => x.d === day && x.at > min).length;
    const others = bph ? biz.filter(x => x.u !== u.id && x.at > min) : [];
    if (others.length) stAlert_('dup_' + bph, foTxt_(b.n, 60), ['עסק שמעלה סטטוסים מכמה חשבונות שונים.', 'העסק: ' + b.n + ' (' + bph + ')', 'החשבון שמעלה עכשיו: ' + (u.n || '') + ' · ' + u.id, 'חשבונות אחרים שהעלו לאותו עסק בשבוע האחרון: ' + others.map(x => (x.by || '') + ' · ' + x.u).filter((v, i, A) => A.indexOf(v) === i).join(', ')]);
    if (today >= ST_PER_DAY && !u.adm) return out({ ok: false, error: 'day', next: stNext_(), max: ST_PER_DAY });
    // עד 3 עסקים של אותו חשבון עם סטטוס פעיל
    const act = all.filter(x => x.u === u.id && x.at > min).map(x => x.ph).filter((v, i, A) => A.indexOf(v) === i);
    if (!u.adm && act.indexOf(bph) < 0 && act.length >= ST_BIZ) {
      stAlert_('biz_' + u.id, (u.n || '') + ' – יותר מ־' + ST_BIZ + ' עסקים', ['חשבון שניסה להעלות סטטוס לעסק רביעי בזמן ששלושה עסקים שלו כבר עם סטטוס פעיל.', 'החשבון: ' + (u.n || '') + ' · ' + u.id, 'העסק החדש: ' + b.n + ' (' + bph + ')', 'העסקים הפעילים: ' + act.map(p => (all.filter(x => x.ph === p)[0] || {}).n + ' (' + p + ')').join(', ')]);
      return out({ ok: false, error: 'biz', max: ST_BIZ });
    }
    // אותו חשבון, עסק אחר באותו תחום שכבר עם סטטוס השבוע: ייתכן שזה אותו עסק בכמה פרופילים
    const twin = bph && b.f ? all.filter(x => x.u === u.id && x.at > min && x.ph !== bph && x.f === String(b.f)) : [];
    if (twin.length) stAlert_('twin_' + u.id + '_' + bph, foTxt_(b.n, 60), ['חשבון אחד שמעלה סטטוסים לכמה עסקים באותו תחום. ייתכן שזה אותו עסק בכמה פרופילים כדי להעלות יותר סטטוסים.', 'החשבון: ' + (u.n || '') + ' · ' + u.id, 'התחום: ' + b.f, 'העסק עכשיו: ' + b.n + ' (' + bph + ')', 'עסקים נוספים באותו תחום: ' + twin.map(x => x.n + ' (' + x.ph + ')').filter((v, i, A) => A.indexOf(v) === i).join(', ')]);
    // מוחקים מה שפג, ואם יש יותר מדי פעילים: את הישנים ביותר
    const live = mine.filter(x => x.at > min).sort((a, b) => b.at - a.at), max = u.adm ? ST_MAX_ADM : ST_MAX;
    const gone = mine.filter(x => x.at <= min).concat(live.slice(max - 1)).sort((a, b) => b.row - a.row);
    gone.forEach(x => { s.deleteRow(x.row); stBust_(x.id); });
    // התמונה מתחלקת לשני תאים (מגבלת תא בגיליון), עם תחילית קבועה כדי שהגיליון לא יפרש אותה כנוסחה
    const id = u.id + '~' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
    const row = [id, foTxt_(b.n, 80), b.ph, foTxt_(b.f, 60), t, new Date(), sy ? bg + '|' + sy : bg, foTxt_(u.n, 40), vid ? 2 : img ? 1 : 0, vid ? 'v:' + vid : img ? 'b:' + img.slice(0, 49000) : '', img.length > 49000 ? 'b:' + img.slice(49000) : '', day + ':' + (today + 1)];
    s.appendRow(row);
  } finally { lock.releaseLock(); }
  stBust_(u.id);
  return out({ ok: true });
}
function stDel_(p) {
  const u = foWho_(p.token);
  if (!u) return out({ ok: false, error: 'auth' });
  // מוחקים סטטוס אחד (p.s). רק של עצמך, או כל סטטוס אם מנהל
  const s = stSheet_(), ids = stIds_(s);
  let id = String(p.s || '');
  if (!id) id = p.u && u.adm ? String(p.u) : u.id; // בקשה ישנה: לפי משתמש
  if (stUid_(id) !== u.id && !u.adm) return out({ ok: false, error: 'auth' });
  for (let k = ids.length - 1; k >= 0; k--) if (ids[k] === id || (!p.s && stUid_(ids[k]) === stUid_(id))) { s.deleteRow(k + 2); stBust_(ids[k]); }
  stBust_(id);
  return out({ ok: true });
}
// בקשות מלקוחות, הדף האישי: ליד כל בקשה נשמר למי היא נשלחה, וכל בעל עסק רואה רק את מה שנשלח לעסקים שלו (לפי המייל שאומת)
const RQ_L = 'בקשות לאנשי מקצוע';
function rqTo_(p) {
  const u = foWho_(p.token), s = SS_().getSheetByName(RQ_L);
  if (!u || !s) return;
  const last = s.getLastRow(), to = String(p.to || '').split(',').map(x => edNorm_(x)).filter((x, i, a) => x.length >= 9 && a.indexOf(x) === i).slice(0, 15);
  if (last < 2) return;
  if (!String(s.getRange(1, 7).getValue())) s.getRange(1, 7, 1, 3).setValues([['נשלח אל', 'טלפון השולח', 'נושא']]);
  for (let n = last; n >= 2 && n > last - 6; n--) {
    const r = s.getRange(n, 1, 1, 7).getValues()[0];
    if (String(r[2]) !== u.id || String(r[6])) continue;
    const c = s.getRange(n, 7, 1, 3); c.setNumberFormat('@');
    c.setValues([[to.join(','), edNorm_(p.phone), rmClean_(String(p.need || '').trim().slice(0, 120))]]);
    return;
  }
}
function rqMine_(p) {
  const u = foWho_(p.token);
  if (!u) return out({ ok: false, error: 'auth' });
  const B = stBizAll_(u).filter(b => b.ph.length >= 9), s = SS_().getSheetByName(RQ_L), L = [];
  if (B.length && s && s.getLastRow() > 1) {
    const last = s.getLastRow(), from = Math.max(2, last - 399), R = s.getRange(from, 1, last - from + 1, 9).getValues(), US = foRows_(FY_U);
    for (let i = R.length - 1; i >= 0 && L.length < 50; i--) {
      const r = R[i], to = String(r[6] || '').split(',').map(x => edNorm_(x)), mine = B.filter(b => to.indexOf(b.ph) >= 0), at = new Date(r[0]).getTime();
      if (!mine.length || !(at > Date.now() - 90 * 864e5)) continue;
      const me = US.filter(x => String(x[0]) === String(r[2]))[0] || [], ph = edNorm_(r[7] || me[5] || '');
      L.push({ id: at.toString(36) + '-' + (from + i), at: at, n: String(r[1] || '').replace(/^'/, ''), need: String(r[8] || '').replace(/^'/, ''), msg: String(r[3] || '').replace(/^'/, ''), biz: mine.map(b => b.n).join(', '), wa: ph.length >= 9 ? '972' + ph.replace(/^0/, '') : '', m: String(me[2] || '').trim() });
    }
  }
  return out({ ok: true, rq: L, biz: B.map(b => b.n) });
}
// מחברים את הסטטוסים לשרת הקיים בלי לגעת בו: בקשה של סטטוס מטופלת כאן, כל השאר ממשיך כרגיל
var __foA0;
if (!__foA0) {
  __foA0 = foAll_;
  // רשימת האנשים בפורום היא של בעלי עסקים. שמות של לקוחות לא נשלחים לאף אחד
  foAll_ = function () { const o = __foA0(); if (o && o.members) delete o.members['לקוחות']; return o; };
}
var __stG0, __stP0;
if (!__stG0) {
  __stG0 = doGet; __stP0 = doPost;
  doGet = function (e) {
    const p = (e && e.parameter) || {};
    if (p.stb) { try { const u = foWho_(p.token); return out(u ? { ok: true, b: stBizAll_(u).map(x => ({ n: x.n, ph: x.ph, miss: x.miss })) } : { ok: false, error: 'auth' }); } catch (x) { return out({ ok: false, error: 'srv' }); } }
    if (p.tst) { try { const u = p.token ? foWho_(p.token) : null, t = tstAdd_(u, p.k); return out({ ok: true, test: !!t, till: t ? t.till : '', u: !!u }); } catch (x) { return out({ ok: false, error: 'srv' }); } }
    if (p.stc) { try { const u = foWho_(p.token), can = stCan_(u); return out({ ok: true, can: can, u: can ? String(u.id).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40) : '' }); } catch (x) { return out({ ok: false, error: 'srv' }); } }
    if ((p.forum || p.ft) && !FO_OPEN && !preOk_(p)) return out(p.ft ? { ok: false, error: 'closed' } : { ok: true, topics: [], members: {}, ics: {}, pp: {} });
    if ((p.st || p.sti) && !ST_OPEN) { const u = p.token ? foWho_(p.token) : null; if (!tstKey_(p.k) && !stCan_(u)) return out(p.sti ? { ok: false, error: 'closed' } : { ok: true, st: [] }); }
    if (p.st || p.sti) { try { return p.sti ? stImg_(p.sti) : stList_(); } catch (x) { return out({ ok: false, error: 'srv' }); } }
    return __stG0(e);
  };
  doPost = function (e) {
    const p = (e && e.parameter) || {};
    if (!FO_OPEN && FO_SHUT.test(p.mode || '') && !preOk_(p)) return out({ ok: false, error: 'closed' });
    try {
      const q = fqStop_(p); if (q) return out({ ok: false, error: q });
      if (bfStop_(p)) return out({ ok: false, error: 'bizfull' });
      if (p.mode === 'fquick') return fqNew_(p);
    } catch (x) { return out({ ok: false, error: 'srv' }); }
    if (p.oq && /^(fver|fgoogle)$/.test(p.mode || '')) { const r = __stP0(e); try { const j = JSON.parse(r.getContent()); if (j.ok && j.id) fqMove_(p.oq, j.id); } catch (x) {} return r; }
    if (p.mode === 'chfb') { try { return chFb_(p); } catch (x) { return out({ ok: false, error: 'srv' }); } }
    if (p.mode === 'tstfb') { try { return tstFb_(p); } catch (x) { return out({ ok: false, error: 'srv' }); } }
    if (p.mode === 'frq' && !p.website) { try { const u = foWho_(p.token); if (u && !u.adm && (tstKey_(p.k) || tstUser_(u))) return tstRq_(p, u); } catch (x) { return out({ ok: false, error: 'srv' }); } }
    if (p.mode === 'myrq') { try { return rqMine_(p); } catch (x) { return out({ ok: false, error: 'srv' }); } }
    if (p.mode === 'frq' && !p.website) { const r = __stP0(e); try { if (JSON.parse(r.getContent()).ok) rqTo_(p); } catch (x) {} return r; }
    if (p.k && p.mode === 'stput') { try { tstAdd_(foWho_(p.token), p.k); } catch (x) {} }
    if (p.mode === 'stput' || p.mode === 'stdel') { try { return p.mode === 'stput' ? stPut_(p) : stDel_(p); } catch (x) { return out({ ok: false, error: 'srv' }); } }
    return __stP0(e);
  };
}

// ===== כפילויות בהצטרפות למאגר: לא רק לפי טלפון, גם לפי מייל ולפי שם עסק דומה =====
// טלפון או מייל שכבר במאגר: חוסמים ומפנים לעדכון פרטים. שם דומה: שואלים את הנרשם (nodup=1 = "זה עסק אחר").
function jdNorm_(x) {
  return String(x || '').toLowerCase().replace(/בע["״']?מ/g, ' ').replace(/[^\u05D0-\u05EAa-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}
// השם בלי התיאור שאחרי המקף, למשל "יוסי ציטרון – יזמות ותקשורת" ← "יוסי ציטרון"
function jdBase_(x) { return jdNorm_(String(x || '').split(/\s[–—\-|]\s|\s·\s/)[0]); }
function jdSim_(a, b) {
  // "מאפיית הלחם" = "מאפיית לחם"
  const nh = t => jdNorm_(t).replace(/(^| )ה(?=[א-ת]{3})/g, '$1'), x = nh(a), y = nh(b);
  if (x.length < 3 || y.length < 3) return false;
  if (x === y) return true;
  const bx = jdBase_(a), by = jdBase_(b);
  if (bx.length >= 5 && bx === by) return true;
  const s = x.length < y.length ? x : y, l = s === x ? y : x;
  if (s.length >= 6 && l.indexOf(s) >= 0 && s.length / l.length >= 0.6) return true;
  // דמיון אותיות (זוגות אותיות צמודות), לתפוס שגיאות הקלדה קטנות
  const bg = t => { t = t.replace(/\s/g, ''); const o = {}; for (let i = 0; i < t.length - 1; i++) { const k = t.substr(i, 2); o[k] = (o[k] || 0) + 1; } return o; };
  const A = bg(x), B = bg(y); let n = 0, na = 0, nb = 0;
  for (const k in A) { na += A[k]; if (B[k]) n += Math.min(A[k], B[k]); }
  for (const k in B) nb += B[k];
  return Math.min(x.length, y.length) >= 5 && na && nb && (2 * n) / (na + nb) >= 0.85;
}
function jdCheck_(p) {
  const all = edAll_().filter(o => { const n = String(o.r[2] || ''); return n.trim() && !/^[▸⬇]/.test(n) && !/^⬇/.test(String(o.r[1] || '')) && !/^לא ידוע/.test(n); });
  const ph = edNorm_(p.phone);
  // הטלפון כבר רשום: שואלים אם זה עדכון או עסק נוסף של אותו בעל עסק (p.same). שם זהה לגמרי = אותו עסק
  const sm = ph.length >= 9 ? all.filter(o => edNorm_(o.r[3]) === ph) : [];
  if (sm.length) {
    const tw = sm.find(o => jdNorm_(o.r[2]) === jdNorm_(p.name));
    if (!p.same || tw) return { by: 'phone', twin: !!tw, names: sm.slice(0, 5).map(o => String(o.r[2]).slice(0, 80)) };
    return null;
  }
  const m = String(p.email || '').trim().toLowerCase();
  // עסק נוסף על אותו מייל מותר (p.extra), ויוסי מקבל מייל עם השוואה לעסקים הקיימים
  if (edMailRe_.test(m) && !p.extra && all.some(o => edMailOf_(o.r) === m)) return { by: 'mail' };
  if (!p.nodup) {
    const o = all.find(o => jdSim_(p.name, o.r[2]));
    if (o) return { by: 'name', name: String(o.r[2]).slice(0, 80), q: edNorm_(o.r[3]).length >= 9 ? edNorm_(o.r[3]) : '' };
  }
  return null;
}
// עסק נוסף על מייל שכבר רשום: משווים לעסקים הקיימים ושולחים ליוסי הערכה – אותו עסק בפרופיל נוסף, או עסק אחר באמת
function jxWords_(t) { return String(t || '').toLowerCase().replace(/[^\u0590-\u05FFa-z0-9\s]/g, ' ').split(/\s+/).filter(w => w.length > 2); }
function jxDice_(a, b) {
  const bg = t => { t = String(t || '').replace(/[^\u0590-\u05FFA-Za-z0-9]/g, ''); const o = {}; for (let i = 0; i < t.length - 1; i++) { const k = t.substr(i, 2); o[k] = (o[k] || 0) + 1; } return o; };
  const A = bg(a), B = bg(b); let n = 0, na = 0, nb = 0;
  for (const k in A) { na += A[k]; if (B[k]) n += Math.min(A[k], B[k]); }
  for (const k in B) nb += B[k];
  return na && nb ? (2 * n) / (na + nb) : 0;
}
function jxOver_(a, b) { const A = jxWords_(a), B = jxWords_(b); if (!A.length || !B.length) return 0; const n = A.filter(w => B.indexOf(w) >= 0).length; return n / Math.min(A.length, B.length); }
function jxAlert_(p, old) {
  const rows = old.map(o => {
    const r = o.r, nm = jxDice_(p.name, r[2]), fd = String(p.field || '').trim() && String(p.field).trim() === String(r[1] || '').trim(), sv = jxOver_(String(p.services || '') + ' ' + String(p.audience || ''), String(r[4] || '') + ' ' + String(r[5] || ''));
    const same = nm >= 0.6 || (fd && sv >= 0.4), mid = !same && (fd || sv >= 0.3);
    return { same: same, mid: mid, t: '• ' + String(r[2]) + ' (' + edNorm_(r[3]) + ') · ' + String(r[1] || '') + '\n  דמיון בשם: ' + Math.round(nm * 100) + '% · ' + (fd ? 'אותו תחום' : 'תחום אחר') + ' · חפיפה בשירותים: ' + Math.round(sv * 100) + '%' };
  });
  const v = rows.some(x => x.same) ? 'נראה כמו אותו עסק – כנראה פרופיל נוסף רק כדי לקבל עוד (למשל עוד סטטוסים)'
    : rows.some(x => x.mid) ? 'דומה חלקית (אותו תחום או שירותים דומים) – כדאי לבדוק'
    : 'נראה עסק שונה לגמרי';
  try {
    MailApp.sendEmail({ to: Session.getEffectiveUser().getEmail(), subject: 'ציטי – עסק נוסף של בעל עסק קיים: ' + String(p.name).slice(0, 60) + ' · ' + (rows.some(x => x.same) ? 'חשד לכפילות' : rows.some(x => x.mid) ? 'לבדוק' : 'עסק שונה'),
      body: ['נרשם עסק נוסף עם טלפון או מייל שכבר רשומים במאגר.', '', 'הערכה: ' + v, '', 'העסק החדש:', '• ' + String(p.name) + ' (' + edNorm_(p.phone) + ') · ' + String(p.field || ''), '  שירותים: ' + String(p.services || '').slice(0, 200), '', 'העסקים שכבר רשומים עם אותו טלפון או מייל:'].concat(rows.map(x => x.t)).join('\n') });
  } catch (x) {}
}
var __jdP0;
if (!__jdP0) {
  __jdP0 = doPost;
  doPost = function (e) {
    const p = (e && e.parameter) || {};
    if (p.name) SF_TG = String(p.name); // כמה עסקים על אותו טלפון: לאיזו שורה שומרים מייל, מיקום ופרטים
    if (!p.mode && !p.website && p.name && p.phone) {
      try { const d = jdCheck_(p); if (d) return out(Object.assign({ ok: false, exists: true }, d)); } catch (x) {}
      if (p.extra || p.same) {
        let old = [];
        try { const m = String(p.email || '').trim().toLowerCase(); const mok = edMailRe_.test(m), ph = edNorm_(p.phone); old = edAll_().filter(o => jrOk_(o) && ((mok && edMailOf_(o.r) === m) || (ph.length >= 9 && edNorm_(o.r[3]) === ph))); } catch (x) {}
        const res = __jdP0(e);
        try { if (old.length && JSON.parse(res.getContent()).ok) jxAlert_(p, old); } catch (x) {}
        return res;
      }
    }
    return __jdP0(e);
  };
}

// ===== רישום כפול / הסרה מהמאגר: בקשה של בעל עסק מאומת, ורק יוסי מאשר בקישור חתום =====
const JR_TAB = 'בקשות הסרה ואיחוד', JR_OUT = 'הוסרו מהמאגר';
function jrTab_(n, head) {
  const ss = SS_(); let t = ss.getSheetByName(n);
  if (!t) { t = ss.insertSheet(n); t.appendRow(head); t.setFrozenRows(1); }
  return t;
}
function jrOk_(o) { const n = String(o.r[2] || ''); return n.trim() && !/^[▸⬇]/.test(n) && !/^⬇/.test(String(o.r[1] || '')); }
function jrMain_(name, ph) { return edAll_().find(o => edNorm_(o.r[3]) === ph && String(o.r[2]).trim() === String(name).trim()) || null; }
function jrDup_(main, q) {
  const all = edAll_().filter(o => o.row !== main.row && jrOk_(o)), mp = edNorm_(main.r[3]);
  q = String(q || '').trim();
  const qp = edNorm_(q), qn = jdNorm_(q);
  if (qp.length >= 9 && q.replace(/\D/g, '').length >= 9) { const o = all.find(o => edNorm_(o.r[3]) === qp); if (o) return o; }
  if (qn.length >= 2) {
    const o = all.find(o => jdNorm_(o.r[2]) === qn) || all.find(o => jdSim_(q, o.r[2])) || all.find(o => { const n = jdNorm_(o.r[2]); return n.indexOf(qn) >= 0 || (n.length >= 3 && qn.indexOf(n) >= 0); });
    if (o) return o;
  }
  // בלי שם: רק שם דומה. אותו טלפון לבד יכול להיות עסק נוסף אמיתי של אותו בעל עסק, ולא כפילות
  if (!q) return all.find(o => mp.length >= 9 && edNorm_(o.r[3]) === mp && jdSim_(main.r[2], o.r[2])) || all.find(o => jdSim_(main.r[2], o.r[2])) || null;
  return null;
}
function jrReq_(p) {
  const id = edTokenOk_(p.token);
  if (!id) return out({ ok: false, error: 'auth' });
  const main = edFind_(id);
  if (!main) return out({ ok: false, error: 'notfound' });
  if (!foRate_('jrq_' + id, 5, 86400)) return out({ ok: false, error: 'limit' });
  const kind = p.kind === 'dup' ? 'dup' : 'rm', note = String(p.note || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 300);
  let dup = null;
  if (kind === 'dup') { dup = jrDup_(main, p.other); if (!dup) return out({ ok: false, error: 'nodup' }); }
  const lk = LockService.getScriptLock(); lk.waitLock(20000);
  let nr;
  try {
    const t = jrTab_(JR_TAB, ['תאריך', 'סוג', 'שם העסק', 'טלפון', 'שם הרישום הכפול', 'טלפון הרישום הכפול', 'הערה', 'סטטוס']);
    t.appendRow([new Date(), kind === 'dup' ? 'רישום כפול' : 'הסרה מהמאגר', String(main.r[2]), "'" + String(main.r[3]), dup ? String(dup.r[2]) : '', dup && String(dup.r[3]).trim() ? "'" + String(dup.r[3]) : '', note, 'ממתין']);
    nr = t.getLastRow();
  } finally { lk.releaseLock(); }
  const base = ScriptApp.getService().getUrl(), sg = rmSign_('jr|' + nr + '|' + edNorm_(main.r[3]));
  const row = (k, v) => v ? '<div><b>' + k + ':</b> ' + rmEsc_(v) + '</div>' : '';
  const body = (kind === 'dup' ? '<p>בעל העסק אימת את עצמו במייל וביקש לאחד רישום כפול.</p>' + row('הרישום שנשאר', main.r[2]) + row('טלפון', main.r[3]) + '<hr>' + row('הרישום שיימחק', dup.r[2]) + row('טלפון', dup.r[3]) + row('פרטים', dup.r[5]) + '<p style="color:#666;font-size:13px">פרטים שחסרים ברישום שנשאר יועברו אליו מהרישום שיימחק. השורה שנמחקת נשמרת בלשונית "' + JR_OUT + '".</p>'
    : '<p>בעל העסק אימת את עצמו במייל וביקש להסיר את העסק מהמאגר.</p>' + row('העסק', main.r[2]) + row('טלפון', main.r[3]) + row('תחום', main.r[1]) + '<p style="color:#666;font-size:13px">השורה נשמרת בלשונית "' + JR_OUT + '" למקרה שירצו לחזור.</p>') + row('הערה', note);
  MailApp.sendEmail({ to: Session.getEffectiveUser().getEmail(), subject: (kind === 'dup' ? 'בקשה לאיחוד רישום כפול: ' : 'בקשה להסרה מהמאגר: ') + String(main.r[2]).slice(0, 60),
    htmlBody: rmMail_(kind === 'dup' ? 'בקשה לאיחוד רישום כפול' : 'בקשה להסרה מהמאגר', body, [[kind === 'dup' ? 'אשר איחוד' : 'אשר הסרה', base + '?jrok=' + nr + '&t=' + sg], ['דחה', base + '?jrno=' + nr + '&t=' + sg]]) });
  return out({ ok: true, dup: dup ? String(dup.r[2]).slice(0, 80) : '' });
}
function jrPage_(t, b) {
  return HtmlService.createHtmlOutput('<div dir="rtl" style="font-family:Arial,sans-serif;max-width:520px;margin:40px auto;padding:24px;border-radius:16px;background:#FFF8E6;color:#17123F;text-align:center"><h2 style="margin:0 0 10px">' + t + '</h2><div>' + b + '</div></div>').setTitle(t).addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
function jrArchive_(sh, o, why) {
  const w = Math.max(sh.getLastColumn(), ED_MAILCOL), v = sh.getRange(o.row, 1, 1, w).getValues()[0];
  jrTab_(JR_OUT, ['תאריך הסרה', 'סיבה'].concat(sh.getRange(2, 1, 1, w).getDisplayValues()[0])).appendRow([new Date(), why].concat(v));
  sh.deleteRow(o.row);
}
function jrDo_(p) {
  const ok = !!p.jrok, t = SS_().getSheetByName(JR_TAB), nr = Number(ok ? p.jrok : p.jrno);
  if (!t || !(nr >= 2) || nr > t.getLastRow()) return jrPage_('הקישור לא תקין', '');
  const r = t.getRange(nr, 1, 1, 8).getDisplayValues()[0], ph = edNorm_(r[3]);
  if (p.t !== rmSign_('jr|' + nr + '|' + ph)) return jrPage_('הקישור לא תקין', '');
  if (r[7] !== 'ממתין') return jrPage_('הבקשה כבר טופלה', 'סטטוס: ' + rmEsc_(r[7]));
  if (!ok) { t.getRange(nr, 8).setValue('נדחה'); return jrPage_('הבקשה נדחתה', 'שום דבר לא השתנה במאגר.'); }
  const lk = LockService.getScriptLock(); lk.waitLock(20000);
  let mb = '';
  try {
    const sh = edSheet_(), main = jrMain_(r[2], ph);
    if (!main) return jrPage_('העסק לא נמצא', 'אולי השם או הטלפון שלו השתנו במאגר. אפשר לטפל ידנית בגיליון.');
    mb = edMailOf_(main.r);
    if (r[1] === 'רישום כפול') {
      const dup = edAll_().find(o => o.row !== main.row && String(o.r[2]).trim() === r[4].trim() && edNorm_(o.r[3]) === edNorm_(r[5]));
      if (!dup) return jrPage_('הרישום הכפול לא נמצא', 'אולי הוא כבר נמחק. אפשר לבדוק בגיליון.');
      const a = bizRead_(sh, main.row, 1, 12)[0], b = bizRead_(sh, dup.row, 1, 12)[0];
      let ch = 0;
      for (let i = 1; i < 12; i++) if (!String(a[i]).trim() && String(b[i]).trim()) { a[i] = b[i]; ch++; }
      if (ch) bizWrite_(sh, main.row, a);
      if (!edMailOf_(main.r) && edMailOf_(dup.r)) sh.getRange(main.row, bizCol_(sh, ED_MAILCOL)).setValue(edMailOf_(dup.r));
      jrArchive_(sh, dup, 'רישום כפול של ' + r[2]);
    } else jrArchive_(sh, main, 'בקשת בעל העסק');
    t.getRange(nr, 8).setValue('אושר');
    CacheService.getScriptCache().remove('list');
  } finally { lk.releaseLock(); }
  const dup = r[1] === 'רישום כפול';
  if (mb) try {
    MailApp.sendEmail({ to: mb, subject: dup ? 'הרישום הכפול הוסר מהמאגר' : 'העסק הוסר ממאגר העסקים',
      htmlBody: rmMail_(dup ? 'הרישום הכפול הוסר' : 'העסק הוסר מהמאגר', dup ? '<p>הרישום הכפול <b>' + rmEsc_(r[4]) + '</b> הוסר. העסק <b>' + rmEsc_(r[2]) + '</b> נשאר במאגר עם כל הפרטים.</p>' : '<p>העסק <b>' + rmEsc_(r[2]) + '</b> הוסר ממאגר העסקים לפי בקשתכם. תמיד אפשר להצטרף מחדש.</p>', []) });
  } catch (x) {}
  return jrPage_(dup ? 'הרישום הכפול הוסר ✓' : 'העסק הוסר מהמאגר ✓', rmEsc_(dup ? r[4] : r[2]) + (mb ? '<br>בעל העסק קיבל מייל אישור.' : ''));
}
var __jrG0, __jrP0;
if (!__jrG0) {
  __jrG0 = doGet; __jrP0 = doPost;
  doGet = function (e) {
    const p = (e && e.parameter) || {};
    if (p.jrok || p.jrno) { try { return jrDo_(p); } catch (x) { return jrPage_('משהו נכשל', rmEsc_(String(x && x.message || x)).slice(0, 200)); } }
    return __jrG0(e);
  };
  doPost = function (e) {
    const p = (e && e.parameter) || {};
    if (p.mode === 'jrreq') { try { return jrReq_(p); } catch (x) { return out({ ok: false, error: 'srv' }); } }
    return __jrP0(e);
  };
}

// ===== מיקום מעוגל של עסק (בערך קילומטר), בעמודה נפרדת שלא מוצגת במאגר. משמש רק לחישוב מרחק מהלקוח =====
const GE_COL = 14; // עמודה לוגית אחרי "מייל לאימות"
function geVal_(v) {
  const m = String(v || '').match(/^\s*(-?\d{1,2}(?:\.\d+)?)\s*,\s*(-?\d{1,2}(?:\.\d+)?)\s*$/);
  if (!m) return '';
  const la = Math.round(Number(m[1]) * 100) / 100, lo = Math.round(Number(m[2]) * 100) / 100;
  return la > 29 && la < 33.6 && lo > 34 && lo < 36 ? la.toFixed(2) + ',' + lo.toFixed(2) : '';
}
// עמודה נוספת בסוף הגיליון: אם היא עוד לא קיימת מוסיפים אותה. אם היא תפוסה במשהו אחר לא נוגעים (0)
function xCol_(sh, logical, head) {
  const col = bizCol_(sh, logical), max = sh.getMaxColumns();
  if (max < col) sh.insertColumnsAfter(max, col - max);
  const hd = String(sh.getRange(2, col).getValue()).trim();
  if (hd && hd !== head) return 0;
  if (!hd) sh.getRange(2, col).setValue(head);
  return col;
}
function geSet_(phone, g) {
  const ph = edNorm_(phone);
  if (!g || ph.length < 9) return;
  const sh = edSheet_(), col = xCol_(sh, GE_COL, 'מיקום מעוגל (לא מוצג)');
  if (!col) return;
  const o = sfRow_(ph);
  if (o) { sh.getRange(o.row, col).setNumberFormat('@').setValue(g); try { CacheService.getScriptCache().remove('list'); } catch (e) {} }
}
// ===== כמה עסקים על אותו מספר טלפון =====
// בכל המערכת עסק מזוהה לפי הטלפון. כשיש כמה שורות עם אותו מספר, המזהה הוא "טלפון~אותיות" (טביעה של השם), וכל שמירה הולכת לשורה הנכונה.
var SF_TG = '';
function sfHash_(n) { n = String(n || '').trim(); let h = 7; for (let i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) >>> 0; let s = ''; for (let i = 0; i < 6; i++) { s += String.fromCharCode(97 + (h & 15)); h >>>= 4; } return s; }
function sfRows_(ph) { ph = edNorm_(ph); return ph.length < 9 ? [] : edAll_().filter(o => jrOk_(o) && edNorm_(o.r[3]) === ph); }
function sfKey_(o) { const ph = edNorm_(o.r[3]); return sfRows_(ph).length > 1 ? ph + '~' + sfHash_(o.r[2]) : ph; }
// השורה לשמירה אחרי טופס: לפי הטלפון, ואם יש כמה, לפי שם העסק שבטופס
function sfRow_(ph) { const L = sfRows_(ph), n = String(SF_TG || '').trim().slice(0, 600); return L.length > 1 && L.find(o => String(o.r[2]).trim() === n) || L[0] || null; }
function sfIdOf_(ph, name) { const o = sfRows_(ph).find(o => String(o.r[2]).trim() === String(name).trim()); return o ? sfKey_(o) : edNorm_(ph); }
function sfMany_(q, o) {
  q = String(q || ''); if (q.indexOf('~') > 0) return [];
  const m = q.indexOf('@') > 0 ? q.trim().toLowerCase() : '';
  return (m ? edAll_().filter(x => jrOk_(x) && x.r[3] && edMailOf_(x.r) === m) : sfRows_(o.r[3])).slice(0, 8).map(x => ({ id: sfKey_(x), name: String(x.r[2]).slice(0, 80), field: String(x.r[1] || '').slice(0, 60) }));
}
function edFind_(q) {
  q = String(q || '').trim();
  const k = q.match(/^(\d{9,12})~([a-p]{6})$/);
  if (k) { const L = sfRows_(k[1]); return L.find(o => sfHash_(o.r[2]) === k[2]) || (L.length === 1 ? L[0] : null); }
  const all = edAll_();
  if (q.indexOf('@') > 0) {
    const m = q.toLowerCase();
    return all.find(o => o.r[3] && edMailOf_(o.r) === m) || all.find(o => o.r[3] && o.r.join(' ').toLowerCase().indexOf(m) >= 0) || null;
  }
  const ph = edNorm_(q);
  if (ph.length < 9) return null;
  return all.find(o => edNorm_(o.r[3]) === ph) || null;
}
function edExists_(p) { return !p.same && edNorm_(p.phone).length >= 9 && !!edFind_(p.phone); }
function edSetMail_(phone, mail) {
  mail = String(mail || '').trim().toLowerCase();
  if (!rmMailOk_(mail)) return;
  const sh = edSheet_(), col = bizCol_(sh, ED_MAILCOL);
  if (!String(sh.getRange(2, col).getValue()).trim()) sh.getRange(2, col).setValue('מייל לאימות (לא מוצג)');
  const o = sfRow_(phone) || edFind_(phone);
  if (o) sh.getRange(o.row, col).setValue(mail);
}
// עדכון עסק שיש לו "אח" על אותו מספר: כותבים ישר לשורה שלו (joinPost היה כותב לשורה הראשונה עם המספר)
function sfApply_(id, p) {
  const o = edFind_(id);
  if (String(id).indexOf('~') > 0 && !o) throw new Error('notfound');
  SF_TG = String(p.name || (o ? o.r[2] : ''));
  if (!o || sfRows_(o.r[3]).length < 2) return false;
  const c = v => String(v || '').trim().slice(0, 600).replace(/^[=+\-@]/, "'$&"), sh = edSheet_(), cur = bizRead_(sh, o.row, 1, 12)[0];
  const set = (i, v) => { if (String(v || '').trim()) cur[i] = c(v); };
  if (p.field !== 'אחר' || !String(cur[1]).trim()) set(1, p.field);
  set(2, p.name); set(4, p.services); set(5, p.audience); set(6, p.contact); set(7, p.notes); set(8, p.unique); set(9, p.collab);
  cur[3] = "'" + (edNorm_(p.phone).length >= 9 ? c(p.phone) : String(o.r[3]));
  cur[10] = new Date(); cur[11] = 'עודכן בטופס';
  bizWrite_(sh, o.row, cur);
  edSetMail_(edNorm_(p.phone).length >= 9 ? p.phone : o.r[3], p.email);
  try { CacheService.getScriptCache().remove('list'); } catch (e) {}
  try { MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'עסק עדכן פרטים: ' + String(p.name || o.r[2]), 'תחום: ' + (p.field || '') + '\nטלפון: ' + (p.phone || o.r[3]) + '\nשירותים: ' + (p.services || '') + '\n\nיש עוד עסק במאגר עם אותו מספר, והוא לא השתנה.'); } catch (e) {}
  return true;
}
// עדכון שבו הוחלף טלפון, מייל או שם למשהו שכבר שייך לעסק אחר: שואלים לפני ששומרים (dupok=1 = "כן, זה בסדר"). מה שלא השתנה לא נשאל שוב
function upClash_(p, me, tok) {
  const all = edAll_().filter(o => o.row !== me.row && jrOk_(o) && !/^לא ידוע/.test(String(o.r[2]))), by = [], names = [];
  const hit = (k, L, show) => { if (!L.length) return; by.push(k); if (show) L.forEach(o => { const n = String(o.r[2]).slice(0, 80); if (names.length < 5 && names.indexOf(n) < 0) names.push(n); }); };
  const ph = edNorm_(p.phone), m = String(p.email || '').trim().toLowerCase();
  if (ph.length >= 9 && ph !== edNorm_(me.r[3])) hit('phone', all.filter(o => edNorm_(o.r[3]) === ph), true);
  // למי שייך מייל אומרים רק למי שאימת את העסק שלו בקוד
  if (edMailRe_.test(m) && m !== edMailOf_(me.r)) hit('mail', all.filter(o => edMailOf_(o.r) === m), tok);
  if (p.name && jdNorm_(p.name) !== jdNorm_(me.r[2])) hit('name', all.filter(o => jdSim_(p.name, o.r[2])), true);
  return by.length ? { by: by, names: names } : null;
}
// עסק נוסף על מספר שכבר רשום: joinPost מוסיף שורה חדשה רק למספר שלא מכיר, לכן הוא מקבל אותו בכתיב 00972 ומיד אחר כך הכתיב מתוקן
var __sfJ0;
if (!__sfJ0) {
  __sfJ0 = joinPost;
  joinPost = function (e) {
    const p = (e && e.parameter) || {};
    if (!p.same || p.mode || p.website || !sfRows_(p.phone).length) return __sfJ0(e);
    const tmp = '00972' + edNorm_(p.phone).replace(/^0/, ''), res = __sfJ0({ parameter: Object.assign({}, p, { phone: tmp }) });
    const o = edAll_().find(x => String(x.r[3]).replace(/\D/g, '') === tmp), sh = edSheet_();
    if (o) sh.getRange(o.row, bizCol_(sh, 4)).setNumberFormat('@').setValue(edNorm_(p.phone));
    try { CacheService.getScriptCache().remove('list'); } catch (x) {}
    return res;
  };
}

// ===== פרטים להתאמה מדויקת (לא חובה): מה שבעל העסק סימן בטופס, בנוסח "ימי עבודה: ראשון עד חמישי | משתתפים: עד 150" =====
// השאלות עצמן ב־ask.js. כאן רק מנקים את הטקסט, שומרים בעמודה משלו ומציגים ברשימה הציבורית.
const MX_COL = 15, MX_HEAD = 'פרטים להתאמה (מוצג במאגר)';
function mxVal_(v) {
  return String(v || '').split('|').slice(0, 24).map(p => {
    const i = p.indexOf(':'); if (i < 1) return '';
    const cl = x => x.replace(/[^א-ת0-9 ,"״׳'־-]/g, '').replace(/\d{6,}/g, '').replace(/\s+/g, ' ').trim();
    const k = cl(p.slice(0, i)).replace(/,/g, ''), a = cl(p.slice(i + 1));
    return /^[א-ת]/.test(k) && k.length <= 24 && a ? k + ': ' + a.slice(0, 160) : '';
  }).filter(Boolean).join(' | ').slice(0, 1400);
}
function mxSet_(phone, v) {
  const ph = edNorm_(phone);
  if (ph.length < 9) return;
  const o = sfRow_(ph); if (!o) return;
  const sh = edSheet_(), col = xCol_(sh, MX_COL, MX_HEAD);
  if (!col) return;
  sh.getRange(o.row, col).setNumberFormat('@').setValue(v);
  try { CacheService.getScriptCache().remove('list'); } catch (e) {}
}
function mxGet_(id) {
  const sh = edSheet_(), col = bizCol_(sh, MX_COL);
  if (sh.getMaxColumns() < col || String(sh.getRange(2, col).getValue()).trim() !== MX_HEAD) return '';
  const o = edFind_(id);
  return o ? mxVal_(sh.getRange(o.row, col).getValue()) : '';
}
var __mxG0, __mxA0, __mxP0;
if (!__mxG0) {
  __mxG0 = edGet_; __mxA0 = edApply_; __mxP0 = doPost;
  // חיפוש עסק לעדכון: מצרפים את מה שכבר מולא
  edGet_ = function (p) {
    // קוד במייל לעסק שיש לו "אח" על אותו מספר: הקוד והאישור שייכים רק לעסק שנבחר
    const q = String(p.sendcode || p.verify || '');
    if (p.find == null && q.indexOf('~') > 0) {
      const o = edFind_(q);
      if (!o) return out({ ok: false, error: 'notfound' });
      if (p.sendcode) return mailCap_() ? edSend_(sfKey_(o)) : out({ ok: false, error: 'limit' });
      return edVerify_(sfKey_(o), String(p.code || ''));
    }
    const res = __mxG0(p);
    if (p.find == null) return res;
    try { const j = JSON.parse(res.getContent()); if (j && j.found) { const o = edFind_(p.find); if (!o) return res; j.id = sfKey_(o); const x = mxGet_(j.id), M = sfMany_(p.find, o); if (x) j.biz.x = x; if (M.length > 1) j.many = M; return out(j); } } catch (e) {}
    return res;
  };
  // עדכון שאומת בקוד, או שהמנהל אישר
  edApply_ = function (id, p) {
    if (!sfApply_(id, p)) __mxA0(id, p);
    if (p.more != null) try { mxSet_(edNorm_(p.phone).length >= 9 ? p.phone : id, mxVal_(p.more)); } catch (e) {}
  };
  // עסק חדש
  doPost = function (e) {
    const p = (e && e.parameter) || {}, x = !p.mode && !p.website ? mxVal_(p.more) : '';
    const res = __mxP0(e);
    if (x && p.phone) try { const j = JSON.parse(res.getContent()); if (j && j.ok) mxSet_(p.phone, x); } catch (er) {}
    return res;
  };
}
// בקשת עדכון של עסק בלי מייל: כמו בחלק 15, ובנוסף הפרטים להתאמה מופיעים במייל האישור ונשמרים עם הבקשה
function edPost_(p) {
  if (p.website) return out({ ok: true });
  for (const k of ['name', 'phone', 'consent']) if (!p[k]) return out({ ok: false, error: 'missing ' + k });
  const id = edTokenOk_(p.token);
  if (p.ck && !p.dupok) { const me = edFind_(id || p.id), c = me && upClash_(p, me, !!id); if (c) return out({ ok: false, clash: c }); }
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
  if (p.more != null) data.more = mxVal_(p.more);
  const LBL = { name: 'שם', field: 'תחום', phone: 'טלפון', contact: 'פרטים', services: 'שירותים', audience: 'קהל יעד', unique: 'ייחוד', collab: 'שת"פ', email: 'מייל לאימות', more: 'פרטים להתאמה' };
  const was = mxGet_(sfKey_(o));
  const COL = { field: 1, name: 2, phone: 3, services: 4, audience: 5, contact: 6, unique: 8, collab: 9 };
  const diff = Object.keys(LBL).filter(k => k === 'more' ? data.more != null && data.more !== was : data[k] && (COL[k] == null || String(o.r[COL[k]]).trim() !== String(data[k]).trim()))
    .map(k => [LBL[k], k === 'more' ? was : COL[k] == null ? '' : String(o.r[COL[k]]), data[k] || '(נמחק)']);
  const nr = ts.getLastRow() + 1;
  ts.getRange(nr, 1, 1, 6).setValues([[new Date(), rmClean_(o.r[2]), "'" + o.r[3], diff.map(d => d[0] + ': ' + d[2]).join('\n'), JSON.stringify(data), 'ממתין']]);
  const link = ScriptApp.getService().getUrl() + '?edok=' + nr + '&t=' + rmSign_('edok|' + nr + '|' + edNorm_(o.r[3]));
  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    subject: 'בקשת עדכון לאישור: ' + o.r[2],
    htmlBody: rmMail_('בקשת עדכון לאישור', 'התקבלה בקשה לעדכן את <b>' + rmEsc_(o.r[2]) + '</b> (<span dir="ltr">' + rmEsc_(o.r[3]) + '</span>).<br>לעסק אין מייל לאימות, לכן העדכון מחכה לאישור שלך.<br><br>' +
      (diff.length ? diff.map(d => '<div style="margin:0 0 10px"><b>' + rmEsc_(d[0]) + '</b><br>' + (d[1] ? '<span style="color:#A33;text-decoration:line-through">' + rmEsc_(d[1]) + '</span><br>' : '') + '<span style="color:#1E7A46">' + rmEsc_(d[2]) + '</span></div>').join('') : 'לא שונה כלום.') +
      '<br>כדאי לוודא מול בעל העסק בוואטסאפ שהוא זה שביקש. הכפתור הירוק פותח הודעה מוכנה למספר שכבר רשום במאגר.' + edWaHtml_(o.r, data), [['אשר עדכון', link]])
  });
  return out({ ok: true, pending: true });
}
function listGet(e) {
  if (e && e.parameter && e.parameter.list) {
    const cache = CacheService.getScriptCache();
    const hit = cache.get('list');
    if (hit) return ContentService.createTextOutput(hit).setMimeType(ContentService.MimeType.JSON);
    const sh = SS_().getSheetByName(SHEET_F), last = sh.getLastRow();
    // קוראים רק עמודות שקיימות בגיליון
    const s = bizShown_(sh), max = sh.getMaxColumns(), wd = Math.min(MX_COL, max - (s >= 0 && s < max ? 1 : 0));
    const hd = bizRead_(sh, 2, 1, wd, true)[0], geOk = String(hd[GE_COL - 1] || '').trim() === 'מיקום מעוגל (לא מוצג)', mxOk = String(hd[MX_COL - 1] || '').trim() === MX_HEAD;
    const rows = last < 3 ? [] : bizRead_(sh, 3, last - 2, wd, true)
      .filter(r => r[2] && r[3] && !/^לא ידוע/.test(r[2]))
      .map(r => {
        const o = { field: r[1], name: r[2], phone: r[3], services: r[4], audience: r[5], contact: r[6], unique: r[8], collab: r[9] };
        const g = geOk ? geVal_(r[GE_COL - 1]) : '', x = mxOk ? mxVal_(r[MX_COL - 1]) : '';
        if (g) o.g = g; if (x) o.x = x; return o;
      });
    const txt = JSON.stringify({ ok: true, rows });
    try { cache.put('list', txt, 300); } catch (err) {}
    return ContentService.createTextOutput(txt).setMimeType(ContentService.MimeType.JSON);
  }
  return out({ ok: false });
}
var __geP0;
if (!__geP0) {
  __geP0 = doPost;
  doPost = function (e) {
    const p = (e && e.parameter) || {}, g = geVal_(p.geo);
    const res = __geP0(e);
    if (g && !p.website && (!p.mode || p.mode === 'update')) {
      try {
        const j = JSON.parse(res.getContent());
        // עסק חדש שנכנס, או עדכון שאומת בקוד מהמייל (לא עדכון שמחכה לאישור)
        if (j && j.ok && (!p.mode || (j.done && edTokenOk_(p.token)))) geSet_(p.phone, g);
      } catch (x) {}
    }
    return res;
  };
}

// ===== שאלות ותשובות של ציטי: נשמרות רק אחרי שהשואל אישר לפרסם, ועולות רק אחרי אישור המנהל =====
// לשונית "שאלות ותשובות". דחייה או הסרה = השורה נמחקת. מ־QA_MIN שאלות בנושא נפתח לו דיון בפורום.
const QA_TAB = 'שאלות ותשובות', QA_MIN = 5;
const QA_HEAD = ['מזהה', 'סטטוס', 'נושא', 'שאלה', 'תשובה', 'שם (ריק = בעילום שם)', 'זמן', 'מקורות', 'מפתח הסרה (חתום)', 'הודעה בפורום', 'אושר'];
// נושא: [שם, התחום בפורום]
const QA_T = { start: ['פתיחת עסק', 'ייעוץ עסקי ומכירות'], mkt: ['שיווק ולקוחות', 'שיווק, מיתוג ותוכן'], money: ['כסף, מסים ותמחור', 'פיננסים, משכנתאות וביטוח'], law: ['זכויות, עובדים וחוק', 'משפטים וזכויות'], digi: ['אתר ודיגיטל', 'טכנולוגיה ודיגיטל'], home: ['בית ותיקונים', 'בנייה, שיפוצים ובית'], other: ['כללי', ''] };
function qaSheet_() {
  const ss = SS_(); let s = ss.getSheetByName(QA_TAB);
  if (!s) { s = ss.insertSheet(QA_TAB); s.getRange(1, 1, 1, QA_HEAD.length).setValues([QA_HEAD]).setFontWeight('bold'); s.setFrozenRows(1); s.setRightToLeft(true); }
  return s;
}
function qaRows_() { const s = qaSheet_(), l = s.getLastRow(); return l < 2 ? [] : s.getRange(2, 1, l - 1, QA_HEAD.length).getValues(); }
function qaBust_() { try { CacheService.getScriptCache().remove('qa_list'); } catch (e) {} }
function qaMs_(v) { return v ? new Date(v).getTime() || 0 : 0; }
function qaUn_(v) { return String(v || '').replace(/^'(?=[=+\-@])/, ''); }
// פרטים מזהים: טלפון, מייל, מספר ארוך או קישור
function qaPii_(t) { t = String(t || ''); return /[^\s@]+@[^\s@]+\.[a-z]{2,}/i.test(t) || /https?:|www\./i.test(t) || /\d(?:[\s\-.]?\d){6,}/.test(t); }
// רק תשובה אמיתית של ציטי (חתימה של שרת ציטי, עד שעה)
function qaText_(p) {
  const raw = String(p.raw || ''), ts = String(p.ts || ''), k = citiKey_();
  if (!raw || raw.length > 6000 || !/^\d{12,14}$/.test(ts) || !k || Math.abs(Date.now() - Number(ts)) > 3600000) return '';
  const sig = Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(ts + '|' + raw, k, Utilities.Charset.UTF_8)).replace(/=+$/, '');
  if (sig !== String(p.sig || '')) return '';
  let o = null; try { o = JSON.parse(raw.match(/\{[\s\S]*\}/)[0]); } catch (e) { o = null; }
  if (!o || typeof o.answer !== 'string') return '';
  // בלי המלצות על עסקים: הן אישיות לשואל ומשתנות
  return foTxt_(o.answer.replace(/\*\*|__|^#+\s*/gm, '').split(/\n+(?:עוד )?(?:בעלי מקצוע (?:מתאימים )?מהמאגר|כרגע אין במאגר)/)[0], 2400);
}
function qaSrc_(v) {
  let a = []; try { a = JSON.parse(String(v || '[]')); } catch (e) {}
  return (Array.isArray(a) ? a : []).filter(x => x && typeof x.t === 'string' && /^https:\/\/((www|govextra|campus)\.)?(gov\.il|kolzchut\.org\.il|btl\.gov\.il|sba\.org\.il|osh\.org\.il|consumers\.org\.il)\//.test(String(x.u))).slice(0, 4).map(x => ({ t: x.t.slice(0, 90), u: String(x.u).slice(0, 400) }));
}
// מייל למנהל על כל שאלה או תגובה, עד 12 ביום, עם קישור ישר לאזור האישור
function qaMail_(subj, title, body) {
  try {
    const P = PropertiesService.getScriptProperties(), d = stDay_(), c = String(P.getProperty('qa_mail') || '').split('|'), n = c[0] === d ? Number(c[1]) || 0 : 0;
    if (n >= 12) return;
    P.setProperty('qa_mail', d + '|' + (n + 1));
    ntSend_(Session.getEffectiveUser().getEmail(), subj, title, body, ['לאישור בלוח הניהול', 'https://yossitron.github.io/yossitron/index.html?app=1#go-qadm']);
  } catch (e) {}
}
// תגובה או ערעור על תשובה: רק המנהל רואה. "טופל" = השורה נמחקת
const QC_TAB = 'תגובות על תשובות', QC_HEAD = ['מזהה', 'מזהה שאלה', 'שאלה', 'תגובה', 'פרטים לחזרה', 'זמן'];
function qcSheet_() {
  const ss = SS_(); let s = ss.getSheetByName(QC_TAB);
  if (!s) { s = ss.insertSheet(QC_TAB); s.getRange(1, 1, 1, QC_HEAD.length).setValues([QC_HEAD]).setFontWeight('bold'); s.setFrozenRows(1); s.setRightToLeft(true); s.getRange('E:E').setNumberFormat('@'); }
  return s;
}
function qcRows_() { const s = qcSheet_(), l = s.getLastRow(); return l < 2 ? [] : s.getRange(2, 1, l - 1, QC_HEAD.length).getValues(); }
function qaCm_(p) {
  if (p.website) return out({ ok: true });
  const x = foTxt_(p.text, 1000), q = foTxt_(p.q, 250), c = foTxt_(p.contact, 80);
  if (x.length < 3) return out({ ok: false, error: 'empty' });
  if (!foRate_('qacm', 60, 86400)) return out({ ok: false, error: 'limit' });
  qcSheet_().appendRow([foId_(), String(p.id || '').replace(/[^\w-]/g, '').slice(0, 40), q, x, c, new Date()]);
  qaMail_('תגובה על תשובה של ציטי', 'תגובה חדשה על תשובה', (q ? 'על השאלה: <b>' + rmEsc_(q) + '</b><br><br>' : '') + rmEsc_(x) + (c ? '<br><br>פרטים לחזרה: ' + rmEsc_(c) : ''));
  return out({ ok: true });
}
function qaPut_(p) {
  if (p.website) return out({ ok: true });
  const a = qaText_(p);
  if (a.length < 20) return out({ ok: false, error: 'sig' });
  const q = foTxt_(p.q, 250), n = p.nm ? foTxt_(p.nm, 30) : '';
  if (q.length < 6) return out({ ok: false, error: 'empty' });
  if (qaPii_(q) || qaPii_(n) || /\d/.test(n)) return out({ ok: false, error: 'pii' });
  const c = CacheService.getScriptCache(), once = 'qao_' + String(p.sig).slice(0, 40);
  if (c.get(once)) return out({ ok: false, error: 'dup' });
  if (!foRate_('qaput', 80, 86400)) return out({ ok: false, error: 'limit' });
  c.put(once, '1', 21600);
  const id = foId_(), key = Utilities.getUuid().replace(/-/g, '');
  qaSheet_().appendRow([id, 'ממתין', Object.prototype.hasOwnProperty.call(QA_T, p.t) ? p.t : 'other', q, a, n, new Date(), JSON.stringify(qaSrc_(p.src)), 's' + rmSign_('qa|' + key), '', '']);
  qaMail_('שאלה חדשה מחכה לאישור בציטי', 'שאלה חדשה מחכה לאישור', '<b>' + rmEsc_(q) + '</b><br><br>השואל אישר לפרסם ' + (n ? 'בשם ' + rmEsc_(n) : 'בעילום שם') + '. השאלה לא תעלה בלי האישור שלך.');
  return out({ ok: true, id: id, key: key });
}
function qaList_() {
  const c = CacheService.getScriptCache(), hit = c.get('qa_list');
  if (hit) return ContentService.createTextOutput(hit).setMimeType(ContentService.MimeType.JSON);
  const L = qaRows_().filter(r => r[1] === 'פורסם').map(r => ({ id: String(r[0]), t: String(r[2]), q: qaUn_(r[3]), a: qaUn_(r[4]), n: qaUn_(r[5]), at: qaMs_(r[6]), s: qaSrc_(r[7]) })).sort((a, b) => b.at - a.at).slice(0, 300);
  const j = JSON.stringify({ ok: true, qa: L });
  try { c.put('qa_list', j, 300); } catch (e) {}
  return ContentService.createTextOutput(j).setMimeType(ContentService.MimeType.JSON);
}
// הסרה: השורה נמחקת, וההודעה בפורום מוסתרת
function qaDrop_(i, r) {
  if (r[9]) { const M = foRows_(FY_M), k = M.findIndex(m => String(m[0]) === String(r[9])); if (k >= 0) { foSheet_(FY_M).getRange(k + 2, 8).setValue('מוסתר'); foBust_(); } }
  qaSheet_().deleteRow(i + 2); qaBust_();
}
function qaDel_(p) {
  const R = qaRows_(), i = R.findIndex(r => String(r[0]) === String(p.id || ''));
  if (i < 0) return out({ ok: true });
  if (String(p.key || '').length < 20 || R[i][8] !== 's' + rmSign_('qa|' + p.key)) return out({ ok: false, error: 'auth' });
  qaDrop_(i, R[i]);
  return out({ ok: true });
}
// דיון בפורום לכל נושא שיש בו מספיק שאלות. כל שאלה היא הודעה של ציטי
function qaForum_(t) {
  const T = QA_T[t]; if (!T || !T[1]) return;
  const R = qaRows_(), W = R.map((r, i) => ({ r: r, i: i })).filter(x => x.r[1] === 'פורסם' && x.r[2] === t), P = PropertiesService.getScriptProperties(), k = 'qaf_' + t, now = new Date(), sh = foSheet_(FY_T);
  let tid = P.getProperty(k) || '', rows = foRows_(FY_T), ti = tid ? rows.findIndex(r => String(r[0]) === tid) : -1;
  if (ti >= 0 && String(rows[ti][5]) !== 'פתוח') return; // המנהל סגר או מחק: לא פותחים שוב לבד
  if (ti < 0) {
    if (tid || W.length < QA_MIN) return;
    tid = foId_();
    sh.appendRow([tid, T[1], 'שאלות ותשובות: ' + T[0], 'תת', '', 'פתוח', 'ציטי', 'citi', now, 0, now]);
    P.setProperty(k, tid); rows = foRows_(FY_T); ti = rows.findIndex(r => String(r[0]) === tid);
  }
  const N = W.filter(x => !x.r[9]);
  if (!N.length) return;
  N.forEach(x => {
    const mid = foId_();
    foSheet_(FY_M).appendRow([mid, tid, 'ציטי', 'citi', 'שאלות נפוצות', foTxt_('שאלה (' + (qaUn_(x.r[5]) || 'בעילום שם') + '): ' + qaUn_(x.r[3]) + '\n\nתשובה של ציטי:\n' + qaUn_(x.r[4]), 2500), now, 'מוצג']);
    qaSheet_().getRange(x.i + 2, 10).setValue(mid);
  });
  sh.getRange(ti + 2, 10, 1, 2).setValues([[(Number(rows[ti][9]) || 0) + N.length, now]]);
  foBust_();
}
function qaAdm_(p) {
  const u = foWho_(p.token);
  if (!u || !u.adm) return out({ ok: false, error: 'auth' });
  if (p.mode === 'qaset' && p.act === 'cmdel') { const k = qcRows_().findIndex(r => String(r[0]) === String(p.id || '')); if (k >= 0) qcSheet_().deleteRow(k + 2); return out({ ok: true }); }
  const R = qaRows_();
  if (p.mode === 'qacnt') return out({ ok: true, q: R.filter(r => r[1] !== 'פורסם').length, c: qcRows_().length });
  if (p.mode === 'qaadm') {
    const pub = R.filter(r => r[1] === 'פורסם');
    return out({ ok: true, min: QA_MIN, cm: qcRows_().map(r => ({ id: String(r[0]), q: qaUn_(r[2]), x: qaUn_(r[3]), c: qaUn_(r[4]), at: qaMs_(r[5]) })).reverse().slice(0, 200), items: R.map(r => {
      const o = { id: String(r[0]), st: String(r[1]), t: String(r[2]), q: qaUn_(r[3]), a: qaUn_(r[4]), n: qaUn_(r[5]), at: qaMs_(r[6]), s: qaSrc_(r[7]) };
      if (r[1] !== 'פורסם') { const m = pub.map(x => ({ q: qaUn_(x[3]), s: jxDice_(x[3], r[3]) })).sort((a, b) => b.s - a.s)[0]; if (m && m.s >= 0.6) o.sim = m.q; }
      return o;
    }).sort((a, b) => b.at - a.at).slice(0, 400) });
  }
  const i = R.findIndex(r => String(r[0]) === String(p.id || ''));
  if (i < 0) return out({ ok: false, error: 'notfound' });
  if (p.act === 'del') { qaDrop_(i, R[i]); return out({ ok: true }); }
  if (p.act !== 'ok') return out({ ok: false, error: 'act' });
  const q = foTxt_(p.q, 250), a = foTxt_(p.a, 2400), t = Object.prototype.hasOwnProperty.call(QA_T, p.t) ? p.t : 'other';
  if (q.length < 6 || a.length < 20) return out({ ok: false, error: 'empty' });
  const s = qaSheet_();
  s.getRange(i + 2, 2, 1, 4).setValues([['פורסם', t, q, a]]);
  if (!R[i][10]) s.getRange(i + 2, 11).setValue(new Date());
  qaBust_();
  try { qaForum_(t); } catch (e) {}
  return out({ ok: true });
}
var __qaG0, __qaP0;
if (!__qaG0) {
  __qaG0 = doGet; __qaP0 = doPost;
  doGet = function (e) {
    if (e && e.parameter && e.parameter.qa) { try { return qaList_(); } catch (x) { return out({ ok: false, error: 'srv' }); } }
    return __qaG0(e);
  };
  doPost = function (e) {
    const p = (e && e.parameter) || {}, m = p.mode;
    if (m === 'qaput' || m === 'qadel' || m === 'qaadm' || m === 'qaset' || m === 'qacnt' || m === 'qacm') {
      const L = LockService.getScriptLock();
      try { L.waitLock(15000); return m === 'qaput' ? qaPut_(p) : m === 'qadel' ? qaDel_(p) : m === 'qacm' ? qaCm_(p) : qaAdm_(p); } catch (x) { return out({ ok: false, error: 'srv' }); } finally { try { L.releaseLock(); } catch (x) {} }
    }
    return __qaP0(e);
  };
}

// ===== התראה על איש מקצוע: עד מתי. הלקוח בוחר טווח, ואחרי התאריך הבקשה נסגרת ולא נשלחת עליה הודעה =====
// לשונית "ממתינים לאיש מקצוע", עמודה 8. שורות ישנות בלי תאריך נשארות בלי הגבלה.
const RM_TILL = 'בתוקף עד';
function rmDay_(d) { return Utilities.formatDate(d, 'Asia/Jerusalem', 'd.M.yyyy'); }
function rmTill_(n) { n = Number(n); return [14, 30, 60, 90].indexOf(n) < 0 ? null : new Date(Date.now() + n * 864e5); }
function rmOver_(v) { return Object.prototype.toString.call(v) === '[object Date]' && !isNaN(v) && Utilities.formatDate(v, 'Asia/Jerusalem', 'yyyyMMdd') < Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyyMMdd'); }
function rmPost_(p) {
  if (p.website) return out({ ok: true }); // מלכודת לבוטים
  const mail = String(p.email || '').trim(), WA = p.via !== 'email', wa = rmWa_(p.phone);
  if (!p.need || (WA ? !wa : !rmMailOk_(mail))) return out({ ok: false, error: 'missing need/contact' });
  const till = rmTill_(p.days), tl = till ? rmDay_(till) : ''; // עד מתי להתריע
  try {
    const rs = rmSheet_();
    if (String(rs.getRange(1, 8).getValue()) !== RM_TILL) { rs.getRange(1, 8).setValue(RM_TILL).setFontWeight('bold').setFontSize(12).setBackground('#17123F').setFontColor('#FFD24A').setHorizontalAlignment('center'); rs.getRange('H2:H').setNumberFormat('dd/MM/yyyy'); }
    const nr = rs.getLastRow() + 1;
    const row = rs.getRange(nr, 1, 1, 8).setValues([[new Date(), rmClean_(p.need), rmClean_(p.name), rmClean_(p.phone), rmClean_(mail), WA ? 'וואטסאפ' : 'מייל', 'ממתין', till || '']]);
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
            'כשיצטרף לקהילה איש מקצוע שמתאים לך, נשלח לך מייל עם הפרטים שלו.' + (tl ? '<br>ההתראה פעילה עד <b>' + tl + '</b>. אחרי התאריך הזה לא נשלח עליה הודעה.' : '') + '<br><br>' +
            'בינתיים אפשר לבקש המלצה בקבוצת הוואטסאפ של העצמאים פלוס מינוס, או לכתוב ליוסי ישירות.',
            [['לבקש המלצה בקבוצה', 'https://chat.whatsapp.com/KPDqmYUJF9GGU4Q5U7gVRr'], ['לכתוב ליוסי בוואטסאפ', 'https://wa.me/972585671970']])
        });
      } catch (e) {}
    }
    // מייל ליוסי. בוואטסאפ: כפתור שפותח הודעת אישור מוכנה ללקוח
    const conf = hi + '\nכאן יוסי ציטרון מקהילת פלוס מינוס 👋\nקיבלנו את הבקשה שלך: ' + p.need + '.\nכשיצטרף לקהילה איש מקצוע שמתאים לך, נעדכן אותך כאן בוואטסאפ' + (tl ? ' (עד ' + tl + ')' : '') + '.\nבינתיים אפשר לבקש המלצה גם בקבוצת העצמאים פלוס מינוס: https://chat.whatsapp.com/KPDqmYUJF9GGU4Q5U7gVRr';
    try {
      MailApp.sendEmail({
        to: Session.getEffectiveUser().getEmail(),
        subject: 'בקשת התראה' + (WA ? ' (וואטסאפ)' : ' (מייל)') + ': ' + String(p.need).slice(0, 60),
        htmlBody: rmMail_('בקשת התראה חדשה', 'מה מחפשים: <b>' + rmEsc_(p.need) + '</b><br>שם: ' + rmEsc_(p.name || '') + '<br>' +
          (WA ? 'וואטסאפ: <span dir="ltr">' + rmEsc_(p.phone) + '</span><br><br>הלקוח בחר עדכון בוואטסאפ. לחיצה על הכפתור פותחת וואטסאפ עם הודעת אישור מוכנה, ונשאר רק לשלוח.'
              : 'מייל: ' + rmEsc_(mail) + '<br><br>הלקוח קיבל מייל אישור אוטומטי.') +
          (tl ? '<br>בתוקף עד: <b>' + tl + '</b>' : '') + '<br>הרשימה בלשונית "' + RM_TAB + '" בגיליון.', WA ? [['שלח אישור ללקוח בוואטסאפ', wa + '?text=' + encodeURIComponent(conf)]] : [])
      });
    } catch (e) {}
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}
function rmExpire_() {
  const rs = SpreadsheetApp.getActive().getSheetByName(RM_TAB);
  if (!rs || rs.getLastRow() < 2) return;
  rs.getRange(2, 1, rs.getLastRow() - 1, 8).getValues().forEach((r, i) => { if (rmOver_(r[7]) && String(r[6]).trim() !== 'סגור') rs.getRange(i + 2, 7).setValue('סגור'); });
}
var __rmM0;
if (!__rmM0) {
  __rmM0 = matchNew_;
  matchNew_ = function (p) { try { rmExpire_(); } catch (x) {} return __rmM0(p); };
  var __rmA0 = approve_;
  approve_ = function (p) { // לחיצה מאוחרת על "אשר ושלח" במייל ישן
    try {
      const rs = SpreadsheetApp.getActive().getSheetByName(RM_TAB), n = Number(p.r), r = rs && n >= 2 && n <= rs.getLastRow() ? rs.getRange(n, 1, 1, 8).getValues()[0] : null;
      const who = r ? (p.ch === 'wa' ? String(r[3]).replace(/\D/g, '') : String(r[4]).trim()) : '';
      if (r && who === p.m && rmOver_(r[7])) return HtmlService.createHtmlOutput('<div dir="rtl" style="font-family:Arial,sans-serif;max-width:520px;margin:40px auto;padding:24px;border-radius:16px;background:#FFF8E6;color:#17123F;text-align:center"><h2 style="margin:0 0 10px">הבקשה כבר לא בתוקף</h2><div>הלקוח ביקש התראה עד ' + rmDay_(r[7]) + ', ולכן לא נשלחה הודעה.</div></div>').setTitle('לא בתוקף').addMetaTag('viewport', 'width=device-width, initial-scale=1');
    } catch (x) {}
    return __rmA0(p);
  };
}
