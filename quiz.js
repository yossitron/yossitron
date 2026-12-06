/* אבחון העסק: שאלון מפורט ומסתעף, ציון נראות בארבעה מדדים, סלוגנים, ערוצי פרסום ותוכנית ל-30 יום.
   הכול רץ בדפדפן, בלי שרת ובלי שליחה של תשובות לשום מקום. */
(function(){
'use strict';
var root=document.getElementById('qz');if(!root)return;
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var WA='https://wa.me/972585671970';

/* ---------- תוכן השאלון ---------- */
var SECTORS=[
 {id:'food',t:'מזון, קייטרינג ואירועים'},{id:'home',t:'שירותי בית, תיקונים ושיפוצים'},{id:'health',t:'בריאות, טיפול וטיפוח'},{id:'edu',t:'חינוך, הדרכה וחוגים'},
 {id:'retail',t:'קמעונאות ומוצרי צריכה'},{id:'pro',t:'שירותים מקצועיים (חשבונאות, משפט, ייעוץ)'},{id:'tech',t:'מחשבים, דפוס, עיצוב ותקשורת'},{id:'other',t:'משהו אחר'}];
function O(arr){return arr.map(function(x,i){return {id:x[0],t:x[1],x:x[2]}})}
var SUB={
 food:O([['cater','קייטרינג ואירועים'],['bake','מאפייה וקונדיטוריה'],['rest','מסעדה או מזנון'],['groc','מכולת ומעדנייה'],['shab','אוכל מוכן לשבת וחג'],['pack','מוצר מזון ארוז']]),
 home:O([['reno','שיפוצים וצבע'],['plum','אינסטלציה וחשמל'],['ac','מיזוג וגז'],['clean','ניקיון ותחזוקה'],['wood','נגרות ומטבחים'],['move','הובלות והתקנות']]),
 health:O([['alt','רפואה משלימה וטיפולים'],['physio','פיזיותרפיה ושיקום'],['psy','ייעוץ ופסיכולוגיה'],['optic','אופטיקה'],['dent','רפואת שיניים'],['beauty','טיפוח וקוסמטיקה']]),
 edu:O([['tutor','שיעורי עזר'],['class','חוגים וקורסים'],['train','הכשרה מקצועית'],['coach','ייעוץ והדרכה'],['kids','פעילות לילדים']]),
 retail:O([['cloth','ביגוד ונעליים'],['judaica','ספרים ודברי קודש'],['elec','אלקטרוניקה'],['gift','מתנות ועיצוב'],['toys','צעצועים ופנאי'],['house','מוצרי בית']]),
 pro:O([['acc','הנהלת חשבונות ומיסים'],['law','משפט'],['biz','ייעוץ עסקי'],['ins','ביטוח ופנסיה'],['estate','נדל״ן ותיווך'],['write','תרגום וכתיבה']]),
 tech:O([['fix','תיקון מחשבים'],['web','בניית אתרים'],['print','דפוס וקידום מכירות'],['photo','צילום ווידאו'],['comm','תקשורת ואבטחה'],['design','עיצוב גרפי']])};
var SPEC={
 food:{k:'spec',q:'איך מזמינים אצלך?',say:'דרך ההזמנה קובעת איפה כדאי להציג את המספר שלך.',o:O([['phone','בטלפון או בוואטסאפ'],['visit','מגיעים לחנות'],['pre','הזמנה מראש לשבת ולחג'],['online','אונליין']])},
 home:{k:'spec',q:'באיזה מצב לקוחות פונים אליך בדרך כלל?',say:'תקלה דחופה ושיפוץ מתוכנן מצריכים מסר אחר.',o:O([['urgent','תקלה דחופה, צריכים מישהו עכשיו'],['plan','עבודה מתוכננת מראש'],['both','שניהם']])},
 health:{k:'spec',q:'איך לקוח בוחר אצל מי להיטפל?',say:'בבריאות סומכים קודם כל על מי שמכירים.',o:O([['rec','המלצה מחבר או משפחה'],['ref','הפניה מרופא או מטפל'],['search','חיפוש לבד'],['fund','דרך קופת חולים או ביטוח']])},
 edu:{k:'spec',q:'מי מחליט על ההרשמה?',say:'מי שמחליט הוא מי שצריך לשמוע אותך.',o:O([['parents','ההורים'],['self','הלומד עצמו'],['inst','מוסד או בית ספר']])},
 retail:{k:'spec',q:'איפה קונים אצלך?',say:'חנות פיזית ושיווק אונליין הם שני עולמות.',o:O([['shop','בחנות פיזית'],['online','אונליין'],['both','בשניהם']])},
 pro:{k:'spec',q:'איך לקוח מגיע להחלטה לבחור בך?',say:'בשירות מקצועי האמון הוא המוצר.',o:O([['ref','הפניה מלקוחות'],['search','חיפוש במנוע חיפוש'],['know','היכרות אישית'],['inst','דרך גוף שני']])},
 tech:{k:'spec',q:'למי השירות שלך מיועד בעיקר?',say:'עסקים ולקוחות פרטיים מחפשים בשני מקומות שונים.',o:O([['private','לקוחות פרטיים'],['biz','עסקים'],['both','שניהם']])}};
var Q=[
 {k:'name',ch:0,type:'text',q:'איך קוראים לעסק שלך?',hint:'השם יופיע בסלוגנים ובכותרת שנכתוב לך.',say:'בוא נתחיל מהשם. כל סיפור טוב מתחיל בשם.',ph:'למשל: מכולת אברהם'},
 {k:'sector',ch:0,type:'one',q:'באיזה תחום העסק פועל?',say:'התחום קובע איפה הלקוחות שלך מחפשים אותך.',o:SECTORS},
 {k:'sub',ch:0,type:'dyn',say:'עכשיו נדייק. ככל שנכיר יותר, ההמלצה תהיה מדויקת יותר.'},
 {k:'spec',ch:0,type:'dyn2',say:'שאלה קצרה שמשנה את סדר העדיפויות.'},
 {k:'stage',ch:0,type:'one',q:'כמה זמן העסק קיים?',say:'עסק חדש ועסק ותיק צריכים מסר שונה.',o:O([['new','פחות משנה'],['young','שנה עד שלוש'],['mid','שלוש עד עשר שנים'],['old','יותר מעשר שנים']])},
 {k:'aud',ch:1,type:'many',q:'מי הלקוחות שלך?',hint:'אפשר לבחור כמה.',say:'מי מקשיב, כך מדברים אליו.',o:O([['local','קהילה מקומית, שכונה או עיר'],['nation','הציבור החרדי בכל הארץ'],['families','משפחות ואנשים פרטיים'],['b2b','עסקים ומוסדות']])},
 {k:'repeat',ch:1,type:'one',q:'כמה פעמים לקוח חוזר אליך?',say:'לקוח חוזר שווה הרבה יותר מלקוח חדש.',o:O([['once','בדרך כלל פעם אחת בלבד'],['some','כל כמה חודשים'],['often','באופן קבוע, כל שבוע או חודש'],['contract','בהסכם או במנוי']])},
 {k:'area',ch:1,type:'one',q:'עד כמה רחוק אתה רוצה להגיע?',say:'מרחק משנה את הערוץ הנכון.',o:O([['hood','השכונה או העיר שלי'],['jlm','ירושלים והסביבה'],['nat','כל הארץ'],['online','אונליין, בלי קשר למקום']])},
 {k:'assets',ch:2,type:'many',q:'מה כבר יש לך מוכן?',hint:'סמן רק מה שבאמת קיים ונראה טוב.',say:'בואו נבדוק את הכלים שכבר בידיים.',o:O([['sign','שלט או חזית ברורים'],['logo','לוגו ועיצוב אחיד'],['card','כרטיס ביקור'],['site','אתר או דף נחיתה'],['google','כרטיס עסק בגוגל'],['price','מחירון או קטלוג'],['photos','תמונות איכותיות של העבודה'],['rec','המלצות מלקוחות'],['none','כמעט כלום מזה',1]])},
 {k:'now',ch:2,type:'many',q:'איך לקוחות מגיעים אליך היום?',hint:'אפשר לבחור כמה.',say:'כנות עוזרת כאן. אף אחד לא שופט.',o:O([['wom','פה לאוזן והמלצות'],['wa','קבוצות וסטטוסים בוואטסאפ'],['print','מודעות בעיתון או בלוח'],['radio','רדיו'],['digital','גוגל, אתר או רשתות'],['none','כמעט אף אחד, אני עוד מתחיל',1]])},
 {k:'proof',ch:2,type:'many',q:'איזו הוכחה יש לך שאתה טוב?',hint:'מה שלקוח יכול לראות או לשמוע, ולא רק אתה אומר.',say:'הוכחה משכנעת יותר מכל סלוגן.',o:O([['rec','לקוחות מרוצים שמוכנים להמליץ'],['ba','תמונות לפני ואחרי'],['years','שנים של ותק'],['guar','אחריות או התחייבות'],['unique','מוצר או שיטה ייחודיים'],['none','אין לי עדיין',1]])},
 {k:'pain',ch:3,type:'one',q:'מה הכי מעכב אותך היום?',say:'כאן נמצא העניין האמיתי.',o:O([['unknown','אף אחד לא יודע שאני קיים'],['nobuy','מכירים אותי, אבל לא פונים או לא קונים'],['ghost','אנשים מתעניינים ואז נעלמים'],['comp','מתחרים גדולים או זולים ממני'],['season','העסק עונתי, יש תקופות ריקות'],['time','אין לי זמן או כוח לפרסם']])},
 {k:'goal',ch:3,type:'one',q:'מה הכי חשוב לך להשיג בחודשים הקרובים?',say:'מטרה אחת ברורה שווה יותר משלוש מעורפלות.',o:O([['leads','יותר פניות ולקוחות'],['brand','שיכירו אותי ויזכרו אותי'],['launch','להשיק עסק או שירות חדש'],['sale','למכור מבצע או עונה'],['hire','לגייס עובדים']])},
 {k:'timing',ch:3,type:'one',q:'מתי הכי חשוב שיפנו אליך?',say:'תזמון נכון חוסך הרבה כסף.',o:O([['all','כל השנה באותה מידה'],['pesach','לפני פסח'],['tishrei','ראש השנה וסוכות'],['winter','חנוכה והחורף'],['summer','בין הזמנים והקיץ'],['wed','עונת החתונות']])},
 {k:'budget',ch:3,type:'one',q:'כמה אפשר להשקיע בפרסום בחודש?',hint:'בערך, בלי התחייבות.',say:'גם עם תקציב קטן עושים דברים גדולים.',o:O([['xs','עד 500 ש״ח'],['s','500 עד 2,000 ש״ח'],['m','2,000 עד 5,000 ש״ח'],['l','מעל 5,000 ש״ח']])},
 {k:'time',ch:3,type:'one',q:'כמה זמן בשבוע אתה יכול להקדיש לפרסום?',say:'תוכנית טובה היא תוכנית שאפשר לבצע.',o:O([['none','כמעט אין לי זמן'],['h1','עד שעה'],['h3','שעה עד שלוש'],['h5','יותר משלוש שעות']])},
 {k:'usp',ch:4,type:'one',q:'מה הכי מייחד אותך?',hint:'בחר את מה שהלקוחות אומרים עליך.',say:'כאן מסתתר הסלוגן שלך.',o:O([['service','שירות אישי ויחס חם'],['price','מחיר הוגן'],['expert','מומחיות ואיכות'],['speed','מהירות וזמינות'],['trust','ותק ואמינות'],['unique','משהו שאין לאף אחד אחר']])},
 {k:'tone',ch:4,type:'one',q:'איך העסק שלך מדבר?',say:'הטון הוא חצי מהמסר.',o:O([['warm','חם ומשפחתי'],['prof','רציני ומקצועי'],['humor','עם חיוך והומור'],['prem','יוקרתי ומדויק']])}
];
var CH=['הכרות','הלקוחות','מה יש לך היום','הכיוון','המסר'];

var A={};var step=-1;

/* ---------- עזרים ---------- */
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function resolve(q){
 if(q.type==='dyn'){if(A.sector==='other')return {k:'sub',ch:0,type:'text',q:'במשפט אחד, מה אתה עושה?',hint:'למשל: מורה לנגינה, מוכר ספרים, מטפל בגינות.',say:q.say,ph:'כתוב כאן'};return {k:'sub',ch:0,type:'one',q:'מה בדיוק אתה עושה?',say:q.say,o:SUB[A.sector]||[]}}
 if(q.type==='dyn2'){var s=SPEC[A.sector];return s?{k:'spec',ch:0,type:'one',q:s.q,say:s.say,o:s.o}:null}
 return q}
function active(){return Q.map(resolve).filter(function(q){return q})}
function optLabel(k,id){var q=active().filter(function(x){return x.k===k})[0];var o=q&&q.o?q.o.filter(function(x){return x.id===id})[0]:null;return o?o.t:''}
function subLabel(){if(A.sector==='other')return A.sub||'';return optLabel('sub',A.sub)}
function nm(){return (A.name&&A.name.trim())||'העסק שלך'}
function has(k,v){var a=A[k];return Array.isArray(a)?a.indexOf(v)>-1:a===v}
function cnt(k,ex){var a=A[k]||[];return a.filter(function(x){return x!==ex}).length}
function focusTitle(){var h=root.querySelector('[data-focus]');if(h){h.setAttribute('tabindex','-1');try{h.focus({preventScroll:true})}catch(e){}}}
function view(node){root.innerHTML='';root.appendChild(node);if(!rm)node.classList.add('qin');focusTitle();var r=root.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)root.scrollIntoView({block:'start',behavior:rm?'auto':'smooth'})}
function say(text){return '<div class="qsay"><img src="img/citi.webp" alt="" width="52" height="52"><p>'+esc(text)+'</p></div>'}

/* ---------- פתיחה ---------- */
function intro(){
 step=-1;A={};
 var d=el('div','qcard qintro');
 d.innerHTML='<img class="qhero" src="img/citi.webp" alt="ציטי, עט נובע עם משקפיים" width="720" height="1024">'+
 '<div><h2 class="serif" data-focus>כמה העסק שלך <span class="gold">נראה מבחוץ?</span></h2>'+
 '<p class="qlead">שאלון מפורט בחמישה פרקים, כחמש דקות. השאלות מסתעפות לפי התחום שלך, כדי שהתוצאה תהיה מדויקת.</p>'+
 '<ul class="qpts"><li>ציון נראות בארבעה מדדים</li><li>סלוגנים וכותרות מותאמים, ורשימת מה חסר לך</li><li>איפה לפרסם, מתי, ובכמה, ותוכנית ל-30 יום</li><li>בלי הרשמה, והתשובות נשארות אצלך בדפדפן</li></ul>'+
 '<button type="button" class="btn p qgo">בואו נתחיל</button></div>';
 d.querySelector('.qgo').addEventListener('click',function(){next()});
 view(d)}

/* ---------- שאלה ---------- */
function ask(i){
 var list=active();if(i>=list.length){think();return}
 step=i;var q=list[i];var d=el('div','qcard');
 var p=Math.round((i/list.length)*100);
 var h='<p class="qchap">פרק '+(q.ch+1)+' מתוך '+CH.length+': '+CH[q.ch]+'</p><div class="qprog" role="progressbar" aria-valuemin="0" aria-valuemax="'+list.length+'" aria-valuenow="'+i+'" aria-label="התקדמות בשאלון"><i style="width:'+p+'%"></i></div><p class="qcount">שאלה '+(i+1)+' מתוך '+list.length+'</p>'+say(q.say)+'<h2 class="serif qh" data-focus>'+esc(q.q)+'</h2>'+(q.hint?'<p class="qhint">'+esc(q.hint)+'</p>':'');
 var body=el('div','qbody');
 if(q.type==='text'){body.innerHTML='<label class="vh" for="qin">'+esc(q.q)+'</label><input id="qin" class="qin-t" type="text" maxlength="60" autocomplete="off" placeholder="'+esc(q.ph||'')+'" value="'+esc(A[q.k]||'')+'">'}
 else{
  var many=q.type==='many',cur=A[q.k];
  var grp=el('div','qopts');grp.setAttribute('role',many?'group':'radiogroup');grp.setAttribute('aria-label',q.q);
  q.o.forEach(function(o){
   var on=many?(cur||[]).indexOf(o.id)>-1:cur===o.id;
   var b=el('button','qo'+(on?' on':''),'<span class="qmark" aria-hidden="true"></span><span>'+esc(o.t)+'</span>');
   b.type='button';b.setAttribute('role',many?'checkbox':'radio');b.setAttribute('aria-checked',on?'true':'false');b.dataset.id=o.id;
   b.addEventListener('click',function(){pick(q,o,b,grp,i)});grp.appendChild(b)});
  body.appendChild(grp)}
 d.innerHTML=h;d.appendChild(body);
 var nav=el('div','qnav');
 var back=el('button','btn qback','חזרה');back.type='button';back.addEventListener('click',function(){i===0?intro():ask(i-1)});
 var nx=el('button','btn p qnext',i===list.length-1?'קבל את התוכנית':'המשך');nx.type='button';
 nx.addEventListener('click',function(){commit(q,d)});nav.appendChild(back);nav.appendChild(nx);d.appendChild(nav);
 var err=el('p','qerr');err.setAttribute('role','alert');d.appendChild(err);
 view(d);
 if(q.type==='text'){d.querySelector('#qin').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();commit(q,d)}})}}
