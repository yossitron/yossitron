/* משחק: מי מוכר יותר? שני שלטים, שתי שיחות או שתי מודעות, ובוחרים מה עובד. הכול בדפדפן. */
(function(){
'use strict';
var root=document.getElementById('ab');if(!root)return;
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var fine=matchMedia('(pointer:fine)').matches;
var WA='https://wa.me/972585671970?text=';
var TYPES={sign:'שלט חנות',chat:'שיחת מכירה',ad:'מודעה בעיתון'};
function fmt(s){return esc(s).replace(/\d[\d־-]*\d/g,function(m){return /[־-]/.test(m)?'<bdi dir="ltr">'+m.replace(/־/g,'-')+'</bdi>':m})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* כל סבב: שתי אפשרויות. good = האינדקס של האפשרות שעובדת יותר. */
var R=[
 {t:'sign',q:'איזה שלט יכניס יותר אנשים למאפייה?',ctx:'אנשים עוברים ברחוב ברגל. יש להם שנייה וחצי להסתכל למעלה.',
  o:[{busy:'מאפיית הכפר',sm:'מאפים טריים, לחמים, עוגות, עוגיות, בורקסים, פיתות, לחמניות, מגשי אירוח והזמנות לאירועים. כשר למהדרין. פתוח א׳ עד ה׳ 6:00 עד 20:00, שישי עד שעתיים לפני שבת'},{big:'לחם חם.',sm:'כל בוקר מ־6:00'}],good:1,
  w:'שלט נקרא בשנייה וחצי. רשימה של עשרים מוצרים אף אחד לא קורא, אבל "לחם חם" מרגישים כבר מהמדרכה. את שאר הפרטים הלקוח יגלה בפנים.',l:'שלט: מסר אחד, שנקרא בשנייה.'},
 {t:'sign',q:'נתקעת מחוץ לבית. לאיזה מנעולן תתקשר?',ctx:'השלט תלוי מעל חנות קטנה ליד תחנת האוטובוס.',
  o:[{busy:'מנעולנות י. כהן',sm:'שירותי מנעולנות מקצועיים ואמינים. ניסיון של 25 שנה בתחום. מחירים הוגנים ויחס אישי לכל לקוח.'},{big:'ננעלת בחוץ?',sm:'מגיעים תוך 20 דקות · 058־000־0000'}],good:1,
  w:'מי שעומד מול דלת נעולה לא מחפש "ניסיון של 25 שנה". הוא מחפש מישהו שיגיע עכשיו. השלט השני מדבר על הבעיה שלו ונותן לו מספר שאפשר לחייג מיד.',l:'מדברים על הבעיה של הלקוח, לא על העסק.'},
 {t:'sign',q:'איזו חנות בגדים תמשוך את ההורים הנכונים?',ctx:'חנות חדשה בשכונה, ליד בית ספר ובית כנסת.',
  o:[{big:'אופנה לכל המשפחה',sm:'מבחר ענק במחירים נוחים'},{big:'בגדי שבת לילדים',sm:'מידות 2 עד 14 · מגהצים לכם במקום'}],good:1,
  w:'"לכל המשפחה" נשמע כמו כל חנות. "בגדי שבת לילדים" עוצר בדיוק את ההורה שמחפש את זה עכשיו, והגיהוץ במקום הוא משהו שאף שכן לא מציע.',l:'ספציפי מנצח כללי.'},
 {t:'chat',q:'איזה מוכר ימכור את המזרן?',ctx:'לקוח נכנס לחנות מזרנים.',
  o:[{n:'אבי',c:'#FFC846',m:[['c','שלום, אני מחפש מזרן.'],['s','יש לנו 40 דגמים! קפיצים, ויסקו, לטקס, היברידי. עכשיו מבצע 1+1 ו־12 תשלומים בלי ריבית.'],['c','אה... וואו. אני אסתובב קצת.']]},
     {n:'בני',c:'#9FD8FF',m:[['c','שלום, אני מחפש מזרן.'],['s','בשמחה. על איזה צד אתה ישן בדרך כלל?'],['c','על הצד. ולפעמים כואב לי הגב בבוקר.'],['s','אז תשכב רגע על זה. הוא רך בכתפיים ותומך בגב. איך זה מרגיש?']]}],good:1,
  w:'אבי שפך על הלקוח את כל המלאי, והלקוח ברח. בני שאל שאלה אחת, הקשיב, והציע מזרן אחד שמתאים לבעיה שהלקוח עצמו סיפר עליה.',l:'קודם שואלים, אחר כך ממליצים.'},
 {t:'chat',q:'"זה יקר לי." מי עונה נכון?',ctx:'הלקוחה כמעט סגרה על מכונת כביסה.',
  o:[{n:'דודי',c:'#FFC846',m:[['c','זה יקר לי.'],['s','בסדר, אני מוריד לך 20%. רק אל תספרי לאף אחד 😉'],['c','רגע, אז כמה זה באמת שווה?']]},
     {n:'רחלי',c:'#F7A8C8',m:[['c','זה יקר לי.'],['s','אני מבינה. יקר לעומת מה?'],['c','לעומת הדגם הפשוט.'],['s','זה עובד שקט וחוסך מים, ובא עם אחריות לחמש שנים. יוצא בערך 2 ש״ח ליום. רוצה שאשים אותם זה ליד זה?']]}],good:1,
  w:'הנחה מיידית אומרת ללקוחה שהמחיר היה מנופח, והיא מתחילה לחשוד. רחלי לא נבהלה: היא שאלה למה, ואז הראתה מה הלקוחה מקבלת על הכסף.',l:'על "יקר" עונים בערך, לא בהנחה.'},
 {t:'chat',q:'"אני צריך לחשוב על זה." מי ימשיך את המכירה?',ctx:'לקוח בא לשמוע על סלוגן לעסק שלו.',
  o:[{n:'שמעון',c:'#FFC846',m:[['c','נשמע טוב, אני צריך לחשוב על זה.'],['s','בטח, תחשוב. יום טוב!']]},
     {n:'יעל',c:'#B7E4A8',m:[['c','נשמע טוב, אני צריך לחשוב על זה.'],['s','בטח. מה הדבר העיקרי שאתה רוצה לבדוק?'],['c','בעיקר את התקציב.'],['s','אשלח לך עכשיו בוואטסאפ שתי חבילות עם מחיר. אפשר לדבר ביום חמישי בעשר?']]}],good:1,
  w:'"אני צריך לחשוב" הוא בדרך כלל ספק אחד שלא נאמר. יעל גילתה מה הוא, ונתנה צעד הבא ברור עם יום ושעה. שמעון פשוט שחרר אותו לנצח.',l:'כל שיחה נגמרת בצעד הבא, עם תאריך.'},
 {t:'chat',q:'הלקוח קנה מכונת קפה. מי מוכר לו עוד משהו?',ctx:'הקופה, רגע לפני התשלום.',
  o:[{n:'מוטי',c:'#FFC846',m:[['s','רוצה גם כוסות? מסנן? אחריות מורחבת? מחזיק קפסולות? מנקה אבנית? יש גם מקציף חלב!'],['c','לא תודה, רק את המכונה.']]},
     {n:'נועה',c:'#F7A8C8',m:[['s','רוב מי שלוקח את המכונה הזאת לוקח גם את פולי הבית שלנו. להוסיף שקית?'],['c','האמת, למה לא.']]}],good:1,
  w:'שש הצעות בבת אחת מרגישות כמו לחץ, והתשובה הקלה היא "לא" לכולן. נועה הציעה דבר אחד שמתאים, ונתנה סיבה: "רוב מי שלוקח".',l:'הצעה נוספת אחת, ממוקדת.'},
 {t:'ad',q:'איזו מודעה תביא יותר טלפונים לקליניקה?',ctx:'מודעה בעלון השבועי של השכונה.',
  o:[{h:'פיזיותרפיה מתקדמת',b:'שיטות טיפול חדשניות, צוות מקצועי ומנוסה, ציוד חדיש. קליניקה מאובזרת במיקום מרכזי.',cta:'לפרטים: 02־000־0000'},
     {h:'כואב לך הגב <span class="np-mark">כבר בבוקר?</span>',b:'רוב המטופלים שלנו מרגישים הבדל כבר אחרי שלושה טיפולים. הטיפול הראשון כולל אבחון מלא.',cta:'תורים השבוע: 02־000־0000'}],good:1,
  w:'"מתקדמת" ו"חדשנית" כותבות כל הקליניקות. השאלה "כואב לך הגב?" גורמת לקורא שכואב לו לעצור ולהגיד "זה אני", וההמשך נותן לו סיבה להתקשר השבוע.',l:'כותרת שמדברת אל הקורא, בגוף שני.'},
 {t:'ad',q:'בעיתון, דווקא כאן: איזו מודעה תמלא את הקורס?',ctx:'קורס ערב לבישול, 8 מפגשים. הקוראים יושבים בבית עם העלון.',
  o:[{h:'קורס בישול',b:'נרשמים עכשיו!',cta:'02־000־0000'},
     {h:'8 ערבים, <span class="np-mark">8 ארוחות שבת</span>',small:['כל ערב מבשלים מנה שלמה, ולוקחים אותה הביתה','ימי שני, 19:30, במרכז הקהילתי','קבוצה של 12 משתתפים בלבד','880 ש״ח לכל הקורס, כולל חומרי גלם'],cta:'שריון מקום: 02־000־0000'}],good:1,
  w:'בשלט אין זמן לקרוא, אבל מי שקורא עלון בבית כבר עצר. כדי להירשם לקורס הוא צריך לדעת מתי, איפה, כמה ומה יוצא לו מזה. כאן דווקא הפרטים מוכרים.',l:'אורך לפי המקום: שלט קצר, מודעה לקורא מתעניין יכולה לפרט.'},
 {t:'ad',q:'איזו מודעה תגרום ליותר אנשים לפנות?',ctx:'מודעה של חברת מזגנים, אותו מחיר ואותו מבצע.',
  o:[{h:'מבצע מזגנים!',b:'המחירים הכי טובים בעיר. התקנה מקצועית ושירות אמין.',cta:'לפרטים נוספים'},
     {h:'מזגן שקט, <span class="np-mark">מותקן תוך 48 שעות</span>',b:'כולל פירוק הישן ופינוי. שלחו "מזגן" לוואטסאפ וקבלו מחירון תוך דקה.',cta:'וואטסאפ: 058־000־0000'}],good:1,
  w:'"לפרטים נוספים" לא אומר לקורא מה לעשות. המודעה השנייה נותנת הבטחה שאפשר למדוד ופעולה אחת ברורה: לשלוח מילה אחת בוואטסאפ.',l:'הנעה לפעולה אחת ומדויקת.'},
 {t:'ad',q:'איזו המלצה תשכנע יותר?',ctx:'שתי מודעות של אותו אינסטלטור.',
  o:[{h:'הלקוחות שלנו מרוצים!',b:'שירות ברמה הגבוהה ביותר. שביעות רצון של 100%.',cta:'02־000־0000'},
     {h:'״הגיעו תוך שעה וסידרו את הדוד לפני שבת״',b:'רחל לוי, בית שמש',cta:'אינסטלציה ש. אוחיון · 02־000־0000'}],good:1,
  w:'"מרוצים" ו"100%" נשמע כמו פרסומת, כי זה פרסומת. ציטוט עם שם, מקום ופרט קטן ("לפני שבת") נשמע כמו אדם אמיתי, ולאנשים אמיתיים מאמינים.',l:'המלצה עם שם ופרט אחד מדויק.'},
 {t:'sign',q:'איזה שלט יזכרו אחרי הנסיעה?',ctx:'שלט ענק ליד צומת. נהגים חולפים בו במהירות.',
  o:[{big:'קפה. 2 דק׳ מכאן.',sm:'פנייה ראשונה ימינה ←'},{busy:'בית קפה ומסעדה חלבית ״הגבעה״',sm:'ארוחות בוקר, סלטים, פסטות, טוסטים, מאפים, קינוחים, משקאות חמים וקרים, מקום ישיבה נוח, חניה, אירועים קטנים, משלוחים'}],good:0,
  w:'נהג קורא בערך שבע מילים. השלט הראשון אומר מה יש, כמה זה קרוב ואיך מגיעים, בפחות מזה. את השני אי אפשר לקרוא בלי לעצור את האוטו.',l:'עד שבע מילים לשלט דרכים.'}
];

/* הדמויות של האתר מארחות כל סוג סבב */
var HOST={sign:{n:'ר׳ משה',img:'shlomi',say:'השלט שלי צריך עזרה. איזה מהשניים?'},chat:{n:'מיקי',img:'miki',say:'הקשיבו לשתי השיחות. מי מוכר?'},ad:{n:'מודי',img:'modi',say:'שתי מודעות בעמוד שלי. איזו תעבוד?'}};
var N=8,deck=[],i=0,score=0,streak=0,best=0,learned=[],hits=0,stat={},busy=false;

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
 var out=[],ord=shuffle(['sign','chat','ad']);while(out.length<N){var t=ord[out.length%3];if(by[t].length)out.push(by[t].shift());else{var any=by.sign.concat(by.chat,by.ad);if(!any.length)break;out.push(any[0]);by[any[0].t].shift()}}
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
 return '<div class="sh"><div class="sh-board"><span class="sh-bulbs"></span><div>'+txt+'</div></div><div class="sh-awn"></div><div class="sh-front"><div class="sh-win"></div><div class="sh-door"></div></div><div class="sh-street"></div></div>'}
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
  return '<div class="ab-opt" data-k="'+k+'"><span class="ab-lbl" aria-hidden="true">'+L[k]+'</span><span class="ab-stamp" aria-hidden="true"></span>'+inner+'<button class="btn ab-pick" type="button">בחירה '+L[k]+'</button></div>'}).join('');
 root.innerHTML='<div class="ab-top"><div class="ab-score-pill">ניקוד <b id="ab-sc">'+score+'</b></div>'+dots()+'<span class="ab-streak'+(streak>1?' on':'')+'">🔥 '+streak+'</span></div>'+
 '<div class="ab-host"><img src="img/'+h.img+'-sad.webp" alt="'+h.n+'" width="720" height="1024"><div class="ab-say"><small>'+h.n+' · '+TYPES[r.t]+' · סבב '+(i+1)+'/'+deck.length+'</small><h2 class="ab-q serif" tabindex="-1">'+esc(r.q)+'</h2><p>'+esc(r.ctx)+'</p></div></div>'+
 '<div class="ab-stage" id="ab-st">'+opts+'</div><div id="ab-why" aria-live="polite"></div>';
 var st=document.getElementById('ab-st');
 [].forEach.call(st.querySelectorAll('.ab-opt'),function(b){b.onclick=function(){if(!busy)pick(+b.dataset.k)};if(fine&&!rm)tilt(b)});
 if(r.t==='chat')[].forEach.call(st.querySelectorAll('.ph3-log'),function(lg){playChat(lg)});
 if(!first)root.querySelector('.ab-q').focus({preventScroll:true});
 root.scrollIntoView({block:'start',behavior:rm?'auto':'smooth'})}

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
 w.innerHTML='<div class="ab-why '+(ok?'good':'bad')+'"><img src="img/citi.webp" alt="ציטי"><div><p class="ab-verdict">'+(ok?'נכון! ציטי מסביר:':'כמעט. ציטי מסביר:')+'</p><h3>'+esc(d.r.l)+'</h3><p>'+esc(d.r.w)+'</p>'+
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
