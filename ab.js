/* משחק: מי מוכר יותר? שני שלטים, שתי שיחות או שתי מודעות, ובוחרים מה עובד. הכול בדפדפן. */
(function(){
'use strict';
var root=document.getElementById('ab');if(!root)return;
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var MOB=matchMedia('(max-width:760px)');
var CAR=rm?'img/citi-car.webp':'img/citi-car-anim.webp';
var fine=matchMedia('(pointer:fine)').matches;
var WA='https://wa.me/972585671970?text=';
var ONE={sign:'שלט',chat:'שיחה',ad:'מודעה'};
var YES=['בול!','בדיוק ככה!','עין של מקצוען!','ציטי מוריד את הכובע!','זה מוכר!'],NO=['כמעט!','פספוס קטן.','קרוב, אבל לא.','הפעם לא, אבל עכשיו תזכרו.'];
function pickOne(a){return a[Math.floor(Math.random()*a.length)]}
var NOUN={sign:'בשלט',chat:'בשיחה',ad:'במודעה'};
var TYPES={sign:'שלט חנות',chat:'שיחת מכירה',ad:'מודעה בעיתון'};
function fmt(s){return esc(s).replace(/\d[\d־-]*\d/g,function(m){return /[־-]/.test(m)?'<bdi dir="ltr">'+m.replace(/־/g,'-')+'</bdi>':m})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* כל סבב: שתי אפשרויות. good = האינדקס של האפשרות שמוכרת יותר. p = שם העיקרון. */
var R=[
 /* ---- שלטים ---- */
 {t:'sign',d:1,tp:'brand',sec:['food'],s:'הריח לא מגיע לרחוב. השלט צריך להביא אותו.',p:'מסר אחד',q:'איזה שלט יכניס יותר אנשים?',ctx:'עוברים ברגל, מבט של שנייה.',
  o:[{busy:'מאפיית הכפר',sm:'מאפים טריים, לחמים, עוגות, עוגיות, בורקסים, פיתות, לחמניות, מגשי אירוח והזמנות לאירועים. כשר למהדרין. פתוח א׳ עד ה׳ 6:00 עד 20:00'},{big:'לחם חם.',sm:'כל בוקר מ־6:00'}],good:1,
  w:'בשנייה וחצי העין קולטת שלוש או ארבע מילים, לא רשימה. "לחם חם" מייצר תמונה וריח, ומכניס פנימה. את כל שאר המוצרים הלקוח יגלה בתוך החנות.',l:'לשלט יש תפקיד אחד: לעצור ולהכניס. מסר אחד בלבד.'},
 {t:'sign',d:2,tp:'brand',sec:['fashion','service'],s:'אותו רחוב, אותו מחיר. רק אחת מלאה בהורים.',p:'מיצוב לנישה',q:'לאן יבואו הורים עם ילדים?',ctx:'שתיהן גוזרות ילדים באותו מחיר.',
  o:[{big:'מספרת שלום',sm:'תספורות לכל המשפחה · גברים, נשים וילדים'},{big:'תספורת בלי בכי',sm:'כיסא מכונית, סרט מצויר ומדבקה בסוף'}],good:1,
  w:'"לכל המשפחה" מנסה לדבר עם כולם, ולכן לא מדבר עם אף אחד. השלט השני פוגע בדיוק בפחד של ההורה, ונותן לו סיבה לבחור דווקא בו, גם אם הוא גוזר גם מבוגרים.',l:'מי שמדבר לכולם לא נבחר על ידי אף אחד. בוחרים קהל.'},
 {t:'sign',d:2,tp:'mkt',sec:['fashion'],s:'אחד מוכר משקפיים. השני רק נשמע מרשים.',p:'תועלת מול תכונה',q:'איזה שלט ימכור יותר?',ctx:'העוברים כבר יודעים שהם צריכים משקפיים.',
  o:[{big:'משקפיים תוך שעה',sm:'בדיקת ראייה ומסגרת, וחוזרים הביתה רואים'},{big:'מעבדה ממוחשבת',sm:'טכנולוגיה מתקדמת לליטוש עדשות'}],good:0,
  w:'"מעבדה ממוחשבת" היא תכונה: מה יש לעסק. "תוך שעה" היא תועלת: מה הלקוח מקבל. הלקוח לא קונה מעבדה, הוא קונה לצאת מהקניון עם משקפיים על האף.',l:'מוכרים את מה שהלקוח מקבל, לא את מה שיש לך.'},
 {t:'sign',d:1,tp:'brand',sec:['elec','service'],s:'שלט מהמם. אבל מהתחנה ממול רואים משהו?',p:'קריאוּת ממרחק',q:'איזה שלט ייקרא מעבר לכביש?',ctx:'אותו טקסט, 20 מטר מהמדרכה ממול.',
  o:[{big:'תיקון טלפונים',sm:'במקום, תוך 30 דקות',fancy:true},{big:'תיקון טלפונים',sm:'במקום, תוך 30 דקות'}],good:1,
  w:'שלט "יפה" באותיות דקות, מסולסלות ובניגוד חלש נעלם במרחק. מה שקובע הוא ניגוד חזק בין הטקסט לרקע ואות עבה ופשוטה. העיצוב משרת את הקריאה, לא להפך.',l:'ניגוד ועובי אות לפני יופי.'},
 {t:'sign',d:1,tp:'ads',sec:['food'],s:'נהג ב־60 קמ״ש. יש לכם שנייה אחת.',p:'שבע מילים',q:'איזה שלט יביא נהגים לקפה?',ctx:'שלט ליד צומת, תנועה מהירה.',
  o:[{big:'קפה. 2 דק׳ מכאן.',sm:'פנייה ראשונה ימינה ←'},{busy:'בית קפה ומסעדה חלבית ״הגבעה״',sm:'ארוחות בוקר, סלטים, פסטות, טוסטים, מאפים, קינוחים, משקאות חמים וקרים, חניה, אירועים קטנים, משלוחים'}],good:0,
  w:'נהג קורא בערך שבע מילים בזמן שהוא חולף. השלט הראשון עונה על שלוש השאלות היחידות שמעניינות אותו: מה, כמה רחוק ואיך מגיעים. את השני אי אפשר לקרוא בלי לעצור את האוטו.',l:'שלט דרכים: עד שבע מילים, ופעולה ברורה.'},

 /* ---- שיחות מכירה ---- */
 {t:'chat',d:2,tp:'sales',sec:['home'],s:'״אני מחפש מזרן.״ יש לכם עשר שניות.',p:'אבחון לפני המלצה',q:'מי יסגור את העסקה?',ctx:'הלקוח לא מכיר את הסוגים.',
  o:[{n:'אבי',m:[['c','שלום, אני מחפש מזרן.'],['s','יש לנו 40 דגמים! קפיצים, ויסקו, לטקס, היברידי. עכשיו מבצע 1+1 ו־12 תשלומים.'],['c','אה... וואו. אני אסתובב קצת.']]},
     {n:'בני',m:[['c','שלום, אני מחפש מזרן.'],['s','בשמחה. על איזה צד אתה ישן בדרך כלל?'],['c','על הצד. ולפעמים כואב לי הגב בבוקר.'],['s','אז תשכב רגע על זה. הוא רך בכתפיים ותומך בגב. איך זה מרגיש?']]}],good:1,
  w:'יותר מדי אפשרויות משתקות את הלקוח, והוא בורח "להסתובב". בני אבחן קודם, ואז הציע פתרון אחד שמתחבר לבעיה שהלקוח עצמו אמר בקול. קשה להגיד לא למשהו שמתאים בדיוק למה שאמרת.',l:'קודם אבחון, אחר כך המלצה אחת.'},
 {t:'chat',d:3,tp:'sales',sec:['elec','home'],s:'״זה יקר לי.״ הארנק כבר ביד.',p:'ערך לפני הנחה',q:'מי ימכור בלי לשרוף מחיר?',ctx:'מכונת כביסה. הלקוחה כמעט סגרה.',
  o:[{n:'דודי',m:[['c','זה יקר לי.'],['s','בסדר, אני מוריד לך 20%. רק אל תספרי לאף אחד 😉'],['c','רגע, אז כמה זה באמת שווה?']]},
     {n:'רחלי',m:[['c','זה יקר לי.'],['s','אני מבינה. יקר לעומת מה?'],['c','לעומת הדגם הפשוט.'],['s','זה חוסך מים, שקט, ועם אחריות לחמש שנים. יוצא בערך 2 ש״ח ליום. רוצה שנעמיד אותם זה ליד זה?']]}],good:1,
  w:'הנחה מיידית מלמדת את הלקוחה שהמחיר היה מנופח, ומעלה חשד לגבי כל השאר. רחלי ביררה מול מה המחיר "יקר", ואז פירקה אותו לערך יומי. ההתנגדות לא הייתה למחיר אלא לחוסר בהירות לגבי מה מקבלים.',l:'על "יקר" עונים בערך ובהשוואה, לא בהנחה.'},
 {t:'chat',d:3,tp:'sales',sec:['service'],s:'״אני צריך לחשוב על זה.״',p:'צעד הבא מוגדר',q:'מי ימשיך את המכירה?',ctx:'פגישה על סלוגן לעסק.',
  o:[{n:'שמעון',m:[['c','נשמע טוב, אני צריך לחשוב על זה.'],['s','בטח, תחשוב בנחת. יום טוב!']]},
     {n:'יעל',m:[['c','נשמע טוב, אני צריך לחשוב על זה.'],['s','בטח. מה הדבר העיקרי שאתה רוצה לבדוק?'],['c','בעיקר את התקציב.'],['s','אשלח לך עכשיו שתי חבילות עם מחיר. נדבר ביום חמישי בעשר?']]}],good:1,
  w:'"אני צריך לחשוב" כמעט תמיד מסתיר ספק אחד ספציפי. יעל חשפה אותו, טיפלה בו, וקבעה צעד הבא עם יום ושעה. שיחה שנגמרת בלי צעד הבא היא שיחה שנגמרה.',l:'כל שיחה נסגרת בצעד הבא, עם תאריך.'},
 {t:'chat',d:3,tp:'sales',sec:['service'],s:'״כמה עולה אתר?״',p:'עיגון מחיר',q:'איזו תשובה תביא עסקה גדולה?',ctx:'בעל עסק בלי מושג במחירים.',
  o:[{n:'אורי',m:[['c','כמה עולה אצלכם אתר?'],['s','6,000 ש״ח.'],['c','וואו. אני אבדוק עוד הצעות.']]},
     {n:'מיכל',m:[['c','כמה עולה אצלכם אתר?'],['s','יש שלוש חבילות: בסיס ב־3,500, מומלצת ב־6,000 עם חנות וקידום, ופרימיום ב־11,000.'],['s','רוב העסקים בגודל שלך בוחרים את המומלצת.'],['c','אז כנראה המומלצת.']]}],good:1,
  w:'מחיר בודד נמדד מול כלום, ולכן נראה גבוה. כשיש חבילה יקרה יותר, האמצעית נראית סבירה (עיגון), והמשפט "רוב העסקים בגודל שלך" נותן ללקוח אישור חברתי לבחור בה.',l:'שלוש אפשרויות ועוגן גבוה הופכים את האמצעית לבחירה טבעית.'},
 {t:'chat',d:2,tp:'sales',sec:['elec'],s:'אבא נבוך מול מדף טלפונים.',p:'תכונה ← תועלת',q:'מי מדבר בשפה שלו?',ctx:'הלקוח לא מבין במפרטים.',
  o:[{n:'גיל',m:[['c','למה דווקא הטלפון הזה?'],['s','מעבד שמונה ליבות, 12 ג׳יגה זיכרון, מצלמה של 50 מגה־פיקסל עם צמצם 1.8.'],['c','אהה... ומה זה אומר?']]},
     {n:'שירה',m:[['c','למה דווקא הטלפון הזה?'],['s','יש לך ילדים קטנים? הוא מצלם חד גם באולם חשוך, בהופעה של הגן.'],['c','זה בדיוק מה שתמיד יוצא לי מטושטש!']]}],good:1,
  w:'גיל מנה תכונות, והלקוח נשאר עם "ומה זה אומר?". שירה תרגמה את אותה מצלמה לרגע בחיים של הלקוח. אנשים לא קונים מפרט, הם קונים את התמונה שתהיה להם.',l:'כל תכונה מתורגמת לרגע בחיים של הלקוח.'},

 /* ---- מודעות ---- */
 {t:'ad',d:1,tp:'ads',sec:['*'],s:'רוב הקוראים קוראים רק כותרת.',p:'כותרת בגוף שני',q:'איזו מודעה תביא טלפונים?',ctx:'עלון שכונתי, קליניקת פיזיותרפיה.',
  o:[{h:'פיזיותרפיה מתקדמת',b:'שיטות טיפול חדשניות, צוות מקצועי ומנוסה, ציוד חדיש. קליניקה מאובזרת במיקום מרכזי.',cta:'לפרטים: 02־000־0000'},
     {h:'כואב לך הגב <span class="np-mark">כבר בבוקר?</span>',b:'רוב המטופלים שלנו מרגישים הבדל אחרי שלושה טיפולים. הטיפול הראשון כולל אבחון מלא.',cta:'תורים השבוע: 02־000־0000'}],good:1,
  w:'80% מהקוראים קוראים רק כותרת. "מתקדמת" ו"חדשנית" כותבות כל הקליניקות. שאלה בגוף שני גורמת לקורא שכואב לו להגיד "זה אני", והגוף נותן לו סיבה להתקשר השבוע.',l:'הכותרת עושה 80% מהעבודה. כותבים אותה אל הקורא.'},
 {t:'ad',d:3,tp:'mkt',sec:['*'],s:'הקוראים בבית, עם קפה וזמן.',p:'אורך לפי ההחלטה',q:'איזו מודעה תמלא את הקורס?',ctx:'8 מפגשים ב־880 ש״ח.',
  o:[{h:'קורס בישול',b:'נרשמים עכשיו!',cta:'02־000־0000'},
     {h:'8 ערבים, <span class="np-mark">8 ארוחות שבת</span>',small:['כל ערב מבשלים מנה שלמה ולוקחים הביתה','ימי שני 19:30, במרכז הקהילתי','קבוצה של 12 משתתפים בלבד','880 ש״ח לכל הקורס, כולל חומרי גלם'],cta:'שריון מקום: 02־000־0000'}],good:1,
  w:'כאן דווקא הארוכה מנצחת. ככל שההחלטה יקרה ומחייבת יותר, הקורא צריך יותר מידע כדי להגיד כן: מתי, איפה, כמה ומה יוצא לו. קצר מתאים לשלט ולקנייה ספונטנית, לא להתחייבות של חודשיים.',l:'כמה לכתוב? כמה שההחלטה דורשת.'},
 {t:'ad',d:1,tp:'ads',sec:['elec','home'],s:'אותו מזגן, אותו מחיר.',p:'הנעה לפעולה',q:'איזו מודעה תצלצל?',ctx:'לפני הקיץ, אותו עמוד בעיתון.',
  o:[{h:'מבצע מזגנים!',b:'המחירים הכי טובים בעיר. התקנה מקצועית ושירות אמין.',cta:'לפרטים נוספים'},
     {h:'מזגן שקט, <span class="np-mark">מותקן תוך 48 שעות</span>',b:'כולל פירוק הישן ופינוי. שלחו "מזגן" בוואטסאפ וקבלו מחירון תוך דקה.',cta:'וואטסאפ: 058־000־0000'}],good:1,
  w:'"לפרטים נוספים" משאיר לקורא להבין לבד מה לעשות, ורוב האנשים לא יעשו כלום. המודעה השנייה נותנת הבטחה שאפשר לבדוק (48 שעות) ופעולה אחת, קלה ומיידית: מילה אחת בוואטסאפ.',l:'פעולה אחת, קלה, עם תמורה מיידית.'},
 {t:'ad',d:2,tp:'mkt',sec:['service'],s:'כל אינסטלטור ״הכי טוב״.',p:'הוכחה חברתית ספציפית',q:'מי נראה אמין יותר?',ctx:'שתי מודעות של אותו בעל מקצוע.',
  o:[{h:'הלקוחות שלנו מרוצים!',b:'שירות ברמה הגבוהה ביותר. שביעות רצון של 100%.',cta:'02־000־0000'},
     {h:'״הגיעו תוך שעה וסידרו את הדוד לפני שבת״',b:'רחל לוי, בית שמש',cta:'אינסטלציה ש. אוחיון · 02־000־0000'}],good:1,
  w:'"100% שביעות רצון" נשמע כמו פרסומת, כי זו פרסומת. ציטוט עם שם, עיר ופרט קטן ("לפני שבת") נשמע כמו אדם אמיתי שאפשר לבדוק. ההוכחה משכנעת לפי מידת הפירוט שלה.',l:'המלצה עם שם, מקום ופרט אחד מדויק.'},
 {t:'ad',d:3,tp:'mkt',sec:['*'],s:'אותו מחיר, שני ניסוחים.',p:'מסגור מחיר',q:'איזה ניסוח יביא הרשמות?',ctx:'מנוי שנתי לחדר כושר.',
  o:[{h:'מנוי שנתי ב־1,095 ש״ח',b:'חדר כושר מאובזר, חוגים וסאונה.',cta:'הרשמה: 02־000־0000'},
     {h:'<span class="np-mark">3 ש״ח ביום.</span> פחות מקפה.',b:'מנוי שנתי עם חדר כושר מאובזר, חוגים וסאונה.',cta:'הרשמה: 02־000־0000'}],good:1,
  w:'1,095 ש״ח נמדד מול חשבון הבנק. 3 ש״ח ביום נמדד מול קפה, שהקורא קונה בלי לחשוב. אותו מחיר בדיוק, אבל המסגור קובע מול מה משווים אותו.',l:'המחיר נשפט לפי מה שמשווים אליו. בוחרים את ההשוואה.'},
 {t:'ad',d:2,tp:'mkt',sec:['*'],s:'מספר אחד הופך פרסומת להוכחה.',p:'מספרים מדויקים',q:'מה ישכנע משפחות לעבור?',ctx:'חברת חשמל, עיתון מקומי.',
  o:[{h:'מאות לקוחות מרוצים',b:'כבר עברו אלינו וחוסכים כסף בכל חודש.',cta:'בדיקת חיסכון: 02־000־0000'},
     {h:'1,247 משפחות בבית שמש',b:'כבר עברו אלינו. החיסכון הממוצע: 41 ש״ח בחודש.',cta:'בדיקת חיסכון: 02־000־0000'}],good:1,
  w:'"מאות" ו"חוסכים" הם מילים עגולות שכל אחד יכול לכתוב. 1,247 ו־41 ש״ח נשמעים כמו מספרים שמישהו באמת ספר, ולכן הם אמינים יותר. וגם "בבית שמש" אומר לקורא: אנשים כמוך.',l:'מספר מדויק אמין יותר ממספר עגול.'},
 /* ---- שאלות נוספות (2.12) ---- */
 {t:'sign',d:2,tp:'brand',sec:['food'],s:'שלושה דוכני פלאפל באותו שוק.',p:'סיפור במקום סופרלטיב',q:'איזה דוכן ייזכר?',ctx:'כולם מטגנים, כולם במחיר דומה.',
  o:[{big:'פלאפל',sm:'הכי טעים בעיר!'},{big:'הפלאפל של סבתא מתימן',sm:'מטוגן מול העיניים'}],good:1,
  w:'"הכי טעים בעיר" כותבים כולם, ולכן אף אחד לא מאמין. סיפור קונקרטי נותן ללקוח מה לזכור ומה לספר לחבר. כשכל הדוכנים דומים, זוכרים את זה שיש לו סיפור.',l:'סופרלטיב לא נזכר. סיפור נזכר.'},
 {t:'chat',d:1,tp:'sales',sec:['food'],s:'לקוחה קונה עוגת שוקולד.',p:'הצעה ממוקדת',q:'מי מכר יותר?',ctx:'היא מזכירה שזה ליום הולדת.',
  o:[{n:'רוני',m:[['c','אני לוקחת את העוגה הזאת, ליום הולדת.'],['s','בבקשה. עוד משהו?'],['c','לא, תודה.']]},
     {n:'תמר',m:[['c','אני לוקחת את העוגה הזאת, ליום הולדת.'],['s','איזה כיף! לכתוב עליה את השם? זה בלי תוספת. ויש נרות זיקוקים ב־5 ש״ח.'],['c','וואו, כן! תכתבי "מזל טוב נועה", ותני שני נרות.']]}],good:1,
  w:'על "עוד משהו?" התשובה האוטומטית היא "לא". הצעה שמתחברת למה שהלקוחה עושה מוסיפה ערך אמיתי. הקנייה הנוספת מרגישה כמו שירות, לא כמו דחיפה.',l:'לא שואלים "עוד משהו?". מציעים את הדבר הבא הנכון.'},
 {t:'ad',d:2,tp:'mkt',sec:['food'],s:'מסעדה חדשה בשכונה. איך ממלאים שולחנות?',p:'למה אני, ולמה עכשיו',q:'איזו מודעה תמלא את המסעדה?',ctx:'עלון שכונתי, שבוע הפתיחה.',
  o:[{h:'פתחנו מסעדה חדשה!',b:'מגוון מנות, אווירה נעימה ומחירים טובים. מחכים לכם.',cta:'הזמנות: 02־000־0000'},
     {h:'השף מהמלון, <span class="np-mark">עכשיו בשכונה</span>',b:'עסקית ב־69 ש״ח, א׳ עד ה׳ בצהריים. בשבוע הראשון הקינוח עלינו.',cta:'שולחן להיום: 02־000־0000'}],good:1,
  w:'"מגוון", "אווירה נעימה" ו"מחירים טובים" הם דברים שאי אפשר לבדוק. השנייה נותנת סיבה לסמוך (שף מהמלון), מחיר מדויק, וסיבה לבוא דווקא השבוע.',l:'כל מודעה עונה על שתי שאלות: למה אני, ולמה עכשיו.'},
 {t:'chat',d:1,tp:'svc',sec:['food'],s:'לקוח קבוע, פעם שלישית השבוע.',p:'לקוח חוזר',q:'אצל מי הוא יקנה מחר?',ctx:'בית קפה, בוקר עמוס.',
  o:[{n:'עידו',m:[['c','הפוך גדול, בבקשה.'],['s','12 ש״ח. תודה, יום טוב.']]},
     {n:'אורי',m:[['c','הפוך גדול, בבקשה.'],['s','כמו תמיד! פעם שלישית השבוע, נכון? הקפה הבא עליי. אני אורי.'],['c','וואו, תודה אורי! נתראה מחר.']]}],good:1,
  w:'להביא לקוח חדש עולה פי כמה מלשמור על לקוח קיים. כשקוראים ללקוח בשם, זוכרים את ההרגל שלו ונותנים מחווה קטנה בזמן הנכון, קנייה מקרית הופכת להרגל. זה שיווק שעולה שקל וחצי.',l:'הלקוח הכי זול להשיג הוא זה שכבר בא.'},
 {t:'sign',d:1,tp:'ads',sec:['fashion'],s:'חלון ראווה בקניון. מאות עוברים בשעה.',p:'הצעה בלי כוכבית',q:'איזה שלט יכניס לחנות?',ctx:'סוף עונה, שתי חנויות בגדים צמודות.',
  o:[{busy:'מבצעים! הנחות! סוף עונה!',sm:'1+1 על פריטים נבחרים* · *בכפוף לתקנון, עד גמר המלאי, לא כולל קולקציה חדשה'},{big:'כל השמלות ב־99 ₪',sm:'רק עד שבת'}],good:1,
  w:'כוכבית ו"פריטים נבחרים" מעוררים חשד, ו"הנחות!" לא אומר כמה. מחיר אחד ברור ותאריך סיום עונים מיד על "כמה" ו"עד מתי", וזה מה שמכניס לחנות.',l:'הצעה טובה מבינים בלי כוכבית.'},
 {t:'chat',d:2,tp:'sales',sec:['fashion'],s:'״זה לא יושב עליי טוב...״',p:'אמינות לפני מכירה',q:'למי הלקוחה תחזור?',ctx:'מודדת שמלה מול המראה.',
  o:[{n:'ליאת',m:[['c','זה לא יושב עליי טוב...'],['s','מה פתאום! זה מהמם עלייך, ממש!'],['c','אה... אני לא בטוחה. אחשוב על זה.']]},
     {n:'נועה',m:[['c','זה לא יושב עליי טוב...'],['s','את צודקת, הגזרה הזאת לא מחמיאה לכתפיים. רגע.'],['s','תמדדי את זו, עם צווארון V.'],['c','וואו, זאת כן! ואם אמרת לי על הקודמת, אני סומכת עלייך.']]}],good:1,
  w:'הלקוחה רואה את עצמה במראה, ולכן מחמאה אוטומטית רק מורידה את האמון. מוכרת שאומרת "לא" כשמשהו לא מתאים מרוויחה אמון. ואז ה"כן" שלה שווה מכירה, היום וגם בפעם הבאה.',l:'למוכר שמוכן להגיד "לא מתאים", מאמינים כשהוא אומר "מושלם".'},
 {t:'ad',d:3,tp:'mkt',sec:['fashion'],s:'כל קוסמטיקאית "מוסמכת ומנוסה".',p:'הלקוח הוא הגיבור',q:'איזו מודעה תביא לקוחות חדשות?',ctx:'מגזין נשים מקומי.',
  o:[{h:'קוסמטיקאית מוסמכת, 15 שנות ניסיון',b:'טיפולי פנים, הסרת שיער ואיפור ערב. חומרים מהשורה הראשונה.',cta:'לתיאום: 02־000־0000'},
     {h:'"סוף סוף אני <span class="np-mark">יוצאת בלי מייקאפ</span>"',b:'רינה, 34, אחרי 6 טיפולי אקנה. רוצה לשמוע מה עשינו? אבחון עור ראשון בחינם.',cta:'וואטסאפ: 058־000־0000'}],good:1,
  w:'הראשונה מדברת על העסק. השנייה מדברת על התוצאה, דרך אישה שהקוראת יכולה לזהות בה את עצמה. ציטוט עם שם, גיל ומספר טיפולים משכנע יותר מכל תעודה, והאבחון החינמי מוריד את הסיכון לפנות.',l:'לא מספרים כמה אתם טובים. מראים מה קרה ללקוח.'},
 {t:'ad',d:3,tp:'mkt',sec:['home'],s:'ספה ב־5,000 ש״ח, נקנית באינטרנט.',p:'היפוך סיכון',q:'איזו מודעה תמכור יותר ספות?',ctx:'הלקוח לא יכול לשבת עליה לפני שקונה.',
  o:[{h:'ספות איכותיות במחירים משתלמים',b:'מבחר עצום של ספות בד ועור. משלוח לכל הארץ.',cta:'לקטלוג המלא'},
     {h:'ישנים עליה 30 לילות. <span class="np-mark">לא אהבתם? אנחנו לוקחים.</span>',b:'ספה נפתחת עם מזרן קשיח. המשלוח וההחזרה עלינו.',cta:'הזמנה: 058־000־0000'}],good:1,
  w:'בקנייה יקרה הלקוח מפחד לטעות יותר משהוא רוצה לחסוך. כשהעסק לוקח את הסיכון על עצמו, הפחד נעלם. בפועל מעטים מחזירים, אבל הרבה יותר אנשים קונים.',l:'מורידים מהלקוח את הסיכון, והוא אומר כן.'},
 {t:'chat',d:1,tp:'sales',sec:['home','service'],s:'״ראיתי את המודעה. כמה עולה מטבח?״',p:'לא נותנים שיעורי בית',q:'מי יגיע לפגישה?',ctx:'שיחת טלפון ראשונה.',
  o:[{n:'משה',m:[['c','ראיתי את המודעה. כמה עולה מטבח?'],['s','תלוי. תשלח לי מידות במייל ואחזור אליך.'],['c','אה... טוב, אני אמדוד מתישהו.']]},
     {n:'אלי',m:[['c','ראיתי את המודעה. כמה עולה מטבח?'],['s','תלוי בגודל. אני יכול לבוא מחר ב־18:00 למדוד, בחינם, ותקבל הצעה במקום. מתאים?'],['c','כן, מחר מעולה.']]}],good:1,
  w:'"תשלח מידות במייל" מעביר את העבודה ללקוח, והוא לא יעשה אותה. מי שלוקח על עצמו את הצעד הבא, עם יום ושעה, הופך שיחת בירור לפגישה.',l:'לא נותנים ללקוח שיעורי בית. לוקחים את הצעד הבא בעצמכם.'},
 {t:'sign',d:2,tp:'brand',sec:['home'],s:'משתלה בכניסה לעיר.',p:'עונים על הפחד',q:'איזה שלט יכניס יותר אנשים?',ctx:'רוב העוברים "לא טיפוסים של צמחים".',
  o:[{busy:'משתלת הגפן',sm:'עציצים, צמחי בית וגינה, אדמה, דשנים, כלי גינון וקישוט'},{big:'צמחים שלא מתים',sm:'גם למי שאין אצבע ירוקה'}],good:1,
  w:'רוב האנשים לא קונים צמחים כי הם בטוחים שהצמח ימות להם. השלט השני עונה בדיוק על הפחד הזה, והופך "זה לא בשבילי" ל"אולי בכל זאת".',l:'מוצאים למה לא קונים, ועונים על זה בשלט.'},
 {t:'ad',d:3,tp:'mkt',sec:['home','service'],s:'מתווך. כולם "מקצועיים, עם ניסיון".',p:'נותנים ערך קודם',q:'איזו מודעה תביא יותר בעלי דירות?',ctx:'בעלי דירות שעוד לא החליטו אם להשכיר.',
  o:[{h:'תיווך נדל״ן מקצועי',b:'השכרה ומכירה, ליווי אישי וניסיון של 20 שנה.',cta:'02־000־0000'},
     {h:'<span class="np-mark">3 טעויות</span> שעולות לבעלי דירות חודש שכירות',b:'כדאי לקרוא לפני שמפרסמים. מדריך קצר בחינם, ישר לוואטסאפ.',cta:'שלחו "מדריך" ל־058־000־0000'}],good:1,
  w:'מי שמתלבט אם להשכיר עוד לא מחפש מתווך, אבל הוא בטוח לא רוצה להפסיד חודש שכירות. המדריך החינמי מביא פניות בדיוק ברגע ההחלטה, והופך את המתווך למומחה עוד לפני השיחה הראשונה.',l:'קודם נותנים ערך, אחר כך מבקשים.'},
 {t:'sign',d:2,tp:'brand',sec:['elec'],s:'מעבדת מחשבים ברחוב צדדי.',p:'מדברים על הבעיה',q:'איזה שלט יכניס יותר?',ctx:'העוברים לא מחפשים מחשב חדש.',
  o:[{big:'מחשבים ואלקטרוניקה',sm:'מכירה · תיקון · שדרוג'},{big:'המחשב איטי?',sm:'בדיקה בחינם תוך 10 דקות'}],good:1,
  w:'"מחשבים ואלקטרוניקה" מתאר את החנות. "המחשב איטי?" מתאר את הלקוח. מי שהמחשב מציק לו מזהה את עצמו מיד, והבדיקה החינמית מורידה את החשש להיכנס.',l:'שלט שמתאר את הבעיה של הלקוח עוצר יותר משלט שמתאר את העסק.'},
 {t:'chat',d:3,tp:'sales',sec:['elec','service'],s:'״מישהו אחר נתן לי 300 ש״ח פחות.״',p:'משווים תפוחים לתפוחים',q:'מי יסגור בלי לשרוף מחיר?',ctx:'חשמלאי, החלפת לוח חשמל.',
  o:[{n:'יוסף',m:[['c','מישהו אחר נתן לי 300 ש״ח פחות.'],['s','בסדר, אני מוריד 300. רק בשבילך.'],['c','רגע... אז למה ביקשת יותר מלכתחילה?']]},
     {n:'דני',m:[['c','מישהו אחר נתן לי 300 ש״ח פחות.'],['s','בהצעה שלו כלולים אישור בודק ושנה אחריות בכתב? אצלי כן. אם אצלו גם, לך עליו בלב שלם.'],['c','האמת שלא שאלתי... אצלך זה בטוח כלול?'],['s','בכתב, בהצעה. שולח לך עכשיו.']]}],good:1,
  w:'הורדת מחיר מיידית מאשרת ללקוח שהמחיר היה מנופח. דני השווה את ההצעות על אותו בסיס, הראה מה כלול, ואפילו הזמין את הלקוח ללכת למתחרה, וזה בנה אמון. לרוב ההצעה "הזולה" פשוט כוללת פחות.',l:'לפני שמורידים מחיר, בודקים מה בדיוק משווים.'},
 {t:'ad',d:2,tp:'ads',sec:['service'],s:'מורה פרטי. אפריל, לפני הבגרויות.',p:'פוגשים את הרגע',q:'איזו מודעה תתמלא?',ctx:'קבוצת הורים בוואטסאפ.',
  o:[{h:'מורה פרטי למתמטיקה',b:'ניסיון רב, יחס אישי, לכל הרמות.',cta:'052־000־0000'},
     {h:'בגרות במתמטיקה <span class="np-mark">בעוד 6 שבועות?</span>',b:'12 שיעורים שמכסים את כל החומר, עם מבחני תרגול. נשארו 4 מקומות.',cta:'לשריון: 052־000־0000'}],good:1,
  w:'לפני מבחן ההורים לחוצים, והמודעה השנייה פוגשת אותם בדיוק ברגע הזה: מועד, תוכנית ברורה ומקומות מוגבלים. הראשונה נכונה בכל ימות השנה, ולכן לא גורמת לפעול באף יום.',l:'מודעה שמדברת על הרגע של הלקוח נענית עכשיו.'},
 {t:'sign',d:1,tp:'brand',sec:['service'],s:'משרד בקומת קרקע, רחוב ראשי.',p:'אומרים מה עושים',q:'איזה שלט יביא לקוחות?',ctx:'רואה חשבון, אלפי עוברים ביום.',
  o:[{big:'אלפא פתרונות בע״מ',sm:'פתרונות מתקדמים לעסקים ולפרטיים'},{big:'מחזירים לך כסף ממס הכנסה',sm:'רואה חשבון · בדיקה ראשונה בחינם'}],good:1,
  w:'"פתרונות מתקדמים" יכול להיות כל דבר, ולכן לא אומר כלום. העובר צריך להבין בשנייה מה העסק נותן לו. "מחזירים לך כסף" מדבר בשפה שלו, ומי שזה נוגע לו נכנס.',l:'אם צריך להסביר מה העסק עושה, השלט נכשל.'},
 {t:'chat',d:2,tp:'svc',sec:['elec','home'],s:'״המכונה שקניתי לפני שבוע לא עובדת!״',p:'תלונה היא הזדמנות',q:'מי ישמור את הלקוח?',ctx:'לקוח כועס בטלפון, יום חמישי.',
  o:[{n:'שלומי',m:[['c','המכונה שקניתי לפני שבוע לא עובדת!'],['s','זה כבר לא אצלנו. תתקשר למעבדה של היבואן.'],['c','יופי. בפעם האחרונה שאני קונה אצלכם.']]},
     {n:'אסף',m:[['c','המכונה שקניתי לפני שבוע לא עובדת!'],['s','אוי, ממש לא נעים, ועוד לפני שבת. אני מתאם לך טכנאי למחר בבוקר, ואם צריך, מחליפים.'],['c','וואו, לא ציפיתי. תודה!']]}],good:1,
  w:'לקוח שהתלונה שלו טופלה מהר ובאדיבות נשאר נאמן, לפעמים אפילו יותר מלקוח שמעולם לא נתקל בבעיה. "זה לא אצלנו" אולי נכון טכנית, אבל הלקוח זוכר מי עזר לו.',l:'תלונה שטופלה טוב שווה יותר מעשר מודעות.'},
 {t:'sign',d:1,tp:'svc',sec:['fashion','service'],s:'שלט על הדלת. העסק סגור.',p:'מדברים אל הלקוח',q:'איזה שלט ישאיר את הלקוח אצלכם?',ctx:'מספרה, אחרי שעות הפתיחה.',
  o:[{busy:'שעות פתיחה',sm:'א׳ עד ה׳ 9:00 עד 13:00 ו־16:00 עד 19:00 · ו׳ 9:00 עד 12:00 · בחגים לפי הודעה · אין כניסה עם אוכל · לא להשאיר עגלות'},{big:'נתראה מחר 🙂',sm:'סגור? וואטסאפ, ונחזור אליכם תוך שעה'}],good:1,
  w:'שלט מלא באיסורים ובשעות מדבר אל הלקוח כמו אל בעיה. השני מקבל אותו בחיוך, וגם כשהעסק סגור נותן לו דרך להשאיר פנייה. לקוח שמצא דלת סגורה לא צריך ללכת למתחרה.',l:'גם דלת סגורה יכולה להביא לקוח.'},
 {t:'chat',d:3,tp:'svc',sec:['food'],s:'״המשלוח מאחר ארבעים דקות!״',p:'לוקחים אחריות',q:'מי יקבל הזמנה גם בשבוע הבא?',ctx:'מסעדה, ערב עמוס.',
  o:[{n:'גלעד',m:[['c','המשלוח מאחר ארבעים דקות!'],['s','השליח בדרך. יש עומס, זה לא בשליטתנו.'],['c','ממש לא מקובל.']]},
     {n:'מאיה',m:[['c','המשלוח מאחר ארבעים דקות!'],['s','אתה צודק, זה הרבה. ההזמנה יוצאת עכשיו, דמי המשלוח עלינו ואני מוסיפה קינוח. סליחה.'],['c','אוקיי... זה הוגן. תודה.']]}],good:1,
  w:'"זה לא בשליטתנו" מעביר את הבעיה ללקוח. לקיחת אחריות, התנצלות ופיצוי קטן שמגיע לפני שהלקוח מבקש הופכים חוויה רעה לסיפור טוב. פיצוי של 15 ש״ח זול בהרבה מלקוח שעוזב ומביקורת של כוכב אחד.',l:'לוקחים אחריות, ומפצים לפני שמבקשים.'}
];

/* הדמויות של האתר מארחות כל סוג סבב */
var HOST={sign:{n:'ר׳ משה',img:'shlomi',say:'השלט שלי צריך עזרה. איזה מהשניים?'},chat:{n:'מיקי',img:'miki',say:'הקשיבו לשתי השיחות. מי מוכר?'},ad:{n:'מודי',img:'modi',say:'שתי מודעות בעמוד שלי. איזו תעבוד?'}};
var MODE='classic',LIVES=3,lives=3,TSEC=15,tmr=null,tEnd=0;
/* הגדרות משחק: רמה, אורך ונושא */
var LEVELS={beg:{n:'מתחיל',ic:'🌱',c:5,d:1,t:0,lives:0,s:'5 צמתים · שאלות קלות · בלי שעון ובלי הגבלת טעויות'},adv:{n:'בינוני',ic:'🚗',c:8,d:2,t:10,lives:5,s:'8 צמתים · שאלות בינוניות · 10 שניות · 5 טעויות'},pro:{n:'מתקדם',ic:'🏆',c:12,d:3,t:5,lives:3,s:'12 צמתים · שאלות קשות · 5 שניות · 3 טעויות'},custom:{n:'בחירה ידנית',ic:'🎛',s:'אורך, קושי, זמן וטעויות'}};
var CD={0:'מעורב',1:'קל',2:'בינוני',3:'קשה'},CT={0:'בלי שעון',20:'20 ש׳',10:'10 ש׳',5:'5 ש׳'},LN={short:'5 צמתים',mid:'8 צמתים',long:'12 צמתים'},CL={0:'בלי הגבלה',1:'טעות אחת',3:'3 טעויות',5:'5 טעויות'};
function lvl(){var L=LEVELS[CFG.lv];return CFG.lv==='custom'?{c:LENS[CFG.len].c,d:+CFG.cd,t:+CFG.ct,lives:+CFG.cl}:L}
var LENS={short:{n:'קצר',c:5},mid:{n:'בינוני',c:8},long:{n:'ארוך',c:12}};
var TOPICS={all:{n:'הכול',ic:'🎲'},sales:{n:'מכירות',ic:'💬'},mkt:{n:'שיווק',ic:'📣'},brand:{n:'מיתוג',ic:'✨'},ads:{n:'פרסום',ic:'📰'},svc:{n:'שירות לקוחות',ic:'🤝'}};
var SECS={all:{n:'כל העסקים',ic:'🏙'},food:{n:'מזון',ic:'🍞'},elec:{n:'חשמל ואלקטרוניקה',ic:'🔌'},fashion:{n:'אופנה ויופי',ic:'👗'},home:{n:'בית וריהוט',ic:'🛋'},service:{n:'שירותים ובעלי מקצוע',ic:'🧰'}};
var CTLS={arrows:{n:'חיצים',ic:'↔️',d:'לוחצים על חץ, והאוטו פונה'},click:{n:'לחיצה',ic:'👆',d:'נוגעים במה שמוכר יותר'},drag:{n:'הזזה',ic:'✋',d:'גוררים את האוטו לצד הנכון'},tilt:{n:'הטיה',ic:'📱',d:'מטים את הטלפון, בלי מגע'}};
var CAN_TILT='DeviceOrientationEvent' in window&&matchMedia('(pointer:coarse)').matches;
/* בתוך מסגרת (כמו התצוגה ב־claude.ai) הדפדפן חוסם את חיישן התנועה. מציגים הטיה רק כשהיא באמת זמינה */
var IN_FRAME=true;try{IN_FRAME=window.self!==window.top}catch(e){}
var TILT_LIVE=false;
if(CAN_TILT)addEventListener('deviceorientation',function probe(e){if(e.gamma!=null){TILT_LIVE=true;removeEventListener('deviceorientation',probe);}});
function tiltOK(){return CAN_TILT&&(TILT_LIVE||!IN_FRAME)}
var CFG={ctl:'click',tp:'all',lv:'beg',cd:2,ct:10,cl:3,len:'mid',sec:'all'};
try{var sv=JSON.parse(localStorage.getItem('ab-cfg2')||'{}');[['ctl',CTLS],['tp',TOPICS],['lv',LEVELS],['cd',CD],['ct',CT],['cl',CL],['len',LENS],['sec',SECS]].forEach(function(x){if(sv[x[0]]!=null&&x[1][sv[x[0]]])CFG[x[0]]=sv[x[0]]})}catch(e){}
if(CFG.ctl==='tilt'&&!CAN_TILT)CFG.ctl='drag';
function saveCfg(){try{localStorage.setItem('ab-cfg2',JSON.stringify(CFG))}catch(e){}}
function deckLen(){return Math.min(lvl().c,R.length)}
var N=99,deck=[],i=0,score=0,streak=0,best=0,learned=[],hits=0,stat={},busy=false;

/* איש מכירות: תווית מחיר עם פנים, בהשראת הדמויות של האתר */
function guy(c,mood,acc){
 var mouth=mood==='happy'?'<path d="M24 47q8 8 16 0" stroke="#2A1A0E" stroke-width="3" fill="#C94A5A" stroke-linecap="round"/>':mood==='sad'?'<path d="M25 51q7-6 14 0" stroke="#2A1A0E" stroke-width="3" fill="none" stroke-linecap="round"/>':'<path d="M26 48h12" stroke="#2A1A0E" stroke-width="3" stroke-linecap="round"/>';
 var brow=mood==='sad'?'<path d="M18 26l8 3M46 26l-8 3" stroke="#2A1A0E" stroke-width="2.5" stroke-linecap="round"/>':'';
 var eyes=acc==='glasses'?'<circle cx="23" cy="36" r="7.5" fill="#fff" stroke="#2A1A0E" stroke-width="2.5"/><circle cx="41" cy="36" r="7.5" fill="#fff" stroke="#2A1A0E" stroke-width="2.5"/><path d="M30.5 36h3" stroke="#2A1A0E" stroke-width="2.5"/>':'<circle cx="23" cy="36" r="6.5" fill="#fff"/><circle cx="41" cy="36" r="6.5" fill="#fff"/>';
 var py=mood==='sad'?38:36;
 return '<svg class="guy '+mood+'" viewBox="0 0 64 72" aria-hidden="true"><path d="M12 14h40l6 10v38a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6V24z" fill="'+c+'" stroke="#2A1A0E" stroke-width="2.5"/><circle cx="32" cy="17" r="3.5" fill="#0F1B3D" stroke="#2A1A0E" stroke-width="2"/><path d="M32 13V3" stroke="#C79A3A" stroke-width="2.5" stroke-linecap="round"/>'+eyes+'<circle cx="23" cy="'+py+'" r="3" fill="#2A1A0E"/><circle cx="41" cy="'+py+'" r="3" fill="#2A1A0E"/>'+brow+'<circle cx="15" cy="45" r="3.5" fill="#F0476B" opacity=".35"/><circle cx="49" cy="45" r="3.5" fill="#F0476B" opacity=".35"/>'+mouth+(acc==='tie'?'<path d="M29 58h6l-3 9z" fill="#F0476B" stroke="#2A1A0E" stroke-width="2"/>':'')+'</svg>'}

function shuffle(a){for(var k=a.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=a[k];a[k]=a[j];a[j]=t}return a}
function buildDeck(){
 /* קודם השאלות שמתאימות לתחום העסק, לנושא ולקושי, ואז השאר. מהקל לקשה */
 var dl=lvl().d;
 var out=shuffle(R.slice()).map(function(r){var sc=(CFG.sec==='all'||r.sec.indexOf('*')>-1||r.sec.indexOf(CFG.sec)>-1?4:0)+(CFG.tp==='all'||r.tp===CFG.tp?3:0)+(dl?2-Math.min(2,Math.abs(r.d-dl)):0);return{r:r,sc:sc}}).sort(function(a,b){return b.sc-a.sc}).slice(0,deckLen()).map(function(x){return x.r});
 out=shuffle(out).sort(function(a,b){return a.d-b.d});
 return out.map(function(r){var flip=Math.random()<.5;return{r:r,o:flip?[r.o[1],r.o[0]]:r.o,good:flip?1-r.good:r.good}})}

function trio(lit){
 return '<div class="ab-trio">'+['sign','chat','ad'].map(function(t){var h=HOST[t],on=lit&&lit[t];
  return '<figure class="ab-ch'+(on?' on':'')+'"><img src="img/'+h.img+'-'+(on?'glow':'sad')+'.webp" alt="'+h.n+(on?' זוהר':' עצוב')+'" width="720" height="1024"><figcaption>'+h.n+'</figcaption></figure>'}).join('')+'</div>'}

/* ===== צלילים: מוזיקת רקע, ניצחון, כישלון. נוצרים בדפדפן עם Web Audio ===== */
var Snd=(function(){
 var AC=window.AudioContext||window.webkitAudioContext,ac=null,master=null,musicBus=null,timer=null,step=0,nextT=0,on=true;
 try{on=localStorage.getItem('ab-sound')!=='off'}catch(e){}
 var BPM=92,S16=60/BPM/4;
 function hz(n){return 440*Math.pow(2,(n-69)/12)}
 function init(){if(!AC)return false;if(!ac){ac=new AC();master=ac.createGain();master.gain.value=on?.9:0;master.connect(ac.destination);
  var comp=ac.createDynamicsCompressor();comp.connect(master);master._in=comp;
  musicBus=ac.createGain();musicBus.gain.value=.32;musicBus.connect(comp)}
  if(ac.state==='suspended')ac.resume();return true}
 function out(){return master._in}
 function note(n,t,d,o){o=o||{};var g=ac.createGain(),os=ac.createOscillator();os.type=o.type||'triangle';os.frequency.setValueAtTime(hz(n),t);
  if(o.slide)os.frequency.exponentialRampToValueAtTime(hz(n+o.slide),t+d);
  var v=o.vol||.3,a=o.att||.01;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+d);
  var dst=o.bus||out();
  if(o.lp){var f=ac.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(o.lp,t);if(o.lpTo)f.frequency.exponentialRampToValueAtTime(o.lpTo,t+d);os.connect(f);f.connect(g)}else os.connect(g);
  g.connect(dst);os.start(t);os.stop(t+d+.05)}
 function noise(t,d,v,hp){var b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),c=b.getChannelData(0);for(var k=0;k<c.length;k++)c[k]=Math.random()*2-1;
  var s=ac.createBufferSource();s.buffer=b;var f=ac.createBiquadFilter();f.type='highpass';f.frequency.value=hp||6000;var g=ac.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);
  s.connect(f);f.connect(g);g.connect(musicBus);s.start(t)}
 /* מוזיקה: Am - F - C - G, לילה בירושלים, עם קצב רך */
 var CH=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],BASS=[45,41,48,43];
 var MEL=[76,null,72,null,74,76,null,79, 77,null,76,74,72,null,74,null, 72,null,76,null,79,null,76,74, 74,null,71,null,74,72,71,null];
 function sched(){
  if(!ac)return;
  if(root.closest('.pg').hidden||document.hidden){return}
  while(nextT<ac.currentTime+.15){
   var bar=Math.floor(step/16)%4,s=step%16,t=nextT;
   if(s===0||s===8)note(BASS[bar],t,S16*7,{type:'sine',vol:.5,bus:musicBus});
   if(s%4===2){CH[bar].forEach(function(n){note(n+12,t,S16*2.5,{type:'triangle',vol:.07,lp:2400,bus:musicBus})})}
   var mi=(Math.floor(step/2))%MEL.length;if(step%2===0&&MEL[mi]&&Math.floor(step/64)%2===1)note(MEL[mi],t,S16*3,{type:'sine',vol:.12,bus:musicBus});
   if(s%2===0)noise(t,.04,s%4===0?.05:.025);
   if(s===4||s===12)noise(t,.12,.06,1800);
   step++;nextT+=S16}}
 function music(play){if(!init())return;if(play){if(timer)return;nextT=ac.currentTime+.05;musicBus.gain.cancelScheduledValues(ac.currentTime);musicBus.gain.setTargetAtTime(.32,ac.currentTime,.3);timer=setInterval(sched,40)}
  else{if(!timer)return;clearInterval(timer);timer=null;musicBus.gain.setTargetAtTime(0,ac.currentTime,.25)}}
 function duck(){if(!ac)return;var t=ac.currentTime;musicBus.gain.cancelScheduledValues(t);musicBus.gain.setValueAtTime(musicBus.gain.value,t);musicBus.gain.linearRampToValueAtTime(.08,t+.05);musicBus.gain.setTargetAtTime(.32,t+1.2,.4)}
 function seq(ns,gap,o){if(!init())return;duck();var t=ac.currentTime+.02;ns.forEach(function(n,k){if(n!=null)note(n,t+k*gap,o.d||gap*1.6,o)})}
 return{
  start:function(){music(true)},stop:function(){music(false)},
  win:function(){seq([72,76,79,84],.09,{type:'triangle',vol:.28});if(ac){var t=ac.currentTime+.4;[88,91].forEach(function(n,k){note(n,t+k*.06,.6,{type:'sine',vol:.1})})}},
  lose:function(){seq([67,63],.22,{type:'sawtooth',vol:.14,lp:1400,lpTo:400,d:.5,slide:-1})},
  tick:function(){if(!init())return;note(93,ac.currentTime,.05,{type:'square',vol:.05})},
  buzz:function(){seq([43,43],.18,{type:'square',vol:.12,lp:900,d:.3})},
  victory:function(){music(false);seq([60,64,67,72,null,67,72,76,79],.12,{type:'triangle',vol:.26,d:.4});if(ac){var t=ac.currentTime+1.1;[60,64,67,72].forEach(function(n){note(n,t,1.6,{type:'sine',vol:.08})})}},
  over:function(){music(false);seq([67,66,65,64,null,52],.28,{type:'sawtooth',vol:.12,lp:1200,lpTo:300,d:.6})},
  isOn:function(){return on},
  toggle:function(){on=!on;try{localStorage.setItem('ab-sound',on?'on':'off')}catch(e){}if(init())master.gain.setTargetAtTime(on?.9:0,ac.currentTime,.05);return on}
 }})();
