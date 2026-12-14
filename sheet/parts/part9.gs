// ===== חלק 9: ציטי בפורום + סגירת דיון =====
// חבר בפורום מבקש מציטי לענות בדיון, והתשובה נשמרת כהודעה של "ציטי".
// מנהל יכול לסגור דיון: הדיון נשאר לקריאה, ואי אפשר להגיב בו (סטטוס "נעול").
// קובץ קטן שנוסף אחרי חלק 8: doPost כאן מחליף את הקודם (אותם מסלולים + ציטי).
// בלי const חדשים, כדי שלא יתנגש עם הקבצים הקודמים.

function foCitiPost_(p) {
  if (p.website) return out({ ok: true });
  const u = foWho_(p.token);
  if (!u) return out({ ok: false, error: 'auth' });
  const tid = String(p.topic || ''), x = foTxt_(p.text, 2500);
  if (x.length < 2) return out({ ok: false, error: 'empty' });
  if (!foRate_('foc_' + u.id, 8, 600)) return out({ ok: false, error: 'limit' });
  const sh = foSheet_(FY_T), rows = foRows_(FY_T), i = rows.findIndex(r => String(r[0]) === tid && String(r[5]) === 'פתוח');
  if (i < 0) return out({ ok: false, error: 'notfound' });
  const now = new Date();
  foSheet_(FY_M).appendRow([foId_(), tid, 'ציטי', 'citi', 'לבקשת ' + u.n, x, now, 'מוצג']);
  sh.getRange(i + 2, 10, 1, 2).setValues([[(Number(rows[i][9]) || 0) + 1, now]]);
  foBust_();
  return out({ ok: true });
}

// כמו בחלק 8, אבל כולל דיונים נעולים (lk), ופרטי חבר לכרטיס הפרופיל (pp: תחום ותאריך הצטרפות, בלי מייל)
function foAll_() {
  const c = CacheService.getScriptCache(), hit = c.get('fo_all');
  if (hit) return JSON.parse(hit);
  const t = foRows_(FY_T).filter(r => r[0] && /^(פתוח|נעול)$/.test(String(r[5])))
    .map(r => ({ id: String(r[0]), f: String(r[1]), t: String(r[2]), k: String(r[3]) === 'תת' ? 'sub' : 'main', p: String(r[4] || ''), by: String(r[6] || ''), u: String(r[7] || ''), n: Number(r[9]) || 0, at: r[10] ? new Date(r[10]).getTime() : (r[8] ? new Date(r[8]).getTime() : 0), lk: String(r[5]) === 'נעול' ? 1 : 0 }));
  const m = {}, ics = {}, pp = {};
  foRows_(FY_U).forEach(r => { const f = String(r[3]); ics[String(r[0])] = foIc_(r[8]); if (r[0] && f && String(r[7]) !== 'הוסר') { (m[f] = m[f] || []).push({ id: String(r[0]), n: String(r[1]), b: String(r[4]), ic: foIc_(r[8]) }); pp[String(r[0])] = { f, at: r[6] ? new Date(r[6]).getTime() : 0 }; } });
  const o = { topics: t, members: m, ics, pp };
  try { c.put('fo_all', JSON.stringify(o), 120); } catch (e) {}
  return o;
}
// מנהל: סגירת דיון (on=1) או פתיחה מחדש (on=0)
function foLock_(p) {
  const u = foWho_(p.token);
  if (!u || !u.adm) return out({ ok: false, error: 'auth' });
  const rows = foRows_(FY_T), i = rows.findIndex(r => String(r[0]) === String(p.id || '') && /^(פתוח|נעול)$/.test(String(r[5])));
  if (i < 0) return out({ ok: false, error: 'notfound' });
  foSheet_(FY_T).getRange(i + 2, 6).setValue(p.on === '0' ? 'פתוח' : 'נעול');
  foBust_();
  return out({ ok: true });
}
function foLocked_(tid) { return foRows_(FY_T).some(r => String(r[0]) === String(tid || '') && String(r[5]) === 'נעול'); }

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.mode === 'fciti') return foLocked_(p.topic) ? out({ ok: false, error: 'locked' }) : foCitiPost_(p);
  if (p.mode === 'flock') return foLock_(p);
  if (p.mode === 'fpost' && foLocked_(p.topic)) return out({ ok: false, error: 'locked' });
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
// ✓ סוף חלק 9
