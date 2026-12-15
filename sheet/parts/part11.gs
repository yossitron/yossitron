// ===== חלק 11: לוח ניהול מלא למנהל (פורום + אפליקציה) =====
// קובץ חדש, נוסף אחרון: doPost כאן מחליף את של חלק 10 וכולל את כל המסלולים.
// כל פעולה כאן רק למנהל (מי שאומת עם המייל של בעל הגיליון).

function faU_(p) { const u = foWho_(p.token); return u && u.adm ? u : null; }
function faT_(v) { return v ? new Date(v).getTime() : 0; }

// סקירה: מספרים לכל הפורום והאפליקציה
function faStats_() {
  const T = foRows_(FY_T).filter(r => r[0]), M = foRows_(FY_M).filter(r => r[0]), U = foRows_(FY_U).filter(r => r[0] && String(r[7]) !== 'הוסר');
  const st = s => T.filter(r => String(r[5]) === s).length;
  const rs = SS_().getSheetByName(RM_TAB), rm = rs && rs.getLastRow() > 1 ? rs.getRange(2, 7, rs.getLastRow() - 1, 1).getValues().filter(r => String(r[0]) === 'ממתין').length : 0;
  const es = SS_().getSheetByName(ED_TAB), ed = es && es.getLastRow() > 1 ? es.getRange(2, 6, es.getLastRow() - 1, 1).getValues().filter(r => String(r[0]) !== 'אושר' && String(r[0]) !== 'נדחה').length : 0;
  let cats = 0; try { cats = foCats_().filter(c => c.st === 'ממתין').length; } catch (e) {}
  const week = Date.now() - 7 * 864e5;
  return out({ ok: true, s: {
    mem: U.length, memNew: U.filter(r => faT_(r[6]) > week).length,
    open: st('פתוח'), lock: st('נעול'), pend: st('ממתין') + cats, hidT: st('מוסתר'),
    msg: M.filter(r => String(r[7]) !== 'מוסתר').length, msgWeek: M.filter(r => String(r[7]) !== 'מוסתר' && faT_(r[6]) > week).length, hidM: M.filter(r => String(r[7]) === 'מוסתר').length,
    biz: edAll_().filter(o => o.r[1]).length, rm, ed
  } });
}

// כל הנושאים (כולל נעולים ומוסתרים)
function faTopics_() {
  return out({ ok: true, items: foRows_(FY_T).filter(r => r[0] && String(r[5]) !== 'ממתין' && String(r[5]) !== 'נדחה').map(r => ({
    id: String(r[0]), f: String(r[1]), t: String(r[2]), k: String(r[3]) === 'תת' ? 'sub' : 'main', p: String(r[4] || ''), st: String(r[5]), by: String(r[6] || ''), n: Number(r[9]) || 0, at: faT_(r[10] || r[8])
  })) });
}

// סל מחיקה: נושאים והודעות מוסתרים
function faBin_() {
  const T = foRows_(FY_T), tn = {}; T.forEach(r => tn[String(r[0])] = String(r[2]));
  const t = T.filter(r => String(r[5]) === 'מוסתר').map(r => ({ k: 't', id: String(r[0]), t: String(r[2]), f: String(r[1]), by: String(r[6] || ''), at: faT_(r[10] || r[8]) }));
  const m = foRows_(FY_M).filter(r => String(r[7]) === 'מוסתר').map(r => ({ k: 'm', id: String(r[0]), t: String(r[5]).slice(0, 140), f: tn[String(r[1])] || '', by: String(r[2] || ''), at: faT_(r[6]) }));
  return out({ ok: true, items: t.concat(m).sort((a, b) => b.at - a.at).slice(0, 150) });
}

// שחזור מהסל
function faRestore_(p) {
  const isMsg = p.kind === 'm', n = isMsg ? FY_M : FY_T, col = isMsg ? 8 : 6, rows = foRows_(n), i = rows.findIndex(r => String(r[0]) === String(p.id || ''));
  if (i < 0) return out({ ok: false, error: 'notfound' });
  foSheet_(n).getRange(i + 2, col).setValue(isMsg ? 'מוצג' : 'פתוח');
  if (isMsg) { const tr = foRows_(FY_T), k = tr.findIndex(r => String(r[0]) === String(rows[i][1])); if (k >= 0) foSheet_(FY_T).getRange(k + 2, 10).setValue((Number(tr[k][9]) || 0) + 1); }
  foBust_();
  return out({ ok: true });
}

