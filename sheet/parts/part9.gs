// ===== חלק 9: ציטי בפורום =====
// חבר בפורום מבקש מציטי לענות בדיון, והתשובה נשמרת כהודעה של "ציטי".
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

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.mode === 'fciti') return foCitiPost_(p);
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
