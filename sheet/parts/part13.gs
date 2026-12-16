// ===== חלק 13: הצטרפות לפורום בלי אימות + התראות למייל =====
// קובץ חדש, אחרון בפרויקט. doPost כאן מחליף את של חלק 11 (אותם מסלולים + fquick).
// בלי אימות: רק שם ותחום, מזהה שמתחיל ב-q, בלי עסק ובלי מייל.
// אימות במייל (fver עם הטוקן הקיים): אותו חבר עולה למאומת, ההודעות והדיונים שלו עוברים למזהה החדש.
// מאומתים מקבלים מייל כשנכתבת הודעה חדשה בדיון שפתחו או כתבו בו (לכל היותר פעם בשעה לכל דיון).

function foQuick_(p) {
  const n = foTxt_(p.name, 40), f = foTxt_(p.field, 60);
  if (n.length < 2) return out({ ok: false, error: 'missing' });
  if (!foRate_('fq_all', 80, 3600)) return out({ ok: false, error: 'limit' });
  const tok = Utilities.getUuid() + Utilities.getUuid().slice(0, 8), sig = 's' + rmSign_('fo|' + tok);
  const id = 'q' + foId_().slice(1);
  foSheet_(FY_U).appendRow([id, n, '', f, '', '', new Date(), sig, foIc_(p.ic)]);
  foBust_();
  return out({ ok: true, token: tok, id, n, f, adm: false });
}

// מחליף מזהה חבר בכל ההודעות והדיונים
function foMoveId_(from, to) {
  if (!from || !to || from === to) return;
  [[FY_M, 4], [FY_T, 8]].forEach(x => {
    const sh = foSheet_(x[0]), rows = foRows_(x[0]);
    rows.forEach((r, i) => { if (String(r[x[1] - 1]) === from) sh.getRange(i + 2, x[1]).setValue(to); });
  });
}

// מחליף את foVerify_ מחלק 8: אותו דבר, ואם יש טוקן של חבר לא מאומת – משדרגים אותו
function foVerify_(p) {
  const mail = String(p.email || '').trim().toLowerCase();
  const c = CacheService.getScriptCache(), key = rmSign_('fj|' + mail).slice(0, 30), s = c.get('fjc_' + key);
  if (!s) return out({ ok: false, error: 'expired' });
  const o = JSON.parse(s);
  if (o.t >= 5) { c.remove('fjc_' + key); return out({ ok: false, error: 'expired' }); }
  if (String(p.code || '').replace(/\D/g, '') !== o.c) { o.t++; c.put('fjc_' + key, JSON.stringify(o), 600); return out({ ok: false, error: 'wrong' }); }
  c.remove('fjc_' + key);
  const tok = Utilities.getUuid() + Utilities.getUuid().slice(0, 8), sig = 's' + rmSign_('fo|' + tok);
  const sh = foSheet_(FY_U), rows = foRows_(FY_U);
  const old = p.token ? foWho_(p.token) : null, qid = old && /^q/.test(old.id) ? old.id : '';
  const i = rows.findIndex(r => String(r[2]).toLowerCase() === o.m);
  let id;
  if (i >= 0) { id = String(rows[i][0]); sh.getRange(i + 2, 2, 1, 8).setValues([[o.n, o.m, o.f, o.b, o.ph, new Date(), sig, o.ic]]); }
  else if (qid) {
    id = 't' + qid.slice(1);
    const qi = rows.findIndex(r => String(r[0]) === qid);
    if (qi >= 0) sh.getRange(qi + 2, 1, 1, 9).setValues([[id, o.n, o.m, o.f, o.b, o.ph, new Date(), sig, o.ic]]);
    else sh.appendRow([id, o.n, o.m, o.f, o.b, o.ph, new Date(), sig, o.ic]);
  }
  else { id = foId_(); sh.appendRow([id, o.n, o.m, o.f, o.b, o.ph, new Date(), sig, o.ic]); }
  if (qid) {
    foMoveId_(qid, id);
    if (i >= 0) { const qi = rows.findIndex(r => String(r[0]) === qid); if (qi >= 0) sh.getRange(qi + 2, 8).setValue('הוסר'); }
    try { c.remove('fow_' + rmSign_('fo|' + String(p.token)).slice(0, 30)); } catch (e) {}
  }
  foBust_();
  return out({ ok: true, token: tok, id, n: o.n, f: o.f, adm: o.m === String(foMail_()).toLowerCase() });
}

// מחליף את foMsg_ מחלק 8: אותו דבר + התראה למייל למשתתפים מאומתים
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
  try { foNotify_(rows[i], u, x); } catch (e) {}
  return out({ ok: true });
}

function foNotify_(t, u, x) {
  const tid = String(t[0]), ids = {};
  if (t[7]) ids[String(t[7])] = 1;
  foRows_(FY_M).forEach(r => { if (String(r[1]) === tid && r[3]) ids[String(r[3])] = 1; });
  delete ids[u.id]; delete ids.citi;
  const c = CacheService.getScriptCache(), link = 'https://yossitron.github.io/yossitron/index.html?app=1&fo=' + encodeURIComponent(tid);
  let sent = 0;
  foRows_(FY_U).forEach(r => {
    const id = String(r[0]), mail = String(r[2] || '').trim();
    if (sent >= 20 || !ids[id] || /^q/.test(id) || !mail || String(r[7]) === 'הוסר') return;
    const k = 'fon_' + rmSign_(id + '|' + tid).slice(0, 30);
    if (c.get(k)) return;
    c.put(k, '1', 3600);
    MailApp.sendEmail({
      to: mail, name: 'ציטי – פורום בעלי העסקים', subject: 'הודעה חדשה בדיון: ' + String(t[2]).slice(0, 60),
      htmlBody: rmMail_('הודעה חדשה בדיון', 'שלום ' + rmEsc_(r[1]) + ',<br><br><b>' + rmEsc_(u.n) + '</b> כתב/ה בדיון <b>' + rmEsc_(t[2]) + '</b>:' +
        '<div style="margin:12px 0;padding:12px;background:#F3F1FB;border-radius:10px">' + rmEsc_(x.slice(0, 400)).replace(/\n/g, '<br>') + '</div>' +
        '<a href="' + link + '" style="display:inline-block;padding:10px 18px;background:#17123F;color:#FFD24A;border-radius:10px;text-decoration:none;font-weight:700">לדיון</a>' +
        '<br><br><small>קיבלת את ההודעה כי השתתפת בדיון. לכל היותר מייל אחד בשעה לכל דיון.</small>', [])
    });
    sent++;
  });
}

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.mode === 'fquick') return foQuick_(p);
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
// ✓ סוף חלק 13
