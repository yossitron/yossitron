/* משחק: מי מוכר יותר? שני שלטים, שתי שיחות או שתי מודעות, ובוחרים מה עובד. הכול בדפדפן. */
(function(){
'use strict';
var root=document.getElementById('ab');if(!root)return;
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var fine=matchMedia('(pointer:fine)').matches;
var WA='https://wa.me/972585671970?text=';
var ONE={sign:'שלט',chat:'שיחה',ad:'מודעה'};
var NOUN={sign:'בשלט',chat:'בשיחה',ad:'במודעה'};
var TYPES={sign:'שלט חנות',chat:'שיחת מכירה',ad:'מודעה בעיתון'};
function fmt(s){return esc(s).replace(/\d[\d־-]*\d/g,function(m){return /[־-]/.test(m)?'<bdi dir="ltr">'+m.replace(/־/g,'-')+'</bdi>':m})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* כל סבב: שתי אפשרויות. good = האינדקס של האפשרות שמוכרת יותר. p = שם העיקרון. */
var R=[
 /* ---- שלטים ---- */
 {t:'sign',p:'מסר אחד',q:'איזה שלט יכניס יותר הולכי רגל למאפייה?',ctx:'רחוב עמוס. עוברים ליד החנות ברגל, ומעיפים מבט בשלט לשנייה וחצי.',
  o:[{busy:'מאפיית הכפר',sm:'מאפים טריים, לחמים, עוגות, עוגיות, בורקסים, פיתות, לחמניות, מגשי אירוח והזמנות לאירועים. כשר למהדרין. פתוח א׳ עד ה׳ 6:00 עד 20:00'},{big:'לחם חם.',sm:'כל בוקר מ־6:00'}],good:1,
  w:'בשנייה וחצי העין קולטת שלוש או ארבע מילים, לא רשימה. "לחם חם" מייצר תמונה וריח, ומכניס פנימה. את כל שאר המוצרים הלקוח יגלה בתוך החנות.',l:'לשלט יש תפקיד אחד: לעצור ולהכניס. מסר אחד בלבד.'},
 {t:'sign',p:'מיצוב לנישה',q:'שתי מספרות באותו רחוב. לאיזו יבואו יותר הורים עם ילדים קטנים?',ctx:'שתיהן גוזרות לילדים באותו מחיר.',
  o:[{big:'מספרת שלום',sm:'תספורות לכל המשפחה · גברים, נשים וילדים'},{big:'תספורת בלי בכי',sm:'כיסא מכונית, סרט מצויר ומדבקה בסוף'}],good:1,
  w:'"לכל המשפחה" מנסה לדבר עם כולם, ולכן לא מדבר עם אף אחד. השלט השני פוגע בדיוק בפחד של ההורה, ונותן לו סיבה לבחור דווקא בו, גם אם הוא גוזר גם מבוגרים.',l:'מי שמדבר לכולם לא נבחר על ידי אף אחד. בוחרים קהל.'},
 {t:'sign',p:'תועלת מול תכונה',q:'איזה שלט ימכור יותר משקפיים?',ctx:'חנות אופטיקה במרכז מסחרי. רוב העוברים כבר יודעים שהם צריכים משקפיים.',
  o:[{big:'משקפיים תוך שעה',sm:'בדיקת ראייה ומסגרת, וחוזרים הביתה רואים'},{big:'מעבדה ממוחשבת',sm:'טכנולוגיה מתקדמת לליטוש עדשות'}],good:0,
  w:'"מעבדה ממוחשבת" היא תכונה: מה יש לעסק. "תוך שעה" היא תועלת: מה הלקוח מקבל. הלקוח לא קונה מעבדה, הוא קונה לצאת מהקניון עם משקפיים על האף.',l:'מוכרים את מה שהלקוח מקבל, לא את מה שיש לך.'},
 {t:'sign',p:'קריאוּת ממרחק',q:'אותו טקסט בדיוק. איזה שלט ייקרא מהצד השני של הכביש?',ctx:'החנות נמצאת מול תחנת אוטובוס, 20 מטר מהמדרכה ממול.',
  o:[{big:'תיקון טלפונים',sm:'במקום, תוך 30 דקות',fancy:true},{big:'תיקון טלפונים',sm:'במקום, תוך 30 דקות'}],good:1,
  w:'שלט "יפה" באותיות דקות, מסולסלות ובניגוד חלש נעלם במרחק. מה שקובע הוא ניגוד חזק בין הטקסט לרקע ואות עבה ופשוטה. העיצוב משרת את הקריאה, לא להפך.',l:'ניגוד ועובי אות לפני יופי.'},
 {t:'sign',p:'שבע מילים',q:'איזה שלט דרכים יביא יותר נהגים לבית הקפה?',ctx:'שלט גדול ליד צומת. נהגים חולפים על פניו במהירות 60 קמ״ש.',
  o:[{big:'קפה. 2 דק׳ מכאן.',sm:'פנייה ראשונה ימינה ←'},{busy:'בית קפה ומסעדה חלבית ״הגבעה״',sm:'ארוחות בוקר, סלטים, פסטות, טוסטים, מאפים, קינוחים, משקאות חמים וקרים, חניה, אירועים קטנים, משלוחים'}],good:0,
  w:'נהג קורא בערך שבע מילים בזמן שהוא חולף. השלט הראשון עונה על שלוש השאלות היחידות שמעניינות אותו: מה, כמה רחוק ואיך מגיעים. את השני אי אפשר לקרוא בלי לעצור את האוטו.',l:'שלט דרכים: עד שבע מילים, ופעולה ברורה.'},

 /* ---- שיחות מכירה ---- */
 {t:'chat',p:'אבחון לפני המלצה',q:'לקוח נכנס ואומר "אני מחפש מזרן". איזה מוכר יסגור עסקה?',ctx:'חנות מזרנים. הלקוח לא מכיר את הסוגים השונים.',
  o:[{n:'אבי',m:[['c','שלום, אני מחפש מזרן.'],['s','יש לנו 40 דגמים! קפיצים, ויסקו, לטקס, היברידי. עכשיו מבצע 1+1 ו־12 תשלומים.'],['c','אה... וואו. אני אסתובב קצת.']]},
     {n:'בני',m:[['c','שלום, אני מחפש מזרן.'],['s','בשמחה. על איזה צד אתה ישן בדרך כלל?'],['c','על הצד. ולפעמים כואב לי הגב בבוקר.'],['s','אז תשכב רגע על זה. הוא רך בכתפיים ותומך בגב. איך זה מרגיש?']]}],good:1,
  w:'יותר מדי אפשרויות משתקות את הלקוח, והוא בורח "להסתובב". בני אבחן קודם, ואז הציע פתרון אחד שמתחבר לבעיה שהלקוח עצמו אמר בקול. קשה להגיד לא למשהו שמתאים בדיוק למה שאמרת.',l:'קודם אבחון, אחר כך המלצה אחת.'},
 {t:'chat',p:'ערך לפני הנחה',q:'הלקוחה אומרת "זה יקר לי". איזו תגובה תמכור בלי לשרוף את המחיר?',ctx:'מכונת כביסה. הלקוחה כמעט סגרה.',
  o:[{n:'דודי',m:[['c','זה יקר לי.'],['s','בסדר, אני מוריד לך 20%. רק אל תספרי לאף אחד 😉'],['c','רגע, אז כמה זה באמת שווה?']]},
     {n:'רחלי',m:[['c','זה יקר לי.'],['s','אני מבינה. יקר לעומת מה?'],['c','לעומת הדגם הפשוט.'],['s','זה חוסך מים, שקט, ועם אחריות לחמש שנים. יוצא בערך 2 ש״ח ליום. רוצה שנעמיד אותם זה ליד זה?']]}],good:1,
  w:'הנחה מיידית מלמדת את הלקוחה שהמחיר היה מנופח, ומעלה חשד לגבי כל השאר. רחלי ביררה מול מה המחיר "יקר", ואז פירקה אותו לערך יומי. ההתנגדות לא הייתה למחיר אלא לחוסר בהירות לגבי מה מקבלים.',l:'על "יקר" עונים בערך ובהשוואה, לא בהנחה.'},
 {t:'chat',p:'צעד הבא מוגדר',q:'הלקוח אומר "אני צריך לחשוב על זה". מי ימשיך את המכירה?',ctx:'פגישת היכרות על כתיבת סלוגן לעסק.',
  o:[{n:'שמעון',m:[['c','נשמע טוב, אני צריך לחשוב על זה.'],['s','בטח, תחשוב בנחת. יום טוב!']]},
     {n:'יעל',m:[['c','נשמע טוב, אני צריך לחשוב על זה.'],['s','בטח. מה הדבר העיקרי שאתה רוצה לבדוק?'],['c','בעיקר את התקציב.'],['s','אשלח לך עכשיו שתי חבילות עם מחיר. נדבר ביום חמישי בעשר?']]}],good:1,
  w:'"אני צריך לחשוב" כמעט תמיד מסתיר ספק אחד ספציפי. יעל חשפה אותו, טיפלה בו, וקבעה צעד הבא עם יום ושעה. שיחה שנגמרת בלי צעד הבא היא שיחה שנגמרה.',l:'כל שיחה נסגרת בצעד הבא, עם תאריך.'},
 {t:'chat',p:'עיגון מחיר',q:'לקוח שואל "כמה עולה אתר?". איזו תשובה תוביל לעסקה גדולה יותר?',ctx:'בעל עסק קטן שאין לו מושג כמה זה עולה.',
  o:[{n:'אורי',m:[['c','כמה עולה אצלכם אתר?'],['s','6,000 ש״ח.'],['c','וואו. אני אבדוק עוד הצעות.']]},
     {n:'מיכל',m:[['c','כמה עולה אצלכם אתר?'],['s','יש שלוש חבילות: בסיס ב־3,500, מומלצת ב־6,000 עם חנות וקידום, ופרימיום ב־11,000.'],['s','רוב העסקים בגודל שלך בוחרים את המומלצת.'],['c','אז כנראה המומלצת.']]}],good:1,
  w:'מחיר בודד נמדד מול כלום, ולכן נראה גבוה. כשיש חבילה יקרה יותר, האמצעית נראית סבירה (עיגון), והמשפט "רוב העסקים בגודל שלך" נותן ללקוח אישור חברתי לבחור בה.',l:'שלוש אפשרויות ועוגן גבוה הופכים את האמצעית לבחירה טבעית.'},
 {t:'chat',p:'תכונה ← תועלת',q:'הורה מתלבט על טלפון חדש. מי מסביר בצורה שתמכור?',ctx:'הלקוח לא מבין במפרטים טכניים.',
  o:[{n:'גיל',m:[['c','למה דווקא הטלפון הזה?'],['s','מעבד שמונה ליבות, 12 ג׳יגה זיכרון, מצלמה של 50 מגה־פיקסל עם צמצם 1.8.'],['c','אהה... ומה זה אומר?']]},
     {n:'שירה',m:[['c','למה דווקא הטלפון הזה?'],['s','יש לך ילדים קטנים? הוא מצלם חד גם באולם חשוך, בהופעה של הגן.'],['c','זה בדיוק מה שתמיד יוצא לי מטושטש!']]}],good:1,
  w:'גיל מנה תכונות, והלקוח נשאר עם "ומה זה אומר?". שירה תרגמה את אותה מצלמה לרגע בחיים של הלקוח. אנשים לא קונים מפרט, הם קונים את התמונה שתהיה להם.',l:'כל תכונה מתורגמת לרגע בחיים של הלקוח.'},

 /* ---- מודעות ---- */
 {t:'ad',p:'כותרת בגוף שני',q:'איזו מודעה תביא יותר טלפונים לקליניקה?',ctx:'מודעה בעלון השבועי של השכונה.',
  o:[{h:'פיזיותרפיה מתקדמת',b:'שיטות טיפול חדשניות, צוות מקצועי ומנוסה, ציוד חדיש. קליניקה מאובזרת במיקום מרכזי.',cta:'לפרטים: 02־000־0000'},
     {h:'כואב לך הגב <span class="np-mark">כבר בבוקר?</span>',b:'רוב המטופלים שלנו מרגישים הבדל אחרי שלושה טיפולים. הטיפול הראשון כולל אבחון מלא.',cta:'תורים השבוע: 02־000־0000'}],good:1,
  w:'80% מהקוראים קוראים רק כותרת. "מתקדמת" ו"חדשנית" כותבות כל הקליניקות. שאלה בגוף שני גורמת לקורא שכואב לו להגיד "זה אני", והגוף נותן לו סיבה להתקשר השבוע.',l:'הכותרת עושה 80% מהעבודה. כותבים אותה אל הקורא.'},
 {t:'ad',p:'אורך לפי ההחלטה',q:'קורס ערב בבישול. איזו מודעה תמלא יותר מקומות?',ctx:'8 מפגשים ב־880 ש״ח. הקוראים יושבים בבית עם העלון, יש להם זמן.',
  o:[{h:'קורס בישול',b:'נרשמים עכשיו!',cta:'02־000־0000'},
     {h:'8 ערבים, <span class="np-mark">8 ארוחות שבת</span>',small:['כל ערב מבשלים מנה שלמה ולוקחים הביתה','ימי שני 19:30, במרכז הקהילתי','קבוצה של 12 משתתפים בלבד','880 ש״ח לכל הקורס, כולל חומרי גלם'],cta:'שריון מקום: 02־000־0000'}],good:1,
  w:'כאן דווקא הארוכה מנצחת. ככל שההחלטה יקרה ומחייבת יותר, הקורא צריך יותר מידע כדי להגיד כן: מתי, איפה, כמה ומה יוצא לו. קצר מתאים לשלט ולקנייה ספונטנית, לא להתחייבות של חודשיים.',l:'כמה לכתוב? כמה שההחלטה דורשת.'},
 {t:'ad',p:'הנעה לפעולה',q:'אותה הצעה, אותו מחיר. איזו מודעה תביא יותר פניות?',ctx:'חברת מזגנים, לפני הקיץ.',
  o:[{h:'מבצע מזגנים!',b:'המחירים הכי טובים בעיר. התקנה מקצועית ושירות אמין.',cta:'לפרטים נוספים'},
     {h:'מזגן שקט, <span class="np-mark">מותקן תוך 48 שעות</span>',b:'כולל פירוק הישן ופינוי. שלחו "מזגן" בוואטסאפ וקבלו מחירון תוך דקה.',cta:'וואטסאפ: 058־000־0000'}],good:1,
  w:'"לפרטים נוספים" משאיר לקורא להבין לבד מה לעשות, ורוב האנשים לא יעשו כלום. המודעה השנייה נותנת הבטחה שאפשר לבדוק (48 שעות) ופעולה אחת, קלה ומיידית: מילה אחת בוואטסאפ.',l:'פעולה אחת, קלה, עם תמורה מיידית.'},
 {t:'ad',p:'הוכחה חברתית ספציפית',q:'איזו מודעה תגרום לקורא לסמוך על האינסטלטור?',ctx:'שתי מודעות של אותו בעל מקצוע.',
  o:[{h:'הלקוחות שלנו מרוצים!',b:'שירות ברמה הגבוהה ביותר. שביעות רצון של 100%.',cta:'02־000־0000'},
     {h:'״הגיעו תוך שעה וסידרו את הדוד לפני שבת״',b:'רחל לוי, בית שמש',cta:'אינסטלציה ש. אוחיון · 02־000־0000'}],good:1,
  w:'"100% שביעות רצון" נשמע כמו פרסומת, כי זו פרסומת. ציטוט עם שם, עיר ופרט קטן ("לפני שבת") נשמע כמו אדם אמיתי שאפשר לבדוק. ההוכחה משכנעת לפי מידת הפירוט שלה.',l:'המלצה עם שם, מקום ופרט אחד מדויק.'},
 {t:'ad',p:'מסגור מחיר',q:'אותו מנוי לחדר כושר. איזה ניסוח מחיר יביא יותר הרשמות?',ctx:'מנוי שנתי ב־1,095 ש״ח.',
  o:[{h:'מנוי שנתי ב־1,095 ש״ח',b:'חדר כושר מאובזר, חוגים וסאונה.',cta:'הרשמה: 02־000־0000'},
     {h:'<span class="np-mark">3 ש״ח ביום.</span> פחות מקפה.',b:'מנוי שנתי עם חדר כושר מאובזר, חוגים וסאונה.',cta:'הרשמה: 02־000־0000'}],good:1,
  w:'1,095 ש״ח נמדד מול חשבון הבנק. 3 ש״ח ביום נמדד מול קפה, שהקורא קונה בלי לחשוב. אותו מחיר בדיוק, אבל המסגור קובע מול מה משווים אותו.',l:'המחיר נשפט לפי מה שמשווים אליו. בוחרים את ההשוואה.'},
 {t:'ad',p:'מספרים מדויקים',q:'איזה משפט ישכנע יותר משפחות לעבור לחברת החשמל?',ctx:'מודעה בעיתון מקומי.',
  o:[{h:'מאות לקוחות מרוצים',b:'כבר עברו אלינו וחוסכים כסף בכל חודש.',cta:'בדיקת חיסכון: 02־000־0000'},
     {h:'1,247 משפחות בבית שמש',b:'כבר עברו אלינו. החיסכון הממוצע: 41 ש״ח בחודש.',cta:'בדיקת חיסכון: 02־000־0000'}],good:1,
  w:'"מאות" ו"חוסכים" הם מילים עגולות שכל אחד יכול לכתוב. 1,247 ו־41 ש״ח נשמעים כמו מספרים שמישהו באמת ספר, ולכן הם אמינים יותר. וגם "בבית שמש" אומר לקורא: אנשים כמוך.',l:'מספר מדויק אמין יותר ממספר עגול.'}
];

/* הדמויות של האתר מארחות כל סוג סבב */
var HOST={sign:{n:'ר׳ משה',img:'shlomi',say:'השלט שלי צריך עזרה. איזה מהשניים?'},chat:{n:'מיקי',img:'miki',say:'הקשיבו לשתי השיחות. מי מוכר?'},ad:{n:'מודי',img:'modi',say:'שתי מודעות בעמוד שלי. איזו תעבוד?'}};
var N=9,deck=[],i=0,score=0,streak=0,best=0,learned=[],hits=0,stat={},busy=false;

/* איש מכירות: תווית מחיר עם פנים, בהשראת הדמויות של האתר */
function guy(c,mood,acc){
 var mouth=mood==='happy'?'<path d="M24 47q8 8 16 0" stroke="#2A1A0E" stroke-width="3" fill="#C94A5A" stroke-linecap="round"/>':mood==='sad'?'<path d="M25 51q7-6 14 0" stroke="#2A1A0E" stroke-width="3" fill="none" stroke-linecap="round"/>':'<path d="M26 48h12" stroke="#2A1A0E" stroke-width="3" stroke-linecap="round"/>';
 var brow=mood==='sad'?'<path d="M18 26l8 3M46 26l-8 3" stroke="#2A1A0E" stroke-width="2.5" stroke-linecap="round"/>':'';
 var eyes=acc==='glasses'?'<circle cx="23" cy="36" r="7.5" fill="#fff" stroke="#2A1A0E" stroke-width="2.5"/><circle cx="41" cy="36" r="7.5" fill="#fff" stroke="#2A1A0E" stroke-width="2.5"/><path d="M30.5 36h3" stroke="#2A1A0E" stroke-width="2.5"/>':'<circle cx="23" cy="36" r="6.5" fill="#fff"/><circle cx="41" cy="36" r="6.5" fill="#fff"/>';
 var py=mood==='sad'?38:36;
 return '<svg class="guy '+mood+'" viewBox="0 0 64 72" aria-hidden="true"><path d="M12 14h40l6 10v38a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6V24z" fill="'+c+'" stroke="#2A1A0E" stroke-width="2.5"/><circle cx="32" cy="17" r="3.5" fill="#0F1B3D" stroke="#2A1A0E" stroke-width="2"/><path d="M32 13V3" stroke="#C79A3A" stroke-width="2.5" stroke-linecap="round"/>'+eyes+'<circle cx="23" cy="'+py+'" r="3" fill="#2A1A0E"/><circle cx="41" cy="'+py+'" r="3" fill="#2A1A0E"/>'+brow+'<circle cx="15" cy="45" r="3.5" fill="#F0476B" opacity=".35"/><circle cx="49" cy="45" r="3.5" fill="#F0476B" opacity=".35"/>'+mouth+(acc==='tie'?'<path d="M29 58h6l-3 9z" fill="#F0476B" stroke="#2A1A0E" stroke-width="2"/>':'')+'</svg>'}

function shuffle(a){for(var k=a.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=a[k];a[k]=a[j];a[j]=t}return a}
function buildDeck(){
 var by={sign:[],chat:[],ad:[]};shuffle(R.slice()).forEach(function(r){by[r.t].push(r)});
 var out=[],ord=shuffle(['sign','chat','ad']);for(var k=0;k<N;k++){var t=ord[k%3];if(by[t].length)out.push(by[t].shift())}
 return out.map(function(r){var flip=Math.random()<.5;return{r:r,o:flip?[r.o[1],r.o[0]]:r.o,good:flip?1-r.good:r.good}})}

function trio(lit){
 return '<div class="ab-trio">'+['sign','chat','ad'].map(function(t){var h=HOST[t],on=lit&&lit[t];
  return '<figure class="ab-ch'+(on?' on':'')+'"><img src="img/'+h.img+'-'+(on?'glow':'sad')+'.webp" alt="'+h.n+(on?' זוהר':' עצוב')+'" width="720" height="1024"><figcaption>'+h.n+'</figcaption></figure>'}).join('')+'</div>'}

function intro(){
 root.innerHTML='<div class="ab-intro">'+trio(null)+'<div class="ab-intro-t">'+
 '<p class="ab-kick">המשימה שלך</p><h2 class="serif" tabindex="-1">להחזיר להם את הקול</h2>'+
 '<p>ר׳ משה, מיקי ומודי איבדו את הקול. בכל סבב רואים שתי אפשרויות: שלט, שיחת מכירה או מודעה. בוחרים מה מוכר יותר, וכל תשובה נכונה מדליקה עוד קצת אור.</p>'+
 '<ul class="ab-how"><li><b>'+N+'</b> סבבים</li><li><b>1</b> או <b>2</b> במקלדת לבחירה</li><li><b>רצף</b> = בונוס נקודות</li></ul>'+
 '<button class="btn p big" type="button" id="ab-go">יאללה, מדליקים</button></div></div>';
 document.getElementById('ab-go').onclick=start}
function start(){deck=buildDeck();i=0;score=0;streak=0;best=0;hits=0;learned=[];stat={sign:[0,0],chat:[0,0],ad:[0,0]};round(true)}

function signHTML(o){
 var txt=o.big?'<span class="big">'+esc(o.big)+'</span>'+(o.sm?'<span class="sm">'+fmt(o.sm)+'</span>':''):'<span class="busy"><b>'+esc(o.busy)+'</b>'+fmt(o.sm)+'</span>';
 return '<div class="sh"><div class="sh-board'+(o.fancy?' fancy':'')+'"><span class="sh-bulbs"></span><div>'+txt+'</div></div><div class="sh-awn"></div><div class="sh-front"><div class="sh-win"></div><div class="sh-door"></div></div><div class="sh-street"></div></div>'}
var GUYS=[['#FFC846','tie'],['#9FD8FF','glasses'],['#F7A8C8','glasses'],['#B7E4A8','tie']];
function chatHTML(o,k){
 var g=GUYS[(o.n.charCodeAt(0)+k)%GUYS.length];
 return '<div class="ph3"><div class="ph3-h"><span class="ph3-av" data-c="'+(o.c||g[0])+'" data-a="'+g[1]+'">'+guy(o.c||g[0],'neutral',g[1])+'</span><div><b>'+esc(o.n)+'</b><small>איש מכירות</small></div></div><div class="ph3-log" data-m=\''+esc(JSON.stringify(o.m))+'\'></div></div>'}
function adHTML(o){
 var body=o.small?'<ul class="np-small">'+o.small.map(function(s){return'<li>'+fmt(s)+'</li>'}).join('')+'</ul>':'<p class="np-b">'+fmt(o.b)+'</p>';
 return '<div class="np"><div class="np-mast"><span>העלון השכונתי</span><span>מודעות</span></div><div class="np-box"><h4 class="np-h">'+o.h+'</h4>'+body+'<span class="np-cta">'+fmt(o.cta)+'</span></div></div>'}

function dots(){return '<ol class="ab-dots" aria-hidden="true">'+deck.map(function(d,j){return '<li class="'+(j<i?(d.ok?'ok':'no'):j===i?'cur':'')+'" data-t="'+d.r.t+'"></li>'}).join('')+'</ol>'}

function round(first){
 var d=deck[i],r=d.r,L=['1','2'],h=HOST[r.t];busy=false;
 var opts=d.o.map(function(o,k){
  var inner=r.t==='sign'?signHTML(o):r.t==='chat'?chatHTML(o,k):adHTML(o);
  return '<div class="ab-opt" data-k="'+k+'"><span class="ab-lbl" aria-hidden="true">'+L[k]+'</span><span class="ab-stamp" aria-hidden="true"></span>'+inner+'<button class="btn ab-pick" type="button">בוחרים '+NOUN[r.t]+' '+L[k]+'</button></div>'}).join('');
 root.innerHTML='<div class="ab-top"><div class="ab-score-pill">ניקוד <b id="ab-sc">'+score+'</b></div>'+dots()+'<span class="ab-streak'+(streak>1?' on':'')+'">🔥 '+streak+'</span></div>'+
 '<div class="ab-host"><img src="img/'+h.img+'-sad.webp" alt="'+h.n+'" width="720" height="1024"><div class="ab-say"><small>'+h.n+' · '+TYPES[r.t]+' · סבב '+(i+1)+'/'+deck.length+'</small><h2 class="ab-q serif" tabindex="-1">'+esc(r.q)+'</h2><p>'+esc(r.ctx)+'</p></div></div>'+
 '<div class="ab-seg" aria-hidden="true"><button type="button" tabindex="-1" data-go="0" class="on">'+ONE[r.t]+' 1</button><button type="button" tabindex="-1" data-go="1">'+ONE[r.t]+' 2</button><span>החליקו להשוואה</span></div>'+
 '<div class="ab-stage" id="ab-st">'+opts+'</div><div id="ab-why" aria-live="polite"></div>';
 var st=document.getElementById('ab-st');
 [].forEach.call(st.querySelectorAll('.ab-opt'),function(b){b.onclick=function(){if(!busy)pick(+b.dataset.k)};if(fine&&!rm)tilt(b)});
 if(r.t==='chat')[].forEach.call(st.querySelectorAll('.ph3-log'),function(lg){playChat(lg)});
 seg(st);
 if(!first)root.querySelector('.ab-q').focus({preventScroll:true});
 root.scrollIntoView({block:'start',behavior:rm?'auto':'smooth'})}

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

function pick(k){
 busy=true;
 var d=deck[i],ok=k===d.good,st=document.getElementById('ab-st'),bs=st.querySelectorAll('.ab-opt');
 d.ok=ok;stat[d.r.t][1]++;if(ok)stat[d.r.t][0]++;
 st.classList.add('done');
 [].forEach.call(bs,function(b,j){var pb=b.querySelector('.ab-pick');pb.disabled=true;b.style.setProperty('--rx','0deg');b.style.setProperty('--ry','0deg');var s=b.querySelector('.ab-stamp');
  if(j===d.good){b.classList.add('win');s.textContent='מוכר!';s.classList.add('ok');pb.textContent='✓ זה עובד'}
  else{pb.textContent=j===k?'הבחירה שלך':'';}
  if(j===k&&!ok){b.classList.add('picked');s.textContent='פחות'}
  var av=b.querySelector('.ph3-av');if(av)av.innerHTML=guy(av.dataset.c,j===d.good?'happy':'sad',av.dataset.a)});
 if(ok){hits++;streak++;best=Math.max(best,streak);var add=100+(streak>1?(streak-1)*20:0);score+=add;confetti(bs[k]);bump('+'+add)}else{streak=0;bs[k].classList.add('shake')}
 learned.push(d.r.l);
 var host=root.querySelector('.ab-host img');host.src='img/'+HOST[d.r.t].img+'-'+(ok?'glow':'sad')+'.webp';host.classList.add(ok?'hop':'droop');
 var last=i===deck.length-1;
 var w=document.getElementById('ab-why');
 w.innerHTML='<div class="ab-why '+(ok?'good':'bad')+'"><img src="img/citi.webp" alt="ציטי"><div><p class="ab-verdict">'+(ok?'נכון!':'כמעט.')+' <span class="ab-pr">העיקרון: '+esc(d.r.p)+'</span></p><h3>'+esc(d.r.l)+'</h3><p>'+esc(d.r.w)+'</p>'+
 '<button class="btn p" type="button" id="ab-next">'+(last?'לתוצאה ←':'לסבב הבא ←')+'</button></div></div>';
 document.getElementById('ab-sc').textContent=score;
 var sk=root.querySelector('.ab-streak');sk.textContent='🔥 '+streak;sk.classList.toggle('on',streak>1);
 var dl=root.querySelectorAll('.ab-dots li')[i];if(dl)dl.className=ok?'ok':'no';
 var nx=document.getElementById('ab-next');nx.onclick=function(){if(last)end();else{i++;round(false)}};
 setTimeout(function(){nx.focus({preventScroll:true});w.scrollIntoView({block:'nearest',behavior:rm?'auto':'smooth'})},rm?0:350)}

function bump(t){var p=root.querySelector('.ab-score-pill');if(!p||rm)return;var s=document.createElement('span');s.className='ab-bump';s.textContent=t;p.appendChild(s);setTimeout(function(){s.remove()},900)}

document.addEventListener('keydown',function(e){
 if(root.closest('.pg').hidden||busy||!root.querySelector('#ab-st')||e.ctrlKey||e.metaKey||e.altKey)return;
 var tg=e.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT')return;
 if(e.key==='1'||e.key==='2'){e.preventDefault();pick(+e.key-1)}});

function end(){
 var n=deck.length,lit={},litN=0;['sign','chat','ad'].forEach(function(t){var s=stat[t];lit[t]=s[1]>0&&s[0]/s[1]>=.5;if(lit[t])litN++});
 var rank=hits===n?'קופירייטר של ציטי':hits>=n-2?'עין חדה של מוכר':hits>=n/2?'בדרך הנכונה':'כל מומחה התחיל מפה';
 var head=litN===3?'הדלקת את כולם!':litN===0?'הם עדיין מחכים לך':'הדלקת '+litN+' מתוך 3';
 var msg='שלום יוסי, שיחקתי ב"מי מוכר יותר?" באתר וקיבלתי '+hits+' מתוך '+n+'. אשמח שתעזור לי להדליק גם את העסק שלי.';
 var uniq=learned.filter(function(x,j){return learned.indexOf(x)===j});
 root.innerHTML='<div class="ab-end">'+trio(lit)+'<h2 class="serif" tabindex="-1">'+head+'</h2>'+
 '<div class="ab-score"><b>'+hits+'</b><span>מתוך '+n+' · '+score+' נקודות · רצף שיא '+best+'</span></div><span class="ab-rank">'+rank+'</span>'+
 '<h3 class="ab-lh">מה לקחת מהמשחק</h3><ul class="ab-learn">'+uniq.map(function(x){return'<li>'+esc(x)+'</li>'}).join('')+'</ul>'+
 '<div class="ab-btns"><button class="btn p" type="button" id="ab-again">עוד סיבוב</button><a class="btn wa" href="'+WA+encodeURIComponent(msg)+'" rel="noopener">שלחו ליוסי את התוצאה</a><a class="btn" href="#pg-quiz">לאבחון העסק</a></div></div>';
 document.getElementById('ab-again').onclick=start;
 if(litN===3)confetti(root.querySelector('.ab-end'));
 root.querySelector('h2').focus({preventScroll:true});
 root.scrollIntoView({block:'start',behavior:rm?'auto':'smooth'})}

intro();
})();
