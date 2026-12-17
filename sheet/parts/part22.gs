// חלק 22 – אבטחה: רק ציטי האמיתי כותב בשם ציטי, וחיבור ישן מתנתק מיד בהתחברות מחדש.
// מדביקים כקובץ חדש אחרון (אחרי חלק 21) ופורסים גרסה חדשה.

function citiKey_() { return 'PUT_KEY'; } // הסוד המשותף עם שרת ציטי. הערך האמיתי רק בדף ההעתקה הפרטי

// בודק שהתשובה באה משרת ציטי (חתימה, עד 10 דקות) ומחלץ ממנה את הטקסט כמו באתר
function citiText_(p) {
  const raw = String(p.raw || ''), ts = String(p.ts || ''), k = citiKey_();
  if (!raw || raw.length > 6000 || !/^\d{12,14}$/.test(ts) || !k || k === 'PUT_KEY') return '';
  if (Math.abs(Date.now() - Number(ts)) > 10 * 60000) return '';
  const sig = Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(ts + '|' + raw, k, Utilities.Charset.UTF_8)).replace(/=+$/, '');
  if (sig !== String(p.sig || '')) return '';
  const c = CacheService.getScriptCache(), once = 'cso_' + sig.slice(0, 30);
  if (c.get(once)) return ''; // אותה תשובה לא נשלחת פעמיים
  c.put(once, '1', 900);
  const m = raw.match(/\{[\s\S]*\}/); let o = null;
  try { o = m ? JSON.parse(m[0]) : null; } catch (e) { o = null; }
  if (!o || typeof o !== 'object') o = { answer: raw.replace(/[{}]/g, '') };
  let a = String(o.answer || '').replace(/\*\*|__|^#+\s*/gm, '').trim();
  a = a.replace(/\s*\(?SKIP\)?\s*/g, ' ').trim().slice(0, 2400);
  return a;
}

function foCitiPost_(p) {
  if (p.website) return out({ ok: true });
  const u = foWho_(p.token);
  if (!u) return out({ ok: false, error: 'auth' });
  const tid = String(p.topic || ''), hide = !String(p.text || '').trim() && !p.raw;
  const x = hide ? '' : foTxt_(citiText_(p), 2500);
  if (!hide && x.length < 2) return out({ ok: false, error: 'sig' });
  if (p.upd) {
    const M = fxM_(), i = M.findIndex(r => String(r[0]) === String(p.upd) && String(r[3]) === 'citi' && fxShown_(r));
    if (i < 0) return out({ ok: false, error: 'notfound' });
    const q = M.filter(r => String(r[0]) === String(M[i][11]))[0];
    if (!q || (String(q[3]) !== u.id && !u.adm)) return out({ ok: false, error: 'auth' });
    if (!fxNoLater_(M, String(M[i][1]), fxT_(M[i][6]))) return out({ ok: false, error: 'late' });
    const sh = foSheet_(FY_M);
    if (hide) sh.getRange(i + 2, 8).setValue('מוסתר');
    else sh.getRange(i + 2, 6).setValue(x), sh.getRange(i + 2, 9).setValue(Date.now());
    return out({ ok: true });
  }
  if (hide) return out({ ok: false, error: 'empty' });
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

// מי מחובר: טוקן ישן (מלפני התחברות מחדש) לא עובד גם אם הוא עדיין במטמון
function foWho_(tok) {
  tok = String(tok || '');
  if (tok.length < 20) return null;
  const sig = rmSign_('fo|' + tok), s30 = sig.slice(0, 30), c = CacheService.getScriptCache(), ck = 'fow_' + s30, hit = c.get(ck);
  if (hit) {
    const h = JSON.parse(hit), cur = c.get('focur_' + h.id);
    if (c.get('fokick_' + h.id)) return null;
    if (!cur || cur === s30) return h;
    c.remove(ck);
  }
  const r = foRows_(FY_U).filter(x => x[7] === 's' + sig || x[7] === sig)[0];
  if (!r) return null;
  const u = { id: String(r[0]), n: String(r[1]), f: String(r[3]), b: String(r[4]), ic: foIc_(r[8]), adm: String(r[2]).toLowerCase() === String(foMail_()).toLowerCase() };
  c.put(ck, JSON.stringify(u), 3600);
  c.put('focur_' + u.id, s30, 21600);
  return u;
}

// אחרי התחברות (קוד או גוגל): רק הטוקן החדש בתוקף
function foLoginMark_(res) {
  try { const j = foJson_(res); if (j.ok && j.token && j.id) CacheService.getScriptCache().put('focur_' + j.id, rmSign_('fo|' + j.token).slice(0, 30), 21600); } catch (e) {}
  return res;
}

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.mode === 'fgoogle') return foLoginMark_(foGoogle_(p));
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
  if (p.mode === 'fjoin') { if (!mailCap_()) return out({ ok: false, error: 'limit' }); return foJoinAny_(p); }
  if (p.mode === 'fver') return foLoginMark_(foVerAny_(p));
  if (p.mode === 'fupd') return foUpd_(p);
  if (p.mode === 'fciti') return foLocked_(p.topic) ? out({ ok: false, error: 'locked' }) : foCitiPost_(p);
  if (p.mode === 'flock') return foLock_(p);
  if (p.mode === 'fpost' && foLocked_(p.topic)) return out({ ok: false, error: 'locked' });
  if (/^f(post|sub|req|me|hide|pend|app|field|mem|kick|fhide)$/.test(p.mode || '')) return foPost_(p);
  if (p.mode === 'cat') { if (!foRate_('catday', 30, 86400)) return out({ ok: true }); return catPost_(p); }
  if (p.mode === 'remind') { if (!mailCap_()) return out({ ok: false, error: 'limit' }); return rmPost_(p); }
  if (p.mode === 'update') return edPost_(p);
  delete p.oldphone;
  if (p.mode) return out({ ok: false });
  if (!p.website && edExists_(p)) return out({ ok: false, exists: true });
  if (!p.website && !foRate_('joinday', 40, 86400)) return out({ ok: false, error: 'limit' });
  const res = joinPost(e);
  if (!p.website && p.name && p.phone && p.consent) {
    try { edSetMail_(p.phone, p.email); } catch (err) {}
    try { matchNew_(p); } catch (err) {}
  }
  return res;
}
