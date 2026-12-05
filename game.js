/* משחק: התאם בעיה לפתרון. הכול בדפדפן. */
(function(){
'use strict';
/* טיימרים ישנים מתבטלים כשמתחילים מחדש או חוזרים להגדרות */
var GEN=0;function later(f,ms){var g=GEN;return setTimeout(function(){if(g===GEN)f()},ms)}
var root=document.getElementById('gm');if(!root)return;
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var CL1=[
 {n:'איך לקוחות מחליטים',p:[
  ['רוצה שלקוחות יבחרו בחבילה הבינונית','להציג לידה חבילה יקרה יותר','חבילה יקרה גורמת לבינונית להיראות סבירה בהשוואה.'],
  ['רוצה שלקוחות יזדרזו להזמין','לקבוע תאריך סיום למבצע','אנשים מפחדים לפספס הזדמנות יותר משהם רוצים להרוויח אחת.'],
  ['לקוח חדש לא בטוח שכדאי לקנות ממך','להראות לו המלצות של לקוחות אחרים','אנחנו סומכים על מה שאנשים כמונו כבר עשו.'],
  ['רוצה שלקוח מתלבט יחליט לקנות','לתת לו טעימה או דוגמה חינם','מי שקיבל משהו מרגיש צורך טבעי להחזיר טובה.'],
  ['כתבת "שירות מעולה" ואף אחד לא מתרשם','להבטיח משהו שאפשר למדוד, כמו "מגיעים תוך שעה"','הבטחה מדויקת אפשר לבדוק, ולכן מאמינים לה.'],
  ['רוצה שיזכרו את העסק אחרי שקראו עליו','לספר סיפור קצר על לקוח אחד','סיפורים נשארים בזיכרון הרבה יותר מרשימת יתרונות.'],
  ['במחירון שלך 40 מוצרים ומעטים מזמינים','להציג רק ארבע או חמש אפשרויות עיקריות','יותר מדי אפשרויות מעייפות, והלקוח דוחה את ההחלטה.'],
  ['שם העסק ארוך ורשמי ואף אחד לא זוכר אותו','לבחור שם קצר וקל להגייה','שם שקל להגיד בקול נשאר בזיכרון.']]},
 {n:'איך עסק צומח',p:[
  ['הלקוחות מרוצים, אבל כמעט אף אחד לא ממליץ','לבקש המלצה ישירות, מיד אחרי השירות','רוב האנשים ממליצים בשמחה, אבל רק כשמבקשים מהם.'],
  ['אתה מוכר אותו דבר כמו השכן ובאותו מחיר','להוסיף שירות שאין לשכן, כמו משלוח','כשהמוצר זהה, מה שסביב המוצר הוא ההבדל.'],
  ['רוב הקוראים קוראים רק את הכותרת','לשים את ההצעה המלאה בכותרת','אם זה כל מה שנקרא, הכותרת צריכה להכיל את העיקר.'],
  ['העסק שלך שקט אחרי העונה','לקחת הזמנות מראש לעונה הבאה','סוגרים עכשיו, כשהלקוח עוד זוכר אותך.'],
  ['לקוח אחד הביא לך חמישה חברים ואתה רוצה שזה יקרה שוב','להציע הטבה למי שמביא חבר','מה שקרה במקרה הופך לשיטה כשמתכננים אותו.'],
  ['פרסמת בשני לוחות ולא ברור איזה הביא לקוחות','לשאול כל פונה "איפה שמעת עלינו?"','בלי לשאול, אי אפשר לדעת איפה כדאי להמשיך לפרסם.'],
  ['שתי כותרות לאותה הצעה ואין לך מושג איזו עדיפה','לפרסם כל אחת לשבוע ולהשוות כמה פנו','לפעמים מילה אחת משנה את התוצאה, ורק בדיקה מראה את זה.'],
  ['יש לך תקציב קטן ורצון להיות בכל מקום','להתמקד בערוץ אחד ולעשות אותו היטב','נוכחות חזקה בערוץ אחד עדיפה על נוכחות חלשה בחמישה.']]},
 {n:'איך כותבים נכון',p:[
  ['כתבת "איכות ושירות", כמו כל המתחרים','לכתוב משהו מדויק שרק אתה יכול לומר','משפט שכל מתחרה יכול לומר לא אומר כלום על אף אחד.'],
  ['לקורא יש שנייה אחת','להכניס את ההצעה במשפט הראשון','הקורא מחליט אם להמשיך לפי משפט הפתיחה.'],
  ['הטקסט מלא ב"אנחנו" וב"שלנו"','לכתוב על הלקוח: "אתה" ו"שלך"','לקוח מתעניין קודם כל בעצמו.'],
  ['שלט שנהגים רואים בנסיעה','עד שבע מילים, באותיות גדולות','מה שלא נקרא בשנייה אחת, לא נקרא בכלל.'],
  ['הסלוגן ארוך ואי אפשר לחזור עליו','לקצר למשפט קצר וקל להגייה','סלוגן טוב עובר מפה לאוזן, ולכן חייב להיות קל להגיד.'],
  ['תיאור המוצר מלא בנתונים טכניים','לכתוב מה הלקוח מרוויח מהמוצר','לקוח לא קונה תכונות, הוא קונה את מה שהן יעשו לו.'],
  ['מישהו כתב עליך ביקורת שלילית','לענות בנימוס וברוגע, בפומבי','התשובה נקראת גם על ידי כל מי שיבדוק אותך בעתיד.'],
  ['הסרטון שלך ארוך והצופים עוזבים','לפתוח חזק בשלוש שניות ולקצר','הצופה מחליט בשניות הראשונות אם להישאר.']]},
 {n:'איפה ומתי לפרסם',p:[
  ['רוצה למכור לפני פסח','להתחיל לפרסם חודש עד חודש וחצי לפני החג','הקונים מתכננים הרבה לפני החג, ומי שמופיע מוקדם נבחר.'],
  ['ספוט ברדיו שנשמע פעם אחת נשכח','לשדר אותו כמה פעמים באותו שבוע','זיכרון נבנה מחזרה, ולא מחשיפה בודדת.'],
  ['לקוחות זורקים את כרטיס הביקור','להוסיף לכרטיס הטבה או מידע שימושי','אנשים שומרים רק מה שיש בו תועלת.'],
  ['הלקוחות שלך פעילים בקבוצות וואטסאפ','לכתוב הודעה קצרה שקל להעביר הלאה','הודעה שמתאימה להעברה מגיעה לקהל חדש בלי תקציב.'],
  ['יש לך אתר ואין מבקרים','להוסיף כרטיס בגוגל ולשתף את הקישור','אתר לא מביא פניות לבד, צריך דרך להגיע אליו.'],
  ['לא ברור איזה ערוץ פרסום מביא כסף','להשתמש במספר או בקוד שונה לכל ערוץ','בלי סימון לכל ערוץ אי אפשר לדעת על מה להמשיך לשלם.'],
  ['אירוע קהילתי עם הרבה אנשים במקום אחד','להגיע עם הטבה ולרשום פרטים של מתעניינים','קהל מרוכז הוא הזדמנות, כשיש דרך לחזור אליו אחר כך.'],
  ['שמעו את הספוט, אבל שכחו את הטלפון','לומר משפט פנייה קצר וקל לזכירה','מספר ארוך נשכח, ומשפט קצר נשאר.']]},
 {n:'מדידה בסיסית',x:1,p:[
  ['רוצה לדעת אם המבצע הצליח','להשוות את המכירות לפני המבצע ובמהלכו','בלי נקודת השוואה, כל מספר נראה טוב.'],
  ['אין לך מושג כמה פניות מגיעות בשבוע','לרשום כל פנייה ביומן פשוט','מה שלא נספר, אי אפשר לשפר.'],
  ['לא ברור מי הלקוח הממוצע שלך','לרשום פרטים בסיסיים על כל לקוח חדש','אחרי כמה חודשים הדפוס מתגלה מעצמו.'],
  ['לא ידוע כמה עולה לך להביא לקוח חדש','לחלק את הוצאות הפרסום במספר הלקוחות החדשים','החישוב הפשוט הזה מראה אם הפרסום משתלם.']]}];
var CL2=[
 {n:'אבחון: מה באמת הבעיה',p:[
  ['הרבה אנשים רואים את הפרסום ואף אחד לא פונה','לשפר את ההצעה ואת הקריאה לפעולה','כשיש חשיפה ואין תגובה, הבעיה היא במסר ולא בכמות הצופים.'],
  ['מעט פניות, אבל כמעט כולן הופכות ללקוחות','להגדיל את החשיפה','ההצעה כבר עובדת, ולכן כדאי שיותר אנשים יראו אותה.'],
  ['פונים אליך הרבה אנשים שלא מתאימים','לכתוב בפרסום למי אתה מתאים ולמי לא','מסר ממוקד מסנן מראש את מי שלא ירכוש.'],
  ['לקוחות קונים פעם אחת ולא חוזרים','לבנות קשר אחרי הרכישה, כמו הודעה והטבה','החזרה לא קורית לבד, ומי שלא יוזם אותה מפסיד אותה.'],
  ['כולם שואלים רק "כמה זה עולה"','להסביר את הערך לפני שמציגים מחיר','מחיר בלי הקשר נראה יקר, מחיר אחרי ערך נראה הוגן.'],
  ['הפרסום עובד חודש אחד ואז דועך','להפוך אותו לקצב קבוע במקום מאמץ חד פעמי','אנשים צריכים לראות מסר כמה פעמים עד שהם פועלים.'],
  ['התוצאות מגיעות רק מפה לאוזן','לבנות מערכת הפניות קבועה','כשמתכננים את פה לאוזן, הוא כבר לא תלוי במזל.'],
  ['מגיעות פניות ואתה עונה אחרי יום או יומיים','לענות תוך שעות, או להפעיל מענה אוטומטי','לקוח שלא קיבל תשובה מהר פונה למתחרה.'],
  ['פונים אליך, אבל לא סומכים עד שמכירים','להציג הוכחות לפני השיחה: המלצות ותוצאות','הוכחה מראש מקצרת את הדרך ליחסי אמון.'],
  ['הצלחת במודעה אחת ואתה לא יודע לשחזר','לתעד מה נכתב, איפה ומתי, ולחזור על מה שעבד','בלי תיעוד, ההצלחה נשארת מקרית.']]},
 {n:'מסר וקהל',p:[
  ['אתה מוכר לשני קהלים שונים באותה מודעה','לכתוב מודעה נפרדת לכל קהל','כל קהל שואל שאלה אחרת, ומסר אחד לא עונה על שתיהן.'],
  ['הלקוחות לא מבינים במה אתה שונה','להגדיר משפט ייחוד ולחזור עליו בכל מקום','ייחוד עובד רק כשחוזרים עליו עד שהוא נקשר לשם שלך.'],
  ['המוצר חדש ואף אחד לא מכיר אותו','להסביר קודם איזו בעיה הוא פותר','אנשים מחפשים פתרון לבעיה שלהם, ולא מוצר שלא שמעו עליו.'],
  ['המתחרה זול ממך ומוכר יותר','לבסס את המסר על ערך, אמינות ושירות','כשלא מתחרים במחיר, מתחרים במה שהלקוח מקבל.'],
  ['השירות מורכב וקשה להסביר בשתי שורות','להשתמש בדוגמה אחת מחייו של לקוח','דוגמה מוחשית מסבירה יותר מהגדרה מקצועית.'],
  ['הקהל שלך חרדי ומבוגר, ומתגורר באזור אחד','מודעה בלוח מבט ופרסום שכונתי','בקהילה סגורה סומכים על מה שרואים במקום הידוע להם.'],
  ['הקהל שלך צעיר ומחפש בטלפון','כרטיס בגוגל ותוכן קצר בוואטסאפ','כך הוא מחפש, ולשם כדאי להגיע.'],
  ['המסר שלך שונה בכל ערוץ','מסר מרכזי אחד, מותאם לצורה של כל ערוץ','עקביות בונה זיכרון גם כשהצורה משתנה.'],
  ['המסר נכון אבל לא מרגש','לספר על הלקוח אחרי הפתרון','התמונה של "אחרי" גורמת ללקוח לדמיין את עצמו שם.'],
  ['השירות יקר וקשה להצדיק','להציג את עלות אי הטיפול, או הוכחת תוצאה','מחיר נראה גבוה רק כשלא רואים מה מפסידים בלעדיו.']]},
 {n:'אבחון מתקדם',x:1,p:[
  ['יש תוצאות חלשות ואתה לא יודע איפה הבעיה','להתחיל מהחוליה החלשה: חשיפה, פנייה או סגירה','משפר קודם את החוליה שבה הכי הרבה אנשים נופלים.'],
  ['הפרסום יקר ולא ברור אם משתלם','לעקוב אחרי הפניות והעלות לכל לקוח','בלי המספרים האלה, ההחלטה נשארת ניחוש.']]}
];
var CL3=[
 {n:'אסטרטגיה',p:[
  ['עסק חדש בלי מוניטין ותקציב לערוץ אחד','ערוץ שמאפשר אמון מהיר: קהילה והמלצות','בלי מוניטין, הדבר הראשון שצריך הוא אמון.'],
  ['המכירות חזקות רק בשני חודשים בשנה','מנוי או שירות משלים לשאר החודשים','הכנסה קבועה מקטינה את התלות בעונה.'],
  ['אתה תלוי בשלושה לקוחות גדולים','להרחיב לעוד לקוחות וערוץ נוסף','תלות בכמה לקוחות מסכנת את כל העסק.'],
  ['רוצה להעלות מחירים בלי לאבד לקוחות','להוסיף ערך נראה לעין ולהודיע מראש','העלאה שמלווה בערך נראה לעין ובהודעה מוקדמת נתפסת כהוגנת.'],
  ['מתחרה גדול נכנס לשכונה','להדגיש יחס אישי שהוא לא יכול להציע','גדולים מנצחים במחיר ובמגוון, וקטנים בקרבה.'],
  ['יש הרבה פניות ואין זמן לטפל בכולן','לסנן, לקבוע עדיפויות ולהעלות מחיר','כשהביקוש גבוה מהיכולת, הבחירה והמחיר הם הכלים.'],
  ['שירות עונתי שרוצים להפוך לקבוע','חבילה שנתית עם הטבה','הטבה על התחייבות הופכת קנייה חד פעמית להרגל.'],
  ['רוצה להגיע לקהל חדש שלא מכיר אותך','להיעזר בגורם שהקהל כבר סומך עליו','אמון שאול מקצר את הדרך.'],
  ['התקבלה תלונה פומבית על העסק','להכיר בטעות, לתקן ולפרסם מה השתנה','שקיפות הופכת משבר להוכחת אחריות.'],
  ['בעל העסק עושה הכול לבד ונשחק','לתעדף מה רק הוא יכול לעשות ולהעביר את השאר','צמיחה דורשת לשחרר מה שאחרים יכולים לעשות.']]},
 {n:'מדידה והחלטות',p:[
  ['הפרסום עולה אלף שקל ומביא חמש פניות','לחשב כמה עולה כל לקוח ולהשוות לרווח ממנו','בלי חישוב, אי אפשר לדעת אם הפרסום משתלם.'],
  ['שני ערוצים נותנים אותו מספר פניות','להשוות איזה מהם הופך ללקוחות','מספר הפניות לא אומר הרבה, איכותן כן.'],
  ['הפניות עלו אבל המכירות לא','לבדוק מה קורה אחרי הפנייה: מענה, מחיר והמשך','לפעמים הבעיה לא בפרסום אלא בהמשך הדרך.'],
  ['ערוץ חדש לא הצליח אחרי שבוע','לשפר ולתת לו זמן לפני החלטה','ערוץ אחד ושבוע אחד הם מדגם קטן מדי כדי להחליט.'],
  ['לא ברור כמה לקוחות חוזרים','לרשום כל לקוח ולבדוק מי חזר','מה שלא נרשם, לא ניתן למדוד.'],
  ['הרבה לייקים ומעט פניות','להוסיף הצעה וקריאה לפעולה','אהדה היא לא פנייה. צריך להזמין לפעול.'],
  ['מבצע הצליח אבל הרווח ירד','לחשב רווחיות לפני שחוזרים עליו','הרבה מכירות במחיר נמוך יכולות להיות הפסד.'],
  ['כל שבוע אתה מנסה ערוץ חדש','לעצור ולבחור מדד אחד לבדיקה','בלי מדד קבוע, אי אפשר ללמוד מהניסויים.'],
  ['אתה מתלבט בין שתי הצעות','לבדוק כל אחת בקהל קטן','בדיקה קטנה זולה מטעות גדולה.'],
  ['הצלחת ואתה לא יודע למה','לרשום מה היה שונה ולשחזר בקטן','הבנת ההצלחה היא מה שמאפשר לחזור עליה.']]}];
var LV=[{n:'רמה 1: מתחיל',cl:CL1,k:6,pen:10},{n:'רמה 2: מתקדם',cl:CL2,k:8,pen:8},{n:'רמה 3: מומחה',cl:CL3,k:8,pen:8}];
var LEVEL=0;
var DOMS=[['mix','הכול מעורב','כל התחומים יחד'],['sales','מכירות','שכנוע, מחיר וסגירה'],['mkt','שיווק','קהל, מסר ואסטרטגיה'],['ad','פרסום וכתיבה','ניסוח, ערוצים ותזמון'],['meas','מדידה וניהול','מספרים והחלטות']];
var TG={ /* רמה:{אשכול:{ברירת מחדל:[..], אינדקס:[..]}} */
 0:{0:{d:['sales'],5:['sales','ad'],7:['sales','ad']},1:{d:['mkt'],0:['mkt','sales'],1:['mkt','sales'],5:['mkt','meas'],6:['mkt','meas']},2:{d:['ad'],0:['ad','mkt'],2:['ad','mkt']},3:{d:['ad'],0:['ad','mkt'],4:['ad','mkt'],5:['ad','meas']},4:{d:['meas']}},
 1:{0:{d:[],0:['mkt','meas','ad'],1:['mkt','meas','ad'],2:['sales','mkt'],3:['sales'],4:['sales'],5:['mkt','meas','ad'],6:['mkt','meas'],7:['sales'],8:['sales'],9:['meas']},1:{d:['mkt'],0:['mkt','ad'],2:['mkt','ad'],3:['mkt','sales'],5:['mkt','ad'],6:['mkt','ad'],7:['mkt','ad'],8:['mkt','ad'],9:['mkt','sales']},2:{d:['meas']}},
 2:{0:{d:['mkt'],0:['mkt','ad'],1:['mkt','sales'],3:['mkt','sales'],5:['mkt','sales'],6:['mkt','sales'],7:['mkt','ad'],8:['mkt','sales']},1:{d:['meas'],0:['meas','ad'],1:['meas','ad'],2:['meas','sales'],3:['meas','ad'],5:['meas','ad'],6:['meas','sales'],7:['meas','ad']}}};
var PAIRS=[],lastC=-1,seenP={},DOM='mix';
function tagsOf(l,ci,i){var t=(TG[l]||{})[ci]||{d:[]};return t[i]||t.d||[]}
function draw(){
 var CL=LV[LEVEL].cl,K=LENQ,pool=[],topic,key;
 if(DOM==='mix'){
  var ok=CL.map(function(c,i){return i}).filter(function(i){return !CL[i].x});
  var order=ok.filter(function(i){return i!==lastC||ok.length<2});var ci=shuf(order)[0];lastC=ci;topic=CL[ci].n;
  if(CL[ci].p.length>=K)CL[ci].p.forEach(function(p,i){pool.push({k:LEVEL+'-m-'+ci+'-'+i,p:p})});
  else{topic='הכול מעורב';ok.forEach(function(c){CL[c].p.forEach(function(p,i){pool.push({k:LEVEL+'-m-'+c+'-'+i,p:p})})})}}
 else{
  topic=DOMS.filter(function(d){return d[0]===DOM})[0][1];
  CL.forEach(function(c,ci){c.p.forEach(function(p,i){if(tagsOf(LEVEL,ci,i).indexOf(DOM)>-1)pool.push({k:LEVEL+'-'+DOM+'-'+ci+'-'+i,p:p})})})}
 var fresh=pool.filter(function(x){return !seenP[x.k]});var kk=Math.min(K,pool.length);
 if(fresh.length<kk){pool.forEach(function(x){delete seenP[x.k]});fresh=pool}
 var pick=shuf(fresh).slice(0,kk);pick.forEach(function(x){seenP[x.k]=1});
 PAIRS=pick.map(function(x){return x.p});PAIRS.topic=topic}
var st,first,lock;
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
/* ===== הגדרה בשלבים: תחום, רמה, אורך, זמן. כל שלב במסך משלו ===== */
var LENS=[['short','קצר',5,'5 שאלות, בערך 3 דקות'],['mid','בינוני',8,'8 שאלות'],['long','ארוך',12,'12 שאלות, לאלופים']];
var TIMES=[[0,'בלי מגבלה','חושבים בנחת'],[30,'30 שניות','לשאלה'],[15,'15 שניות','לשאלה, למהירים']];
var LENQ=8,TLIM=0,STEP=0;
var LVINFO=[['רמה 1','מתחיל','עקרונות בסיסיים.'],['רמה 2','מתקדם','לאבחן מה באמת הבעיה מאחורי התסמין.'],['רמה 3','מומחה','החלטות אסטרטגיות, מדידה ותקציב.']];
function steps(n){var N=['תחום','רמה','אורך','זמן'];return '<ol class="gsteps" aria-label="שלבי ההגדרה">'+N.map(function(t,k){return '<li class="'+(k<n?'done':k===n?'cur':'')+'"'+(k===n?' aria-current="step"':'')+'><i>'+(k<n?'✓':k+1)+'</i><span>'+t+'</span></li>'}).join('')+'</ol>'}
function screen(h){root.innerHTML='';var d=el('div','gscr',h);root.appendChild(d);var t=d.querySelector('h2');if(t)try{t.focus({preventScroll:true})}catch(e){}
 var r=root.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)root.scrollIntoView({block:'start',behavior:rm?'auto':'smooth'});return d}
function chooser(n,title,sub,items,cur,onPick){
 var d=screen(steps(n)+'<h2 class="serif gstep-h" tabindex="-1">'+title+'</h2><p class="ghelp">'+sub+'</p><div class="gpick"></div>'+(n?'<button type="button" class="gback">→ חזרה</button>':''));
 var g=d.querySelector('.gpick');
 items.forEach(function(x,k){var b=el('button','gpk'+(k===cur?' on':''),x);b.type='button';b.addEventListener('click',function(){onPick(k)});g.appendChild(b)});
 var bk=d.querySelector('.gback');if(bk)bk.addEventListener('click',function(){STEP=n-1;menu()})}
function menu(){GEN++;stopQ();
 if(STEP===0)chooser(0,'באיזה תחום נשחק?','בחרו את התחום שהכי מעניין אתכם.',DOMS.map(function(x){return '<b>'+x[1]+'</b><span>'+x[2]+'</span>'}),DOMS.map(function(x){return x[0]}).indexOf(DOM),function(k){DOM=DOMS[k][0];STEP=1;menu()});
 else if(STEP===1)chooser(1,'באיזו רמה?','ברמות הגבוהות אין תשובה ברורה מאליה, וצריך לחשוב כמו יועץ.',LVINFO.map(function(x,i){return '<span class="glk">'+x[0]+'</span><b>'+x[1]+'</b><span>'+x[2]+'</span>'}),LEVEL,function(k){LEVEL=k;seenP={};lastC=-1;STEP=2;menu()});
 else if(STEP===2)chooser(2,'כמה שאלות?','אפשר להתחיל בקצר ולהגדיל אחר כך.',LENS.map(function(x){return '<b>'+x[1]+'</b><span>'+x[3]+'</span>'}),LENS.map(function(x){return x[2]}).indexOf(LENQ),function(k){LENQ=LENS[k][2];STEP=3;menu()});
 else chooser(3,'מגבלת זמן?','עם שעון כל שאלה הופכת לאתגר. נגמר הזמן? זה נחשב טעות.',TIMES.map(function(x){return '<b>'+(x[0]?'⏱ ':'')+x[1]+'</b><span>'+x[2]+'</span>'}),TIMES.map(function(x){return x[0]}).indexOf(TLIM),function(k){TLIM=TIMES[k][0];STEP=0;start()})}

/* ===== שאלה: שלושה מסכים. שאלה ותשובות, ציטי כותב, מסקנה ותובנה ===== */
var qi=0,ORDER=[],busyQ=false,qT=null,qEnd=0;
function stopQ(){if(qT){clearInterval(qT);qT=null}}
function start(){GEN++;stopQ();
 draw();
 st={ok:0,miss:0,hard:{}};qi=0;busyQ=false;ORDER=shuf(PAIRS.map(function(p,i){return i}));
 question()}
function opts(idx){
 var right=PAIRS[idx][1],pool=[];
 PAIRS.forEach(function(p,i){if(i!==idx)pool.push(p[1])});
 var more=[];LV[LEVEL].cl.forEach(function(c){c.p.forEach(function(p){if(p[1]!==right&&pool.indexOf(p[1])<0)more.push(p[1])})});
 var wrong=shuf(pool).slice(0,3);if(wrong.length<3)wrong=wrong.concat(shuf(more).slice(0,3-wrong.length));
 return shuf([{t:right,ok:true}].concat(wrong.map(function(t){return {t:t,ok:false}})))}
function head(){return '<div class="gtop"><p class="gstat" role="status">שאלה <b>'+(qi+1)+'</b> מתוך '+PAIRS.length+' · נכונות: <b>'+st.ok+'</b></p><span class="glvl">'+LV[LEVEL].n+' · '+PAIRS.topic+'</span><span class="gtb"><button type="button" class="btn grs" aria-label="משחק חוזר, אותן הגדרות">🔁 שוב</button><button type="button" class="btn gch">⚙️ הגדרות</button></span></div><div class="gq-prog" aria-hidden="true"><i style="width:'+(qi/PAIRS.length*100)+'%"></i></div>'}
function bindHead(d){d.querySelector('.gch').addEventListener('click',function(){STEP=0;menu()});d.querySelector('.grs').addEventListener('click',start)}
function question(){
 stopQ();var idx=ORDER[qi],P=PAIRS[idx],O=opts(idx),L='אבגד';busyQ=false;
 var d=screen(head()+'<div class="gq-card"><span class="gq-lbl">הבעיה של בעל העסק</span><h2 class="gq-p serif" tabindex="-1">'+esc(P[0])+'</h2><span class="gq-ask">מה הכי נכון לעשות?</span></div>'+
  (TLIM?'<div class="gq-tm" aria-hidden="true"><i></i><b>'+TLIM+'</b></div>':'')+'<div class="gq-opts" role="group" aria-label="תשובות"></div>');
 d.classList.add('gs-q');bindHead(d);
 var list=d.querySelector('.gq-opts');
 O.forEach(function(o,k){var b=el('button','gq-o','<span class="gq-l" aria-hidden="true">'+L[k]+'</span><span class="gq-t">'+esc(o.t)+'</span>');b.type='button';if(o.ok)b.dataset.ok='1';
  b.addEventListener('click',function(){choose(b,o,idx)});list.appendChild(b)});
 if(TLIM){var tm=d.querySelector('.gq-tm');qEnd=Date.now()+TLIM*1000;
  qT=setInterval(function(){if(!tm.isConnected){stopQ();return}var left=Math.max(0,qEnd-Date.now()),s=Math.ceil(left/1000);
   tm.querySelector('b').textContent=s;tm.querySelector('i').style.width=(left/(TLIM*10))+'%';tm.classList.toggle('hot',s<=5);
   if(left<=0){stopQ();if(!busyQ){busyQ=true;st.miss++;st.hard[idx]=1;insight(null,idx)}}},100)}}
function choose(b,o,idx){
 if(busyQ)return;busyQ=true;stopQ();
 [].forEach.call(root.querySelectorAll('.gq-o'),function(x){x.disabled=true;if(x!==b)x.classList.add('fade')});b.classList.add('chosen');
 if(o.ok)st.ok++;else{st.miss++;st.hard[idx]=1}
 later(function(){write(o,idx)},rm?0:350)}
/* מסך 2: ציטי כותב את התשובה שנבחרה */
function write(o,idx){
 var d=screen(head()+'<p class="gw-q">'+esc(PAIRS[idx][0])+'</p><div class="gpaper"><span class="gp-h">ציטי כותב את התשובה שבחרתם:</span><p class="gp-t"><span class="gp-w"></span><span class="gp-c"></span></p><img class="gp-pen" src="img/citi-write.webp" alt="" width="261" height="413"><img class="gp-react" alt="" width="269" height="420"></div><button type="button" class="gskip">דלגו ←</button>');
 d.classList.add('gs-w');bindHead(d);
 var paper=d.querySelector('.gpaper'),w=d.querySelector('.gp-w'),c=d.querySelector('.gp-c'),pen=d.querySelector('.gp-pen'),txt=o.t,n=0,step=Math.max(18,Math.min(45,2200/txt.length)),gone=false;
 function next(){if(gone)return;gone=true;insight(o,idx)}
 d.querySelector('.gskip').addEventListener('click',next);
 function place(){var pr=paper.getBoundingClientRect(),cr=c.getBoundingClientRect(),pw=pen.offsetWidth,ph=pen.offsetHeight;
  pen.style.left=(cr.left-pr.left-pw*.552)+'px';pen.style.top=(cr.bottom-pr.top-ph*.96)+'px'}
 function done(){
  paper.classList.add('end',o.ok?'lit':'dim');
  var rc=paper.querySelector('.gp-react');rc.src='img/'+(o.ok?'citi-yay':'citi-oops')+'.webp';rc.alt=o.ok?'ציטי שמח':'ציטי עצוב';
  if(o.ok)spark(paper);
  later(next,rm?600:1700)}
 if(rm){w.textContent=txt;place();done();return}
 paper.classList.add('writing');
 later(function tick(){
  if(!paper.isConnected||gone)return;
  n=Math.min(txt.length,n+1);w.textContent=txt.slice(0,n);place();
  pen.style.setProperty('--wob',(n%2?-3:3)+'deg');
  if(n<txt.length)later(tick,step);else{paper.classList.remove('writing');later(done,250)}},450)}
/* מסך 3: המסקנה והתובנה */
function insight(o,idx){
 var P=PAIRS[idx],last=qi===PAIRS.length-1,ok=o&&o.ok,late=!o;
 var d=screen(head()+'<div class="gin '+(ok?'good':'bad')+'"><img class="gin-c" src="img/'+(ok?'citi-yay':'citi-oops')+'.webp" alt="'+(ok?'ציטי שמח':'ציטי עצוב')+'" width="269" height="420">'+
  '<div class="gin-b"><h2 class="serif gin-v" tabindex="-1">'+(late?'⏰ נגמר הזמן':ok?shuf(['בול! ציטי זוהר.','תשובה של מקצוען.','בדיוק ככה.'])[0]:'לא הפעם.')+'</h2>'+
  (o&&!ok?'<p class="gin-a no"><b>בחרתם:</b> '+esc(o.t)+'</p>':'')+
  '<p class="gin-a yes"><b>'+(ok?'התשובה שלכם:':'התשובה הנכונה:')+'</b> '+esc(P[1])+'</p>'+
  '<div class="gin-tip"><span>💡 התובנה</span><p>'+esc(P[2])+'</p></div>'+
  '<button type="button" class="btn p gq-next">'+(last?'לציון שלי ←':'לשאלה הבאה ←')+'</button></div></div>');
 d.classList.add('gs-i');bindHead(d);
 d.querySelector('.gq-next').addEventListener('click',function(){if(last)win();else{qi++;question()}})}
function spark(box){if(rm)return;var cs=['#FFD24A','#FFF3CF','#F0A532','#B7E4A8'];
 for(var k=0;k<18;k++){var s=document.createElement('i');s.className='gp-sp';s.style.setProperty('--x',(Math.random()*2-1)*160+'px');s.style.setProperty('--y',-(30+Math.random()*120)+'px');s.style.background=cs[k%4];s.style.animationDelay=(Math.random()*.15)+'s';box.appendChild(s);(function(s){later(function(){s.remove()},1300)})(s)}}
function win(){stopQ();
 var score=Math.round(st.ok/PAIRS.length*100);
 var T=score>=90?['מצוין','אתה מבין היטב איך עסק צומח. כשמחברים את זה לביצוע, התוצאות מגיעות.']:score>=70?['טוב מאוד','יש לך אינסטינקט טוב לשיווק. כמה פתרונות כדאי לדייק.']:score>=50?['לא רע','חלק מההתאמות היו קשות, וזה טבעי: בשיווק פתרון שנראה נכון לא תמיד מתאים.']:['יש מה ללמוד','זה בדיוק מה שקורה בעסקים אמיתיים: הרבה פתרונות נראים טובים, ורק אחד מתאים.'];
 var hard=Object.keys(st.hard).slice(0,3);
 root.innerHTML='';
 var h='<div class="gwin"><img src="img/citi.webp" alt="" width="120" height="170"><p class="qk">הציון שלך ב'+LV[LEVEL].n+', '+PAIRS.topic+'</p><div class="gscore"><b>'+score+'</b><span>מתוך 100</span></div><h2 class="serif" tabindex="-1">'+T[0]+'</h2><p class="qlead">'+T[1]+' טעויות במשחק: '+st.miss+'.</p>';
 if(hard.length)h+='<div class="ghard"><h3 class="serif">שווה לזכור</h3><ul>'+hard.map(function(i){var p=PAIRS[+i];return '<li><b>'+esc(p[0])+'</b><span>'+esc(p[1])+'. '+esc(p[2])+'</span></li>'}).join('')+'</ul></div>';
 h+='<div class="grec"><h3 class="serif">כדאי שנדבר</h3><p>במשחק זה נראה פשוט, אבל בעסק אמיתי כל בעיה מורכבת יותר. ספר ליוסי על העסק שלך, ובשיחה קצרה תקבל כיוון מדויק: מה לתקן קודם, איפה לפרסם ומה לכתוב.</p></div>';
 h+='<div class="gbtns"><a class="btn wa" href="https://wa.me/972585671970?text='+encodeURIComponent('שלום יוסי, שיחקתי במשחק באתר וקיבלתי '+score+'. הייתי רוצה לדבר על העסק שלי בקשר ל')+'" rel="noopener">לדבר עם יוסי בוואטסאפ</a><a class="btn p" href="#pg-quiz">לאפיון העסק</a>'+(LEVEL<2?'<button type="button" class="btn gnext">לרמה הבאה</button>':'')+'<button type="button" class="btn gagain">🔁 שוב, אותן הגדרות</button><button type="button" class="btn gset">⚙️ שינוי הגדרות</button></div></div>';
 root.innerHTML=h;root.querySelector('.gagain').addEventListener('click',start);root.querySelector('.gset').addEventListener('click',function(){STEP=0;menu()});var gn=root.querySelector('.gnext');if(gn)gn.addEventListener('click',function(){LEVEL++;seenP={};lastC=-1;start()});
 var hh=root.querySelector('h2');try{hh.focus({preventScroll:true})}catch(e){}}
menu();
})();
