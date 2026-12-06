/* ===== משחק: נחש הקשרים (3 סוגים) ===== */
(function(){
var root=document.getElementById('sn');if(!root)return;
// סוג א: כלים לעסק. [שם, אימוג׳י, תחומים]
var ITEMS=[
 ['קופה רושמת','🧾',['כספים','מכירות']],
 ['חשבונית','📑',['כספים','משרד']],
 ['מסוף אשראי','💳',['כספים','מכירות']],
 ['הנהלת חשבונות','🧮',['כספים','משרד']],
 ['תקציב חודשי','📊',['כספים','שיווק']],
 ['דוח רווח והפסד','📉',['כספים']],
 ['קישור לתשלום','📲',['כספים','דיגיטל']],
 ['הלוואה לעסק','🏦',['כספים']],
 ['יומן פגישות','📅',['משרד','צוות']],
 ['מדפסת','🖨️',['משרד']],
 ['תיק מסמכים','🗂️',['משרד']],
 ['חוזה','📜',['משרד','מכירות']],
 ['מחשב נייד','💻',['משרד','דיגיטל']],
 ['טלפון של העסק','☎️',['משרד','לקוחות']],
 ['לוגו','🎨',['מיתוג']],
 ['צבעי מותג','🖌️',['מיתוג','דיגיטל']],
 ['כרטיס ביקור','📇',['מיתוג','משרד']],
 ['שלט לחנות','🪧',['מיתוג','שיווק']],
 ['אריזה ממותגת','📦',['מיתוג','מכירות']],
 ['סלוגן','✨',['מיתוג','שיווק']],
 ['חולצות לצוות','👕',['מיתוג','צוות']],
 ['אתר','🌐',['דיגיטל','שיווק']],
 ['דף נחיתה','🎯',['דיגיטל','מכירות']],
 ['ניוזלטר','📨',['דיגיטל','לקוחות']],
 ['קידום בגוגל','🔍',['דיגיטל','שיווק']],
 ['עמוד באינסטגרם','📸',['דיגיטל','שיווק']],
 ['וואטסאפ עסקי','💬',['דיגיטל','לקוחות']],
 ['פלאייר','📰',['שיווק']],
 ['מבצע','🏷️',['שיווק','מכירות']],
 ['מודעה','📣',['שיווק']],
 ['סרטון קצר','🎬',['שיווק','דיגיטל']],
 ['שיתוף פעולה','🤝',['שיווק','מכירות']],
 ['הצעת מחיר','💰',['מכירות','משרד']],
 ['חבילה משתלמת','🧺',['מכירות']],
 ['מוצר משלים','➕',['מכירות']],
 ['שיחת מכירה','🗣️',['מכירות','לקוחות']],
 ['מועדון לקוחות','🎟️',['לקוחות','שיווק']],
 ['ביקורות בגוגל','⭐',['לקוחות','דיגיטל']],
 ['סקר שביעות רצון','📝',['לקוחות']],
 ['מתנה ללקוח','🎁',['לקוחות','מיתוג']],
 ['מענה מהיר','⚡',['לקוחות']],
 ['ישיבת צוות','👥',['צוות','משרד']],
 ['הדרכה לעובד','🧑‍🏫',['צוות']],
 ['תסריט שיחה','📋',['צוות','מכירות']],
 ['סידור משמרות','🕒',['צוות','משרד']],
 ['בונוס לעובד','🏅',['צוות','כספים']]];
// סוג ב: צורך ופתרון בעסק. [בעיה, אימוג׳י, פתרון, אימוג׳י]
var LIFE=[
 ['צריך לגבות תשלום מרחוק','📵','קישור לתשלום','📲'],
 ['שוכחים פגישות עם לקוחות','😵','יומן עם תזכורות','📅'],
 ['הלקוח רוצה לדעת כמה זה עולה','🤔','הצעת מחיר','💰'],
 ['צריך לתת קבלה','🧾','חשבונית','📑'],
 ['לקוח שואל אותן שאלות שוב ושוב','🔁','עמוד שאלות נפוצות','❓'],
 ['העובד החדש לא יודע מה לעשות','😕','הדרכה לעובד','🧑‍🏫'],
 ['לא יודעים לאן הולך הכסף','💸','הנהלת חשבונות','🧮'],
 ['אין מספיק כסף להתחיל','🪙','הלוואה לעסק','🏦'],
 ['רוצים שידעו על פתיחת העסק','🎉','מודעה','📣'],
 ['צריך מקום להציג את העבודות','🖼️','תיק עבודות','🗂️'],
 ['הלקוחות פונים בלילה','🌙','מענה אוטומטי','🤖'],
 ['רוצים לדעת אם הלקוחות מרוצים','❔','סקר שביעות רצון','📝'],
 ['צריך לסגור עסקה בכתב','✍️','חוזה','📜'],
 ['רוצים שימצאו את העסק במפה','🗺️','פרופיל עסק בגוגל','📍'],
 ['מלאי נגמר בלי ששמים לב','📦','ספירת מלאי','📋'],
 ['העובדים לא יודעים מתי הם עובדים','🤷','סידור משמרות','🕒'],
 ['לקוח קבוע מתלבט אם לחזור','🙄','מועדון לקוחות','🎟️'],
 ['רוצים להגיע לעסקים בעיר','🏙️','שיתוף פעולה','🤝'],
 ['השלט ישן ודהוי','🏚️','שלט חדש','🪧'],
 ['אין דרך להשאיר פרטים באתר','🚫','טופס יצירת קשר','✉️'],
 ['צריך לדבר עם כל הצוות יחד','📢','ישיבת צוות','👥'],
 ['רוצים לבדוק כמה הרווחנו','🧐','דוח רווח והפסד','📉'],
 ['הלקוח מחכה הרבה על הקו','⏳','מענה מהיר','⚡'],
 ['מוצר לא נמכר','🫤','מבצע','🏷️'],
 ['רוצים לחזור ללקוחות ישנים','📭','ניוזלטר','📨'],
 ['אין תמונות טובות של המוצרים','📷','צילום מקצועי','🎞️'],
 ['העסק משלם יותר מדי על פרסום','💰','תקציב חודשי','📊'],
 ['צריך לחגוג ללקוח יום הולדת','🎂','מתנה ללקוח','🎁']];
// סוג ג: בעיות של עסקים. [בעיה, אימוג׳י, פתרון, אימוג׳י, תובנה, סוגי עסק ('*' = כולם), תחום]
var BT={r:'מסעדות ובתי קפה',s:'חנויות',v:'נותני שירות (קליניקה, ייעוץ, עו״ד)',p:'בעלי מקצוע (שיפוצים, חשמל)',o:'עסק אונליין'};
var DOMS=['מיתוג','שיווק דיגיטלי','רשתות חברתיות','קופירייטינג','מכירות','שירות לקוחות','פרסום'];
var BIZ=[
 ['הלקוחות לא זוכרים את השם','🤔','לוגו ומיתוג','🎨','מיתוג עקבי נחרט בזיכרון.','*','מיתוג'],
 ['המתחרה זול יותר','💸','בידול וסיפור','💎','כשיש סיפור, המחיר פחות חשוב.','*','מיתוג'],
 ['לקוח קנה פעם אחת ולא חזר','🔁','מתנה ממותגת','🎁','ספל עם הלוגו מזכיר אתכם כל בוקר.','*','מיתוג'],
 ['אירוע נגמר ונשכח','🎪','חולצות ממותגות','👕','מוצר ממותג ממשיך לפרסם אחרי האירוע.','*','מיתוג'],
 ['הצוות מסביר כל פעם אחרת','🧩','מסר אחיד','🎯','מסר אחד ברור שכולם אומרים.','*','מיתוג'],
 ['העסק נראה חובבני','😬','שפה עיצובית אחידה','🖌️','צבעים וגופן קבועים משדרים מקצועיות.','*','מיתוג'],
 ['המשלוח נראה כמו של כולם','🥡','אריזה ממותגת','📦','אריזה יפה היא פרסומת שיוצאת מהדלת.','ro','מיתוג'],
 ['הרכב של העסק לא מזוהה','🚐','מיתוג רכב','🚚','רכב ממותג הוא שלט שנוסע בעיר.','p','מיתוג'],
 ['כרטיס הביקור נזרק לפח','🗑️','כרטיס ביקור מעוצב','💳','כרטיס איכותי שומרים בארנק.','vp','מיתוג'],
 ['השם של העסק לא מסביר כלום','😵','סלוגן קליט','✨','סלוגן קצר מסביר מה אתם עושים.','*','מיתוג'],
 ['נכנסים לאתר ויוצאים מהר','💻','דף נחיתה ממוקד','🛬','דף אחד, מטרה אחת, כפתור אחד.','*','שיווק דיגיטלי'],
 ['לא מוצאים אותנו בגוגל','🔍','קידום אתרים','📈','מי שלא בעמוד הראשון כמעט לא קיים.','*','שיווק דיגיטלי'],
 ['מחפשים "ליד הבית" ולא מגיעים אלינו','📍','פרופיל גוגל עסקי','🗺️','פרופיל מעודכן עם תמונות מביא את השכונה.','rsvp','שיווק דיגיטלי'],
 ['נכנסו לאתר ולא חזרו','👻','רימרקטינג','🧲','מזכירים את עצמכם למי שכבר התעניין.','*','שיווק דיגיטלי'],
 ['עגלות נטושות באתר','🛒','מייל תזכורת','📧','מייל אחד אחרי שעה מחזיר חלק מהקונים.','o','שיווק דיגיטלי'],
 ['הפרסום בגוגל יקר מדי','💰','מילות מפתח מדויקות','🔑','ממוקד יותר = זול יותר.','*','שיווק דיגיטלי'],
 ['האתר איטי ומבולגן בטלפון','🐌','אתר מותאם לנייד','📲','רוב הלקוחות גולשים מהטלפון.','*','שיווק דיגיטלי'],
 ['אין עוקבים ברשתות','😶','סרטונים קצרים','🎬','וידאו קצר ואמיתי עוצר את הגלילה.','*','רשתות חברתיות'],
 ['מפרסמים ואין תגובות','🦗','שאלה לקהל','❓','שאלה טובה מזמינה תגובה.','*','רשתות חברתיות'],
 ['העוקבים התעייפו ממבצעים','🥱','תוכן שנותן ערך','💡','קודם נותנים, אחר כך מוכרים.','*','רשתות חברתיות'],
 ['לא מכירים אותנו בעיר','🏙️','שיתוף פעולה עם משפיען','🤳','משפיען מקומי מציג אתכם לקהל שלו.','rso','רשתות חברתיות'],
 ['לא יודעים מי עומד מאחורי העסק','🕶️','מאחורי הקלעים','📸','אנשים קונים מאנשים.','*','רשתות חברתיות'],
 ['מפרסמים פעם בחודש','🗓️','לוח תוכן קבוע','📅','עקביות בונה קהל.','*','רשתות חברתיות'],
 ['התמונות לא מגרות','🍝','צילום מקצועי','📷','קודם קונים בעיניים.','rso','רשתות חברתיות'],
 ['אף אחד לא פותח את הניוזלטר','📨','כותרת חזקה','📝','הכותרת מחליטה אם יקראו את השאר.','*','קופירייטינג'],
 ['המודעה לא מביאה פניות','📰','קריאה לפעולה ברורה','👉','אומרים בדיוק מה לעשות עכשיו.','*','קופירייטינג'],
 ['הטקסט באתר מדבר רק עלינו','🪞','כתיבה מהצד של הלקוח','👤','הלקוח רוצה לדעת מה הוא מרוויח.','*','קופירייטינג'],
 ['התפריט משעמם','📋','תיאורים מגרים','🤤','מנה עם תיאור טוב נמכרת יותר.','r','קופירייטינג'],
 ['תיאורי המוצרים יבשים','🏷️','תיאור שמספר תועלת','✍️','לא מה זה, אלא מה זה נותן.','so','קופירייטינג'],
 ['לא מבינים מה העסק עושה','🤷','משפט מסר אחד','🧭','מי אתם, למי, ומה יוצא לי, במשפט אחד.','*','קופירייטינג'],
 ['השלט בחוץ עמוס במילים','🔡','שלט קצר וגדול','🔠','עוברים ליד בשלוש שניות.','rs','קופירייטינג'],
 ['שואלים כמה זה עולה ונעלמים','💬','תסריט שיחת מכירה','🗣️','מראים ערך לפני שמדברים על מחיר.','*','מכירות'],
 ['הלקוח אמר "אחשוב על זה"','🕰️','שיחת מעקב','📞','הרבה עסקאות נסגרות בשיחה השנייה.','*','מכירות'],
 ['קונים רק את המוצר הזול','🪙','חבילה משתלמת','🧺','חבילה מגדילה את הסל.','*','מכירות'],
 ['קונים דבר אחד ויוצאים','🚪','מוצר משלים','➕','"עם זה הולך גם..." מגדיל כל קנייה.','rso','מכירות'],
 ['לקוחות מתלבטים יותר מדי','😩','מבצע עם תאריך יעד','⏳','דדליין עוזר להחליט.','*','מכירות'],
 ['הצעות המחיר לא נענות','📄','הצעת מחיר מעוצבת','📑','הצעה מסודרת משדרת אמינות.','vp','מכירות'],
 ['לקוחות חדשים לא סומכים','🤨','המלצות לקוחות','⭐','אנשים סומכים על אנשים.','*','מכירות'],
 ['לקוחות מפחדים להתחייב','😰','אחריות או החזר כספי','🛡️','מורידים את הסיכון מהלקוח.','*','מכירות'],
 ['ביקורות רעות בגוגל','😠','תגובה אדיבה ומהירה','🙏','תגובה טובה מרשימה גם את מי שקורא.','*','שירות לקוחות'],
 ['מחכים הרבה בטלפון','☎️','מענה בוואטסאפ','💚','עונים איפה שהלקוח כבר נמצא.','*','שירות לקוחות'],
 ['אין לקוחות קבועים','👥','מועדון לקוחות','🎟️','הטבה קבועה הופכת קונה ללקוח.','*','שירות לקוחות'],
 ['אף אחד לא ממליץ עלינו','🤐','חבר מביא חבר','🤝','לקוח מרוצה הוא איש המכירות הכי טוב.','*','שירות לקוחות'],
 ['לקוח כועס על עיכוב','😤','עדכון יזום','🔔','מעדכנים לפני שהלקוח שואל.','vpo','שירות לקוחות'],
 ['לא יודעים מה הלקוחות חושבים','💭','סקר קצר','📊','שואלים ומקשיבים.','*','שירות לקוחות'],
 ['עוברים ליד העסק ולא נכנסים','🚶','שלט בולט','🪧','שלט טוב מכניס את מי שכבר עובר ליד.','rs','פרסום'],
 ['אף אחד לא מכיר את העסק','🏪','קמפיין פרסום','📣','קודם צריך שידעו שאתם קיימים.','*','פרסום'],
 ['פותחים סניף חדש','🆕','אירוע פתיחה','🎉','פתיחה עם רעש מביאה את השכונה.','rs','פרסום'],
 ['חלון הראווה משעמם','🪟','ויטרינה מעוצבת','🛍️','הוויטרינה היא הפרסומת הכי זולה.','s','פרסום'],
 ['הפלאיירים נזרקים','🚮','פלאייר עם הטבה','🎫','הטבה הופכת נייר לסיבה לבוא.','rsp','פרסום'],
 ['עונה חלשה בעסק','📉','מבצע עונתי','🍂','נותנים סיבה לקנות דווקא עכשיו.','*','פרסום'],
 ['הלקוחות לא שמעו על השירות החדש','🤫','הודעה ללקוחות קיימים','📢','הכי קל למכור למי שכבר קנה.','*','פרסום']
];
var MODES={a:['<img class="sn-ei" src="img/citi/sn-a.webp" alt="">','כלים לעסק','שרשרת של כלים מאותו תחום בעסק. כלי עם שני תחומים פותח מעבר.','קל'],
 b:['<img class="sn-ei" src="img/citi/sn-b.webp" alt="">','צורך ופתרון','צריך לגבות תשלום מרחוק? קישור לתשלום. שוכחים פגישות? יומן.','בינוני'],
 c:['<img class="sn-ei" src="img/citi/sn-c.webp" alt="">','בעיות של עסקים','לכל בעיה בעסק יש פתרון שיווקי. בוחרים סוג עסק ותחום.','מתקדם']};
var SPEEDS={s:['<img class="sn-ei" src="img/citi/sp-slow.webp" alt="">','איטי',300,175],n:['<img class="sn-ei" src="img/citi/g-snake.webp" alt="">','רגיל',230,125],f:['<img class="sn-ei" src="img/citi/sp-fast.webp" alt="">','מהיר',165,90]};
var cfg={sp:'n',bt:'*',dom:'*'};try{var sc=JSON.parse(localStorage.getItem('sn-cfg'));if(sc)cfg=Object.assign(cfg,sc)}catch(e){}
var N=14,N0=14,NMIN=9,LVW=5,lvl=1,wins=0,lvTok=0,ON_BOARD=6,WA='https://wa.me/972585671970?text='+encodeURIComponent('שלום יוסי, שיחקתי ב"נחש עסקי" באתר ויש לי בעיה בעסק שצריכה פתרון');
var PIC={"צריך לגבות תשלום מרחוק":"p00","שוכחים פגישות עם לקוחות":"p01","הלקוח רוצה לדעת כמה זה עולה":"k00","לקוח שואל אותן שאלות שוב ושוב":"p03","העובד החדש לא יודע מה לעשות":"k01","לא יודעים לאן הולך הכסף":"p05","רוצים שידעו על פתיחת העסק":"p06","צריך מקום להציג את העבודות":"p07","הלקוחות פונים בלילה":"p08","צריך לסגור עסקה בכתב":"p09","רוצים שימצאו את העסק במפה":"p10","רוצים לדעת אם הלקוחות מרוצים":"p11","מלאי נגמר בלי ששמים לב":"p12","העובדים לא יודעים מתי הם עובדים":"k02","הצוות מסביר כל פעם אחרת":"p14","העסק נראה חובבני":"p15","המשלוח נראה כמו של כולם":"p16","הרכב של העסק לא מזוהה":"p17","כרטיס הביקור נזרק לפח":"p18","השם של העסק לא מסביר כלום":"p19","נכנסים לאתר ויוצאים מהר":"p20","לא מוצאים אותנו בגוגל":"p21","מחפשים \"ליד הבית\" ולא מגיעים אלינו":"p22","נכנסו לאתר ולא חזרו":"p23","עגלות נטושות באתר":"p24","הפרסום בגוגל יקר מדי":"p25","האתר איטי ומבולגן בטלפון":"p26","אין עוקבים ברשתות":"p27","מפרסמים ואין תגובות":"p28","העוקבים התעייפו ממבצעים":"k03","לא מכירים אותנו בעיר":"p30","לא יודעים מי עומד מאחורי העסק":"p31","מפרסמים פעם בחודש":"p32","התמונות לא מגרות":"p33","אף אחד לא פותח את הניוזלטר":"p34","המודעה לא מביאה פניות":"p35","הטקסט באתר מדבר רק עלינו":"p36","התפריט משעמם":"p37","תיאורי המוצרים יבשים":"p38","לא מבינים מה העסק עושה":"k04","השלט בחוץ עמוס במילים":"p40","שואלים כמה זה עולה ונעלמים":"k05","הלקוח אמר \"אחשוב על זה\"":"k06","קונים רק את המוצר הזול":"k07","קונים דבר אחד ויוצאים":"k08","לקוחות מתלבטים יותר מדי":"k09","הצעות המחיר לא נענות":"p46","לקוחות חדשים לא סומכים":"k10","לקוחות מפחדים להתחייב":"k11","ביקורות רעות בגוגל":"p49","מחכים הרבה בטלפון":"p50","אין לקוחות קבועים":"p51","אף אחד לא ממליץ עלינו":"k12","לא יודעים מה הלקוחות חושבים":"k13","עוברים ליד העסק ולא נכנסים":"k14","אף אחד לא מכיר את העסק":"p55","פותחים סניף חדש":"p56","חלון הראווה משעמם":"p57","הפלאיירים נזרקים":"p58","עונה חלשה בעסק":"p59","לקוח כועס על עיכוב":"k15","הלקוחות לא שמעו על השירות החדש":"k16","צריך לתת קבלה":"q00","לקוח קבוע מתלבט אם לחזור":"k17","רוצים להגיע לעסקים בעיר":"q03","השלט ישן ודהוי":"q04","אין דרך להשאיר פרטים באתר":"q05","צריך לדבר עם כל הצוות יחד":"k20","רוצים לבדוק כמה הרווחנו":"q07","הלקוח מחכה הרבה על הקו":"q08","מוצר לא נמכר":"q09","רוצים לחזור ללקוחות ישנים":"q10","אין תמונות טובות של המוצרים":"q11","העסק משלם יותר מדי על פרסום":"q12","צריך לחגוג ללקוח יום הולדת":"q13","הלקוחות לא זוכרים את השם":"k18","המתחרה זול יותר":"q15","לקוח קנה פעם אחת ולא חזר":"k19","אירוע נגמר ונשכח":"q17","אין מספיק כסף להתחיל":"k21"};
var IC={"תיאורים מגרים":"s6-00","תיאור שמספר תועלת":"s6-01","משפט מסר אחד":"s6-02","שלט קצר וגדול":"s6-03","תסריט שיחת מכירה":"s6-04","שיחת מעקב":"s6-99","מבצע עם תאריך יעד":"s6-07","הצעת מחיר מעוצבת":"s6-08","המלצות לקוחות":"s6-09","אחריות או החזר כספי":"s6-10","תגובה אדיבה ומהירה":"s6-11","מענה בוואטסאפ":"s6-12","חבר מביא חבר":"s6-13","עדכון יזום":"s6-14","סקר קצר":"s6-15","שלט בולט":"s6-16","קופה רושמת":"s1-00","חשבונית":"s1-01","מסוף אשראי":"s1-02","תקציב חודשי":"s1-03","דוח רווח והפסד":"s1-04","הנהלת חשבונות":"s1-05","יומן פגישות":"s1-06","מדפסת":"s1-07","קישור לתשלום":"s1-08","הלוואה לעסק":"s1-09","תיק מסמכים":"s1-12","חוזה":"s1-17","מחשב נייד":"s1-18","טלפון של העסק":"s1-19","לוגו":"s1-20","צבעי מותג":"s1-21","כרטיס ביקור":"s2-00","שלט לחנות":"s2-01","אריזה ממותגת":"s2-02","חולצות לצוות":"s2-03","אתר":"s2-04","סלוגן":"s2-05","דף נחיתה":"s2-06","עמוד באינסטגרם":"s2-07","ניוזלטר":"s2-08","קידום בגוגל":"s2-09","וואטסאפ עסקי":"s2-11","פלאייר":"s2-12","מבצע":"s2-13","מודעה":"s2-14","סרטון קצר":"s2-15","שיתוף פעולה":"s2-16","הצעת מחיר":"s3-00","חבילה משתלמת":"s3-01","מוצר משלים":"s3-02","שיחת מכירה":"s3-03","מועדון לקוחות":"s3-04","ביקורות בגוגל":"s3-05","סקר שביעות רצון":"s3-06","מתנה ללקוח":"s3-07","מענה מהיר":"s3-08","ישיבת צוות":"s3-09","הדרכה לעובד":"s3-10","תסריט שיחה":"s3-11","סידור משמרות":"s3-16","בונוס לעובד":"s3-17","יומן עם תזכורות":"s3-18","עמוד שאלות נפוצות":"s3-19","תיק עבודות":"s4-00","מענה אוטומטי":"s4-01","פרופיל עסק בגוגל":"s4-02","ספירת מלאי":"s4-03","שלט חדש":"s4-04","טופס יצירת קשר":"s4-05","צילום מקצועי":"s4-06","לוגו ומיתוג":"s4-07","בידול וסיפור":"s4-08","מתנה ממותגת":"s4-09","חולצות ממותגות":"s4-10","מסר אחיד":"s4-11","שפה עיצובית אחידה":"s4-16","מיתוג רכב":"s4-17","כרטיס ביקור מעוצב":"s4-22","סלוגן קליט":"s4-23","דף נחיתה ממוקד":"s5-00","קידום אתרים":"s5-01","פרופיל גוגל עסקי":"s5-02","רימרקטינג":"s5-03","מייל תזכורת":"s5-04","מילות מפתח מדויקות":"s5-05","אתר מותאם לנייד":"s5-06","סרטונים קצרים":"s5-07","שאלה לקהל":"s5-08","תוכן שנותן ערך":"s5-09","שיתוף פעולה עם משפיען":"s5-10","מאחורי הקלעים":"s5-11","לוח תוכן קבוע":"s5-12","כותרת חזקה":"s5-13","קריאה לפעולה ברורה":"s5-18","כתיבה מהצד של הלקוח":"s5-19","קמפיין פרסום":"s7-00","אירוע פתיחה":"s7-01","ויטרינה מעוצבת":"s7-02","פלאייר עם הטבה":"s7-03","מבצע עונתי":"s7-04","הודעה ללקוחות קיימים":"s7-05"},ICI={};
function icImg(n){var k=IC[n];if(!k)return null;var i=ICI[k];if(!i){i=ICI[k]=new Image();i.src='img/sn/'+k+'.webp'}return i.complete&&i.naturalWidth?i:null}
var SH={"דוח רווח והפסד":"דוח רווחים","טלפון של העסק":"טלפון משרדי","סקר שביעות רצון":"סקר לקוחות","יומן עם תזכורות":"יומן תזכורות","עמוד שאלות נפוצות":"שאלות נפוצות","פרופיל עסק בגוגל":"פרופיל גוגל","טופס יצירת קשר":"טופס פנייה","שפה עיצובית אחידה":"עיצוב אחיד","כרטיס ביקור מעוצב":"כרטיס מעוצב","דף נחיתה ממוקד":"נחיתה ממוקדת","פרופיל גוגל עסקי":"גוגל עסקי","מילות מפתח מדויקות":"מילות מפתח","אתר מותאם לנייד":"אתר לנייד","תוכן שנותן ערך":"תוכן ערכי","שיתוף פעולה עם משפיען":"משפיען","לוח תוכן קבוע":"לוח תוכן","קריאה לפעולה ברורה":"קריאה לפעולה","כתיבה מהצד של הלקוח":"כתיבה ללקוח","תיאור שמספר תועלת":"תיאור תועלת","משפט מסר אחד":"מסר אחד","שלט קצר וגדול":"שלט קצר","תסריט שיחת מכירה":"תסריט מכירה","מבצע עם תאריך יעד":"מבצע מוגבל","הצעת מחיר מעוצבת":"הצעה מעוצבת","אחריות או החזר כספי":"החזר כספי","תגובה אדיבה ומהירה":"תגובה אדיבה","חבר מביא חבר":"חבר מביא","פלאייר עם הטבה":"פלאייר הטבה","הודעה ללקוחות קיימים":"הודעה ללקוחות"};
function lbl(t,x,y,c){t=SH[t]||t;var r=W/(parseFloat(cv.style.width)||W),f=Math.round(Math.max(10.5*r,c*.4));cx.save();cx.font='600 '+f+'px Heebo,Arial,sans-serif';cx.direction='rtl';cx.textAlign='center';
 var w=cx.measureText(t).width+f*.8,h=f*1.35;x=Math.max(w/2+2,Math.min(W-w/2-2,x));cx.fillStyle='rgba(8,12,36,.78)';cx.beginPath();if(cx.roundRect)cx.roundRect(x-w/2,y-h/2,w,h,h/2);else cx.rect(x-w/2,y-h/2,w,h);cx.fill();
 cx.fillStyle='#FFF3CF';cx.fillText(t,x,y+f*.05);cx.restore()}
function icH(o){return IC[o.n]?'<img class="sn-li" src="img/sn/'+IC[o.n]+'.webp" alt="">':o.e}
var EF='"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
root.innerHTML=
 '<div class="sn-top"><p class="sn-st"><span id="sn-mn"></span> · שלב <b id="sn-lvl">1</b> · ניקוד <b id="sn-sc">0</b> · שיא <b id="sn-best">0</b></p>'+
 '<span class="sn-tb"><button class="btn" id="sn-snd" type="button">🔊</button><button class="btn" id="sn-rs" type="button" aria-label="משחק חוזר" title="משחק חוזר, אותן הגדרות">🔁</button><button class="btn" id="sn-set" type="button" aria-label="שינוי הגדרות" title="שינוי הגדרות">⚙️</button><button class="btn" id="sn-menu" type="button" aria-label="סוג משחק">☰<span class="sn-mtx"> סוג משחק</span></button></span></div>'+
 '<div class="sn-nw"><div class="sn-need" id="sn-need"></div><p class="sn-msg" id="sn-msg" role="status"></p></div>'+
 '<div class="sn-leg" id="sn-leg"></div>'+
 '<div class="sn-wrap" id="sn-wrap"><canvas id="sn-cv" aria-label="לוח המשחק"></canvas><div class="sn-ov" id="sn-ov"></div></div>'+
 '<div class="sn-pad" aria-label="כיוונים"><button type="button" data-d="l" aria-label="שמאלה">◀</button><button type="button" data-d="u" aria-label="למעלה">▲</button><button type="button" data-d="d" aria-label="למטה">▼</button><button type="button" data-d="r" aria-label="ימינה">▶</button></div>'+
 '<div class="sn-chain" id="sn-chain"></div>'+
 '<p class="sn-help">מקשי חיצים, החלקה על הלוח או הכפתורים. אפשר לעבור דרך הקירות, רק לא לנגוס בעצמכם.</p>';
var $=function(i){return document.getElementById(i)},cv=$('sn-cv'),cx=cv.getContext('2d');
var mode='a',snake=null,prev,dir,nextDir,items=[],tags,need,score=0,streak,chain=[],used,alive=false,speed,last=0,parts=[],shake=0,W=0;
var D={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]};
/* ===== צלילים (Web Audio, בלי קבצים) ===== */
var AU={c:null,m:null,bg:null,iv:null,st:0,nx:0,on:true};
try{AU.on=localStorage.getItem('sn-snd')!=='0'}catch(e){}
function ac(){if(!AU.c){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AU.c=new C();AU.m=AU.c.createGain();AU.m.gain.value=AU.on?.85:0;AU.m.connect(AU.c.destination);
 AU.bg=AU.c.createGain();AU.bg.gain.value=.32;var lp=AU.c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;AU.bg.connect(lp);lp.connect(AU.m)}
 if(AU.c.state==='suspended')AU.c.resume();return AU.c}
function mf(n){return 440*Math.pow(2,(n-69)/12)}
function tone(n,t,d,type,v,dst,slide){var c=AU.c,o=c.createOscillator(),g=c.createGain();o.type=type||'triangle';o.frequency.setValueAtTime(mf(n),t);if(slide)o.frequency.exponentialRampToValueAtTime(mf(n+slide),t+d);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v||.2,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(dst||AU.m);o.start(t);o.stop(t+d+.05)}
var NB=null;function hat(t,v){var c=AU.c;if(!NB){NB=c.createBuffer(1,c.sampleRate*.05,c.sampleRate);var d=NB.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 var s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=NB;f.type='highpass';f.frequency.value=7000;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.04);s.connect(f);f.connect(g);g.connect(AU.bg);s.start(t)}
// מנגינת רקע: C – Am – F – G, 32 שמיניות
var CH=[[48,60,64,67],[45,57,60,64],[41,57,60,65],[43,55,59,62]];
var MEL=[72,0,76,79,77,0,76,72,69,0,72,76,74,0,72,69,65,0,69,72,74,72,69,0,67,0,71,74,79,77,74,71];
function bgNote(i,t){var ch=CH[i>>3],k=i&7,e=60/(104+Math.min(28,score))/2;
 if(k===0||k===4)tone(ch[0]-12+12,t,e*3.6,'triangle',.5,AU.bg);
 tone(ch[1+(k%3)]+12,t,e*.9,'square',.06,AU.bg);
 if(MEL[i])tone(MEL[i],t,e*1.7,'triangle',.22,AU.bg);
 if(k%2)hat(t,.05)}
function bgSched(){var c=AU.c;if(!c)return;while(AU.nx<c.currentTime+.2){bgNote(AU.st,AU.nx);AU.nx+=60/(104+Math.min(28,score))/2;AU.st=(AU.st+1)%32}}
function bgStart(){if(!AU.on||!ac())return;clearInterval(AU.iv);AU.nx=AU.c.currentTime+.08;AU.iv=setInterval(bgSched,50);bgSched()}
function bgStop(){clearInterval(AU.iv);AU.iv=null}
var SFX={
 good:function(st,open){if(!AU.on||!ac())return;var t=AU.c.currentTime,b=72+Math.min(st,6)*2;[0,4,7,12].forEach(function(n,i){tone(b+n,t+i*.06,.22,'triangle',.28)});
  if(open)[19,24].forEach(function(n,i){tone(b+n,t+.26+i*.07,.3,'sine',.18)})},
 bad:function(){if(!AU.on||!ac())return;var t=AU.c.currentTime;AU.bg.gain.setTargetAtTime(.12,t,.02);AU.bg.gain.setTargetAtTime(.32,t+.5,.15);
  tone(58,t,.2,'sawtooth',.16,null,-1);tone(53,t+.2,.38,'sawtooth',.16,null,-3)},
 end:function(rec){if(!AU.on||!ac())return;var t=AU.c.currentTime+.05;
  if(rec){[60,64,67,72,76,79].forEach(function(n,i){tone(n+12,t+i*.1,.3,'triangle',.24)});[60,64,67,72].forEach(function(n){tone(n,t+.65,1.4,'triangle',.14)})}
  else{[67,64,62,60].forEach(function(n,i){tone(n,t+i*.2,.32,'triangle',.24)});[48,55,60,63].forEach(function(n){tone(n,t+.85,1.3,'triangle',.12)})}}
};
function sndBtn(){var b=$('sn-snd');if(b){b.textContent=AU.on?'🔊':'🔇';b.setAttribute('aria-label',AU.on?'השתקה':'הפעלת צלילים')}}
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function shuf(a){return a.slice().sort(function(){return Math.random()-.5})}
function best(m){try{return +localStorage.getItem('sn-best-'+(m||mode)+cfg.sp)||0}catch(e){return 0}}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function okA(it){return !tags||it[2].some(function(t){return tags.indexOf(t)>-1})}
function busy(x,y){return snake.some(function(s){return s[0]===x&&s[1]===y})||items.some(function(o){return o.x===x&&o.y===y})}
function place(o){var h=snake[0],x,y,k=0;
 function near(x,y){return items.some(function(q){return Math.abs(q.y-y)<=1&&Math.abs(q.x-x)<=3})}
 do{x=Math.floor(Math.random()*N);y=Math.floor(Math.random()*N);k++}while(k<500&&(busy(x,y)||Math.abs(x-h[0])+Math.abs(y-h[1])<3||(k<350&&near(x,y))));
 o.x=x;o.y=y;o.ph=Math.random()*6;items.push(o)}
function fill(){
 if(mode==='a'){
  var onb=items.map(function(o){return o.src}),done=chain.map(function(c){return c[0]}),free=ITEMS.filter(function(i){return onb.indexOf(i)<0&&done.indexOf(i[0])<0});
  if(free.length<6)free=ITEMS.filter(function(i){return onb.indexOf(i)<0});
  var good=items.filter(function(o){return okA(o.src)}).length;
  while(good<2&&items.length<ON_BOARD){var g=free.filter(okA);if(!g.length)break;var p=rnd(g);free.splice(free.indexOf(p),1);place({n:p[0],e:p[1],src:p});good++}
  while(items.length<ON_BOARD){var b=tags?free.filter(function(i){return !okA(i)}):free;if(!b.length)b=free;var q=rnd(b);free.splice(free.indexOf(q),1);place({n:q[0],e:q[1],src:q})}
 }else{
  if(!items.some(function(o){return o.src===need}))place({n:need[2],e:need[3],src:need});
  var L=mode==='b'?LIFE:BIZ,P=pool(),fitB=mode==='c'?BIZ.filter(fitBt):[],dec=shuf(P).concat(shuf(fitB),shuf(L));
  while(items.length<ON_BOARD&&dec.length){var d=dec.shift();if(items.some(function(o){return o.n===d[2]}))continue;place({n:d[2],e:d[3],src:d})}
 }}
function fitBt(p){return cfg.bt==='*'||p[5]==='*'||p[5].indexOf(cfg.bt)>-1}
function pool(){if(mode==='b')return LIFE;var f=BIZ.filter(function(p){return fitBt(p)&&(cfg.dom==='*'||p[6]===cfg.dom)});return f.length>=3?f:BIZ.filter(function(p){return cfg.dom==='*'||p[6]===cfg.dom})}
function isGood(o){return mode==='a'?okA(o.src):o.src===need}
function newNeed(){var L=pool(),f=L.filter(function(p){return used.indexOf(p)<0});if(!f.length){used=[];f=L.filter(function(p){return p!==need})}need=rnd(f);used.push(need)}
function hud(){
 if(!snake)return;
 $('sn-sc').textContent=score;$('sn-best').textContent=Math.max(best(),score);$('sn-mn').innerHTML=MODES[mode][0]+'<span class="sn-mname"> '+MODES[mode][1]+'</span> '+SPEEDS[cfg.sp][0];
 var nd=$('sn-need');
 if(mode==='a')nd.innerHTML='<span class="sn-ne">🔗</span><span><span class="sn-nl">'+(tags?'ממשיכים בתחום':'בוחרים כלי ראשון')+'</span><b class="sn-nt">'+(tags?tags.map(esc).join(' או '):'כל כלי שתרצו')+'</b></span>';
 else nd.innerHTML='<span class="sn-ne">'+(PIC[need[0]]?'<img class="sn-pi" src="img/sn/'+PIC[need[0]]+'.webp" alt="">':need[1])+'</span><span><span class="sn-nl">'+(mode==='b'?'הצורך בעסק':'הבעיה בעסק · '+need[6])+'</span><b class="sn-nt">'+esc(need[0])+'</b></span>';
 $('sn-leg').innerHTML=items.slice().sort(function(a,b){return a.y-b.y||b.x-a.x}).map(function(o){return '<span><i>'+icH(o)+'</i> '+esc(o.n)+'</span>'}).join('');var lh=$('sn-leg').offsetHeight;if(lh!==hud.lh){hud.lh=lh;size()}
 $('sn-chain').innerHTML=chain.slice(-9).map(function(c){return '<span title="'+esc(c[0])+'">'+c[1]+'</span>'}).join('<i>←</i>')}
function pop(){var nd=$('sn-need');nd.classList.remove('pop');void nd.offsetWidth;nd.classList.add('pop')}
var mt;function msg(t,c){var m=$('sn-msg');m.textContent=t;m.className='sn-msg on '+(c||'');clearTimeout(mt);mt=setTimeout(function(){m.classList.remove('on')},c==='bad'?1900:1500)}
function menu(){alive=false;bgStop();
 var o=$('sn-ov');o.hidden=false;
 o.innerHTML='<div class="sn-modes"><h3>נחש עסקי</h3><p class="sn-lead">השוואה ופתרון. בחרו סוג:</p>'+
  Object.keys(MODES).map(function(k){var m=MODES[k];return '<button type="button" class="sn-mode" data-m="'+k+'"><span class="sn-me">'+m[0]+'</span><span class="sn-mt"><b>'+m[1]+'</b><small>'+m[2]+'</small></span><span class="sn-lv sn-lv-'+k+'">'+m[3]+(best(k)?'<br>שיא '+best(k):'')+'</span></button>'}).join('')+'</div>';
 o.querySelectorAll('.sn-mode').forEach(function(b){b.onclick=function(){mode=b.dataset.m;setup()}})}
function toGame(){var hd=document.querySelector('header'),tb=root.getBoundingClientRect().top+scrollY-(hd?hd.offsetHeight:70)-6;if(Math.abs(scrollY-tb)>8)scrollTo({top:tb,behavior:'smooth'})}
function setup(){alive=false;bgStop();
 var o=$('sn-ov'),m=MODES[mode];
 var opt=function(v,t,cur){return '<option value="'+v+'"'+(v===cur?' selected':'')+'>'+t+'</option>'};
 o.innerHTML='<div class="sn-modes sn-setup"><h3>'+m[0]+' '+m[1]+'</h3>'+
  '<p class="sn-lbl">מהירות</p><div class="sn-sp">'+Object.keys(SPEEDS).map(function(k){var v=SPEEDS[k];return '<button type="button" data-s="'+k+'" class="'+(cfg.sp===k?'on':'')+'"><span>'+v[0]+'</span>'+v[1]+'</button>'}).join('')+'</div>'+
  (mode==='c'?'<label class="sn-lbl" for="sn-bt">סוג העסק</label><select id="sn-bt">'+opt('*','כל העסקים',cfg.bt)+Object.keys(BT).map(function(k){return opt(k,BT[k],cfg.bt)}).join('')+'</select>'+
   '<label class="sn-lbl" for="sn-dom">מה רוצים ללמוד</label><select id="sn-dom">'+opt('*','הכול',cfg.dom)+DOMS.map(function(d){return opt(d,d,cfg.dom)}).join('')+'</select>':'')+
  '<p class="sn-cnt" id="sn-cnt"></p><div class="sn-btns"><button class="btn sn-again" type="button">▶ התחלה</button><button class="btn sn-sw" type="button">→ חזרה</button></div></div>';
 function cnt(){var n=mode==='a'?ITEMS.length:pool().length;$('sn-cnt').textContent=(mode==='a'?n+' כלים':n+' בעיות')+' במשחק הזה'}
 o.querySelectorAll('.sn-sp button').forEach(function(b){b.onclick=function(){cfg.sp=b.dataset.s;o.querySelectorAll('.sn-sp button').forEach(function(x){x.classList.toggle('on',x===b)})}});
 if(mode==='c'){$('sn-bt').onchange=function(){cfg.bt=this.value;cnt()};$('sn-dom').onchange=function(){cfg.dom=this.value;cnt()}}
 cnt();
 o.querySelector('.sn-again').onclick=function(){try{localStorage.setItem('sn-cfg',JSON.stringify(cfg))}catch(e){}start()};
 o.querySelector('.sn-sw').onclick=menu;toGame()}
function start(){
 N=N0;lvl=1;wins=0;lvTok++;var c=Math.floor(N/2);snake=[[c,c],[c,c+1],[c,c+2]];prev=snake.map(function(s){return s.slice()});dir=nextDir='u';
 items=[];tags=null;need=null;used=[];score=0;streak=0;chain=[];parts=[];speed=SPEEDS[cfg.sp][2]+(mode==='c'?30:0);$('sn-lvl').textContent=1;
 if(mode!=='a')newNeed();
 fill();hud();pop();$('sn-ov').hidden=true;$('sn-msg').className='sn-msg';size();
 toGame();
 alive=true;last=performance.now();bgStart()}
function over(t){
 alive=false;var b=best();if(score>b){try{localStorage.setItem('sn-best-'+mode+cfg.sp,score)}catch(e){}}
 bgStop();SFX.end(score>b&&score>0);var rec=score>b&&score>0?'<p class="sn-rec">🏆 שיא חדש!</p>':'';
 var o=$('sn-ov');o.hidden=false;
 lvTok++;o.innerHTML='<div class="sn-end"><h3>'+t+'</h3>'+rec+'<p>הגעת לשלב <b>'+lvl+'</b> · ניקוד <b>'+score+'</b>'+(chain.length?'<br><span class="sn-ch">'+chain.map(function(c){return c[1]}).join(' ')+'</span>':'')+'</p>'+
  '<p class="sn-biz">'+(mode==='c'?'בדיוק ככה אני עובד: מזהה את הבעיה בעסק ומתאים לה פתרון.':'בשיווק זה אותו דבר: מבינים מה הלקוח צריך, ומחברים לו את הפתרון הנכון.')+'</p>'+
  '<div class="sn-btns"><button class="btn sn-again" type="button">🔁 שוב</button><button class="btn sn-set" type="button">⚙️ שינוי הגדרות</button><button class="btn sn-sw" type="button">☰ סוג אחר</button></div>'+
  '<div class="sn-btns"><a class="btn sn-wa" href="'+WA+'" target="_blank" rel="noopener">💬 יש לי בעיה בעסק</a><a class="btn sn-cat" href="#pg-brand">🎨 קטלוג המיתוג</a></div></div>';
 o.querySelector('.sn-again').onclick=start;o.querySelector('.sn-set').onclick=setup;o.querySelector('.sn-sw').onclick=menu;$('sn-best').textContent=Math.max(b,score)}
/* מעבר שלב: כל LVW הצלחות. מהיר יותר, לוח קטן יותר, הנחש מתחיל קצר */
function lvSpeed(){var S=SPEEDS[cfg.sp],b=S[2]+(mode==='c'?30:0);return {s:Math.max(70,b-22*(lvl-1)),m:Math.max(60,S[3]-12*(lvl-1))}}
function levelUp(){alive=false;lvl++;var nN=Math.max(NMIN,N0-(lvl-1)),tok=++lvTok;bgStop();SFX.good(6,true);
 var o=$('sn-ov');o.hidden=false;o.innerHTML='<div class="sn-end sn-lvup"><h3>שלב '+lvl+'!</h3><p>'+(nN<N?'הלוח קטן יותר, ':'')+'הנחש מהיר יותר.</p><p class="sn-lvn">'+'⭐'.repeat(Math.min(lvl,6))+'</p></div>';
 $('sn-lvl').textContent=lvl;
 setTimeout(function(){if(tok!==lvTok)return;N=nN;var c=Math.floor(N/2);snake=[[c,c],[c,c+1],[c,c+2]];prev=snake.map(function(s){return s.slice()});dir=nextDir='u';
  items=[];parts=[];speed=lvSpeed().s;size();fill();hud();o.hidden=true;alive=true;last=performance.now();bgStart()},1700)}
function burst(x,y,good,txt){
 var c=W/N,px=x*c+c/2,py=y*c+c/2;
 for(var i=0;i<(good?16:8);i++){var a=Math.random()*6.28,v=(good?2.2:1.4)+Math.random()*2.2;parts.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:good?rnd(['#FFC846','#FFECA0','#58D68D','#fff']):'#ff8a80',r:(Math.random()*2.5+1.5)*W/560})}
 parts.push({x:px,y:py,vx:0,vy:-1.1,l:1.4,t:txt,c:good?'#FFECA0':'#ff8a80'})}
