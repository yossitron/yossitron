// חלק 21 – תיקוני אבטחה. מדביקים כקובץ חדש אחרון ופורסים גרסה חדשה.
// 1. טופס הצטרפות לא יכול לדרוס עסק קיים (oldphone רק מבפנים, אחרי אימות).
// 2. תקרה יומית למיילים של קודים, ומפתח אחיד לטלפון (אי אפשר לעקוף את המגבלה בכתיב אחר).

function mailCap_() { return foRate_('mailcap_day', 80, 86400); }

function edGet_(p) {
  if (p.find != null) {
    const o = edFind_(p.find);
    if (!o) return out({ ok: true, found: false });
    const m = edMailOf_(o.r);
    return out({ ok: true, found: true, id: edNorm_(o.r[3]), biz: edPub_(o.r), mail: m ? edMask_(m) : '' });
  }
  const canon = q => { const o = edFind_(q); return o ? edNorm_(o.r[3]) : String(q || '').trim(); };
  if (p.sendcode) { if (!mailCap_()) return out({ ok: false, error: 'limit' }); return edSend_(canon(p.sendcode)); }
  if (p.verify) return edVerify_(canon(p.verify), String(p.code || ''));
  return out({ ok: false });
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
  if (p.mode === 'fjoin') { if (!mailCap_()) return out({ ok: false, error: 'limit' }); return foJoinAny_(p); }
  if (p.mode === 'fver') return foVerAny_(p);
  if (p.mode === 'fupd') return foUpd_(p);
  if (p.mode === 'fciti') return foLocked_(p.topic) ? out({ ok: false, error: 'locked' }) : foCitiPost_(p);
  if (p.mode === 'flock') return foLock_(p);
  if (p.mode === 'fpost' && foLocked_(p.topic)) return out({ ok: false, error: 'locked' });
  if (/^f(post|sub|req|me|hide|pend|app|field|mem|kick|fhide)$/.test(p.mode || '')) return foPost_(p);
  if (p.mode === 'cat') { if (!foRate_('catday', 30, 86400)) return out({ ok: true }); return catPost_(p); }
  if (p.mode === 'remind') { if (!mailCap_()) return out({ ok: false, error: 'limit' }); return rmPost_(p); }
  if (p.mode === 'update') return edPost_(p);
  // טופס הצטרפות ציבורי: רק עסק חדש. עדכון עסק קיים עובר דרך אימות (mode=update)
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