function pick(q,o,b,grp,i){
 if(q.type==='one'){
  if(q.k==='sector'&&A.sector!==o.id){delete A.sub;delete A.spec}
  A[q.k]=o.id;
  Array.prototype.forEach.call(grp.children,function(c){var on=c===b;c.classList.toggle('on',on);c.setAttribute('aria-checked',on?'true':'false')});
  setTimeout(function(){var d=root.querySelector('.qcard');if(d&&step===i)commit(q,d)},rm?0:260);return}
 var arr=(A[q.k]||[]).slice(),was=arr.indexOf(o.id)>-1;
 if(o.x){arr=was?[]:[o.id]}
 else{arr=arr.filter(function(x){var oo=q.o.filter(function(y){return y.id===x})[0];return oo&&!oo.x});if(was)arr=arr.filter(function(x){return x!==o.id});else arr.push(o.id)}
 A[q.k]=arr;
 Array.prototype.forEach.call(grp.children,function(c){var on=arr.indexOf(c.dataset.id)>-1;c.classList.toggle('on',on);c.setAttribute('aria-checked',on?'true':'false')})}
function commit(q,d){
 var err=d.querySelector('.qerr');
 if(q.type==='text'){var v=d.querySelector('#qin').value.trim();if(!v){err.textContent='כתוב תשובה כדי להמשיך.';d.querySelector('#qin').focus();return}A[q.k]=v}
 else if(q.type==='many'){if(!(A[q.k]&&A[q.k].length)){err.textContent='בחר לפחות תשובה אחת.';return}}
 else if(!A[q.k]){err.textContent='בחר תשובה כדי להמשיך.';return}
 next()}
