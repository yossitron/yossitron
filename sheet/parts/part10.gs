// ===== חלק 10: אימות לפורום גם לפי טלפון + עדכון פרופיל החבר =====
// קובץ קטן שנוסף אחרי חלק 9: doPost כאן מחליף את הקודם (אותם מסלולים + fupd).
// fjoin / fver בלי מייל ועם טלפון: מוצאים את העסק במאגר לפי הטלפון ושולחים את הקוד למייל שלו.
// fupd: חבר מחובר מעדכן שם, עסק, תחום, טלפון ודמות (המייל לא משתנה כאן).
// בלי const חדשים, כדי שלא יתנגש עם הקבצים הקודמים.

function foPhMail_(ph) { const o = edFind_(ph); return { o, m: o ? edMailOf_(o.r) : '' }; }
function foJson_(res) { try { return JSON.parse(res.getContent()); } catch (e) { return { ok: false }; } }

function foJoinAny_(p) {
  let mask = '';
  if (!String(p.email || '').trim()) {
    const x = foPhMail_(p.phone);
    if (!x.o) return out({ ok: false, error: 'nophone' });
    if (!x.m) return out({ ok: false, error: 'nomail' });
    p.email = x.m; mask = edMask_(x.m); p.phone = x.o.r[3];
  } else if (!String(p.phone || '').trim()) {
    const o = edFind_(p.email); if (o) p.phone = String(o.r[3] || '');
  }
  const j = foJson_(foJoin_(p));
  if (j.ok && mask) j.mail = mask;
  return out(j);
}

function foVerAny_(p) {
  if (!String(p.email || '').trim()) {
    const x = foPhMail_(p.phone);
    if (!x.m) return out({ ok: false, error: 'expired' });
    p.email = x.m;
  }
  return foVerify_(p);
}

function foUpd_(p) {
  const u = foWho_(p.token);
  if (!u) return out({ ok: false, error: 'auth' });
  const sh = foSheet_(FY_U), rows = foRows_(FY_U), i = rows.findIndex(r => String(r[0]) === u.id);
  if (i < 0) return out({ ok: false, error: 'auth' });
  const r = rows[i], v = (x, max, old) => { x = foTxt_(x, max); return x || old; };
  const n = v(p.name, 40, r[1]), f = v(p.field, 60, r[3]), b = v(p.biz, 60, r[4]), ph = v(p.phone, 20, r[5]), ic = foIc_(p.ic) || r[8];
  sh.getRange(i + 2, 2).setValue(n);
  sh.getRange(i + 2, 4, 1, 3).setValues([[f, b, ph]]);
  sh.getRange(i + 2, 9).setValue(ic);
  try { CacheService.getScriptCache().remove('fow_' + rmSign_('fo|' + String(p.token)).slice(0, 30)); } catch (e) {}
  foBust_();
  return out({ ok: true, n: String(n), f: String(f) });
}

function doPost(e) {
  const p = (e && e.parameter) || {};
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
// ✓ סוף חלק 10
