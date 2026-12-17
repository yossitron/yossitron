// ===== חלק 19: אימות החשבון בהתחברות עם גוגל =====
// קובץ אחרון בפרויקט: כולל doPost מעודכן (גובר על הקודמים).
// פעם ראשונה: בוחרים למעלה את הפונקציה gAuth ולוחצים "הפעלה", ומאשרים את ההרשאה (פנייה לשירות חיצוני).

function gcid_() { return '665734813645-v1evdglcis0s4ebhq7cv7qho0ifab63f.apps.googleusercontent.com'; }

// להריץ פעם אחת מהעורך כדי לאשר הרשאה
function gAuth() {
  const r = UrlFetchApp.fetch('https://oauth2.googleapis.com/tokeninfo?id_token=x', { muteHttpExceptions: true });
  Logger.log('ok ' + r.getResponseCode());
}

// בודקים מול גוגל שההתחברות אמיתית ושייכת לאתר שלנו, ואז מאמתים כמו קוד מהמייל
function foGoogle_(p) {
  const cred = String(p.cred || '');
  if (!cred || cred.length > 4000) return out({ ok: false, error: 'gfail' });
  let t;
  try {
    const r = UrlFetchApp.fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(cred), { muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) return out({ ok: false, error: 'gfail' });
    t = JSON.parse(r.getContentText());
  } catch (e) { return out({ ok: false, error: 'gfail' }); }
  if (t.aud !== gcid_() || !/^(https:\/\/)?accounts\.google\.com$/.test(String(t.iss || '')) || String(t.email_verified) !== 'true' || Number(t.exp) * 1000 < Date.now()) return out({ ok: false, error: 'gfail' });
  const mail = String(t.email || '').trim().toLowerCase();
  if (!mail) return out({ ok: false, error: 'gfail' });
  if (fxBlocked_().indexOf(mail) >= 0) return out({ ok: false, error: 'blocked' });
  if (!foRate_('fog_' + mail, 10, 600)) return out({ ok: false, error: 'limit' });
  const tok = Utilities.getUuid() + Utilities.getUuid().slice(0, 8), sig = 's' + rmSign_('fo|' + tok);
  const sh = foSheet_(FY_U), rows = foRows_(FY_U), i = rows.findIndex(r => String(r[2]).toLowerCase() === mail);
  const old = i >= 0 ? rows[i] : [];
  const n = foTxt_(p.name, 40) || String(old[1] || '') || String(t.given_name || t.name || '').slice(0, 40) || 'חבר/ה';
  const f = foTxt_(p.field, 60) || String(old[3] || '') || 'אחר';
  const b = foTxt_(p.biz, 60) || String(old[4] || ''), ph = foTxt_(p.phone, 20) || String(old[5] || ''), ic = foIc_(p.ic) || String(old[8] || '');
  let id;
  if (i >= 0) { id = String(old[0]); sh.getRange(i + 2, 2, 1, 8).setValues([[n, mail, f, b, ph, new Date(), sig, ic]]); }
  else { id = foId_(); sh.appendRow([id, n, mail, f, b, ph, new Date(), sig, ic]); }
  foBust_();
  return out({ ok: true, token: tok, id, n, f, email: mail, adm: mail === String(foMail_()).toLowerCase() });
}

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.mode === 'fgoogle') return foGoogle_(p);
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