function next(){ask(step+1)}

/* ---------- חישוב ---------- */
function think(){
 var d=el('div','qcard qthink');
 d.innerHTML='<h2 class="serif" data-focus>ציטי עובד על התוכנית של '+esc(nm())+'</h2><div class="qchars" aria-hidden="true"><img src="img/shlomi-sad.webp" alt="" width="120" height="170"><img src="img/modi-sad.webp" alt="" width="120" height="170"><img src="img/miki-sad.webp" alt="" width="120" height="170"></div><p class="qstat" role="status">בודק איפה הלקוחות שלך מחפשים...</p>';
 view(d);
 var msgs=['בודק איפה הלקוחות שלך מחפשים...','בוחן מה כבר יש לך ומה חסר...','מחפש את המילים הנכונות...','בונה תוכנית ל-30 יום...'];var i=0,s=d.querySelector('.qstat');
 var t=setInterval(function(){i++;if(i<msgs.length)s.textContent=msgs[i]},rm?150:800);
 setTimeout(function(){clearInterval(t);result()},rm?400:3300)}

/* ארבעה מדדים, כל אחד 0 עד 100 */
function metrics(){
 var as=A.assets||[],real=as.filter(function(x){return x!=='none'});
 var field=18+(has('assets','sign')?26:0)+(has('assets','card')?14:0)+(has('assets','photos')?16:0)+(has('assets','logo')?14:0)+(has('assets','price')?8:0);
 if(A.area==='online')field=Math.max(field,45);
 var dig=14+(has('assets','google')?28:0)+(has('assets','site')?24:0)+(has('now','digital')?18:0)+(has('now','wa')?12:0)+(has('assets','photos')?6:0);
 var msg=18+(A.usp?14:0)+Math.min(cnt('proof','none'),3)*14+(has('assets','rec')?10:0)+(has('assets','logo')?8:0)+(A.stage==='mid'||A.stage==='old'?8:0);
 if(has('proof','none'))msg=Math.min(msg,45);
 var bud={xs:0,s:8,m:16,l:22}[A.budget]||0,tm={none:0,h1:8,h3:16,h5:22}[A.time]||0;
 var camp=14+cnt('now','none')*8+bud+tm+(has('now','print')?8:0)+(has('now','radio')?8:0);
 if(has('now','none'))camp=Math.min(camp,30);
 function c(v){return Math.max(10,Math.min(95,Math.round(v)))}
 return [{t:'נראות בשטח',v:c(field),why:'שלט, כרטיס, תמונות ועיצוב'},{t:'נוכחות דיגיטלית',v:c(dig),why:'גוגל, אתר ווואטסאפ'},{t:'מסר והוכחות',v:c(msg),why:'ייחוד, המלצות ותשובה ללקוח'},{t:'מערך פרסום',v:c(camp),why:'ערוצים, תקציב וזמן'}]}
