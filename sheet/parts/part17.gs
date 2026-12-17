// ===== חלק 17: עריכת הודעה עד 5 דקות, ציטי מעדכן את תשובתו, תגובה להודעה, אזכורים (@), אזהרות וחסימה =====
// קובץ אחרון בפרויקט: מה שכאן גובר על הגרסאות הקודמות של אותן פונקציות (כולל doPost, במקום חלק 16).
// בלי const ברמת הקובץ, כדי שלא יתנגש עם הקבצים הקודמים.
//
// עמודות חדשות בלשונית "פורום – הודעות" (נוספות לבד): I נערכה (זמן), J תגובה ל (מזהה הודעה), K אזכורים (מזהי חברים), L ציטי ענה ל (מזהה הודעה), M נמחקה ב (זמן), N שוחזרה (זמן), O נמחקה ע"י (self / adm).
// מנהל לא עורך הודעות של אחרים (רק מוחק או שולח אזהרה).
// מחיקה של חבר משאירה "ההודעה נמחקה", והוא יכול לשחזר עד 5 דקות (בדיון או ב"הודעות שמחקתי"). מנהל בוחר: מחיקה לגמרי או עם הסימן.
// לשונית חדשה "פורום – אזהרות": מזהה חבר, שם, נוסח, זמן, נקרא.
// חסימה: המייל נשמר ברשימת החסומים (מאפייני הסקריפט), ומייל חסום לא מקבל קוד חדש.

function fxM_() {
  const s = foSheet_(FY_M), l = s.getLastRow();
  if (s.getMaxColumns() < 15) s.insertColumnsAfter(s.getMaxColumns(), 15 - s.getMaxColumns());
  if (String(s.getRange(1, 15).getValue()) !== 'נמחקה ע"י') { try { s.getRange(1, 9, 1, 7).setValues([['נערכה', 'תגובה ל', 'אזכורים', 'ציטי ענה ל', 'נמחקה ב', 'שוחזרה', 'נמחקה ע"י']]).setFontWeight('bold'); } catch (e) {} }
  return l < 2 ? [] : s.getRange(2, 1, l - 1, 15).getValues();
}
function fxT_(v) { return v ? new Date(v).getTime() : 0; }
function fxShown_(r) { return String(r[7]) !== 'מוסתר'; }
function fxGone_(r) { return String(r[7]) === 'נמחקה'; }
function fxMemIds_() { const o = {}; foRows_(FY_U).forEach(r => { if (r[0] && String(r[7]) !== 'הוסר') o[String(r[0])] = String(r[1]); }); return o; }
function fxMent_(v, me) {
  const ok = fxMemIds_();
  return String(v || '').split(',').map(s => s.trim()).filter((s, i, a) => s && ok[s] && s !== me && a.indexOf(s) === i).slice(0, 10).join(',');
}
// אחרי תשובת ציטי (זמן at) לא נכתבה אף הודעה של אדם באותו דיון
function fxNoLater_(rows, tid, at) { return !rows.some(r => String(r[1]) === tid && fxShown_(r) && String(r[3]) !== 'citi' && fxT_(r[6]) > at); }

