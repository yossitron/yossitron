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

var N=8,deck=[],i=0,score=0,streak=0,best=0,learned=[],hits=0;
function shuffle(a){for(var k=a.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=a[k];a[k]=a[j];a[j]=t}return a}
function buildDeck(){
 var by={sign:[],chat:[],ad:[]};shuffle(R.slice()).forEach(function(r){by[r.t].push(r)});
 var out=[],ord=['sign','chat','ad'];while(out.length<N){var t=ord[out.length%3];if(by[t].length)out.push(by[t].shift());else{var any=by.sign.concat(by.chat,by.ad);if(!any.length)break;out.push(any[0]);by[any[0].t].shift()}}
 return out.map(function(r){var flip=Math.random()<.5;return{r:r,o:flip?[r.o[1],r.o[0]]:r.o,good:flip?1-r.good:r.good}})}

function intro(){
 root.innerHTML='<div class="ab-intro"><img src="img/citi.webp" alt="ציטי, עט נובע עם משקפיים" width="720" height="1024"><div>'+
 '<h2 class="serif" tabindex="-1">יש לך עין של מוכר?</h2><p>שני שלטים, שתי שיחות מכירה או שתי מודעות. אתם בוחרים מה עובד, וציטי מסביר למה. '+N+' סבבים, ניקוד ורצף.</p>'+
 '<ul class="ab-kinds"><li>שלטי חנויות</li><li>שיחות מכירה</li><li>מודעות בעיתון</li></ul>'+
 '<button class="btn p" type="button" id="ab-go">יאללה, מתחילים</button></div></div>';
 document.getElementById('ab-go').onclick=start}
function start(){deck=buildDeck();i=0;score=0;streak=0;best=0;hits=0;learned=[];round(true)}

function signHTML(o){
 var txt=o.big?'<span class="big">'+esc(o.big)+'</span>'+(o.sm?'<span class="sm">'+fmt(o.sm)+'</span>':''):'<span class="busy"><b>'+esc(o.busy)+'</b>'+esc(o.sm)+'</span>';
 return '<div class="sh"><div class="sh-board"><span class="sh-bulbs"></span><div>'+txt+'</div></div><div class="sh-awn"></div><div class="sh-front"><div class="sh-win"></div><div class="sh-door"></div></div><div class="sh-street"></div></div>'}
function chatHTML(o){
 return '<div class="ph3"><div class="ph3-h"><span class="ph3-av" style="background:'+o.c+'">'+esc(o.n[0])+'</span><div><b>'+esc(o.n)+'</b><small>איש מכירות</small></div></div><div class="ph3-log" data-m=\''+esc(JSON.stringify(o.m))+'\'></div></div>'}
function adHTML(o){
 var body=o.small?'<ul class="np-small">'+o.small.map(function(s){return'<li>'+fmt(s)+'</li>'}).join('')+'</ul>':'<p class="np-b">'+fmt(o.b)+'</p>';
 return '<div class="np"><div class="np-mast"><span>העלון השכונתי</span><span>מודעות</span></div><div class="np-box"><h4 class="np-h">'+o.h+'</h4>'+body+'<span class="np-cta">'+fmt(o.cta)+'</span></div></div>'}

function round(first){
 var d=deck[i],r=d.r,L=['א','ב'];
 var opts=d.o.map(function(o,k){
  var inner=r.t==='sign'?signHTML(o):r.t==='chat'?chatHTML(o):adHTML(o);
  return '<div class="ab-opt" data-k="'+k+'"><span class="ab-lbl" aria-hidden="true">'+L[k]+'</span><span class="ab-stamp" aria-hidden="true"></span>'+inner+'<button class="btn ab-pick" type="button">'+L[k]+' עובד יותר</button></div>'}).join('');
 root.innerHTML='<div class="ab-top"><p>סבב <b>'+(i+1)+'</b> מתוך '+deck.length+' · ניקוד <b id="ab-sc">'+score+'</b></p><span class="ab-streak'+(streak>1?' on':'')+'">🔥 רצף '+streak+'</span></div>'+
 '<div class="ab-prog" aria-hidden="true"><i style="width:'+(i/deck.length*100)+'%"></i></div>'+
 '<span class="ab-type">'+TYPES[r.t]+'</span><h2 class="ab-q serif" tabindex="-1">'+esc(r.q)+'</h2><p class="ab-ctx">'+esc(r.ctx)+'</p>'+
 '<div class="ab-stage" id="ab-st">'+opts+'</div><div id="ab-why" aria-live="polite"></div>';
 var st=document.getElementById('ab-st');
 [].forEach.call(st.querySelectorAll('.ab-opt'),function(b){b.onclick=function(){if(!st.classList.contains('done'))pick(+b.dataset.k)};if(fine&&!rm)tilt(b)});
 if(r.t==='chat')[].forEach.call(st.querySelectorAll('.ph3-log'),function(lg){playChat(lg)});
 if(!first)root.querySelector('.ab-q').focus({preventScroll:true});
 root.scrollIntoView({block:'start',behavior:rm?'auto':'smooth'})}