function sndBtn(){return '<button type="button" class="ab-snd" aria-pressed="'+Snd.isOn()+'" aria-label="'+(Snd.isOn()?'השתקת צלילים':'הפעלת צלילים')+'">'+(Snd.isOn()?'🔊':'🔇')+'</button>'}
root.addEventListener('click',function(e){var b=e.target.closest('.ab-snd');if(!b)return;var o=Snd.toggle();b.textContent=o?'🔊':'🔇';b.setAttribute('aria-pressed',o);b.setAttribute('aria-label',o?'השתקת צלילים':'הפעלת צלילים')});

function intro(){preload();
 root.innerHTML='<div class="ab-intro">'+road('intro')+
 '<div class="ab-vid" aria-hidden="true"><video '+(rm?'':'autoplay ')+'muted loop playsinline preload="metadata" poster="videos/road-loop.jpg" src="videos/road-loop.mp4"></video><img class="ab-vid-car" src="'+CAR+'" alt="" width="220" height="335"></div>'+'<div class="ab-intro-t">'+
 '<p class="ab-kick">לילה אחד בירושלים</p><h2 class="serif" tabindex="-1">העיר איבדה את הקול</h2>'+
 '<p>ציטי יוצא לדרך. בכל צומת: לאן נוסעים? מה מוכר יותר?</p>'+trio(null)+
 '<div class="ab-wzn"><button type="button" class="ab-wzb" id="ab-back">→ חזרה</button><span class="ab-wzs"></span></div><div class="ab-cfg wz">'+grp('ctl','צורה',CTLS,function(k,o){return o.ic+' '+o.n+'<small>'+o.d+'</small>'},function(k){return k!=='tilt'||CAN_TILT})+
 grp('tp','נושא',TOPICS,function(k,o){return o.ic+' '+o.n})+
 grp('lv','רמה',LEVELS,function(k,o){return o.ic+' '+o.n+'<small>'+o.s+'</small>'})+
 '<fieldset class="ab-grp ab-cus"><legend>בחירה ידנית</legend>'+mini('len','אורך',LN)+mini('cd','קושי השאלות',CD)+mini('ct','זמן לכל צומת',CT)+mini('cl','כמה טעויות מותר',CL)+'<button type="button" class="btn p big" id="ab-cus-ok">המשך ←</button></fieldset>'+
 grp('sec','תחום העסק',SECS,function(k,o){return o.ic+' '+o.n})+'</div>'+
 '<p class="ab-sum" aria-live="polite"></p>'+
 '<div class="ab-modes one"><button class="btn p big" type="button" id="ab-go">🔑 מתניעים</button></div></div></div>';
 function mini(key,label,set){return '<p class="ab-ml">'+label+'</p><div class="ab-chips ab-mini">'+Object.keys(set).map(function(k){return '<label class="ab-chip"><input type="radio" name="ab-'+key+'" value="'+k+'"'+(String(CFG[key])===k?' checked':'')+'><span>'+set[k]+'</span></label>'}).join('')+'</div>'}
 function grp(key,label,set,lab,ok){return '<fieldset class="ab-grp"><legend>'+label+'</legend><div class="ab-chips">'+Object.keys(set).filter(ok||function(){return 1}).map(function(k){return '<label class="ab-chip"><input type="radio" name="ab-'+key+'" value="'+k+'"'+(CFG[key]===k?' checked':'')+'><span>'+lab(k,set[k])+'</span></label>'}).join('')+'</div></fieldset>'}
 function sum(){var L=LEVELS[CFG.lv],v=lvl(),C=CTLS[CFG.ctl];root.querySelector('.ab-sum').innerHTML='<b>'+L.ic+' '+L.n+'</b> · '+deckLen()+' צמתים · '+TOPICS[CFG.tp].n+' · '+SECS[CFG.sec].n+'<br>'+C.ic+' '+C.n+' · '+(v.lives?'❤'.repeat(v.lives):'∞ בלי הגבלת טעויות')+' · '+(v.t?'⏱ '+v.t+' ש׳':'בלי שעון')}
 var gs=[].slice.call(root.querySelectorAll('.ab-grp')),cur=0,sm=root.querySelector('.ab-sum'),go=root.querySelector('.ab-modes'),bk=document.getElementById('ab-back'),st=root.querySelector('.ab-wzs');
 function vis(){return gs.filter(function(g){return !g.classList.contains('ab-cus')||CFG.lv==='custom'})}
 function show(){var v=vis(),done=cur>=v.length;gs.forEach(function(g){g.hidden=true});if(!done)v[cur].hidden=false;sm.hidden=go.hidden=!done;bk.style.visibility=cur?'visible':'hidden';st.textContent=done?'מוכנים לצאת לדרך':'שלב '+(cur+1)+' מתוך '+v.length;if(done)sum()}
 document.getElementById('ab-cus-ok').onclick=function(){cur++;show();root.querySelector('.ab-wzn').scrollIntoView({block:'start',behavior:rm?'auto':'smooth'})};
 bk.onclick=function(){if(cur>0){cur--;show()}};
 root.querySelector('.ab-cfg').addEventListener('click',function(e){var t=e.target;if(t.matches('input[type=radio]')&&t.name){CFG[t.name.slice(3)]=t.value;saveCfg();if(t.closest('.ab-cus'))return;var c=cur;setTimeout(function(){if(cur===c){cur++;show();root.querySelector('.ab-wzn').scrollIntoView({block:'start',behavior:rm?'auto':'smooth'})}},220)}});
 show();
 document.getElementById('ab-go').onclick=function(){start()}}