function step(){
 dir=nextDir;prev=snake.map(function(s){return s.slice()});
 var h=snake[0],d=D[dir],x=(h[0]+d[0]+N)%N,y=(h[1]+d[1]+N)%N;
 if(snake.slice(0,-1).some(function(s){return s[0]===x&&s[1]===y}))return over('אופס, נגסת בעצמך');
 snake.unshift([x,y]);prev.unshift(prev[0].slice());
 var i=items.findIndex(function(o){return o.x===x&&o.y===y});
 if(i<0){snake.pop();prev.pop();return}
 var o=items.splice(i,1)[0];
 if(isGood(o)){
  streak++;var pts=1+Math.floor(streak/3);score+=pts;speed=Math.max(lvSpeed().m,speed-5);chain.push([o.n,o.e]);
  burst(x,y,true,'+'+pts+(streak>=3?' 🔥':''));SFX.good(streak,mode==='a'&&tags&&o.src[2].some(function(t){return tags.indexOf(t)<0}));
  if(mode==='a'){var pv=tags;tags=o.src[2].slice();var op=pv?tags.filter(function(t){return pv.indexOf(t)<0}):[];
   msg(o.e+' '+o.n+(op.length?' פותח מעבר ל'+op.join(' ול')+'!':' ✓')+(streak>=3?' · רצף '+streak:''),'good')}
  else{msg(need[1]+' ← '+o.e+' '+(mode==='c'?need[4]:o.n+'. נכון!')+(streak>=3?' · רצף '+streak:''),'good');newNeed()}
  items=[];fill();hud();pop();
  wins++;if(wins%LVW===0)levelUp();
 }else{
  streak=0;snake.pop();prev.pop();snake.pop();prev.pop();shake=1;burst(x,y,false,'−1');SFX.bad();
  msg(o.e+' '+o.n+(mode==='a'?' לא שייך ל'+tags.join(' או ל'):' לא פותר את "'+need[0]+'"')+'. הנחש התקצר','bad');
  if(snake.length<2)return over('הנחש נגמר');
  fill();hud();
 }}
