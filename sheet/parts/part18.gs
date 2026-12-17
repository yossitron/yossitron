// ===== חלק 18: מנהל עורך רק הודעות שלו (בהודעות של אחרים: מחיקה או אזהרה) =====
// קובץ אחרון בפרויקט – גובר על faMsgEdit_ שבחלק 17.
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