/* הטיית הטלפון: הרשאה (באייפון חייבת לבוא מלחיצה), והאזנה לחיישן */
var TILT=false,tiltV=0,tiltSeen=false,tiltOn=false;
function onOri(e){if(e.gamma==null)return;var a=(screen.orientation&&screen.orientation.angle!=null)?screen.orientation.angle:(window.orientation||0);
 tiltV=a===90?e.beta:(a===-90||a===270)?-e.beta:a===180?-e.gamma:e.gamma;tiltSeen=true}
function useTilt(){
 if(!tiltOn){tiltOn=true;addEventListener('deviceorientation',onOri)}
 var D=window.DeviceOrientationEvent;
 if(D&&typeof D.requestPermission==='function')D.requestPermission().then(function(r){if(r!=='granted')TILT=false}).catch(function(){TILT=false})}
function start(){var L=lvl(),dr=CFG.ctl!=='click';TILT=CFG.ctl==='tilt'&&tiltOK();if(TILT)useTilt();MODE=dr?'drive':L.t?'pro':'classic';LIVES=L.lives;TSEC=L.t||(dr?40:15);root.classList.toggle('ab-notime',!L.t);root.classList.toggle('ab-arrows',CFG.ctl==='arrows');Snd.start();lives=LIVES||Infinity;stopT();deck=buildDeck();i=0;score=0;streak=0;best=0;hits=0;learned=[];stat={sign:[0,0],chat:[0,0],ad:[0,0]};round(true)}