function tier(s){return s<40?['העסק שלך עוד מוסתר','יש לך מה להציע, אבל כמעט אף אחד לא יודע. זה בדיוק מה שאפשר לשנות.']:s<60?['יש בסיס, חסר מנוע','חלק מהלקוחות כבר מכירים אותך. כדאי להוסיף ערוץ אחד חזק ולחדד את המסר.']:s<78?['מוכר, ועוד אפשר להגביר','אתה נמצא בכמה מקומות. עכשיו המסר והעקביות יעשו את ההבדל.']:['נראות חזקה, זמן לדייק','יש לך נוכחות. כדאי לחדד את המסר ולמדוד מה באמת מביא פניות.']}

/* ---------- סלוגנים וכותרות ---------- */
function slogans(){
 var n=nm(),tone=A.tone||'warm',usp=A.usp||'service';
 var T={
  service:{warm:'כאן מכירים אותך בשם.',prof:'שירות אישי, תוצאה מקצועית.',humor:'אצלנו הלקוח במרכז, ולא רק על השלט.',prem:'תשומת לב לכל פרט.'},
  price:{warm:'מחיר הוגן, יחס של משפחה.',prof:'ערך מלא, מחיר הוגן.',humor:'הכיס שלך יגיד תודה.',prem:'איכות גבוהה, בלי מחיר מנופח.'},
  expert:{warm:'מי שמבין, גם מסביר.',prof:'מומחיות שאפשר לסמוך עליה.',humor:'אנחנו יודעים מה אנחנו עושים. באמת.',prem:'ידע שמורגש בכל פרט.'},
  speed:{warm:'מהר, וגם בלב.',prof:'מהירות בלי פשרות.',humor:'אל תמצמץ, כבר סיימנו.',prem:'הזמן שלך יקר, ואנחנו יודעים את זה.'},
  trust:{warm:'מכירים אותנו שנים, סומכים עלינו.',prof:'שנים של אמון.',humor:'אצלנו לא מנסים אותך. מכירים אותך.',prem:'מסורת של איכות.'},
  unique:{warm:'מה שאין לאף אחד אחר.',prof:'הבחירה שמבדילה אותך.',humor:'כן, גם אנחנו מופתעים כמה שזה טוב.',prem:'יש רק אחד כזה.'}};
 var S={food:'כל ביס מספר סיפור.',home:'תקלה אצלך, שקט אצלנו.',health:'הטיפול שמגיע לך.',edu:'כאן מתחילים לצמוח.',retail:'מה שחיפשת כבר מחכה לך.',pro:'שקט נפשי, בכתב ובשיחה.',tech:'הפתרון לפני שהבעיה מגיעה.',other:'כדאי שתכיר אותנו.'};
 var P={unknown:'כבר לא סוד.',nobuy:'מה שראית, לא תרצה לפספס.',ghost:'מי שפונה, מקבל תשובה.',comp:'לא הכי גדולים. הכי שלך.',season:'כל השנה, לא רק בעונה.',time:'אתה עסוק בעסק, אנחנו על השאר.'};
 var PR={rec:'מה שאומרים עלינו, אומר הכול.',ba:'תראה את ההבדל במו עיניך.',years:'שנים של ניסיון, לקוחות שחוזרים.',guar:'עם אחריות מלאה, בלי פשרות.',unique:'מוצר שלא תמצא במקום אחר.'};
 var G={leads:'טלפון אחד, וזה מתחיל.',brand:'השם שזוכרים.',launch:'נפתחנו. שווה להכיר.',sale:'המבצע שלא מחכה.',hire:'כאן עובדים בכיף.'};
 var out=[];
 out.push(n+': '+(T[usp]||T.service)[tone]);
 var pr=(A.proof||[]).filter(function(x){return x!=='none'&&PR[x]&&!(x==='years'&&(A.stage==='new'||A.stage==='young'))})[0];
 out.push(n+': '+(pr?PR[pr]:(S[A.sector]||S.other)));
 out.push(n+': '+(P[A.pain]||G[A.goal]||'השם שזוכרים.'));
 out.push(n+'. '+(G[A.goal]||G.brand));
 return out}
