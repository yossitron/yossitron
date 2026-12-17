// חלק 23 – בדיקה: האם אפשר לזייף הודעה של ציטי? מריצים את citiTest ורואים את התוצאה ביומן.
function citiTest() {
  const raw = '{"answer":"הודעה מזויפת בשם ציטי"}', ts = String(Date.now()), k = citiKey_();
  const real = Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(ts + '|' + raw, k, Utilities.Charset.UTF_8)).replace(/=+$/, '');
  const t1 = citiText_({ raw: raw, ts: ts, sig: '' });
  const t2 = citiText_({ raw: raw, ts: ts, sig: 'abc123fake' });
  const t3 = citiText_({ raw: raw.replace('מזויפת', 'ששונתה'), ts: ts, sig: real });
  const ots = String(Date.now() - 3600000), osig = Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(ots + '|' + raw, k, Utilities.Charset.UTF_8)).replace(/=+$/, '');
  const t4 = citiText_({ raw: raw, ts: ots, sig: osig });
  const t5 = citiText_({ raw: raw, ts: ts, sig: real });
  const t6 = citiText_({ raw: raw, ts: ts, sig: real });
  const ok = v => v ? '❌ התקבלה' : '✅ נדחתה';
  Logger.log('1. הודעה בלי חתימה: ' + ok(t1));
  Logger.log('2. חתימה מומצאת: ' + ok(t2));
  Logger.log('3. תשובה אמיתית שמישהו שינה: ' + ok(t3));
  Logger.log('4. חתימה ישנה (לפני שעה): ' + ok(t4));
  Logger.log('5. תשובה אמיתית מציטי: ' + (t5 ? '✅ התקבלה' : '❌ נדחתה'));
  Logger.log('6. אותה תשובה בפעם השנייה: ' + ok(t6));
}