function signHTML(o){
 var txt=o.big?'<span class="big">'+esc(o.big)+'</span>'+(o.sm?'<span class="sm">'+fmt(o.sm)+'</span>':''):'<span class="busy"><b>'+esc(o.busy)+'</b>'+fmt(o.sm)+'</span>';
 return '<div class="sh"><div class="sh-board'+(o.fancy?' fancy':'')+'"><span class="sh-bulbs"></span><div>'+txt+'</div></div><div class="sh-awn"></div><div class="sh-front"><div class="sh-win"></div><div class="sh-door"></div></div><div class="sh-street"></div></div>'}
var CAST=['push','calm'];
var GUYS=[['#FFC846','tie'],['#9FD8FF','glasses'],['#F7A8C8','glasses'],['#B7E4A8','tie']];
function chatHTML(o,k){
 var g=CAST[k],src='img/sales-'+g+'-happy.webp';
 return '<div class="ph3"><img class="ph3-guy" data-g="'+g+'" src="'+src+'" alt="" width="240" height="400"><div class="ph3-h"><span class="ph3-av" data-g="'+g+'"><img src="'+src+'" alt="" width="240" height="400"></span><div><b>'+esc(o.n)+'</b><small>איש מכירות</small></div></div><div class="ph3-log" data-m=\''+esc(JSON.stringify(o.m))+'\'></div></div>'}