function headlines(){
 var n=nm(),sub=subLabel()||'שירות מקצועי';
 var H={leads:'מחפשים '+sub+'? כדאי שנדבר.',brand:'מי שמכיר את '+n+', חוזר.',launch:'חדש בשכונה: '+n+'. בואו להכיר.',sale:'מבצע לזמן מוגבל ב'+n+'. אל תפספסו.',hire:n+' מחפש אנשים טובים. אולי זה אתה?'};
 var urg=A.sector==='home'&&(A.spec==='urgent'||A.spec==='both');
 var a=H[A.goal]||H.brand;var b=urg?'תקלה? '+n+' מגיע מהר. התקשרו עכשיו.':(A.pain==='ghost'?'שאלה אחת, תשובה אחת. '+n+' חוזר אליך מהר.':(A.pain==='comp'?n+': לא הכי גדולים, הכי קשובים.':'שמעתם על '+n+'? כדאי להכיר.'));
 return [a,b]}

/* ---------- ערוצים ---------- */
function channels(){
 var bud={xs:1,s:2,m:3,l:4}[A.budget]||1;
 var local=has('aud','local')||A.area==='hood'||A.area==='jlm',nat=has('aud','nation')||A.area==='nat',onl=A.area==='online',b2b=has('aud','b2b');
 var svc=['home','health','pro','tech'].indexOf(A.sector)>-1,shop=['food','retail'].indexOf(A.sector)>-1;
 var rep=A.repeat==='often'||A.repeat==='contract'||A.repeat==='some';
 var sub=(subLabel()||'שירות').split(' (')[0];
 var C=[
  {id:'sign',img:'shlomi-sad.webp',t:'שלט, חזית וחומרי דפוס',cost:1,
   w:(local?3:0)+(shop?3:0)+(A.area==='hood'?2:0)+(has('assets','sign')?-2:2)-(onl?4:0)+((A.spec==="visit"||(A.sector==="retail"&&(A.spec==="shop"||A.spec==="both")))?3:0),
   why:'לקוחות מקומיים מחליטים לפי מה שהם רואים בדרך. שלט נקי, כרטיס ביקור ומדבקה טובים עושים עבודה כל יום, בלי עלות חודשית.'},
  {id:'print',img:'modi-sad.webp',t:'לוחות מבט ועיתונות קהילתית',cost:2,
   w:(local||nat?3:0)+(has('aud','families')?2:0)+(['sale','brand','launch'].indexOf(A.goal)>-1?2:0)+(has('now','print')?-1:1)-(onl?2:0)+(A.spec==='parents'?3:0)+(A.timing!=='all'?1:0),
   why:'הציבור החרדי קורא עיתונות קהילתית ולוחות מבט ברצינות. מודעה קצרה עם כותרת חזקה נשארת לימים ונקראת בשקט.'},
  {id:'radio',img:'miki-sad.webp',t:'רדיו ותוכן שמע',cost:3,
   w:(nat?3:0)+(A.goal==='brand'||A.goal==='launch'?3:0)+(bud>=3?2:-2)+(A.area==='nat'||A.area==='jlm'?1:0)-(onl?2:0)+(A.stage==='new'?1:0),
   why:'ספוט קצר שנשמע שוב ושוב בונה זיכרון. מתאים כשצריך שהשם יישמע בכל מקום, ולא רק שיראו אותו.'},
  {id:'wa',img:'citi.webp',t:'קבוצות, סטטוסים ושיתופים בוואטסאפ',cost:1,
   w:3+(local?2:0)+(['leads','sale','hire'].indexOf(A.goal)>-1?2:0)+(has('now','wom')?1:0)+(A.spec==='phone'||A.spec==='pre'?3:0)+(A.pain==='ghost'?2:0),
   why:'הערוץ הזול והמהיר ביותר. הודעה אחת טובה, עם תמונה וכפתור שיחה, שעוברת מיד ליד, שווה יותר מעשר מודעות.'},
  {id:'google',img:'citi.webp',t:'גוגל עסק ודף נחיתה',cost:2,
   w:(svc?3:0)+(onl?4:0)+(A.goal==='leads'?2:0)+(has('now','digital')?-1:1)+(b2b?2:0)+(A.spec==='urgent'||A.spec==='search'||A.spec==='online'?3:0)+(has('assets','google')?-2:2),
   why:'מי שמחפש עכשיו "'+sub+'" רוצה למצוא אותך בדקה. כרטיס עסק מסודר ודף אחד ברור מביאים פניות בלי הרבה כסף.'},
  {id:'club',img:'citi.webp',t:'מועדוני הטבות ושיתופי פעולה',cost:1,
   w:(A.goal==='launch'?3:0)+(b2b?3:0)+(local?1:0)+(shop?1:0)+(rep?3:0)+(A.spec==='ref'||A.spec==='rec'||A.spec==='inst'?3:0),
   why:'לקוחות שכבר סומכים על עסק אחר מגיעים אליך בקלות. הטבה משותפת מציבה אותך מול קהל חדש בלי תקציב פרסום גדול.'}
 ];
 C.forEach(function(c){if(c.cost>bud+1)c.w-=3;else if(c.cost>bud)c.w-=1;c.fit=c.cost<=bud});
 C.sort(function(a,b){return b.w-a.w});return C.slice(0,4)}
