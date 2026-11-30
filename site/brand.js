/* קטלוג מוצרי מיתוג: סינון, חיפוש, תצוגת השם על המוצרים, ורשימת הצעת מחיר לוואטסאפ */
(function(){
'use strict';
var root=document.getElementById('brandcat');if(!root)return;
var WA='972585671970';
var CATS=[['all','הכול'],['drink','כוסות ושתייה'],['bags','שקיות ואריזות'],['print','דפוס ונייר'],['wear','ביגוד'],['gadget','גאדג׳טים ומתנות'],['outdoor','חוץ ואירועים']];
/* [מזהה, קטגוריה, שם, תיאור, אפשרויות, כמות מינימום, צבע] */
var P=[
 ['mug','drink','כוסות לשתייה חמה','ספל קרמיקה שהלקוח מחזיק כל בוקר, והלוגו איתו.',['קרמיקה לבנה','צבעונית מבפנים','כוס קסם שמשנה צבע','פורצלן מט'],24,'#1F2A6B'],
 ['thermo','drink','כוס תרמית לדרך','שומרת חום ונוסעת עם הלקוח לכל מקום.',['נירוסטה עם מכסה','350 מ״ל','500 מ״ל','עם ידית'],25,'#2E7D5B'],
 ['pcup','drink','כוסות נייר ממותגות','לבתי קפה, דוכנים ואירועים. כל קפה הוא פרסומת.',['7 אונקיות','9 אונקיות','12 אונקיות','דופן כפולה'],1000,'#B8452E'],
 ['bottle','drink','בקבוקי מים','מתנה שימושית לכנסים, ימי ספורט ועובדים.',['פלסטיק BPA Free','נירוסטה תרמית','זכוכית עם שרוול'],25,'#2C6E9B'],
 ['bagthin','bags','שקיות ניילון פשוטות (מרשרשות)','שקית גופייה זולה לכל קנייה, עם הדפסת הלוגו.',['שקופה','לבנה','צבעונית','הדפסה בצבע אחד','שני צבעים'],1000,'#B8452E'],
 ['bagq','bags','שקיות ניילון איכותיות','שקית עבה עם ידית מחוזקת, לחנויות בגדים ומתנות.',['ידית חתוכה','ידית לולאה','גימור מט','גימור מבריק'],500,'#6B4FA0'],
 ['bagcloth','bags','שקיות בד','שקית לשימוש חוזר שמסתובבת בעיר שנים.',['כותנה','אלבד (בד לא ארוג)','יוטה','עם כיס פנימי'],50,'#D98E04'],
 ['bagpaper','bags','שקיות נייר','מראה טבעי ואיכותי למאפיות, בוטיקים ומתנות.',['קראפט חום','לבן','ידית חבל','ידית שטוחה'],250,'#9A6A3A'],
 ['box','bags','קופסאות ואריזות מתנה','אריזה ממותגת שהופכת כל מוצר למתנה.',['קרטון קשיח','מגירה','חלון שקוף','עם סרט'],100,'#1F2A6B'],
 ['sticker','print','מדבקות ממותגות','לסגירת שקיות, אריזות, מוצרים ומשלוחים.',['עגולות','מלבניות','שקופות','על גליל'],250,'#B8452E'],
 ['bizcard','print','כרטיסי ביקור','הדבר הראשון שנשאר ביד אחרי פגישה.',['מט','מבריק','למינציה רכה','הטבעה בזהב','פינות עגולות'],100,'#1F2A6B'],
 ['greet','print','כרטיסי ברכה','לחגים, לתודה ללקוח ולימי הולדת. קשר אישי עם המותג.',['ראש השנה','פסח','תודה ללקוח','מזל טוב'],50,'#2E7D5B'],
 ['letter','print','בלנקים ומעטפות','נייר מכתבים ומעטפות לחשבוניות, הצעות ומכתבים.',['A4 בלנק','מעטפות DL','מעטפות A4','סט מלא'],250,'#6B4FA0'],
 ['flyer','print','פליירים ועלונים','להפצה בתיבות, בחנות ובאירועים.',['A5','A4','מקופל לשלושה','דו־צדדי'],500,'#D98E04'],
 ['magnet','print','מגנטים למקרר','המספר שלכם במטבח של הלקוח, כל יום.',['מלבני','עגול','בצורת הלוגו','לוח שנה מגנטי'],250,'#2C6E9B'],
 ['note','print','מחברות ופנקסים','מתנה לעובדים, לכנסים וללקוחות.',['A5 בכריכה קשה','פנקס ספירלה','עם עט','כריכת דמוי עור'],50,'#1F2A6B'],
 ['tshirt','wear','חולצות','לצוות, לאירועים ולמכירה. הדפסה או רקמה.',['כותנה','דרייפיט','פולו','הדפסה','רקמה'],20,'#2C6E9B'],
 ['apron','wear','סינרים','למטבחים, מספרות, בתי קפה וסדנאות.',['קנבס','עם כיס קדמי','רקמה','קשירה מוצלבת'],10,'#B8452E'],
 ['cap','wear','כובעי מצחייה','הלוגו בגובה העיניים של כל מי שעובר.',['רקמה','הדפסה','רשת מאחור','סגירת מתכת'],25,'#1F2A6B'],
 ['sunhat','wear','כובעי שמש','כובע טמבל או רחב שוליים לימי כיף וטיולים.',['טמבל','רחב שוליים','בוב','עם רצועה'],50,'#D98E04'],
 ['band','wear','צמידים','לאירועים, לקהילה ולמבצעים. נשארים על היד.',['סיליקון','בד לאירועים','טייבק חד־פעמי','עם חריטה'],100,'#2E7D5B'],
 ['power','gadget','מטענים ניידים','המתנה שכולם משתמשים בה, והשם שלכם עליה.',['5,000 mAh','10,000 mAh','אלחוטי','עם כבלים מובנים'],20,'#1F2A6B'],
 ['fresh','gadget','מבשם ריח לרכב','ריח טוב וגם הלוגו שלכם, כל נסיעה.',['כרטיס ריחני בצורת הלוגו','לפתח המיזוג','ריח וניל','ריח לימון'],100,'#2E7D5B'],
 ['keys','gadget','מחזיקי מפתחות','קטן, זול, ונשאר בכיס שנים.',['מתכת עם חריטה','עור','אקריליק','עם פותחן'],50,'#6B4FA0'],
 ['case','gadget','כיסויים לטלפון','הדפסה מלאה בעיצוב שלכם.',['סיליקון','קשיח','לפי דגם','שקוף'],20,'#B8452E'],
 ['pen','gadget','עטים','המוצר הממותג הכי שימושי שיש.',['פלסטיק','מתכת','עם עט מגע','חריטה בלייזר'],100,'#1F2A6B'],
 ['usb','gadget','דיסק און קי','לחומרי מכירה, מצגות ומתנות.',['16GB','32GB','64GB','בצורה מיוחדת'],25,'#2C6E9B'],
 ['pad','gadget','משטחי עכבר','על השולחן של הלקוח, שעות בכל יום.',['מלבני','עגול','עם משענת יד'],25,'#D98E04'],
 ['cal','gadget','לוחות שנה','שנה שלמה מול העיניים של הלקוח.',['שולחני','קיר','מגנטי','לוח שנה עברי'],50,'#B8452E'],
 ['lany','gadget','שרוכי תג','לכנסים, לצוות ולאירועים.',['הדפסה','אריגה','עם מחזיק תג','קליפס מתכת'],50,'#6B4FA0'],
 ['bag2','gadget','תיקי גב','מתנה גדולה לעובדים וללקוחות חשובים.',['תיק גב','שק שרוך','תיק מחשב','צידנית'],20,'#1F2A6B'],
 ['tent','outdoor','אוהלים וגזיבו','אוהל ממותג לדוכנים, ירידים ואירועי חוץ.',['3x3 מטר','3x6 מטר','עם קירות צד','עם תיק נשיאה'],1,'#B8452E'],
 ['umb','outdoor','מטריות','מגינה מהגשם ומפרסמת ברחוב.',['מתקפלת','גולף גדולה','הפוכה','שקופה'],25,'#1F2A6B'],
 ['rollup','outdoor','רול־אפ ובאנרים','לכנסים, תערוכות ולכניסה לחנות.',['רול־אפ 85x200','באנר PVC','שלט מש','X-Banner'],1,'#2E7D5B'],
 ['flag','outdoor','דגלים ודגלוני חוף','דגל מפרש שנראה מרחוק בכל אירוע.',['דגל מפרש','דגל טיפה','דגל שולחני','עם בסיס'],1,'#D98E04'],
 ['chair','outdoor','כיסאות ושולחנות קמפינג','לדוכנים, אירועים ומתנה לחובבי טבע.',['כיסא מתקפל','שולחן מתקפל','צידנית','שמיכת פיקניק'],10,'#2C6E9B']
];
var QTY=[1,10,25,50,100,250,500,1000,2500,5000];

/* איורי המוצרים: הלוגו (שם העסק) מופיע על כל מוצר */
var NAME='הלוגו שלך';
function lg(x,y,w){var t=NAME.length>12?NAME.slice(0,11)+'…':NAME,fs=Math.min(7,w/Math.max(4,t.length)*1.7);return '<g class="lg" transform="translate('+x+' '+y+')"><rect x="'+(-w/2)+'" y="-7" width="'+w+'" height="14" rx="4"/><text y="'+(fs*.36)+'" font-size="'+fs.toFixed(1)+'">'+esc(t)+'</text></g>'}
var ART={
 mug:function(){return '<path class="st" d="M50 14c0 6-6 6-6 12M62 12c0 6-6 6-6 12M74 14c0 6-6 6-6 12"/><path class="bd" d="M80 38h4a12 12 0 010 24h-4" fill="none" stroke-width="7"/><rect class="b" x="34" y="30" width="48" height="48" rx="8"/><rect class="sh" x="34" y="30" width="12" height="48" rx="6"/>'+lg(60,52,32)},
 thermo:function(){return '<rect class="b" x="44" y="20" width="32" height="62" rx="9"/><rect class="d" x="42" y="12" width="36" height="12" rx="5"/><rect class="sh" x="44" y="20" width="9" height="62" rx="5"/>'+lg(60,52,26)},
 pcup:function(){return '<path class="w" d="M38 24h44l-6 58H44z"/><path class="b" d="M40 44h40l-2 22H42z"/><rect class="d" x="35" y="16" width="50" height="9" rx="4"/>'+lg(60,55,28)},
 bottle:function(){return '<rect class="d" x="53" y="6" width="14" height="10" rx="3"/><path class="b" d="M50 16h20l6 10v52a6 6 0 01-6 6H50a6 6 0 01-6-6V26z"/><rect class="sh" x="44" y="28" width="8" height="54" rx="4"/>'+lg(60,54,26)},
 bagthin:function(){return '<path class="w ln" d="M28 30v54h64V30H80V14H68v16H52V14H40v16z"/><path class="cr" d="M36 44l8 6M80 70l6-5M40 74l7-4M78 40l-5 6"/>'+lg(60,58,34)},
 bagq:function(){return '<path class="bd" d="M48 32c0-20 24-20 24 0" fill="none" stroke-width="4"/><rect class="b" x="30" y="30" width="60" height="54" rx="3"/><rect class="sh" x="30" y="30" width="10" height="54"/>'+lg(60,58,36)},
 bagcloth:function(){return '<path class="cs" d="M42 36l4-26h28l4 26" fill="none" stroke-width="4"/><rect class="cl" x="32" y="34" width="56" height="50" rx="2"/>'+lg(60,60,34)},
 bagpaper:function(){return '<path class="d" d="M50 30c0-14 20-14 20 0" fill="none" stroke-width="3"/><rect class="kr" x="34" y="28" width="52" height="56"/><path class="sh" d="M34 28h52l-6 8H40z"/>'+lg(60,60,32)},
 box:function(){return '<path class="d" d="M30 34l30-12 30 12-30 12z"/><path class="b" d="M30 34l30 12v38L30 72z"/><path class="sh2" d="M90 34L60 46v38l30-12z"/><path class="rb" d="M60 46v38M44 28l30 12" stroke-width="4"/>'+lg(45,58,22)},
 sticker:function(){return '<circle class="w ln" cx="44" cy="58" r="18"/><circle class="d" cx="76" cy="40" r="16"/><circle class="b" cx="62" cy="50" r="22"/>'+lg(62,50,32)},
 bizcard:function(){return '<rect class="b" x="24" y="20" width="66" height="40" rx="3" transform="rotate(-10 57 40)"/><rect class="w ln" x="32" y="36" width="66" height="40" rx="3"/>'+lg(80,48,26)+'<path class="tl" d="M40 60h28M40 66h20"/>'},
 greet:function(){return '<path class="sh2" d="M60 18L28 26v54l32-8z"/><path class="w ln" d="M60 18l32 8v54l-32-8z"/><path class="b" d="M76 40c-4-6-12-2-8 4l8 8 8-8c4-6-4-10-8-4z"/>'+lg(76,64,24)},
 letter:function(){return '<rect class="sh2" x="56" y="40" width="44" height="30" rx="2"/><path class="tl" d="M56 40l22 16 22-16"/><rect class="w ln" x="22" y="12" width="44" height="66" rx="2"/>'+lg(44,22,30)+'<path class="tl" d="M30 36h28M30 42h28M30 48h22M30 54h28"/>'},
 flyer:function(){return '<g transform="rotate(-6 60 45)"><rect class="w ln" x="34" y="10" width="52" height="72" rx="2"/><rect class="b" x="34" y="10" width="52" height="22"/><path class="tl" d="M42 44h36M42 50h36M42 56h26M42 66h18"/></g>'+lg(60,22,30)},
 magnet:function(){return '<rect class="b" x="30" y="22" width="60" height="46" rx="10"/><rect class="sh" x="30" y="22" width="60" height="10" rx="6"/>'+lg(60,48,40)+'<path class="tl" d="M44 60h32"/>'},
 note:function(){return '<rect class="b" x="34" y="14" width="54" height="68" rx="4"/><path class="rg" d="M34 22h-6M34 32h-6M34 42h-6M34 52h-6M34 62h-6M34 72h-6"/><rect class="w" x="80" y="14" width="4" height="68"/>'+lg(58,40,32)},
 tshirt:function(){return '<path class="b" d="M44 14l-22 12 8 16 10-5v45h40V37l10 5 8-16-22-12c-2 8-26 8-32 0z"/>'+lg(60,40,28)},
 apron:function(){return '<path class="bd" d="M48 22c0-14 24-14 24 0" fill="none" stroke-width="3"/><path class="b" d="M46 20h28v14l14 8v42H32V42l14-8z"/><path class="bd" d="M32 44l-12 4M88 44l12 4" stroke-width="3"/><rect class="sh" x="44" y="62" width="32" height="14" rx="2"/>'+lg(60,48,28)},
 cap:function(){return '<path class="b" d="M28 62c0-26 14-40 32-40s32 14 32 40z"/><path class="d" d="M60 62c18 0 34 2 40 10H54z"/><circle class="d" cx="60" cy="22" r="3"/>'+lg(54,48,28)},
 sunhat:function(){return '<ellipse class="d" cx="60" cy="62" rx="48" ry="12"/><path class="b" d="M36 60c0-24 10-36 24-36s24 12 24 36z"/><rect class="w" x="36" y="50" width="48" height="8"/>'+lg(60,40,26)},
 band:function(){return '<ellipse class="bd" cx="60" cy="50" rx="36" ry="22" fill="none" stroke-width="12"/><ellipse class="sh3" cx="60" cy="50" rx="36" ry="22" fill="none" stroke-width="2"/>'+lg(60,72,30)},
 power:function(){return '<path class="tl" d="M92 50c10 0 12 10 6 18" stroke-width="3"/><rect class="b" x="24" y="28" width="68" height="40" rx="8"/><circle class="led" cx="34" cy="60" r="2"/><circle class="led" cx="41" cy="60" r="2"/><circle class="led" cx="48" cy="60" r="2"/>'+lg(62,46,34)},
 fresh:function(){return '<path class="tl" d="M60 4v14"/><circle class="w ln" cx="60" cy="20" r="3"/><path class="b" d="M60 22c-8 10-24 14-24 34 0 14 10 24 24 24s24-10 24-24c0-20-16-24-24-34z"/>'+lg(60,56,32)},
 keys:function(){return '<circle class="mt" cx="40" cy="26" r="13" fill="none" stroke-width="4"/><path class="mt" d="M48 34l8 8" stroke-width="4"/><rect class="b" x="50" y="38" width="44" height="40" rx="10"/><circle class="w" cx="58" cy="46" r="3"/>'+lg(72,60,32)},
 case:function(){return '<rect class="b" x="40" y="8" width="40" height="76" rx="9"/><rect class="d" x="46" y="14" width="14" height="14" rx="4"/><circle class="w" cx="50" cy="18" r="2.5"/><circle class="w" cx="56" cy="24" r="2.5"/>'+lg(60,54,30)},
 pen:function(){return '<g transform="rotate(-28 60 45)"><path class="mt" d="M14 45l8-4v8z"/><rect class="b" x="22" y="40" width="78" height="10" rx="5"/><rect class="d" x="84" y="36" width="4" height="12" rx="2"/><rect class="sh" x="22" y="40" width="12" height="10" rx="4"/>'+lg(58,45,30)+'</g>'},
 usb:function(){return '<rect class="mt2" x="78" y="38" width="20" height="16" rx="2"/><rect class="d" x="84" y="42" width="4" height="3"/><rect class="d" x="91" y="42" width="4" height="3"/><rect class="b" x="24" y="32" width="58" height="28" rx="8"/>'+lg(52,46,34)},
 pad:function(){return '<rect class="b" x="14" y="22" width="92" height="56" rx="10"/><path class="w" d="M76 36c8 0 12 6 12 14s-4 16-12 16-12-8-12-16 4-14 12-14z"/><path class="tl" d="M76 36v12"/>'+lg(40,50,34)},
 cal:function(){return '<rect class="w ln" x="26" y="18" width="68" height="64" rx="4"/><rect class="b" x="26" y="18" width="68" height="18" rx="4"/><path class="rg" d="M40 12v12M80 12v12"/><path class="tl" d="M34 46h52M34 56h52M34 66h52M47 40v34M60 40v34M73 40v34"/>'+lg(60,27,30)},
 lany:function(){return '<path class="bd" d="M36 4l20 44M84 4L64 48" stroke-width="6"/><rect class="mt2" x="56" y="44" width="8" height="8" rx="2"/><rect class="w ln" x="42" y="52" width="36" height="34" rx="4"/>'+lg(60,66,28)},
 bag2:function(){return '<path class="bd" d="M46 22c0-14 28-14 28 0" fill="none" stroke-width="4"/><rect class="b" x="34" y="20" width="52" height="64" rx="14"/><path class="d" d="M34 34c10 8 42 8 52 0v14c-10 6-42 6-52 0z"/><rect class="sh" x="46" y="58" width="28" height="18" rx="4"/>'+lg(60,66,24)},
 tent:function(){return '<path class="mt" d="M24 46v38M96 46v38M44 46v34M76 46v34" stroke-width="3"/><path class="w ln" d="M60 10L18 40h84z"/><path class="b" d="M18 40h84v10c-5 4-9 4-14 0-5 4-9 4-14 0-5 4-9 4-14 0-5 4-9 4-14 0-5 4-9 4-14 0-5 4-9 4-14 0z"/>'+lg(60,44,32)},
 umb:function(){return '<path class="mt" d="M60 46v32c0 6-10 6-10 0" fill="none" stroke-width="3"/><path class="b" d="M14 46c4-22 24-34 46-34s42 12 46 34c-6-4-12-4-15 0-4-4-11-4-15 0-4-4-11-4-16 0-4-4-11-4-16 0-3-4-9-4-15 0-3-4-9-4-15 0z"/><path class="sh3" d="M60 12c-8 10-10 22-8 34M60 12c8 10 10 22 8 34" fill="none" stroke-width="1.5"/>'+lg(60,30,28)},
 rollup:function(){return '<rect class="mt2" x="34" y="80" width="52" height="6" rx="3"/><rect class="w ln" x="40" y="6" width="40" height="74"/><rect class="b" x="40" y="6" width="40" height="22"/><path class="tl" d="M48 40h24M48 48h24M48 56h16"/>'+lg(60,17,30)},
 flag:function(){return '<path class="mt" d="M40 6v80" stroke-width="3"/><path class="b" d="M40 6c26 0 40 14 40 34s-10 34-40 40z"/>'+lg(58,38,26)},
 chair:function(){return '<path class="mt" d="M36 40l40 44M84 40L44 84" stroke-width="3"/><path class="b" d="M30 18h60v34H30z"/><path class="d" d="M28 52h64v8H28z"/>'+lg(60,34,34)}
};
function art(id,c){return '<svg class="bp-art" viewBox="0 0 120 90" aria-hidden="true" style="--pc:'+c+'">'+(ART[id]?ART[id]():'')+'</svg>'}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}

/* רשימת הצעת מחיר נשמרת בדפדפן */
var Q=[],CAT='all',TERM='';
try{Q=JSON.parse(localStorage.getItem('brand-q')||'[]').filter(function(x){return byId(x.id)})}catch(e){}
try{var nm=localStorage.getItem('brand-name');if(nm)NAME=nm}catch(e){}
function save(){try{localStorage.setItem('brand-q',JSON.stringify(Q))}catch(e){}}
function byId(id){for(var k=0;k<P.length;k++)if(P[k][0]===id)return P[k];return null}

root.innerHTML='<div class="bc-try"><label for="bc-name"><b>✨ ראו את המוצרים עם השם שלכם</b><small>כתבו את שם העסק, והוא יופיע על כל המוצרים</small></label><input id="bc-name" type="text" maxlength="24" placeholder="שם העסק" autocomplete="organization"></div>'+
 '<div class="bc-bar"><div class="bc-search"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="bc-q" type="search" placeholder="חיפוש מוצר, למשל: כוסות" aria-label="חיפוש מוצר"></div>'+
 '<div class="bc-cats" role="tablist" aria-label="קטגוריות">'+CATS.map(function(c){return '<button type="button" role="tab" class="bc-cat'+(c[0]==='all'?' on':'')+'" aria-selected="'+(c[0]==='all')+'" data-c="'+c[0]+'">'+c[1]+'</button>'}).join('')+'</div></div>'+
 '<p class="bc-count" aria-live="polite"></p><div class="bc-grid"></div>'+
 '<div class="bc-more"><b>לא מצאתם את המוצר?</b><span>כמעט כל דבר אפשר למתג: מגבות, צידניות, משחקים, שוקולדים ועוד. ספרו לי מה אתם צריכים.</span><a class="btn wa" href="https://wa.me/'+WA+'?text='+encodeURIComponent('שלום יוסי, אני מחפש מוצר מיתוג שלא מופיע בקטלוג: ')+'" rel="noopener">שאלו את יוסי</a></div>'+
 '<button type="button" class="bc-fab" hidden aria-haspopup="dialog"><span class="bc-n">0</span> מוצרים בבקשה להצעת מחיר <b>לצפייה ושליחה ←</b></button>'+
 '<div class="bc-sheet" hidden role="dialog" aria-modal="true" aria-labelledby="bc-st"><div class="bc-bg" data-x></div><div class="bc-panel"><div class="bc-ph"><h3 id="bc-st" class="serif">בקשה להצעת מחיר</h3><button type="button" class="bc-x" data-x aria-label="סגור">✕</button></div><ul class="bc-list"></ul>'+
 '<label class="bc-f">הערות (צבעים, תאריך יעד, כתובת למשלוח)<textarea id="bc-note" rows="2"></textarea></label><div class="bc-act"><a class="btn wa bc-send" rel="noopener">שליחה ליוסי בוואטסאפ</a><button type="button" class="btn bc-clear">ניקוי הרשימה</button></div><p class="bc-fine">המחיר תלוי בכמות, בחומר ובמספר צבעי ההדפסה. יוסי יחזור אליכם עם הצעה מסודרת והדמיה.</p></div></div>';

var grid=root.querySelector('.bc-grid');
function card(p){
 var inQ=Q.some(function(x){return x.id===p[0]});
 return '<article class="bp'+(inQ?' in':'')+'" data-id="'+p[0]+'"><div class="bp-pic">'+art(p[0],p[6])+'<span class="bp-cat">'+CATS.filter(function(c){return c[0]===p[1]})[0][1]+'</span></div>'+
  '<div class="bp-body"><h3>'+esc(p[2])+'</h3><p>'+esc(p[3])+'</p>'+
  '<div class="bp-opts" role="radiogroup" aria-label="סוג">'+p[4].map(function(o,k){return '<button type="button" role="radio" aria-checked="'+(k===0)+'" class="bp-o'+(k===0?' on':'')+'">'+esc(o)+'</button>'}).join('')+'</div>'+
  '<label class="bp-q bp-selw"><span>סוג</span><select class="bp-sel" aria-label="סוג">'+p[4].map(function(o){return '<option>'+esc(o)+'</option>'}).join('')+'</select></label>'+
  '<div class="bp-row"><label class="bp-q"><span>כמות</span><select aria-label="כמות">'+QTY.filter(function(n){return n>=p[5]}).slice(0,6).map(function(n){return '<option value="'+n+'">'+n.toLocaleString('he-IL')+'</option>'}).join('')+'</select></label><button type="button" class="btn p bp-add">'+(inQ?'✓ ברשימה':'+ להצעת מחיר')+'</button></div>'+
  '<small class="bp-min">מינימום להזמנה: '+p[5].toLocaleString('he-IL')+' יח׳</small></div></article>'}
function render(){
 var t=TERM.trim(),list=P.filter(function(p){return (CAT==='all'||p[1]===CAT)&&(!t||(p[2]+' '+p[3]+' '+p[4].join(' ')).indexOf(t)>-1)});
 grid.innerHTML=list.length?list.map(card).join(''):'<p class="bc-none">לא נמצא מוצר כזה. נסו מילה אחרת, או שאלו את יוסי בכפתור למטה.</p>';
 root.querySelector('.bc-count').textContent=list.length+' מוצרים'+(CAT==='all'?'':' ב'+CATS.filter(function(c){return c[0]===CAT})[0][1])}
function refreshArt(){[].forEach.call(grid.querySelectorAll('.bp'),function(a){var p=byId(a.dataset.id);a.querySelector('.bp-art').outerHTML=art(p[0],p[6])})}

grid.addEventListener('click',function(e){
 var a=e.target.closest('.bp');if(!a)return;
 var o=e.target.closest('.bp-o');
 if(o){[].forEach.call(a.querySelectorAll('.bp-o'),function(x){var on=x===o;x.classList.toggle('on',on);x.setAttribute('aria-checked',on)});return}
 if(e.target.closest('.bp-add')){
  var p=byId(a.dataset.id),sel=a.querySelector('.bp-sel'),opt=getComputedStyle(sel.parentNode).display!=='none'?sel.value:a.querySelector('.bp-o.on').textContent,qty=+a.querySelector('.bp-row select').value;
  var ex=Q.filter(function(x){return x.id===p[0]&&x.opt===opt})[0];
  if(ex)ex.qty=qty;else Q.push({id:p[0],opt:opt,qty:qty});
  save();a.classList.add('in','pop');setTimeout(function(){a.classList.remove('pop')},500);a.querySelector('.bp-add').textContent='✓ נוסף';bar()}});
root.querySelector('.bc-cats').addEventListener('click',function(e){var b=e.target.closest('.bc-cat');if(!b)return;CAT=b.dataset.c;
 [].forEach.call(this.children,function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',on)});render()});
var qi=root.querySelector('#bc-q'),qt;qi.addEventListener('input',function(){clearTimeout(qt);qt=setTimeout(function(){TERM=qi.value;if(TERM.trim()&&CAT!=='all'){CAT='all';[].forEach.call(root.querySelectorAll('.bc-cat'),function(x){var on=x.dataset.c==='all';x.classList.toggle('on',on);x.setAttribute('aria-selected',on)})}render()},120)});
var ni=root.querySelector('#bc-name'),nt;if(NAME!=='הלוגו שלך')ni.value=NAME;
ni.addEventListener('input',function(){clearTimeout(nt);nt=setTimeout(function(){NAME=ni.value.trim()||'הלוגו שלך';try{localStorage.setItem('brand-name',ni.value.trim())}catch(e){}refreshArt()},120)});

/* הסרגל הצף והגיליון */
var fab=root.querySelector('.bc-fab'),sh=root.querySelector('.bc-sheet'),last=null;
/* הסרגל והגיליון יושבים ישירות בגוף הדף, כדי שיכסו את המסך כראוי */
document.body.appendChild(fab);document.body.appendChild(sh);
function bar(){var n=Q.length;fab.hidden=!n||!sh.hidden;fab.querySelector('.bc-n').textContent=n;if(!sh.hidden)fill()}
function msg(){var nm=NAME!=='הלוגו שלך'?' עבור '+NAME:'';var note=document.getElementById('bc-note').value.trim();
 return 'שלום יוסי, אשמח להצעת מחיר למוצרי מיתוג'+nm+':\n'+Q.map(function(x,k){var p=byId(x.id);return (k+1)+'. '+p[2]+' ('+x.opt+') · '+x.qty.toLocaleString('he-IL')+' יח׳'}).join('\n')+(note?'\nהערות: '+note:'')}
function fill(){
 var ul=sh.querySelector('.bc-list');
 ul.innerHTML=Q.length?Q.map(function(x,k){var p=byId(x.id);return '<li>'+art(p[0],p[6])+'<div><b>'+esc(p[2])+'</b><small>'+esc(x.opt)+'</small></div><label class="bp-q"><span class="vh">כמות</span><input type="number" min="1" step="1" value="'+x.qty+'" data-k="'+k+'" aria-label="כמות של '+esc(p[2])+'"></label><button type="button" class="bc-rm" data-k="'+k+'" aria-label="הסרת '+esc(p[2])+'">✕</button></li>'}).join(''):'<li class="bc-empty">הרשימה ריקה. בחרו מוצרים מהקטלוג.</li>';
 sh.querySelector('.bc-send').href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg());
 sh.querySelector('.bc-send').classList.toggle('off',!Q.length)}
function open(){last=document.activeElement;fill();sh.hidden=false;fab.hidden=true;document.documentElement.classList.add('ms-open');requestAnimationFrame(function(){sh.classList.add('on');sh.querySelector('.bc-x').focus({preventScroll:true})})}
function close(){sh.classList.remove('on');document.documentElement.classList.remove('ms-open');sh.hidden=true;bar();render();if(last&&last.focus)last.focus({preventScroll:true})}
fab.addEventListener('click',open);
sh.addEventListener('click',function(e){if(e.target.closest('[data-x]'))close();var rmb=e.target.closest('.bc-rm');if(rmb){Q.splice(+rmb.dataset.k,1);save();fill();if(!Q.length)close()}});
sh.addEventListener('change',function(e){var t=e.target;if(t.dataset.k!=null&&t.type==='number'){Q[+t.dataset.k].qty=Math.max(1,Math.round(+t.value||1));save();fill()}});
sh.querySelector('#bc-note').addEventListener('input',function(){sh.querySelector('.bc-send').href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg())});
sh.querySelector('.bc-clear').addEventListener('click',function(){Q=[];save();close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!sh.hidden)close()});
/* הסרגל מופיע רק כשדף הקטלוג פתוח */
var pg=root.closest('.pg');new MutationObserver(function(){if(pg.hidden){fab.hidden=true}else bar()}).observe(pg,{attributes:true,attributeFilter:['hidden']});
render();bar();
})();