function adHTML(o){
 var body=o.small?'<ul class="np-small">'+o.small.map(function(s){return'<li>'+fmt(s)+'</li>'}).join('')+'</ul>':'<p class="np-b">'+fmt(o.b)+'</p>';
 return '<div class="np"><div class="np-mast"><span>העלון השכונתי</span><span>מודעות</span></div><div class="np-box"><h4 class="np-h">'+o.h+'</h4>'+body+'<span class="np-cta">'+fmt(o.cta)+'</span></div></div>'}


/* ===== הכביש: ציטי נוהג, והכביש מתפצל לשתי אפשרויות ===== */
var ASK={sign:'באיזו חנות לעצור?',chat:'באיזו דלת להיכנס?',ad:'באיזה כביש לפנות?',intro:'המסלול מתחיל כאן'};
function car(mini){
 return '<svg class="car" viewBox="0 0 120 96" aria-hidden="true"><defs><clipPath id="cw'+(mini?'m':'')+'"><path d="M38 13h44l10 19H28z"/></clipPath>'+
 '<filter id="tl'+(mini?'m':'')+'"><feGaussianBlur stdDeviation="2.2"/></filter></defs>'+
 '<ellipse cx="60" cy="88" rx="52" ry="6" fill="#000" opacity=".35"/>'+
 '<rect x="9" y="62" width="19" height="24" rx="6" fill="#0B0E22"/><rect x="92" y="62" width="19" height="24" rx="6" fill="#0B0E22"/>'+
 '<path d="M10 52q0-17 15-21l9-19q2-6 9-6h34q7 0 9 6l9 19q15 4 15 21v18q0 7-7 7H17q-7 0-7-7z" fill="#2B2F6E" stroke="#FFC846" stroke-width="2.5"/>'+
 '<path d="M38 13h44l10 19H28z" fill="#0F1B3D"/>'+
 (mini?'':'<image href="img/citi.webp" x="30" y="-6" width="60" height="85" preserveAspectRatio="xMidYMin slice" clip-path="url(#cw)"/>')+
 '<path d="M38 13h44l10 19H28z" fill="none" stroke="#FFC846" stroke-width="2"/>'+
 '<path d="M12 49h96" stroke="#FFC846" stroke-width="2" opacity=".7"/>'+
 '<rect x="15" y="38" width="17" height="8" rx="3" fill="#F0476B" filter="url(#tl'+(mini?'m':'')+')"/><rect x="15" y="38" width="17" height="8" rx="3" fill="#FF7A92"/>'+
 '<rect x="88" y="38" width="17" height="8" rx="3" fill="#F0476B" filter="url(#tl'+(mini?'m':'')+')"/><rect x="88" y="38" width="17" height="8" rx="3" fill="#FF7A92"/>'+
 '<rect x="43" y="55" width="34" height="13" rx="2.5" fill="#FFF3CF" stroke="#C79A3A"/><text x="60" y="65" text-anchor="middle" font-size="9" font-weight="900" fill="#17123F" font-family="Rubik,Heebo,sans-serif">ציטי</text></svg>'}

function destIcon(tp){
 if(tp==='sign')return '<image class="rd-im dim" href="img/shop-dim.webp" x="-36" y="-64" width="72" height="66.5"/><image class="rd-im lit" href="img/shop-lit.webp" x="-36" y="-64" width="72" height="66.5"/>';
 if(tp==='sign-old')return '<rect x="-30" y="-44" width="60" height="44" rx="3" fill="#3B2A1A"/><rect x="-24" y="-20" width="20" height="20" fill="#FFD98A" opacity=".75"/><rect x="2" y="-24" width="20" height="24" rx="8" fill="#5a4024"/>'+
  '<path d="M-33 -34h66l-4 8h-58z" fill="#F0476B"/><path d="M-27 -34h8l-1 8h-8zM-11 -34h8v8h-8zM5 -34h8l1 8h-8zM21 -34h8l3 8h-8z" fill="#FFF3CF"/><rect x="-28" y="-58" width="56" height="18" rx="3" fill="#1B2150" stroke="#C79A3A" stroke-width="2.5"/><rect x="-18" y="-52" width="36" height="5" rx="2" fill="#FFD24A" class="rd-glowtxt"/>';
 if(tp==='chat')return '<image class="rd-im dim" href="img/door-dim.webp" x="-29" y="-68" width="56" height="68"/><image class="rd-im lit" href="img/door-lit.webp" x="-29" y="-68" width="56" height="68"/>';
 if(tp==='chat-old')return '<rect x="-26" y="-56" width="52" height="56" rx="4" fill="#24306B"/><path d="M-14 0v-34a14 14 0 0 1 28 0V0z" fill="#8A5A2B" stroke="#C79A3A" stroke-width="2"/><circle cx="8" cy="-16" r="2.4" fill="#FFC846"/>'+
  '<circle cx="0" cy="-50" r="4" fill="#FFE9A6" class="rd-glowtxt"/><path d="M-30 0h60" stroke="#6b6e90" stroke-width="3"/>';
 if(tp==='ad')return '<image class="rd-im dim" href="img/board-dim.webp" x="-26" y="-74" width="52" height="74"/><image class="rd-im lit" href="img/board-lit.webp" x="-26" y="-74" width="52" height="74"/>';
 if(tp==='ad-old')return '<rect x="-3" y="-30" width="6" height="30" fill="#6b6e90"/><rect x="-36" y="-66" width="72" height="40" rx="3" fill="#FBF6E6" stroke="#C79A3A" stroke-width="2.5"/><rect x="-28" y="-58" width="40" height="6" rx="2" fill="#231B10"/><rect x="-28" y="-47" width="56" height="3" rx="1.5" fill="#9b927a"/><rect x="-28" y="-41" width="48" height="3" rx="1.5" fill="#9b927a"/><rect x="-28" y="-35" width="24" height="5" rx="2" fill="#FFD24A" class="rd-glowtxt"/>';
 return '<circle cx="0" cy="-30" r="22" fill="#1B2150" stroke="#C79A3A" stroke-width="2.5"/><text x="0" y="-21" text-anchor="middle" font-size="26" font-weight="900" fill="#FFD24A" font-family="Rubik,Heebo,sans-serif">?</text>'}

function dest(k,tp,x,y,sc){y=y||80;sc=sc||1;
 var lab=tp==='intro'?'':(ONE[tp]+' '+(k+1));
 return '<g class="rd-dest" data-k="'+k+'" transform="translate('+x+' '+y+') scale('+sc+')"><g class="rd-dsc">'+destIcon(tp)+
 '<g class="rd-block"><image href="img/barrier.webp" x="-27" y="-50" width="54" height="55.5"/></g>'+
 '<g class="rd-star"><path d="M0 -98l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#FFD24A"/></g></g>'+
 (lab?'<g class="rd-badge"><circle cx="0" cy="-80" r="12" fill="#FFC846" stroke="#2A1A0E" stroke-width="2"/><text x="0" y="-75" text-anchor="middle" font-size="14" font-weight="900" fill="#2A1A0E" font-family="Rubik,Heebo,sans-serif">'+(k+1)+'</text></g>':'')+'</g>'}