// דיון: ההודעות עם "נערכה", "תגובה ל" ו"ציטי ענה ל"
function foGet_(p) {
  if (p.forum) return out(Object.assign({ ok: true }, foAll_()));
  if (p.ft) {
    const id = String(p.ft), t = foAll_().topics.filter(x => x.id === id)[0];
    if (!t) return out({ ok: false, error: 'notfound' });
    const msgs = fxM_().filter(r => String(r[1]) === id && fxShown_(r))
      .map(r => fxGone_(r) ? ({ id: String(r[0]), u: String(r[3]), n: String(r[2]), b: '', x: '', at: fxT_(r[6]), d: 1, dt: Number(r[12]) || 0, da: String(r[14]) === 'adm' ? 1 : 0 }) : ({ id: String(r[0]), u: String(r[3]), n: String(r[2]), b: String(r[4]), x: String(r[5]).replace(/^'/, ''), at: fxT_(r[6]), e: Number(r[8]) || 0, r: String(r[9] || ''), re: String(r[11] || ''), w: Number(r[13]) ? 1 : 0 })).slice(-150);
    const ics = foAll_().ics || {};
    msgs.forEach(m => { m.ic = ics[m.u] || ''; });
    return out({ ok: true, topic: t, msgs });
  }
  if (p.fok) return foApprove_(p);
  return out({ ok: false });
}

// הודעה חדשה: עם "תגובה ל" ואזכורים
function foMsg_(u, p) {
  const tid = String(p.topic || ''), x = foTxt_(p.text, 1500);
  if (x.length < 2) return out({ ok: false, error: 'empty' });
  if (!foRate_('fom_' + u.id, 12, 600)) return out({ ok: false, error: 'limit' });
  const sh = foSheet_(FY_T), rows = foRows_(FY_T), i = rows.findIndex(r => String(r[0]) === tid && String(r[5]) === 'פתוח');
  if (i < 0) return out({ ok: false, error: 'notfound' });
  const M = fxM_(), rep = String(p.rep || ''), repOk = rep && M.some(r => String(r[0]) === rep && String(r[1]) === tid) ? rep : '';
  const now = new Date(), id = foId_();
  foSheet_(FY_M).appendRow([id, tid, u.n, u.id, u.b, x, now, 'מוצג', '', repOk, fxMent_(p.ment, u.id), '']);
  sh.getRange(i + 2, 10, 1, 2).setValues([[(Number(rows[i][9]) || 0) + 1, now]]);
  foBust_();
  return out({ ok: true, id });
}

// ציטי: תשובה חדשה (עם "ענה ל") או עדכון התשובה אחרי שהשואל ערך את שאלתו
function foCitiPost_(p) {
  if (p.website) return out({ ok: true });
  const u = foWho_(p.token);
  if (!u) return out({ ok: false, error: 'auth' });
  const tid = String(p.topic || ''), x = foTxt_(p.text, 2500);
  if (p.upd) {
    const M = fxM_(), i = M.findIndex(r => String(r[0]) === String(p.upd) && String(r[3]) === 'citi' && fxShown_(r));
    if (i < 0) return out({ ok: false, error: 'notfound' });
    const q = M.filter(r => String(r[0]) === String(M[i][11]))[0];
    if (!q || (String(q[3]) !== u.id && !u.adm)) return out({ ok: false, error: 'auth' });
    if (!fxNoLater_(M, String(M[i][1]), fxT_(M[i][6]))) return out({ ok: false, error: 'late' });
    const sh = foSheet_(FY_M);
    if (x.length < 2) sh.getRange(i + 2, 8).setValue('מוסתר');
    else sh.getRange(i + 2, 6).setValue(x), sh.getRange(i + 2, 9).setValue(Date.now());
    return out({ ok: true });
  }
  if (x.length < 2) return out({ ok: false, error: 'empty' });
  if (!foRate_('foc_' + u.id, 8, 600)) return out({ ok: false, error: 'limit' });
  const sh = foSheet_(FY_T), rows = foRows_(FY_T), i = rows.findIndex(r => String(r[0]) === tid && String(r[5]) === 'פתוח');
  if (i < 0) return out({ ok: false, error: 'notfound' });
  const now = new Date();
  fxM_();
  foSheet_(FY_M).appendRow([foId_(), tid, 'ציטי', 'citi', 'לבקשת ' + u.n, x, now, 'מוצג', '', '', '', String(p.re || '')]);
  sh.getRange(i + 2, 10, 1, 2).setValues([[(Number(rows[i][9]) || 0) + 1, now]]);
  foBust_();
  return out({ ok: true });
}

// עריכת הודעה שלי – עד 5 דקות מהשליחה. מחזיר את תשובת ציטי לשאלה, אם עוד אפשר לעדכן אותה
function fxEdit_(p) {
  const u = foWho_(p.token);
  if (!u) return out({ ok: false, error: 'auth' });
  if (!foRate_('foe_' + u.id, 20, 600)) return out({ ok: false, error: 'limit' });
  const M = fxM_(), i = M.findIndex(r => String(r[0]) === String(p.id || '') && fxShown_(r) && !fxGone_(r));
  if (i < 0) return out({ ok: false, error: 'notfound' });
  const r = M[i];
  if (String(r[3]) !== u.id) return out({ ok: false, error: 'auth' });
  if (Date.now() - fxT_(r[6]) > 5.5 * 60000) return out({ ok: false, error: 'late' });
  const x = foTxt_(p.text, 1500);
  if (x.length < 2) return out({ ok: false, error: 'empty' });
  const sh = foSheet_(FY_M);
  sh.getRange(i + 2, 6).setValue(x);
  sh.getRange(i + 2, 9).setValue(Date.now());
  if (p.ment != null) sh.getRange(i + 2, 11).setValue(fxMent_(p.ment, u.id));
  const b = M.filter(q => String(q[3]) === 'citi' && String(q[11]) === String(r[0]) && fxShown_(q)).pop();
  return out({ ok: true, bot: b && fxNoLater_(M, String(r[1]), fxT_(b[6])) ? String(b[0]) : '' });
}

// עריכה של מנהל: מסמנים גם "נערכה"
function faMsgEdit_(p) {
  const M = fxM_(), i = M.findIndex(r => String(r[0]) === String(p.id || '')), x = foTxt_(p.text, 1500);
  if (i < 0) return out({ ok: false, error: 'notfound' });
  const u = foWho_(p.token);
  if (!u || String(M[i][3]) !== u.id) return out({ ok: false, error: 'auth' }); // מנהל עורך רק הודעות שלו. בהודעות של אחרים: מחיקה או אזהרה
  if (x.length < 2) return out({ ok: false, error: 'empty' });
  foSheet_(FY_M).getRange(i + 2, 6).setValue(x);
  foSheet_(FY_M).getRange(i + 2, 9).setValue(Date.now());
  return out({ ok: true });
}

// אזכורים שלי + אזהרות שעוד לא ראיתי
function fxMentions_(p) {
  const u = foWho_(p.token);
  if (!u) return out({ ok: false, error: 'auth' });
  const T = {}; foAll_().topics.forEach(t => { T[t.id] = t; });
  const items = fxM_().filter(r => fxShown_(r) && !fxGone_(r) && T[String(r[1])] && String(r[10] || '').split(',').indexOf(u.id) >= 0)
    .map(r => ({ id: String(r[0]), t: String(r[1]), tt: T[String(r[1])].t, n: String(r[2]), x: String(r[5]).replace(/^'/, '').slice(0, 160), at: fxT_(r[6]) }))
    .sort((a, b) => b.at - a.at).slice(0, 30);
  const warn = fxWarnRows_().filter(r => String(r[0]) === u.id && !r[4]).map(r => ({ x: String(r[2]), at: fxT_(r[3]) }));
  return out({ ok: true, items, warn });
}

// ===== אזהרות וחסימה (רק למנהל) =====
function fxWarnSh_() {
  const ss = SS_(), n = 'פורום – אזהרות';
  let s = ss.getSheetByName(n);
  if (!s) { s = ss.insertSheet(n); s.getRange(1, 1, 1, 5).setValues([['מזהה חבר', 'שם', 'נוסח', 'זמן', 'נקרא']]).setFontWeight('bold'); try { s.setRightToLeft(true); s.setFrozenRows(1); } catch (e) {} }
  return s;
}
function fxWarnRows_() { const s = fxWarnSh_(), l = s.getLastRow(); return l < 2 ? [] : s.getRange(2, 1, l - 1, 5).getValues(); }
function fxBlocked_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('fo_block') || '[]'); } catch (e) { return []; } }

// מה כבר נעשה מול החבר: כמה אזהרות, מתי האחרונה, והאם חסום
function fxWarnInfo_(u, p) {
  const id = String(p.id || ''), W = fxWarnRows_().filter(r => String(r[0]) === id);
  const m = foRows_(FY_U).filter(r => String(r[0]) === id)[0];
  return out({ ok: true, n: W.length, last: W.length ? fxT_(W[W.length - 1][3]) : 0, seen: W.length ? !!W[W.length - 1][4] : false, kicked: m ? String(m[7]) === 'הוסר' : false, name: m ? String(m[1]) : '' });
}

// שליחת אזהרה: נשמרת, מוצגת לחבר בפעם הבאה שהוא בפורום, ונשלחת גם למייל שלו
function fxWarn_(u, p) {
  const id = String(p.id || ''), x = foTxt_(p.text, 600), m = foRows_(FY_U).filter(r => String(r[0]) === id)[0];
  if (!m || id === u.id) return out({ ok: false, error: 'notfound' });
  if (x.length < 5) return out({ ok: false, error: 'empty' });
  fxWarnSh_().appendRow([id, String(m[1]), x, new Date(), '']);
  const mail = String(m[2] || '');
  if (/@/.test(mail)) {
    try { MailApp.sendEmail({ to: mail, name: 'ציטי – קהילת פלוס מינוס', subject: 'הודעה ממנהל הפורום', htmlBody: rmMail_('הודעה ממנהל הפורום', 'שלום ' + rmEsc_(String(m[1])) + ',<br><br>' + rmEsc_(x).replace(/\n/g, '<br>') + '<br><br>תודה, יוסי ציטרון') }); } catch (e) {}
  }
  return out({ ok: true });
}
function fxWarnSeen_(p) {
  const u = foWho_(p.token);
  if (!u) return out({ ok: false, error: 'auth' });
  const s = fxWarnSh_(), W = fxWarnRows_();
  W.forEach((r, i) => { if (String(r[0]) === u.id && !r[4]) s.getRange(i + 2, 5).setValue(new Date()); });
  return out({ ok: true });
}

// חסימה: מנתקים (כמו קודם) ושומרים את המייל, כדי שלא יוכל להצטרף שוב
function foKick_(u, p) {
  const id = String(p.id || ''), rows = foRows_(FY_U), i = rows.findIndex(r => String(r[0]) === id);
  if (i < 0 || id === u.id) return out({ ok: false, error: 'notfound' });
  foSheet_(FY_U).getRange(i + 2, 8).setValue('הוסר');
  try { CacheService.getScriptCache().put('fokick_' + id, '1', 21600); } catch (e) {}
  const mail = String(rows[i][2] || '').toLowerCase(), B = fxBlocked_();
  if (mail && B.indexOf(mail) < 0) { B.push(mail); PropertiesService.getScriptProperties().setProperty('fo_block', JSON.stringify(B)); }
  foBust_();
  return out({ ok: true });
}
function fxUnblock_(u, p) {
  const id = String(p.id || ''), m = foRows_(FY_U).filter(r => String(r[0]) === id)[0];
  if (!m) return out({ ok: false, error: 'notfound' });
  const mail = String(m[2] || '').toLowerCase();
  PropertiesService.getScriptProperties().setProperty('fo_block', JSON.stringify(fxBlocked_().filter(x => x !== mail)));
  try { CacheService.getScriptCache().remove('fokick_' + id); } catch (e) {}
  return out({ ok: true });
}

// קוד אימות: מייל חסום לא מקבל קוד (שאר הפעולה כמו בחלק 14)
function fxJoinOk_(p) {
  let mail = String(p.email || '').trim().toLowerCase();
  if (!mail && p.phone) { try { mail = String(foPhMail_(p.phone).m || '').toLowerCase(); } catch (e) {} }
  return !(mail && fxBlocked_().indexOf(mail) >= 0);
}

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.mode === 'fedit') return fxEdit_(p);
  if (p.mode === 'fundo') return fxUndo_(p);
  if (p.mode === 'fmydel') return fxMyDel_(p);
  if (p.mode === 'fment') return fxMentions_(p);
  if (p.mode === 'fwseen') return fxWarnSeen_(p);
  if (/^fx(warn|winfo|unblock)$/.test(p.mode || '')) {
    const u = foWho_(p.token);
    if (!u || !u.adm) return out({ ok: false, error: 'auth' });
    if (p.mode === 'fxwarn') return fxWarn_(u, p);
    if (p.mode === 'fxwinfo') return fxWarnInfo_(u, p);
    return fxUnblock_(u, p);
  }
  if (p.mode === 'fjoin' && !fxJoinOk_(p)) return out({ ok: false, error: 'blocked' });
  if (/^fa[a-z]+$/.test(p.mode || '')) return faPost_(p);
  if (p.mode === 'fjoin') return foJoinAny_(p);
  if (p.mode === 'fver') return foVerAny_(p);
  if (p.mode === 'fupd') return foUpd_(p);
  if (p.mode === 'fciti') return foLocked_(p.topic) ? out({ ok: false, error: 'locked' }) : foCitiPost_(p);
  if (p.mode === 'flock') return foLock_(p);
  if (p.mode === 'fpost' && foLocked_(p.topic)) return out({ ok: false, error: 'locked' });
  if (/^f(post|sub|req|me|hide|pend|app|field|mem|kick|fhide)$/.test(p.mode || '')) return foPost_(p);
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

// מחיקת הודעה: חבר שמוחק הודעה שלו משאיר "ההודעה נמחקה". רק מנהל מוחק לגמרי.
function foHide_(u, p) {
  const id = String(p.id || ''), isMsg = p.kind === 'm', n = isMsg ? FY_M : FY_T, col = isMsg ? 8 : 6;
  const rows = foRows_(n), i = rows.findIndex(r => String(r[0]) === id);
  if (i < 0) return out({ ok: false, error: 'notfound' });
  if (!u.adm && !(isMsg && String(rows[i][3]) === u.id)) return out({ ok: false, error: 'auth' });
  if (isMsg && (!u.adm || String(p.soft) === '1')) { fxM_(); const sh = foSheet_(n); sh.getRange(i + 2, col).setValue('נמחקה'); sh.getRange(i + 2, 13).setValue(Date.now()); sh.getRange(i + 2, 15).setValue(String(rows[i][3]) === u.id ? 'self' : 'adm'); foBust_(); return out({ ok: true, soft: true }); }
  foSheet_(n).getRange(i + 2, col).setValue('מוסתר');
  if (isMsg && String(rows[i][7]) !== 'נמחקה') { const ts = foSheet_(FY_T), tr = foRows_(FY_T), k = tr.findIndex(r => String(r[0]) === String(rows[i][1])); if (k >= 0) ts.getRange(k + 2, 10).setValue(Math.max(0, (Number(tr[k][9]) || 0) - 1)); }
  foBust_();
  return out({ ok: true });
}

// שחזור הודעה שמחקתי – עד 5 דקות מהמחיקה (לא הודעה שמנהל מחק). מסומנת "שוחזרה"
function fxUndo_(p) {
  const u = foWho_(p.token);
  if (!u) return out({ ok: false, error: 'auth' });
  const M = fxM_(), i = M.findIndex(r => String(r[0]) === String(p.id || '') && fxGone_(r));
  if (i < 0) return out({ ok: false, error: 'notfound' });
  if (String(M[i][3]) !== u.id && !u.adm) return out({ ok: false, error: 'auth' });
  if (!u.adm && String(M[i][14]) === 'adm') return out({ ok: false, error: 'auth' });
  if (!u.adm && Date.now() - (Number(M[i][12]) || 0) > 5.5 * 60000) return out({ ok: false, error: 'late' });
  const sh = foSheet_(FY_M);
  sh.getRange(i + 2, 8).setValue('מוצג');
  sh.getRange(i + 2, 14).setValue(Date.now());
  foBust_();
  return out({ ok: true });
}

// "הודעות שמחקתי": ההודעות שהחבר מחק בעצמו, כדי שיוכל לשחזר
function fxMyDel_(p) {
  const u = foWho_(p.token);
  if (!u) return out({ ok: false, error: 'auth' });
  const T = {}; foAll_().topics.forEach(t => { T[t.id] = t.t; });
  const items = fxM_().filter(r => fxGone_(r) && String(r[3]) === u.id && String(r[14]) !== 'adm' && T[String(r[1])])
    .map(r => ({ id: String(r[0]), t: String(r[1]), tt: T[String(r[1])], x: String(r[5]).replace(/^'/, '').slice(0, 300), at: fxT_(r[6]), dt: Number(r[12]) || 0 }))
    .sort((a, b) => b.dt - a.dt).slice(0, 50);
  return out({ ok: true, items });
}