function playChat(lg){
 var m=JSON.parse(lg.dataset.m),k=0;
 function add(){if(k>=m.length||!lg.isConnected)return;var x=m[k++],b=document.createElement('div');b.className='bub '+x[0];b.innerHTML='<small>'+(x[0]==='c'?'לקוח':'מוכר')+'</small>'+fmt(x[1]);lg.appendChild(b);if(!rm)setTimeout(add,650);else add()}
 add()}

function tilt(el){
 el.addEventListener('pointermove',function(e){if(el.parentNode.classList.contains('done'))return;var b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;el.style.setProperty('--ry',(x*16)+'deg');el.style.setProperty('--rx',(-y*12)+'deg')});
 el.addEventListener('pointerleave',function(){el.style.setProperty('--ry','0deg');el.style.setProperty('--rx','0deg')})}

function pick(k){
 var d=deck[i],ok=k===d.good,st=document.getElementById('ab-st'),bs=st.querySelectorAll('.ab-opt');
 st.classList.add('done');
 [].forEach.call(bs,function(b,j){b.querySelector('.ab-pick').disabled=true;b.style.setProperty('--rx','0deg');b.style.setProperty('--ry','0deg');var s=b.querySelector('.ab-stamp');
  if(j===d.good){b.classList.add('win');s.textContent='עובד!';s.classList.add('ok')}
  if(j===k&&!ok){b.classList.add('picked');s.textContent='פחות'}
  b.querySelector('.ab-pick').textContent=j===d.good?'✓ זה עובד':(j===k?'הבחירה שלך':'')});
 if(ok){hits++;streak++;best=Math.max(best,streak);score+=100+(streak>1?(streak-1)*20:0)}else streak=0;
 learned.push(d.r.l);
 var last=i===deck.length-1;
 var w=document.getElementById('ab-why');
 w.innerHTML='<div class="ab-why"><img src="img/citi.webp" alt="ציטי"><div><h3 tabindex="-1">'+(ok?'<span class="ok">נכון!</span> ':'<span class="no">כמעט.</span> ')+esc(d.r.l)+'</h3><p>'+esc(d.r.w)+'</p>'+
 '<button class="btn p" type="button" id="ab-next">'+(last?'לתוצאה':'לסבב הבא')+'</button></div></div>';
 document.getElementById('ab-sc').textContent=score;
 var nx=document.getElementById('ab-next');nx.onclick=function(){if(last)end();else{i++;round(false)}};
 w.querySelector('h3').focus({preventScroll:true});
 w.scrollIntoView({block:'nearest',behavior:rm?'auto':'smooth'})}

function end(){
 var n=deck.length,rank=hits===n?'קופירייטר של ציטי':hits>=n-2?'עין חדה של מוכר':hits>=n/2?'בדרך הנכונה':'כל מומחה התחיל מפה';
 var msg='שלום יוסי, שיחקתי ב"מי מוכר יותר?" באתר וקיבלתי '+hits+' מתוך '+n+'. אשמח שתעזור לי עם המסר של העסק שלי.';
 var uniq=learned.filter(function(x,j){return learned.indexOf(x)===j});
 root.innerHTML='<div class="ab-end"><img src="img/citi.webp" alt="ציטי, עט נובע עם משקפיים"><h2 class="serif" tabindex="-1">סיימת!</h2>'+
 '<div class="ab-score"><b>'+hits+'</b><span>מתוך '+n+' · '+score+' נקודות · רצף שיא '+best+'</span></div><span class="ab-rank">'+rank+'</span>'+
 '<ul class="ab-learn">'+uniq.map(function(x){return'<li><b>✦</b> '+esc(x)+'</li>'}).join('')+'</ul>'+
 '<div class="ab-btns"><button class="btn p" type="button" id="ab-again">עוד סיבוב</button><a class="btn wa" href="'+WA+encodeURIComponent(msg)+'" rel="noopener">שלחו ליוסי את התוצאה</a><a class="btn" href="#pg-quiz">לאבחון העסק</a></div></div>';
 document.getElementById('ab-again').onclick=start;
 root.querySelector('h2').focus({preventScroll:true});
 root.scrollIntoView({block:'start',behavior:rm?'auto':'smooth'})}

intro();
})();