function road(tp){
 /* רקע: ירושלים בלילה. אפשרות 1 בכביש הימני, כמו הכרטיסים בעברית */
 return '<div class="rd" data-t="'+tp+'" aria-hidden="true"><img class="rd-bg" src="img/road-bg.webp" alt="" width="1376" height="768">'+
 '<svg class="rd-svg" viewBox="0 0 1376 768" preserveAspectRatio="none">'+
 '<path class="rd-trail" data-k="0" d="M688 768L736 552Q820 520 908 460L1025 383"/><path class="rd-trail" data-k="1" d="M688 768L640 552Q560 520 467 460L345 336"/>'+
 dest(0,tp,1040,368,2)+dest(1,tp,336,322,2)+'</svg>'+
 '<div class="rd-car"><img class="car" src="'+CAR+'" alt="" width="220" height="335"><i class="pf"></i><i class="pf p2"></i></div>'+
 '<span class="rd-chip">'+ASK[tp]+'</span></div>'}

function drive(k,ok,done){
 var rd=root.querySelector('.rd');if(!rd){done();return}
 var c=rd.querySelector('.rd-car'),ds=rd.querySelectorAll('.rd-dest');
 rd.classList.add('go');rd.dataset.hl=k;
 function fin(){rd.classList.remove('go');rd.classList.add('arrived');ds[k].classList.add(ok?'win':'block');if(!ok)c.classList.add('bonk');else c.classList.add('yay');done()}
 var P=k===0?[[53.5,73,.62],[66,62,.42],[74.5,53,.3]]:[[46.5,73,.62],[34,62,.42],[25,47,.28]];
 if(rm||!c.animate){var e=P[2];c.style.left=e[0]+'%';c.style.top=e[1]+'%';c.style.transform='translate(-50%,-100%) scale('+e[2]+')';fin();return}
 var a=c.animate([{left:'50%',top:'100%',transform:'translate(-50%,-100%) scale(1)'}].concat(P.map(function(p,n){return{left:p[0]+'%',top:p[1]+'%',transform:'translate(-50%,-100%) scale('+p[2]+')',offset:[.38,.7,1][n]}})),{duration:1400,easing:'cubic-bezier(.4,.05,.4,1)',fill:'forwards'});
 a.onfinish=fin}

function dots(){return '<ol class="ab-dots" aria-hidden="true">'+deck.map(function(d,j){return '<li class="'+(j<i?(d.ok?'ok':'no'):j===i?'cur':'')+'" data-t="'+d.r.t+'">'+(j===i?'<span class="mini"><img src="img/citi-car-mini.webp" alt="" width="52" height="80"></span>':'')+'</li>'}).join('')+'<li class="flag">🏁</li></ol>'}

/* ===== הסבב: שני מקומות בתוך הסצנה, ציטי בוחר לאן להיכנס ===== */
var VIMG={sign:'shop',chat:'door',ad:'board'};
var VSK={sign:'לאיזו חנות להיכנס?',chat:'באיזו דלת להיכנס?',ad:'איזה שלט יעצור אתכם?'};
/* תמונות בזווית: הימנית פונה שמאלה, השמאלית היא תמונת מראה, כך ששתיהן פונות אל השביל */
var V3={sign:'shop3',chat:'door3',ad:'board3'};
function vimg(tp,k){return V3[tp]+(k===0?'':'m')}
function venue(o,k,tp){
 var prev='';
 if(tp==='sign')prev='<span class="vn-sign'+(o.fancy?' fancy':'')+(o.big?'':' busy')+'"><span class="vn-st">'+(o.big?'<b>'+esc(o.big)+'</b>'+(o.sm?'<small>'+fmt(o.sm)+'</small>':''):'<b>'+esc(o.busy)+'</b><small>'+fmt(o.sm)+'</small>')+'</span></span>';
 if(tp==='chat'){var s=o.m.filter(function(x){return x[0]==='s'})[0][1];prev='<span class="vn-bub"><span class="vn-bt">״'+fmt(s.length>64?s.slice(0,62)+'…':s)+'״</span></span><img class="vn-guy" data-g="'+CAST[k]+'" src="img/sales-'+CAST[k]+'-happy.webp" alt="" width="240" height="400">'}
 if(tp==='ad')prev='<span class="vn-ad"><b>'+o.h+'</b><i>'+fmt(o.cta).replace(/(\d)[-־](\d)/g,'$1\u2011$2')+'</i></span>';
 return '<div class="vn vt-'+tp+'" data-k="'+k+'">'+
 '<span class="vn-box"><img class="vn-im dim" src="img/'+vimg(tp,k)+'-dim.webp" alt=""><img class="vn-im lit" src="img/'+vimg(tp,k)+'-lit.webp" alt="">'+
 (tp!=='ad'?'<span class="vn-hole"></span><span class="vn-leaf" style="background-image:url(img/'+vimg(tp,k)+'-dim.webp)"></span>':'')+prev+
 '<img class="vn-bar" src="img/barrier.webp" alt="" width="292" height="300"><span class="vn-star">★</span></span>'+
 '<button type="button" class="vn-hit" aria-label="בוחרים ב'+ONE[tp]+' '+(k+1)+'"></button>'+
 '<span class="vn-num" aria-hidden="true">'+(k+1)+'</span></div>'}

function scene(r,d,h){
 return '<div class="st2" data-t="'+r.t+'"><div class="st2-in"><img class="st2-bg" src="img/road-bg.webp" alt="" width="1376" height="768"><span class="st2-street" aria-hidden="true"></span>'+
 d.o.map(function(o,k){return venue(o,k,r.t)}).join('')+
 '<div class="st2-car" aria-hidden="true"><img src="'+CAR+'" alt="" width="220" height="335"><i class="pf"></i><i class="pf p2"></i></div></div>'+
 '<div class="st2-q"><img class="st2-host" src="img/'+h.img+'-sad.webp" alt="'+h.n+'" width="720" height="1024"><div class="st2-qt"><small>'+h.n+' · צומת '+(i+1)+' מתוך '+deck.length+'<span> · '+VSK[r.t]+'</span></small><p class="ab-s">'+esc(r.s)+'</p><h2 class="ab-q serif" tabindex="-1">'+esc(r.q)+'</h2><p class="ab-ctx2">'+esc(r.ctx)+'</p></div></div>'+((MODE==='pro'||MODE==='drive')?'<div class="st2-timer" aria-hidden="true"><i></i><b>'+TSEC+'</b></div>':'')+(MODE==='drive'?'<span class="st2-hint" aria-hidden="true">'+(TILT?'📱 הטו את הטלפון לצד הנכון והחזיקו':CFG.ctl==='arrows'?'⬅ ➡ לחצו על החץ לצד הנכון':'👆 גררו את האוטו ושחררו מול הבחירה')+'</span><span class="st2-nt">לא זוהה חיישן הטיה. גררו את האוטו באצבע</span>':'')+'</div>'}

function fullCard(o,k,tp){return tp==='sign'?signHTML(o):tp==='chat'?chatHTML(o,k):adHTML(o)}

/* חלון קריאה: התוכן המלא של מקום אחד, עם מעבר לשני ובחירה */
var vdK=-1,vdLast=null;
function openD(k){
 var d=deck[i],r=d.r,vd=document.getElementById('ab-vd');if(!vd)return;
 if(vd.hidden)vdLast=document.activeElement;
 vdK=k;vd.hidden=false;
 vd.querySelector('.vd-t').textContent=ONE[r.t]+' '+(k+1);
 var body=vd.querySelector('.vd-body');body.innerHTML='<div class="ab-opt vd-opt" data-k="'+k+'">'+fullCard(d.o[k],k,r.t)+'</div>';
 if(d.done&&r.t==='chat')[].forEach.call(body.querySelectorAll('.ph3-av img'),function(im){im.src='img/sales-'+CAST[k]+'-'+(k===d.good?'happy':'sad')+'.webp'});
 var lg=body.querySelector('.ph3-log');if(lg)playChat(lg);
 var o=vd.querySelector('.vd-other'),g=vd.querySelector('.vd-go');
 o.textContent='לקרוא את '+ONE[r.t]+' '+(2-k);g.textContent='בוחרים ב'+ONE[r.t]+' '+(k+1);g.hidden=!!d.done;
 [].forEach.call(root.querySelectorAll('.vn'),function(v){v.classList.toggle('reading',+v.dataset.k===k);if(+v.dataset.k===k)v.classList.add('seen')});
 requestAnimationFrame(function(){vd.classList.add('on');(d.done?o:g).focus({preventScroll:true})})}
function closeD(){var vd=document.getElementById('ab-vd');if(!vd||vd.hidden)return;vd.classList.remove('on');vd.hidden=true;vdK=-1;[].forEach.call(root.querySelectorAll('.vn'),function(v){v.classList.remove('reading')});if(vdLast&&vdLast.focus)vdLast.focus({preventScroll:true})}

/* מעבר: המצלמה עפה לתוך הדלת המוארת, והצומת הבא יוצא מתוך האור */
function through(cb){
 var st=root.querySelector('.st2'),inn=st&&st.querySelector('.st2-in');
 if(rm||!st||!inn||!inn.animate){cb();return}
 var w=document.getElementById('ab-why');if(w)w.innerHTML='';
 var v=st.querySelector('.vn.win')||st.querySelector('.vn.good'),t=v&&(v.querySelector('.vn-hole')||v.querySelector('.vn-ad')||v.querySelector('.vn-box'));
 var sb=st.getBoundingClientRect(),tb=t?t.getBoundingClientRect():sb,ox=((tb.left+tb.width/2)-sb.left)/sb.width*100,oy=((tb.top+tb.height*.6)-sb.top)/sb.height*100;
 inn.style.transformOrigin=ox+'% '+oy+'%';st.classList.add('through');
 if(!MOB.matches){var rb=st.getBoundingClientRect();if(rb.top<0||rb.bottom>innerHeight)st.scrollIntoView({block:'center',behavior:'auto'})}
 var a=inn.animate([{transform:'scale(1)',filter:'brightness(1)'},{transform:'scale(4.5)',filter:'brightness(2.2)'}],{duration:750,easing:'cubic-bezier(.55,0,.8,.4)',fill:'forwards'});
 a.onfinish=cb}

function round(first,fromDoor){
 var d=deck[i],r=d.r,h=HOST[r.t];busy=false;CAST=shuffle(['push','calm']);
 root.innerHTML='<div class="ab-top"><div class="ab-score-pill">ניקוד <b id="ab-sc">'+score+'</b></div>'+hearts()+dots()+sndBtn()+'<span class="ab-streak'+(streak>1?' on':'')+'">🔥 '+streak+'</span></div>'+
 scene(r,d,h)+
 (MODE==='drive'&&CFG.ctl==='arrows'?'<div class="ab-arw"><button type="button" data-k="0" aria-label="ימינה">➡</button><button type="button" data-k="1" aria-label="שמאלה">⬅</button></div>':'')+'<p class="st2-help">'+(MODE==='drive'?(CFG.ctl==='arrows'?'לחצו על החץ לצד שמוכר יותר.':CFG.ctl==='tilt'?'הטו את הטלפון לצד שמוכר יותר.':'גררו את האוטו לצד שמוכר יותר ושחררו.'):'לחצו על ה'+(r.t==='sign'?'חנות':r.t==='chat'?'דלת':'שלט')+' שמוכר יותר, וציטי ייכנס.')+'</p>'+
 '<div class="vd" id="ab-vd" hidden role="dialog" aria-modal="true" aria-label="קריאה מקרוב"><div class="vd-bg" data-x></div><div class="vd-card"><div class="vd-top"><b class="vd-t"></b><button type="button" class="vd-x" data-x aria-label="סגור">✕</button></div><div class="vd-body"></div><div class="vd-act"><button type="button" class="btn vd-other"></button><button type="button" class="btn p vd-go"></button></div></div></div>'+
 '<div id="ab-why" aria-live="polite"></div>';
 [].forEach.call(root.querySelectorAll('.vn'),function(v){var k=+v.dataset.k;v.querySelector('.vn-hit').onclick=function(){if(busy){if(Date.now()-pickT>700)return void openD(k);return}else if(MODE==='drive'){if(drv)drv.steer(k)}else pick(k)}});
 [].forEach.call(root.querySelectorAll('.ab-arw button'),function(b){b.onclick=function(){if(busy||!drv)return;var D=drv;D.steer(+b.dataset.k);setTimeout(function(){if(drv===D&&!busy)D.go()},380)}});
 var vd=document.getElementById('ab-vd');
 vd.addEventListener('click',function(e){if(e.target.closest('[data-x]'))closeD()});
 vd.querySelector('.vd-other').onclick=function(){openD(1-vdK)};
 vd.querySelector('.vd-go').onclick=function(){var k=vdK;closeD();if(!busy)pick(k)};
 if(!first)root.querySelector('.ab-q').focus({preventScroll:true});
 /* הסצנה מוסתרת עד שכל התמונות מוכנות, ואז נפתחת כולה בבת אחת */
 var s2=root.querySelector('.st2');s2.classList.add('wait');if(fromDoor&&!rm)s2.classList.add('lit0');
 ready(s2).then(function(){if(!s2.isConnected)return;fitAll();s2.classList.remove('wait');
  if(!rm){s2.classList.add('enter');if(fromDoor)s2.classList.add('fromlight');s2.classList.remove('lit0');setTimeout(function(){s2.classList.remove('enter','fromlight')},1300)}
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitAll);
  if(MODE==='pro')startT(rm?0:1100);if(MODE==='drive')startDrive(rm?300:1100)});
 if(MOB.matches)scrollTo({top:0,behavior:rm?'auto':'smooth'});else root.scrollIntoView({block:'start',behavior:rm?'auto':'smooth'})}