function split(ch){
 if(A.budget==='xs')return null;
 var base=[40,30,20,10],amt={s:1250,m:3500,l:6500}[A.budget]||1250;
 return ch.map(function(c,i){return {t:c.t,p:base[i]||0,amt:Math.round(amt*(base[i]||0)/100/50)*50}})}

/* ---------- בעיה מרכזית, חסרים, תזמון, תוכנית ---------- */
var PAIN={
 unknown:['אף אחד לא יודע שאתה קיים','זו בעיית חשיפה. לפני כל דבר, צריך שהשם והמסר שלך יופיעו במקומות שבהם הלקוחות כבר נמצאים, שוב ושוב ובאותו עיצוב.'],
 nobuy:['מכירים אותך, אבל לא פונים','זו בעיית מסר, לא חשיפה. כנראה חסרה הצעה ברורה וסיבה לפעול עכשיו: מחיר התחלה, הוכחה והזמנה קצרה לפנות.'],
 ghost:['אנשים מתעניינים ונעלמים','זו בעיית המשך. כדאי לענות מהר, לשלוח הודעה אחת קבועה עם מחיר והצעד הבא, ולחזור למתעניינים אחרי יומיים.'],
 comp:['מתחרים גדולים או זולים','אי אפשר לנצח בגודל או במחיר. כדאי לבחור דבר אחד שרק אתה נותן, ולחזור עליו בכל מודעה.'],
 season:['העסק עונתי','צריך לחלק את השנה: פרסום אינטנסיבי לפני העונה, וקשר קבוע עם לקוחות בתקופה השקטה, כדי שיחזרו.'],
 time:['אין זמן לפרסם','התוכנית צריכה להיות קטנה וקבועה: שני ערוצים בלבד, חומרים מוכנים מראש, וחצי שעה ביום. ואפשר להעביר חלק לאחרים.']};
var MISS={
 sign:['שלט וחזית','שלט קריא, בצבע בולט, עם מספר טלפון אחד.'],logo:['לוגו ועיצוב אחיד','סימן אחד וצבעים קבועים בכל מקום.'],card:['כרטיס ביקור','עם וואטסאפ ולא רק טלפון.'],
 site:['דף נחיתה','עמוד אחד שמסביר מה אתה נותן ואיך פונים.'],google:['כרטיס עסק בגוגל','כתובת, שעות, תמונות וטלפון.'],price:['מחירון או קטלוג','ליד כל שירות, מחיר התחלה.'],
 photos:['תמונות איכותיות','חמש תמונות טובות עדיפות על חמישים רגילות.'],rec:['המלצות','שלוש המלצות קצרות ממי שמכירים.']};
function missing(){
 var ord=A.area==='online'?['google','site','photos','rec','logo','price','card','sign']:(['food','retail'].indexOf(A.sector)>-1||A.area==='hood'?['sign','photos','card','logo','google','rec','price','site']:['google','card','logo','site','rec','photos','price','sign']);
 return ord.filter(function(k){return !has('assets',k)}).slice(0,5)}
var TIM={
 all:'העסק פעיל כל השנה, אז קבע קצב קבוע: הודעה או מודעה אחת בשבוע, בלי הפסקות.',
 pesach:'לפני פסח כדאי להתחיל חמישה עד שישה שבועות מראש, מיד אחרי פורים. עד שבועיים לפני החג, ההזמנות כבר נסגרות.',
 tishrei:'לקראת ראש השנה וסוכות כדאי להתחיל בתחילת אלול, ארבעה עד חמישה שבועות מראש.',
 winter:'לחנוכה ולחורף כדאי להתחיל בראש חודש כסלו, ולהגביר בשבוע האחרון.',
 summer:'לקראת בין הזמנים והקיץ כדאי להתחיל ארבעה שבועות מראש, כשהמשפחות מתכננות.',
 wed:'בעונת החתונות מזמינים מוקדם. כדאי להתחיל שמונה שבועות לפני העונה ולהמשיך לאורכה.'};
var EFF={none:'אין לך זמן, ולכן התחל בערוץ אחד בלבד והכן את החומרים בבת אחת. אפשר להעביר את הכתיבה והעיצוב לאחרים.',h1:'שעה בשבוע מספיקה לערוץ אחד אם החומרים מוכנים מראש.',h3:'שלוש שעות בשבוע מאפשרות שני ערוצים וקצב קבוע.',h5:'יש לך זמן לשלושה ערוצים. כדאי לתכנן יומן שבועי ולמדוד תוצאות.'};
function plan(ch,miss){
 var top=ch[0].t,second=(ch[1]||ch[0]).t,m0=miss[0]?MISS[miss[0]][0]:'המסר',n=nm();
 return [
  ['שבוע 1','מסר ועיצוב','בחר סלוגן אחד מהרשימה, וסגור '+m0+'. כתוב משפט אחד שמסביר מה '+n+' נותן ללקוח.'],
  ['שבוע 2','ערוץ ראשון','התחל ב'+top+'. שמור לעצמך מקום לרשום כל פנייה ומאיפה הגיעה.'],
  ['שבוע 3','מדידה ושיפור','בדוק כמה פניות הגיעו. שנה כותרת אחת וראה אם משהו זז.'],
  ['שבוע 4','ערוץ שני והמשך','הוסף את '+second+'. הכן הודעה קבועה למתעניינים ואל תיתן להם להיעלם.']]}