function size(){
 var cw=Math.min(root.clientWidth,560);if(!cw)return;
 var top=cv.getBoundingClientRect().top-root.getBoundingClientRect().top,w;
 if(matchMedia('(pointer:coarse)').matches){var hd=document.querySelector('header'),tb=document.querySelector('.tabbar');
  w=innerHeight-(hd?hd.offsetHeight:70)-(tb?tb.offsetHeight:0)-top-(root.querySelector('.sn-pad').offsetHeight||0)-24}else w=innerHeight-(document.querySelector('header')||{offsetHeight:70}).offsetHeight-top-60;
 w=Math.round(Math.max(200,Math.min(cw,w))*N/N0);var r=Math.min(devicePixelRatio||1,2);
 cv.style.width=cv.style.height=w+'px';cv.width=cv.height=W=Math.round(w*r)}
function lp(a,b,t){if(Math.abs(a-b)>1)return b;return a+(b-a)*t}
function draw(now){
 if(!W)return;var c=W/N,t=alive?Math.min(1,(now-last)/speed):1;
 cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,W,W);
 if(shake>0){cx.translate((Math.random()-.5)*c*.35*shake,(Math.random()-.5)*c*.35*shake);shake=Math.max(0,shake-.06)}
 var g=cx.createRadialGradient(W/2,W*.35,W*.05,W/2,W/2,W*.75);g.addColorStop(0,'#1d2b63');g.addColorStop(1,'#0b1230');cx.fillStyle=g;cx.fillRect(-20,-20,W+40,W+40);
 cx.fillStyle='rgba(255,236,160,.13)';for(var a=0;a<N;a++)for(var b=0;b<N;b++){cx.beginPath();cx.arc(a*c+c/2,b*c+c/2,c*.05,0,7);cx.fill()}
 if(!snake)return;
 cx.textAlign='center';cx.textBaseline='middle';cx.direction='ltr';
 items.forEach(function(o){var s=1+.07*Math.sin(now/320+o.ph),cxp=o.x*c+c/2,cyp=o.y*c+c/2;
  var rg=cx.createRadialGradient(cxp,cyp,0,cxp,cyp,c*.62);rg.addColorStop(0,'rgba(255,236,160,.34)');rg.addColorStop(1,'rgba(255,236,160,0)');cx.fillStyle=rg;cx.beginPath();cx.arc(cxp,cyp,c*.62,0,7);cx.fill();
  var im=icImg(o.n);if(im){var z=c*1.25*s;cx.drawImage(im,cxp-z/2,cyp-z*(o.y?.62:.45),z,z)}else{cx.font=Math.round(c*.7*s)+'px '+EF;cx.fillStyle='#fff';cx.fillText(o.e,cxp,cyp-c*.08)}});
 var P=snake.map(function(s,k){var p=prev[k]||s;return [lp(p[0],s[0],t)*c+c/2,lp(p[1],s[1],t)*c+c/2]}),n=P.length;
 for(var k=n-1;k>=0;k--){var R=c*(.43-.13*k/Math.max(1,n-1)),hue=46-16*k/Math.max(1,n-1);
  if(k<n-1){var q=P[k+1];if(Math.abs(q[0]-P[k][0])<c*1.5&&Math.abs(q[1]-P[k][1])<c*1.5){cx.fillStyle='hsl('+hue+',95%,'+(58-8*k/n)+'%)';cx.beginPath();cx.arc((q[0]+P[k][0])/2,(q[1]+P[k][1])/2,R*.96,0,7);cx.fill()}}
  var sg=cx.createRadialGradient(P[k][0]-R*.35,P[k][1]-R*.35,R*.1,P[k][0],P[k][1],R);sg.addColorStop(0,'hsl('+hue+',100%,'+(k?78:88)+'%)');sg.addColorStop(1,'hsl('+hue+',90%,'+(50-10*k/n)+'%)');
  if(!k){cx.shadowColor='rgba(255,200,70,.8)';cx.shadowBlur=c*.6}
  cx.fillStyle=sg;cx.beginPath();cx.arc(P[k][0],P[k][1],k?R:c*.47,0,7);cx.fill();cx.shadowBlur=0}
 var d=D[dir],hx=P[0][0],hy=P[0][1];
 if(Math.sin(now/180)>.3){cx.strokeStyle='#F0476B';cx.lineWidth=c*.07;cx.lineCap='round';cx.beginPath();cx.moveTo(hx+d[0]*c*.42,hy+d[1]*c*.42);cx.lineTo(hx+d[0]*c*.66,hy+d[1]*c*.66);cx.stroke()}
 [-1,1].forEach(function(s){var ex=hx+d[0]*c*.14+d[1]*s*c*.19,ey=hy+d[1]*c*.14+d[0]*s*c*.19;cx.fillStyle='#fff';cx.beginPath();cx.arc(ex,ey,c*.12,0,7);cx.fill();cx.fillStyle='#1a1030';cx.beginPath();cx.arc(ex+d[0]*c*.04,ey+d[1]*c*.04,c*.065,0,7);cx.fill()});
 items.forEach(function(o){lbl(o.n,o.x*c+c/2,o.y>=N-1?o.y*c-c*.45:o.y*c+c*1.12,c)});cx.textAlign='center';cx.textBaseline='middle';cx.direction='ltr';
 parts=parts.filter(function(p){p.x+=p.vx*W/560*1.4;p.y+=p.vy*W/560*1.4;p.vy+=p.t?0:.08;p.l-=p.t?.018:.03;if(p.l<=0)return false;
  cx.globalAlpha=Math.min(1,p.l);cx.fillStyle=p.c;
  if(p.t){cx.font='800 '+Math.round(c*.6)+'px Heebo,'+EF;cx.fillText(p.t,p.x,p.y)}else{cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()}
  cx.globalAlpha=1;return true})}
