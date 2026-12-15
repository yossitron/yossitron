// חלק 12 – דיון ישר בתוך תחום (בלי נושא כללי). מחליף את foSub_ מחלק 8.
// קובץ חדש, אחרון בפרויקט. אין בו doPost/doGet, ולכן הניתוב של חלק 11 נשאר.
function foSub_(u, p) {
  const par = String(p.parent || ''), title = foTxt_(p.title, 80), first = foTxt_(p.text, 1500);
  if (title.length < 3) return out({ ok: false, error: 'title' });
  const all = foAll_().topics;
  let f = '', where = '';
  if (par) {
    const pt = all.filter(x => x.id === par && x.k === 'main')[0];
    if (!pt) return out({ ok: false, error: 'notfound' });
    f = pt.f; where = pt.t + ' (' + pt.f + ')';
  } else {
    f = foTxt_(p.field, 60);
    if (f.length < 2) return out({ ok: false, error: 'notfound' });
    where = f;
  }
  const sim = all.filter(x => x.f === f && x.k === 'sub').map(x => ({ id: x.id, t: x.t, k: x.k, p: x.p, s: foSim_(title, x.t) }))
    .filter(x => x.s >= 0.6).sort((a, b) => b.s - a.s).slice(0, 3);
  const force = p.force === '1';
  if (sim.length && !force) return out({ ok: false, similar: sim });
  if (!foRate_('fos_' + u.id, 5, 3600)) return out({ ok: false, error: 'limit' });
  const id = foId_(), now = new Date();
  foSheet_(FY_T).appendRow([id, f, title, 'תת', par, 'פתוח', u.n + (u.b ? ' – ' + u.b : ''), u.id, now, first ? 1 : 0, now]);
  if (first) foSheet_(FY_M).appendRow([foId_(), id, u.n, u.id, u.b, first, now, 'מוצג']);
  foBust_();
  const dup = force && sim.length;
  try {
    MailApp.sendEmail({ to: foMail_(), subject: (dup ? '⚠️ דיון שדומה לקיים: ' : 'דיון חדש בפורום: ') + title,
      htmlBody: rmMail_(dup ? 'נפתח דיון דומה לקיים' : 'דיון חדש בפורום',
        '<b>' + rmEsc_(title) + '</b><br>ב: ' + rmEsc_(where) + '<br>נפתח ע"י: ' + rmEsc_(u.n) + (u.b ? ' – ' + rmEsc_(u.b) : '') +
        (first ? '<br><br>' + rmEsc_(first).replace(/\n/g, '<br>') : '') +
        (dup ? '<br><br><b>ציטי הציע לו דיונים דומים, והוא בחר לפתוח בכל זאת:</b><br>' + sim.map(x => '• ' + rmEsc_(x.t)).join('<br>') : '') +
        '<br><br>כדי להסתיר: בגיליון, לשונית "' + FY_T + '", לשנות את הסטטוס ל"מוסתר".', []) });
  } catch (e) {}
  return out({ ok: true, id });
}