/* ---------- תצוגת תוצאה ---------- */
function services(){
 var SV={brand:['מיתוג עסקי','שם, לוגו, צבעים ומסר אחד',2500,'#pg-store'],copy:['סלוגן ומסרים','מילים שמבדלות ומוכרות',490,'#pg-store'],land:['דף נחיתה','עמוד אחד שמביא פניות',900,'#pg-store'],site:['בניית אתר','אתר שמציג ומביא לקוחות',3500,'#pg-store'],video:['סרטון תדמית','העסק שלך, על המסך',1500,'#pg-store'],consult:['פגישת ייעוץ','מסירים חסמים, יוצאים עם תוכנית',350,'#pg-store'],sales:['סדנת מכירות','הופכים מתעניינים לקונים',1800,'#pg-store'],content:['תוכן חודשי','פוסטים וכותרות, בלי לחשוב',1200,'#pg-store'],radio:['פרסומת רדיו','30 שניות שכל העיר שומעת',650,'#pg-store'],products:['מוצרי מיתוג','הלוגו שלך על כוסות, שקיות וכרטיסים',0,'#pg-brand']};
 var sc={},why={};function add(k,n,w){sc[k]=(sc[k]||0)+n;if(w)(why[k]=why[k]||[]).push([n,w])}
 var pn=PAIN[A.pain],pw=pn?pn[0]:'',P={unknown:{brand:3,video:3,content:2,products:2,radio:1},nobuy:{copy:3,land:3,sales:2},ghost:{sales:4,consult:2,land:1},comp:{brand:3,copy:3,consult:2},season:{content:3,products:2,radio:2},time:{content:4,consult:2,video:1}}[A.pain]||{};
 Object.keys(P).forEach(function(k){add(k,P[k]+.5,pw)});
 var G={leads:{land:2,sales:2,site:1},brand:{brand:2,products:2,video:1},launch:{brand:2,site:2,video:2,copy:1},sale:{copy:2,radio:2,land:1},hire:{video:2,content:1}}[A.goal]||{},gw=A.goal?'המטרה: '+optLabel('goal',A.goal):'';
 Object.keys(G).forEach(function(k){add(k,G[k],gw)});
 var MS={logo:{brand:2},site:{site:2,land:1},card:{products:2},sign:{products:1,copy:1},photos:{video:1},price:{land:1}};
 missing().forEach(function(m){var o=MS[m]||{};Object.keys(o).forEach(function(k){add(k,o[k],'חסר לך: '+MISS[m][0])})});
 if(!A.usp)add('copy',2,'עוד אין מסר שמבדל אותך');
 if(A.budget==='xs')add('consult',1,'מתחילים בקטן, עם תוכנית ברורה');
 var ks=Object.keys(sc).sort(function(a,b){return sc[b]-sc[a]});if(!ks.length)ks=['consult','brand','copy'];
 var used={};return ks.slice(0,4).map(function(k){var v=SV[k],r=(why[k]||[]).sort(function(a,b){return b[0]-a[0]}).filter(function(x){return !used[x[1]]})[0],w=r?r[1]:'';if(w)used[w]=1;return {t:v[0],d:v[1],p:v[2],h:v[3],w:w}})}
