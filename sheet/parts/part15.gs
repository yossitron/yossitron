// ===== חלק 15: מייל "בקשת עדכון לאישור" – כפתור וואטסאפ לבעל העסק =====
// קובץ קטן שנוסף אחרון: edPost_ כאן מחליף את זה שבחלק 3 (אותה פעולה, רק המייל ליוסי).
// בנוסף ל"אשר עדכון" יש כפתור וואטסאפ עם הודעה מוכנה למספר שרשום במאגר (לא למספר החדש,
// כי אם הבקשה לא אמיתית, המספר החדש הוא של מי שביקש). אם ביקשו להחליף טלפון – גם כפתור למספר החדש.
// בלי const ברמת הקובץ, כדי שלא יתנגש עם הקבצים הקודמים.

function edWaNum_(ph) {
  let d = String(ph || '').replace(/\D/g, '');
  if (d.indexOf('972') === 0) return d;
  if (d.charAt(0) === '0') d = d.slice(1);
  return d.length >= 8 ? '972' + d : '';
}

function edWaHtml_(r, data) {
  const biz = String(r[2] || '').split(/ [–-] /)[0].trim();
  const msg = 'שלום, כאן יוסי ציטרון מקהילת פלוס מינוס. קיבלתי בקשה לעדכן את פרטי העסק "' + biz + '" במאגר העסקים של הקהילה. רק מוודא: זה אתה ששלחת את הבקשה?';
  const btn = (l, ph, n) => '<a href="' + rmEsc_('https://wa.me/' + n + '?text=' + encodeURIComponent(msg)) + '" style="display:block;margin:10px 0 0;background:#25D366;color:#fff;font-weight:800;text-decoration:none;text-align:center;padding:12px;border-radius:12px">' + rmEsc_(l) + '</a>';
  const n0 = edWaNum_(r[3]), n1 = edWaNum_(data.phone);
  return (n0 ? btn('וואטסאפ לבעל העסק', String(r[3]), n0) : '') + (n1 && n1 !== n0 ? btn('וואטסאפ למספר החדש', String(data.phone), n1) : '');
}

function edPost_(p) {
  if (p.website) return out({ ok: true });
  for (const k of ['name', 'phone', 'consent']) if (!p[k]) return out({ ok: false, error: 'missing ' + k });
  const id = edTokenOk_(p.token);
  if (id) { edApply_(id, p); return out({ ok: true, done: true }); }
  // בלי קוד: מותר רק לעסק שאין לו מייל לאימות, ואז זה עובר לאישור של יוסי
  const o = edFind_(p.id);
  if (!o) return out({ ok: false, error: 'notfound' });
  if (edMailOf_(o.r)) return out({ ok: false, error: 'needcode' });
  const ss = SS_();
  let ts = ss.getSheetByName(ED_TAB);
  if (!ts) {
    ts = ss.insertSheet(ED_TAB);
    ts.getRange(1, 1, 1, 6).setValues([['תאריך', 'עסק', 'טלפון במאגר', 'השינויים', 'נתונים', 'סטטוס']]);
    try { ts.setRightToLeft(true); ts.setFrozenRows(1); ts.getRange(1, 1, 1, 6).setFontWeight('bold').setBackground('#17123F').setFontColor('#FFD24A'); ts.getRange('C2:C').setNumberFormat('@'); } catch (e) {}
  }
  const data = {}; ED_KEYS.forEach(k => { if (p[k] != null) data[k] = rmClean_(p[k]); });
  const LBL = { name: 'שם', field: 'תחום', phone: 'טלפון', contact: 'פרטים', services: 'שירותים', audience: 'קהל יעד', unique: 'ייחוד', collab: 'שת"פ', email: 'מייל לאימות' };
  const COL = { field: 1, name: 2, phone: 3, services: 4, audience: 5, contact: 6, unique: 8, collab: 9 };
  const diff = Object.keys(LBL).filter(k => data[k] && (COL[k] == null || String(o.r[COL[k]]).trim() !== String(data[k]).trim()))
    .map(k => [LBL[k], COL[k] == null ? '' : String(o.r[COL[k]]), data[k]]);
  const nr = ts.getLastRow() + 1;
  ts.getRange(nr, 1, 1, 6).setValues([[new Date(), rmClean_(o.r[2]), "'" + o.r[3], diff.map(d => d[0] + ': ' + d[2]).join('\n'), JSON.stringify(data), 'ממתין']]);
  const link = ScriptApp.getService().getUrl() + '?edok=' + nr + '&t=' + rmSign_('edok|' + nr + '|' + edNorm_(o.r[3]));
  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    subject: 'בקשת עדכון לאישור: ' + o.r[2],
    htmlBody: rmMail_('בקשת עדכון לאישור', 'התקבלה בקשה לעדכן את <b>' + rmEsc_(o.r[2]) + '</b> (<span dir="ltr">' + rmEsc_(o.r[3]) + '</span>).<br>לעסק אין מייל לאימות, לכן העדכון מחכה לאישור שלך.<br><br>' +
      (diff.length ? diff.map(d => '<div style="margin:0 0 10px"><b>' + rmEsc_(d[0]) + '</b><br>' + (d[1] ? '<span style="color:#A33;text-decoration:line-through">' + rmEsc_(d[1]) + '</span><br>' : '') + '<span style="color:#1E7A46">' + rmEsc_(d[2]) + '</span></div>').join('') : 'לא שונה כלום.') +
      '<br>כדאי לוודא מול בעל העסק בוואטסאפ שהוא זה שביקש. הכפתור הירוק פותח הודעה מוכנה למספר שכבר רשום במאגר.' + edWaHtml_(o.r, data), [['אשר עדכון', link]])
  });
  return out({ ok: true, pending: true });
}