/* טקסט על שלט, מודעה ובועה: מקטינים עד שנכנס במסגרת */
function fitBox(el){
 var tf=el.style.transform;el.style.transform='none';
 var kids=[el].concat([].slice.call(el.querySelectorAll('b,small,i')));
 kids.forEach(function(x){x.style.fontSize=''});
 var base=kids.map(function(x){return parseFloat(getComputedStyle(x).fontSize)}),f=1;
 function over(){if(el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1)return true;
  /* גם גלישה למעלה או לצדדים, שלא נמדדת בגלילה */
  var r=el.getBoundingClientRect(),cs=getComputedStyle(el),pt=parseFloat(cs.paddingTop)||0,pb=parseFloat(cs.paddingBottom)||0;
  return [].some.call(el.children,function(c){var q=c.getBoundingClientRect();return q.top<r.top+pt-1||q.bottom>r.bottom-pb+1||q.left<r.left-1||q.right>r.right+1})}
 function set(v){f=v;kids.forEach(function(x,j){x.style.fontSize=(base[j]*f).toFixed(2)+'px'})}
 /* יש מקום? מגדילים (עד פי 1.6) */
 if(!over()){while(f<1.6){set(f+.1);if(over()){set(f-.1);break}}}
 else while(over()&&f>.45)set(f-.06);
 el.style.transform=tf}
function fitAll(){if(!root)return;[].forEach.call(root.querySelectorAll('.vn-st,.vn-ad,.vn-bt'),fitBox)}
var fitT;addEventListener('resize',function(){clearTimeout(fitT);fitT=setTimeout(fitAll,150)});
/* טעינה מוקדמת של כל תמונות המשחק, וחיכוי לכל תמונות הסצנה */
function noop(){}
function ready(el){
 var ims=[].slice.call(el.querySelectorAll('img'));
 var all=Promise.all(ims.map(function(im){
  var dec=function(){return im.decode?im.decode().catch(noop):null};
  if(im.complete&&im.naturalWidth)return dec();
  return new Promise(function(res){im.addEventListener('load',res,{once:true});im.addEventListener('error',res,{once:true})}).then(dec)}));
 return Promise.race([all,new Promise(function(res){setTimeout(res,3500)})])}
var PRE=[];
function preload(){if(PRE.length)return;
 var u=['img/road-bg.webp','img/barrier.webp','img/citi-yay.webp','img/citi-oops.webp',CAR];
 ['sign','chat','ad'].forEach(function(t){['','m'].forEach(function(m){['dim','lit'].forEach(function(x){u.push('img/'+V3[t]+m+'-'+x+'.webp')})});['sad','glow'].forEach(function(x){u.push('img/'+HOST[t].img+'-'+x+'.webp')})});
 ['push','calm'].forEach(function(g){u.push('img/sales-'+g+'-happy.webp','img/sales-'+g+'-sad.webp')});
 u.forEach(function(x){var im=new Image();im.decoding='async';im.src=x;PRE.push(im)})}
function hearts(){if(!LIVES)return '<span class="ab-lives" aria-label="בלי הגבלת טעויות">∞</span>';var s='';for(var h=0;h<LIVES;h++)s+='<i class="'+(h<lives?'on':'off')+'">❤</i>';return '<span class="ab-lives" aria-label="נשארו '+lives+' טעויות">'+s+'</span>'}
/* טיימר למתקדמים */
function stopT(){if(tmr){clearInterval(tmr);tmr=null}stopDrive()}
/* ===== מצב נהיגה: האוטו נוסע, ומזיזים אותו לצד הנכון ===== */
var drv=null;
function startDrive(delay){
 stopDrive();var st=root.querySelector('.st2');if(!st)return;
 var c=st.querySelector('.st2-car'),el=st.querySelector('.st2-timer'),vns=st.querySelectorAll('.vn');
 var D={x:50,tx:50,st:st,down:false};drv=D;st.classList.add('drivemode');if(TILT)st.classList.add('tiltmode');else if(CFG.ctl==='tilt')st.classList.add('notilt');D.base=null;D.hold=0;D.hs=-1;
 function aim(px){D.tx=Math.max(20,Math.min(80,px))}
 function fromEv(e){var r=st.getBoundingClientRect();aim((e.clientX-r.left)/r.width*100)}
 D.h={down:function(e){if(busy||e.target.closest('.st2-q'))return;if(e.pointerType==='mouse'&&!e.target.closest('button'))e.preventDefault();D.down=true;try{st.setPointerCapture(e.pointerId)}catch(_){}fromEv(e);st.classList.add('touched')},
  move:function(e){if(busy)return;if(D.down||e.pointerType==='mouse'){fromEv(e);st.classList.add('touched')}},
  up:function(e){var was=D.down;D.down=false;if(!was||busy||drv!==D)return;
   /* שחרור האצבע או העכבר: בוחרים את הצד שאליו האוטו מכוון */
   var side=D.tx>55?0:D.tx<45?1:-1;if(side>=0){stopDrive();pick(side)}},drag:function(e){e.preventDefault()}};
 st.addEventListener('dragstart',D.h.drag);
 st.addEventListener('pointerdown',D.h.down);st.addEventListener('pointermove',D.h.move);st.addEventListener('pointerup',D.h.up);st.addEventListener('pointercancel',D.h.up);
 D.steer=function(k){aim(k===0?74:26);st.classList.add('touched')};
 D.go=function(){var side=D.tx>55?0:D.tx<45?1:-1;if(side>=0){stopDrive();pick(side)}};
 D.nudge=function(d){aim(D.tx+d);st.classList.add('touched')};
 D.wait=setTimeout(function(){if(drv!==D||busy)return;
  st.style.setProperty('--dur',TSEC+'s');st.classList.add('driving');D.t0=performance.now();D.last=D.t0;tEnd=Date.now()+TSEC*1000;D.raf=requestAnimationFrame(loop)},delay);
 function loop(now){
  if(drv!==D||busy||!st.isConnected)return;
  if(root.closest('.pg').hidden){stopDrive();return}
  var dt=Math.min(.05,(now-D.last)/1000);D.last=now;
  var p=Math.min(1,(now-D.t0)/(TSEC*1000));
  D.x+=(D.tx-D.x)*Math.min(1,dt*7);
  var y=100-p*12,sc=1-p*.25,rot=Math.max(-14,Math.min(14,(D.tx-D.x)*.6));
  c.style.left=D.x+'%';c.style.top=y+'%';c.style.transform='translate(-50%,-100%) scale('+sc.toFixed(3)+') rotate('+rot.toFixed(1)+'deg)';c.dataset.s=sc;
  if(TILT&&tiltSeen){if(D.base===null)D.base=tiltV;var dv=tiltV-D.base;if(!D.down)aim(50+dv*2.6);if(Math.abs(dv)>4)st.classList.add('touched')}
  var side=D.x>55?0:D.x<45?1:-1;[].forEach.call(vns,function(v,j){v.classList.toggle('aim',j===side)});
  /* בהטיה: מחזיקים בצד אחד שנייה, והבחירה ננעלת */
  if(TILT){if(side>=0&&side===D.hs)D.hold+=dt;else{D.hs=side;D.hold=0}
   [].forEach.call(vns,function(v,j){v.style.setProperty('--hold',j===side?Math.min(1,D.hold/1.2).toFixed(3):0)});
   if(D.hold>=1.2){stopDrive();pick(side);return}
   if(!tiltSeen&&now-D.t0>1500)st.classList.add('notilt')}
  var left=Math.max(0,TSEC*1000-(now-D.t0)),sec=Math.ceil(left/1000);
  if(el){el.querySelector('b').textContent=sec;el.querySelector('i').style.width=(left/(TSEC*10))+'%';el.classList.toggle('hot',sec<=3)}
  if(sec<=3&&sec!==D.ls&&left>0)Snd.tick();D.ls=sec;
  if(p>=1){stopDrive();closeD();pick(side);return}
  D.raf=requestAnimationFrame(loop)}}
function stopDrive(){var D=drv;if(!D)return;drv=null;clearTimeout(D.wait);cancelAnimationFrame(D.raf);var st=D.st;
 st.removeEventListener('pointerdown',D.h.down);st.removeEventListener('pointermove',D.h.move);st.removeEventListener('pointerup',D.h.up);st.removeEventListener('pointercancel',D.h.up);st.removeEventListener('dragstart',D.h.drag);
 st.classList.remove('driving','drivemode');[].forEach.call(st.querySelectorAll('.vn.aim'),function(v){v.classList.remove('aim')})}
function startT(delay){stopT();setTimeout(function(){if(busy||!root.querySelector('.st2-timer'))return;tEnd=Date.now()+TSEC*1000;tmr=setInterval(tick,100);tick()},delay)}
function tick(){var el=root.querySelector('.st2-timer');if(!el||busy){stopT();return}
 if(root.closest('.pg').hidden){stopT();return}
 var left=Math.max(0,tEnd-Date.now()),s=Math.ceil(left/1000);el.querySelector('b').textContent=s;el.querySelector('i').style.width=(left/(TSEC*10))+'%';el.classList.toggle('hot',s<=5);if(s<=5&&s!==tick.last&&left>0)Snd.tick();tick.last=s;
 if(left<=0){stopT();closeD();pick(-1)}}

function drive2(k,ok,done){
 var st=root.querySelector('.st2'),c=st.querySelector('.st2-car'),v=st.querySelectorAll('.vn')[k];
 st.classList.add('go');
 var sb=st.getBoundingClientRect(),vb=v.querySelector('.vn-box').getBoundingClientRect();
 var x=((vb.left+vb.width/2)-sb.left)/sb.width*100,y=(vb.bottom-sb.top)/sb.height*100+4;
 function fin(){st.classList.remove('go');st.classList.add('arrived');v.classList.add(ok?'win':'block');
  var hole=ok&&v.querySelector('.vn-hole');
  if(hole&&!rm&&c.animate){
   /* הדלת כבר פתוחה: הרכב ממשיך פנימה, מתכווץ ונבלע באור */
   var hb=hole.getBoundingClientRect(),cb=c.getBoundingClientRect(),hx=((hb.left+hb.width/2)-sb.left)/sb.width*100,hy=(hb.bottom-sb.top)/sb.height*100-1,sc=Math.max(.12,Math.min(.4,.5*hb.width*.8/Math.max(1,cb.width)));
   st.classList.add('inside');
   var b=c.animate([{left:x+'%',top:y+'%',transform:'translate(-50%,-100%) scale(.5)',opacity:1},{left:hx+'%',top:hy+'%',transform:'translate(-50%,-100%) scale('+sc+')',opacity:1,offset:.75},{left:hx+'%',top:(hy-3)+'%',transform:'translate(-50%,-100%) scale('+(sc*.8)+')',opacity:0}],{duration:900,easing:'cubic-bezier(.5,0,.6,1)',fill:'forwards'});
   b.onfinish=function(){v.classList.add('in');done()};return}
  c.classList.add(ok?'yay':'bonk');done()}
 if(rm||!c.animate){c.style.left=x+'%';c.style.top=y+'%';c.style.transform='translate(-50%,-100%) scale(.5)';fin();return}
 var x0=parseFloat(c.style.left)||50,y0=parseFloat(c.style.top)||100,s0=+c.dataset.s||1;
 var a=c.animate([{left:x0+'%',top:y0+'%',transform:'translate(-50%,-100%) scale('+s0+')'},{left:(x0+(x-x0)*.35)+'%',top:(y0-(y0-y)*.55)+'%',transform:'translate(-50%,-100%) scale('+((s0+.5)/2+.05)+')',offset:.45},{left:x+'%',top:y+'%',transform:'translate(-50%,-100%) scale(.5)'}],{duration:1200,easing:'cubic-bezier(.4,.05,.4,1)',fill:'forwards'});
 a.onfinish=fin}

/* בטלפון: שני כרטיסים שמחליקים ביניהם, ומתג 1/2 */
function seg(st){
 var bs=root.querySelectorAll('.ab-seg button'),cards=st.querySelectorAll('.ab-opt');
 function set(n){[].forEach.call(bs,function(b,j){b.classList.toggle('on',j===n)})}
 [].forEach.call(bs,function(b){b.onclick=function(){var c=cards[+b.dataset.go];st.scrollTo({left:c.offsetLeft-(st.clientWidth-c.offsetWidth)/2,behavior:rm?'auto':'smooth'});set(+b.dataset.go)}});
 var tm;st.addEventListener('scroll',function(){clearTimeout(tm);tm=setTimeout(function(){var mid=st.getBoundingClientRect().left+st.clientWidth/2,best=0,bd=1e9;[].forEach.call(cards,function(c,j){var r=c.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-mid);if(d<bd){bd=d;best=j}});set(best)},60)},{passive:true})}

function playChat(lg){
 var m=JSON.parse(lg.dataset.m),k=0;
 function add(){if(k>=m.length||!lg.isConnected)return;var x=m[k++],b=document.createElement('div');b.className='bub '+x[0];b.innerHTML='<small>'+(x[0]==='c'?'לקוח':'מוכר')+'</small>'+fmt(x[1]);lg.appendChild(b);if(!rm)setTimeout(add,650);else add()}
 add()}

function tilt(el){
 el.addEventListener('pointermove',function(e){if(busy)return;var b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;el.style.setProperty('--ry',(x*16)+'deg');el.style.setProperty('--rx',(-y*12)+'deg')});
 el.addEventListener('pointerleave',function(){el.style.setProperty('--ry','0deg');el.style.setProperty('--rx','0deg')})}

