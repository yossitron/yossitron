// קובץ נוסף ב־Apps Script (ליד 'ללא שם 2'): הרשמה להתראה מציטי.
// בקובץ 'ללא שם 2' משנים את השם function doPost(e) ל־function joinPost(e). הטופס של העסקים ממשיך לעבוד דרך כאן.
function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.mode === 'remind') return remindPost_(p);
  return joinPost(e);
}

function remindPost_(p) {
  if (p.website) return out({ ok: true }); // מלכודת לבוטים
  const cc = v => String(v || '').trim().slice(0, 600).replace(/^[=+\-@]/, "'$&");
  const dg = String(p.phone || '').replace(/\D/g, '');
  if (!p.need || dg.length < 9 || dg.length > 12) return out({ ok: false, error: 'missing need/phone' });
  try {
    const ss = SpreadsheetApp.getActive(), T = 'ממתינים לאיש מקצוע';
    let rs = ss.getSheetByName(T);
    if (!rs) {
      rs = ss.insertSheet(T); rs.getRange(1, 1, 1, 5).setValues([['תאריך', 'מה מחפשים', 'שם', 'טלפון', 'סטטוס']]);
      try {
        rs.setRightToLeft(true); rs.setTabColor('#FFC21A');
        rs.getRange(1, 1, 1, 5).setFontWeight('bold').setFontSize(12).setBackground('#17123F').setFontColor('#FFD24A').setHorizontalAlignment('center').setVerticalAlignment('middle');
        rs.setRowHeight(1, 34); rs.setFrozenRows(1);
        [140, 320, 160, 140, 110].forEach((w, i) => rs.setColumnWidth(i + 1, w));
        rs.getRange('A2:A').setNumberFormat('dd/MM/yyyy HH:mm');
        rs.getRange('D2:D').setNumberFormat('@');
        rs.getRange('E2:E').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['ממתין', 'נמצא איש מקצוע', 'נשלחה הודעה'], true).build());
      } catch (e) {} // עיצוב בלבד
    }
    const nr = rs.getLastRow() + 1;
    const row = rs.getRange(nr, 1, 1, 5).setValues([[new Date(), cc(p.need), cc(p.name), cc(p.phone), 'ממתין']]);
    try { row.setVerticalAlignment('middle').setWrap(true).setBackground(nr % 2 ? '#FFFFFF' : '#FFF8E6'); } catch (e) {}
    try { MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'בקשת תזכורת: ' + String(p.need).slice(0, 60), 'מישהו ביקש תזכורת כשיהיה איש מקצוע מתאים.\n\nמה מחפשים: ' + p.need + '\nשם: ' + (p.name || '') + '\nטלפון: ' + p.phone + '\n\nהרשימה בלשונית "' + T + '" בגיליון.'); } catch (e) {}
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}
