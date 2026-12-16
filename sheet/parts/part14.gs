// ===== חלק 14: מייל קוד האימות – נוסח כללי, כפתור "לאישור בלחיצה" והעתקת הקוד =====
// קובץ קטן שנוסף אחרון: foJoin_ כאן מחליף את זה שבחלק 8 (אותה פעולה, רק הנוסח של המייל).
// הקוד משמש גם לפורום וגם למילוי אוטומטי בפרופיל, ולכן הנוסח לא מזכיר את הפורום.
// בלי const ברמת הקובץ, כדי שלא יתנגש עם הקבצים הקודמים.

function foJoin_(p) {
  const mail = String(p.email || '').trim().toLowerCase().slice(0, 120);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) return out({ ok: false, error: 'mail' });
  const n = foTxt_(p.name, 40), f = foTxt_(p.field, 60);
  if (n.length < 2 || f.length < 2) return out({ ok: false, error: 'missing' });
  const c = CacheService.getScriptCache(), key = rmSign_('fj|' + mail).slice(0, 30);
  if (!foRate_('fjn_' + key, 3, 1800)) return out({ ok: false, error: 'limit' });
  const code = String(Math.floor(100000 + Math.random() * 900000));
  c.put('fjc_' + key, JSON.stringify({ c: code, t: 0, n, f, b: foTxt_(p.biz, 60), ph: foTxt_(p.phone, 20), m: mail, ic: foIc_(p.ic) }), 600);
  MailApp.sendEmail({
    to: mail, name: 'ציטי – קהילת פלוס מינוס', subject: 'קוד האימות שלך בציטי: ' + code,
    htmlBody: rmMail_('אימות החשבון', 'שלום ' + rmEsc_(n) + ',<br><br>זה קוד האימות שלך בציטי:' +
      '<div style="margin:14px 0 4px;padding:14px;background:#FFF8E6;border-radius:10px;text-align:center;font-size:30px;font-weight:800;letter-spacing:6px;-webkit-user-select:all;user-select:all" dir="ltr">' + code + '</div>' +
      '<div style="text-align:center;font-size:13px;color:#6B6790">להעתקה: לחיצה ארוכה על הקוד</div><br>' +
      'הכי פשוט: לוחצים על הכפתור, והאימות נעשה לבד. אם הכפתור פותח מסך אחר, שם יופיע הקוד עם כפתור העתקה.<br>' +
      'הקוד בתוקף ל־10 דקות. אם לא ביקשת, אפשר להתעלם מהמייל.',
      [['לאישור בלחיצה', 'https://yossitron.github.io/yossitron/index.html?app=1&vc=' + code],
       ['להעתקת הקוד', 'https://yossitron.github.io/yossitron/index.html?app=1&vc=' + code + '&vk=1']])
  });
  return out({ ok: true });
}