// עריכת נושא: שם חדש ו/או העברה לתחום אחר (תתי־הנושאים עוברים איתו)
function faEdit_(p) {
  const sh = foSheet_(FY_T), rows = foRows_(FY_T), id = String(p.id || ''), i = rows.findIndex(r => String(r[0]) === id);
  if (i < 0) return out({ ok: false, error: 'notfound' });
  const t = foTxt_(p.title, 80), f = foTxt_(p.field, 60);
  if (t && t.length < 3) return out({ ok: false, error: 'title' });
  if (t) sh.getRange(i + 2, 3).setValue(t);
  if (f && f !== String(rows[i][1])) { sh.getRange(i + 2, 2).setValue(f); rows.forEach((r, k) => { if (String(r[4]) === id) sh.getRange(k + 2, 2).setValue(f); }); }
  foBust_();
  return out({ ok: true });
}

// עריכת הודעה של מישהו (תיקון ניסוח, הסרת פרטים)
function faMsgEdit_(p) {
  const rows = foRows_(FY_M), i = rows.findIndex(r => String(r[0]) === String(p.id || '')), x = foTxt_(p.text, 1500);
  if (i < 0) return out({ ok: false, error: 'notfound' });
  if (x.length < 2) return out({ ok: false, error: 'empty' });
  foSheet_(FY_M).getRange(i + 2, 6).setValue(x);
  return out({ ok: true });
}

// לקוחות שמחכים לאיש מקצוע (תזכורות)
function faRem_() {
  const rs = SS_().getSheetByName(RM_TAB);
  if (!rs || rs.getLastRow() < 2) return out({ ok: true, items: [] });
  const v = rs.getRange(2, 1, rs.getLastRow() - 1, 7).getValues();
  return out({ ok: true, items: v.map((r, i) => ({ row: i + 2, at: faT_(r[0]), q: String(r[1]), n: String(r[2]), ph: String(r[3]), m: String(r[4]), via: String(r[5]), st: String(r[6]) })).filter(x => x.q || x.n).reverse().slice(0, 100) });
}
function faRemSet_(p) {
  const rs = SS_().getSheetByName(RM_TAB), r = Number(p.row);
  if (!rs || !(r >= 2) || r > rs.getLastRow() || !/^(ממתין|נשלחה הודעה|סגור)$/.test(String(p.st || ''))) return out({ ok: false, error: 'notfound' });
  rs.getRange(r, 7).setValue(p.st);
  return out({ ok: true });
}

// עדכוני עסקים שמחכים לאישור (עסקים בלי מייל)
function faEd_() {
  const es = SS_().getSheetByName(ED_TAB);
  if (!es || es.getLastRow() < 2) return out({ ok: true, items: [] });
  const v = es.getRange(2, 1, es.getLastRow() - 1, 6).getDisplayValues();
  return out({ ok: true, items: v.map((r, i) => ({ row: i + 2, at: r[0], n: r[1], ph: r[2], d: r[3], st: r[5] })).filter(x => x.n && x.st !== 'אושר' && x.st !== 'נדחה').reverse() });
}
function faEdSet_(p) {
  const es = SS_().getSheetByName(ED_TAB), nr = Number(p.row);
  if (!es || !(nr >= 2) || nr > es.getLastRow()) return out({ ok: false, error: 'notfound' });
  const r = es.getRange(nr, 1, 1, 6).getDisplayValues()[0];
  if (r[5] === 'אושר' || r[5] === 'נדחה') return out({ ok: true });
  if (p.ok === '1') edApply_(edNorm_(r[2]), JSON.parse(r[4]));
  es.getRange(nr, 6).setValue(p.ok === '1' ? 'אושר' : 'נדחה');
  return out({ ok: true });
}

function faPost_(p) {
  if (!faU_(p)) return out({ ok: false, error: 'auth' });
  const m = p.mode;
  if (m === 'fastat') return faStats_();
  if (m === 'fatop') return faTopics_();
  if (m === 'fabin') return faBin_();
  if (m === 'fares') return faRestore_(p);
  if (m === 'faedit') return faEdit_(p);
  if (m === 'famsg') return faMsgEdit_(p);
  if (m === 'farem') return faRem_();
  if (m === 'faremset') return faRemSet_(p);
  if (m === 'faed') return faEd_();
  if (m === 'faedset') return faEdSet_(p);
  return out({ ok: false, error: 'notfound' });
}

function doPost(e) {
  const p = (e && e.parameter) || {};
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
// ✓ סוף חלק 11