function result(){
 var M=metrics(),sc=Math.round(M.reduce(function(a,b){return a+b.v},0)/M.length),ti=tier(sc),sl=slogans(),hd=headlines(),ch=channels(),sp=split(ch),miss=missing(),pl=plan(ch,miss);
 var d=el('div','qres'),circ=2*Math.PI*52;
 var h='<div class="qcard qscore"><div class="qring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="qr0"/><circle cx="60" cy="60" r="52" class="qr1" stroke-dasharray="'+circ.toFixed(1)+'" stroke-dashoffset="'+circ.toFixed(1)+'" data-v="'+(circ*(1-sc/100)).toFixed(1)+'"/></svg><b class="qnum">0</b></div>'+
 '<div><p class="qk">הציון של '+esc(nm())+'</p><h2 class="serif" data-focus>'+esc(ti[0])+'</h2><p class="qlead">'+esc(ti[1])+'</p></div>'+(sc>=60?'<img class="qciti" src="img/citi-yay.webp" alt="ציטי קופץ משמחה" width="269" height="420">':'<img class="qciti" src="img/citi-oops.webp" alt="ציטי טופח על המצח" width="182" height="420">')+'</div>';
 h+='<div class="qcard"><h3 class="serif">ארבעת המדדים</h3><ul class="qmet">'+M.map(function(m){return '<li><div><b>'+esc(m.t)+'</b><span>'+esc(m.why)+'</span></div><i style="--w:'+m.v+'%"></i><em>'+m.v+'</em></li>'}).join('')+'</ul><p class="qnote">הציון הוא הערכה לפי התשובות שלך, ולא מדידה אמיתית של העסק.</p></div>';
 var pn=PAIN[A.pain];
 if(pn)h+='<div class="qcard qpain"><p class="qk">מה הכי מעכב אותך</p><h3 class="serif">'+esc(pn[0])+'</h3><p class="qlead">'+esc(pn[1])+'</p></div>';
 h+='<div class="qcard"><h3 class="serif">סלוגנים לטיוטה</h3><p class="qhint">נקודות פתיחה לפי מה שסיפרת. אפשר לחדד אותם יחד עם יוסי.</p><ul class="qsl">'+sl.map(function(x,i){return '<li><span>'+esc(x)+'</span><button type="button" class="qcp" data-t="'+esc(x)+'" aria-label="העתק סלוגן '+(i+1)+'">העתק</button></li>'}).join('')+'</ul>'+
 '<h3 class="serif" style="margin-top:22px">כותרות למודעה</h3><ul class="qsl">'+hd.map(function(x,i){return '<li><span>'+esc(x)+'</span><button type="button" class="qcp" data-t="'+esc(x)+'" aria-label="העתק כותרת '+(i+1)+'">העתק</button></li>'}).join('')+'</ul></div>';
 if(miss.length)h+='<div class="qcard"><h3 class="serif">מה חסר לך, לפי סדר חשיבות</h3><p class="qhint">כל אחד מהם עולה לא הרבה, ומעלה את האמון.</p><ul class="qchk">'+miss.map(function(k){return '<li><b>'+esc(MISS[k][0])+'</b><span>'+esc(MISS[k][1])+'</span></li>'}).join('')+'</ul></div>';
 h+='<div class="qcard"><h3 class="serif">איפה כדאי לך לפרסם</h3><p class="qhint">לפי התחום, הקהל, המטרה והתקציב שבחרת. הראשון בעדיפות הכי גבוהה.</p><ol class="qch">'+ch.map(function(c,i){return '<li><img src="img/'+c.img+'" alt="" width="84" height="120" loading="lazy"><div><b>'+(i+1)+'. '+esc(c.t)+'</b><span class="qtag '+(c.fit?'ok':'up')+'">'+(c.fit?'מתאים לתקציב':'דורש תקציב גבוה יותר')+'</span><p>'+esc(c.why)+'</p></div></li>'}).join('')+'</ol>';
 if(sp)h+='<h4 class="qsp">חלוקה מוצעת של התקציב</h4><ul class="qbud">'+sp.map(function(x){return '<li><span>'+esc(x.t)+'</span><i style="--w:'+x.p+'%"></i><b>'+x.p+'% · כ-'+x.amt.toLocaleString('he-IL')+' ש״ח</b></li>'}).join('')+'</ul>';
 else h+='<p class="qnote">בתקציב קטן כדאי להתחיל בערוצים הזולים ברשימה, ולהשקיע קודם במסר ובעיצוב.</p>';
 h+='</div>';
 h+='<div class="qcard"><h3 class="serif">מתי ואיך</h3><ul class="qchk"><li><b>תזמון</b><span>'+esc(TIM[A.timing]||TIM.all)+'</span></li><li><b>הזמן שלך</b><span>'+esc(EFF[A.time]||EFF.h1)+'</span></li>'+(A.repeat==='once'?'<li><b>לקוחות חוזרים</b><span>הלקוחות שלך קונים פעם אחת. כדאי לבקש המלצה ולשלוח הצעה לחידוש כדי שיחזרו.</span></li>':'<li><b>לקוחות חוזרים</b><span>יש לך לקוחות שחוזרים. הטבה קטנה או מועדון לקוחות יחזקו את זה.</span></li>')+'</ul></div>';
 h+='<div class="qcard"><h3 class="serif">תוכנית ל-30 יום</h3><ol class="qwk">'+pl.map(function(x){return '<li><b>'+esc(x[0])+'</b><div><strong>'+esc(x[1])+'</strong><p>'+esc(x[2])+'</p></div></li>'}).join('')+'</ol></div>';
 var sv=services();h+='<div class="qcard qsv"><p class="qk">השירותים שלנו, בשבילך</p><h3 class="serif">מה העסק שלך צריך, לפי הסדר</h3><ol class="qsvl">'+sv.map(function(x,i){return '<li><a href="'+x.h+'"><b>'+(i+1)+'</b><div><strong>'+esc(x.t)+'</strong><span>'+esc(x.d)+'</span>'+(x.w?'<em>'+esc(x.w)+'</em>':'')+'</div><i>'+(x.p?'החל מ־'+x.p.toLocaleString('he-IL')+' ₪':'לקטלוג')+' ←</i></a></li>'}).join('')+'</ol><a class="btn p" href="#pg-store">לכל השירותים והמחירים</a></div>';
 h+='<div class="qcard qcta"><h3 class="serif">רוצה שנעשה את זה ביחד?</h3><p class="qlead">שלח ליוסי את התוכנית. הוא יחזור אליך עם סלוגן מלוטש ותוכנית פרסום מפורטת.</p><div class="qbtns"><a class="btn wa" id="qwa" href="'+WA+'" rel="noopener">שלח ליוסי בוואטסאפ</a><button type="button" class="btn" id="qcpall">העתק את התוכנית</button><button type="button" class="btn" id="qre">התחל מחדש</button></div></div>';
 d.innerHTML=h;view(d);
 var ring=d.querySelector('.qr1'),num=d.querySelector('.qnum');
 if(rm){ring.setAttribute('stroke-dashoffset',ring.dataset.v);num.textContent=sc}
 else{requestAnimationFrame(function(){ring.style.transition='stroke-dashoffset 1.6s cubic-bezier(.2,.7,.2,1)';ring.setAttribute('stroke-dashoffset',ring.dataset.v)});
  var t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/1600);num.textContent=Math.round(sc*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}
 var sum='שלום יוסי, מילאתי את האבחון באתר.\nעסק: '+nm()+'\nתחום: '+(subLabel()||optLabel('sector',A.sector))+'\nמטרה: '+optLabel('goal',A.goal)+'\nמה מעכב: '+(PAIN[A.pain]?PAIN[A.pain][0]:'')+'\nתקציב: '+optLabel('budget',A.budget)+'\nציון נראות: '+sc+'\nסלוגן שאהבתי: '+sl[0]+'\nערוץ ראשון שהומלץ: '+ch[0].t+'\nהשירות הראשון שהומלץ: '+sv[0].t+'\nאשמח לשמוע ממך.';
 d.querySelector('#qwa').href=WA+'?text='+encodeURIComponent(sum);
 function copy(txt,btn){function ok(){var o=btn.textContent;btn.textContent='הועתק';setTimeout(function(){btn.textContent=o},1600)}
  try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok,function(){fb(txt,ok)});return}}catch(e){}fb(txt,ok)}
 function fb(txt,ok){try{var x=document.createElement('textarea');x.value=txt;x.setAttribute('readonly','');x.style.cssText='position:fixed;opacity:0;top:0';document.body.appendChild(x);x.select();var r=document.execCommand('copy');x.remove();if(r)ok()}catch(e){}}
 Array.prototype.forEach.call(d.querySelectorAll('.qcp'),function(b){b.addEventListener('click',function(){copy(b.dataset.t,b)})});
 d.querySelector('#qcpall').addEventListener('click',function(e){copy(sum,e.currentTarget)});
 d.querySelector('#qre').addEventListener('click',function(){intro()})}

intro();
})();