function confetti(el){
 if(rm)return;var box=document.createElement('div');box.className='ab-conf';box.setAttribute('aria-hidden','true');
 var cs=['#FFC846','#F0476B','#9FD8FF','#B7E4A8','#FFF3CF'];
 for(var k=0;k<28;k++){var s=document.createElement('i');s.style.setProperty('--x',(Math.random()*2-1)*180+'px');s.style.setProperty('--y',-(60+Math.random()*160)+'px');s.style.setProperty('--r',(Math.random()*720-360)+'deg');s.style.background=cs[k%cs.length];s.style.animationDelay=(Math.random()*.08)+'s';box.appendChild(s)}
 el.appendChild(box);setTimeout(function(){box.remove()},1400)}

var pickT=0;
function pick(k){
 if(busy)return;busy=true;pickT=Date.now();stopT();closeD();
 var d=deck[i],ok=k===d.good,late=k<0;d.done=1;
 d.ok=ok;stat[d.r.t][1]++;if(ok)stat[d.r.t][0]++;
 var st=root.querySelector('.st2');st.classList.add('done');
 [].forEach.call(st.querySelectorAll('.vn'),function(v,j){v.classList.add(j===d.good?'good':'bad');if(j===k)v.classList.add('picked');
  var g=v.querySelector('.vn-guy');if(g){g.src='img/sales-'+g.dataset.g+'-'+(j===d.good?'happy':'sad')+'.webp';g.classList.add(j===d.good?'hop':'droop')}
  v.querySelector('.vn-hit').setAttribute('aria-label',ONE[d.r.t]+' '+(j+1)+(j===d.good?', זה מה שמוכר':', פחות מוכר')+'. לחצו כדי לקרוא שוב')});
 if(ok)st.querySelectorAll('.vn')[k].classList.add('open');
 if(ok){hits++;streak++;best=Math.max(best,streak);var add=100+(streak>1?(streak-1)*20:0)+(MODE==='pro'?Math.round(Math.max(0,tEnd-Date.now())/100):MODE==='drive'?50:0);score+=add;bump('+'+add)}else{streak=0;lives--;var lv=root.querySelector('.ab-lives');if(lv){lv.outerHTML=hearts();var nl=root.querySelectorAll('.ab-lives i')[lives];if(nl)nl.classList.add('lost')}}
 learned.push(d.r.l);
 var host=root.querySelector('.st2-host');host.src='img/'+HOST[d.r.t].img+'-'+(ok?'glow':'sad')+'.webp';host.classList.add(ok?'hop':'droop');
 var last=i===deck.length-1||lives<=0;
 if(!rm&&!MOB.matches){var rb=st.getBoundingClientRect();if(rb.top<70||rb.bottom>innerHeight)st.scrollIntoView({block:'center',behavior:'smooth'})}
 if(late)Snd.buzz();else if(ok)Snd.win();else Snd.lose();
 if(late){st.classList.add('late');st.querySelectorAll('.vn')[d.good].classList.add('win');setTimeout(reveal,rm?0:900)}
 else drive2(k,ok,function(){if(ok)confetti(st);reveal()});
 function reveal(){
 var w=document.getElementById('ab-why');
 w.innerHTML='<div class="ab-why '+(ok?'good':'bad')+'"><img class="ab-cr" src="img/'+(ok?'citi-yay':'citi-oops')+'.webp" alt="'+(ok?'ציטי קופץ משמחה':'ציטי טופח על המצח')+'" width="'+(ok?269:182)+'" height="420"><div><p class="ab-verdict">'+(late?(MODE==='drive'?'🚧 נשארתם באמצע הכביש!':'⏰ נגמר הזמן!'):pickOne(ok?YES:NO))+(!ok&&LIVES&&lives>0?' <span class="ab-lv">נשארו '+lives+' ❤</span>':'')+(lives<=0?' <span class="ab-lv">'+(LIVES===1?'טעות אחת':({2:'שתי',3:'שלוש',5:'חמש'}[LIVES])+' טעויות')+', הדרך נגמרה</span>':'')+' <span class="ab-pr">העיקרון: '+esc(d.r.p)+'</span></p><h3>'+esc(d.r.l)+'</h3><p>'+esc(d.r.w)+'</p>'+
 '<button class="btn p" type="button" id="ab-next">'+(lives<=0?'סוף הדרך ←':last?'לתוצאה ←':'לצומת הבא ←')+'</button></div></div>';
 document.getElementById('ab-sc').textContent=score;
 var sk=root.querySelector('.ab-streak');sk.textContent='🔥 '+streak;sk.classList.toggle('on',streak>1);
 var dl=root.querySelectorAll('.ab-dots li')[i];if(dl)dl.className=ok?'ok':'no';
 var nx=document.getElementById('ab-next');nx.onclick=function(){if(last)end();else through(function(){i++;round(false,true)})};
 setTimeout(function(){nx.focus({preventScroll:true});if(!MOB.matches)w.scrollIntoView({block:'nearest',behavior:rm?'auto':'smooth'})},rm?0:700)}}

function bump(t){var p=root.querySelector('.ab-score-pill');if(!p||rm)return;var s=document.createElement('span');s.className='ab-bump';s.textContent=t;p.appendChild(s);setTimeout(function(){s.remove()},900)}

document.addEventListener('keydown',function(e){
 if(root.closest('.pg').hidden||!root.querySelector('.st2')||e.ctrlKey||e.metaKey||e.altKey)return;
 var tg=e.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT')return;
 if(e.key==='Escape'){closeD();return}
 if(busy)return;
 if(MODE==='drive'){if(!drv)return;
  if(e.key==='ArrowLeft'||e.key==='a'){e.preventDefault();drv.nudge(-14)}else if(e.key==='ArrowRight'||e.key==='d'){e.preventDefault();drv.nudge(14)}
  else if(e.key==='1'||e.key==='2'){e.preventDefault();drv.steer(+e.key-1);drv.go()}
  else if(e.key==='Enter'||e.key===' '||e.key==='ArrowUp'){e.preventDefault();drv.go()}return}
 if(e.key==='1'||e.key==='2'){e.preventDefault();pick(+e.key-1)}});

/* סיכום בסוף: באיזה תחום חזקים ובאיזה פחות */
var AREA={
 sign:{n:'שלטים וחזית',ic:'🪧',good:'אתם יודעים לכתוב מסר שנקלט בשנייה אחת. זה מה שמכניס אנשים מהרחוב.',bad:'השלט כנראה אומר יותר מדי. כלל אצבע: מסר אחד, עד שבע מילים, ופעולה ברורה.'},
 chat:{n:'שיחת מכירה',ic:'💬',good:'אתם מקשיבים לפני שאתם מוכרים, ושואלים את השאלה הנכונה. ככה סוגרים עסקאות.',bad:'שאלה טובה שווה יותר מעשרה משפטי שכנוע. שאלו מה חשוב ללקוח לפני שמציעים.'},
 ad:{n:'מודעות ופרסום',ic:'📰',good:'הכותרות שלכם עוצרות את העין ומביאות טלפונים.',bad:'מודעה טובה מדברת על הבעיה של הקורא, לא על העסק, ומביאה מספר אחד שמוכיח.'}};
function report(){
 var ts=['sign','chat','ad'].filter(function(t){return stat[t][1]>0});
 if(!ts.length)return {html:'',best:null,worst:null};
 var pc=function(t){return stat[t][0]/stat[t][1]};
 var sorted=ts.slice().sort(function(a,b){return pc(b)-pc(a)||stat[b][1]-stat[a][1]});
 var best=sorted[0],worst=sorted[sorted.length-1];if(pc(best)===pc(worst))worst=pc(best)>=.5?null:worst;if(pc(best)<.5)best=null;if(worst&&pc(worst)>=.8)worst=null;if(worst===best)worst=null;
 var rows=['sign','chat','ad'].map(function(t){var a=AREA[t],h=HOST[t],s=stat[t];
  if(!s[1])return '<li class="rp-row none"><span class="rp-ic">'+a.ic+'</span><div><b>'+a.n+'</b><small>לא הגעתם לתחום הזה הפעם</small></div></li>';
  var p=Math.round(pc(t)*100),lv=p>=80?['hi','חזק מאוד']:p>=50?['mid','טוב, אפשר לחדד']:['lo','כאן כדאי לחזק'];
  return '<li class="rp-row '+lv[0]+'"><img src="img/'+h.img+'-'+(p>=50?'glow':'sad')+'.webp" alt="'+h.n+'" width="720" height="1024"><div><div class="rp-h"><b>'+a.ic+' '+a.n+'</b><span class="rp-lv">'+lv[1]+'</span></div>'+
  '<div class="rp-bar" role="img" aria-label="'+s[0]+' מתוך '+s[1]+' נכונות"><i style="width:'+p+'%"></i></div><small>'+s[0]+' מתוך '+s[1]+' נכונות · '+p+'%</small><p>'+(p>=50&&t!==worst?a.good:a.bad)+'</p></div></li>'}).join('');
 var top=(best?'<span class="rp-tag hi">💪 החוזקה שלכם: '+AREA[best].n+'</span>':'')+(worst&&worst!==best?'<span class="rp-tag lo">🎯 כדאי לחזק: '+AREA[worst].n+'</span>':'');
 return {html:'<section class="rp" aria-label="הסיכום שלכם"><h3 class="ab-lh">איפה אתם חזקים, ואיפה פחות</h3>'+(top?'<div class="rp-tags">'+top+'</div>':'')+'<ul class="rp-list">'+rows+'</ul></section>',best:best,worst:worst!==best?worst:null}}

function end(){
 stopT();var n=i+1,all=deck.length,out=lives<=0,lit={},litN=0;['sign','chat','ad'].forEach(function(t){var s=stat[t];lit[t]=s[1]>0&&s[0]/s[1]>=.5;if(lit[t])litN++});
 var nA=['sign','chat','ad'].filter(function(t){return stat[t][1]>0}).length||1,allLit=litN===nA;
 var rank=hits===n?'קופירייטר של ציטי':hits>=n-2?'עין חדה של מוכר':hits>=n/2?'בדרך הנכונה':'כל מומחה התחיל מפה';
 var head=out?'עברת '+hits+' צמתים':allLit?(nA===3?'הדלקת את כולם!':'מצוין! עברת '+hits+' מתוך '+n):litN===0?'הם עדיין מחכים לך':'הדלקת '+litN+' מתוך '+nA;
 var rp=report();
 var msg='שלום יוסי, שיחקתי ב"לאן נוסעים?" באתר ברמת '+LEVELS[CFG.lv].n+' ועברתי '+hits+' צמתים מתוך '+all+'.'+(rp.best?' הכי חזק אצלי: '+AREA[rp.best].n+'.':'')+(rp.worst?' צריך חיזוק ב: '+AREA[rp.worst].n+'.':'')+' אשמח שתעזור לי להדליק גם את העסק שלי.';
 var uniq=learned.filter(function(x,j){return learned.indexOf(x)===j});
 var tale=out?(LIVES===1?'פנייה לא נכונה':({2:'שתי',3:'שלוש',5:'חמש'}[LIVES])+' פניות לא נכונות')+', וציטי עצר בצד הדרך. אבל כל טעות כאן חוסכת טעות אמיתית בעסק. עוד נסיעה?':litN===3&&n===all?'ציטי חונה מול מגדל דוד. שלושתם מאירים, והעיר שוב שומעת אותם.':litN===0?'הלילה עוד ארוך. ציטי מתדלק דיו ויוצא לסיבוב נוסף, ואתם?':'חלק מהעיר כבר מאיר. עוד סיבוב אחד, ושלושתם יחזרו לדבר.';
 root.innerHTML='<div class="ab-end">'+(!out&&allLit&&nA===3?'<img class="ab-celebrate" src="img/end-party.webp" alt="ציטי חוגג בכיכר בירושלים עם ר׳ משה, מיקי ומודי" width="1376" height="768">':trio(lit))+'<h2 class="serif" tabindex="-1">'+head+'</h2><p class="ab-tale">'+tale+'</p>'+
 '<div class="ab-score"><b>'+hits+'</b><span>מתוך '+n+' צמתים'+' · '+LEVELS[CFG.lv].ic+' '+LEVELS[CFG.lv].n+' · '+score+' נקודות · רצף שיא '+best+'</span></div><span class="ab-rank">'+rank+'</span>'+
 rp.html+'<h3 class="ab-lh">מה לקחת מהמשחק</h3><ul class="ab-learn">'+uniq.map(function(x){return'<li>'+esc(x)+'</li>'}).join('')+'</ul>'+
 '<div class="ab-btns"><button class="btn p" type="button" id="ab-again">עוד סיבוב</button><button class="btn" type="button" id="ab-set">⚙ לשנות רמה ואורך</button><a class="btn wa" href="'+WA+encodeURIComponent(msg)+'" rel="noopener">שלחו ליוסי את התוצאה</a><a class="btn" href="#pg-quiz">לאבחון העסק</a></div></div>';
 document.getElementById('ab-again').onclick=function(){start()};document.getElementById('ab-set').onclick=function(){stopT();intro();root.scrollIntoView({block:'start',behavior:rm?'auto':'smooth'})};
 if(out)Snd.over();else Snd.victory();
 if(!out&&allLit)confetti(root.querySelector('.ab-end'));
 root.querySelector('h2').focus({preventScroll:true});
 root.scrollIntoView({block:'start',behavior:rm?'auto':'smooth'})}

intro();
})();