function frame(now){
 var hid=root.closest('.pg').hidden;
 if(alive&&hid)pause();
 if(alive&&now-last>=speed){last=now;step()}
 if(!hid)draw(now);requestAnimationFrame(frame)}
function turn(n){if(!alive)return;var a=D[n],b=D[dir];if(a[0]===-b[0]&&a[1]===-b[1])return;nextDir=n}
function pause(){if(!alive)return;alive=false;bgStop();var o=$('sn-ov');o.hidden=false;o.innerHTML='<div class="sn-end"><h3>הפסקה</h3><div class="sn-btns"><button class="btn sn-again" type="button">▶ ממשיכים</button><button class="btn sn-rs2" type="button">🔁 שוב</button><button class="btn sn-set" type="button">⚙️ הגדרות</button></div></div>';
 o.querySelector('.sn-rs2').onclick=start;o.querySelector('.sn-set').onclick=setup;
 o.querySelector('.sn-again').onclick=function(){o.hidden=true;alive=true;last=performance.now();bgStart()}}
addEventListener('keydown',function(e){
 if(root.closest('.pg').hidden)return;
 var m={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',w:'u',s:'d',a:'l',d:'r'}[e.key];
 if(m&&alive){e.preventDefault();turn(m)}});
root.querySelectorAll('.sn-pad button').forEach(function(b){b.addEventListener('pointerdown',function(e){e.preventDefault();turn(b.dataset.d)})});
var t0=null;
var swEl=cv.parentNode||cv;function swDir(x,y){if(!t0)return;var dx=x-t0[0],dy=y-t0[1],m=Math.max(Math.abs(dx),Math.abs(dy));if(m<14)return;turn(Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u'));t0=[x,y]}
swEl.addEventListener('touchstart',function(e){var t=e.touches[0];t0=[t.clientX,t.clientY]},{passive:true});
swEl.addEventListener('touchmove',function(e){if(alive)e.preventDefault();var t=e.touches[0];swDir(t.clientX,t.clientY)},{passive:false});
swEl.addEventListener('touchend',function(e){var t=e.changedTouches[0];swDir(t.clientX,t.clientY);t0=null});
$('sn-menu').onclick=menu;$('sn-rs').onclick=function(){if(snake)start();else menu()};$('sn-set').onclick=function(){if(snake)setup();else menu()};sndBtn();
$('sn-snd').onclick=function(){AU.on=!AU.on;try{localStorage.setItem('sn-snd',AU.on?'1':'0')}catch(e){}sndBtn();if(AU.c)AU.m.gain.value=AU.on?.85:0;if(AU.on&&alive)bgStart();else bgStop()};
document.addEventListener('visibilitychange',function(){if(document.hidden)pause()});
addEventListener('resize',function(){if(!alive)size()});
$('sn-mn').innerHTML=MODES.a[0]+'<span class="sn-mname"> '+MODES.a[1]+'</span>';
size();menu();requestAnimationFrame(frame);
})();
