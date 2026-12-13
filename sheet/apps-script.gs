// טופס הצטרפות לקהילת פלוס מינוס -> גיליון "עסקים", וגם מקור המאגר של ציטי.
// קוד קצר: טוען את הלוגיקה מהאתר (sheet/form-logic.js), כך שעדכונים לא דורשים הדבקה מחדש.
// מדביקים ב: הרחבות > Apps Script, שומרים, ופורסים כ"אפליקציית אינטרנט" (גרסה חדשה, אותה כתובת).
const KEY = 'PUT_KEY_HERE'; // מפתח קריאה לציטי בלבד (לא סיסמה של גוגל)
const SRC = 'https://raw.githubusercontent.com/yossitron/yossitron/gh-pages/sheet/form-logic.js';

function code_() {
  const cache = CacheService.getScriptCache(), props = PropertiesService.getScriptProperties();
  let s = cache.get('code');
  if (s) return s;
  try {
    const r = UrlFetchApp.fetch(SRC, { muteHttpExceptions: true });
    const t = r.getResponseCode() === 200 ? r.getContentText() : '';
    if (t.indexOf('function doPost') >= 0 && t.indexOf('function doGet') >= 0) {
      s = t;
      try { props.setProperty('code', s); } catch (e) {} // גיבוי: אם האתר לא זמין, עובדים עם הגרסה האחרונה
    }
  } catch (e) {}
  s = s || props.getProperty('code');
  if (s) try { cache.put('code', s, 300); } catch (e) {}
  return s;
}

function mod_() {
  return new Function('KEY', code_() + '\nreturn { doGet: doGet, doPost: doPost };')(KEY);
}

function doGet(e) { return mod_().doGet(e); }
function doPost(e) { return mod_().doPost(e); }

// לא נקרא אף פעם: רק כדי ש־Google תבקש את כל ההרשאות שהלוגיקה צריכה
function permissions_() {
  SpreadsheetApp.getActive(); MailApp.getRemainingDailyQuota(); LockService.getScriptLock();
  ContentService.createTextOutput(''); Session.getEffectiveUser(); UrlFetchApp.fetch(SRC);
}
