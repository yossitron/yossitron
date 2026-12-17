window.CITI_APP=/[?&]app=1/.test(location.search);
// גודל תצוגה (קטן/בינוני/גדול), נשמר במכשיר
function ZS(z,save){var v={s:.88,m:1,l:1.15}[z]||1;document.documentElement.style.zoom=v===1?'':v;if(save)try{localStorage.setItem('citi-zoom',z)}catch(e){}[].forEach.call(document.querySelectorAll('[data-z]'),function(b){b.setAttribute('aria-pressed',b.dataset.z===(z||'m')?'true':'false')})}
try{ZS(localStorage.getItem('citi-zoom')||'m')}catch(e){}
(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
function toast(t){var e=$('#toast');e.textContent=t;e.classList.add('on');setTimeout(function(){e.classList.remove('on')},1800)}
var root=document.documentElement;
try{var th=localStorage.getItem('th');if(th)root.setAttribute('data-theme',th)}catch(e){}
$('#theme').onclick=function(){var d=root.getAttribute('data-theme')==='dark'||(!root.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme:dark)').matches);var n=d?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('th',n)}catch(e){}};
$('#burger').onclick=function(){var o=$('#links').classList.toggle('open');this.setAttribute('aria-expanded',o)};
$$('#links a').forEach(function(a){a.onclick=function(){$('#links').classList.remove('open')}});
var words=['סלוגנים','כותרות','תוכן שיווקי','טקסטים לרדיו','מודעות','מסרים שנוגעים'],wi=0;
$('#mq').innerHTML=(words.concat(['קריאייטיב','פרינט','דיגיטל','רדיו']).map(function(w){return w+'<span></span>'}).join('')).repeat(2);
window.addEventListener('scroll',function(){var h=root.scrollHeight-innerHeight;$('#bar').style.width=(h>0?scrollY/h*100:0)+'%';$('#up').classList.toggle('on',scrollY>500)},{passive:true});
$('#up').onclick=function(){scrollTo({top:0,behavior:'smooth'})};
$$('.tab').forEach(function(b){b.onclick=function(){$$('.tab').forEach(function(x){x.setAttribute('aria-pressed',x===b)});$$('.svc').forEach(function(c){c.hidden=!(b.dataset.f==='all'||c.dataset.c===b.dataset.f)})}});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;io.unobserve(t);
 if(t.dataset.n){var n=+t.dataset.n,s=t.dataset.s||'',i=0,iv=setInterval(function(){i++;t.textContent=Math.round(n*i/30)+s;if(i>=30)clearInterval(iv)},35)}
 if(t.dataset.w)t.style.width=t.dataset.w+'%'})},{threshold:.4});
$$('[data-n],[data-w]').forEach(function(x){io.observe(x)});
var CATS=[
{k:'realestate',l:'נדל״ן ותיווך',re:/נדל|דירה|נכסים|תיווך|השכרה|קרקע/,s:{
 fun:['{x}: מוצאים לכם בית, בלי לחפש עד הזקנה.','נכס טוב לא מחכה. גם אנחנו לא.'],
 lux:['{x}. נכס טוב הוא התחלה של חיים טובים.','כתובת שמספרת עליכם.'],
 warm:['{x}: בית זו תחושה, ואנחנו מוצאים אותה.','ליווי אישי עד המפתח ביד.'],
 bold:['{x}. מוכרים מהר, קונים נכון.','דירה, מחיר, עסקה. בלי עיכובים.']}},
{k:'auto',l:'רכב ומוסכים',re:/מוסך|רכב|צמיג|טסט|מכונאי|פחחות|אוטו/,s:{
 fun:['שומעים רעש מוזר במנוע? {x} יודעים מה הוא אומר.','בלמים שעוצרים בזמן. מוסך שלא עוצר לרגע.'],
 lux:['{x}. הנסיעה מתחילה בטיפול נכון.','הדיוק שהרכב שלכם ראוי לו.'],
 warm:['{x}: כאן מכירים אתכם, ואת הרכב.','נוסעים בראש שקט.'],
 bold:['תקלה בבוקר, רכב בכביש אחר הצהריים.','{x}. מתקנים נכון, בפעם הראשונה.']}},
{k:'clean',l:'ניקיון',re:/ניקיון|ניקוי|מנקה|חיטוי|כביסה|ניקי/,s:{
 fun:['אבק? לא אצלנו.','{x}. יש לכם דברים מעניינים יותר מלשפשף.'],
 lux:['{x}: ניקיון ברמת מלון, בבית שלכם.','הפרטים הקטנים עושים את הנקי.'],
 warm:['בית נקי, לב רגוע.','{x}: דואגים לבית שלכם כמו לשלנו.'],
 bold:['מזמינים בבוקר, חוזרים לבית נוצץ.','{x}. ללכלוך אין סיכוי.']}},
{k:'health',l:'בריאות ורפואה',re:/מרפא|רופא|שיני|קליני|פיזיו|רפוא|אופטי|תזונ|פסיכולוג|בריאות|טיפול/,s:{
 fun:['{x}: הכי כיף שאפשר בחדר טיפולים.','בריאות טובה. תור קל.'],
 lux:['{x}. רפואה מדויקת, יחס אישי.','בבריאות לא מתפשרים על הפרטים.'],
 warm:['{x}: פה מקשיבים לפני שמטפלים.','כאן אתם לא מספר תור.'],
 bold:['{x}. מטפלים בבעיה, לא רק בתסמין.','תור בזמן. תשובה ברורה.']}},
{k:'law',l:'משפט וכספים',re:/עורך דין|עו.?ד|רואה חשבון|רו.?ח|ייעוץ|יועץ|ביטוח|משכנת|פיננס|משרד עורכי/,s:{
 fun:['מי קורא את האותיות הקטנות? אנחנו.','{x}: הסעיפים אצלנו, השקט אצלכם.'],
 lux:['{x}. ידע עמוק, שיקול דעת בוגר.','דיסקרטיות, דיוק ותוצאות.'],
 warm:['{x}: לצדכם בכל החלטה גדולה.','ליווי אנושי בעולם של סעיפים.'],
 bold:['{x}. תוצאות, לא הסברים ארוכים.','יודעים את הכללים. עובדים בשבילכם.']}},
{k:'fit',l:'כושר ואורח חיים',re:/כושר|אימון|יוגה|פילאטיס|ספורט|ריצה|מאמן/,s:{
 fun:['{x}: המשקולת כבדה, התירוצים קלים.','מחר מתחילים? היום יותר מתאים.'],
 lux:['{x}. גוף חזק, ראש שקט.','אימון מדויק, תוצאה מורגשת.'],
 warm:['{x}: אצלנו כל צעד נחשב.','מתחילים איפה שאתם. מגיעים רחוק.'],
 bold:['{x}. מתאמנים חכם, רואים תוצאות.','עוד אימון אחד ואתם בדרך.']}},
{k:'edu',l:'חינוך וילדים',re:/חוג|גן |לימוד|שיעור|מורה|קורס|הדרכה|ילדים|הוראה|בית ספר|מכללה/,s:{
 fun:['{x}: הילדים לומדים, ההורים נושמים.','ללמוד זה כיף, אפילו בלי פעמון.'],
 lux:['{x}. השקעה בידע שנשארת לכל החיים.','למידה ברמה שמרגישים.'],
 warm:['{x}: מאמינים בכל ילד ובכל חלום.','כאן כל תלמיד מתחיל ברגל ימין.'],
 bold:['{x}. מתחילים ללמוד, ממשיכים להצליח.','תוצאות שרואים במחברת.']}},
{k:'tech',l:'טכנולוגיה',re:/מחשב|טכנולוג|תוכנה|אתר|אפליקצ|דיגיטל|סייבר|סלולר|אלקטרוני|הייטק/,s:{
 fun:['כבר ניסיתם לכבות ולהדליק? זה הזמן של {x}.','מה שלא עובד אצלכם, עובד אצלנו.'],
 lux:['{x}. טכנולוגיה שעובדת בשקט.','פתרונות חכמים, בלי רעש.'],
 warm:['{x}: מסבירים בעברית פשוטה.','לא חייבים להבין בטכנולוגיה. אנחנו מבינים.'],
 bold:['{x}. פותרים תקלות לפני שמרגישים בהן.','מהיר, ברור, עובד.']}},
{k:'events',l:'אירועים ואירוח',re:/צילום|אירוע|חתונ|הפק|צימר|מלון|אירוח|טיול|נופש|תיירות|אולם/,s:{
 fun:['{x}: נשמור לכם את הרגע, גם כשכולם מצמצו.','חוגגים אתם, מתכננים אנחנו.'],
 lux:['{x}. רגעים שנשארים לנצח.','פרטים קטנים, זיכרון גדול.'],
 warm:['{x}: הכי כיף כשחוגגים יחד.','מארחים אתכם כמו משפחה.'],
 bold:['{x}. נועלים תאריך, חוגגים בלי דאגות.','מזמינים מקום, מקבלים שקט.']}},
{k:'home',l:'שיפוצים ובית',re:/שיפוצ|חשמל|אינסטל|נגר|צבע|קבלן|בנייה|בניה|מיזוג|מנעול|גינו|אלומיניום|ריצוף/,s:{
 fun:['הקיר מחכה. {x} כבר בדרך.','{x}: לא מבטיחים נס, רק עבודה נקייה.'],
 lux:['{x}. גימור שרואים מהדלת.','בית שמתאים לכם בדיוק, עד הפרט האחרון.'],
 warm:['{x}: הבית שלכם, העבודה שלנו, הלב שלנו.','מקשיבים, מתכננים, ומשאירים אחרינו סדר.'],
 bold:['{x}. עומדים בזמנים ובמחיר.','מתקשרים היום, מסיימים בזמן.']}},
{k:'style',l:'סטייל ויופי',re:/אופנה|בגד|נעל|תכשיט|קוסמט|יופי|ספא|מספר|שיער|איפור|ציפורני|סלון|פאה|מניקור/,s:{
 fun:['{x}. לראות טוב זה כבר חצי מהיום.','אל תגידו שלא הזהרנו: יסתכלו עליכם.'],
 lux:['{x}. סגנון שמדבר בלי להרים קול.','אלגנטיות נמצאת בפרטים.'],
 warm:['{x}: יוצאים מכאן עם חיוך ועם מראה חדש.','כל אחת וכל אחד יפים. אנחנו רק מזכירים.'],
 bold:['{x}. המראה שרציתם, בלי פשרות.','תור היום, שינוי כבר מחר.']}},
{k:'food',l:'אוכל וקפה',re:/מאפיי|לחם|עוג|קונדיט|קפה|מסעד|פיצ|בורגר|אוכל|קייטרינג|חומוס|מטבח|גלידה|פלאפל|שווארמה|סושי|מזנון|בישול|שוקולד/,s:{
 fun:['{x}: הדיאטה מתחילה מחר.','קל להתאהב. קשה לעצור באחד.'],
 lux:['{x}. כל צלחת מספרת סיפור.','טעם שמבין בפרטים.'],
 warm:['הטעם של הבית, בכל ביס.','{x}: תמיד יש עוד מקום ליד השולחן.'],
 bold:['רעבים? {x} כבר מכינים.','מזמינים עכשיו, נהנים עוד היום.']}},
{k:'retail',l:'חנויות ומסחר',re:/חנות|מכולת|פרח|כלי|מתנות|סופר|מרכול|ריהוט|צעצוע|בוטיק/,s:{
 fun:['{x}: נכנסתם בשביל דבר אחד, יצאתם עם שלושה.','קל למצוא. קשה לצאת בלי כלום.'],
 lux:['{x}. מוצרים שנבחרו ביד.','איכות שמרגישים כבר במגע הראשון.'],
 warm:['{x}: מכירים אתכם בשם.','מוצאים מה שחיפשתם, וגם מה שלא ידעתם שחיפשתם.'],
 bold:['{x}. מגוון, מחיר, שירות. בלי ויתורים.','מצאתם? זה כבר שלכם.']}}
];
var GEN={
 fun:['{x}: פשוט עושים את זה טוב.','אנחנו לא מבטיחים קסמים. רק תוצאות שנראות כמו קסם.','לא סיפרנו לאף אחד, אבל {x} זה הסוד.','כשזה עובד, זה נראה קל. אצלנו זה עובד.','מי שניסה פעם אחת, חוזר.'],
 lux:['{x}. הסטנדרט שאחרים מנסים להשיג.','איכות שמדברת בלי להרים קול.','{x}: פרטים קטנים, הבדל גדול.','מי שיודע, יודע.','כשהפרטים מושלמים, זה מורגש.'],
 warm:['{x}: כאן מרגישים בבית.','כי כל לקוח הוא קודם כול אדם.','{x}. מקשיבים, מבינים, עושים.','אתם בידיים טובות.','מקום שמכיר אתכם בשם.'],
 bold:['{x}. פותרים, לא מסבירים למה לא.','מהר, ברור, בלי פשרות.','{x}: הצעד הבא שלכם כבר כאן.','אומרים פחות. עושים יותר.','בלי סיבובים, עם תוצאות.']
};
var TN={fun:'מצחיק',lux:'יוקרתי',warm:'חם ומשפחתי',bold:'ישיר ומכירתי'};
var used={},lastList=[],tone='all';
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function detect(n){for(var i=0;i<CATS.length;i++){if(CATS[i].re.test(n))return CATS[i].k}return 'gen'}
function catOf(k){for(var i=0;i<CATS.length;i++){if(CATS[i].k===k)return CATS[i]}return null}
function pickSlogans(name,ck,tn,n){
 var cat=catOf(ck),tl=tn==='all'?shuffle(['fun','lux','warm','bold']):[tn],key=ck+'|'+tn+'|'+name;
 if(!used[key])used[key]={};
 function cand(t){var l=[];
  if(cat)cat.s[t].forEach(function(s){l.push({s:s,t:t,c:1})});
  GEN[t].forEach(function(s){l.push({s:s,t:t,c:0})});
  if(!name)l=l.filter(function(p){return p.s.indexOf('{x}')<0});
  return shuffle(l).sort(function(a,b){return b.c-a.c})}
 var out=[],guard=0;
 while(out.length<n&&guard++<60){
  var t=tl[out.length%tl.length],c=cand(t).filter(function(p){return !used[key][p.s]})[0];
  if(!c){cand(t).forEach(function(p){delete used[key][p.s]});c=cand(t)[0]}
  if(!c)break;
  used[key][c.s]=1;
  if(out.some(function(o){return o.raw===c.s}))continue;
  out.push({raw:c.s,s:c.s.replace(/\{x\}/g,name),t:c.t});
 }
 return out}
window.SloganLab={pick:function(n,c,t,k){return pickSlogans(n,c,t,k)},detect:detect,label:function(k){var c=catOf(k);return c?c.l:''}};
function cp(t){try{navigator.clipboard.writeText(t).then(function(){toast('הועתק')},function(){toast('ההעתקה נכשלה')})}catch(e){toast('ההעתקה נכשלה')}}
if($('#cat'))$('#cat').innerHTML='<option value="auto">זיהוי תחום אוטומטי</option>'+CATS.map(function(c){return '<option value="'+c.k+'">'+c.l+'</option>'}).join('')+'<option value="gen">כללי</option>';
$$('.tone').forEach(function(b){b.onclick=function(){tone=b.dataset.t;$$('.tone').forEach(function(x){x.setAttribute('aria-pressed',x===b)})}});
function renderSl(list){
 var box=$('#sl');box.innerHTML='';lastList=list;
 list.forEach(function(o){
  var d=document.createElement('div');d.className='sli';
  var w=document.createElement('div'),s=document.createElement('span'),m=document.createElement('span'),b=document.createElement('button');
  s.className='t';s.textContent=o.s;m.className='m';m.textContent=TN[o.t];
  b.className='mini';b.type='button';b.textContent='העתק';b.onclick=function(){cp(o.s)};
  var pr=document.createElement('button');pr.className='mini sl-prod';pr.type='button';pr.textContent='על המוצרים';pr.title='ראו את הסלוגן על מוצרי מיתוג';
  pr.onclick=function(){var nm=$('#biz').value.trim(),sel=$('#cat').value,ck=sel==='auto'?detect(nm):sel;if(window.BrandKit)BrandKit.fromSlogan(nm,ck,o.s,o.t);var a=document.createElement('a');a.href='#brandcat';document.body.appendChild(a);a.click();a.remove()};
  var bx=document.createElement('div');bx.className='sl-btns';bx.appendChild(b);bx.appendChild(pr);
  w.appendChild(s);w.appendChild(m);d.appendChild(w);d.appendChild(bx);box.appendChild(d)})}
function runLab(){
 var name=$('#biz').value.trim().replace(/\s+/g,' ').slice(0,40),sel=$('#cat').value,ck=sel==='auto'?detect(name):sel,det=$('#det');
 if(sel==='auto'&&!name)det.textContent='לא הוזן שם, אז אלה רעיונות כלליים. הקלידו שם עסק כדי לקבל ניסוחים מותאמים.';
 else if(ck==='gen')det.textContent=sel==='gen'?'ניסוחים כלליים, לכל סוג עסק.':'לא זיהיתי תחום מסוים, אז הניסוחים כלליים. אפשר לבחור תחום ידנית.';
 else det.textContent='תחום: '+catOf(ck).l+'.';
 renderSl(pickSlogans(name,ck,tone,3))}
if($('#go'))$('#go').onclick=runLab;
if($('#biz'))$('#biz').onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();runLab()}};
if($('#cpa'))$('#cpa').onclick=function(){if(lastList.length)cp(lastList.map(function(o){return o.s}).join('\n'));else toast('קודם צרו רעיונות')};
if($('#cpm'))$('#cpm').onclick=function(){cp('yossitron@gmail.com')};
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var cube=$('#cube'),rx=-20,ry=30,dg=false,lx=0,ly=0,au=true;
function sc(){cube.style.transform='rotateX('+rx+'deg) rotateY('+ry+'deg)'}sc();
$('#scene').addEventListener('pointerdown',function(e){dg=true;au=false;lx=e.clientX;ly=e.clientY});
addEventListener('pointerup',function(){dg=false;au=true});addEventListener('pointercancel',function(){dg=false;au=true});
addEventListener('pointermove',function(e){if(!dg)return;ry+=(e.clientX-lx)*.6;rx-=(e.clientY-ly)*.6;lx=e.clientX;ly=e.clientY;sc()});
(function sp(){if(au&&!rm){ry+=.4;sc()}requestAnimationFrame(sp)})();
var bc=$('#bc');function fl(){bc.classList.toggle('flip')}
bc.onclick=function(e){if(!e.target.closest('a'))fl()};$('.bc-fb').onclick=fl;
$('.skip').onclick=function(){var pg=[].filter.call(document.querySelectorAll('.pg'),function(p){return !p.hidden})[0],h=pg&&pg.querySelector('h1,h2');if(!h)return;if(!h.hasAttribute('tabindex'))h.setAttribute('tabindex','-1');h.focus();h.scrollIntoView({block:'start'})};
// בלי פרופיל אין כניסה לפורום (גם למי שמחק פרופיל בגרסה ישנה)
try{if(!localStorage.getItem('citi-prof')&&localStorage.getItem('citi-forum')){['citi-forum','citi-fo-seen','citi-fo-mail'].forEach(function(k){localStorage.removeItem(k)})}}catch(e){}
function FAN(){try{return localStorage.getItem('citi-fo-an')==='1'}catch(e){return false}}
function FANset(f){try{f?localStorage.setItem('citi-fo-an','1'):localStorage.removeItem('citi-fo-an')}catch(e){}}
function FANui(){var a=FAN();return '<div class="fo-vis"><span class="lbt fo-visl">איך להופיע בפורום?</span><div class="prf-sx" role="radiogroup" aria-label="איך להופיע בפורום">'+[['','עם פרטי העסק'],['1','אנונימי (רק השם)']].map(function(x){return '<label><input type="radio" name="an" value="'+x[0]+'"'+((a?'1':'')===x[0]?' checked':'')+'><span>'+x[1]+'</span></label>'}).join('')+'</div></div>'}
function FANread(fm){var r=fm.querySelector('[name=an]:checked');if(r)FANset(r.value==='1')}
function FOK(){try{return !!(JSON.parse(localStorage.getItem('citi-forum')||'null')||{}).token}catch(e){return false}}
function FOREF(){var ok=FOK();[].forEach.call(document.querySelectorAll('.cqr-fo'),function(b){b.classList.toggle('ok',ok)});if(window.__pDrawBtn)window.__pDrawBtn()}
function PROF(){try{var p=JSON.parse(localStorage.getItem('citi-prof')||'null');if(p&&p.f&&PMCAT.names.indexOf(p.f)<0){var nf=PMCAT.field(p.f);if(nf!==PMCAT.OTHER)p.f=nf;else if(/^(חינוך והדרכה|מסחר ושירותים)/.test(p.f))p.f='אחר'}return p&&typeof p==='object'&&!Array.isArray(p)?p:null}catch(e){return null}}
var DEF=['מי זה יוסי?','מה הוא עושה?','איך מקדמים עסק?','איך מתמחרים?','סלוגן לעסק שלי','יצירת קשר'];
var clog=$('#chatlog'),cqs=$('#chatq'),lastSl='',lastName='',st=null,chain=Promise.resolve(),cg=0;
var LINKS=[{l:'שלח הודעה בוואטסאפ',h:'https://wa.me/972585671970?text=%D7%A9%D7%9C%D7%95%D7%9D%20%D7%99%D7%95%D7%A1%D7%99%2C%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%9E%D7%94%D7%90%D7%AA%D7%A8%20%D7%A9%D7%9C%D7%9A%20%D7%91%D7%A7%D7%A9%D7%A8%20%D7%9C'},{l:'חיוג: 058-5671970',h:'tel:0585671970'},{l:'שלח מייל',h:'mailto:yossitron@gmail.com?subject=%D7%A4%D7%A0%D7%99%D7%99%D7%94%20%D7%9E%D7%94%D7%90%D7%AA%D7%A8&body=%D7%A9%D7%9C%D7%95%D7%9D%20%D7%99%D7%95%D7%A1%D7%99%2C%0A%D7%A8%D7%90%D7%99%D7%AA%D7%99%20%D7%90%D7%AA%20%D7%94%D7%90%D7%AA%D7%A8%20%D7%A9%D7%9C%D7%9A%20%D7%95%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A9%D7%9E%D7%95%D7%A2%20%D7%A2%D7%95%D7%93%20%D7%A2%D7%9C%20%D7%A9%D7%99%D7%A8%D7%95%D7%AA%D7%99%20%D7%94%D7%9B%D7%AA%D7%99%D7%91%D7%94%20%D7%95%D7%94%D7%AA%D7%95%D7%9B%D7%9F.%0A%D7%A9%D7%9E%D7%99%3A%20%0A%D7%94%D7%A2%D7%A1%D7%A7%3A%20%0A%D7%91%D7%9E%D7%94%20%D7%90%D7%A4%D7%A9%D7%A8%20%D7%9C%D7%A2%D7%96%D7%95%D7%A8%3A%20%0A'}];
function norm(s){return s.toLowerCase().replace(/[\u0591-\u05C7]/g,'').replace(/[״"׳'.,!?;:()\-]/g,' ').replace(/\s+/g,' ').trim()}
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
/* מספרי טלפון בתשובה: קישור לחיוג, משמאל לימין ובלי שבירה באמצע (אחרת 058- מופיע הפוך) */
function phLinks(root){var re=/(\+972[-\s]?|0)\d{1,2}-?\d{3}-?\d{4}(?!\d)/g,w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),ns=[],n;while((n=w.nextNode()))if(!(n.parentNode.closest&&n.parentNode.closest('a'))&&re.test(n.nodeValue))ns.push(n);re.lastIndex=0;
 ns.forEach(function(n){var v=n.nodeValue,f=document.createDocumentFragment(),i=0,m;re.lastIndex=0;while((m=re.exec(v))){if(m.index&&/\d/.test(v.charAt(m.index-1)))continue;f.appendChild(document.createTextNode(v.slice(i,m.index)));var a=document.createElement('a');a.className='cph';a.dir='ltr';a.href='tel:'+m[0].replace(/[^\d+]/g,'');a.textContent=m[0];f.appendChild(a);i=m.index+m[0].length}f.appendChild(document.createTextNode(v.slice(i)));n.parentNode.replaceChild(f,n)})}
function bub(who,msg){
 var d=document.createElement('div'),t=document.createElement('div');
 d.className='cbub '+who;t.className='ctx';if(msg&&msg.isB===1){msg.t.split(/\n+/).forEach(function(par){par=par.trim();if(!par)return;var biz=/^[•\-·]\s*/.test(par),e=document.createElement(biz?'div':'p');e.className=biz?'cbz':'cp';(function(x){x=x.replace(/^[•\-·]\s*/,'');if(biz&&x.indexOf('**')<0){x=x.replace(/^([^:]{2,60}):\s*/,'**$1**: ').replace(/(בולט|בולטת|מתבלט|מתבלטת|מיוחד|מיוחדת|היתרון( שלו| שלה)?|יתרון)( בזכות|:)?\s+([^.،,]{3,70})/,function(a,w,_,c,t){return w+(c||'')+' **'+t+'**'})}return x})(par).split(/\*\*/).forEach(function(x,i){if(!x)return;if(i%2){var b=document.createElement('strong'),w=biz&&i===1&&msg.wa&&msg.wa.filter(function(z){return msg.used.indexOf(z)<0&&(x.indexOf(z.n)>=0||z.n.indexOf(x.split(' – ')[0].trim())>=0)})[0];if(w){msg.used.push(w);var a=document.createElement('a');a.className='cwa';a.href=w.u;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',x+' – פנייה בוואטסאפ');a.textContent=x;var tg=document.createElement('span');tg.className='cwa-t';tg.setAttribute('aria-hidden','true');tg.textContent='וואטסאפ';a.appendChild(tg);b.appendChild(a)}else b.textContent=x;e.appendChild(b)}else e.appendChild(document.createTextNode((biz&&i===2?x.replace(/^\s*[:\-–]\s*/,''):x).replace(/\*/g,'')))});t.appendChild(e)})}else t.textContent=typeof msg==='string'?msg:msg.t;phLinks(t);d.appendChild(t);
 if(msg.links){var l=document.createElement('div');l.className='clinks';
  msg.links.forEach(function(k){var a=document.createElement('a');a.className='clink';a.href=k.h;a.textContent=k.l;if(/^https/.test(k.h)){a.rel='noopener';a.target='_blank'}else if(k.h==='#fo-t'){a.className+=' cfo cfo-t';a.addEventListener('click',function(e){e.preventDefault();if(window.__foOpenT)window.__foOpenT(k.id)})}else if(k.h==='#fo-ask'){a.className+=' cfo';a.addEventListener('click',function(e){e.preventDefault();if(window.__foAsk)window.__foAsk(k.q||'')})}else if(k.h.charAt(0)==='#'){a.className+=' cpg';a.addEventListener('click',function(){setTimeout(function(){window.closeChat&&window.closeChat()},60)})}l.appendChild(a)});d.appendChild(l)}
 if(who==='bot'&&window.speechSynthesis){var sp=document.createElement('button');sp.type='button';sp.className='cspk';sp.setAttribute('aria-label','הקרא את התשובה');sp.title='הקרא';sp.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z M16 9a4 4 0 010 6 M18.5 6.5a8 8 0 010 11"/></svg>';sp.onclick=function(){if(window.__citiRead)window.__citiRead(t.textContent,sp)};d.appendChild(sp)}
 var pv=clog.lastElementChild;while(pv&&pv.id==='chtyp')pv=pv.previousElementSibling;clog.appendChild(d);
 if(who==='bot'){if(!pv||pv.classList.contains('user'))clog.__anc=d;var an=clog.__anc&&clog.__anc.isConnected?clog.__anc:d;clog.scrollTop=an.getBoundingClientRect().top-clog.getBoundingClientRect().top+clog.scrollTop-8}else clog.scrollTop=clog.scrollHeight;
 if(who==='bot'&&window.__citiSpeak)window.__citiSpeak(t.textContent)}
function typing(on){
 var e=document.getElementById('chtyp');
 if(on&&!e){e=document.createElement('div');e.id='chtyp';e.className='cbub bot';e.setAttribute('aria-hidden','true');e.innerHTML='<div class="cdots"><i></i><i></i><i></i></div>';clog.appendChild(e)}
 else if(!on&&e){e.remove();return}
 clog.scrollTop=clog.scrollHeight}
function setQ(arr){
 cqs.innerHTML='';
 arr.forEach(function(t){var b=document.createElement('button');b.type='button';b.className='cqr'+(typeof TO_FO!=='undefined'&&t===TO_FO?' cqr-fo'+(FOK()?' ok':''):'');b.textContent=t;b.onclick=function(){ask(t)};cqs.appendChild(b)})}
function say(msgs,chips){
 var g=cg;
 chain=chain.then(function(){
  if(g!==cg)return;setQ([]);
  return msgs.reduce(function(p,m){
   return p.then(function(){if(g!==cg)return;typing(true);return wait(rm?0:450+Math.min(800,(m.t||m).length*7))})
    .then(function(){if(g!==cg)return;typing(false);bub('bot',m)})},Promise.resolve())
 }).then(function(){if(g===cg)setQ(chips||DEF)})}
function ask(text){if(text===TO_FO&&window.__foOpen)return __foOpen();if(text===TO_PM)return setPM(true);if(text===TO_YO)return setPM(false);LQ=String(text||'');if(window.__citiHush)window.__citiHush();bub('user',text);reply(text)}
function slog(name){
 name=name.replace(/\s+/g,' ').slice(0,40);lastName=name;
 var l=pickSlogans(name,detect(name),'all',3);lastSl=l.length?l[0].s:'';
 say(['הנה שלושה רעיונות עבור '+name+':',l.map(function(o){return '• '+o.s}).join('\n')],['עוד רעיונות','הצג על מוצרים','יצירת קשר','מה הוא עושה?'])}
var IN=[
 {re:/(תן|תכתוב|תכין|רוצה|צריך|אפשר|תציע|תמצא|יש).{0,20}סלוגן|סלוגן (ל|עבור)|עוד רעיונות|עוד סלוגן/,f:function(raw,q){
  var m=raw.replace(/[\u0591-\u05C7]/g,'').match(/סלוגן (?:ל|עבור )(?!עסק)(.+)/);
  if(m&&m[1].trim().length>1)return slog(m[1].replace(/[?!.]+$/,'').trim());
  if(/עוד/.test(q)&&lastName)return slog(lastName);
  st='slogan';say(['בשמחה. מה שם העסק או התחום שלו? למשל: מאפיית הכפר.'],['מאפייה','מוסך','חנות פרחים','ביטול'])}},
 {re:/על מוצרים|מעבדת|מחולל|מיתוג/,f:function(){
  say(['פותח את דף המיתוג: הסלוגן, לוגו וצבעים לעסק, על כל המוצרים.'],['יצירת קשר','איפה הוא עבד?','כישורים']);
  chain=chain.then(function(){try{if(lastName&&window.BrandKit)BrandKit.fromSlogan(lastName,detect(lastName),lastSl)}catch(e){}try{if($('#biz'))$('#biz').value=lastName}catch(e){}goTo('brandcat');window.closeChat&&window.closeChat()}).catch(function(){})}},
 {re:/טופס/,f:function(){
  say(['מעביר אתכם לטופס יצירת הקשר. ההודעה שתמלאו תיפתח בוואטסאפ או במייל, מוכנה לשליחה.'],DEF);
  chain=chain.then(function(){goTo('contact');window.closeChat&&window.closeChat()})}},
 {re:/קשר|טלפון|טלפן|התקשר|מייל|אימייל|דוא|וואטסאפ|ווטסאפ|וואצאפ|פרטי|לפנות/,m:[{t:'אפשר ליצור קשר עם יוסי כך:\n• טלפון: 058-5671970\n• מייל: yossitron@gmail.com',links:LINKS}],c:['לטופס יצירת קשר','מה הוא עושה?','איפה הוא עבד?']},
 {re:/מחיר|עולה|עלות|תמחור|תשלום|הצעת מחיר/,m:['המחירים בחנות באתר הם לדוגמה בלבד. להצעת מחיר אמיתית כדאי לפנות ליוסי ישירות.',{t:'דרכי יצירת קשר:',links:LINKS}],c:['מה הוא עושה?','סלוגן לעסק שלי']},
 {re:/זמינות|זמין|פנוי|לוח זמנים|דדליין|מתי (אפשר|יוכל|יכול|מתפנה)/,m:['אין לי מידע על הזמינות הנוכחית של יוסי. הדרך המהירה לברר היא הודעה בוואטסאפ.',{t:'יצירת קשר:',links:LINKS}],c:DEF},
 {re:/איפה (הוא )?(גר|נמצא|יושב)|מיקום|באיזה (עיר|אזור)|ירושלים|כתובת/,m:['יוסי ציטרון מירושלים. בשאלה אם הוא עובד גם באזורים אחרים, כדאי לשאול אותו ישירות.',{t:'יצירת קשר:',links:LINKS}],c:['מה הוא עושה?','איפה הוא עבד?']},
 {re:/אתה בוט|אתה אמיתי|אתה רובוט|אתה אדם|מי אתה|בוט|רובוט/,m:['אני עוזר דיגיטלי אוטומטי באתר, לא יוסי עצמו. אני עונה לפי המידע שבקורות החיים שלו, ואם אין לי תשובה אפנה אתכם אליו.'],c:DEF},
 {re:/גיל|בן כמה|משפח|נשוי|תואר|השכלה|לימודים|צבא|שכר|שפות|אנגלית/,m:['המידע הזה לא מופיע בקורות החיים של יוסי, ולכן אין לי תשובה. אפשר לשאול אותו ישירות.',{t:'יצירת קשר:',links:LINKS}],c:DEF},
 {re:/קול חי|רדיו|שידור/,m:['ב״קול חי״ (2026) יוסי יוצר תוכן: כתיבה והפקה של חומרי תוכן ושידור שמותאמים לקהל היעד ולאופי הפלטפורמה.'],c:['לוח מבט','עסקי ברזל','Yostart','כישורים']},
 {re:/לוח מבט|עיתון|עיתונות/,m:['ב״לוח מבט״ (2025–2026) יוסי היה מנהל ועורך ראשי. הוא הקים את העיתון וניהל אותו: כתיבה ועריכה, שיווק ומכירות, הדפסה והפצה.'],c:['קול חי','עסקי ברזל','Yostart','כישורים']},
 {re:/yostart|יוסטארט|תיווך/,m:['ב־Yostart (2024–2025) יוסי הוביל מיזם לתיווך עסקים מא׳ ועד ת׳, כולל ניהול מערך קשרי לקוחות, משא ומתן ותמחור.'],c:['קול חי','לוח מבט','עסקי ברזל','כישורים']},
 {re:/עסקי ברזל|מועדון|הטבות/,m:['את מועדון ההטבות ״עסקי ברזל״ (2023–2024) יוסי הקים וניהל. הוא גייס ורתם עשרות עסקים והוביל את השיווק והפרסום של המיזם.'],c:['קול חי','לוח מבט','Yostart','כישורים']},
 {re:/דפוס|תשב/,m:['בבית הדפוס ״תשב״ץ״ (2020–2023) יוסי עסק בניהול אדמיניסטרטיבי ותפעולי: ריכוז משימות דפוס והפקה, ניהול תפעולי מלא ומעקב אחר הזמנות.'],c:['קול חי','לוח מבט','עסקי ברזל','כישורים']},
 {re:/כישור|מיומנו|יכולות|מה הוא יודע|מומחי|בינה מלאכותית|(^| )ai( |$)/,m:['הכישורים של יוסי:\n• קריאייטיב וקופירייטינג: סלוגנים, כותרות ותוכן שיווקי בגובה העיניים\n• ניהול ותפעול: ניהול פרויקטים מא׳ ועד ת׳, עבודה טובה תחת לחץ, סדר וארגון\n• מחשוב וטכנולוגיה: שליטה טובה ביישומי מחשב ובכלי AI לעבודה שוטפת'],c:['איפה הוא עבד?','סלוגן לעסק שלי','יצירת קשר']},
 {re:/ניסיון|קורות|עבד|עבודה|רקע|קריירה|תפקיד/,m:['הניסיון של יוסי, מהחדש לישן:\n• 2026: יוצר תוכן, רדיו ״קול חי״\n• 2025–2026: מנהל ועורך ראשי, עיתון ״לוח מבט״\n• 2024–2025: הובלת מיזם ושיווק, קהילת Yostart\n• 2023–2024: הקמה וניהול, מועדון ״עסקי ברזל״\n• 2020–2023: ניהול אדמיניסטרטיבי ותפעולי, בית דפוס ״תשב״ץ״','על איזה מקום תרצו לשמוע עוד?'],c:['קול חי','לוח מבט','עסקי ברזל','Yostart','כישורים']},
 {re:/מה (הוא |יוסי )?(עושה|מציע|כותב)|השירותים (שלו|של יוסי)|באיזה תחום (הוא|יוסי)|במה (הוא |יוסי )?(עוזר|מתמחה)|התמחות של/,m:['יוסי כותב ומנהל תוכן במגוון תחומים:\n• סלוגנים וכותרות\n• תוכן שיווקי\n• תוכן לרדיו ולשידור\n• כתיבה ועריכה לעיתונות\n• הקמת מועדוני הטבות ושיווק מיזמים'],c:['סלוגן לעסק שלי','איפה הוא עבד?','כישורים','יצירת קשר']},
 {re:/מי (הוא|זה)|מי יוסי|ספר לי|על יוסי|הכר|תמצית|אודות|תציג|^יוסי( ציטרון)?$/,m:['יוסי ציטרון הוא קופירייטר ואיש תוכן מירושלים. הוא אוהב לפצח מסרים פשוטים שנוגעים באנשים.','יש לו ניסיון מעשי בכתיבה לעולמות הפרינט, הדיגיטל והרדיו, והבנה חזקה של קהלי יעד. הוא יודע לקחת רעיון ולהפוך אותו לטקסט חד וקולע.'],c:['מה הוא עושה?','איפה הוא עבד?','כישורים','יצירת קשר']},
 {re:/תודה|אחלה|מעולה|יפה מאוד|סבבה/,m:['בשמחה. רוצים לשמוע עוד משהו, או ליצור קשר עם יוסי?'],c:DEF},
 {re:/להתראות|ביי|יום טוב|שבת שלום|לילה טוב/,m:['להתראות. אפשר לחזור ולשאול בכל עת.'],c:DEF},
 {re:/^(שלום|היי|הי|הלו|אהלן|בוקר טוב|ערב טוב|צהריים טובים|מה נשמע|hello|hi)/,m:['שלום. אני העוזר הדיגיטלי של יוסי ציטרון. במה אפשר לעזור?'],c:DEF}
];
var NOTNAME=DEF.concat(['לטופס יצירת קשר','קול חי','לוח מבט','עסקי ברזל','Yostart','פתח במעבדת מילים','הצג על מוצרים','עוד רעיונות']);
/* ===== מאגר ידע כללי ותשובות יצירתיות ===== */
var KB=[
{k:/כותרת|כותרות/,a:'כותרת טובה עושה שלושה דברים: מבטיחה תועלת ברורה, מדברת אל הקורא עצמו, ונקראת בפחות משלוש שניות.\n• התחילו מהתועלת, לא מהשם שלכם\n• מספר או פרט מדויק מוסיפים אמינות ("3 דקות" טוב מ"מהר")\n• חתכו כל מילה שאפשר להוריד\n• כתבו 10 גרסאות ובחרו, הראשונה כמעט אף פעם לא הטובה\nאם תגידו לי על מה הכותרת, אנסח כמה רעיונות.'},
{k:/סלוגן/,a:'סלוגן טוב הוא משפט אחד שאפשר לזכור ולהגיד בקול. מה שמבדיל בין חלש לחזק:\n• ספציפי: מבטיח משהו שרק לכם יש\n• קצר: עד שבע מילים בדרך כלל\n• קצבי: חריזה, ניגוד או חזרה עוזרים לזכירה\n• אמיתי: סלוגן שהעסק לא מקיים הורס אמון\nרוצים לנסות? כתבו "סלוגן לעסק שלי" ואתן שלושה רעיונות.'},
{k:/קופירייטינג|קופירייטר|מה זה קופי/,a:'קופירייטינג הוא כתיבה שמטרתה לגרום לקורא לעשות משהו: לקנות, להתקשר, להירשם או לזכור. זה לא רק יופי בניסוח אלא הבנה של מי הקורא, מה הוא רוצה ומה מפריע לו לפעול. קופירייטר טוב מתרגם יתרון של מוצר לשפה שהקהל מדבר.'},
{k:/קהל יעד|קהל מטרה|למי (לכתוב|לפנות|מדברים)/,a:'כדי להגדיר קהל יעד, ענו על ארבע שאלות: מי האדם, איזו בעיה יש לו, איפה הוא נמצא ומה גורם לו להחליט. אחר כך כתבו כאילו אתם מדברים עם אדם אחד מהקהל הזה, לא עם "כולם". מסר שמדבר לכולם לא נקלט אצל אף אחד.'},
{k:/קריאה לפעולה|כפתור|המרה|להמיר|cta/,a:'קריאה לפעולה טובה היא אחת, ברורה וקונקרטית: "התקשרו לקבלת הצעה", לא "למידע נוסף". כדאי לכתוב בלשון פעולה, לציין מה הקורא מקבל, ולהפחית חיכוך (למשל "שיחה של 5 דקות, בלי התחייבות"). מקמו אותה גם בסוף וגם באמצע הטקסט.'},
{k:/רדיו|פרסומת|ספוט|שידור/,a:'כתיבה לרדיו נשמעת, לא נקראת. כללים שעובדים:\n• משפטים קצרים ומילים שקל להגיד בקול\n• רעיון אחד בספוט, ושם העסק פעמיים לפחות\n• מספר טלפון או כתובת ממש פשוטים, ואם לא, חוזרים עליהם\n• קראו את הטקסט בקול לפני שמאשרים, ומדדו זמן: כ־2.5 מילים בשנייה'},
{k:/דף נחיתה|עמוד נחיתה|landing/,a:'דף נחיתה מנצח בנוי כך: כותרת עם הבטחה, שורת הסבר, שלוש תועלות, הוכחה חברתית (המלצות, מספרים), וקריאה אחת לפעולה שחוזרת. כל מה שלא מוביל לפעולה הזו מיותר. בדקו שהכותרת ברורה גם למי שמגיע בלי הקשר, ושהכפתור בולט.'},
{k:/מיתוג|מותג|לוגו|זהות (מותגית|עסקית)/,a:'מותג הוא לא רק לוגו, אלא מה שאנשים חושבים ואומרים עליכם. מיתוג יציב נבנה מארבעה דברים: ערך מרכזי אחד, טון דיבור עקבי, מראה אחיד, וחוויית שירות שמקיימת את ההבטחה. עדיף מותג צנוע שעקבי על מותג מרשים שמשתנה בכל חודש.'},
{k:/שם (ל|של )?(עסק|חברה|מותג|מוצר)|לקרוא לעסק|למצוא שם/,a:'שם טוב לעסק קצר, קל להגייה ולכתיבה, ולא נתפס כמשהו אחר. שלוש גישות: שם תיאורי ("מאפיית הכפר"), שם מטפורי שמרמז על תחושה, או שם חדש שבונים סביבו מותג. לפני שמחליטים: אמרו אותו בטלפון לחבר ובדקו אם הוא מצליח לכתוב אותו נכון, ובדקו שאין עסק מתחרה עם שם דומה.'},
{k:/פוסט|אינסטגרם|פייסבוק|רשתות|רשת חברתית|טיקטוק|לינקדאין|סושיאל/,a:'פוסט טוב בנוי מ"וו" בשורה הראשונה, ערך אחד ברור, וסיום עם שאלה או פעולה. כמה כללים:\n• השורה הראשונה מכריעה, היא מה שרואים לפני "קרא עוד"\n• סיפור קצר או דוגמה אמיתית קולטים יותר מהצהרה\n• פוסט אחד, רעיון אחד\n• עקביות חשובה יותר מכמות: עדיף פעמיים בשבוע לאורך זמן'},
{k:/ניוזלטר|דיוור|מייל שיווקי|אימייל שיווקי|שורת נושא/,a:'במייל שיווקי שורת הנושא קובעת אם יפתחו. עדיפה שורה קצרה, ספציפית ועם סקרנות או תועלת, ובלי סימני קריאה מרובים. בגוף המייל: רעיון אחד, פסקאות קצרות וכפתור אחד. שלחו לאנשים שהסכימו לקבל, ותנו דרך פשוטה להסיר.'},
{k:/seo|גוגל|קידום אורגני|מילות מפתח|חיפוש/,a:'בקידום אורגני הכלל הבסיסי הוא לענות על מה שאנשים באמת מחפשים. השתמשו בביטוי שהלקוח כותב בגוגל, שלבו אותו בכותרת, בפסקה הראשונה ובכותרות המשנה, וכתבו תוכן שימושי ומעמיק. מהירות אתר ותצוגה טובה בנייד חשובות לא פחות מהטקסט.'},
{k:/בידול|להיבדל|מה מייחד|הצעת ערך|usp|יתרון תחרותי/,a:'כדי להיבדל, אל תשאלו "במה אנחנו טובים" אלא "במה אנחנו היחידים שאומרים או עושים". בדקו את ההבטחה של שלושת המתחרים הקרובים, ומצאו מקום פנוי: מהירות, התמחות צרה, אחריות, שירות אישי או סיפור. אחר כך נסחו אותו במשפט אחד שהלקוח יכול לחזור עליו.'},
{k:/תמחור|לתמחר|מתמחרים|כמה לגבות|כמה לבקש/,a:'תמחור טוב מתחיל מהערך שהלקוח מקבל, לא רק מהעלות שלכם. בדקו שלושה דברים: העלות כולל זמן ועבודה, מה המתחרים גובים, ומה שווה הפתרון ללקוח. הציעו שתיים־שלוש חבילות, כי אנשים נוטים לבחור את האמצעית. ואל תפחדו להעלות מחיר בהדרגה.'},
{k:/משא ומתן|לנהל מו"מ|מו מ|לסגור עסקה|לסגור לקוח/,a:'במשא ומתן טוב מכינים מראש שלושה מספרים: מה הייתם רוצים, מה סביר ומתי תוותרו. מקשיבים יותר ממדברים, שואלים מה חשוב ללקוח, ובמקום להוריד מחיר מוסיפים או מורידים היקף. אם נתקעים, הציעו שתי חלופות ותנו ללקוח לבחור.'},
{k:/לחץ|זמן|ניהול זמן|פרודוקטיביות|סדר עדיפויות|ארגון/,a:'כדי לעמוד בלחץ ובעומס: כתבו את כל המשימות, בחרו שלוש שחשובות באמת להיום, התחילו בקשה שבהן, ועבדו בבלוקים של 25–50 דקות בלי הסחות. מה שלא קריטי אפשר לדחות או להאציל. ובסוף היום, רשימה קצרה למחר חוסכת בוקר מבולבל.'},
{k:/בינה מלאכותית|ai|צ׳אט|צאט|chatgpt|כלי כתיבה/,a:'כלי AI מצוינים לטיוטה ראשונה, לרעיונות ולניסוחים חלופיים, אבל הם לא מכירים את הלקוח ואת העסק שלו. העבודה האנושית היא לתת הקשר מדויק, לבחור, לחדד ולוודא שהטון והעובדות נכונים. כך מקבלים מהירות בלי לאבד אופי.'},
{k:/מודעה|פרינט|עיתון|דפוס|הדפסה/,a:'מודעה מודפסת עובדת כשאפשר להבין אותה בשלוש שניות: כותרת אחת חזקה, תמונה או פרט מרכזי, שורת תועלת וקריאה לפעולה עם דרך קשר גדולה וברורה. טקסט ארוך דוחה קורא שמדפדף. השאירו מקום ריק, הוא מגדיל את הנראות.'},
{k:/סיפור|סטורי|סטוריטלינג|לספר על/,a:'סיפור טוב בשיווק קצר ופשוט: דמות עם בעיה, רגע של קושי, ופתרון שמוביל לשינוי. הקורא צריך לזהות את עצמו בדמות. עדיף סיפור לקוח אמיתי עם פרט אחד מדויק, על סיפור מושלם וכללי.'},
{k:/טון|סגנון כתיבה|איך לדבר|שפה שיווקית/,a:'טון הדיבור של עסק צריך להישמע כמו אדם שהלקוח היה רוצה לדבר איתו. בחרו שלוש מילים שמתארות אותו (למשל: חם, ישיר, בקי) ובדקו כל טקסט מולן. כתבו בגובה העיניים, בלי מילים גדולות שלא היו נאמרות בשיחה.'},
{k:/עריכה|הגהה|לערוך טקסט|לשפר טקסט|לקצר/,a:'כדי לשפר טקסט: קראו בקול, חתכו כל מילה שלא מוסיפה, החליפו שם עצם מופשט בפעולה ("ביצוע בדיקה" ל"בודקים"), והתחילו מהמסר החשוב. אחרי זה תנו לו לנוח ליום ובדקו שוב, עם עיניים רעננות מוצאים שגיאות שלא ראיתם.'},
{k:/קמפיין|תקציב פרסום|פרסום ממומן|לפרסם את העסק|שיווק לעסק קטן/,a:'לעסק קטן כדאי להתחיל בצנוע וממוקד: מסר אחד, קהל אחד, ערוץ אחד. מדדו מה עובד (פניות, שיחות, מכירות) והרחיבו רק אחרי שמצאתם שילוב מנצח. המלצות מלקוחות ושיחות אישיות עדיין הערוץ הכי משתלם.'},
{k:/המלצות|ביקורות|הוכחה חברתית|עדויות/,a:'המלצה חזקה היא ספציפית: מי אמר, מה הייתה הבעיה ומה השתנה. בקשו מלקוח מרוצה כמה משפטים מיד אחרי שירות טוב, ושאלו "מה היה לפני ומה אחרי". בקשו אישור לפרסום, ואל תכתבו המלצות בשם אחרים.'},
{k:/נאמנות לקוחות|מועדון לקוחות|מועדון הטבות|להקים מועדון/,a:'מועדון הטבות מצליח כשיש בו ערך אמיתי לשני הצדדים: הטבה ברורה לחבר ותנועת לקוחות לעסק. מתחילים בגיוס מספר עסקים איכותיים, מנסחים מסר פשוט, ומחזקים עם שיווק עקבי. חשוב שההצטרפות והמימוש יהיו קלים.'},
{k:/להקים עסק|לפתוח עסק|להתחיל עסק|עסק חדש|סטארטאפ/,a:'בהקמת עסק חדש עדיף להתחיל מהבנה של בעיה אמיתית ומי משלם על פתרונה. בדקו הצעה קטנה מול כמה לקוחות מוקדם, הגדירו מסר אחד ברור, ושמרו על תזרים. ייעוץ מקצועי בנושאי מס ורישוי חשוב כבר בהתחלה.'},
{k:/עברית|לשון|ניסוח|דקדוק|פיסוק/,a:'בכתיבה בעברית הקפידו על משפטים קצרים, סדר מילים טבעי ופסיקים במקום שנושמים. הימנעו משפת משרד מנופחת ("לאור העובדה ש") ובחרו מילה פשוטה. מילה מדויקת אחת עדיפה על שלוש מקשטות.'},
{k:/ללמוד קופירייטינג|להפוך לקופירייטר|קורס קופירייטינג|איך (ל)?התחיל/,a:'כדי להתקדם בקופירייטינג: קראו הרבה מודעות טובות, העתיקו אותן ביד כדי להרגיש את הקצב, כתבו כל יום כותרות לעסקים מדומיינים, ובקשו משוב ממי שמבין. תיק עבודות של 5–6 דוגמאות חזקות עדיף על קורס ארוך.'}
];
var PG={'pg-business':'מה יוסי עושה','pg-store':'ליווי עסקי ומחירים','pg-brand':'קטלוג מוצרי מיתוג','pg-quiz':'אבחון העסק בחינם','pg-contact':'צור קשר','pg-about':'עליי','pg-games':'משחקים עסקיים','pg-bld':'משחק: בונים עסק','pg-game':'חידון: בעיה ופתרון'};
KB.forEach(function(k){if(!k.p)k.p=/מיתוג|מותג|לוגו/.test(k.k.source)?['pg-brand','pg-store']:/להקים|לפתוח|סטארטאפ/.test(k.k.source)?['pg-bld','pg-store']:['pg-store','pg-quiz']});
KB=KB.concat([
{k:/יזמות|יזם|רעיון לעסק|רעיון עסקי|לבדוק רעיון|היתכנות|מוצר ראשון|mvp/,p:['pg-bld','pg-quiz'],a:'רעיון עסקי בודקים לפני שמשקיעים בו:\n• מי בדיוק הלקוח, ואיזה כאב אמיתי זה פותר לו?\n• דברו עם 10 לקוחות פוטנציאליים, ושאלו מה הם עושים היום במקום\n• מכרו גרסה קטנה ופשוטה לפני שבונים את הגדולה\n• מחוץ לקופסה: נסו "למכור" את הרעיון במודעה קטנה לפני שהוא קיים, ותראו כמה פונים.'},
{k:/תוכנית עסקית|תכנית עסקית|תוכנית עבודה|יעדים|אסטרטגיה|חזון/,p:['pg-store','pg-quiz'],a:'תוכנית עסקית טובה נכנסת בעמוד אחד:\n• הבעיה והלקוח\n• הפתרון ומה מבדל אותו\n• איך מגיעים ללקוחות ומה זה עולה\n• כמה צריך למכור כדי להרוויח\n• שלושה יעדים לשלושת החודשים הקרובים, עם מספרים\nאת התוכנית מעדכנים כל רבעון, לא מניחים במגירה.'},
{k:/תזרים|רווח|הפסד|הכנסות|הוצאות|כסף|מימון|הלוואה|משקיע|גיוס הון|חובות|רווחיות/,p:['pg-store','pg-bld'],a:'בכסף של עסק קטן שלושה דברים חשובים:\n• תזרים: לדעת כל שבוע כמה נכנס וכמה יוצא, ולהחזיק כרית לשלושה חודשים\n• רווחיות לכל מוצר: לפעמים המוצר הנמכר ביותר הוא הכי פחות רווחי\n• גבייה: לגבות מקדמה ולקצר ימי אשראי\nבשאלות מס, הלוואות או השקעות נדרש רואה חשבון או יועץ פיננסי.'},
{k:/מכירות|למכור|לסגור|שיחת מכירה|התנגדויות|יקר לי|לקוחות חדשים|להביא לקוחות|לידים|פניות/,p:['pg-store','pg-game'],a:'מכירה טובה היא שיחה, לא נאום:\n• שואלים קודם, מציעים אחר כך: "מה הכי מציק לך היום?"\n• מחברים כל תכונה לתועלת אחת שהלקוח אמר בעצמו\n• על "יקר לי" עונים בערך, לא בהנחה\n• תמיד מסיימים בצעד הבא ברור, עם תאריך\nמחוץ לקופסה: בקשו מכל לקוח מרוצה שם של חבר אחד שיכול להיעזר בכם.'},
{k:/שירות לקוחות|לקוח כועס|כעס|כועס|עצבני|מתלונן|ביקורת רעה|ביקורת שלילית|תלונה|תלונות|חוויית לקוח|שימור לקוחות|לקוחות חוזרים/,p:['pg-store','pg-game'],a:'לקוח שמתלונן הוא הזדמנות:\n• מקשיבים עד הסוף, בלי להתגונן\n• מודים ומתנצלים על החוויה גם אם לא אשמתכם\n• נותנים פתרון ותאריך, ועומדים בו\n• חוזרים אליו אחרי כמה ימים\nלקוח שהתלונה שלו טופלה היטב חוזר יותר מלקוח שלא התלונן בכלל.'},
{k:/ניהול עובדים|עובדים|עובד|צוות|לגייס|מגייס|גיוס|מנהל|ניהול|להאציל|האצלה|מוטיבציה/,p:['pg-store','pg-bld'],a:'ניהול צוות קטן מתחיל בבהירות:\n• לכל אחד תפקיד אחד ברור ומה נחשב הצלחה\n• פגישה קצרה קבועה בשבוע\n• מאצילים תוצאה, לא רק משימה\n• מחמיאים בפומבי ומעירים ביחידות\nמחוץ לקופסה: תנו לעובד לנסח בעצמו את היעד שלו לחודש הבא, ותראו כמה הוא מחויב אליו.'},
{k:/שיווק|לשווק|משווק|משוק|שיוק|לשוק|פרסום|לפרסם|קידום|לקדם|מקדמים|חשיפה|מודעות/,p:['pg-quiz','pg-store'],a:'שיווק לעסק קטן בשלושה צעדים:\n• מסר אחד: מה אתם פותרים, במשפט אחד\n• קהל אחד: מי הלקוח הכי משתלם\n• ערוץ אחד: איפה הוא נמצא באמת (וואטסאפ, גוגל, רשתות, עיתון מקומי, רדיו)\nמודדים פניות ומכירות, לא לייקים.\nמחוץ לקופסה: שיתוף פעולה עם עסק שכן שמשרת את אותו לקוח, בלי להתחרות בו.'},
{k:/אתר|אתר לעסק|בניית אתר|דף עסקי|נוכחות דיגיטלית/,p:['pg-business','pg-store'],a:'אתר לעסק צריך להביא פניות, לא רק להיות יפה:\n• בשורה הראשונה: מה אתם עושים ולמי\n• כפתור וואטסאפ וטלפון בולטים\n• המלצות ותמונות עבודות אמיתיות\n• טעינה מהירה בטלפון\nיוסי בונה אתרים כאלה, כמו האתר הזה.'},
{k:/סרטון|סרטונים|וידאו|תדמית|אנימציה|רילס/,p:['pg-business','pg-store'],a:'סרטון תדמית טוב קצר, בין 15 ל־40 שניות, ומתחיל ברגע שתופס את העין. רעיון אחד, דמות או סיפור קטן, ובסוף מה עושים עכשיו. יוסי יוצר סרטוני תדמית ואנימציה, ואפשר לראות דוגמאות בדף העסק.'},
{k:/מתחרים|תחרות|מתחרה|ניתוח שוק|מחקר שוק|שוק היעד/,p:['pg-quiz','pg-store'],a:'כדי להבין את המתחרים:\n• בחרו שלושה קרובים, וכתבו מה כל אחד מבטיח\n• קראו את הביקורות שלהם: על מה לקוחות מתלוננים?\n• שם בדיוק נמצא המקום שלכם\nלא מעתיקים מתחרה, מצטיינים במה שהוא מזניח.'},
{k:/צמיחה|להתרחב|להגדיל|סניף|זכיינות|לגדול|תקוע|לא מתקדם|ירידה|משבר/,p:['pg-quiz','pg-store'],a:'כשעסק תקוע, קודם בודקים איפה הצוואר: מעט פניות, מעט סגירות, או לקוחות שלא חוזרים. כל בעיה צריכה פתרון אחר. כדאי להתחיל מהאבחון באתר, שנותן ציון ותוכנית ראשונית.\nמחוץ לקופסה: לפעמים צומחים דווקא מלהוריד מוצר או שירות, ולהתמקד במה שהכי רווחי.'},
{k:/וואטסאפ עסקי|ביקורות בגוגל|גוגל מפות|גוגל עסק|google business/,p:['pg-store'],a:'שני כלים חינמיים שכל עסק קטן צריך:\n• פרופיל עסק בגוגל עם תמונות, שעות וביקורות (ולענות לכל ביקורת)\n• וואטסאפ עסקי עם הודעת פתיחה וקטלוג\nבקשו ביקורת מכל לקוח מרוצה, עם קישור ישיר.'},
{k:/מוצרי מיתוג|מוצרים ממותגים|מתנות לעובדים|מתנות ללקוחות|כוסות|חולצות|עטים|מגנטים/,p:['pg-brand'],a:'מוצרי מיתוג טובים הם כאלה שמשתמשים בהם כל יום: כוס, עט, תיק, מחזיק מפתחות. הלוגו קטן ונקי, והמוצר איכותי, כי הוא מייצג אתכם. בקטלוג המיתוג באתר אפשר לראות את הלוגו שלכם על כל מוצר.'},
{k:/רישיון|רישוי|חוק|משפטי|חוזה|עורך דין|מס|מע"מ|מעמ|עוסק פטור|עוסק מורשה|חשבונית|רואה חשבון/,p:['pg-contact'],a:'בשאלות של מס, רישוי, חוזים או משפט אני יכול לתת רק כיוון כללי: לפני שפותחים עסק בודקים רישוי עסק ברשות המקומית, בוחרים עם רואה חשבון סוג עוסק, ומעגנים כל עסקה גדולה בחוזה. כאן חייבים איש מקצוע מוסמך.'}
]);
var BIZ=/ניסוח|טקסט|עריכ|כתוב|לכתוב|seo|בינה מלאכותית|(^| )ai( |$)|רדיו|עיתון|פרינט|דפוס|זמינ|קשר|טלפון|וואטסאפ|עסק|לקוח|שיווק|פרסום|מיתוג|מותג|לוגו|מכיר|מחיר|תמחור|כסף|רווח|הכנס|ניהול|מנהל|עובד|צוות|יזמ|סטארט|קמפיין|תוכן|כתיב|סלוגן|כותר|קופי|מודע|אתר|סרטון|רשת|פוסט|גוגל|קידום|שוק ה|ניתוח שוק|מחקר שוק|מתחר|מוצר|שירות|שרות|חנות|מסעד|קליני|משרד|עצמאי|פרילנס|תזרים|הלוואה|השקע|משקיע|יעד|אסטרטגי|תוכנית|תכנית|מותג|בידול|קהל|ליד|פניות|מכירות|יוסי|ציטרון|ציטי/;
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;var d=[],i,j;for(i=0;i<=a.length;i++)d[i]=[i];for(j=0;j<=b.length;j++)d[0][j]=j;
 for(i=1;i<=a.length;i++)for(j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]}
var SOF={'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'};function unsof(w){return w.replace(/[ךםןףץ]/g,function(c){return SOF[c]})}
var VOC=null;
function voc(){if(VOC)return VOC;VOC={};var src=[BIZ.source];IN.concat(KB,GREET).forEach(function(x){src.push((x.re||x.k).source)});DEF.forEach(function(d){src.push(d)});
 src.join(' ').replace(/[^\u05d0-\u05eaa-z]+/g,' ').split(' ').forEach(function(w){if(w.length>=3)VOC[unsof(w)]=w});return VOC}
/* מתקן שגיאות הקלדה: כל מילה שלא מוכרת מוחלפת במילה המוכרת הקרובה ביותר (גם אחרי אותיות שימוש כמו ה, ו, ל, ב) */
function fixq(q){var V=voc();return q.split(' ').map(function(w){
 if(w.length<4||V[unsof(w)])return w;var pre='',core=unsof(w);
 for(var k=0;k<2&&core.length>4&&/^[והבלמשכ]/.test(core);k++){if(V[core.slice(1)])return w;pre+=w.charAt(k);core=core.slice(1)}
 var best=null,bd=9,lim;core=unsof(w);var cands=[[ '',core]];if(/^[והבלמשכ]/.test(core)&&core.length>4)cands.push([w.charAt(0),core.slice(1)]);
 cands.forEach(function(c){lim=c[1].length>=7?2:1;for(var v in V){var dd=lev(c[1],v);if(dd<=lim&&dd<bd){bd=dd;best=c[0]+V[v]}}});
 return best||w}).join(' ')}
var told=false,LQ='';
/* וואטסאפ ליוסי עם הודעת פתיחה לפי השאלה שעלתה בשיחה */
function YWA(q){q=String(q||'').replace(/\s+/g,' ').trim().slice(0,160);if(q.length<3||/^(יצירת קשר|צור קשר|קשר|טלפון|וואטסאפ|מה יוסי עושה|בדיקה)$/.test(q.replace(/[?!.]/g,'')))return LINKS[0].h;
 var t=typeof COLLAB!=='undefined'&&COLLAB?'שלום יוסי, הגעתי מציטי באתר שלך. דיברתי איתו על שיתוף פעולה עסקי: "'+q+'". אשמח לדבר איתך על זה.':
  typeof PMG!=='undefined'&&PMG?'שלום יוסי, הגעתי מציטי באתר שלך. חיפשתי המלצה על איש מקצוע: "'+q+'". אשמח אם תוכל לעזור.':
  'שלום יוסי, הגעתי מציטי באתר שלך. שאלתי אותו: "'+q+'". אשמח להתייעץ איתך על זה.';
 return 'https://wa.me/972585671970?text='+encodeURIComponent(t)}
/* סיום לכל תשובה עניינית: דפים רלוונטיים באתר, הפניה ליוסי, ותזכורת שזה לא ייעוץ */
function tail(pages,ans,raw){var l=(pages||[]).filter(function(x){return PG[x]}).slice(0,2).map(function(x){return {l:'← '+PG[x],h:'#'+x}});
 l.push({l:'וואטסאפ ליוסי',h:YWA(raw||LQ)});
 var t=/5671970|יוסי ציטרון|צור קשר/.test(ans||'')||/קשר|טלפון|לפנות|להשיג|לדבר עם יוסי/.test(raw||'')?'':told?'לתשובה מדויקת שמותאמת לעסק שלכם, כדאי לדבר עם יוסי.':'זה מידע כללי, ולא תחליף לייעוץ מקצועי. לתשובה מדויקת שמותאמת לעסק שלכם, כדאי לדבר עם יוסי.';if(t)told=true;
 return {t:t,links:l}}
var GREET=[
{re:/^(שלום|היי|הי|הלו|בוקר טוב|ערב טוב|צהריים טובים|מה נשמע|מה קורה|מה המצב)/,m:['שלום, שמח שהגעתם. אפשר לשאול על יוסי, או סתם על כתיבה ושיווק: כותרות, סלוגנים, רדיו, תמחור, ואפילו איך מקימים עסק.'],c:DEF},
{re:/תודה|אחלה|מעולה|יפה מאוד|כל הכבוד/,m:['בשמחה. אם יש עוד שאלה, אני כאן. ולכל רעיון שרוצים להפוך למשהו אמיתי, ליוסי אפשר לפנות ישירות.',{t:'יצירת קשר:',links:LINKS}],c:DEF},
{re:/ביי|להתראות|שלום ולהתראות|יום טוב/,m:['להתראות, ובהצלחה בכל מה שאתם עושים.'],c:DEF},
{re:/בדיחה|תצחיק|משהו מצחיק/,m:['קופירייטר נכנס למאפייה ואמר: "בלי חמאה, אני מחפש קריאה לפעולה." המוכר ענה: "אצלנו יש רק קריאה אחת: טרי עכשיו."'],c:['עוד רעיונות','מה הוא עושה?']},
{re:/איזה (יום|תאריך)|מה (התאריך|השעה|היום)|מה השעה/,f:function(){var d=new Date();say(['היום '+d.toLocaleDateString('he-IL',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+', והשעה '+d.toLocaleTimeString('he-IL',{hour:'2-digit',minute:'2-digit'})+' (לפי המכשיר שלכם).'],DEF)}},
{re:/מה (אתה|את) (יכול|יודע|עושה)|במה (אתה|את) (יכול|עוזר)|עזרה|תעזור/,m:['אני יכול לעזור בכמה דרכים:\n• לספר על יוסי, הניסיון והכישורים שלו\n• להציע סלוגנים וכותרות לעסק שלכם\n• לענות על שאלות כלליות בכתיבה, שיווק, מיתוג ותמחור\n• לחשוב איתכם על זווית יצירתית לכל נושא\nמה מעניין אתכם?'],c:['סלוגן לעסק שלי','איך כותבים כותרת?','איך מתמחרים?','מה הוא עושה?']}
];
var STOP=/^(איך|מה|מי|למה|מתי|איפה|האם|כמה|איזה|איזו|את|של|על|עם|אני|אתה|יש|זה|זו|לי|לנו|הוא|היא|אפשר|צריך|רוצה|בבקשה|תגיד|תסביר|ספר|תספר|תן|תוכל|יכול|מה זה|הכי|טוב|טובה|ל|ב|ה|ו|כדי|או|גם|אם|לא)$/;
function topicOf(q){var w=q.split(' ').filter(function(x){return x.length>1&&!STOP.test(x)});return w.slice(0,3).join(' ')}
var ANG=[
 function(t){return '• זווית הקהל: מי הוא האדם שהכי מושפע מ"'+t+'", ומה הוא רוצה לשמוע ממש עכשיו?'},
 function(t){return '• זווית ההפוך: מה כולם אומרים על "'+t+'"? נסו לבנות רעיון שמתחיל מההפך, ולראות אם הוא עדיין נכון.'},
 function(t){return '• זווית משפט אחד: אם הייתם צריכים להסביר את "'+t+'" לילד בעשר מילים, מה הייתם אומרים? זה בדרך כלל הלב של המסר.'},
 function(t){return '• זווית ההשוואה: לאיזה דבר מוכר אפשר להשוות את "'+t+'" כך שכולם יבינו מיד?'},
 function(t){return '• זווית הבעיה: איזה כאב קטן ומציק "'+t+'" פותר, ואיך אפשר לתאר אותו בצורה שכל אחד מזהה?'}];
function general(raw,q){
 var i,g;
 for(i=0;i<GREET.length;i++){g=GREET[i];if(g.re.test(q)){if(g.f)g.f();else say(g.m,g.c);return true}}
 if(/יוסי|ציטרון|שלו|עליו|הוא |אתה|שלך|ניסיון|עבד|קורות/.test(q+' '))return false;
 if(!BIZ.test(q))return false;
 var best=null,bs=0;
 for(i=0;i<KB.length;i++){var m=q.match(new RegExp(KB[i].k.source,'g'));var sc=m?m.length:0;if(sc>bs){bs=sc;best=KB[i]}}
 if(best&&!/^(תן|תכתוב|תכין)/.test(q)){say([best.a,tail(best.p)],['סלוגן לעסק שלי','איך מקדמים עסק?','איך מתמחרים?','יצירת קשר']);return true}
 return false}
function creative(raw,q){
 var t=topicOf(q);
 if(t&&t.length>=3&&!BIZ.test(q))return say(['אני ציטי, העוזר של יוסי ציטרון, ואני מתמקד בעסקים: יזמות, ניהול, שיווק, מיתוג, מכירות וכתיבה. על "'+t+'" אין לי תשובה טובה, אבל אשמח לעזור בכל שאלה שקשורה לעסק שלכם.'],DEF);
 if(!t||t.length<3)return say(['לא הצלחתי לתפוס את הנושא. אפשר לנסח שוב במשפט אחד? למשל "איך מקדמים עסק", "איך מתמחרים" או "סלוגן לחנות פרחים".'],DEF);
 say(['שאלה טובה. אין לי עליה תשובה מדויקת מוכנה, ולכן לא אמציא. אפשר לנסח אותה אחרת, או לבחור נושא קרוב מהכפתורים למטה.',tail(['pg-quiz','pg-store'])],['איך מקדמים עסק?','איך מוכרים יותר?','איך מתמחרים?','איך בודקים רעיון?','יצירת קשר'])}
function localReply(raw){
 var q=norm(raw);if(BIZ.test(q))q=fixq(q);
 if(st==='slogan'&&NOTNAME.indexOf(raw.trim())>=0&&raw.trim()!=='סלוגן לעסק שלי')st=null;
 if(st==='slogan'){st=null;
  if(/^(לא|ביטול|עזוב)/.test(q))return say(['בסדר. אפשר לשאול אותי כל דבר אחר על יוסי.'],DEF);
  return slog(raw.trim())}
 if((/^(מה|איך|למה|האם|איזה|כמה|מהו|מהי|מי)( |$)/.test(q)||!/(סלוגן (ל|עבור)|עוד רעיונות|עוד סלוגן|(תן|תכתוב|תכין|תציע).{0,20}סלוגן)/.test(q))&&general(raw,q))return;
 for(var i=0;i<IN.length;i++){
  if(IN[i].re.test(q)){var it=IN[i];if(it.f)return it.f(raw,q);return say(it.m,it.c)}}
 creative(raw,q)}
/* ===== ציטי החכם: שאלות חופשיות עוברות לשרת של ציטי (worker/citi-worker.js), ואם אין חיבור הבוט המקומי עונה ===== */
/* JSON מהמודל לפעמים שבור (ירידות שורה או מרכאות בתוך הטקסט): מחלצים את התשובה בכל מקרה */
function pj(t){if(!t)return null;try{return JSON.parse(t)}catch(e){}
 try{return JSON.parse(t.replace(/\r?\n/g,'\\n'))}catch(e){}
 var a=t.match(/"answer"\s*:\s*"([\s\S]*?)"[\s,]*"(?:pages|chips|scope)"/)||t.match(/"answer"\s*:\s*"([\s\S]*?)"?\s*\}?\s*$/);if(!a)return null;
 function un(x){return x.replace(/\\n/g,'\n').replace(/\\"/g,'"').replace(/\\\\/g,'\\').replace(/\\(?=\s|$)/g,'').replace(/""+/g,'"')}
 var c=t.match(/"chips"\s*:\s*\[([\s\S]*?)\]/),ch=c?(c[1].match(/"((?:[^"\\]|\\.)*)"/g)||[]).map(function(x){return un(x.slice(1,-1))}).filter(Boolean).slice(0,3):[];
 var p=t.match(/"pages"\s*:\s*\[([\s\S]*?)\]/),pg=p?(p[1].match(/pg-[\w-]+/g)||[]):[],sc=t.match(/"scope"\s*:\s*"(\w+)"/);
 return {answer:un(a[1]).trim(),chips:ch,pages:pg,scope:sc?sc[1]:'in'}}
var CITI_API='https://square-dew-9161.a0503819577.workers.dev';/* כתובת השרת אחרי ההתקנה, למשל https://citi.xxx.workers.dev */
var AI=!!CITI_API,HIST=[];
var KEEP=/סלוגן (ל|עבור)|עוד רעיונות|עוד סלוגן|(תן|תכתוב|תכין|תציע).{0,20}סלוגן|על מוצרים|מעבדת|מחולל|טופס/;
function askAI(raw){var g=cg;
 chain=chain.then(function(){if(g!==cg)return;setQ([]);typing(true);
  var ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},18000);
  return fetch(CITI_API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({q:COLLAB?(HIST.length?raw+' (בהקשר של שיתופי פעולה עם עסקים מהקהילה)':'העסק שלי: '+raw+'. אני מחפש שיתופי פעולה עם עסקים מהקהילה. עם מי כדאי לי לעשות שת"פ, למה, ומה להציע להם?'):raw,hist:HIST.slice(-8),mode:PMG?'dir':'site',prof:PROF()}),signal:ctl&&ctl.signal})
   .then(function(res){clearTimeout(tm);if(res.status===429||res.status===403)AI=false;if(!res.ok)throw {code:'http'};return res.json()}).then(function(r){
   if(g!==cg)return;typing(false);var txt=(r&&r.text)||'',o=null,m=txt.match(/\{[\s\S]*\}/);
   o=pj(m&&m[0]);
   if(!o||typeof o.answer!=='string'||!o.answer.trim())o={answer:txt.replace(/[{}]/g,'').trim(),pages:[],chips:[]};
   if(!o.answer){throw {code:'empty'}}
   var ansB=o.answer.replace(/__|^#+\s*/gm,'').trim().slice(0,1600),ans=ansB.replace(/\*\*/g,'');
   HIST.push({r:'u',t:raw});HIST.push({r:'a',t:ans});
   var wa=(Array.isArray(r.wa)?r.wa:[]).filter(function(x){return x&&typeof x.n==='string'&&/^https:\/\/wa\.me\/\d+\?text=/.test(x.u)}).slice(0,4);
   if(wa.length)ansB=ansB.replace(/(בכפתורי|דרך כפתורי|בכפתור) ה?וואטסאפ (ש)?מתחת לתשובה/g,'בלחיצה על שם העסק');
   if(PMG){var ra=ans.replace(/יוסי ציטרון(?!\s*[–-]\s*יזמות)/g,' ');wa=wa.filter(function(x){var s2=x.n.split(' – ')[0].trim();return s2.length>=2&&ra.indexOf(s2)>=0})}
   var noAns=PMG&&!COLLAB&&!wa.length&&!/(^|\s)(מה|איך|למה|האם|מי אתה|אתה|תספר|שלום|היי|תודה)(\s|$)|\?/.test(raw);
   var used=[];if(!noAns)bub('bot',{t:ansB,isB:1,wa:wa,used:used});
   var rest=wa.filter(function(x){return used.indexOf(x)<0});
   if(rest.length)bub('bot',{t:'לפנייה ישירה בוואטסאפ:',links:rest.map(function(x){return {l:'וואטסאפ ל'+x.n.slice(0,30),h:x.u}})});
   if(noAns)window.PM_NEED=raw.slice(0,120);
   if(noAns)bub('bot',{t:'כרגע אין לי המלצה בשבילך. אתה מוזמן לפנות ליוסי ולבדוק איתו, לבקש המלצה בקבוצת הוואטסאפ של העצמאים פלוס מינוס, או להירשם ולקבל התראה כשיהיה לנו איש מקצוע בשבילך.',links:[{l:'לפנות ליוסי בוואטסאפ',h:'https://wa.me/972585671970?text='+encodeURIComponent('שלום יוסי, הגעתי מציטי של פלוס מינוס. אני מחפש: '+raw.slice(0,200))},{l:'לבקש המלצה בקבוצת העצמאים פלוס מינוס (הודעה מוכנה תועתק)',h:'https://chat.whatsapp.com/CIRntwdvGCIK522TJScUFO'},{l:'להירשם ולקבל התראה',h:'biz.html?remind=1&q='+encodeURIComponent(raw.slice(0,120))}]});
   var dunno=/אין לי (מספיק )?(מידע|תשובה|נתונים)|לא (מצאתי|יודע|בטוח)|אין במאגר|לא מכיר|אין לנו (עדיין )?(עסק|איש מקצוע)/.test(ans);
   if((noAns||dunno)&&!COLLAB&&window.__foAsk)bub('bot',{t:noAns?'אפשר גם לשאול את בעלי העסקים בפורום:':'אין לי תשובה מדויקת לזה. אפשר לשאול את בעלי העסקים מהתחום בפורום:',links:[{l:'לשאול בפורום בעלי העסקים',h:'#fo-ask',q:raw.slice(0,300)}]});
   if(!COLLAB&&!noAns&&window.__foRel)window.__foRel(raw,function(t){bub('bot',{t:'יש על זה דיון בפורום בעלי העסקים:',links:[{l:'💬 '+t.t,h:'#fo-t',id:t.id}]})});
   if(r.biz)bub('bot',{t:'בעלי מקצוע מהקהילה ושיתופי פעולה:',links:[{l:'ציטי של מאגר העסקים',h:'biz.html?ai=1&q='+encodeURIComponent(raw.slice(0,120))}]});
   if(o.scope!=='out'&&!(APP&&PMG))bub('bot',tail(Array.isArray(o.pages)?o.pages:[],ans,raw));
   var ch=(Array.isArray(o.chips)?o.chips:[]).filter(function(c){return typeof c==='string'&&c.length>1&&c.length<40}).slice(0,3);
   setQ(ch.length?ch.concat(APP&&PMG?[]:['יצירת קשר']):(PMG?(COLLAB?['עוד רעיונות לשת"פ']:['עוד המלצות','איך לבחור ביניהם?']):DEF))
  }).catch(function(e){typing(false);if(g!==cg)return;if(!navigator.onLine||(e&&e.name==='TypeError'&&PMG&&offGet()))return offReply(raw);localReply(raw)})})}
/* ===== מצב בלי אינטרנט: חיפוש ברשימת העסקים השמורה בטלפון ===== */
var OFF_KEY='citi-biz-cache',BIZ_LIST='https://script.google.com/macros/s/AKfycbzYocPgMMOC9LeAF38EquqWQXZUsWE2wWb1vePjD13jblHJtKoqiGsKUkrgAfFdn0L1jA/exec?list=1';
function offGet(){try{var o=JSON.parse(localStorage.getItem(OFF_KEY)||'null');return o&&Array.isArray(o.rows)?o:null}catch(e){return null}}
function offSave(force){if(!navigator.onLine)return;var o=offGet();if(!force&&o&&Date.now()-o.t<6*36e5)return;
 fetch(BIZ_LIST).then(function(r){return r.json()}).then(function(d){if(d&&d.ok&&Array.isArray(d.rows)&&d.rows.length){try{localStorage.setItem(OFF_KEY,JSON.stringify({t:Date.now(),rows:d.rows}))}catch(e){}if(window.__offBar)window.__offBar()}}).catch(function(){})}
window.__offSave=offSave;window.__offGet=offGet;
var OFF_STOP=' אני אנחנו מחפש מחפשת מחפשים צריך צריכה צריכים רוצה רוצים אשמח מישהו מישהי משהו איש אשת אנשי בעל בעלת בעלי מקצוע מקצועי מקצועית עסק עסקים טוב טובה מומלץ מומלצת המלצה המלצות על של עם את זה זו יש לי לנו מי מה איך איפה באזור אזור בשביל עבור או גם רק כל ';
function offWords(t){return norm(t).split(' ').filter(function(w){return w.length>1&&OFF_STOP.indexOf(' '+w+' ')<0})}
function offStem(w){return w.length>3&&/^[הובלמשכ]/.test(w)?[w,w.slice(1)]:[w]}
function offSearch(raw){var o=offGet(),ws=offWords(raw);
 if(!o)return {none:1};
 var res=o.rows.map(function(r){var name=norm(r.name||''),txt=norm([r.field,r.services,r.unique,r.audience,r.collab].join(' ')),sc=0;
  ws.forEach(function(w){var hit=0;offStem(w).forEach(function(x){var b=x.length>4?x.slice(0,-1):x;if(name.indexOf(b)>=0)hit=Math.max(hit,3);else if(txt.indexOf(b)>=0)hit=Math.max(hit,2)});sc+=hit});
  return {r:r,sc:sc}}).filter(function(x){return x.sc>0}).sort(function(a,b){return b.sc-a.sc});
 if(res.length){var top=res[0].sc;res=res.filter(function(x){return x.sc>=Math.max(2,top*.5)})}
 return {t:o.t,list:res.slice(0,6).map(function(x){return x.r})}}
function offDate(t){var d=new Date(t);return d.getDate()+'/'+(d.getMonth()+1)}
function offEsc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function offReply(raw){var g=cg;
 chain=chain.then(function(){if(g!==cg)return;setQ([]);
  if(!PMG){bub('bot','אין כרגע חיבור לאינטרנט, ובלי אינטרנט אני לא יכול לתת ייעוץ עסקי. אבל אפשר לחפש בעלי מקצוע ברשימה השמורה בטלפון: עברו ל"המלצות ושת"פ".');setQ([TO_PM]);return}
  var r=offSearch(raw);
  if(r.none){bub('bot','אין כרגע חיבור לאינטרנט, ועוד אין בטלפון רשימה שמורה של העסקים. פתחו את ציטי פעם אחת עם אינטרנט, והרשימה תישמר לשימוש גם בלי חיבור.');return}
  if(!r.list.length){bub('bot','אין כרגע חיבור לאינטרנט. חיפשתי ברשימה השמורה ולא מצאתי עסק שמתאים ל"'+raw.slice(0,40)+'". נסו לכתוב מילה אחרת, למשל: צלם, משכנתא, שיפוצים.');setQ(['צלם','משכנתא','שיפוצים','רואה חשבון']);return}
  bub('bot',(COLLAB?'בלי אינטרנט אני לא יכול להציע שיתופי פעולה, רק לחפש עסקים לפי מילה. ':'')+'אין כרגע חיבור לאינטרנט, אז חיפשתי ברשימה השמורה בטלפון (מעודכנת ל־'+offDate(r.t)+'). אלה העסקים שמתאימים:');
  var d=document.createElement('div');d.className='cbub bot offres';
  d.innerHTML=r.list.map(function(b){var ph=String(b.phone||'').replace(/\D/g,''),wa=ph.length>=9?'https://wa.me/972'+ph.replace(/^972/,'').replace(/^0/,'')+'?text='+encodeURIComponent('שלום, הגעתי אליך דרך ציטי של קהילת פלוס מינוס. '+raw.slice(0,150)):'';
   return '<div class="offc"><b>'+offEsc(b.name)+'</b><small>'+offEsc(b.field)+'</small><p>'+offEsc(String(b.services||'').slice(0,140))+'</p><div class="offa">'+(ph.length>=9?'<a class="offt" href="tel:'+ph+'">התקשרו</a>':'')+(wa?'<a class="offw" href="'+wa+'" target="_blank" rel="noopener">וואטסאפ</a>':'')+'</div></div>'}).join('')+'<p class="offn">שיחת טלפון עובדת גם בלי אינטרנט. הודעת וואטסאפ תישלח כשיחזור החיבור.</p>';
  clog.appendChild(d);var an=d.previousElementSibling||d;setTimeout(function(){clog.scrollTop=an.getBoundingClientRect().top-clog.getBoundingClientRect().top+clog.scrollTop-8},30);setQ(['צלם','משכנתא','שיפוצים'])})}
window.addEventListener('online',function(){AI=!!CITI_API;offSave(true)});
function reply(raw){var q=norm(raw);
 if(!navigator.onLine)return offReply(raw);
 if(PMG&&raw.trim()!=='יצירת קשר'){st=null;return AI?askAI(raw):offReply(raw)} /* במאגר ובשת"פ: תמיד ציטי החכם (לא סלוגנים מקומיים) */
 if(AI&&!st&&!KEEP.test(q)&&DEF.indexOf(raw.trim())<0&&NOTNAME.indexOf(raw.trim())<0)return askAI(raw);
 localReply(raw)}
var APP=window.CITI_APP,PMG=/[?&]pm(=|&|$)/.test(location.search)||(APP&&(function(){try{return localStorage.getItem('citi-app-mode')!=='yo'}catch(e){return true}})()),PMSW=false,COLLAB=!!(APP&&(function(){try{return localStorage.getItem('citi-app-mode')==='co'}catch(e){return false}})()),TO_PM='🤝 עסקים מהקהילה ושת"פ',TO_YO='חזרה לעוזר של יוסי',TO_FO='פורום בעלי העסקים בתחום שלי';
function setPM(on){PMG=on;PMSW=on;if(window.__appMode)window.__appMode(on);var h=document.querySelector('.chath b');if(h)h.textContent=on?'ציטי, העוזר של עסקי פלוס מינוס':'ציטי, העוזר של יוסי';var pp=document.getElementById('chatpop'),ff=document.getElementById('chatfs');if(on&&pp&&ff&&!pp.classList.contains('full')&&!window.CITI_APP)ff.click();resetChat()}window.__setPM=setPM;window.__getPM=function(){return PMG};window.__getMode=function(){return PMG?(COLLAB?'co':'pm'):'yo'};window.__setMode=function(m){if(window.__histFlush)window.__histFlush();COLLAB=m==='co';setPM(m!=='yo')};
window.__resetChat=function(){resetChat()};
function resetChat(){var NM=String((PROF()||{}).n||'').slice(0,30);
 cg++;chain=Promise.resolve();st=null;lastName='';HIST=[];told=false;clog.innerHTML='';typing(false);setQ([]);
 if(PMG){var hf=null;try{hf=JSON.parse(localStorage.getItem('pm-citi-hand')||'null');localStorage.removeItem('pm-citi-hand')}catch(e){}
  if(hf&&Array.isArray(hf.hist)&&hf.hist.length&&Date.now()-hf.at<3600000){var g0=cg,H=hf.hist.filter(function(h){return h&&typeof h.t==='string'}).slice(-8),wa=(Array.isArray(hf.wa)?hf.wa:[]).filter(function(x){return x&&typeof x.n==='string'&&/^https:\/\/wa\.me\/\d+\?text=/.test(x.u)}).slice(0,4);
   HIST=H.map(function(h){return {r:h.r==='u'?'u':'a',t:h.t.slice(0,1200)}});
   chain=chain.then(function(){if(g0!==cg)return;H.forEach(function(h,i){if(h.r==='u')bub('user',h.t);else bub('bot',{t:String(h.b||h.t).slice(0,1600),isB:1,wa:i===H.length-1?wa:[],used:[]})})});
   return say(['ממשיכים מאיפה שעצרנו במאגר העסקים. אפשר לשאול שאלת המשך, לבקש עוד המלצות או לפרט מה בדיוק אתם צריכים.'],['עוד המלצות','איך לבחור ביניהם?','יצירת קשר'].concat(PMSW&&!APP?[TO_YO]:[]))}
  if(COLLAB)return say([(NM?'שלום '+NM+'! ':'שלום! ')+'כאן מוצאים שותפים לשיתופי פעולה והפניות הדדיות מתוך עסקי קהילת פלוס מינוס.','ספרו לי מה העסק שלכם, ואציע עם אילו עסקים מהקהילה כדאי לכם לעשות שת"פ, למה, ומה להציע להם.'],(APP&&(PROF()||{}).f?[TO_FO]:[]).concat(['אני צלם אירועים','יש לי חנות בגדים','אני רואה חשבון','אני מעצבת גרפית']));
  return say([(NM?'שלום '+NM+'! ':'שלום לחברי קהילת פלוס מינוס! ')+'אני ציטי, העוזר הדיגיטלי של עסקי פלוס מינוס.','ספרו לי מה אתם מחפשים, ואמליץ לכם על בעלי מקצוע ועסקים מהקהילה, עם קישור ישיר לוואטסאפ שלהם.'+(APP?'':' אפשר גם לשאול איך לקדם את העסק או עם מי כדאי לעשות שיתוף פעולה.')],(APP&&(PROF()||{}).f?[TO_FO]:[]).concat(['אני מחפש צלם','צריך רואה חשבון','מי בונה אתרים?']).concat(APP?[]:['עם מי לעשות שת"פ?']).concat(['יצירת קשר']).concat(PMSW&&!APP?[TO_YO]:[]));}
 say([(NM?'שלום '+NM+', ':'שלום, ')+'אני ציטי, העוזר הדיגיטלי של יוסי ציטרון. אפשר לשאול אותי כל שאלה על העסק שלכם: יזמות, ניהול, שיווק, מיתוג, מכירות ותמחור, וגם על יוסי ועל השירותים שלו.','אפשר לכתוב חופשי, גם עם שגיאות. אני אבין.','מחפשים בעל מקצוע או שיתוף פעולה? יש לי מאגר של עסקים מקהילת פלוס מינוס. לחצו על "'+TO_PM+'".'],[TO_PM].concat(DEF))}
$('#chatform').onsubmit=function(e){e.preventDefault();var inp=$('#chatin'),v=inp.value.trim();if(!v)return;inp.value='';ask(v.slice(0,200))};
$('#chatreset').onclick=resetChat;
/* היסטוריית שיחות (באפליקציה): נשמרת רק בטלפון */
if(window.CITI_APP)(function(){
 var HK='citi-convs',cur=null,hT;
 function hLoad(){try{var a=JSON.parse(localStorage.getItem(HK)||'[]');return Array.isArray(a)?a:[]}catch(e){return []}}
 function hStore(a){for(var n=30;n>=3;n=Math.floor(n/2)){try{localStorage.setItem(HK,JSON.stringify(a.slice(0,n)));return}catch(e){}}}
 function hSave(){var u=clog.querySelector('.cbub.user');if(!u)return;var c=clog.cloneNode(true);[].forEach.call(c.querySelectorAll('#chtyp,.cspk'),function(x){x.remove()});
  if(!cur)cur={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),m:PMG?(COLLAB?'co':'pm'):'yo'};
  var a=hLoad().filter(function(x){return x.id!==cur.id});
  a.unshift({id:cur.id,m:cur.m,ti:u.textContent.trim().slice(0,70),t:Date.now(),h:c.innerHTML,hi:HIST.slice(-12)});hStore(a)}
 new MutationObserver(function(){clearTimeout(hT);hT=setTimeout(hSave,500)}).observe(clog,{childList:true,subtree:true});window.__histFlush=function(){clearTimeout(hT);hSave()};
 var rc0=resetChat;resetChat=function(){clearTimeout(hT);hSave();cur=null;return rc0.apply(this,arguments)};$('#chatreset').onclick=resetChat;
 function ttl(on){var h=document.querySelector('.chath b');if(h)h.textContent=on?'ציטי, העוזר של עסקי פלוס מינוס':'ציטי, העוזר של יוסי'}
 function hOpen(id){var c=hLoad().filter(function(x){return x.id===id})[0];if(!c)return;clearTimeout(hT);hSave();
  cg++;chain=Promise.resolve();st=null;typing(false);COLLAB=c.m==='co';PMG=c.m!=='yo';PMSW=PMG;if(window.__appMode)window.__appMode(PMG);ttl(PMG);
  clog.innerHTML=c.h;HIST=Array.isArray(c.hi)?c.hi:[];cur={id:c.id,m:c.m||'yo'};setQ(PMG?['עוד המלצות','יצירת קשר']:DEF);
  hClose();setTimeout(function(){clog.scrollTop=clog.scrollHeight},30)}
 var IC={h:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  fo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/></svg>',
  u:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  d:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>'};
 var hb=document.createElement('button');hb.type='button';hb.className='hbtn';hb.setAttribute('aria-label','השיחות שלי');hb.innerHTML=IC.h+'<span>היסטוריה</span>';
 var rs=$('#chatreset');rs.parentNode.insertBefore(hb,rs);
 /* תפריט אחד במקום שני כפתורים */
 var mb=document.createElement('button');mb.type='button';mb.className='mbtn fobtn';mb.setAttribute('aria-label','פורום בעלי עסקים בתחום שלי');mb.title='פורום בעלי עסקים';
 mb.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 6.5A3.5 3.5 0 0 1 7.5 3h11A3.5 3.5 0 0 1 22 6.5v6a3.5 3.5 0 0 1-3.5 3.5H11l-4.6 3.8c-.5.4-1.2 0-1.2-.6V16A3.5 3.5 0 0 1 4 12.5z" fill="#5B3FE0"/><path d="M13 19.5V18h6a5 5 0 0 0 5-5v-2.5h.5A3.5 3.5 0 0 1 28 14v6a3.5 3.5 0 0 1-3.5 3.5h-.7V27c0 .6-.7 1-1.2.6l-4.6-4.1h-1.5A3.5 3.5 0 0 1 13 20z" fill="#FFC21A"/><circle cx="9" cy="9.5" r="1.4" fill="#fff"/><circle cx="13" cy="9.5" r="1.4" fill="#fff"/><circle cx="17" cy="9.5" r="1.4" fill="#fff"/></svg>';
 rs.parentNode.insertBefore(mb,hb);
 var mn=document.createElement('div');mn.className='mmenu';mn.hidden=true;mn.setAttribute('role','menu');
 mn.innerHTML='<button type="button" role="menuitem" data-a="prof">'+IC.u+'הפרופיל שלי</button><button type="button" role="menuitem" data-a="hist">'+IC.h+'השיחות שלי</button><button type="button" role="menuitem" data-a="new"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>שיחה חדשה</button><button type="button" role="menuitem" data-a="forum" class="mfo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>פורום בעלי עסקים<i class="mfo-ok" hidden>מאומת ✓</i></button><button type="button" role="menuitem" data-a="adm" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>לוח ניהול</button>';
 $('#chatpop').appendChild(mn);
 function mClose(){mn.hidden=true;if(window.__pb)__pb.setAttribute('aria-expanded','false')}
 function mToggle(e){e.stopPropagation();var o=mn.hidden;var ms=mn.querySelector('.msw');if(ms)ms.remove();var PLs=PLIST();if(o&&PLs.length>1){var cp=PROF()||{},d=document.createElement('div');d.className='msw';d.innerHTML='<small>העסקים שלי</small>'+PLs.map(function(x){var on=x.id===cp.id;return '<button type="button" role="menuitemradio" aria-checked="'+on+'" data-ps="'+esc(x.id)+'"'+(on?' class="on"':'')+'>'+AVI(AV(x))+esc(PNM(x))+(on?' ✓':'')+'</button>'}).join('');mn.insertBefore(d,mn.firstChild)}try{var fo=JSON.parse(localStorage.getItem('citi-forum')||'{}')||{};mn.querySelector('[data-a=adm]').hidden=!fo.adm;var mf=mn.querySelector('.mfo');mf.classList.toggle('ok',!!fo.token);mf.querySelector('.mfo-ok').hidden=!fo.token}catch(er){}mn.hidden=!o;e.currentTarget.setAttribute('aria-expanded',String(o));if(o){var f=mn.querySelector('button');if(f)f.focus()}}
 if(window.CITI_APP){var cav=document.querySelector('#chatpop .chatav img');if(cav){cav.src='img/citi/t-svc.webp';cav.removeAttribute('width');cav.removeAttribute('height')}}
 mb.onclick=function(){mClose();if(window.__foOpen)window.__foOpen()};
 mn.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.z){ZS(b.dataset.z,1);return}mClose();if(b.dataset.ps){pSwitch(b.dataset.ps);return}if(b.dataset.a==='new')resetChat();else if(b.dataset.a==='prof')pOpen();else if(b.dataset.a==='forum')window.__foOpen();else if(b.dataset.a==='adm')window.__foOpen('admin');else hb.click()});
 document.addEventListener('click',function(e){if(!mn.hidden&&!mn.contains(e.target))mClose()});
 mn.addEventListener('keydown',function(e){if(e.key==='Escape'){mClose();if(window.__pb)__pb.focus()}});
 var pan=document.createElement('div');pan.className='hpan';pan.hidden=true;pan.setAttribute('role','dialog');pan.setAttribute('aria-label','השיחות שלי');
 $('#chatpop').appendChild(pan);
 function esc(x){return String(x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
 function when(t){var d=new Date(t),n=new Date(),hm=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);if(d.toDateString()===n.toDateString())return 'היום, '+hm;var y=new Date(n);y.setDate(n.getDate()-1);if(d.toDateString()===y.toDateString())return 'אתמול, '+hm;return d.getDate()+'/'+(d.getMonth()+1)+', '+hm}
 function hDraw(){var a=hLoad(),op=[].map.call(pan.querySelectorAll('details[open]>summary'),function(x){return x.className}),sy=pan.scrollTop;
  pan.innerHTML='<div class="hph"><b>השיחות שלי</b><button type="button" class="hx" aria-label="סגירה">'+IC.x+'</button></div>'+
   (a.length?[['yo','ייעוץ עסקי'],['pm','אנשי מקצוע'],['co','שת"פ עסקי']].map(function(g){var l=a.filter(function(c){return (c.m||'yo')===g[0]});return l.length?'<details class="hgd"><summary class="hg '+g[0]+'">'+g[1]+'<span>'+l.length+'</span><svg class="hch" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></summary><ul class="hl">'+l.map(function(c){return '<li><button type="button" class="ho" data-id="'+esc(c.id)+'"><b>'+esc(c.ti)+'</b><small>'+when(c.t)+'</small></button><button type="button" class="hd" data-id="'+esc(c.id)+'" aria-label="מחיקת השיחה">'+IC.d+'</button></li>'}).join('')+'</ul></details>':''}).join('')+'<button type="button" class="hall">מחיקת כל השיחות</button>'
   :'<p class="he">עוד אין שיחות שמורות. כל שיחה עם ציטי תישמר כאן.</p>')+'<p class="hn">השיחות נשמרות רק בטלפון שלך.</p>';
  [].forEach.call(pan.querySelectorAll('details>summary'),function(x){if(op.indexOf(x.className)>=0)x.parentNode.open=true});pan.scrollTop=sy}
 function hClose(){pan.hidden=true;hb.setAttribute('aria-expanded','false')}
 hb.onclick=function(){clearTimeout(hT);hSave();hDraw();pan.hidden=false;hb.setAttribute('aria-expanded','true')};
 pan.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.classList.contains('hx'))return hClose();
  if(b.classList.contains('ho'))return hOpen(b.dataset.id);
  if(b.classList.contains('hd')){hStore(hLoad().filter(function(x){return x.id!==b.dataset.id}));if(cur&&cur.id===b.dataset.id)cur=null;return hDraw()}
  if(b.classList.contains('hall')&&confirm('למחוק את כל השיחות השמורות?')){try{localStorage.removeItem(HK)}catch(er){}cur=null;hDraw()}});
 /* הפרופיל שלי: נשמר רק בטלפון, וציטי מתאים אליו את התשובות */
 var PK='citi-prof',FDEF={events:'o1',health:'p12',beauty:'p11',build:'o6',tech:'o2',food:'o3',trade:'o10',fin:'o7',biz:'p8',law:'o5',re:'o6',mkt:'o8',travel:'o9'},FIELDS=PMCAT.L.map(function(c){return [FDEF[c[0]]||'o12',c[1]]}).concat([['o12','אחר']]),
  GRPI={events:['g1','p1','m8','f1','p6','o1'],health:['m1','p12','p10','p15','m7','o11'],beauty:['p11','f9','g9','f4','o12'],build:['m9','g6','p7','f6','p14','o6'],tech:['m6','g2','p2','f2','o2'],food:['g3','p4','p13','f3','o3'],trade:['g9','m4','f9','o10','m2','g4','f4','o4'],fin:['p5','g7','f7','m3','o7'],biz:['p8','m3','g7','p5','o7'],law:['g5','p16','f5','o5'],re:['m3','p8','o6'],mkt:['p3','p9','m5','o8'],travel:['m3','g8','f8','o9']},
  GRP=PMCAT.L.map(function(c){return GRPI[c[0]]||['o12']}).concat([['o12']]),
  ICONS=[].concat.apply([],GRP).filter(function(x,i,a){return a.indexOf(x)===i}),
  AV=function(p){var f=p&&FIELDS.filter(function(x){return x[1]===p.f})[0];return p&&/^[opfgm]\d{1,2}$/.test(p.ic||'')?p.ic:f?f[0]:'o12'},
  ICB=function(x,ic){return '<button type="button" role="radio" aria-checked="'+(x===ic)+'" class="'+(x===ic?'on':'')+'" data-ic="'+x+'" aria-label="דמות">'+AVI(x)+'</button>'},
  SXF=function(id,x){if(!x||id[0]==='o')return true;var w=/^[fg]/.test(id)||/^p(9|1[0-2])$/.test(id);return x==='w'?w:!w},
  GF=function(i,x){return GRP[i].filter(function(id){return SXF(id,x)})},
  FSH=function(i){return FIELDS[i][1].split(/[ ,]/)[0]},
  ICR=function(i,ic,sx){var g=GF(i,sx),x=g.indexOf(ic)>=0?ic:g[0];return '<button type="button" class="prf-g'+(g.indexOf(ic)>=0?' has':'')+'" data-g="'+i+'" aria-label="דמויות '+esc(FIELDS[i][1])+'">'+AVI(x)+'<span>'+esc(FSH(i))+'</span></button>'},
  ICH=function(fv,ic,sx){var k=FIELDS.map(function(x){return x[1]}).indexOf(fv);if(k===FIELDS.length-1)k=-1;
   var o=[];GRP.forEach(function(g,i){if(i!==k&&i<GRP.length-1)o.push(ICR(i,ic,sx))});
   return (k>=0?'<div class="prf-s">מתאימות לתחום שלך</div><div class="prf-ic">'+GF(k,sx).map(function(x){return ICB(x,ic)}).join('')+'</div><div class="prf-s">דמויות מתחומים אחרים (לחיצה לבחירה)</div>':'<div class="prf-s">לחיצה על תחום תפתח את הדמויות שלו</div>')+'<div class="prf-ic prf-gs">'+o.join('')+'</div><div class="prf-sub" hidden></div>'},
  AVI=function(id){return '<img src="img/av/'+id+'.webp" alt="" width="96" height="96" loading="lazy" decoding="async">'},
  STAGES=['רק מתחיל/ה','פעיל/ה עד שנתיים','עסק ותיק'];
 /* תחומים חדשים: מי שכותב תחום שאין ברשימה נספר בגיליון. תחום מבוקש (3 משתמשים) נכנס לרשימה כאן */
 var CAT_URL=BIZ_LIST.replace('?list=1','');
 function CATS(){try{var a=JSON.parse(localStorage.getItem('citi-cats')||'[]');return Array.isArray(a)?a.filter(function(x){return typeof x==='string'}).slice(0,30):[]}catch(e){return []}}
 function CHIDE(){try{var a=JSON.parse(localStorage.getItem('citi-cats-hide')||'[]');return Array.isArray(a)?a:[]}catch(e){return []}}
 function FL(){var hd=CHIDE(),o=FIELDS.slice(0,-1).filter(function(x){return hd.indexOf(x[1])<0}),have=o.map(function(x){return x[1]});CATS().forEach(function(c){if(have.indexOf(c)<0&&hd.indexOf(c)<0){o.push(['o12',c]);have.push(c)}});return o.concat([FIELDS[FIELDS.length-1]])}
 function catLoad(){return fetch(CAT_URL+'?cats=1').then(function(r){return r.json()}).then(function(j){if(j&&Array.isArray(j.cats))try{localStorage.setItem('citi-cats',JSON.stringify(j.cats.slice(0,30)));localStorage.setItem('citi-cats-hide',JSON.stringify((j.hide||[]).slice(0,40)))}catch(e){}}).catch(function(){})}
 function catSend(t){var k='citi-cat-sent';if(localStorage.getItem(k)===t||FL().some(function(x){return x[1]===t}))return;try{localStorage.setItem(k,t)}catch(e){}
  try{fetch(CAT_URL,{method:'POST',mode:'no-cors',body:new URLSearchParams({mode:'cat',name:t})})}catch(e){}}
 /* מילוי אוטומטי: מהטופס של הוספת העסק (נשמר בטלפון), או לפי מספר הטלפון מהמאגר הציבורי */
 var NPH=function(x){var d=String(x||'').replace(/\D/g,'');if(d.indexOf('972')===0)d='0'+d.slice(3);return d};
 function BIZ(){try{var b=JSON.parse(localStorage.getItem('citi-biz')||'null');return b&&typeof b==='object'&&b.name?b:null}catch(e){return null}}
 // עסק מהמאגר לפי מייל (Apps Script ?find=, מחזיר פרטים ציבוריים בלבד)
 function bizByMail(m){var t=new Promise(function(r){setTimeout(function(){r(null)},8000)});return Promise.race([t,fetch(CAT_URL+'?find='+encodeURIComponent(String(m||'').trim())).then(function(r){return r.json()}).then(function(j){return j&&j.ok&&j.found&&j.biz&&j.biz.name?j.biz:null}).catch(function(){return null})])}
 // משלים בפרופיל רק שדות ריקים מפרטי העסק במאגר
 function profMerge(B){if(!B)return PROF();var p=PROF()||{},v=function(x){return String(x||'').replace(/\s+/g,' ').trim()};
  if(!p.b&&v(B.name))p.b=v(B.name).slice(0,60);if(!p.s&&v(B.services))p.s=v(B.services).slice(0,300);if(!p.a&&v(B.audience))p.a=v(B.audience).slice(0,200);
  if(!p.r){var loc=String(B.contact||'').split(/[·|,\n]/).map(function(x){return x.trim()}).filter(function(x){return x&&!/@|www\.|https?:|\.co|\.com|\d{6}/i.test(x)})[0];if(loc)p.r=loc.slice(0,60)}
  if(!p.f){var bf=bizField(B);if(bf&&FL().some(function(x){return x[1]===bf}))p.f=bf}
  if(!p.n){var nm=v(String(B.name).split(/ [–-] /)[0]);if(nm&&nm.length<=40)p.n=nm}if(!p.p&&NPH(B.phone).length>=9)p.p=NPH(B.phone);
  try{localStorage.setItem(PK,JSON.stringify(p))}catch(e){}if(typeof pDrawBtn==='function')pDrawBtn();return p}
 function bizFind(ph,cb){var n=NPH(ph),hit=function(rows){return (rows||[]).filter(function(r){return n.length>=9&&NPH(r.phone)===n})[0]||null};
  var c=null;try{c=JSON.parse(localStorage.getItem(OFF_KEY)||'null')}catch(e){}var h=c&&hit(c.rows);if(h)return cb(h);
  fetch(BIZ_LIST).then(function(r){return r.json()}).then(function(d){cb(d&&d.ok?hit(d.rows):null)}).catch(function(){cb(null)})}
 // התחומים והשיוך מגיעים מ־cats.js (משותף לאתר, למאגר ולפורום). שמות ישנים מתורגמים לחדשים
 var FRET=['חינוך והדרכה','מסחר ושירותים','מסחר ושירותים נוספים'];
 function fNorm(x){x=String(x||'').trim();if(!x||x==='אחר')return x;if(FRET.indexOf(x)>=0)return 'אחר';if(FL().some(function(y){return y[1]===x}))return x;var y=PMCAT.field(x);return y===PMCAT.OTHER?x:y}
 function bizField(r){return PMCAT.of(r)}
 function pFill(B,only){var fm=pp.querySelector('.prf');if(!fm||!B)return;var E=fm.elements,set=function(k,v){v=String(v||'').replace(/\s+/g,' ').trim();if(v&&!(only&&String(E[k].value).trim()))E[k].value=v.slice(0,+E[k].getAttribute('maxlength')||200)};
  if(NPH(B.phone).length>=9)set('p',NPH(B.phone));if(!only){var nm=String(B.name||'').split(/ [–-] /)[0].trim();if(nm.length<=30)set('n',nm)}else if(!E.n.value.trim()){var nm2=String(B.name||'').split(/ [–-] /)[0].trim();if(nm2.length<=30)set('n',nm2)}
  set('b',B.name);set('s',B.services);set('a',B.audience);
  var loc=String(B.contact||'').split(/[·|,\n]/).map(function(x){return x.trim()}).filter(function(x){return x&&!/@|www\.|https?:|\.co|\.com|\d{6}/i.test(x)})[0];set('r',loc);
  var bf=bizField(B);if(bf&&!(only&&E.f.value)){var ok=bf==='אחר'||FL().some(function(x){return x[1]===bf});E.f.value=ok?bf:'אחר';if(!ok){fm.querySelector('.prf-x').hidden=false;set('fx',bf)}E.f.dispatchEvent(new Event('change',{bubbles:true}))}}
 // טלפון או מייל בפרופיל: מחפשים את העסק במאגר וממלאים שדות ריקים
 function pLook(x){var v=String(x.value||'').trim(),am=pp.querySelector('.prf-afm'),isM=/@/.test(v),E=pp.querySelector('.prf').elements;if(!v){am.textContent='כתבו טלפון או מייל של העסק';x.focus();return}if(isM?!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v):NPH(v).length<9){am.textContent=isM?'המייל לא נראה תקין':'נא לכתוב מספר טלפון מלא';return}
  var vm='';try{vm=localStorage.getItem('citi-fo-mail')||''}catch(e){}
  if(FOK()&&vm&&(isM?vm.toLowerCase()===v.toLowerCase():NPH(vm)===NPH(v)))return pLookGo(v);
  var o0={};fId(v,o0);if(!x.rs){try{var pd=JSON.parse(localStorage.getItem('citi-vc-pend')||'null');if(pd&&pd.x==='fill'&&Date.now()-pd.t<54e4&&pd.e===o0.email&&pd.p===o0.phone){o0.mask=pd.m||'';o0.ctx='fill';o0.name=String(E.n.value||'').trim();o0.field=fNorm(String(E.f.value||''))||'אחר';am.className='prf-afm';am.textContent='הקוד כבר נשלח. הזינו את הקוד מהמייל האחרון.';return pCode(o0,pLook.q=v)}}catch(e){}}
  if(pLook.busy)return;pLook.busy=1;setTimeout(function(){pLook.busy=0},8000);
  am.className='prf-afm';am.textContent='מחפשים את העסק שלך במאגר…';var q=pLook.q=v,bt=pp.querySelector('.prf-afb');
  (isM?function(y,cb){bizByMail(y).then(cb)}:bizFind)(v,function(B){if(pLook.q!==q||pp.hidden)return;
   if(!B){am.textContent='לא מצאנו את העסק במאגר. אפשר למלא את הפרטים ידנית.';return}
   var o={};fId(v,o);o.name=String(E.n.value||'').trim()||String(B.name||'').split(/ [–-] /)[0].trim().slice(0,40);
   var f=fNorm(String(E.f.value||bizField(B)||''));o.field=f||'אחר';o.biz=B.name||'';o.ctx='fill';
   am.textContent='שולחים קוד למייל של העסק…';
   fSendCode(o).then(function(j){if(pLook.q!==q)return;if(!j.ok){am.className='prf-afm bad';am.textContent=fErr(j);return}
    try{localStorage.setItem('citi-fo-mail',o.email||o.phone)}catch(e){}
    am.textContent='';pCode(o,q)}).catch(function(){am.className='prf-afm bad';am.textContent='אין חיבור כרגע. נסו שוב.'})})}
 // קוד האימות בתוך קופסת המילוי (בלי חלון נפרד)
 function pCode(o,q){var bx=pp.querySelector('.prf-auto'),am=pp.querySelector('.prf-afm'),old=bx.querySelector('.prf-cd');if(old)old.remove();
  var d=document.createElement('div');d.className='prf-cd';
  d.innerHTML='<label>הקוד שנשלח אל <span dir="ltr">'+esc(fTo(o))+'</span><input name="cd" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="one-time-code" dir="ltr" placeholder="6 ספרות"></label><button type="button" class="prf-cdb">אישור</button><small>במייל יש גם כפתור "לאישור בלחיצה". לא הגיע? כדאי לבדוק בספאם. <button type="button" class="prf-rs">שליחה מחדש</button></small>';
  bx.appendChild(d);var c=d.querySelector('input'),b=d.querySelector('button');setTimeout(function(){c.focus()},40);
  var go=function(){var code=c.value.replace(/\D/g,'');if(code.length!==6){am.className='prf-afm bad';am.textContent='הקוד הוא 6 ספרות';c.focus();return}
   b.disabled=true;am.className='prf-afm';am.textContent='בודקים…';
   fpost({mode:'fver',email:o.email,phone:o.phone,code:code}).then(function(j){b.disabled=false;if(!j.ok){am.className='prf-afm bad';am.textContent=fErr(j);c.value='';c.focus();return}
    fVerOk(o,j);FOset({token:j.token,id:j.id,n:j.n,f:j.f,adm:!!j.adm});d.remove();pVB();FOREF();fSync(PROF());pLookGo(o.email||o.phone)})
   .catch(function(){b.disabled=false;am.className='prf-afm bad';am.textContent='אין חיבור כרגע. נסו שוב.'})};
  d.querySelector('.prf-rs').onclick=function(){var x=pp.querySelector('[name=af]');x.rs=1;pLook.busy=0;try{localStorage.removeItem('citi-vc-pend')}catch(e){}d.remove();pLook(x);x.rs=0};b.onclick=go;c.addEventListener('input',function(){c.value=c.value.replace(/\D/g,'').slice(0,6);if(c.value.length===6)go()});
  c.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();go()}})}
 // הדבקת קוד מהלוח (אם הדפדפן מאפשר); אחרת הסבר קצר
 function vcPaste(c,go){var am=function(t){var l=c.closest('.prf-cd')?pp.querySelector('.prf-afm'):c.closest('form').querySelector('.fo-vl');if(l){l.textContent=t;l.className=l.className.replace(/ ?bad/,'')+' bad'}};
  try{navigator.clipboard.readText().then(function(t){var x=String(t||'').replace(/(\d)[\s\u200e\u200f-]+(?=\d)/g,'$1'),m=x.match(/(^|\D)(\d{6})(?!\d)/),d=m?m[2]:'';if(d){c.value=d;go()}else{am('בהעתקה אין קוד של 6 ספרות. העתיקו את הקוד מהמייל האחרון ונסו שוב.');c.focus()}}).catch(function(){am('לחיצה ארוכה על השדה ← הדבקה');c.focus()})}catch(e){am('לחיצה ארוכה על השדה ← הדבקה');c.focus()}}
 // כפתור "לאישור בלחיצה" מהמייל: ?vc=קוד. באותו דפדפן שבו ביקשו את הקוד – מאמתים לבד; אחרת מציגים את הקוד עם כפתור העתקה
 function vcLand(){var m=/[?&]vc=(\d{6})/.exec(location.search);if(!m)return;var code=m[1];
  try{history.replaceState(null,'',location.pathname+location.search.replace(/[?&]vc=\d{6}/,'').replace(/^&/,'?')+location.hash)}catch(e){}
  var P=null;try{P=JSON.parse(localStorage.getItem('citi-vc-pend')||'null')}catch(e){}if(P&&Date.now()-P.t>11*60000)P=null;
  var w=document.createElement('div');w.className='vc-land';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-label','אימות');document.body.appendChild(w);
  var close=function(){w.remove()};
  var showCode=function(note){w.innerHTML='<div class="vc-card"><h3>הקוד שלך</h3><p>'+esc(note)+'</p><div class="vc-num" dir="ltr">'+code+'</div><button type="button" class="vc-copy">העתקת הקוד</button><button type="button" class="vc-x">סגירה</button><p class="vc-st" role="status"></p></div>';
   w.querySelector('.vc-copy').onclick=function(){var st=w.querySelector('.vc-st');var ok=function(){st.textContent='✓ הקוד הועתק. חזרו למסך של הקוד והדביקו.'};
    try{navigator.clipboard.writeText(code).then(ok).catch(function(){st.textContent='לחיצה ארוכה על הקוד ← העתקה'})}catch(e){st.textContent='לחיצה ארוכה על הקוד ← העתקה'}};
   w.querySelector('.vc-x').onclick=close};
  if(/[?&]vk=1/.test(location.search)){try{history.replaceState(null,'',location.pathname+location.search.replace(/[?&]vk=1/,'').replace(/^&/,'?')+location.hash)}catch(e){}showCode('מעתיקים, חוזרים למסך של הקוד ומדביקים.');return}
  if(P&&P.x==='join'){showCode('מעתיקים את הקוד, חוזרים לטופס ההצטרפות ומדביקים אותו בתיבת האימות.');return}
  if(!P){showCode('נראה שביקשת את הקוד במכשיר או באפליקציה אחרת. אפשר להעתיק אותו ולהדביק שם.');return}
  w.innerHTML='<div class="vc-card"><h3>מאמתים…</h3></div>';var o={email:P.e,phone:P.p};
  fpost({mode:'fver',email:o.email,phone:o.phone,code:code}).then(function(j){if(!j.ok){showCode(j.error==='expired'?'הקוד כבר לא בתוקף או שכבר השתמשו בו. אפשר לבקש קוד חדש.':'לא הצלחנו לאמת אוטומטית. אפשר להעתיק את הקוד ולהדביק אותו.');return}
   fVerOk(o,j);FOset({token:j.token,id:j.id,n:j.n,f:j.f,adm:!!j.adm});FOREF();fSync(PROF());
   if(P.x==='fill'){close();pOpen();pLookGo(o.email||o.phone);return}
   w.innerHTML='<div class="vc-card"><h3>✓ החשבון אומת</h3><p>אפשר להמשיך בפורום.</p><button type="button" class="vc-copy">לפורום</button><button type="button" class="vc-x">סגירה</button></div>';
   w.querySelector('.vc-copy').onclick=function(){close();window.__foOpen&&window.__foOpen()};w.querySelector('.vc-x').onclick=close})
  .catch(function(){showCode('אין חיבור כרגע. אפשר להעתיק את הקוד ולהדביק אותו.')})}
 setTimeout(vcLand,600);
 function pLookGo(v,again){var am=pp.querySelector('.prf-afm'),isM=/@/.test(v),E=pp.querySelector('.prf').elements;
  am.textContent='מחפשים את העסק שלך במאגר…';var q=pLook.q=v;
  (isM?function(y,cb){bizByMail(y).then(cb)}:bizFind)(v,function(r){if(pLook.q!==q||pp.hidden)return;
   if(isM)E.e.value=v;else E.p.value=NPH(v);
   if(!r){am.textContent='לא מצאנו את העסק במאגר. אפשר למלא את הפרטים ידנית.';return}
   // עסק אחר מהעסק השמור: פותחים לו פרופיל נוסף (או עוברים אליו אם כבר שמור)
   var cur=PROF(),SB=function(x){return x&&x.b&&NB(x.b)===NB(r.name||'')};
   if(!again&&pp.dataset.nw!=='1'&&cur&&cur.b&&!SB(cur)){var ex=PLIST().filter(SB)[0];
    if(ex){pSwitch(ex.id);pOpen();var a2=pp.querySelector('.prf-afm');if(a2)a2.textContent='✓ "'+ex.b+'" כבר שמור אצלך. עברת אליו.';return}
    pOpen(1);return pLookGo(v,1)}
   pFill(r,pp.dataset.nw==='1'?1:0);var m=r.email||r.mail||(String(r.contact||'').match(/[^\s@,|·]+@[^\s@,|·]+\.[a-z]{2,}/i)||[''])[0];if(m&&!isM)E.e.value=m;if(isM&&NPH(r.phone).length>=9)E.p.value=NPH(r.phone);
   if(pp.dataset.nw==='1'){am.textContent='✓ מצאנו את "'+r.name+'" ומילאנו את הפרטים של העסק הנוסף. בודקים ולוחצים "הוספת העסק".';var sv=pp.querySelector('.prf-save');if(sv){sv.classList.add('prf-pulse');setTimeout(function(){sv.scrollIntoView({block:'center',behavior:'smooth'})},900)}}
   else am.textContent='✓ מצאנו את "'+r.name+'" ומילאנו את כל הפרטים. אפשר לשנות ולשמור.'})}
 // כמה עסקים לאותו בעלים: רשימת פרופילים בטלפון ומעבר מהיר ביניהם
 var PLK='citi-profs';
 function PLIST(){var L=[];try{L=JSON.parse(localStorage.getItem(PLK)||'[]')||[]}catch(e){}var p=PROF();
  if(p){if(!p.id){p.id='b'+Date.now().toString(36);try{localStorage.setItem(PK,JSON.stringify(p))}catch(e){}}var i=-1;L.forEach(function(x,k){if(x.id===p.id)i=k});if(i<0)L.unshift(p);else L[i]=p;try{localStorage.setItem(PLK,JSON.stringify(L))}catch(e){}}
  return L}
 function PNM(x){return x.b||x.f||x.n||'העסק שלי'}
 function pSwitch(id){var L=PLIST(),t=L.filter(function(x){return x.id===id})[0];if(!t)return;try{localStorage.setItem(PK,JSON.stringify(t))}catch(e){}pDrawBtn();pClose();
  var n=document.createElement('div');n.className='psw-t';n.setAttribute('role','status');n.textContent='עברת ל"'+PNM(t)+'". ציטי יתאים את התשובות לעסק הזה.';$('#chatpop').appendChild(n);setTimeout(function(){n.remove()},2600)}
 function pSwRow(nw){var L=PLIST(),p=PROF()||{};return '<div class="psw" role="group" aria-label="העסקים שלי">'+L.map(function(x){var on=!nw&&x.id===p.id;return '<button type="button" class="psw-b'+(on?' on':'')+'" data-ps="'+esc(x.id)+'"'+(on?' aria-current="true"':'')+'>'+AVI(AV(x))+'<span>'+esc(PNM(x))+'</span></button>'}).join('')+'<button type="button" class="psw-b psw-add'+(nw?' on':'')+'" data-pnew="1"'+(nw?' aria-current="true"':'')+'><b aria-hidden="true">+</b><span>'+(nw?'עסק חדש':'עסק נוסף')+'</span></button></div>'}
 var pb=document.createElement('button');pb.type='button';pb.className='pbtn';pb.setAttribute('aria-label','הפרופיל שלי והשיחות שלי');pb.setAttribute('aria-haspopup','menu');pb.setAttribute('aria-expanded','false');window.__pb=pb;mb.parentNode.insertBefore(pb,mb);
 function pDrawBtn(){PLIST();var p=PROF();pb.innerHTML=(p?AVI(AV(p)):IC.u)+(FOK()?'<i class="pver" aria-label="מאומת"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#1FAF5A" d="M12 1.5l2.6 1.9 3.2-.1 1 3 2.6 1.9-1 3 1 3-2.6 1.9-1 3-3.2-.1L12 22.5l-2.6-1.9-3.2.1-1-3-2.6-1.9 1-3-1-3 2.6-1.9 1-3 3.2.1z"/><path fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M7.8 12.3l2.8 2.8 5.6-5.8"/></svg></i>':'');pb.classList.toggle('has',!!p);pb.title=p&&p.n?p.n:'הפרופיל שלי'}
 pDrawBtn();window.__pDrawBtn=pDrawBtn;pb.onclick=mToggle;
 var pp=document.createElement('div');pp.className='hpan ppan';pp.hidden=true;pp.setAttribute('role','dialog');pp.setAttribute('aria-label','הפרופיל שלי');$('#chatpop').appendChild(pp);
 function pClose(){pp.hidden=true}
 // אימות בפרופיל (לא חובה): אחרי קוד מהמייל המשתמש מחובר לפורום, ומנהל מקבל גישה ללוח הניהול
 function pVB(){var v=pp.querySelector('.prf-vb');if(!v)return;var fo=null;try{fo=JSON.parse(localStorage.getItem('citi-forum')||'null')}catch(e){}
  if(fo&&fo.token){v.hidden=false;v.className='prf-vb on';v.innerHTML='<div class="prf-vh"><span class="prf-vi" aria-hidden="true">✓</span><div><b>'+(fo.adm?'מאומת · מנהל':'החשבון מאומת')+'</b><small>'+(fo.adm?'יש לך גישה מלאה לניהול הפורום והאפליקציה.':'אפשר לכתוב בפורום בלי אימות נוסף.')+'</small></div></div><div class="prf-vbtn"><button type="button" class="prf-fo">כניסה לפורום</button>'+(fo.adm?'<button type="button" class="prf-adm">לוח ניהול</button>':'')+'</div>'}
  else{v.className='prf-vb';v.hidden=true;v.innerHTML=''}}
 function pVerify(){var E=pp.querySelector('.prf').elements,em=String(E.e.value||'').trim()||String(E.p.value||'').trim();
  fVerify(null,{em:em,name:String(E.n.value||'').trim(),done:function(){pVB();FOREF();fSync(PROF());var l=pp.querySelector('.prf-afm');if(l)l.textContent=(FO()||{}).adm?'✓ אומת. נכנסת כמנהל.':'✓ החשבון אומת.'}})}
 function pOpen(nw){var P0=PROF()||{},p=nw?{n:P0.n,x:P0.x,e:P0.e}:P0,ic=nw?'':PROF()?AV(p):'',cust=!!(p.f&&FL().every(function(x){return x[1]!==p.f}));hClose();catLoad();
  var opt=function(l,v){return l.map(function(x){var t=Array.isArray(x)?x[1]:x;return '<option'+(t===v?' selected':'')+'>'+esc(t)+'</option>'}).join('')};
  pp.dataset.nw=nw?'1':'';
  pp.innerHTML='<div class="hph"><b>'+(nw?'הוספת עסק נוסף':'הפרופיל שלי')+'</b><button type="button" class="hx" aria-label="סגירה">'+IC.x+'</button></div>'+
   (PROF()?pSwRow(nw):'')+(nw?'<div class="prf-new" role="status"><span class="prf-newi" aria-hidden="true">+</span><div><b>פותחים פרופיל לעסק נוסף</b><small>ממלאים כאן את פרטי העסק החדש (או מילוי אוטומטי מהמאגר). העסק הקודם נשמר, ואפשר לעבור ביניהם בלחיצה.</small></div></div>':'')+'<p class="prf-i prf-top"'+(nw?' hidden':'')+'>ככה ציטי יכיר אותך, יפנה אליך בשם ויתאים את הרעיונות לעסק שלך.</p><div class="prf-vb"></div><form class="prf" novalidate>'+
   '<div class="prf-auto"><label>למילוי אוטומטי<input name="af" type="text" maxlength="120" inputmode="email" autocomplete="off" placeholder="טלפון או מייל"></label><button type="button" class="prf-afb">מילוי</button><small>אם העסק שלך במאגר, נשלח קוד למייל של העסק ונמלא את השאר לבד. לא מוצג לאף אחד.</small></div>'+
   '<p class="prf-afm" role="status"></p>'+
   '<label><span class="lbt">איך לקרוא לך?<b class="rq" aria-hidden="true">*</b></span><input name="n" required aria-describedby="prf-ne" maxlength="30" autocomplete="given-name" value="'+esc(p.n||'')+'"><small class="prf-err" id="prf-ne" role="alert"></small></label>'+
   '<label><span class="lbt">שם העסק <i class="opt">(רשות)</i></span><input name="b" maxlength="60" value="'+esc(p.b||'')+'"></label>'+
   '<label><span class="lbt">טלפון <i class="opt">(רשות)</i></span><input name="p" type="tel" dir="ltr" maxlength="20" autocomplete="tel" inputmode="tel" placeholder="050-1234567" value="'+esc(p.p||'')+'"></label>'+
   '<label><span class="lbt">מייל <i class="opt">(רשות)</i></span><input name="e" type="email" dir="ltr" maxlength="120" autocomplete="email" inputmode="email" placeholder="name@gmail.com" value="'+esc(p.e||'')+'"><small class="prf-sm">הטלפון והמייל לא מוצגים לאף אחד.</small></label>'+
   '<div class="prf-l">אני</div><div class="prf-sx" role="radiogroup">'+[['m','גבר'],['w','אישה']].map(function(x){return '<label><input type="radio" name="x" value="'+x[0]+'"'+(p.x===x[0]?' checked':'')+'><span>'+x[1]+'</span></label>'}).join('')+'</div>'+
   '<label>תחום<select name="f"><option value="">בחירה…</option>'+opt(FL(),cust?'אחר':p.f)+'</select></label>'+
   '<label class="prf-x"'+(cust?'':' hidden')+'>איזה תחום?<input name="fx" maxlength="40" placeholder="למשל: מוזיקה לאירועים" value="'+esc(cust?p.f:'')+'"></label>'+
   '<div class="prf-l">הדמות שלי</div><div class="prf-av" role="radiogroup" aria-label="הדמות שלי">'+ICH(p.f,ic,p.x)+'</div>'+
   '<label>מה העסק עושה?<textarea name="s" maxlength="200" rows="2" placeholder="למשל: צילום משפחות וילדים">'+esc(p.s||'')+'</textarea></label>'+
   '<label>מי הלקוחות שלך?<input name="a" maxlength="80" value="'+esc(p.a||'')+'"></label>'+
   '<label>אזור<input name="r" maxlength="40" value="'+esc(p.r||'')+'"></label>'+
   '<label>שלב העסק<select name="g"><option value="">בחירה…</option>'+opt(STAGES,p.g)+'</select></label>'+
   '<label>מה המטרה שלך עכשיו?<textarea name="o" maxlength="200" rows="2" placeholder="למשל: עוד לקוחות בחודשים הקרובים">'+esc(p.o||'')+'</textarea></label>'+
   '<button type="submit" class="prf-save">'+(nw?'הוספת העסק':'שמירה')+'</button>'+(PROF()&&!nw?'<button type="button" class="prf-del">'+(PLIST().length>1?'מחיקת העסק הזה':'מחיקת הפרופיל')+'</button>':'')+'</form><p class="hn">הפרופיל נשמר רק בטלפון שלך.</p>';
  pp.hidden=false;pp.scrollTop=0;pVB();if(nw){var vb0=pp.querySelector('.prf-vb');if(vb0)vb0.hidden=true;var nb0=pp.querySelector('.prf-new');if(nb0)nb0.classList.add('in')}if(!nw)(function(){var E=pp.querySelector('.prf').elements,vm='';try{vm=localStorage.getItem(VM)||''}catch(e){}var bz=BIZ()||{};if(!E.e.value){var m=/@/.test(vm)?vm:(String(bz.contact||'').match(/[^\s@,|·]+@[^\s@,|·]+\.[a-z]{2,}/i)||[''])[0];if(m)E.e.value=m}if(!E.p.value){var ph=NPH(bz.phone)||(/@/.test(vm)?'':NPH(vm));if(ph.length>=9)E.p.value=ph}})();if(!nw&&!PROF()&&BIZ()){pFill(BIZ());pp.querySelector('.prf-afm').textContent='מילאנו את הפרטים מהטופס של העסק שלך. אפשר לשנות.'}}
 pp.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.classList.contains('hx'))return pClose();
  if(b.classList.contains('prf-ver'))return pVerify();
  if(b.dataset.ps){if(b.classList.contains('on')&&!pp.dataset.nw)return;return pSwitch(b.dataset.ps)}
  if(b.dataset.pnew)return pOpen(1);
  if(b.classList.contains('prf-afb'))return pLook(pp.querySelector('[name=af]'));
  if(b.classList.contains('prf-fo')){pClose();return window.__foOpen()}
  if(b.classList.contains('prf-adm')){pClose();return window.__foOpen('admin')}
  var am=pp.querySelector('.prf-afm');
  if(b.dataset.g){var sb=pp.querySelector('.prf-sub'),gi=+b.dataset.g,op=sb.dataset.g===String(gi)&&!sb.hidden,cur=pp.querySelector('.prf-av [data-ic].on');[].forEach.call(pp.querySelectorAll('.prf-g'),function(x){x.classList.toggle('open',!op&&x===b)});
   sb.hidden=op;sb.dataset.g=gi;if(!op){sb.innerHTML='<div class="prf-ic">'+GF(gi,(pp.querySelector('[name=x]:checked')||{}).value).map(function(x){return ICB(x,cur?cur.dataset.ic:'')}).join('')+'</div>'}return}
  if(b.dataset.ic){[].forEach.call(pp.querySelectorAll('.prf-av [data-ic]'),function(x){var on=x.dataset.ic===b.dataset.ic;x.classList.toggle('on',on);x.setAttribute('aria-checked',String(on))});
   [].forEach.call(pp.querySelectorAll('.prf-g'),function(x){var g=GF(+x.dataset.g,(pp.querySelector('[name=x]:checked')||{}).value),h=g.indexOf(b.dataset.ic)>=0;x.classList.toggle('has',h);x.querySelector('img').src='img/av/'+(h?b.dataset.ic:g[0])+'.webp'});return}
  if(b.classList.contains('prf-del')&&PLIST().length>1){var cp=PROF();if(!confirm('למחוק את "'+PNM(cp)+'" מהעסקים שלך?'))return;var RL=PLIST().filter(function(x){return x.id!==cp.id});try{localStorage.setItem(PLK,JSON.stringify(RL));localStorage.setItem(PK,JSON.stringify(RL[0]))}catch(er){}pDrawBtn();pClose();return}
  if(b.classList.contains('prf-del')&&confirm('למחוק את הפרופיל? גם הכניסה לפורום תתנתק.')){try{localStorage.removeItem(PLK)}catch(er){}try{['citi-prof','citi-forum','citi-fo-seen','citi-fo-mail'].forEach(function(k){localStorage.removeItem(k)})}catch(er){}if(window.__foOut)window.__foOut();FOREF();pDrawBtn();pClose()}});
 pp.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.name==='af'){e.preventDefault();pLook(e.target)}});
 pp.addEventListener('change',function(e){if(e.target.name==='af')return;if(e.target.name==='f'){var x=pp.querySelector('.prf-x');x.hidden=e.target.value!=='אחר';if(!x.hidden)x.querySelector('input').focus()}if(e.target.name!=='f'&&e.target.name!=='x')return;var fm=pp.querySelector('.prf'),on=pp.querySelector('.prf-av [data-ic].on');pp.querySelector('.prf-av').innerHTML=ICH(fm.elements.f.value,on?on.dataset.ic:'',(fm.querySelector('[name=x]:checked')||{}).value)});
 pp.addEventListener('submit',function(e){e.preventDefault();var fm=e.target,p={};var miss=['n'].filter(function(k){return !String(fm.elements[k].value||'').trim()})[0];var ne=pp.querySelector('.prf-err');if(miss){ne.textContent='נא למלא שם';fm.elements[miss].setAttribute('aria-invalid','true');fm.elements[miss].focus();return}ne.textContent='';fm.elements.n.removeAttribute('aria-invalid');['n','b','f','s','a','r','g','o','p','e'].forEach(function(k){var v=String(fm.elements[k].value||'').trim();if(v)p[k]=v});if(p.p)p.p=NPH(p.p).length>=9?NPH(p.p):'';if(p.e&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p.e))delete p.e;if(!p.p)delete p.p;var sx=fm.querySelector('[name=x]:checked');if(sx)p.x=sx.value;var fx=String(fm.elements.fx.value||'').replace(/\s+/g,' ').trim().slice(0,40);if(p.f==='אחר'&&fx.length>1){p.f=fx;catSend(fx)}
  var on=pp.querySelector('.prf-av [data-ic].on');p.ic=on?on.dataset.ic:AV(p);var nw=pp.dataset.nw==='1';p.id=!nw&&PROF()&&PROF().id||'b'+Date.now().toString(36);if(nw){PLIST()}
  try{localStorage.setItem(PK,JSON.stringify(p));if(p.e)localStorage.setItem(VM,p.e)}catch(er){}pDrawBtn();pClose();fSync(p);
  if(!clog.querySelector('.cbub.user')){resetChat()}});
 /* ===== פורום בעלי עסקים לפי תחומים ===== */
 var FK='citi-forum',fd=null,fst=[],fq='',ftab='t',fme=null;
 function FO(){try{var o=JSON.parse(localStorage.getItem(FK)||'null');return o&&o.token?o:null}catch(e){return null}}
 function FOset(o){try{if(o)localStorage.setItem(FK,JSON.stringify(o));else localStorage.removeItem(FK)}catch(e){}}
 function fget(q){return fetch(CAT_URL+'?'+q).then(function(r){return r.json()})}
 function fpost(o){return fetch(CAT_URL,{method:'POST',body:new URLSearchParams(o)}).then(function(r){return r.json()})}
 function FF(){return FL().filter(function(x){return x[1]!=='אחר'}).map(function(x){return x[1]})}
 function fDef(){var f=(FO()||{}).f||(PROF()||{}).f||(BIZ()||{}).field||'';f=fNorm(f);return FF().indexOf(f)>=0?f:FF()[0]}
 function ago(t){var m=Math.round((Date.now()-t)/60000);return m<2?'עכשיו':m<60?'לפני '+m+' דק׳':m<1440?'לפני '+Math.round(m/60)+' שע׳':m<2880?'אתמול':new Date(t).toLocaleDateString('he-IL',{day:'numeric',month:'numeric'})}
 function PL(n,a,b){return n===1?a+(a==='תגובה'?' אחת':' אחד'):n+' '+b}
var VB='<svg class="fo-vf" viewBox="0 0 24 24" role="img" aria-label="מאומת"><path fill="#1FAF5A" d="M12 1.5l2.6 1.9 3.2-.1 1 3 2.6 1.9-1 3 1 3-2.6 1.9-1 3-3.2-.1L12 22.5l-2.6-1.9-3.2.1-1-3-2.6-1.9 1-3-1-3 2.6-1.9 1-3 3.2.1z"/><path fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M7.8 12.3l2.8 2.8 5.6-5.8"/></svg>';
 function fJIc(p){return p.ic||p.n?fAv(p.ic,p.n):'<span class="fo-av fo-av-t fo-av-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/><path d="m16 19 2 2 4-4"/></svg></span>'}
 function fAv(ic,n){return ic?'<span class="fo-av">'+AVI(ic)+'</span>':'<span class="fo-av fo-av-t" aria-hidden="true">'+esc(String(n||'?').replace(/^[\s'"=+\-@]+/,'').charAt(0)||'?')+'</span>'}
 var NB=function(x){return String(x||'').replace(/["'׳״`–—-]/g,' ').replace(/\s+/g,' ').trim().toLowerCase()};
 var FI={pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',reply:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>',q:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.5 4H5a2 2 0 0 0-2 2v6.5a2 2 0 0 0 2 2h1.2V18l3.6-3.5h5.7a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/><path d="M17.5 8.2H19a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-1v2.6l-2.9-2.6h-4.4a2 2 0 0 1-1.6-.8"/></svg>',ppl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8.5" cy="8" r="3.2"/><circle cx="16" cy="8.6" r="2.7"/><path d="M2.8 19.5c.5-3.4 2.9-5.4 5.7-5.4s5.2 2 5.7 5.4"/><path d="M14.6 14.3c.5-.2 1-.3 1.5-.3 2.4 0 4.4 1.8 4.9 4.8"/></svg>',back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
  chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 3 3 9-3 9 19-9z"/><path d="M6 12h16"/></svg>',
  trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  wa:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.1.1.6-.1 1.2z"/></svg>'};
 var fp=document.createElement('div');fp.className='hpan fpan';fp.hidden=true;fp.setAttribute('role','dialog');fp.setAttribute('aria-modal','true');fp.setAttribute('aria-labelledby','fo-ttl');$('#chatpop').appendChild(fp);
 var fcur={f:''};
 // ראש המסך: חזרה, כותרת וסגירה. הכותרת מקבלת פוקוס בכל מעבר מסך (נגישות)
 // הודעות חדשות: נשמר בטלפון כמה הודעות כבר נראו בכל דיון
 var SEENK='citi-fo-seen';
 function fSeenGet(){var o=null;try{o=JSON.parse(localStorage.getItem(SEENK)||'null')}catch(e){}if(!o||!o.base){o={base:Date.now(),d:{}};fSeenPut(o)}return o}
 function fSeenPut(o){try{localStorage.setItem(SEENK,JSON.stringify(o))}catch(e){}}
 function fSeen(id,n){var o=fSeenGet();o.d[id]=n;fSeenPut(o);fBadges()}
 function fMyF(){var p=PROF()||{},o=FO()||{},L=[p.f,o.f].filter(Boolean).map(fNorm);return L}
 function fNewN(x){if(!x||x.k==='main')return 0;var o=fSeenGet(),s=o.d[x.id];if(s==null)return (x.at||0)>o.base?Math.max(1,x.n||0):0;return Math.max(0,(x.n||0)-s)}
 function fNews(){if(!fd)return [];var o=fSeenGet(),F=fMyF(),adm=(FO()||{}).adm;return fd.topics.filter(function(x){return x.k!=='main'&&(adm||!F.length||F.indexOf(x.f)>=0||o.d[x.id]!=null)&&fNewN(x)>0}).sort(function(a,b){return b.at-a.at})}
 function fNewTotal(){return fNews().reduce(function(a,x){return a+fNewN(x)},0)}
 function fNewTag(S){var n=S.reduce(function(a,x){return a+fNewN(x)},0);return n?'<span class="fo-new">'+n+' חדשות</span>':''}
 function fNewsBtn(){var L=fNews();if(!L.length)return '';var n=L.reduce(function(a,x){return a+fNewN(x)},0);return '<button type="button" class="fo-newsbtn" data-go="news"><span class="fo-badge">'+n+'</span><span class="fo-cb"><b>מה חדש</b><small>'+PL(L.length,'דיון','דיונים')+' עם הודעות חדשות</small></span><span class="fo-go">'+FI.back+'</span></button>'}
 function fNewsView(_,keep){var L=fNews(),perm=('Notification' in window)?Notification.permission:'no';
  fShow(fHead('מה חדש','הודעות שעוד לא ראית',1)+'<div class="fo">'+(L.length?'<ul class="fo-list">'+L.map(function(x){var par=fd.topics.filter(function(y){return y.id===x.p})[0];return '<li class="fo-li"><button type="button" class="fo-card fo-dc" data-t="'+esc(x.id)+'">'+fAv(fd.ics&&fd.ics[x.u],x.by)+'<span class="fo-cb"><b>'+esc(x.t)+'</b><small>'+esc([x.f,par?par.t:''].filter(Boolean).join(' · '))+' · '+ago(x.at)+'</small></span>'+fAtTag(x.id)+'<span class="fo-new">'+fNewN(x)+' חדשות</span></button></li>'}).join('')+'</ul><button type="button" class="fo-link" data-go="readall">סימון הכל כנקרא</button>'
   :'<div class="fo-empty"><img src="img/citi-yay.webp" alt="" width="110" height="110"><b>אין הודעות חדשות</b><p>כשמישהו יכתוב בתחום שלך או בדיון שהשתתפת בו, זה יופיע כאן.</p></div>')+
   (perm==='default'?'<div class="fo-notif"><b>🔔 לקבל התראה בטלפון?</b><p>כשיש הודעה חדשה בתחום שלך, תקפוץ התראה.</p><button type="button" class="fo-cta fo-wide" data-go="notif">הפעלת התראות</button></div>':perm==='denied'?'<p class="fo-hint">ההתראות חסומות בהגדרות הטלפון לאפליקציה הזו.</p>':'')+'</div>',keep)}
 function fBadges(){var n=fNewTotal()+(typeof fMtN==='function'?fMtN():0),t=n>99?'99+':String(n);
  var hasAt=typeof fAtN==='function'&&fMt.items.some(function(x){return fAtN(x.t)>0});[].forEach.call(document.querySelectorAll('.cqr-fo,.mmenu .mfo,.pbtn,.appsw-fo'),function(b){var a=b.querySelector('.fo-atb');if(!hasAt){if(a)a.remove();return}if(!a){a=document.createElement('i');a.className='fo-atb';a.textContent='@';a.setAttribute('aria-label','הזכירו אותך בפורום');b.appendChild(a)}});
  [].forEach.call(document.querySelectorAll('.cqr-fo,.mmenu .mfo,.pbtn,.appsw-fo'),function(b){var i=b.querySelector('.fo-nb');if(!n){if(i)i.remove();return}if(!i){i=document.createElement('i');i.className='fo-nb';i.setAttribute('aria-label',t+' הודעות חדשות');b.appendChild(i)}i.textContent=t});
  fStateSW()}
 // שומר לשירות הרקע מה כבר נקרא, כדי שיוכל לבדוק הודעות חדשות גם כשהאפליקציה ברקע
 function fStateSW(){try{if(!('caches' in window))return;var o=fSeenGet();caches.open('citi-fo').then(function(c){c.put('/__fo_state',new Response(JSON.stringify({url:CAT_URL,base:o.base,d:o.d,f:fMyF(),adm:!!(FO()||{}).adm,total:fNewTotal()})))}).catch(function(){})}catch(e){}}
 var fPollLast=-1;
 function fPoll(){if(!PROF()&&!FO())return;fMtLoad();fLoad(true).then(function(){var n=fNewTotal();fBadges();if(!fClosed&&(fst[fst.length-1]||[])[0]==='home'&&n!==fPollLast&&fPollLast>=0)fRender(1);
   if(n>fPollLast&&fPollLast>=0&&document.hidden&&'Notification' in window&&Notification.permission==='granted'){var L=fNews()[0];navigator.serviceWorker&&navigator.serviceWorker.ready.then(function(r){r.showNotification('הודעה חדשה בפורום',{body:L?L.t:'יש הודעות חדשות',icon:'img/citi.webp',badge:'img/citi.webp',tag:'fo-news',data:{u:'index.html?app=1#forum'}})}).catch(function(){})}
   fPollLast=n}).catch(function(){})}
 setTimeout(fPoll,2500);if(location.hash==='#forum')setTimeout(function(){fOpen();setTimeout(function(){if(fNews().length)fGo('news')},1500)},400);if(navigator.serviceWorker)navigator.serviceWorker.addEventListener('message',function(e){if(e.data&&e.data.fo==='news'){fOpen();setTimeout(function(){fGo('news')},1500)}});setInterval(function(){fPoll()},120000);document.addEventListener('visibilitychange',function(){if(!document.hidden)fPoll();else fPosSave()});addEventListener('pagehide',fPosSave);
 // כניסה לאפליקציה: אם בפעם שעברה יצאתי מהפורום – נפתח שוב בפורום, באותו מקום
 if(window.CITI_APP&&location.hash!=='#forum'){var wasFo='';try{wasFo=localStorage.getItem('citi-app-fo')}catch(e){}if(wasFo==='1'&&(FO()||PROF()))setTimeout(function(){fOpen()},350)}
 function fAfter(){var e=fp&&fp.querySelector('.fo-inb-home');if(e&&!e.dataset.l){e.dataset.l=1;fInbox(e,0)}fBadges()}
 function fHead(t,sub,back){return '<div class="fo-top">'+(back?'<button type="button" class="fo-ic fo-bk" aria-label="חזרה">'+FI.back+'</button>':'')+'<div class="fo-tt"><h2 id="fo-ttl" tabindex="-1">'+esc(t)+'</h2>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</div><button type="button" class="fo-ic hx" aria-label="סגירת הפורום">'+IC.x+'</button></div>'}
 var fClosed=true;function fClose(){fPosSave();fClosed=true;fp.hidden=true;try{localStorage.setItem('citi-app-fo','0')}catch(e){}}
 function fShow(h,keep){if(fClosed)return;var y=fp.scrollTop;fp.innerHTML=h+'<p class="fo-live" role="status" aria-live="polite"></p>';fp.hidden=false;fp.scrollTop=keep?y:0;if(!keep){var t=fp.querySelector('#fo-ttl');if(t)t.focus({preventScroll:true})}}
 function fSay(t,bad){var l=fp.querySelector('.fo-live');if(l){l.textContent=t;l.className='fo-live'+(bad?' bad':'')+(t?' on':'')}}
 function fLoad(force){if(fd&&!force)return Promise.resolve(fd);return fget('forum=1').then(function(j){if(!j||!j.ok)throw 0;fd=fFix(j);return fd})}
 // קטגוריות שאוחדו: נושאים וחברים עם שם תחום ישן עוברים לחדש, ונושא ראשי שמופיע פעמיים באותו תחום מתאחד
 function fFix(j){var T=j.topics||[],seen={},alias={};
  T.forEach(function(t){t.f=fNorm(t.f)});
  T.forEach(function(t){if(t.k!=='main')return;var k=t.f+'|'+String(t.t||'').trim();if(seen[k]){alias[t.id]=seen[k].id;seen[k].n=(seen[k].n||0)+(t.n||0);if((t.at||0)>(seen[k].at||0))seen[k].at=t.at}else seen[k]=t});
  j.topics=T.filter(function(t){return !alias[t.id]});j.topics.forEach(function(t){if(alias[t.p])t.p=alias[t.p]});
  var M={};Object.keys(j.members||{}).forEach(function(f){var g=fNorm(f),L=M[g]=M[g]||[],ids=L.map(function(m){return m&&m.id});(j.members[f]||[]).forEach(function(m){if(!m||ids.indexOf(m.id)<0)L.push(m)})});j.members=M;
  Object.keys(j.pp||{}).forEach(function(u){if(j.pp[u]&&j.pp[u].f)j.pp[u].f=fNorm(j.pp[u].f)});return j}
 function fMe(){var o=FO();if(!o)return Promise.resolve(null);if(fme)return Promise.resolve(fme);
  return fpost({mode:'fme',token:o.token}).then(function(j){if(j&&j.ok){if(!FO())return null;fme=j;o.adm=j.adm;o.n=j.n;FOset(o);return j}if(j&&j.error==='auth'){FOset(null);return null}return o}).catch(function(){return o})}
 function fGo(v,arg){fst.push([v,arg]);fRender();fPosSave()}
 function fBack(){fst.pop();if(!fst.length)fst=[['home']];fRender();fPosSave()}
 function fRender(keep){var v=fst[fst.length-1]||['home'];({home:fHome,topic:fTopic,disc:fDisc,join:fJoin,newd:fNewD,newt:fNewT,newf:fNewF,pend:fAdmin,admin:fAdmin,news:fNewsView,ment:fMtView,mydel:fMyDel})[v[0]](v[1],keep);fAfter()}
 function fOpen(v){fClosed=false;try{localStorage.setItem('citi-app-fo','1')}catch(e){}if(typeof hClose==='function')hClose();pClose();fcur.f=fcur.f||fDef();fst=[['home']];fShow(fHead('פורום בעלי עסקים')+'<div class="fo-load" aria-busy="true"><span></span><span></span><span></span></div>');
  Promise.all([fLoad(true),fMe(),catLoad()]).then(function(){if((FO()||{}).adm)fStatLoad().then(function(){if(!fClosed&&(fst[fst.length-1]||[])[0]==='home')fRender(1)});if(v==='admin'&&(FO()||{}).adm)fst.push(['admin']);else if(!v){var ps=fPosGet().st;if(ps&&ps.length&&ps.every(function(x){return !/^(topic|disc)$/.test(x[0])||fd.topics.some(function(t){return t.id===x[1]})})){fst=ps;fDisc.restore=1}}fRender();fMtLoad(true)}).catch(function(){fShow(fHead('פורום בעלי עסקים')+fErrBox())})}
 window.__foOpen=fOpen;window.__foOut=function(){FOset(null);fme=null;try{fBadges()}catch(e){}};
 // ===== מהצ׳אט לפורום: מוצאים את הנושא הכי קרוב לשאלה ופותחים דיון חדש עם השאלה =====
 function fWds(t){return NB(t).split(/[\s,.?!:;()\/]+/).map(function(w){return w.replace(/^[והבלמשכ](?=[^\s]{3})/,'').replace(/(ים|ות)$/,'')}).filter(function(w){return w.length>2})}
 function fMatch(q){var W=fWds(q),best=null,bs=0,def=fDef();
  fd.topics.filter(function(x){return x.k==='main'&&FF().indexOf(x.f)>=0}).forEach(function(x){var T=fWds(x.t+' '+x.f).join(' '),sc=0;W.forEach(function(w){if(T.indexOf(w)>=0)sc++});if(x.f===def)sc+=.5;if(sc>bs){bs=sc;best=x}});
  if(bs<1)best=fd.topics.filter(function(x){return x.k==='main'&&x.f===def})[0]||best;return best}
 function fRel(q){var W=fWds(q);if(W.length<1||!fd)return null;var best=null,bs=0;fd.topics.filter(function(x){return x.k==='sub'&&FF().indexOf(x.f)>=0}).forEach(function(x){var T=fWds(x.t),m=W.filter(function(w){return T.some(function(y){return y===w||(w.length>3&&y.length>3&&(y.indexOf(w)===0||w.indexOf(y)===0))})}).length,sc=m/Math.max(2,Math.min(T.length,W.length));if(m>=2&&sc>bs){bs=sc;best=x}});return bs>=.5?best:null}
 window.__foRel=function(q,cb){(fd?Promise.resolve(fd):fLoad(false)).then(function(){var t=fRel(q);if(t)cb(t)}).catch(function(){})};
 window.__foOpenT=function(id){fClosed=false;if(typeof hClose==='function')hClose();pClose();fShow(fHead('פורום בעלי עסקים')+'<div class="fo-load" aria-busy="true"><span></span><span></span><span></span></div>');
  Promise.all([fLoad(true),fMe(),catLoad()]).then(function(){var t=fd.topics.filter(function(x){return x.id===id})[0];fst=[['home']];if(t){fcur.f=t.f;fst.push(['disc',id])}else fcur.f=fcur.f||fDef();fRender()}).catch(function(){fShow(fHead('פורום בעלי עסקים')+fErrBox())})};
 window.__foAsk=function(q){fClosed=false;if(typeof hClose==='function')hClose();pClose();fShow(fHead('פורום בעלי עסקים')+'<div class="fo-load" aria-busy="true"><span></span><span></span><span></span></div>');
  Promise.all([fLoad(true),fMe(),catLoad()]).then(function(){var t=fMatch(q);fst=[['home']];if(!t){fcur.f=fcur.f||fDef();if(FO()||PROF()){fNewD.pre={title:String(q).replace(/\s+/g,' ').slice(0,80),text:q};fst.push(['newd',''])}fRender();if(!FO()&&!PROF())fSay('כדי לשאול, הצטרפו לפורום (חינם)');return}
   fcur.f=t.f;fst.push(['topic',t.id]);if(FO()||PROF()){fNewD.pre={title:String(q).replace(/\s+/g,' ').slice(0,80),text:q};fst.push(['newd',t.id])}fRender();if(!FO()&&!PROF())fSay('כדי לשאול, הצטרפו לפורום (חינם)')}).catch(function(){fShow(fHead('פורום בעלי עסקים')+fErrBox())})};
 // ===== כרטיס פרופיל של חבר בפורום =====
 function fBizOf(b,n,f,cb){var k=NB(b||'');if(k.length<2)return cb(null);var go=function(rows){var r=(rows||[]).filter(function(r){var a=NB(String(r.name||'').split(/ [–-] /)[0]),full=NB(r.name);return a&&(full===k||a===k||(k.length>3&&full.indexOf(k)>=0)||(a.length>3&&k.indexOf(a)>=0))})[0];cb(r||null)};
  var c=offGet();if(c)return go(c.rows);fetch(BIZ_LIST).then(function(r){return r.json()}).then(function(j){go(j&&j.rows)}).catch(function(){cb(null)})}
 var PI={brief:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></svg>',
  users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6 6 0 0 1 3.5 5.5"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  hand:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m11 17 2 2a1.4 1.4 0 0 0 2-2M14 14l2.5 2.5a1.4 1.4 0 0 0 2-2l-3.9-3.9a2.8 2.8 0 0 0-4 0l-.9.9a1.4 1.4 0 1 1-2-2l2.8-2.8a5 5 0 0 1 6.1-.7l.5.3a4 4 0 0 0 2.9.5M21 3.5 22 13h-2M3 3.5 2 13l6.5 6.5a1.4 1.4 0 0 0 2-2M3 4h8"/></svg>',
  tag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>'};
 function fProf(d){var me=FO()||{},pp=(fd.pp||{})[d.pu]||{},T=fd.topics.filter(function(x){return x.u===d.pu&&x.k==='sub'}).sort(function(a,b){return b.at-a.at}),f=pp.f||'',self=d.pu===me.id;
  var since=pp.at?new Date(pp.at).toLocaleDateString('he-IL',{month:'short',year:'numeric'}):'–',rep=T.reduce(function(a,x){return a+(x.n||0)},0);
  fProfClose();var w=document.createElement('div');w.className='fo-shw fpan';fProf.from=document.activeElement;
  w.innerHTML='<div class="fo-shbg"></div><section class="fo-sh" role="dialog" aria-modal="true" aria-labelledby="fo-shn"><div class="fo-shcv"><span class="fo-shgrab" aria-hidden="true"></span><button type="button" class="fo-ic fo-shx" data-x="1" aria-label="סגירה">'+IC.x+'</button></div>'+
   '<div class="fo-shh">'+fAv(d.pic,d.pn).replace('fo-av','fo-av fo-shav')+'<h3 id="fo-shn" tabindex="-1">'+esc(d.pn)+VB+(self?'<small>זה הפרופיל שלך</small>':'')+'</h3>'+
   (d.pbz?'<p class="fo-shb">'+PI.brief+esc(d.pbz)+'</p>':'')+(f?'<span class="fo-shf">'+PI.tag+esc(f)+'</span>':'')+'</div>'+
   '<dl class="fo-shst"><div><dt>דיונים</dt><dd>'+T.length+'</dd></div><div><dt>תגובות בדיונים שלו/ה</dt><dd>'+rep+'</dd></div><div><dt>בפורום מאז</dt><dd>'+esc(since)+'</dd></div></dl>'+
   '<div class="fo-shact"></div><div class="fo-shbiz"><div class="fo-load" aria-busy="true"><span></span><span></span><span></span></div></div>'+
   (T.length?'<h4 class="fo-shh4">דיונים שפתח/ה</h4><ul class="fo-shl">'+T.slice(0,5).map(function(x){return '<li><button type="button" class="fo-shli" data-t="'+esc(x.id)+'"><span class="fo-cic">'+FI.chat+'</span><span class="fo-cb"><b>'+(x.lk?'🔒 ':'')+esc(x.t)+'</b><small>'+PL(x.n,'תגובה','תגובות')+' · '+ago(x.at)+'</small></span><span class="fo-go">'+FI.back+'</span></button></li>'}).join('')+'</ul>':'')+'</section>';
  document.body.appendChild(w);var h=w.querySelector('#fo-shn');h.focus({preventScroll:true});
  w.addEventListener('keydown',function(e){if(e.key==='Escape'){e.stopPropagation();fProfClose()}});
  w.addEventListener('click',function(e){if(e.target.classList.contains('fo-shbg'))return fProfClose();var b=e.target.closest('button');if(!b)return;if(b.dataset.x)return fProfClose();
   if(b.dataset.t){fProfClose();var t=fd.topics.filter(function(x){return x.id===b.dataset.t})[0];if(t)fGo('disc',t.id)}});
  fBizOf(d.pbz,d.pn,f,function(r){var bx=w.querySelector('.fo-shbiz'),ac=w.querySelector('.fo-shact');if(!bx)return;
   if(!r){bx.innerHTML=d.pbz&&!self?'<p class="fo-shnone">העסק עוד לא במאגר העסקים של הקהילה</p>':'';return}
   var ph=String(r.phone||'').replace(/\D/g,'');if(ph.indexOf('0')===0)ph='972'+ph.slice(1);
   var row=function(ic,l,v){return v?'<li><span class="fo-shic">'+ic+'</span><div><b>'+l+'</b><p>'+esc(v)+'</p></div></li>':''};
   if(!self)ac.innerHTML=(ph.length>9?'<a class="fo-sha fo-sha-wa" target="_blank" rel="noopener" href="https://wa.me/'+ph+'?text='+encodeURIComponent('שלום '+d.pn+', '+(me.n?'כאן '+me.n+' ':'')+'מהפורום של ציטי. ')+'">'+FI.wa+'וואטסאפ</a>':'')+
    '<a class="fo-sha" href="biz.html?q='+encodeURIComponent(String(r.name||'').split(/ [–-] /)[0])+'">'+PI.brief+'במאגר העסקים</a>';
   bx.innerHTML='<h4 class="fo-shh4">על העסק</h4><ul class="fo-shab">'+row(PI.brief,'מה העסק עושה',r.services)+row(PI.users,'למי זה מתאים',r.audience)+row(PI.star,'מה מייחד',r.unique)+row(PI.hand,'מחפש/ת שיתופי פעולה עם',r.collab)+'</ul>'})}
 function fProfClose(){var w=document.querySelector('.fo-shw');if(w){w.remove();if(fProf.from&&fProf.from.isConnected)fProf.from.focus({preventScroll:true})}}
 // ===== ציטי בתוך הדיון =====
 var CAUTO='citi-fo-auto';function cAuto(){try{return localStorage.getItem(CAUTO)!=='0'}catch(e){return true}}
 var isQ=function(t){return /\?|(^|\s)(מה|איך|למה|האם|מי|כמה|איפה|מתי|איזה|איזו|אילו|מישהו|ממליצים|כדאי|אפשר|צריך|עדיף|יש למישהו)(\s|$)/.test(t)};
 function fCitiRun(id,q,force,O){O=O||{};var me=FO(),t=fd.topics.filter(function(x){return x.id===id})[0],b=fp.querySelector('.fo-msgs');if(!me||!t||!b||!CITI_API)return;
  var ms=(fDisc.msgs||[]).slice(-8),ctx='אני בפורום בעלי העסקים של קהילת פלוס מינוס, בתחום "'+t.f+'", בדיון "'+t.t+'". מה נכתב בדיון:\n'+ms.map(function(m){return (m.u==='citi'?'ציטי':m.n)+': '+m.x.slice(0,300)}).join('\n');
  var w=document.createElement('article');w.className='fo-x fo-bt fo-wait';w.setAttribute('aria-live','polite');w.innerHTML='<span class="fo-av fo-cav"><img src="img/citi.webp" alt=""></span><div class="fo-xb"><header><b>ציטי</b><span>חושב…</span></header><div class="cdots"><i></i><i></i><i></i></div></div>';b.appendChild(w);w.scrollIntoView({block:'nearest',behavior:'smooth'});
  var qq=(force?'ענו לי בדיון הזה: ':'שאלה שנשאלה עכשיו בדיון: ')+q.replace(/\s+/g,' ').slice(0,force?240:200)+(force?'':' (אם זו לא שאלה שאתה יכול לעזור בה באמת, ענה רק SKIP)');
  fetch(CITI_API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({q:qq.slice(0,300),hist:[{r:'u',t:ctx.slice(0,1200)},{r:'a',t:'הבנתי. אשמח לעזור בדיון.'}],mode:'site',prof:PROF()})})
   .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(r){var txt=(r&&r.text)||'',m=txt.match(/\{[\s\S]*\}/),o=pj(m&&m[0])||{answer:txt.replace(/[{}]/g,'')};
    var a=String(o.answer||'').replace(/\*\*|__|^#+\s*/gm,'').trim();
    if(!a||/^\W*SKIP\W*$/i.test(a)||(!force&&o.scope==='out')){w.remove();if(O.upd)return fpost({mode:'fciti',token:me.token,topic:id,upd:O.upd,text:''}).then(function(){return fLoad(true).then(function(){fDisc(id,1)})});if(force)fSay('לציטי אין תשובה טובה לזה. חברי הפורום יעזרו',1);return}
    a=a.replace(/\s*\(?SKIP\)?\s*/g,' ').trim().slice(0,2400);
    return fpost({mode:'fciti',token:me.token,topic:id,text:a,raw:txt,ts:r.ts||'',sig:r.sig||'',re:O.re||'',upd:O.upd||''}).then(function(j){if(!j.ok){w.remove();return j.error==='late'?0:fSay(fErr(j),1)}return fLoad(true).then(function(){fDisc(id,1)})})})
   .catch(function(){w.remove();if(force)fSay('ציטי לא זמין כרגע. נסו שוב עוד מעט',1)})}
 function fErrBox(){return '<div class="fo-empty"><img src="img/citi-oops.webp" alt="" width="120" height="120"><b>אין חיבור כרגע</b><p>בדקו את האינטרנט ונסו שוב.</p><button type="button" class="fo-cta" data-go="retry">ניסיון חוזר</button></div>'}
 function fCount(f){var T=fd.topics.filter(function(x){return x.f===f});return {T:T,M:T.filter(function(x){return x.k==='main'}),S:T.filter(function(x){return x.k==='sub'})}}

 // ===== מסך הבית: תחום, נושאים, בעלי עסקים =====
 // ===== עיצוב: סמל וצבע לכל תחום, סמל לכל נושא =====
 var FXM=[[/אירוע|צילום|מוזיק/,'camera','#E4497F'],[/טיפוח|יופי/,'beauty','#C2477F'],[/בריאות|טיפול/,'leaf','#2E9E6A'],[/טכנולוג|דיגיטל/,'laptop','#4C5BD4'],[/מסחר|מתנות|אופנה|יודאיקה/,'ring','#A8456B'],[/מזון|קייטרינג/,'cake','#D9822B'],[/פיננס|משכנת/,'coins','#2F6DB5'],[/ייעוץ עסקי|מכירות/,'case','#3E5C8A'],[/בנייה|שיפוצ|תחזוק/,'helmet','#C2571A'],[/נדל|תיווך/,'house','#B86E00'],[/שיווק|מיתוג|תוכן/,'mega','#7B4BC4'],[/תייר|נופש/,'plane','#0B8FB3'],[/משפט|זכויות/,'scales','#B3361E'],[/חינוך|הדרכה/,'books','#0E8A8A']];
 function FX(f){var m=['bulb','#5B3FE0'];for(var i=0;i<FXM.length;i++)if(FXM[i][0].test(f)){m=[FXM[i][1],FXM[i][2]];break}return {e:'<img src="img/fo/'+m[0]+'.webp" alt="" width="64" height="64" loading="lazy" decoding="async">',c:m[1]}}
 var TI={coin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15 9.5a3 3 0 0 0-3-1.5c-1.7 0-3 .9-3 2.2 0 3 6 1.6 6 4.6 0 1.3-1.3 2.2-3 2.2a3 3 0 0 1-3-1.5M12 6v2M12 16v2"/></svg>',
  target:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
  tool:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.6-.6-.6-2.6z"/></svg>',
  bulb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/></svg>',
  law:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M5 21h14M6 7h12M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z"/></svg>'};
 var TM=[[/מחיר|תמחור|כסף|עלוי|הכנס/,'coin','#C98A00'],[/לקוח|שיווק|פרסום|משיג|מכיר/,'target','#D2386C'],[/ספק|אנשי מקצוע|עובד|צוות/,'users','#0E8A8A'],[/שיתופ|שת"?פ|הפני|נטוורק/,'hand','#2E9E6A'],[/כלים|תוכנ|ציוד|מערכ|טכנ/,'tool','#4C5BD4'],[/חוק|משפט|רישוי|מס|ביטוח|בנק|אישור/,'law','#B3361E'],[/טיפ|רעיון|השרא|התחל/,'bulb','#D9822B']];
 function TIc(t){for(var i=0;i<TM.length;i++)if(TM[i][0].test(t))return {s:TI[TM[i][1]]||PI[TM[i][1]],c:TM[i][2]};return {s:FI.chat,c:'#5B3FE0'}}
 // לכל תחום: [קשורים ישירות, קשורים בעקיפין]. כל השאר: לא קשורים.
 var FREL={'שיווק':[['טכנולוגיה','מסחר','ייעוץ'],['פיננסים','אירועים','תיירות','מזון','טיפוח']],
  'פיננסים':[['משפטים','ייעוץ','נדלן'],['שיווק','טכנולוגיה','מסחר','בנייה']],
  'ייעוץ':[['שיווק','פיננסים','משפטים'],['טכנולוגיה','מסחר']],
  'טכנולוגיה':[['שיווק','ייעוץ','מסחר'],['פיננסים','משפטים']],
  'משפטים':[['פיננסים','נדלן','ייעוץ'],['טכנולוגיה','מסחר','בנייה']],
  'מסחר':[['שיווק','פיננסים','טכנולוגיה'],['ייעוץ','משפטים','מזון','טיפוח']],
  'אירועים':[['מזון','טיפוח','תיירות'],['שיווק','מסחר']],
  'בריאות':[['טיפוח','ייעוץ','מזון'],['שיווק','משפטים']],
  'טיפוח':[['בריאות','אירועים','מסחר'],['שיווק']],
  'בנייה':[['נדלן','משפטים','פיננסים'],['ייעוץ','מסחר']],
  'מזון':[['אירועים','מסחר','תיירות'],['שיווק','בריאות']],
  'נדלן':[['בנייה','משפטים','פיננסים'],['שיווק','ייעוץ']],
  'תיירות':[['אירועים','מזון','שיווק'],['טכנולוגיה','מסחר']]};
 // חשיבות כללית לכל עסק (בסדר יורד)
 var FGEN=['שיווק','פיננסים','ייעוץ','טכנולוגיה','משפטים','מסחר','אירועים','נדלן','בנייה','מזון','תיירות','טיפוח','בריאות'];
 var FOK_ORD='citi-fo-ford',fkey=function(x){return String(x||'').split(/[ ,]/)[0].replace(/["״']/g,'')};
 function fOrdGet(){try{var a=JSON.parse(localStorage.getItem(FOK_ORD)||'[]');return Array.isArray(a)?a:[]}catch(e){return []}}
 // חלון סידור התחומים: חצים למעלה/למטה, שמירה במכשיר, וחזרה לסדר המומלץ
 function fOrdOpen(from){var L=(fHome.top||FF()).slice(),w=document.createElement('div');w.className='fo-ordw';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-labelledby','fo-ordt');
  var close=function(){w.remove();document.removeEventListener('keydown',esc0);if(from&&from.isConnected)from.focus({preventScroll:true})},esc0=function(e){if(e.key==='Escape')close()};
  // גרירה בידית ⠿ (אצבע או עכבר); במקלדת: חצים למעלה/למטה על הידית
  var draw=function(fi){w.innerHTML='<div class="fo-ordb"><h2 id="fo-ordt">סידור התחומים</h2><div class="fo-ordm" role="group" aria-label="איך לסדר"><button type="button" data-m="d" aria-pressed="'+(M==='d')+'">גרירה</button><button type="button" data-m="a" aria-pressed="'+(M==='a')+'">חצים</button></div><p>'+(M==='d'?'גוררים את התחום למקום הרצוי.':'מזיזים עם החצים.')+' הסדר נשמר במכשיר הזה.</p><ol>'+L.map(function(x,i){var n=esc(x.split(/[ ,]/)[0]);return '<li data-i="'+i+'"><span class="fo-che" aria-hidden="true">'+FX(x).e+'</span><b>'+n+'</b>'+(M==='a'?'<button type="button" class="fo-arr" data-up="'+i+'" aria-label="להזיז למעלה: '+n+'"'+(i?'':' disabled')+'>▲</button><button type="button" class="fo-arr" data-dn="'+i+'" aria-label="להזיז למטה: '+n+'"'+(i<L.length-1?'':' disabled')+'>▼</button></li>':'<button type="button" class="fo-drg" data-g="'+i+'" aria-label="גרירה: '+n+', מקום '+(i+1)+' מתוך '+L.length+'. במקלדת: חצים למעלה ולמטה"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><circle cx="9" cy="6" r="1.8"/><circle cx="15" cy="6" r="1.8"/><circle cx="9" cy="12" r="1.8"/><circle cx="15" cy="12" r="1.8"/><circle cx="9" cy="18" r="1.8"/><circle cx="15" cy="18" r="1.8"/></svg></button></li>')}).join('')+'</ol><div class="fo-ordf"><button type="button" class="fo-cta" data-ok>שמירה</button><button type="button" class="fo-link" data-def>סדר מומלץ</button><button type="button" class="fo-link" data-x>ביטול</button></div></div>';
   var t=fi&&w.querySelector(fi);(t&&!t.disabled?t:w.querySelector('[data-ok]')).focus()};
  var M='d';try{M=localStorage.getItem('citi-fo-ordm')==='a'?'a':'d'}catch(e){}
  var syncL=function(){var o=[].map.call(w.querySelectorAll('ol li'),function(li){return L[+li.dataset.i]});L=o};
  w.addEventListener('keydown',function(e){var h=e.target.closest('.fo-drg');if(!h||(e.key!=='ArrowUp'&&e.key!=='ArrowDown'))return;e.preventDefault();var i=+h.dataset.g,j=i+(e.key==='ArrowUp'?-1:1);if(j<0||j>=L.length)return;L.splice(j,0,L.splice(i,1)[0]);draw('[data-g="'+j+'"]')});
  w.addEventListener('pointerdown',function(e){var h=e.target.closest('.fo-drg');if(!h)return;e.preventDefault();var li=h.closest('li'),ol=li.parentNode,box=w.querySelector('.fo-ordb'),y0=e.clientY;li.classList.add('drag');var pid=e.pointerId;
   var mv=function(ev){if(ev.pointerId!==pid)return;ev.preventDefault();var y=ev.clientY;li.style.transform='translateY('+(y-y0)+'px)';
     var sib=[].filter.call(ol.children,function(x){return x!==li});for(var k=0;k<sib.length;k++){var r=sib[k].getBoundingClientRect();if(y<r.top+r.height/2){if(sib[k]!==li.nextSibling||true){var b0=li.getBoundingClientRect().top;ol.insertBefore(li,sib[k]);y0+=li.getBoundingClientRect().top-b0}break}if(k===sib.length-1){var b1=li.getBoundingClientRect().top;ol.appendChild(li);y0+=li.getBoundingClientRect().top-b1}}
     li.style.transform='translateY('+(y-y0)+'px)';var br=box.getBoundingClientRect();if(y<br.top+60)box.scrollTop-=8;else if(y>br.bottom-110)box.scrollTop+=8},
    up=function(ev){if(ev&&ev.pointerId!==pid)return;window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);li.classList.remove('drag');li.style.transform='';var k=[].indexOf.call(ol.children,li);syncL();draw('[data-g="'+k+'"]')};
   window.addEventListener('pointermove',mv,{passive:false});window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up)});
  // בזמן גרירה במגע: לא לתת לדף/לרשימה להיגלל במקום הגרירה
  w.addEventListener('touchmove',function(e){if(w.querySelector('li.drag'))e.preventDefault()},{passive:false});
  w.addEventListener('click',function(e){var b=e.target.closest('button');if(e.target===w)return close();if(!b)return;
   if(b.dataset.m){M=b.dataset.m;try{localStorage.setItem('citi-fo-ordm',M)}catch(x){}return draw('[data-m="'+M+'"]')}
   if(b.dataset.up){var i=+b.dataset.up;L.splice(i-1,0,L.splice(i,1)[0]);return draw('[data-up="'+(i-1)+'"]')}
   if(b.dataset.dn){var j=+b.dataset.dn;L.splice(j+1,0,L.splice(j,1)[0]);return draw('[data-dn="'+(j+1)+'"]')}
   if(b.hasAttribute('data-def')){try{localStorage.removeItem(FOK_ORD)}catch(x){}close();fSay('חזרנו לסדר המומלץ');return fHome(0,1)}
   if(b.hasAttribute('data-ok')){try{localStorage.setItem(FOK_ORD,JSON.stringify(L.map(fkey)))}catch(x){}close();fSay('הסדר נשמר ✓');return fHome(0,1)}
   if(b.hasAttribute('data-x'))close()});
  document.addEventListener('keydown',esc0);document.body.appendChild(w);draw()}
 function fHome(_,keep){var f=fcur.f,me=FO(),C=fCount(f),mem=(fd.members||{})[f]||[];
  // סדר התחומים לכל בעל עסק: התחום שלו, הקשורים ישירות, בעקיפין, ולא קשורים; בכל קבוצה לפי חשיבות כללית לעסקים
  var ALL=FF(),fk=function(x){return String(x||'').split(/[ ,]/)[0].replace(/["״']/g,'')};
  var mine=fNorm((me||{}).f||(PROF()||{}).f||''),R=FREL[fk(mine)]||[[],[]],tier=function(x){var k=fk(x);return x===mine?-1:R[0].indexOf(k)>=0?0:R[1].indexOf(k)>=0?1:2},gen=function(x){var i=FGEN.indexOf(fk(x));return i<0?99:i};
  var TOP=ALL.slice().sort(function(a,b){return (tier(a)-tier(b))||(gen(a)-gen(b))||(ALL.indexOf(a)-ALL.indexOf(b))});fHome.def=TOP.slice();
  // סדר אישי שבעל העסק קבע (נשמר במכשיר) גובר על הסדר המומלץ
  var UO=fOrdGet();if(UO.length)TOP=TOP.map(function(x,i){var j=UO.indexOf(fk(x));return [x,j<0?100+i:j]}).sort(function(a,b){return a[1]-b[1]}).map(function(a){return a[0]});fHome.top=TOP;
  var chp=function(x){var on=x===f;return '<button type="button" role="tab" aria-selected="'+on+'" class="fo-chip'+(on?' on':'')+'" data-f="'+esc(x)+'" style="--fc:'+FX(x).c+'"><span class="fo-che" aria-hidden="true">'+FX(x).e+'</span>'+esc(x.split(/[ ,]/)[0])+'</button>'};
  var chips='<div class="fo-chips" role="tablist" aria-label="בחירת תחום">'+TOP.map(chp).join('')+'<button type="button" class="fo-chip fo-chip-ord" data-go="ford"><span aria-hidden="true">⇅</span>סידור</button><button type="button" class="fo-chip fo-chip-add" data-go="'+(me||PROF()?'newf':'join')+'">'+FI.plus+'תחום</button></div>';
  chips=(me&&me.adm?'<div class="fo-inb fo-inb-home"></div>':'')+fMtBtn()+fNewsBtn()+chips;
  var foot=me?'<div class="fo-foot">'+(me.adm?'<button type="button" class="fo-link" data-go="admin">לוח ניהול</button><span aria-hidden="true">·</span>':'')+'<span>מחובר/ת: '+esc(me.n)+'</span><span aria-hidden="true">·</span><button type="button" class="fo-link fo-sw" data-go="switch">החלפת חשבון</button></div>':'';
  var who=me||PROF()?'':'<div class="fo-join"><img src="img/citi-write.webp" alt="" width="64" height="64"><div><b>מצטרפים בחינם, בדקה</b><p>שואלים, מתייעצים ומכירים בעלי עסקים מהתחום.</p></div><button type="button" class="fo-cta" data-go="join">הצטרפות</button></div>';
  var NN=C.S.reduce(function(a,x){return a+(fNewN(x)||0)},0);
  var fx=FX(f),hero='<div class="fo-hero" style="--fc:'+fx.c+'"><span class="fo-hic" aria-hidden="true">'+fx.e+'</span><div><small>התחום שנבחר</small><b>'+esc(f)+'</b>'+(NN?'<p><span class="fo-new fo-new-h">'+PL(NN,'הודעה חדשה','הודעות חדשות')+'</span></p>':'')+'</div></div>';
  var tabs='<div class="fo-tabs" role="tablist"><button type="button" role="tab" aria-selected="'+(ftab==='t')+'" data-tab="t"><span class="fo-ti" aria-hidden="true">'+FI.q+'</span>דיונים'+(NN?' <span class="fo-tn">'+NN+'</span>':'')+'</button><button type="button" role="tab" aria-selected="'+(ftab==='p')+'" data-tab="p"><span class="fo-ti" aria-hidden="true">'+FI.ppl+'</span>בעלי עסקים</button></div>';
  var body;
  if(ftab==='t'){var D=C.S.slice().sort(function(a,b){return b.at-a.at}),can=me||PROF();
   body='<form class="fo-sform" role="search"><label class="fo-search">'+FI.search+'<span class="sr">חיפוש דיון</span><input type="search" class="fo-q" placeholder="על מה רצית לשאול?" value="'+esc(fq)+'"></label>'+(CITI_API&&(fd.topics||[]).length?'<button type="button" class="fo-ai" data-go="aisearch" aria-label="חיפוש חכם עם ציטי"><img src="img/citi.webp" alt="" width="24" height="24"><span>חיפוש חכם</span></button>':'')+'</form><div class="fo-air" aria-live="polite"></div>'+
    '<div class="fo-res">'+fRes()+'</div>'+
    (C.M.length?'<h3 class="fo-h">נושאים</h3><ul class="fo-tl">'+C.M.map(function(t){t._l=C.S.filter(function(x){return x.p===t.id}).reduce(function(a,x){return Math.max(a,x.at)},0);return t}).sort(function(a,b){return (b._l-a._l)||(b.at-a.at)}).map(fTopicCard).join('')+'</ul>':'')+
    '<h3 class="fo-h">'+(D.length?'דיונים אחרונים':'דיונים')+'</h3>'+(D.length?'<ul class="fo-dl">'+D.slice(0,30).map(fDiscItem).join('')+'</ul>'
     :'<div class="fo-empty"><img src="img/citi-write.webp" alt="" width="110" height="110"><b>עוד אין דיונים בתחום הזה</b><p>'+(can?'פתחו את הדיון הראשון: שאלה, טיפ או בקשה להמלצה.':'הצטרפו ופתחו את הדיון הראשון.')+'</p>'+(can?'':'<button type="button" class="fo-cta" data-go="join">הצטרפות</button>')+'</div>')+
    (can?'<button type="button" class="fo-fab" data-go="newd" aria-label="דיון חדש">'+FI.plus+'</button>':'');
  }else body='<div class="fo-ppl" aria-live="polite"></div>';
  fShow(fHead('פורום בעלי עסקים','שאלות, טיפים ושיתופי פעולה בין בעלי עסקים')+'<div class="fo">'+chips+hero+who+tabs+body+foot+(window.CITI_APP?'<a class="fo-site" href="index.html">מעבר לאתר של יוסי ציטרון ‹</a>':'')+'</div>',keep);
  var ch=fp.querySelector('.fo-chip.on');if(ch&&ch.scrollIntoView)ch.scrollIntoView({block:'nearest',inline:'center'});
  if(ftab==='p')fPeople(f,mem)}

 // תוצאות החיפוש בלבד – מתעדכנות בלי לצייר מחדש את כל הדף (בלי הבהוב)
 function fRes(){var f=fcur.f,me=FO(),C=fCount(f),q=NB(fq),D=C.S.slice().sort(function(a,b){return b.at-a.at}),W=fWds(fq),hits=q?D.filter(function(x){var T=NB(x.t);return T.indexOf(q)>=0||W.some(function(w){return fWds(x.t).indexOf(w)>=0})}):[],can=me||PROF();
  var mt=function(x){var T=NB(x.t);return T.indexOf(q)>=0||W.some(function(w){return fWds(x.t).indexOf(w)>=0})},oth=q?fAll(f).filter(function(x){return x.f!==f&&mt(x)}).slice(0,15):[],FM=q?FF().filter(function(x){return x!==f&&mt({t:x})}):[];
  return (q?'<div class="fo-lr">'+(FM.length?'<h3 class="fo-h">תחומים</h3><div class="fo-fm">'+FM.map(function(x){return '<button type="button" class="fo-chip" data-f="'+esc(x)+'" style="--fc:'+FX(x).c+'"><span class="fo-che" aria-hidden="true">'+FX(x).e+'</span>'+esc(x)+'</button>'}).join('')+'</div>':'')+'<h3 class="fo-h">'+(hits.length||!oth.length?'תוצאות חיפוש':'נמצא בתחומים אחרים')+'</h3>'+(hits.length?'<ul class="fo-dl">'+hits.map(fDiscItem).join('')+'</ul>':'')+(oth.length?(hits.length?'<h3 class="fo-h">בשאר הפורום</h3>':'')+'<ul class="fo-dl">'+oth.map(fDiscItem).join('')+'</ul>':'')+(hits.length||oth.length?'':'<p class="fo-e">לא מצאנו דיון במילים האלה.'+(CITI_API&&D.length?' נסו "חיפוש חכם": ציטי מחפש לפי משמעות.':'')+'</p>')+(can?'<button type="button" class="fo-ghost" data-go="newq">'+FI.plus+'לפתוח דיון: "'+esc(String(fq).slice(0,40))+'"</button>':'')+'</div>':'')}
 // כל הנושאים והדיונים בפורום: קודם התחום הנוכחי, ואז השאר, מהחדש לישן
 function fAll(f){return (fd.topics||[]).slice().sort(function(a,b){return ((b.f===f)-(a.f===f))||(b.at-a.at)})}
 function fTopicCard(t){var S=fd.topics.filter(function(x){return x.p===t.id}).sort(function(a,b){return b.at-a.at}),L=S[0],n=S.reduce(function(a,x){return a+(x.n||0)},0),ti=TIc(t.t);
  return '<li class="fo-tcard" style="--tc:'+ti.c+'"><button type="button" class="fo-tcb" data-t="'+esc(t.id)+'"><span class="fo-tci">'+ti.s+'</span><span class="fo-tct"><b>'+esc(t.t)+'</b>'+(L?'<span class="fo-tcl"><i>אחרון:</i> '+esc(L.t)+' <em>· '+ago(L.at)+'</em></span>':'<span class="fo-tcl fo-tc0">עוד אין דיונים. פתחו את הראשון</span>')+'</span>'+fNewTag(S)+'</button>'+fDelT(t)+'</li>'}
 function fDelT(t){var me=FO();return me&&me.adm?'<button type="button" class="fo-ic fo-xdel fo-dots" data-act="'+esc(t.id)+'" aria-label="ניהול: '+esc(t.t)+'"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg></button>':''}
 function fDiscItem(x){var par=x.p?fd.topics.filter(function(y){return y.id===x.p})[0]:null,nn=fNewN(x),by=String(x.by||'').split(' – ')[0];
  return '<li class="fo-dcard'+(nn?' has-new':'')+'"><button type="button" class="fo-dcb" data-t="'+esc(x.id)+'">'+fAv(fd.ics&&fd.ics[x.u],x.by)+'<span class="fo-dct"><b>'+(x.lk?'<span aria-label="נסגר">🔒 </span>':'')+esc(x.t)+'</b><small>'+esc(by)+(x.u?VB:'')+(par?' · '+esc(par.t):'')+(x.f&&x.f!==fcur.f?' · '+esc(String(x.f).split(/[ ,]/)[0]):'')+'</small><span class="fo-dcm"><span>'+ago(x.at)+'</span>'+fAtTag(x.id)+(nn?'<span class="fo-new">'+nn+' חדשות</span>':'')+'</span></span></button>'+fDelT(x)+'</li>'}
 // חברי הפורום מהתחום, ועסקים מהמאגר באותו תחום שעוד לא הצטרפו – עם הזמנה בוואטסאפ
 function fPeople(f,mem){var box=fp.querySelector('.fo-ppl');if(!box)return;var have={};mem.forEach(function(m){have[NB(m.b)]=1;have[NB(m.n)]=1});
  var draw=function(rows){var me=FO()||{},inv=rows.filter(function(r){return bizField(r)===f&&!have[NB(r.name)]&&r.phone}).slice(0,40);
   var link=location.origin+location.pathname.replace(/[^/]*$/,'')+'app.html';
   var wa=function(r){var ph=String(r.phone).replace(/\D/g,'');if(ph.indexOf('0')===0)ph='972'+ph.slice(1);return 'https://wa.me/'+ph+'?text='+encodeURIComponent('שלום'+(r.name?' '+String(r.name).split(/[–-]/)[0].trim():'')+', '+(me.n?'כאן '+me.n+'. ':'')+'פתחנו בציטי פורום לבעלי עסקים בתחום '+f+', ואשמח שתצטרפו: '+link)};
   box.innerHTML='<h3 class="fo-h">בפורום</h3>'+(mem.length?'<ul class="fo-pl">'+mem.map(function(m){return '<li>'+(m.id?'<button type="button" class="fo-p fo-pb" data-pu="'+esc(m.id)+'" data-pn="'+esc(m.n)+'" data-pbz="'+esc(m.b||'')+'" data-pic="'+esc(m.ic||'')+'">':'<div class="fo-p">')+fAv(m.ic,m.n)+'<span class="fo-cb"><b>'+esc(m.n)+VB+'</b>'+(m.b?'<small>'+esc(m.b)+'</small>':'')+'</span>'+(m.id?'<span class="fo-go">'+FI.back+'</span></button>':'</div>')+'</li>'}).join('')+'</ul>':'<p class="fo-e">עוד אין חברים מהתחום הזה. הזמינו את הראשונים:</p>')+
    (inv.length?'<h3 class="fo-h">מהמאגר – עוד לא בפורום</h3><ul class="fo-pl">'+inv.map(function(r){return '<li class="fo-p">'+fAv('',r.name)+'<span class="fo-cb"><b>'+esc(r.name)+'</b></span><a class="fo-inv" target="_blank" rel="noopener" href="'+esc(wa(r))+'" aria-label="הזמנת '+esc(r.name)+' בוואטסאפ">'+FI.wa+'הזמנה</a></li>'}).join('')+'</ul>':'')};
  var c=null;try{c=JSON.parse(localStorage.getItem(OFF_KEY)||'null')}catch(e){}
  if(c&&c.rows)draw(c.rows);else fetch(BIZ_LIST).then(function(r){return r.json()}).then(function(j){if(j&&j.ok)draw(j.rows)}).catch(function(){draw([])})}

 // ===== נושא כללי: רשימת דיונים =====
 function fTopic(id,keep){var t=fd.topics.filter(function(x){return x.id===id})[0];if(!t)return fBack();var me=FO();
  var S=fd.topics.filter(function(x){return x.p===id}).sort(function(a,b){return b.at-a.at});
  fShow(fHead(t.t,t.f,1)+'<div class="fo">'+
   (me||PROF()?'':'<button type="button" class="fo-cta fo-wide" data-go="join">'+FI.plus+'הצטרפות כדי לפתוח דיון</button>')+
   (S.length?'<ul class="fo-list">'+S.map(fDiscItem).join('')+'</ul>':'<div class="fo-empty"><img src="img/citi-write.webp" alt="" width="110" height="110"><b>עוד אין כאן דיונים</b><p>שאלו שאלה או שתפו טיפ, והחברים מהתחום יענו.</p></div>')+
   (me&&me.adm?'<div class="fo-adm"><button type="button" class="fo-lock" data-act="'+esc(id)+'">✏️ שינוי שם / תחום</button><button type="button" class="fo-del" data-hide="t" data-id="'+esc(id)+'">מחיקת הנושא</button></div>':'')+(me||PROF()?'<button type="button" class="fo-fab" data-go="newd" aria-label="דיון חדש">'+FI.plus+'</button>':'')+'</div>',keep)}

 // ===== דיון: הודעות ותגובה =====
 // ===== חלק 17: תגובה להודעה, עריכה עד 5 דקות, אזכורים (@), אזהרות וחסימה =====
 var FED=5*60e3;
 function fMembers(){var o={},me=FO();if(fd&&fd.members)Object.keys(fd.members).forEach(function(f){(fd.members[f]||[]).forEach(function(m){if(m.id&&(!me||m.id!==me.id))o[m.id]=m})});return o}
 function fMnRe(){var n=[];var M=fMembers();Object.keys(M).forEach(function(k){var x=String(M[k].n||'').trim();if(x.length>1&&n.indexOf(x)<0)n.push(x)});var me=FO();if(me&&me.n&&n.indexOf(me.n)<0)n.push(me.n);if(!n.length)return null;n.sort(function(a,b){return b.length-a.length});return new RegExp('@('+n.map(function(x){return esc(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('|')+')','g')}
 function fMnHi(h,re){return re?h.replace(re,'<b class="fo-mn">@$1</b>'):h}
 function fCs(k,id){var f=fp.querySelector('.fo-comp'),bar=f&&f.querySelector('.fo-cbar'),ta=f&&f.querySelector('textarea');if(!bar)return;var m=(fDisc.msgs||[]).filter(function(x){return x.id===id})[0];if(!m)return;
  fDisc.cs={k:k,id:id};bar.hidden=false;bar.innerHTML='<span class="fo-cbi">'+(k==='edit'?FI.pen:'↩')+'</span><span class="fo-cbt"><b>'+(k==='edit'?'עריכת הודעה':'תגובה ל'+esc(m.u==='citi'?'ציטי':m.n))+'</b><small>'+esc(m.x.slice(0,90))+'</small></span><button type="button" class="fo-cbx" data-csx="1" aria-label="ביטול">'+IC.x+'</button>';
  if(k==='edit'){ta.value=m.x;(m.x.match(/@[^\s@]+(?: [^\s@]+)?/g)||[]).forEach(function(){});}ta.focus();try{ta.setSelectionRange(ta.value.length,ta.value.length)}catch(e){}}
 function fCsX(){fDisc.cs=null;var f=fp.querySelector('.fo-comp'),bar=f&&f.querySelector('.fo-cbar');if(bar){bar.hidden=true;bar.innerHTML=''}}
 function fMentIds(tx){var o=fDisc.mn||{},M=fMembers();Object.keys(M).forEach(function(k){o[M[k].n]=o[M[k].n]||k});return Object.keys(o).filter(function(n){return tx.indexOf('@'+n)>=0}).map(function(n){return o[n]}).filter(function(v,i,a){return a.indexOf(v)===i}).slice(0,10).join(',')}
 function fMnSug(ta){var f=ta.form,l=f.querySelector('.fo-mnl'),pre=ta.value.slice(0,ta.selectionStart||ta.value.length),m=/(^|\s)@([^\s@]{0,20})$/.exec(pre);if(!l)return;
  if(!m){l.hidden=true;return}var q=m[2],M=fMembers(),part={};(fDisc.msgs||[]).forEach(function(x){if(M[x.u])part[x.u]=1});
  var L=Object.keys(M).filter(function(k){return !q||M[k].n.indexOf(q)>=0}).sort(function(a,b){return (part[b]?1:0)-(part[a]?1:0)||M[a].n.localeCompare(M[b].n,'he')}).slice(0,6);
  if(!L.length){l.hidden=true;return}l.hidden=false;l.innerHTML=L.map(function(k){return '<button type="button" class="fo-mni" data-mni="'+esc(k)+'">'+fAv(M[k].ic,M[k].n)+'<span><b>'+esc(M[k].n)+'</b>'+(M[k].b?'<small>'+esc(M[k].b)+'</small>':'')+'</span></button>'}).join('')}
 function fMnPick(k){var ta=fp.querySelector('#fo-rep'),M=fMembers(),m=M[k];if(!ta||!m)return;var c=ta.selectionStart||ta.value.length,pre=ta.value.slice(0,c).replace(/@([^\s@]{0,20})$/,'@'+m.n+' ');ta.value=pre+ta.value.slice(c);fDisc.mn=fDisc.mn||{};fDisc.mn[m.n]=k;var l=ta.form.querySelector('.fo-mnl');if(l)l.hidden=true;ta.focus();try{ta.setSelectionRange(pre.length,pre.length)}catch(e){}}
 // אזכורים + אזהרות
 var fMt={items:[],warn:[],t:0};function fMtSeen(){try{return +localStorage.getItem('citi-fo-mseen')||0}catch(e){return 0}}
 function fMtN(){var s=fMtSeen();return fMt.items.filter(function(x){return x.at>s}).length}
 function fMtLoad(force){var me=FO();if(!me||(!force&&Date.now()-fMt.t<45e3))return Promise.resolve();fMt.t=Date.now();
  return fpost({mode:'fment',token:me.token}).then(function(j){if(!j||!j.ok)return;var old=fMtN(),oldK=fMt.items.map(function(x){return x.id}).join();fMt.items=j.items||[];fMt.warn=j.warn||[];fBadges();
   if(fMt.warn.length)fWarnShow();if(fMtN()>old&&old>=0&&fMt.ok0&&document.hidden&&'Notification' in window&&Notification.permission==='granted'&&navigator.serviceWorker){var L0=fMt.items[0];navigator.serviceWorker.ready.then(function(r){r.showNotification('@ '+L0.n+' הזכיר/ה אותך',{body:L0.tt+': '+L0.x,icon:'img/citi.webp',badge:'img/citi.webp',tag:'fo-ment',data:{u:'index.html?app=1#forum'}})}).catch(function(){})}fMt.ok0=1;if(oldK!==fMt.items.map(function(x){return x.id}).join()&&!fClosed&&/^(home|topic|news)$/.test((fst[fst.length-1]||[])[0]))fRender(1)}).catch(function(){})}
 function fMtBtn(){if(!fMt.items.length)return '';var n=fMtN();return '<button type="button" class="fo-newsbtn fo-mtbtn" data-go="ment"><span class="fo-badge'+(n?'':' fo-b0')+'">'+(n||'@')+'</span><span class="fo-cb"><b>אזכורים</b><small>'+(n?PL(n,'אזכור חדש','אזכורים חדשים'):'הודעות שהזכירו אותך')+'</small></span><span class="fo-go">'+FI.back+'</span></button>'}
 function fMtView(){var L=fMt.items,s=fMtSeen();try{localStorage.setItem('citi-fo-mseen',String(Date.now()))}catch(e){}
  fShow(fHead('אזכורים','הודעות שהזכירו אותך',1)+'<div class="fo">'+(L.length?'<ul class="fo-list">'+L.map(function(x){return '<li><button type="button" class="fo-card'+(x.at>s?' fo-new':'')+'" data-mt="'+esc(x.t)+'" data-mid="'+esc(x.id)+'"><span class="fo-cic">@</span><span class="fo-cb"><b>'+esc(x.n)+' · '+esc(x.tt)+'</b><small>'+esc(x.x)+'</small></span><span class="fo-go">'+FI.back+'</span></button></li>'}).join('')+'</ul>':'<div class="fo-empty"><b>עוד אין אזכורים</b><p>כשמישהו יכתוב @ והשם שלך בדיון, זה יופיע כאן.</p></div>')+'</div>');setTimeout(fBadges,50)}
 function fWarnShow(){if(document.querySelector('.fo-warnw'))return;var w=document.createElement('div');w.className='fo-shw fo-warnw fpan';
  w.innerHTML='<div class="fo-shbg"></div><section class="fo-sh" role="alertdialog" aria-modal="true" aria-labelledby="fo-wt"><form class="fo"><h3 id="fo-wt" tabindex="-1">⚠️ הודעה ממנהל הפורום</h3>'+fMt.warn.map(function(x){return '<p class="fo-warnx">'+esc(x.x).replace(/\n/g,'<br>')+'</p>'}).join('')+'<button type="button" class="fo-cta fo-wide" data-wok="1">הבנתי</button></form></section>';
  document.body.appendChild(w);w.querySelector('h3').focus();w.addEventListener('click',function(e){if(!e.target.closest('[data-wok]'))return;var me=FO();w.remove();fMt.warn=[];if(me)fpost({mode:'fwseen',token:me.token}).catch(function(){})})}
 // מנהל: אזהרה / חסימה לחבר מתוך הדיון
 function fMod(uid,nm){var me=FO();if(!me||!me.adm)return;var old=document.querySelector('.fo-modw');if(old)old.remove();var from=document.activeElement;
  var w=document.createElement('div');w.className='fo-shw fo-modw fpan';var close=function(){w.remove();if(from&&from.isConnected)from.focus({preventScroll:true})};
  w.innerHTML='<div class="fo-shbg"></div><section class="fo-sh" role="dialog" aria-modal="true" aria-labelledby="fo-mt"><div class="fo-shcv"><span class="fo-shgrab" aria-hidden="true"></span><button type="button" class="fo-ic fo-shx" data-x="1" aria-label="סגירה">'+IC.x+'</button></div><form class="fo fo-modf" novalidate><h3 id="fo-mt" tabindex="-1">ניהול: '+esc(nm)+'</h3><p class="fo-modi" role="status">בודקים אם כבר נשלחה אזהרה…</p>'+
   '<label class="fo-l">נוסח האזהרה<textarea name="w" rows="4" maxlength="600">שלום '+esc(nm)+', שמנו לב להודעות שלא מתאימות לכללי הפורום. נשמח שתקפיד/י על שיח מכבד וענייני. אם זה יחזור, נאלץ להסיר אותך מהפורום.</textarea></label>'+
   '<button class="fo-cta fo-wide fo-mwb">⚠️ שליחת אזהרה</button><div class="fo-aact"><button type="button" class="fo-pill fo-pdel" data-mk="1">🚫 חסימה מהפורום</button></div><p class="fo-vl fo-live" role="status" aria-live="polite"></p></form></section>';
  document.body.appendChild(w);w.querySelector('h3').focus({preventScroll:true});
  var say=function(x,bad){var l=w.querySelector('.fo-vl');l.textContent=x;l.className='fo-vl fo-live on'+(bad?' bad':'')},inf=w.querySelector('.fo-modi'),st={};
  fpost({mode:'fxwinfo',token:me.token,id:uid}).then(function(j){if(!j.ok){inf.textContent='';return}st=j;
   inf.innerHTML=j.kicked?'<b class="fo-bad">🚫 חסום/ה מהפורום</b>':j.n?'<b class="fo-warnd">⚠️ כבר נשלח'+(j.n>1?'ו '+j.n+' אזהרות':'ה אזהרה')+'</b> · האחרונה ב־'+new Date(j.last).toLocaleDateString('he-IL',{day:'numeric',month:'long'})+(j.seen?' (נקראה)':' (עוד לא נקראה)'):'עוד לא נשלחה אזהרה ל'+esc(nm)+'.';
   if(j.n)w.querySelector('.fo-mwb').textContent='⚠️ שליחת אזהרה נוספת';if(j.kicked){var k=w.querySelector('[data-mk]');k.dataset.mk='0';k.textContent='ביטול החסימה'}}).catch(function(){inf.textContent=''});
  w.addEventListener('click',function(e){var b=e.target.closest('button');if(e.target.classList.contains('fo-shbg')||(b&&b.dataset.x))return close();if(!b||!b.dataset.mk)return;
   if(b.dataset.mk==='1'){if(!confirm('לחסום את '+nm+'? לא יוכל/תוכל לכתוב או להצטרף שוב עם אותו מייל.'))return;fBusy(b,true,'');fpost({mode:'fkick',token:me.token,id:uid}).then(function(j){fBusy(b,false);if(!j.ok)return say(fErr(j),1);close();fLoad(true).then(function(){fRender(1);fSay(nm+' נחסם/ה')})}).catch(function(){fBusy(b,false);say('אין חיבור כרגע',1)})}
   else{fBusy(b,true,'');fpost({mode:'fxunblock',token:me.token,id:uid}).then(function(j){fBusy(b,false);if(!j.ok)return say(fErr(j),1);say('החסימה בוטלה. אפשר להצטרף שוב עם אותו מייל.')}).catch(function(){fBusy(b,false);say('אין חיבור כרגע',1)})}});
  w.addEventListener('submit',function(e){e.preventDefault();var x=String(e.target.elements.w.value||'').trim(),b=w.querySelector('.fo-mwb');if(x.length<5)return say('נא לכתוב נוסח',1);if(st.n&&!confirm('כבר נשלחה אזהרה ל'+nm+'. לשלוח עוד אחת?'))return;
   fBusy(b,true,'שולחים…');fpost({mode:'fxwarn',token:me.token,id:uid,text:x}).then(function(j){fBusy(b,false);if(!j.ok)return say(fErr(j),1);close();fSay('האזהרה נשלחה ל'+nm)}).catch(function(){fBusy(b,false);say('אין חיבור כרגע',1)})});
  w.addEventListener('keydown',function(e){if(e.key==='Escape'){e.stopPropagation();close()}})}
 // @ כמו בוואטסאפ: דיון שהזכירו אותי בו ועוד לא נכנסתי אליו מאז
 function fMtvGet(){try{return JSON.parse(localStorage.getItem('citi-fo-mtv')||'{}')||{}}catch(e){return {}}}
 function fAtN(tid){var v=fMtvGet()[tid]||0,base=fMtSeen0();return fMt.items.filter(function(x){return x.t===tid&&x.at>v&&x.at>base}).length}
 function fMtSeen0(){try{var b=+localStorage.getItem('citi-fo-mbase');if(!b){b=Date.now()-7*864e5;localStorage.setItem('citi-fo-mbase',String(b))}return b}catch(e){return 0}}
 function fAtTag(tid){return fAtN(tid)?'<span class="fo-at" aria-label="הזכירו אותך">@</span>':''}
 // חוזרים למקום שבו יצאתי: המסך האחרון בפורום והמקום בדיון
 var FPK='citi-fo-pos';function fPosGet(){try{return JSON.parse(localStorage.getItem(FPK)||'null')||{}}catch(e){return {}}}
 function fPosSave(){if(fClosed)return;var o=fPosGet(),top=fst[fst.length-1]||['home'];o.st=fst.filter(function(x){return /^(home|topic|disc|news|ment|mydel)$/.test(x[0])}).slice(-6);
  if(top[0]==='disc'){var a=[].filter.call(fp.querySelectorAll('.fo-x[id]'),function(x){return x.getBoundingClientRect().bottom>fp.getBoundingClientRect().top+60})[0];o.d=o.d||{};if(a)o.d[top[1]]={m:a.id.slice(3),end:fp.scrollTop+fp.clientHeight>=fp.scrollHeight-40,t:Date.now()};var K=Object.keys(o.d);if(K.length>40){K.sort(function(x,y){return o.d[x].t-o.d[y].t});delete o.d[K[0]]}}
  try{localStorage.setItem(FPK,JSON.stringify(o))}catch(e){}}
 var fPosT=0;fp.addEventListener('scroll',function(){clearTimeout(fPosT);fPosT=setTimeout(fPosSave,250)},{passive:true});
 // מנהל: מחיקה לגמרי או עם הסימן "ההודעה נמחקה"
 function fDelAsk(src){var w=document.createElement('div');w.className='fo-shw fpan';w.innerHTML='<div class="fo-shbg"></div><section class="fo-sh" role="dialog" aria-modal="true" aria-labelledby="fo-dt"><form class="fo"><h3 id="fo-dt" tabindex="-1">מחיקת ההודעה</h3><button type="button" class="fo-cta fo-wide" data-how="hard">🗑 מחיקה לגמרי<small class="fo-dhs">בלי שום סימן בדיון</small></button><button type="button" class="fo-pill fo-wide fo-dhs2" data-how="soft">להשאיר "ההודעה נמחקה"</button><button type="button" class="fo-link" data-x="1">ביטול</button></form></section>';
  document.body.appendChild(w);w.querySelector('h3').focus();var close=function(){w.remove();if(src.isConnected)src.focus({preventScroll:true})};
  w.addEventListener('click',function(e){var b=e.target.closest('button');if(e.target.classList.contains('fo-shbg')||(b&&b.dataset.x))return close();if(!b||!b.dataset.how)return;w.remove();src.dataset.how=b.dataset.how;src.click()});
  w.addEventListener('keydown',function(e){if(e.key==='Escape')close()})}
 // "הודעות שמחקתי": כל חבר יכול לשחזר הודעה שמחק בעצמו
 function fMyDel(){var me=FO();fShow(fHead('הודעות שמחקתי','אפשר לשחזר עד 5 דקות אחרי המחיקה',1)+'<div class="fo"><div class="fo-mydw"><div class="fo-load" aria-busy="true"><span></span><span></span><span></span></div></div></div>');if(!me)return;
  fpost({mode:'fmydel',token:me.token}).then(function(j){var c=fp.querySelector('.fo-mydw');if(!c)return;var L=(j&&j.items)||[];
   c.innerHTML=L.length?'<ul class="fo-list">'+L.map(function(x){return '<li class="fo-myd"><div class="fo-cb"><b>'+esc(x.tt)+'</b><small>'+esc(x.x)+'</small><small class="fo-mydt">נמחקה '+new Date(x.dt||x.at).toLocaleDateString('he-IL',{day:'numeric',month:'long'})+'</small></div>'+(Date.now()-(x.dt||0)<FED?'<button type="button" class="fo-undo" data-undo2="'+esc(x.id)+'" data-t2="'+esc(x.t)+'">↶ שחזור</button>':'<small class="fo-mydx">עברו 5 דקות</small>')+'</li>'}).join('')+'</ul>':'<div class="fo-empty"><b>אין הודעות שמחקת</b><p>הודעה שתמחק תופיע כאן, ואפשר לשחזר אותה עד 5 דקות.</p></div>'}).catch(function(){var c=fp.querySelector('.fo-mydw');if(c)c.innerHTML='<p class="fo-e">אין חיבור כרגע</p>'})}
 function fDisc(id,keep){var t=fd.topics.filter(function(x){return x.id===id})[0];if(!t)return fBack();var me=FO(),par=fd.topics.filter(function(x){return x.id===t.p})[0],ob=fDisc.soft&&fp.querySelector('.fo-msgs'),oldH=ob?ob.innerHTML:'',sk=fDisc.soft===2,sy=fp.scrollTop;fDisc.soft=0;
  fShow(fHead(t.t,par?par.t:t.f,1)+'<div class="fo fo-dv"><div class="fo-msgs"><div class="fo-load" aria-busy="true"><span></span><span></span><span></span></div></div>'+(me&&me.adm?'<div class="fo-adm"><button type="button" class="fo-lock" data-lock="'+(t.lk?'0':'1')+'" data-id="'+esc(id)+'">'+(t.lk?'🔓 פתיחת הדיון מחדש':'🔒 סגירת הדיון לתגובות')+'</button><button type="button" class="fo-lock" data-act="'+esc(id)+'">✏️ שינוי שם / העברה</button><button type="button" class="fo-del" data-hide="t" data-id="'+esc(id)+'">מחיקת הדיון</button></div>':'')+'</div>'+
   (t.lk?'<div class="fo-comp fo-locked" role="note">🔒 הדיון נסגר לתגובות על ידי מנהל הפורום</div>':me||PROF()?'<form class="fo-comp">'+(CITI_API?'<button type="button" class="fo-ct" data-go="cauto" aria-pressed="'+cAuto()+'" title="ציטי יענה על שאלות בדיון"><img src="img/citi.webp" alt="" width="22" height="22"><span class="sr">ציטי עונה על שאלות</span><i>'+(cAuto()?'פועל':'כבוי')+'</i></button>':'')+'<div class="fo-cbar" hidden></div><div class="fo-mnl" role="listbox" aria-label="אזכור חבר" hidden></div><label class="sr" for="fo-rep">תגובה</label><textarea id="fo-rep" name="text" maxlength="1500" rows="1" placeholder="כתיבת תגובה…" required></textarea><button class="fo-send" aria-label="שליחה">'+FI.send+'</button></form>'
     :'<div class="fo-comp fo-comp-j"><button type="button" class="fo-cta fo-wide" data-go="join">הצטרפות כדי להגיב</button></div>'),keep);
  if(oldH){var nb=fp.querySelector('.fo-msgs');if(nb){nb.innerHTML=oldH;fp.scrollTop=sk?sy:fp.scrollHeight}}
  fget('ft='+encodeURIComponent(id)).then(function(j){var b=fp.querySelector('.fo-msgs');if(!b)return;if(!j.ok){b.innerHTML='<p class="fo-e">הדיון לא נמצא</p>';return}
   fDisc.msgs=j.msgs;fSeen(id,Math.max(t.n||0,(j.msgs||[]).filter(function(m){return !m.bot}).length,(j.msgs||[]).length));
   var NC=[['#B4428A','#FCE8F3'],['#C2571A','#FFEEDD'],['#7B4BC4','#EFE7FC'],['#0E7C7C','#DDF4F2'],['#9A6B00','#FFF4C9'],['#B3261E','#FDE4E1'],['#3F51B5','#E6E9FB'],['#6D4C41','#F1E7E1'],['#AD1457','#FBE1EC']],US={},nc=function(u){if(US[u]==null){var k=Object.keys(US).length,h=0;String(u).split('').forEach(function(c){h=(h*31+c.charCodeAt(0))%997});US[u]=k<NC.length?(h+k*7)%NC.length:h%NC.length;var used=Object.keys(US).filter(function(x){return x!==u}).map(function(x){return US[x]});if(k<NC.length)while(used.indexOf(US[u])>=0)US[u]=(US[u]+1)%NC.length}return NC[US[u]]};
   var hm=function(t){return new Date(t).toLocaleTimeString('he-IL',{hour:'2-digit',minute:'2-digit'})},dk=function(t){var d=new Date(t);return d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate()},
    dl=function(t){var n=new Date(),y=new Date(n-864e5);return dk(t)===dk(n)?'היום':dk(t)===dk(y)?'אתמול':new Date(t).toLocaleDateString('he-IL',{day:'numeric',month:'long'})};
   fDisc.cs=null;fDisc.mn={};var MRE=fMnRe(),MI={};j.msgs.forEach(function(m){MI[m.id]=m});
   b.innerHTML=j.msgs.length?j.msgs.map(function(m,i){var bot=m.u==='citi',mine=me&&m.u===me.id,can=me&&(mine||me.adm),q=m.r?MI[m.r]:null,ued=mine&&!bot&&!me.adm&&Date.now()-m.at<FED,pv=j.msgs[i-1],nd=!pv||dk(pv.at)!==dk(m.at),grp=!nd&&pv.u===m.u&&m.at-pv.at<6e5;
     if(m.d)return (nd?'<div class="fo-day"><span>'+dl(m.at)+'</span></div>':'')+'<article id="fm-'+esc(m.id)+'" class="fo-x fo-gone grp'+(mine?' mine':'')+'">'+(mine?'':'<span class="fo-avs"></span>')+'<div class="fo-xb">'+(mine?'':'<header><b style="color:'+nc(m.u)[0]+'">'+esc(m.n)+'</b></header>')+'<p><svg class="fo-gi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg>'+(m.da?(mine?'ההודעה שלך נמחקה על ידי המנהל':'ההודעה נמחקה על ידי המנהל'):mine?'מחקת את ההודעה הזו':'ההודעה נמחקה')+'</p><footer>'+(mine&&!m.da&&m.dt&&Date.now()-m.dt<FED?'<button type="button" class="fo-undo" data-undo="'+esc(m.id)+'">שחזור</button>':'')+(me&&me.adm?'<button type="button" class="fo-ic fo-xdel" data-hide="m" data-id="'+esc(m.id)+'" aria-label="מחיקה לגמרי">'+IC.x+'</button>':'')+'<time datetime="'+new Date(m.at).toISOString()+'">'+hm(m.at)+'</time></footer></div></article>';
     return (nd?'<div class="fo-day"><span>'+dl(m.at)+'</span></div>':'')+'<article id="fm-'+esc(m.id)+'" class="fo-x'+(mine?' mine':'')+(bot?' fo-bt':'')+(grp?' grp':'')+'"'+(mine||bot?'':' style="--bb:'+nc(m.u)[1]+'"')+'>'+(mine?'':grp?'<span class="fo-avs"></span>':bot?'<span class="fo-av fo-cav"><img src="img/citi.webp" alt=""></span>':'<button type="button" class="fo-avb" data-pu="'+esc(m.u)+'" data-pn="'+esc(m.n)+'" data-pbz="'+esc(m.b||'')+'" data-pic="'+esc(m.ic||'')+'" aria-label="הפרופיל של '+esc(m.n)+'">'+fAv(m.ic,m.n)+'</button>')+
      '<div class="fo-xb">'+(mine||grp?'<b class="sr">'+esc(m.n)+'</b>':'<header>'+(bot?'<b style="color:#2F6DB5">'+esc(m.n)+'</b>':'<button type="button" class="fo-nmb" data-pu="'+esc(m.u)+'" data-pn="'+esc(m.n)+'" data-pbz="'+esc(m.b||'')+'" data-pic="'+esc(m.ic||'')+'" style="color:'+nc(m.u)[0]+'">'+esc(m.n)+VB+'</button>')+(bot?'<em class="fo-bot">בוט</em>':'')+(m.b?'<span>'+esc(m.b)+'</span>':'')+'</header>')+
      (m.r?'<button type="button" class="fo-qt" data-jump="'+esc(m.r)+'">'+(q&&!q.d?'<b>'+esc(q.u==='citi'?'ציטי':q.n)+'</b><span>'+esc(q.x.slice(0,110))+'</span>':'<span>ההודעה המקורית נמחקה</span>')+'</button>':'')+
      '<p>'+fMnHi(esc(m.x),MRE).replace(/\n/g,'<br>')+'</p><footer>'+(me&&!t.lk?'<button type="button" class="fo-ic fo-xdel fo-rp" data-rep="'+esc(m.id)+'" aria-label="תגובה להודעה">'+FI.reply+'</button>':'')+(ued?'<button type="button" class="fo-ic fo-xdel" data-uedit="'+esc(m.id)+'" aria-label="עריכת ההודעה (עד 5 דקות)">'+FI.pen+'</button>':'')+(me&&me.adm&&!bot&&!mine?'<button type="button" class="fo-ic fo-xdel" data-mod="'+esc(m.u)+'" data-mn="'+esc(m.n)+'" aria-label="אזהרה או חסימה ל'+esc(m.n)+'">'+FI.shield+'</button>':'')+(me&&me.adm&&!bot&&mine?'<button type="button" class="fo-ic fo-xdel" data-medit="'+esc(m.id)+'" aria-label="עריכת ההודעה"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg></button>':'')+(can?'<button type="button" class="fo-ic fo-xdel" data-hide="m" data-id="'+esc(m.id)+'" aria-label="מחיקת ההודעה">'+FI.trash+'</button>':'')+(m.w?'<em class="fo-ed">שוחזרה</em>':'')+(m.e?'<em class="fo-ed">נערכה</em>':'')+'<time datetime="'+new Date(m.at).toISOString()+'">'+hm(m.at)+'</time>'+(mine?'<i class="fo-tick" aria-hidden="true">✓✓</i>':'')+'</footer></div></article>'}).join('')
    :'<div class="fo-empty"><img src="img/citi-write.webp" alt="" width="100" height="100"><b>עוד אין הודעות</b><p>כתבו את ההודעה הראשונה.</p></div>';
   if(me&&!t.lk&&j.msgs.length&&CITI_API){var ab=document.createElement('button');ab.type='button';ab.className='fo-ask';ab.dataset.go='citi';ab.innerHTML='<img src="img/citi.webp" alt="" width="26" height="26">לשאול את ציטי על הדיון';b.appendChild(ab)}
   if(fDisc.auto===id){fDisc.auto='';var lm=j.msgs[j.msgs.length-1];if(lm&&me&&lm.u===me.id)fCitiRun(id,lm.x,false,{re:lm.id})}
   if(fDisc.upd&&fDisc.upd.t===id){var U=fDisc.upd;fDisc.upd=null;fCitiRun(id,U.q,false,{upd:U.bot})}
   var P=(fPosGet().d||{})[id],rs=fDisc.restore;fDisc.restore=0;
   if(sk)fp.scrollTop=sy;else if(keep)fp.scrollTop=fp.scrollHeight;else if(P&&!P.end&&fp.querySelector('#fm-'+P.m)){var am=fp.querySelector('#fm-'+P.m);fp.scrollTop+=am.getBoundingClientRect().top-fp.getBoundingClientRect().top-70}else if(P||rs)fp.scrollTop=fp.scrollHeight;
   var AT=fMt.items.filter(function(x){return x.t===id&&x.at>(fMtvGet()[id]||0)&&x.at>fMtSeen0()&&fp.querySelector('#fm-'+x.id)});
   if(AT.length){var aj=document.createElement('button');aj.type='button';aj.className='fo-atj';aj.dataset.jump=AT[0].id;aj.setAttribute('aria-label','מעבר להודעה שהזכירו אותך');aj.textContent='@';var dv=fp.querySelector('.fo-dv');if(dv)dv.appendChild(aj)}
   var mv=fMtvGet();mv[id]=Date.now();try{localStorage.setItem('citi-fo-mtv',JSON.stringify(mv))}catch(e){}fBadges();
   if(fJoin.dr&&fJoin.dr.t===id&&FO()){var dt=fp.querySelector('textarea[name=text]');if(dt){dt.value=fJoin.dr.x;dt.focus()}fJoin.dr=null}}).catch(function(){var b=fp.querySelector('.fo-msgs');if(b)b.innerHTML=fErrBox()})}

 // ===== הצטרפות: מסך אחד, ואז קוד =====
 function fJoin(step){var p=PROF()||{},o=fJoin.o||{};
  if(step!=='code'){fShow(fHead('הצטרפות לפורום','חינם · לוקח דקה',1)+'<form class="fo fo-jf" novalidate>'+
    '<div class="fo-auto fo-jv"><label class="fo-l"><span class="lbt">אימות הפרופיל<b class="rq" aria-hidden="true">*</b></span><span class="fo-jvr"><input name="email" type="text" maxlength="120" autocomplete="email" placeholder="טלפון או מייל" value="'+esc(o.email||o.phone||p.e||p.p||'')+'"><button type="button" class="fo-jsend">שליחת קוד</button></span><small><b class="vwhy">כדי שאף אחד לא יכתוב בשמך. </b>נשלח אליך קוד במייל.</small></label><div class="fo-jcode" hidden></div><div class="g-box"></div><p class="fo-jmsg" role="status"></p></div>'+
    '<label class="fo-l"><span class="lbt">איך לקרוא לך?<b class="rq" aria-hidden="true">*</b></span><input name="name" maxlength="40" required autocomplete="given-name" value="'+esc(o.name||p.n||'')+'"></label>'+
    '<label class="fo-l"><span class="lbt">שם העסק <i class="opt">(רשות)</i></span><input name="biz" maxlength="60" autocomplete="organization" value="'+esc(o.biz||p.b||(BIZ()||{}).name||'')+'"></label>'+
    '<label class="fo-l">תחום<select name="field">'+FF().map(function(x){return '<option'+(x===(o.field||fcur.f)?' selected':'')+'>'+esc(x)+'</option>'}).join('')+'</select></label>'+

    FANui()+'<button class="fo-cta fo-wide">הרשמה</button></form>');fJoinBind();return}
  fShow(fHead('הקוד שקיבלת במייל','נשלח אל '+fTo(o),1)+'<form class="fo fo-cf" novalidate><img class="fo-mail" src="img/citi-write.webp" alt="" width="96" height="96">'+
   '<label class="fo-l fo-codel">קוד בן 6 ספרות<input class="fo-code" name="code" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="one-time-code" required dir="ltr"></label>'+
   '<button class="fo-cta fo-wide">כניסה לפורום</button>'+
   '<p class="fo-hint">לא הגיע? כדאי לבדוק בספאם או ב"קידומי מכירות".</p><div class="fo-row"><button type="button" class="fo-link" data-go="resend" disabled>שליחה מחדש (30)</button><button type="button" class="fo-link" data-go="join">שינוי מייל או טלפון</button></div></form>');
  var b=fp.querySelector('[data-go=resend]'),n=30,ti=setInterval(function(){if(!b.isConnected)return clearInterval(ti);n--;if(n<=0){clearInterval(ti);b.disabled=false;b.textContent='שליחה מחדש'}else b.textContent='שליחה מחדש ('+n+')'},1000);
  setTimeout(function(){var c=fp.querySelector('.fo-code');if(c)c.focus()},50)}
 // שליחת קוד בתוך תיבת האימות (צמוד לאימות), והקוד נכנס באותה תיבה
 function fJoinBind(){var fm=fp.querySelector('.fo-jf');if(!fm)return;var E=fm.elements,bx=fm.querySelector('.fo-jcode'),jm=fm.querySelector('.fo-jmsg'),sb=fm.querySelector('.fo-jsend');fJoin.sent=0;
  var say=function(t,bad){jm.textContent=t;jm.className='fo-jmsg'+(bad?' bad':'')};
  var send=function(){FANread(fm);var jo={name:String(E.name.value||'').trim()||'חבר/ה',biz:String(E.biz.value||'').trim(),field:String(E.field.value||'')},ie=fId(E.email.value,jo);
   if(ie){E.email.setAttribute('aria-invalid','true');E.email.focus();return say(ie,1)}E.email.removeAttribute('aria-invalid');
   jo.ctx='join';fJoin.o=jo;sb.disabled=true;sb.textContent='שולחים…';say('');
   fSendCode(jo).then(function(j){sb.disabled=false;if(!j.ok){sb.textContent='שליחת קוד';return say(fErr(j),1)}
    fJoin.sent=1;sb.textContent='שליחה מחדש';bx.hidden=false;
    bx.innerHTML='<label class="fo-l">הקוד שנשלח אל <span dir="ltr">'+esc(fTo(jo))+'</span><input class="fo-code" name="code" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="one-time-code" dir="ltr" placeholder="6 ספרות"></label><small>במייל יש גם כפתור "לאישור בלחיצה". לא הגיע? כדאי לבדוק בספאם.</small>';
    var c=bx.querySelector('.fo-code');c.addEventListener('input',function(){c.value=c.value.replace(/\D/g,'').slice(0,6);if(c.value.length===6)say('✓ עכשיו לוחצים "הרשמה" למטה')});
    setTimeout(function(){c.focus()},40);say('שלחנו קוד. מזינים אותו כאן, ואז "הרשמה".')}).catch(function(){sb.disabled=false;sb.textContent='שליחת קוד';say('אין חיבור כרגע. נסו שוב.',1)})};
  gBtn(fm.querySelector('.g-box'),function(cred){FANread(fm);var fld=String(E.field.value||'');gVerify(cred,{name:String(E.name.value||'').trim(),field:fld,biz:FAN()?'':String(E.biz.value||'').trim()},function(j){fJoin.sent=0;fJoinBack(j.f||fld);Promise.all([fLoad(true),fMe()]).then(function(){fRender();fSay('ברוכים הבאים לפורום!')})},say)});
  sb.onclick=send;E.email.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();send()}})}
 function fSendCode(o){var p=PROF()||{};return fpost({mode:'fjoin',name:o.name,biz:FAN()?'':o.biz,field:o.field,email:o.email||'',phone:o.phone||p.p||'',ic:p.ic||'',ctx:o.ctx||''}).then(function(j){if(j&&j.ok){o.mask=j.mail||'';try{localStorage.setItem('citi-vc-pend',JSON.stringify({e:o.email||'',p:o.phone||'',m:o.mask||'',x:o.ctx||'fo',t:Date.now()}))}catch(e){}}return j})}
 // מייל או טלפון (טלפון: הקוד נשלח למייל של העסק במאגר)
 function fId(v,o){v=String(v||'').trim();o.email='';o.phone='';o.mask='';if(/@/.test(v)){if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))return 'נא לכתוב מייל תקין';o.email=v;return ''}var d=NPH(v);if(d.length<9)return 'נא לכתוב מייל או מספר טלפון מלא';o.phone=d;return ''}
 function fTo(o){return o.email||o.mask||o.phone}
 // אחרי הצטרפות: חוזרים למקום שממנו הגיעו (למשל הדיון שרצו לכתוב בו), ואם אין – לדף הבית של התחום
 function fJoinBack(f){var s=fst.filter(function(x){return x[0]!=='join'});if(s.length&&!(s.length===1&&s[0][0]==='home')){fst=s;var tp=s[s.length-1];if(tp[0]==='disc'&&!fJoin.dr)fJoin.dr={t:tp[1],x:''}}else{fcur.f=fNorm(f)||fcur.f;fst=[['home']]}}
 // ===== אימות בהתחברות עם גוגל (באתר ובאפליקציה מהדפדפן; לא ב-APK – גוגל חוסמת שם) =====
 var GCID='665734813645-v1evdglcis0s4ebhq7cv7qho0ifab63f.apps.googleusercontent.com';
 function gOk(){return (location.protocol==='https:'||location.hostname==='localhost')&&!/; wv\)/.test(navigator.userAgent)&&!window.CITI_APK}
 function gLoad(){if(gLoad.p)return gLoad.p;gLoad.p=new Promise(function(res,rej){var x=document.createElement('script');x.src='https://accounts.google.com/gsi/client';x.async=true;x.onload=function(){window.google&&google.accounts?res(google):rej()};x.onerror=function(){gLoad.p=null;rej()};document.head.appendChild(x)});return gLoad.p}
 function gBtn(box,cb){if(!box||!gOk())return;box.innerHTML='<div class="g-or"><span>או בלחיצה אחת</span></div><div class="g-slot"></div>';
  gLoad().then(function(g){if(!box.isConnected)return;g.accounts.id.initialize({client_id:GCID,callback:function(r){if(r&&r.credential)cb(r.credential)},ux_mode:'popup',auto_select:false,itp_support:true});
   g.accounts.id.renderButton(box.querySelector('.g-slot'),{theme:'outline',size:'large',text:'continue_with',shape:'pill',locale:'he',logo_alignment:'center',width:Math.max(220,Math.min(340,(box.clientWidth||300)))})}).catch(function(){box.innerHTML=''})}
 function gVerify(cred,o,done,say){var p=PROF()||{};say('מאמתים עם גוגל…');
  fpost({mode:'fgoogle',cred:cred,name:o.name||p.n||'',field:fNorm(o.field||p.f||'')||'',biz:o.biz||p.b||'',phone:p.p||'',ic:p.ic||''}).then(function(j){if(!j||!j.ok)return say(fErr(j||{}),1);
   fVerOk({email:j.email},j);FOset({token:j.token,id:j.id,n:j.n,f:j.f,adm:!!j.adm});try{localStorage.setItem('citi-fo-mail',j.email);localStorage.setItem(VM,j.email)}catch(e){}fme=null;FOREF();done(j)}).catch(function(){say('אין חיבור כרגע. נסו שוב.',1)})}
 function fVerOk(o,j){try{localStorage.removeItem('citi-vc-pend')}catch(e){}var p=PROF();if(!p){j=j||{};p={n:j.n||'',f:j.f||''}}if(o.email&&!p.e)p.e=o.email;if(o.phone&&!p.p)p.p=o.phone;try{localStorage.setItem(PK,JSON.stringify(p))}catch(e){}}
 // שמירת פרופיל: מעדכנים גם את הפרופיל בפורום (שם, עסק, תחום, טלפון, דמות)
 function fSync(p){var me=FO();if(!me||!p)return;var f=fNorm(p.f||'');fpost({mode:'fupd',token:me.token,name:p.n||'',biz:FAN()?'':(p.b||''),field:FF().indexOf(f)>=0?f:'',phone:p.p||'',ic:p.ic||''}).then(function(j){if(!j||!j.ok||!FO())return;me.n=j.n;me.f=j.f;FOset(me);fme=null;if(fd)fLoad(true)}).catch(function(){})}

 // ===== דיון חדש (עם בדיקת נושא דומה) =====
 var TS={events:['כמה לגבות על אירוע קטן מול גדול?','איך מתמודדים עם ביטול ברגע האחרון?','מקדמה: כמה ומתי?','איך מקבלים יותר הפניות מאולמות?','עונת חתונות: איך לא להישחק?'],
  health:['איך מסבירים ללקוח את מחיר הטיפול?','איך שומרים על מטופלים לאורך זמן?','סדרת טיפולים או טיפול בודד?','איך מקבלים הפניות מרופאים?','ביטוח אחריות מקצועית: מה מומלץ?'],
  beauty:['כמה לגבות על טיפול ביתי?','איך ממלאים חורים ביומן?','מאיפה כדאי לקנות חומרים?','אינסטגרם או וואטסאפ: מה מביא יותר לקוחות?','מה עושים עם לקוחה שלא מגיעה?'],
  build:['איך מתמחרים עבודה לפני שרואים אותה?','לקוח שלא משלם: מה עושים?','קבלן משנה אמין: איך בוחרים?','מקדמה וחוזה בשיפוץ קטן','איפה הכי משתלם לקנות חומרים?'],
  tech:['תמחור פרויקט: שעתי או קבוע?','איך משיגים לקוחות בלי פרסום ממומן?','איך מגדירים דרישות כדי שהפרויקט לא יתפוצץ?','ריטיינר חודשי: איך מציעים?','כלים ותוכנות שחוסכים זמן'],
  food:['איך מתמחרים מגש אירוח?','איך מתמודדים עם ימים שקטים?','כשרות: מה צריך לעסק ביתי?','משלוחים: עצמאי או חברה?','רעיונות למתנות לחגים'],
  trade:['איך מוכרים יותר לפני חגים?','חנות פיזית או אונליין?','מלאי: כמה להחזיק?','החזרות והחלפות: איזו מדיניות?','ספקים מחו״ל: המלצות'],
  fin:['איך מסבירים ללקוח את שכר הטרחה?','איך משיגים לקוחות בלי להישמע מוכר?','שיתופי פעולה עם מתווכים ורואי חשבון','כלים לניהול תיקי לקוחות','שאלות נפוצות של לקוחות על משכנתא'],
  biz:['כמה לגבות על פגישת ייעוץ?','איך מראים ללקוח תוצאות?','חבילת ליווי: איך בונים?','לקוחות מהקהילה: איך מגיעים?','כלים לניהול פגישות ותזכורות'],
  law:['איך מתמחרים שירות משפטי לעסקים קטנים?','פגישת ייעוץ ראשונה: חינם או בתשלום?','תוכן מקצועי ברשתות: כמה לחשוף?','הפניות הדדיות בין בעלי מקצוע','שאלות שחוזרות אצל לקוחות'],
  re:['עמלה: כמה ומתי מבקשים?','איך משיגים נכסים לשיווק?','בלעדיות: איך משכנעים בעל נכס?','שיתופי פעולה בין מתווכים','צילום נכס: עושים לבד או מזמינים?'],
  mkt:['כמה לגבות על ניהול רשתות?','איך מוצאים לקוחות קבועים?','איך מציגים ללקוח תוצאות?','כלי AI שבאמת עוזרים בעבודה','ריטיינר או פרויקט?'],
  travel:['איך ממלאים את העונה השקטה?','Booking מול הזמנות ישירות','מדיניות ביטולים שעובדת','איך מקבלים ביקורות טובות?','שיתופי פעולה עם מסעדות ואטרקציות'],
  other:['כמה לגבות על השירות שלי?','איך משיגים לקוחות חדשים?','המלצה על רואה חשבון לעסק קטן','שיתוף פעולה: מי מחפש?','כלים שחוסכים לי זמן']};
 function fSug(f){return TS[PMCAT.id(f)]||TS.other}
 function fNewD(pid){var t=pid?fd.topics.filter(function(x){return x.id===pid})[0]:null,f=t?t.f:fcur.f,pr=fNewD.pre||{};fNewD.pre=null;
  fShow(fHead('דיון חדש',t?t.t:f,1)+'<form class="fo fo-nd" novalidate>'+(pr.title?'':'<div class="fo-sug"><p>רעיונות לדיון ב'+esc(f.split(/[ ,]/)[0])+':</p><div class="fo-sgl">'+fSug(f).slice(0,2).map(function(x){return '<button type="button" class="fo-sg" data-sg="'+esc(x)+'">'+esc(x)+'</button>'}).join('')+(CITI_API?'<button type="button" class="fo-sg fo-sgai" data-go="aisug"><img src="img/citi.webp" alt="" width="20" height="20">עוד רעיונות מציטי</button>':'')+'</div></div>')+
   '<label class="fo-l">על מה הדיון?<input name="title" maxlength="80" required placeholder="למשל: כמה לגבות על חבילת צילום חתונה?" value="'+esc(pr.title||'')+'"></label>'+
   '<label class="fo-l">ההודעה הראשונה<textarea name="text" maxlength="1500" rows="5" placeholder="פרטו קצת, כדי שיהיה קל לענות">'+esc(pr.text||'')+'</textarea></label>'+(pr.title?'<p class="fo-hint">השאלה שלך מהצ׳אט עם ציטי. אפשר לערוך לפני הפרסום.</p>':'')+'<div class="fo-sim"></div><button class="fo-cta fo-wide">פרסום הדיון</button></form>')}
 // ===== ציטי בפורום: בקשה קצרה לשרת, והתשובה כטקסט =====
 function fAI(q,ctx){return fetch(CITI_API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({q:q.slice(0,300),hist:[{r:'u',t:ctx.slice(0,1500)},{r:'a',t:'הבנתי.'}],mode:'site',prof:PROF()})}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(r){var txt=(r&&r.text)||'',m=txt.match(/\{[\s\S]*\}/),o=pj(m&&m[0]);return String(o&&o.answer||txt)})}
 function fAISearch(){var box=fp.querySelector('.fo-air'),q=String(fq||'').trim(),D=(function(){var A=fAll(fcur.f),o=[],n=90;for(var i=0;i<A.length;i++){n+=String(A[i].t).length+String(A[i].f).split(/[ ,]/)[0].length+8;if(n>1450)break;o.push(A[i])}return o})();if(!box)return;if(q.length<3){fSay('כתבו קודם במה רציתם לשאול',1);var qi=fp.querySelector('.fo-q');if(qi)qi.focus();return}
  box.innerHTML='<div class="fo-citi"><img src="img/citi.webp" alt="" width="40" height="40"><div><b>ציטי מחפש לפי משמעות…</b><div class="cdots"><i></i><i></i><i></i></div></div></div>';
  fAI('השאלה שלי: "'+q+'". אילו מהדיונים ברשימה עוסקים בזה באמת (לפי משמעות, לא רק מילים)? ענה רק במספרים מופרדים בפסיק, עד 3, מהכי מתאים. אם אין דיון מתאים ענה 0.','נושאים ודיונים בכל הפורום (התחום שלי: "'+fcur.f+'"):\n'+D.map(function(x,i){return (i+1)+'. '+x.t+' ['+String(x.f).split(/[ ,]/)[0]+']'}).join('\n')).then(function(a){if(!box.isConnected)return;
   var N=(a.match(/\d+/g)||[]).map(Number).filter(function(n){return n>0&&n<=D.length}).filter(function(n,i,A){return A.indexOf(n)===i}).slice(0,3),R=N.map(function(n){return D[n-1]});
   // תוצאות לפי מילים קודמות תמיד, ואחריהן מה שציטי מצא לפי משמעות
   var q2=NB(q),W=fWds(q),WH=fAll(fcur.f).filter(function(x){return NB(x.t).indexOf(q2)>=0||W.some(function(w){return fWds(x.t).indexOf(w)>=0})});R=WH.concat(R.filter(function(x){return WH.indexOf(x)<0})).slice(0,5);
   var rs=fp.querySelector('.fo-res'),fm=fp.querySelector('.fo-fm');if(rs)rs.innerHTML=fm?'<div class="fo-lr"><h3 class="fo-h">תחומים</h3>'+fm.outerHTML+'</div>':'';
   box.innerHTML=R.length?'<div class="fo-citi"><img src="img/citi.webp" alt="" width="40" height="40"><div><b>ציטי:</b> '+(R.length>1?'מצאתי דיונים על זה:':'יש כבר דיון על זה:')+'</div></div><ul class="fo-dl">'+R.map(fDiscItem).join('')+'</ul>'
    :'<div class="fo-citi"><img src="img/citi.webp" alt="" width="40" height="40"><div><b>ציטי:</b> עוד אין דיון על זה. רוצים לפתוח אחד?</div></div>'+(FO()||PROF()?'<button type="button" class="fo-cta fo-wide" data-go="newq">'+FI.plus+'לפתוח דיון על זה</button>':'')}).catch(function(){if(box.isConnected)box.innerHTML='<p class="fo-e">ציטי לא זמין כרגע. אפשר לחפש במילים.</p>'})}
 function fAISug(b){var p=PROF()||{},f=fcur.f;fBusy(b,true,'ציטי חושב…');
  fAI('תציע 4 נושאים לדיון בפורום בעלי עסקים בתחום "'+f+'"'+(p.b||p.s?' (העסק שלי: '+[p.b,p.s].filter(Boolean).join(', ')+')':'')+'. שאלות קצרות ומעשיות שבעלי עסקים באמת מתלבטים בהן, עד 8 מילים כל אחת. ענה רק ברשימה, כל נושא בשורה.','פורום בעלי עסקים, תחום '+f).then(function(a){b.remove();var L=a.split(/\n+/).map(function(x){return x.replace(/^[\s\d.\-•*·)]+/,'').replace(/\*\*/g,'').trim()}).filter(function(x){return x.length>4&&x.length<70&&!/[:：]$/.test(x)&&!/^(הנה|בטח|כמובן)/.test(x)}).slice(0,4),w=fp.querySelector('.fo-sgl');if(!w)return;
   L.forEach(function(x){var e=document.createElement('button');e.type='button';e.className='fo-sg fo-sgn';e.dataset.sg=x;e.textContent=x;w.appendChild(e)});if(!L.length)fSay('לציטי אין כרגע רעיונות נוספים',1)}).catch(function(){fBusy(b,false);fSay('ציטי לא זמין כרגע',1)})}
 // ===== נושא כללי חדש (מנהל: נפתח מיד, חבר: בקשה ליוסי) =====
 function fNewT(){var me=FO()||{};
  fShow(fHead(me.adm?'נושא כללי חדש':'הצעת נושא חדש',fcur.f,1)+'<form class="fo fo-rq" novalidate>'+(me.adm?'':'<p class="fo-hint">יוסי יקבל את ההצעה, ואחרי אישור הנושא יופיע בפורום.</p>')+
   '<label class="fo-l">שם הנושא<input name="title" maxlength="80" required placeholder="למשל: מחירים ותמחור"></label>'+(me.adm?'':'<label class="fo-l">למה כדאי לפתוח אותו? <i>(לא חובה)</i><textarea name="text" maxlength="600" rows="3"></textarea></label>')+'<div class="fo-sim"></div>'+
   '<button class="fo-cta fo-wide">'+(me.adm?'פתיחת הנושא':'שליחה ליוסי')+'</button></form>')}
 // ===== תחום חדש (בעל עסק מציע, יוסי מאשר) =====
 function fNewF(){var me=FO()||{};
  fShow(fHead(me.adm?'הוספת תחום':'הצעת תחום חדש','',1)+'<form class="fo fo-nf" novalidate>'+(me.adm?'':'<p class="fo-hint">ציטי תבדוק שאין כבר תחום כזה. אחרי שיוסי יאשר, התחום יופיע בפורום.</p>')+
   '<label class="fo-l">שם התחום<input name="name" maxlength="40" required placeholder="למשל: מוזיקה לאירועים"></label><div class="fo-sim"></div>'+
   '<button class="fo-cta fo-wide">'+(me.adm?'הוספת התחום':'שליחה ליוסי')+'</button></form>')}
 function fCatLocal(n,how){try{var c=CATS(),h=CHIDE();c=c.filter(function(x){return x!==n});h=h.filter(function(x){return x!==n});if(how==='hide')h.push(n);else c.push(n);localStorage.setItem('citi-cats',JSON.stringify(c));localStorage.setItem('citi-cats-hide',JSON.stringify(h))}catch(e){}}
 // ===== מנהל: בקשות, תחומים וחברים =====
 var fatab='o';
 var ATABS=[['o','סקירה'],['p','ממתינים'],['t','נושאים'],['f','תחומים'],['m','חברים'],['b','סל מחיקה'],['a','אפליקציה']],faq='',fastat=null;
 var SHEET_LINK='https://docs.google.com/spreadsheets/d/1dml3dUp-rIR2GZPvdNMb23vW13glCm3L8LEQHUoPPf0/edit';
 function fDT(t){return t?new Date(t).toLocaleDateString('he-IL',{day:'numeric',month:'numeric'})+' '+new Date(t).toLocaleTimeString('he-IL',{hour:'2-digit',minute:'2-digit'}):''}
 function fAdmBar(me){if(!me||!me.adm)return '';var n=fastat?fastat.pend+fastat.rm+fastat.ed:0;return '<button type="button" class="fo-admbar" data-go="admin"><span class="fo-admic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/></svg></span><span class="fo-cb"><b>לוח ניהול</b><small>הפורום, האפליקציה ומאגר העסקים</small></span>'+(n?'<span class="fo-badge">'+n+'</span>':'')+'<span class="fo-go">'+FI.back+'</span></button>'}
 function fStatLoad(){var me=FO();if(!me||!me.adm)return Promise.resolve(null);return fpost({mode:'fastat',token:me.token}).then(function(j){if(j&&j.ok){fastat=j.s;return j.s}return null}).catch(function(){return null})}
 function fAdmin(arg,keep){fatab=arg||'o';var me=FO();if(!me||!me.adm)return fShow(fHead('לוח ניהול','',1)+'<div class="fo"><div class="fo-empty"><img src="img/citi-write.webp" alt="" width="110" height="110"><b>הניהול פתוח רק למנהל</b><p>'+(me?'כרגע נכנסת לפורום עם מייל של חבר רגיל. כדי לנהל, צריך להתחבר עם המייל של חשבון הגוגל שמנהל את ציטי.':'כדי לנהל, צריך לאמת את המייל של חשבון הגוגל שמנהל את ציטי. אפשר גם מהפרופיל.')+'</p><button type="button" class="fo-cta" data-go="switch">אימות עם מייל אחר</button></div></div>');
  var TT={o:'לוח ניהול',t:'כל הנושאים',f:'תחומים',m:'חברים',b:'סל מחיקה'},load='<div class="fo-ad"><div class="fo-load" aria-busy="true"><span></span><span></span><span></span></div></div>';
  fShow(fHead(TT[fatab]||'לוח ניהול',fatab==='o'?'מה מחכה לך עכשיו':'',1)+'<div class="fo">'+load+'</div>',keep);
  var box=function(){return fp.querySelector('.fo-ad')},fail=function(){var b=box();if(b)b.innerHTML=fErrBox()},bad=function(j){var b=box();if(b)b.innerHTML='<p class="fo-e">'+fErr(j)+'</p>'};
  var ask=function(mode,fn){fpost({mode:mode,token:me.token}).then(function(j){var b=box();if(!b)return;if(!j.ok)return bad(j);fn(b,j)}).catch(fail)};
  if(fatab==='o'){var bx=box();bx.innerHTML='<div class="fo-inb"></div>'+
    '<h3 class="fo-h">כלים</h3><div class="fo-tools"><button type="button" data-atab="t">📋 כל הנושאים</button><button type="button" data-atab="m">👥 חברים</button><button type="button" data-atab="f">🏷️ תחומים</button><button type="button" data-atab="b">🗑️ סל מחיקה</button><button type="button" data-go="newt">➕ נושא חדש</button><a href="biz.html" target="_blank" rel="noopener">📒 מאגר העסקים</a><a href="'+SHEET_LINK+'" target="_blank" rel="noopener">📊 הגיליון</a></div>'+
    '<p class="fo-hint">בתוך הפורום יש לך ⋯ ליד כל נושא ודיון: שינוי שם, העברה לתחום אחר, סגירה ומחיקה.</p>';
   fInbox(bx.querySelector('.fo-inb'),1);return}
  if(fatab==='f'){var hd=CHIDE();box().innerHTML='<button type="button" class="fo-ghost" data-go="newf">'+FI.plus+'הוספת תחום</button><h3 class="fo-h">תחומים פעילים</h3><ul class="fo-list">'+FF().map(function(x){return '<li class="fo-pi"><span class="fo-cb"><b>'+esc(x)+'</b><small>'+((fd.members||{})[x]||[]).length+' חברים · '+fd.topics.filter(function(t){return t.f===x&&t.k==='main'}).length+' נושאים</small></span><button type="button" class="fo-pill" data-fh="'+esc(x)+'" data-on="1">הסתרה</button></li>'}).join('')+'</ul>'+
    (hd.length?'<h3 class="fo-h">תחומים מוסתרים</h3><ul class="fo-list">'+hd.map(function(x){return '<li class="fo-pi"><span class="fo-cb"><b>'+esc(x)+'</b></span><button type="button" class="fo-pill ok" data-fh="'+esc(x)+'" data-on="0">החזרה</button></li>'}).join('')+'</ul>':'');return}
  if(fatab==='m')return ask('fmem',function(b,j){
    b.innerHTML=j.items.length?'<p class="fo-hint">'+PL(j.items.length,'חבר','חברים')+' בפורום</p><ul class="fo-pl">'+j.items.sort(function(a,c){return c.at-a.at}).map(function(m){return '<li class="fo-p">'+fAv(m.ic,m.n)+'<span class="fo-cb"><b>'+esc(m.n)+(m.adm?' · מנהל':'')+'</b><small>'+esc([m.b,m.f,m.at?'הצטרף '+ago(m.at):''].filter(Boolean).join(' · '))+'</small></span>'+(m.adm?'':'<button type="button" class="fo-pill" data-kick="'+esc(m.id)+'" data-n="'+esc(m.n)+'">הסרה</button>')+'</li>'}).join('')+'</ul>':'<div class="fo-empty"><b>עוד אין חברים</b></div>'});
  if(fatab==='t')return ask('fatop',function(b,j){fAdmin.tp=j.items;fAdmTopics(b)});
  if(fatab==='b')return ask('fabin',function(b,j){
    b.innerHTML=j.items.length?'<p class="fo-hint">נושאים והודעות שנמחקו. שחזור מחזיר אותם לפורום.</p><ul class="fo-list">'+j.items.map(function(x){return '<li class="fo-pi"><span class="fo-cb"><b>'+(x.k==='t'?'<span class="fo-tag">נושא</span> ':'<span class="fo-tag">הודעה</span> ')+esc(x.t)+'</b><small>'+esc([x.by,x.k==='m'?'ב"'+x.f+'"':x.f,x.at?ago(x.at):''].filter(Boolean).join(' · '))+'</small></span><button type="button" class="fo-pill ok" data-bres="'+x.k+'" data-id="'+esc(x.id)+'">שחזור</button></li>'}).join('')+'</ul>'
     :'<div class="fo-empty"><img src="img/citi-yay.webp" alt="" width="110" height="110"><b>הסל ריק</b></div>'});
  if(fatab==='a'){box().innerHTML='<h3 class="fo-h">לקוחות שמחכים לאיש מקצוע</h3><div class="fo-arm"><div class="fo-load" aria-busy="true"><span></span><span></span><span></span></div></div><h3 class="fo-h">עדכוני עסקים לאישור</h3><div class="fo-aed"><div class="fo-load" aria-busy="true"><span></span><span></span><span></span></div></div>'+
    '<div class="fo-qa"><a class="fo-ghost" href="biz.html" target="_blank" rel="noopener">מאגר העסקים</a><a class="fo-ghost" href="'+SHEET_LINK+'" target="_blank" rel="noopener">פתיחת הגיליון</a></div>';
   var RS=['ממתין','נשלחה הודעה','סגור'];
   fpost({mode:'farem',token:me.token}).then(function(j){var b=fp.querySelector('.fo-arm');if(!b)return;if(!j.ok)return b.innerHTML='<p class="fo-e">'+fErr(j)+'</p>';
    b.innerHTML=j.items.length?'<ul class="fo-list">'+j.items.map(function(x){var wa=NPH(x.ph);return '<li class="fo-pi fo-rmi'+(x.st==='ממתין'?' hot':'')+'"><span class="fo-cb"><b>'+esc(x.q||'—')+'</b><small>'+esc([x.n,fDT(x.at),x.via==='wa'?'רוצה בוואטסאפ':x.via==='email'?'רוצה במייל':x.via].filter(Boolean).join(' · '))+'</small></span><span class="fo-row">'+(wa.length>=9?'<a class="fo-pill ok" href="https://wa.me/972'+wa.replace(/^0/,'')+'" target="_blank" rel="noopener">וואטסאפ</a>':x.m?'<a class="fo-pill ok" href="mailto:'+esc(x.m)+'">מייל</a>':'')+'<select class="fo-sel" data-rst="'+x.row+'" aria-label="סטטוס">'+RS.map(function(s){return '<option'+(s===x.st?' selected':'')+'>'+s+'</option>'}).join('')+'</select></span></li>'}).join('')+'</ul>':'<p class="fo-hint">אין כרגע לקוחות שמחכים.</p>'}).catch(function(){var b=fp.querySelector('.fo-arm');if(b)b.innerHTML=fErrBox()});
   fpost({mode:'faed',token:me.token}).then(function(j){var b=fp.querySelector('.fo-aed');if(!b)return;if(!j.ok)return b.innerHTML='<p class="fo-e">'+fErr(j)+'</p>';
    b.innerHTML=j.items.length?'<ul class="fo-list">'+j.items.map(function(x){return '<li class="fo-pi"><span class="fo-cb"><b>'+esc(x.n)+'</b><small>'+esc([x.at,x.ph].filter(Boolean).join(' · '))+'</small>'+(x.d?'<span class="fo-diff">'+esc(x.d).replace(/\n/g,'<br>')+'</span>':'')+'</span><span class="fo-row"><button type="button" class="fo-pill ok" data-eds="1" data-row="'+x.row+'">אישור</button><button type="button" class="fo-pill" data-eds="0" data-row="'+x.row+'">דחייה</button></span></li>'}).join('')+'</ul>':'<p class="fo-hint">אין עדכונים שמחכים.</p>'}).catch(function(){var b=fp.querySelector('.fo-aed');if(b)b.innerHTML=fErrBox()});return}
  ask('fpend',function(b,j){
   b.innerHTML=j.items.length?'<ul class="fo-list">'+j.items.map(function(x){return '<li class="fo-pi"><span class="fo-cb"><b>'+esc(x.t)+'</b><small>'+(x.k==='c'?'<span class="fo-tag">תחום חדש</span> ':esc(x.f)+' · ')+esc(x.by)+'</small></span><span class="fo-row"><button type="button" class="fo-pill ok" data-app="1" data-id="'+esc(x.id)+'">אישור</button><button type="button" class="fo-pill" data-app="0" data-id="'+esc(x.id)+'">דחייה</button></span></li>'}).join('')+'</ul>'
    :'<div class="fo-empty"><img src="img/citi-yay.webp" alt="" width="110" height="110"><b>אין בקשות ממתינות</b><p>כל הנושאים והתחומים מאושרים.</p></div>'})}
 // תיבת "מה מחכה לך": אישורים, לקוחות שמחכים ועדכוני עסקים, עם כפתורים ישירים (גם בראש הפורום)
 // בדף הבית: בודקים את המשימות לכל היותר פעם ב-5 דקות (שמור בזיכרון), ומציגים רק כשיש משהו. בלוח הניהול: תמיד בדיקה טרייה.
 var FINB_T=5*60e3;
 function fInbox(el,full){var me=FO();if(!el||!me||!me.adm)return;var c=fInbox.c;
  var go=c&&!full&&Date.now()-c.t<FINB_T?Promise.resolve(c.R):Promise.all([fpost({mode:'fpend',token:me.token}),fpost({mode:'farem',token:me.token}).catch(function(){return {}}),fpost({mode:'faed',token:me.token}).catch(function(){return {}})]).then(function(R){if(R[0]&&R[0].ok)fInbox.c={t:Date.now(),R:R};return R});
  go.then(function(R){if(!el.isConnected)return;
   if(!R[0]||!R[0].ok)return full?fInboxBar(el,full):(el.innerHTML='');
   var P=(R[0]&&R[0].items)||[],M=((R[1]&&R[1].items)||[]).filter(function(x){return x.st==='ממתין'}),E=(R[2]&&R[2].items)||[],n=P.length+M.length+E.length,RS=['ממתין','נשלחה הודעה','סגור'];
   if(!n&&!full){el.innerHTML='';return}
   if(!n){el.innerHTML='<div class="fo-inok"><span aria-hidden="true">✓</span><b>הכל מטופל</b>'+(full?'':'<button type="button" class="fo-link" data-go="admin">לוח ניהול</button>')+'</div>';return}
   var lim=full?99:3,h='<div class="fo-inbox"><div class="fo-inh"><b>מחכים לך <span class="fo-badge">'+n+'</span></b>'+(full?'':'<button type="button" class="fo-link" data-go="admin">לוח ניהול</button>')+'</div><ul class="fo-list">';
   P.slice(0,lim).forEach(function(x){h+='<li class="fo-pi"><span class="fo-cb"><b>'+esc(x.t)+'</b><small>'+(x.k==='c'?'תחום חדש':'נושא חדש ב'+esc(x.f))+' · '+esc(x.by)+'</small></span><span class="fo-row"><button type="button" class="fo-pill ok" data-app="1" data-id="'+esc(x.id)+'">אישור</button><button type="button" class="fo-pill" data-app="0" data-id="'+esc(x.id)+'">דחייה</button></span></li>'});
   M.slice(0,lim).forEach(function(x){var wa=NPH(x.ph);h+='<li class="fo-pi fo-rmi hot"><span class="fo-cb"><b>'+esc(x.q||'—')+'</b><small>לקוח מחכה לאיש מקצוע · '+esc([x.n,fDT(x.at)].filter(Boolean).join(' · '))+'</small></span><span class="fo-row">'+(wa.length>=9?'<a class="fo-pill ok" href="https://wa.me/972'+wa.replace(/^0/,'')+'" target="_blank" rel="noopener">וואטסאפ</a>':x.m?'<a class="fo-pill ok" href="mailto:'+esc(x.m)+'">מייל</a>':'')+'<select class="fo-sel" data-rst="'+x.row+'" aria-label="סטטוס">'+RS.map(function(s){return '<option'+(s===x.st?' selected':'')+'>'+s+'</option>'}).join('')+'</select></span></li>'});
   E.slice(0,lim).forEach(function(x){h+='<li class="fo-pi"><span class="fo-cb"><b>'+esc(x.n)+'</b><small>עדכון פרטי עסק · '+esc(x.at)+'</small>'+(x.d?'<span class="fo-diff">'+esc(x.d).replace(/\n/g,'<br>')+'</span>':'')+'</span><span class="fo-row"><button type="button" class="fo-pill ok" data-eds="1" data-row="'+x.row+'">אישור</button><button type="button" class="fo-pill" data-eds="0" data-row="'+x.row+'">דחייה</button></span></li>'});
   h+='</ul>'+(!full&&n>lim*3?'':'')+'</div>';el.innerHTML=h}).catch(function(){if(full)fInboxBar(el,full);else el.innerHTML=''})}
 // אם הבדיקה נכשלה (רשת איטית/שרת מתעורר) – עדיין מציגים כניסה ללוח, עם ניסיון חוזר
 function fInboxBar(el,full){if(!el||!el.isConnected)return;el.innerHTML='<div class="fo-inok fo-inwait"><span aria-hidden="true">⟳</span><b>לא הצלחתי לבדוק מה מחכה</b><button type="button" class="fo-link" data-inre="1">לנסות שוב</button>'+(full?'':'<button type="button" class="fo-link" data-go="admin">לוח ניהול</button>')+'</div>'}
 function fAdmTopics(b){var q=NB(faq),L=(fAdmin.tp||[]).filter(function(t){return t.st!=='מוסתר'&&(!q||NB(t.t+' '+t.f).indexOf(q)>=0)}),byId={};(fAdmin.tp||[]).forEach(function(t){byId[t.id]=t});
  L.sort(function(a,c){return c.at-a.at});
  b.innerHTML='<label class="fo-search">'+FI.search+'<span class="sr">חיפוש נושא</span><input type="search" class="fo-aq" placeholder="חיפוש נושא או דיון…" value="'+esc(faq)+'"></label><p class="fo-hint">'+PL(L.length,'נושא','נושאים')+(q?' נמצאו':'')+'</p><ul class="fo-list">'+L.slice(0,120).map(function(t){var par=t.k==='sub'&&byId[t.p];
   return '<li class="fo-pi fo-ati" data-tid="'+esc(t.id)+'"><span class="fo-cb"><b>'+(t.st==='נעול'?'🔒 ':'')+esc(t.t)+'</b><small>'+esc([t.f,par?'בתוך "'+par.t+'"':t.k==='main'?'נושא ראשי':'',PL(t.n,'תגובה','תגובות'),t.at?ago(t.at):''].filter(Boolean).join(' · '))+'</small></span><span class="fo-row"><button type="button" class="fo-pill" data-t="'+esc(t.id)+'">פתיחה</button><button type="button" class="fo-pill" data-tedit="'+esc(t.id)+'">עריכה</button>'+(t.k==='sub'?'<button type="button" class="fo-pill" data-lock="'+(t.st==='נעול'?'0':'1')+'" data-id="'+esc(t.id)+'">'+(t.st==='נעול'?'פתיחה לתגובות':'סגירה')+'</button>':'')+'<button type="button" class="fo-pill" data-hide="t" data-id="'+esc(t.id)+'">מחיקה</button></span></li>'}).join('')+'</ul>'}
 // ניהול מהיר מתוך הפורום: חלון קטן ליד כל נושא ודיון
 function fAct(id){var t=fd.topics.filter(function(x){return x.id===id})[0],me=FO();if(!t||!me||!me.adm)return;var old=document.querySelector('.fo-aw');if(old)old.remove();
  var w=document.createElement('div');w.className='fo-shw fo-aw fpan';var from=document.activeElement;var close=function(){w.remove();if(from&&from.isConnected)from.focus({preventScroll:true})};
  w.innerHTML='<div class="fo-shbg"></div><section class="fo-sh" role="dialog" aria-modal="true" aria-labelledby="fo-at"><div class="fo-shcv"><span class="fo-shgrab" aria-hidden="true"></span><button type="button" class="fo-ic fo-shx" data-x="1" aria-label="סגירה">'+IC.x+'</button></div>'+
   '<form class="fo fo-af" novalidate><h3 id="fo-at" tabindex="-1">'+(t.k==='main'?'ניהול נושא':'ניהול דיון')+'</h3><label class="fo-l">שם<input name="title" maxlength="80" value="'+esc(t.t)+'" required></label>'+
   (t.k==='main'?'<label class="fo-l">תחום<select name="field">'+FF().map(function(x){return '<option'+(x===t.f?' selected':'')+'>'+esc(x)+'</option>'}).join('')+'</select></label>':'')+
   '<button class="fo-cta fo-wide">שמירה</button><div class="fo-aact">'+(t.k!=='main'?'<button type="button" class="fo-pill" data-a="lock">'+(t.lk?'🔓 פתיחה לתגובות':'🔒 סגירה לתגובות')+'</button>':'')+'<button type="button" class="fo-pill fo-pdel" data-a="del">🗑️ מחיקה</button></div><p class="fo-vl fo-live" role="status" aria-live="polite"></p></form></section>';
  document.body.appendChild(w);var h=w.querySelector('#fo-at');h.focus({preventScroll:true});
  var say=function(x,bad){var l=w.querySelector('.fo-vl');l.textContent=x;l.className='fo-vl fo-live on'+(bad?' bad':'')},done=function(msg){fLoad(true).then(function(){close();if(msg==='del'&&fst[fst.length-1][1]===id)fBack();else fRender(1);fStatLoad();fSay(msg==='del'?'נמחק · אפשר לשחזר מהסל':msg)})};
  var go=function(bt,o,msg){fBusy(bt,true,'');o.token=me.token;fpost(o).then(function(j){fBusy(bt,false);if(!j.ok)return say(fErr(j),1);done(msg)}).catch(function(){fBusy(bt,false);say('אין חיבור כרגע',1)})};
  w.addEventListener('click',function(e){var b=e.target.closest('button');if(e.target.classList.contains('fo-shbg')||(b&&b.dataset.x))return close();if(!b)return;
   if(b.dataset.a==='lock')return go(b,{mode:'flock',id:id,on:t.lk?'0':'1'},t.lk?'הדיון נפתח':'הדיון נסגר');
   if(b.dataset.a==='del'){if(!confirm('למחוק את "'+t.t+'"?'))return;return go(b,{mode:'fhide',kind:'t',id:id},'del')}});
  w.addEventListener('submit',function(e){e.preventDefault();var E=e.target.elements,x=String(E.title.value||'').trim();if(x.length<3)return say('לפחות 3 אותיות',1);go(e.target.querySelector('.fo-cta'),{mode:'faedit',id:id,title:x,field:E.field?E.field.value:''},'נשמר ✓')});
  w.addEventListener('keydown',function(e){if(e.key==='Escape'){e.stopPropagation();close()}})}
 function fTEdit(id){var t=(fAdmin.tp||[]).filter(function(x){return x.id===id})[0],li=fp.querySelector('.fo-ati[data-tid="'+id+'"]');if(!t||!li)return;
  li.innerHTML='<form class="fo fo-tef" data-id="'+esc(id)+'" novalidate><label class="fo-l">שם הנושא<input name="title" maxlength="80" value="'+esc(t.t)+'" required></label>'+(t.k==='main'?'<label class="fo-l">תחום<select name="field">'+FF().map(function(x){return '<option'+(x===t.f?' selected':'')+'>'+esc(x)+'</option>'}).join('')+'</select></label>':'')+'<div class="fo-row"><button class="fo-cta">שמירה</button><button type="button" class="fo-link" data-atab="t">ביטול</button></div></form>';
  var i=li.querySelector('input');if(i)i.focus()}

 function fSimBox(fm,html,force){fm.querySelector('.fo-sim').innerHTML=html+(force?'<button type="button" class="fo-ghost" data-force="1">'+force+'</button>':'');var bt=fm.querySelector('button:not([type=button])');if(bt)bt.hidden=true;var c=fm.querySelector('.fo-citi');if(c)c.scrollIntoView({block:'center'})}
 function fCiti(t){return '<div class="fo-citi" role="alert"><img src="img/citi.webp" alt="" width="44" height="44"><div><b>ציטי:</b> '+t+'</div></div>'}
 var ERR={locked:'הדיון נסגר לתגובות',mail:'כתובת המייל לא תקינה',missing:'נא למלא שם',limit:'יותר מדי ניסיונות. נסו שוב בעוד כמה דקות.',wrong:'הקוד לא נכון. נסו שוב.',expired:'הקוד פג. לחצו "שליחה מחדש".',auth:'צריך להצטרף מחדש לפורום',title:'נא לכתוב כותרת (לפחות 3 אותיות)',empty:'נא לכתוב הודעה',notfound:'לא נמצא',nophone:'המספר הזה לא נמצא במאגר העסקים. אפשר לכתוב מייל במקום.',nomail:'לעסק הזה אין מייל במאגר. אפשר לכתוב מייל במקום.',late:'עברו 5 דקות, כבר אי אפשר לשנות',blocked:'החשבון הזה חסום בפורום. לפרטים אפשר לפנות ליוסי.',gfail:'ההתחברות עם גוגל לא הצליחה. אפשר לנסות שוב או לקבל קוד במייל.'};
 function fErr(j){if(j&&j.error==='auth'){FOset(null);fme=null}return ERR[j&&j.error]||'משהו השתבש. נסו שוב.'}
 function fBusy(b,on,t){if(!b)return;b.disabled=on;if(on){b.dataset.t=b.innerHTML;b.innerHTML='<span class="fo-spin" aria-hidden="true"></span>'+(t||'רגע…')}else if(b.dataset.t)b.innerHTML=b.dataset.t}
 fp.addEventListener('input',function(e){if(e.target.classList.contains('fo-q')){fq=e.target.value;clearTimeout(fp._q);fp._q=setTimeout(function(){var r=fp.querySelector('.fo-res');if(r){r.innerHTML=fRes();var ai=fp.querySelector('.fo-air');if(ai)ai.innerHTML='';return}fHome(0,1);var q=fp.querySelector('.fo-q');if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length)}},250)}
  if(e.target.classList.contains('fo-code')){e.target.value=e.target.value.replace(/\D/g,'').slice(0,6);if(e.target.value.length===6)e.target.form.requestSubmit?e.target.form.requestSubmit():e.target.form.dispatchEvent(new Event('submit',{cancelable:true}))}
  if(e.target.id==='fo-rep'){fMnSug(e.target);e.target.style.height='auto';e.target.style.height=Math.min(140,e.target.scrollHeight)+'px'}});
 fp.addEventListener('change',function(e){var me=FO();if(e.target.dataset.rst&&me){fInbox.c=null;var sl=e.target;sl.disabled=true;fpost({mode:'faremset',token:me.token,row:sl.dataset.rst,st:sl.value}).then(function(j){sl.disabled=false;if(!j.ok)return fSay(fErr(j),1);sl.closest('li').classList.toggle('hot',sl.value==='ממתין');fStatLoad();fSay('הסטטוס עודכן')}).catch(function(){sl.disabled=false;fSay('אין חיבור כרגע',1)})}});
 fp.addEventListener('input',function(e){if(!e.target.classList.contains('fo-aq'))return;faq=e.target.value;clearTimeout(fp._aq);fp._aq=setTimeout(function(){var b=fp.querySelector('.fo-ad');if(!b)return;fAdmTopics(b);var q=fp.querySelector('.fo-aq');if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length)}},250)});
 fp.addEventListener('submit',function(e){if(e.target.classList.contains('fo-sform')){e.preventDefault();e.stopImmediatePropagation();if(CITI_API&&fCount(fcur.f).S.length)fAISearch();return}},true);
 fp.addEventListener('submit',function(e){var fm=e.target;if(!fm.classList.contains('fo-tef'))return;e.preventDefault();e.stopImmediatePropagation();var me=FO(),E=fm.elements,bt=fm.querySelector('button:not([type=button])'),t=String(E.title.value||'').trim();if(t.length<3){E.title.focus();return fSay('נא לכתוב שם (לפחות 3 אותיות)',1)}fBusy(bt,true,'שומרים…');
  fpost({mode:'faedit',token:me.token,id:fm.dataset.id,title:t,field:E.field?E.field.value:''}).then(function(j){if(!j.ok){fBusy(bt,false);return fSay(fErr(j),1)}fLoad(true).then(function(){fRender(1);fSay('הנושא עודכן ✓')})}).catch(function(){fBusy(bt,false);fSay('אין חיבור כרגע',1)})},true);
 fp.addEventListener('change',function(e){var x=e.target,fm=x.form;if(x.name!=='email'||!fm||!fm.classList.contains('fo-jf'))return;var m=x.value.trim(),isM=/@/.test(m);if(isM?!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m):NPH(m).length<9)return;
  fSay('מחפשים את העסק שלך במאגר…');(isM?bizByMail(m):new Promise(function(r){bizFind(m,r)})).then(function(B){if(!B||!fm.isConnected)return fSay('');var E=fm.elements,nm=String(B.name).split(/ [–-] /)[0].trim();
   if(!E.name.value.trim()&&nm.length<=40)E.name.value=nm;if(!E.biz.value.trim())E.biz.value=String(B.name).slice(0,60);var bf=bizField(B);if(FF().indexOf(bf)>=0)E.field.value=bf;
   profMerge(B);fSay('✓ מצאנו את "'+B.name+'" במאגר ומילאנו את הפרטים. אפשר לשנות.')})});
 fp.addEventListener('keydown',function(e){if(e.key==='Escape'){if(document.querySelector('.fo-shw'))return fProfClose();fClose()}});
 fp.addEventListener('click',function(e){if(e.target.classList.contains('fo-shbg'))return fProfClose();var b0=e.target.closest('[data-app],[data-eds],[data-inre]');if(b0)fInbox.c=null;var b=e.target.closest('button');if(!b||b.type==='submit'&&b.form)return;var me=FO();
  if(b.classList.contains('hx')){fClose();return}
  if(b.classList.contains('fo-bk'))return fBack();
  if(b.dataset.f){fcur.f=b.dataset.f;fq='';fst=[['home']];return fHome()}
  if(b.dataset.tab){ftab=b.dataset.tab;return fHome(0,1)}
  if(b.dataset.x){return fProfClose()}
  if(b.dataset.pu){return fProf(b.dataset)}
  if(b.dataset.t){fProfClose();var t=fd.topics.filter(function(x){return x.id===b.dataset.t})[0];if(t&&t.f)fcur.f=t.f;return fGo(t&&t.k==='main'?'topic':'disc',b.dataset.t)}
  var g=b.dataset.go;
   if(g==='ford')return fOrdOpen(b);
   if(g==='allf'){var mo=fp.querySelector('.fo-more');if(mo){mo.hidden=!mo.hidden;b.setAttribute('aria-expanded',!mo.hidden);b.querySelector('span').textContent=mo.hidden?'▾':'▴'}return}
   if(g==='news')return fGo('news');
   if(g==='ment')return fGo('ment');
   if(g==='mydel')return fGo('mydel');
   if(g==='readall'){var o=fSeenGet();fd.topics.forEach(function(x){if(x.k!=='main')o.d[x.id]=x.n||0});fSeenPut(o);fBadges();fSay('הכל סומן כנקרא');return fRender(1)}
   if(g==='notif'){if('Notification' in window)Notification.requestPermission().then(function(p){if(p==='granted'){fSay('ההתראות הופעלו ✓');try{navigator.serviceWorker.ready.then(function(r){if(r.periodicSync)r.periodicSync.register('fo-news',{minInterval:36e5}).catch(function(){})})}catch(e){}}fRender(1)});return}
  if(g==='retry')return fOpen();
  if(g==='switch'){if(me&&!confirm('לצאת מהחשבון הנוכחי בפורום ולהתחבר עם מייל אחר?'))return;FOset(null);fme=null;fJoin.o=null;fst=[['home']];return fGo('join')}
  if(g==='join'){if(fst[fst.length-1][0]==='join')fst.pop();return fGo('join')}
  if(g==='newt')return fGo('newt');if(g==='newf')return fGo('newf');if(g==='pend'||g==='admin')return fGo('admin');
  if(b.dataset.atab){var cu=fst[fst.length-1];if(cu[0]==='admin'&&(cu[1]||'o')===b.dataset.atab)return fRender(1);return fGo('admin',b.dataset.atab)}
  if(b.dataset.tedit)return fTEdit(b.dataset.tedit);
  if(b.dataset.act)return fAct(b.dataset.act);
  if(b.dataset.inre){var ie=b.closest('.fo-inb');if(ie){ie.innerHTML='<div class="fo-load" aria-busy="true"><span></span><span></span><span></span></div>';fInbox(ie,ie.classList.contains('fo-inb-home')?0:1)}return}
  if(b.dataset.bres&&me){fBusy(b,true,'');fpost({mode:'fares',token:me.token,kind:b.dataset.bres,id:b.dataset.id}).then(function(j){if(!j.ok){fBusy(b,false);return fSay(fErr(j),1)}fLoad(true).then(function(){fStatLoad();fRender(1);fSay('שוחזר ✓')})}).catch(function(){fBusy(b,false);fSay('אין חיבור כרגע',1)});return}
  if(b.dataset.eds&&me){if(b.dataset.eds==='0'&&!confirm('לדחות את העדכון?'))return;fBusy(b,true,'');fpost({mode:'faedset',token:me.token,row:b.dataset.row,ok:b.dataset.eds}).then(function(j){if(!j.ok){fBusy(b,false);return fSay(fErr(j),1)}fStatLoad();fRender(1);fSay(b.dataset.eds==='1'?'העדכון נכנס למאגר ✓':'העדכון נדחה')}).catch(function(){fBusy(b,false);fSay('אין חיבור כרגע',1)});return}
  if(b.dataset.undo2&&me){fBusy(b,true,'');fpost({mode:'fundo',token:me.token,id:b.dataset.undo2}).then(function(j){fBusy(b,false);if(!j.ok)return fSay(fErr(j),1);var li=b.closest('li');if(li)li.remove();fSay('ההודעה שוחזרה');fLoad(true).catch(function(){})}).catch(function(){fBusy(b,false);fSay('אין חיבור כרגע',1)});return}
  if(b.dataset.undo&&me){var did=fst[fst.length-1][1];fBusy(b,true,'');fpost({mode:'fundo',token:me.token,id:b.dataset.undo}).then(function(j){fBusy(b,false);if(!j.ok)return fSay(fErr(j),1);fSay('ההודעה שוחזרה');fDisc.soft=2;fDisc(did,1)}).catch(function(){fBusy(b,false);fSay('אין חיבור כרגע',1)});return}
  if(b.dataset.rep){fCs('rep',b.dataset.rep);return}
  if(b.dataset.uedit){var um=(fDisc.msgs||[]).filter(function(x){return x.id===b.dataset.uedit})[0];if(um&&Date.now()-um.at>FED)return fSay('עברו 5 דקות, כבר אי אפשר לערוך',1);fCs('edit',b.dataset.uedit);return}
  if(b.dataset.csx){fCsX();var tq=fp.querySelector('#fo-rep');if(tq)tq.value='';return}
  if(b.dataset.mni){fMnPick(b.dataset.mni);return}
  if(b.dataset.jump){if(b.classList.contains('fo-atj'))b.remove();var tg=fp.querySelector('#fm-'+b.dataset.jump);if(tg){tg.scrollIntoView({block:'center',behavior:'smooth'});tg.classList.add('fo-hl');setTimeout(function(){tg.classList.remove('fo-hl')},1600)}return}
  if(b.dataset.mod){fMod(b.dataset.mod,b.dataset.mn||'');return}
  if(b.dataset.mt){fGo('disc',b.dataset.mt);return}
  if(b.dataset.medit&&me){var art=b.closest('article'),pe=art&&art.querySelector('p'),old=pe?pe.innerText:'',nx=prompt('עריכת ההודעה:',old);if(nx==null||nx.trim()===old.trim())return;fBusy(b,true,'');
   fpost({mode:'famsg',token:me.token,id:b.dataset.medit,text:nx}).then(function(j){if(!j.ok){fBusy(b,false);return fSay(fErr(j),1)}fRender(1);fSay('ההודעה עודכנה')}).catch(function(){fBusy(b,false);fSay('אין חיבור כרגע',1)});return}
  if(b.dataset.fh&&me){if(b.dataset.on==='1'&&!confirm('להסתיר את התחום "'+b.dataset.fh+'"? הוא לא יופיע בפורום ובפרופיל.'))return;fBusy(b,true,'');
   fpost({mode:'ffhide',token:me.token,name:b.dataset.fh,on:b.dataset.on}).then(function(j){if(!j.ok)return fSay(fErr(j),1);fCatLocal(b.dataset.fh,b.dataset.on==='1'?'hide':'show');fAdmin(0,1);fSay(b.dataset.on==='1'?'התחום הוסתר':'התחום חזר')}).catch(function(){fBusy(b,false);fSay('אין חיבור כרגע',1)});return}
  if(b.dataset.kick&&me){if(!confirm('להסיר את '+b.dataset.n+' מהפורום? ההודעות שלו יישארו.'))return;fBusy(b,true,'');
   fpost({mode:'fkick',token:me.token,id:b.dataset.kick}).then(function(j){if(!j.ok)return fSay(fErr(j),1);fLoad(true).then(function(){fAdmin(0,1);fSay('הוסר מהפורום')})}).catch(function(){fBusy(b,false);fSay('אין חיבור כרגע',1)});return}
  if(b.classList.contains('fo-sgm')){var L2=b.parentNode;[].forEach.call(L2.querySelectorAll('.fo-sgx'),function(x){x.hidden=false});b.remove();return}
  if(b.dataset.sg){var fm2=b.closest('form'),ti=fm2&&fm2.elements.title;if(ti){ti.value=b.dataset.sg;[].forEach.call(fm2.querySelectorAll('.fo-sg'),function(x){x.classList.toggle('on',x===b)});fm2.elements.text.focus()}return}
  if(g==='aisug')return fAISug(b);
  if(g==='aisearch')return fAISearch();
  if(g==='newq'){fNewD.pre={title:String(fq).replace(/\s+/g,' ').slice(0,80),text:''};return fGo('newd')}
  if(g==='newd'){var cu=fst[fst.length-1];return fGo('newd',cu[0]==='topic'?cu[1]:'')}
  if(b.dataset.lock&&me&&me.adm){var on=b.dataset.lock==='1';if(on&&!confirm('לסגור את הדיון לתגובות? הוא יישאר לקריאה.'))return;fBusy(b,true,'');
   fpost({mode:'flock',token:me.token,id:b.dataset.id,on:on?'1':'0'}).then(function(j){if(!j.ok){fBusy(b,false);return fSay(fErr(j),1)}fLoad(true).then(function(){fRender(1);fSay(on?'הדיון נסגר 🔒':'הדיון נפתח מחדש')})}).catch(function(){fBusy(b,false);fSay('אין חיבור כרגע',1)});return}
  if(g==='cauto'){var on=!cAuto();try{localStorage.setItem(CAUTO,on?'1':'0')}catch(er){}b.setAttribute('aria-pressed',String(on));b.querySelector('i').textContent=on?'פועל':'כבוי';return fSay(on?'ציטי יענה על שאלות שתכתבו כאן':'ציטי לא יענה אוטומטית. אפשר תמיד לבקש ממנו')}
  if(g==='citi'){var cid=fst[fst.length-1][1],ct=fd.topics.filter(function(x){return x.id===cid})[0],L=(fDisc.msgs||[]).filter(function(m){return m.u!=='citi'}).slice(-1)[0];b.remove();return fCitiRun(cid,(ct?ct.t+'. ':'')+(L?L.x:''),true)}
  if(g==='resend'){fBusy(b,true);fSendCode(fJoin.o).then(function(j){fBusy(b,false);fSay(j.ok?'שלחנו קוד חדש':fErr(j),!j.ok)}).catch(function(){fBusy(b,false);fSay('אין חיבור כרגע',1)});return}
  if(b.dataset.force){var fm=b.closest('form');fm.dataset.force='1';return fm.requestSubmit?fm.requestSubmit():fm.dispatchEvent(new Event('submit',{cancelable:true}))}
  if(b.dataset.hide==='m'&&me&&me.adm&&!b.closest('.fo-gone')&&!b.dataset.how){fDelAsk(b);return}
  if(b.dataset.hide&&me){if(!b.dataset.how&&!confirm(b.dataset.hide==='m'?(me.adm?'למחוק את ההודעה לגמרי? היא לא תופיע בכלל.':'למחוק את ההודעה? במקומה יופיע "ההודעה נמחקה".'):'למחוק את הנושא מהפורום? הוא לא יוצג יותר.'))return;fBusy(b,true,'');
   fpost({mode:'fhide',token:me.token,kind:b.dataset.hide,id:b.dataset.id,soft:b.dataset.how==='soft'?'1':''}).then(function(j){if(!j.ok){fBusy(b,false);return fSay(fErr(j),1)}fLoad(true).then(function(){fStatLoad();if(b.dataset.hide==='t'&&fst[fst.length-1][1]===b.dataset.id)fBack();else{if(b.dataset.hide==='m')fDisc.soft=2;fRender(1)}b.dataset.how='';fSay(j.soft?'ההודעה נמחקה':'נמחק · אפשר לשחזר מהסל')})}).catch(function(){fBusy(b,false);fSay('אין חיבור כרגע',1)});return}
  if(b.dataset.app&&me){fBusy(b,true,'');fpost({mode:'fapp',token:me.token,id:b.dataset.id,ok:b.dataset.app}).then(function(j){if(!j.ok)return fSay(fErr(j),1);(/^c:/.test(b.dataset.id)?catLoad():fLoad(true)).then(function(){fRender(1);fSay(b.dataset.app==='1'?'אושר ✓':'הבקשה נדחתה')})}).catch(function(){fBusy(b,false);fSay('אין חיבור כרגע',1)})}});

 // ===== אימות חד־פעמי בפרסום הראשון: מי שיש לו פרופיל לא צריך "הצטרפות". רק מייל + קוד, ואז ההודעה נשלחת =====
 var VM='citi-fo-mail';
 function fVerify(src,opt){opt=opt||{};var p=PROF()||{},em='';try{em=localStorage.getItem(VM)||''}catch(e){}em=opt.em||p.e||em||p.p||(BIZ()||{}).phone||'';if(opt.name&&!p.n)p.n=opt.name;
  var old=document.querySelector('.fo-vw');if(old)old.remove();
  var w=document.createElement('div');w.className='fo-shw fo-vw fpan';var from=document.activeElement,o={};
  var close=function(){w.remove();if(from&&from.isConnected)from.focus({preventScroll:true})};
  var say=function(t,bad){var l=w.querySelector('.fo-vl');l.textContent=t;l.className='fo-vl fo-live on'+(bad?' bad':'')};
  var draw=function(step){var sh=w.querySelector('.fo-sh');
   sh.innerHTML='<div class="fo-shcv"><span class="fo-shgrab" aria-hidden="true"></span><button type="button" class="fo-ic fo-shx" data-x="1" aria-label="סגירה">'+IC.x+'</button></div>'+
   (step!=='code'?'<form class="fo fo-vform" novalidate><div class="fo-jhead">'+fJIc(p)+'<div><h3 id="fo-vt" tabindex="-1">'+(opt.fill?'אימות לפני מילוי':opt.done?'אימות החשבון':'רגע לפני שמפרסמים')+'</h3><p>'+(opt.fill?'נשלח קוד למייל של העסק, כדי שרק בעל העסק יוכל למלא את הפרטים שלו.':'פעם אחת בלבד: נשלח קוד למייל, כדי שאף אחד לא יוכל לכתוב בשמך. אפשר לכתוב מייל או את הטלפון של העסק במאגר.')+'</p></div></div>'+
     (p.n?'':'<label class="fo-l"><span class="lbt">איך לקרוא לך?<b class="rq" aria-hidden="true">*</b></span><input name="name" maxlength="40" required autocomplete="given-name"></label>')+
     '<div class="fo-auto"><label class="fo-l"><span class="lbt">'+(opt.fill?'טלפון או מייל של העסק':'אימות הפרופיל')+'<b class="rq" aria-hidden="true">*</b></span><input name="email" type="text" maxlength="120" required autocomplete="email" placeholder="טלפון או מייל" value="'+esc(o.email||o.phone||em)+'"><small>'+(opt.fill?'':'<b class="vwhy">האימות נועד לוודא שהפרופיל באמת שלך, כדי שאף אחד אחר לא יוכל לכתוב בשמך או בשם העסק שלך. </b>')+'נשלח קוד חד־פעמי למייל (לפי טלפון: למייל של העסק במאגר). '+(opt.fill?'':'אם העסק שלך במאגר, נמלא את השאר לבד. ')+'לא מוצג לאף אחד.</small></label></div>'+
     (opt.fill?'':FANui())+'<button class="fo-cta fo-wide">שליחת קוד</button>'+(opt.fill?'':'<div class="g-box"></div>')+'<p class="fo-vl fo-live" role="status" aria-live="polite"></p></form>'
   :'<form class="fo fo-vc" novalidate><h3 id="fo-vt" tabindex="-1">הקוד שקיבלת במייל</h3><p class="fo-hint">נשלח אל <span dir="ltr">'+esc(fTo(o))+'</span></p>'+
     '<label class="fo-l fo-codel">קוד בן 6 ספרות<input class="fo-code" name="code" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="one-time-code" required dir="ltr"></label>'+
     '<button class="fo-cta fo-wide">'+(opt.done?'אישור':'אישור ופרסום')+'</button><p class="fo-hint">במייל יש גם כפתור "לאישור בלחיצה". לא הגיע? כדאי לבדוק בספאם.</p>'+
     '<div class="fo-row"><button type="button" class="fo-link" data-v="resend" disabled>שליחה מחדש (30)</button><button type="button" class="fo-link" data-v="mail">שינוי מייל או טלפון</button></div><p class="fo-vl fo-live" role="status" aria-live="polite"></p></form>');
   var h=w.querySelector('#fo-vt');if(h)h.focus({preventScroll:true});
   if(step!=='code'&&!opt.fill)gBtn(w.querySelector('.g-box'),function(cred){var E=w.querySelector('form').elements;gVerify(cred,{name:p.n||String((E.name||{}).value||'').trim(),field:p.f,biz:p.b},function(j){w.remove();fMe();if(opt.done){opt.done(j);return}if(src&&src.isConnected){src.requestSubmit?src.requestSubmit():src.dispatchEvent(new Event('submit',{cancelable:true}))}else fRender(1)},say)});
   if(step==='code'){var r=w.querySelector('[data-v=resend]'),n=30,ti=setInterval(function(){if(!r.isConnected)return clearInterval(ti);n--;if(n<=0){clearInterval(ti);r.disabled=false;r.textContent='שליחה מחדש'}else r.textContent='שליחה מחדש ('+n+')'},1000);
    setTimeout(function(){var c=w.querySelector('.fo-code');if(c)c.focus()},60)}};
  w.innerHTML='<div class="fo-shbg"></div><section class="fo-sh" role="dialog" aria-modal="true" aria-labelledby="fo-vt"></section>';document.body.appendChild(w);draw();
  var send=function(bt){p=PROF()||p;var f=fNorm(p.f||'');o.field=FF().indexOf(f)>=0?f:fcur.f;o.biz=p.b||(BIZ()||{}).name||'';fBusy(bt,true,'שולחים קוד…');
   return fSendCode(o).then(function(j){fBusy(bt,false);if(!j.ok){say(fErr(j),1);return false}try{localStorage.setItem(VM,o.email||o.phone)}catch(e){}return true}).catch(function(){fBusy(bt,false);say('אין חיבור כרגע. נסו שוב.',1);return false})};
  w.addEventListener('keydown',function(e){if(e.key==='Escape'){e.stopPropagation();close()}});
  w.addEventListener('input',function(e){var c=e.target;if(c.classList.contains('fo-code')){c.value=c.value.replace(/\D/g,'').slice(0,6);if(c.value.length===6)c.form.requestSubmit?c.form.requestSubmit():c.form.dispatchEvent(new Event('submit',{cancelable:true}))}});
  w.addEventListener('click',function(e){if(e.target.classList.contains('fo-shbg'))return close();var b=e.target.closest('button');if(!b)return;if(b.dataset.x)return close();
   if(b.dataset.v==='paste'){var cc=w.querySelector('.fo-code');return vcPaste(cc,function(){cc.form.requestSubmit?cc.form.requestSubmit():cc.form.dispatchEvent(new Event('submit',{cancelable:true}))})}
   if(b.dataset.v==='mail')return draw();if(b.dataset.v==='resend')send(b).then(function(ok){if(ok)say('שלחנו קוד חדש')})});
  w.addEventListener('submit',function(e){e.preventDefault();var fm=e.target,E=fm.elements,bt=fm.querySelector('button:not([type=button])');
   if(fm.classList.contains('fo-vform')){FANread(fm);o.name=p.n||String((E.name||{}).value||'').trim();var ie=fId(E.email.value,o);
    if(ie){E.email.setAttribute('aria-invalid','true');E.email.focus();return say(ie,1)}
    fJoin.o=o;fBusy(bt,true,'מחפשים את העסק שלך…');(o.email?bizByMail(o.email):new Promise(function(r){bizFind(o.phone,r)})).then(function(B){fBusy(bt,false);if(B){p=profMerge(B);o.found=B.name;if(!o.name)o.name=p.n}
     if(!o.name){if(E.name)E.name.focus();return say('נא לכתוב שם',1)}
     send(bt).then(function(ok){if(ok){draw('code');if(o.found)say('✓ מצאנו את "'+o.found+'" במאגר. הפרטים מולאו בפרופיל שלך.')}})});return}
   var code=String(E.code.value||'');if(code.length!==6){E.code.focus();return say('הקוד הוא 6 ספרות',1)}fBusy(bt,true,'בודקים…');
   fpost({mode:'fver',email:o.email,phone:o.phone,code:code}).then(function(j){if(!j.ok){fBusy(bt,false);E.code.value='';E.code.focus();return say(fErr(j),1)}
    fVerOk(o,j);FOset({token:j.token,id:j.id,n:j.n,f:j.f,adm:!!j.adm});fme=null;w.remove();fMe();FOREF();if(opt.done){opt.done(j);return}
    if(src&&src.isConnected){src.requestSubmit?src.requestSubmit():src.dispatchEvent(new Event('submit',{cancelable:true}))}else{fRender(1)}})
    .catch(function(){fBusy(bt,false);say('אין חיבור כרגע. נסו שוב.',1)})})}
 fp.addEventListener('submit',function(e){e.preventDefault();var fm=e.target,E=fm.elements,bt=fm.querySelector('button:not([type=button])'),me=FO();
  var V=function(k){return String((E[k]||{}).value||'').trim()},need=function(k,msg){var x=E[k];if(x&&!V(k)){x.setAttribute('aria-invalid','true');x.focus();fSay(msg,1);return true}if(x)x.removeAttribute('aria-invalid')};
  var net=function(){fBusy(bt,false);fSay('אין חיבור כרגע. נסו שוב.',1)};
  if(fm.classList.contains('fo-jf')){if(need('name','נא לכתוב שם'))return;FANread(fm);
   var jm=fm.querySelector('.fo-jmsg'),say2=function(t){jm.textContent=t;jm.className='fo-jmsg bad';fm.querySelector('.fo-jv').scrollIntoView({block:'center',behavior:'smooth'})};
   if(!fJoin.sent){E.email.focus();return say2('קודם מאמתים את הפרופיל: לוחצים "שליחת קוד" ומזינים את הקוד מהמייל.')}
   var cd=String((E.code||{}).value||'').replace(/\D/g,'');if(cd.length!==6){if(E.code)E.code.focus();return say2('הקוד הוא 6 ספרות')}
   var jo=fJoin.o;jo.name=V('name');jo.biz=V('biz');jo.field=V('field');fBusy(bt,true,'נרשמים…');
   fpost({mode:'fver',email:jo.email,phone:jo.phone,code:cd}).then(function(j){if(!j.ok){fBusy(bt,false);E.code.value='';E.code.focus();return say2(fErr(j))}
    fVerOk(jo,j);FOset({token:j.token,id:j.id,n:j.n,f:j.f,adm:!!j.adm});
    return fpost({mode:'fupd',token:j.token,name:jo.name,biz:FAN()?'':jo.biz,field:jo.field,phone:'',ic:(PROF()||{}).ic||''}).catch(function(){return {}}).then(function(u){fBusy(bt,false);var m=FO()||{};if(u&&u.ok){m.n=u.n;m.f=u.f;FOset(m)}
     fme=null;FOREF();fJoin.sent=0;fJoinBack(m.f||jo.field);Promise.all([fLoad(true),fMe()]).then(function(){fRender();fSay('ברוכים הבאים לפורום!')})})}).catch(net);return}
  if(fm.classList.contains('fo-cf')){if(V('code').length!==6){E.code.focus();return fSay('הקוד הוא 6 ספרות',1)}fBusy(bt,true,'בודקים…');
   fpost({mode:'fver',email:fJoin.o.email,phone:fJoin.o.phone,code:V('code')}).then(function(j){fBusy(bt,false);if(!j.ok){E.code.value='';E.code.focus();return fSay(fErr(j),1)}
    fVerOk(fJoin.o,j);FOset({token:j.token,id:j.id,n:j.n,f:j.f,adm:!!j.adm});fme=null;FOREF();fJoinBack(j.f);Promise.all([fLoad(true),fMe()]).then(function(){fRender();fSay('ברוכים הבאים לפורום!')})}).catch(net);return}
  if(!me){if(!PROF()){var tp=fst[fst.length-1]||[];if(tp[0]==='disc'&&E.text&&E.text.value)fJoin.dr={t:tp[1],x:E.text.value};return fGo('join')}return fVerify(fm)}
  if(fm.classList.contains('fo-rq')){if(V('title').length<3){E.title.focus();return fSay(ERR.title,1)}fBusy(bt,true,'שולחים…');
   fpost({mode:'freq',token:me.token,field:fcur.f,title:V('title'),text:V('text'),force:fm.dataset.force||''}).then(function(j){fBusy(bt,false);
    if(j.similar){return fSimBox(fm,fCiti('כבר יש נושא דומה בתחום הזה. אולי הוא מתאים?')+'<ul class="fo-list">'+j.similar.map(function(x){return x.st==='open'?'<li><button type="button" class="fo-card" data-t="'+esc(x.id)+'"><span class="fo-cic">'+FI.chat+'</span><span class="fo-cb"><b>'+esc(x.t)+'</b><small>מעבר לנושא</small></span><span class="fo-go">'+FI.back+'</span></button></li>':'<li class="fo-pi"><span class="fo-cb"><b>'+esc(x.t)+'</b><small>כבר הוצע, ממתין לאישור</small></span></li>'}).join('')+'</ul>',me.adm?'בכל זאת לפתוח נושא חדש':'בכל זאת לשלוח הצעה')}
    if(!j.ok)return fSay(fErr(j),1);
    if(j.pending){fm.innerHTML='<div class="fo-empty"><img src="img/citi-yay.webp" alt="" width="110" height="110"><b>ההצעה נשלחה ליוסי</b><p>אחרי אישור הנושא יופיע בפורום.</p></div>';fSay('ההצעה נשלחה')}else fLoad(true).then(function(){fst.pop();fGo('topic',j.id)})}).catch(net);return}
  if(fm.classList.contains('fo-nf')){var nm=V('name').replace(/\s+/g,' ');if(nm.length<2){E.name.focus();return fSay('נא לכתוב שם תחום',1)}fBusy(bt,true,'בודקים…');
   fpost({mode:'ffield',token:me.token,name:nm,have:FF().join('|'),force:fm.dataset.force||''}).then(function(j){fBusy(bt,false);
    if(j.similar){var ex=FF().filter(function(x){return j.similar.some(function(y){return y.t===x})});
     return fSimBox(fm,fCiti(j.exact?'התחום הזה כבר קיים בפורום.':'יש כבר תחום דומה. אולי הוא מתאים?')+(ex.length?'<div class="fo-chips fo-chips-w">'+ex.map(function(x){return '<button type="button" class="fo-chip" data-f="'+esc(x)+'">'+esc(x)+'</button>'}).join('')+'</div>':'<p class="fo-hint">'+j.similar.map(function(y){return esc(y.t)}).join(' · ')+' (ממתין לאישור)</p>'),j.exact?'':(me.adm?'בכל זאת להוסיף':'בכל זאת לשלוח הצעה'))}
    if(!j.ok)return fSay(fErr(j),1);
    if(j.added){fCatLocal(nm,'show');fcur.f=nm;fst=[['home']];fRender();return fSay('התחום נוסף ✓')}
    fm.innerHTML='<div class="fo-empty"><img src="img/citi-yay.webp" alt="" width="110" height="110"><b>ההצעה נשלחה ליוסי</b><p>אחרי האישור התחום יופיע בפורום.</p></div>';fSay('ההצעה נשלחה')}).catch(net);return}
  if(fm.classList.contains('fo-nd')){if(V('title').length<3){E.title.focus();return fSay(ERR.title,1)}var pid=fst[fst.length-1][1];fBusy(bt,true,'מפרסמים…');
   fpost({mode:'fsub',token:me.token,parent:pid||'',field:pid?'':fcur.f,title:V('title'),text:V('text'),force:fm.dataset.force||''}).then(function(j){fBusy(bt,false);
    if(j.similar){fm.querySelector('.fo-sim').innerHTML='<div class="fo-citi" role="alert"><img src="img/citi.webp" alt="" width="44" height="44"><div><b>ציטי:</b> נראה שכבר יש דיון דומה. אולי כדאי להמשיך שם?</div></div><ul class="fo-list">'+j.similar.map(function(x){return '<li><button type="button" class="fo-card" data-t="'+esc(x.id)+'"><span class="fo-cic">'+FI.chat+'</span><span class="fo-cb"><b>'+esc(x.t)+'</b><small>מעבר לדיון</small></span><span class="fo-go">'+FI.back+'</span></button></li>'}).join('')+'</ul><button type="button" class="fo-ghost" data-force="1">בכל זאת לפתוח דיון חדש</button>';bt.hidden=true;fm.querySelector('.fo-citi').scrollIntoView({block:'center'});return}
    if(!j.ok)return fSay(fErr(j),1);if(cAuto()&&isQ(V('title')+' '+V('text')))fDisc.auto=j.id;fLoad(true).then(function(){fst.pop();fGo('disc',j.id)})}).catch(net);return}
  if(fm.classList.contains('fo-comp')){var id=fst[fst.length-1][1];if(!V('text'))return;fBusy(bt,true,'');
   var tx=V('text'),cs=fDisc.cs,ment=fMentIds(tx);
   if(cs&&cs.k==='edit'){fpost({mode:'fedit',token:me.token,id:cs.id,text:tx,ment:ment}).then(function(j){fBusy(bt,false);if(!j.ok)return fSay(fErr(j),1);fCsX();E.text.value='';if(j.bot&&CITI_API&&isQ(tx))fDisc.upd={t:id,q:tx,bot:j.bot};else if(j.bot&&CITI_API)fDisc.upd={t:id,q:tx,bot:j.bot};fDisc.soft=2;fDisc(id,1);fLoad(true).catch(function(){})}).catch(net);return}
   // שליחה מהירה: ההודעה מופיעה מיד, והרענון המלא רץ ברקע
   var rep=cs&&cs.k==='rep'?cs.id:'',mb=fp.querySelector('.fo-msgs'),pa=document.createElement('article');pa.className='fo-x mine fo-pend';pa.innerHTML='<div class="fo-xb"><p>'+esc(tx).replace(/\n/g,'<br>')+'</p><footer><small class="fo-pst" aria-label="שולח">🕓</small></footer></div>';
   if(mb){var em=mb.querySelector('.fo-empty');if(em)em.remove();mb.appendChild(pa);pa.scrollIntoView({block:'end'})}E.text.value='';E.text.style.height='';fCsX();fBusy(bt,false);
   fpost({mode:'fpost',token:me.token,topic:id,text:tx,rep:rep,ment:ment}).then(function(j){if(!j.ok){pa.classList.add('fo-fail');pa.querySelector('.fo-pst').textContent='לא נשלח';E.text.value=tx;return fSay(fErr(j),1)}
    pa.querySelector('.fo-pst').textContent='✓';pa.querySelector('.fo-pst').setAttribute('aria-label','נשלח');if(cAuto()&&isQ(tx))fDisc.auto=id;var t0=(fd.topics.filter(function(x){return x.id===id})[0]);if(t0){t0.n=(t0.n||0)+1;t0.at=Date.now()}
    if((fst[fst.length-1]||[])[1]===id){fDisc.soft=1;fDisc(id,1)}fLoad(true).catch(function(){})}).catch(function(){pa.classList.add('fo-fail');pa.querySelector('.fo-pst').textContent='אין חיבור. ההודעה לא נשלחה';E.text.value=tx})}});
})();

/* צ׳אט: מסך מלא ושאלה קולית (זיהוי דיבור בעברית, ותשובה בקול אחרי שאלה קולית) */
(function(){
 var pop=$('#chatpop'),fs=$('#chatfs'),mic=$('#chatmic'),inp=$('#chatin');if(!pop)return;
 function setFull(on){pop.classList.toggle('full',on);document.documentElement.classList.toggle('chat-full',on);
  if(fs){fs.setAttribute('aria-pressed',on);fs.setAttribute('aria-label',on?'יציאה ממסך מלא':'הגדלה למסך מלא');fs.title=on?'יציאה ממסך מלא':'מסך מלא'}
  pop.setAttribute('aria-modal',on?'true':'false');if(clog)clog.scrollTop=clog.scrollHeight}
 if(fs)fs.onclick=function(){setFull(!pop.classList.contains('full'))};
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition,tts=window.speechSynthesis,rec=null,listening=false,voice=false,heard='',hv=null;
 function pickVoice(){if(!tts)return;var v=tts.getVoices().filter(function(x){return /^he|^iw/i.test(x.lang)});hv=v[0]||null}
 if(tts){pickVoice();try{tts.addEventListener('voiceschanged',pickVoice)}catch(e){}}
 var MUTE=false;try{MUTE=localStorage.getItem('citi-mute')==='1'}catch(e){}
 function speak(t){if(!voice||MUTE||!tts||!t)return;var u=new SpeechSynthesisUtterance(t.replace(/[•\n]+/g,'. '));u.lang='he-IL';if(hv)u.voice=hv;u.rate=1.02;tts.speak(u)}
 window.__citiSpeak=speak;
 /* כפתור רמקול: הקראה אוטומטית של התשובות פועלת/כבויה, נשמר בטלפון */
 if(tts&&inp&&inp.form){var sk=document.createElement('button');sk.type='button';sk.className='chatspk';
  var I_ON='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>',
   I_OFF='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>';
  function paintSk(){sk.innerHTML=MUTE?I_OFF:I_ON;sk.classList.toggle('off',MUTE);sk.setAttribute('aria-pressed',String(!MUTE));sk.setAttribute('aria-label',MUTE?'הקראת התשובות כבויה. לחיצה להפעלה':'הקראת התשובות פועלת. לחיצה להשתקה');sk.title=MUTE?'הקראה כבויה':'הקראה פועלת'}
  sk.onclick=function(){MUTE=!MUTE;try{localStorage.setItem('citi-mute',MUTE?'1':'0')}catch(e){}if(MUTE&&tts)tts.cancel();if(MUTE)mark(null);paintSk()};
  paintSk();var mc=$('#chatmic');inp.form.insertBefore(sk,mc||inp.nextSibling)}
 var cur=null;
 function mark(b){[].forEach.call(document.querySelectorAll('.cspk.on'),function(x){x.classList.remove('on');x.setAttribute('aria-label','הקרא את התשובה')});cur=b;if(b){b.classList.add('on');b.setAttribute('aria-label','עצור הקראה')}}
 window.__citiHush=function(){if(tts)tts.cancel();mark(null)};
 window.__citiRead=function(t,b){if(!tts||!t)return;var same=cur===b&&tts.speaking;tts.cancel();mark(null);if(same)return;
  var u=new SpeechSynthesisUtterance(t.replace(/[•\n]+/g,'. '));u.lang='he-IL';if(hv)u.voice=hv;u.rate=1.02;u.onend=u.onerror=function(){if(cur===b)mark(null)};mark(b);tts.speak(u)};
 function stopAll(){if(rec&&listening){try{rec.abort()}catch(e){}}if(tts)tts.cancel()}
 window.__chatClose=function(){stopAll();voice=false;setFull(false)};
 if(inp)inp.addEventListener('input',function(){if(!listening){voice=false;if(tts)tts.cancel()}});
 if(!SR||!mic)return;
 mic.hidden=false;
 function ui(on){listening=on;mic.classList.toggle('on',on);mic.setAttribute('aria-pressed',on);mic.setAttribute('aria-label',on?'עצירת ההקלטה':'שאלה בקול');inp.classList.toggle('listening',on);inp.placeholder=on?'מקשיב… דברו עכשיו':'כתבו שאלה על יוסי...'}
 mic.onclick=function(){
  if(listening){try{rec.stop()}catch(e){}return}
  if(tts)tts.cancel();
  rec=new SR();rec.lang='he-IL';rec.interimResults=true;rec.continuous=false;rec.maxAlternatives=1;heard='';
  rec.onresult=function(e){var t='';for(var i=0;i<e.results.length;i++)t+=e.results[i][0].transcript;heard=t;inp.value=t};
  rec.onerror=function(e){ui(false);if(e.error==='not-allowed'||e.error==='service-not-allowed')bub('bot','כדי לשאול בקול צריך לאשר גישה למיקרופון בדפדפן 🎙️');else if(e.error==='no-speech')bub('bot','לא שמעתי כלום. נסו שוב')};
  rec.onend=function(){ui(false);var t=(heard||'').trim();if(t){inp.value='';voice=true;ask(t.slice(0,200))}};
  try{rec.start();ui(true)}catch(e){ui(false)}
 };
 // שליחה בזמן הקלטה: עוצרים את המיקרופון ולא שולחים שוב את מה שנשמע
 function micOff(){if(!listening&&!rec)return;heard='';var r=rec;rec=null;if(r){r.onresult=null;r.onend=null;r.onerror=null;try{r.abort()}catch(e){try{r.stop()}catch(e2){}}}ui(false)}
 inp.form.addEventListener('submit',micOff,true);
 document.addEventListener('visibilitychange',function(){if(document.hidden)micOff()});
})();

resetChat();
var CLIENTS=['עסקי ברזל','Yostart','לוח מבט','קול חי','בית דפוס תשב״ץ'];
var TS=[{q:'הטקסט שיוסי כתב לנו הפך מסר מסובך למשפט אחד שכולם הבינו.',n:'דנה',b:'מאפיית הגליל (דוגמה)'},{q:'עבודה מהירה, מקצועית ובגובה העיניים. הקהל שלנו הגיב מיד.',n:'אורן',b:'סטודיו אורן (דוגמה)'},{q:'קיבלנו סלוגן וכותרות שמרגישים כמו שלנו. ממליץ בחום.',n:'נעמי',b:'פרחי נעמי (דוגמה)'},{q:'הפרסומת לרדיו נכתבה בדיוק בטון שחיפשנו, ובלי סבבים אינסופיים.',n:'משה',b:'מוסך המרכז (דוגמה)'},{q:'דף הנחיתה החדש הביא יותר פניות כבר בשבוע הראשון.',n:'רונית',b:'מרפאת הלב (דוגמה)'}];
var NEWS=[
{o:'העיתון הקהילתי (דוגמה)',h:'הקופירייטר שהקים עיתון מאפס ומילא אותו במודעות',d:'חודש שנה',b:'בתוך כמה חודשים הפך יוסי ציטרון רעיון על הנייר לעיתון שמחולק בשכונות. הוא כתב וערך את התכנים בעצמו, ובמקביל טיפל בשיווק, במכירת המודעות ובהדפסה.|לדבריו, הסוד הוא טקסט פשוט שמדבר אל הקורא. מודעה טובה, הוא אומר, היא כזו שאפשר להבין בשלוש שניות.'},
{o:'מגזין העסקים (דוגמה)',h:'איך סלוגן אחד חד שינה את המותג של עסק משפחתי',d:'חודש שנה',b:'עסק משפחתי קטן ניסה שנים להסביר מה מייחד אותו. אחרי שיחה קצרה עם קופירייטר, נולד משפט אחד שכל לקוח מצטט היום.|המסקנה: לפני שכותבים, צריך להבין למי מדברים. אחרי זה המילים מגיעות בקלות.'},
{o:'אתר החדשות (דוגמה)',h:'מועדון הטבות חדש מחבר עשרות עסקים מקומיים',d:'חודש שנה',b:'המועדון מאגד עשרות עסקים שמציעים הטבות לחברים. את הגיוס, השיווק והפרסום הוביל יוסי ציטרון.|בעלי עסקים שהצטרפו מספרים שהפניות החדשות הגיעו כבר בשבועות הראשונים.'},
{o:'תחנת הרדיו (דוגמה)',h:'ראיון עם יוצר התוכן: איך כותבים טקסט שנשמע טוב באוויר',d:'חודש שנה',b:'כתיבה לרדיו שונה מכתיבה לדפוס. משפטים קצרים, קצב נכון ומילים שקל להגיד בקול.|בראיון הסביר יוצר התוכן איך הוא מתאים כל טקסט לקהל ולאופי התחנה.'},
{o:'עיתון המסחר (דוגמה)',h:'חמש כותרות שמוכרות: טיפים מקופירייטר מירושלים',d:'חודש שנה',b:'כותרת טובה מבטיחה דבר אחד ברור. היא קצרה, ספציפית ולא מנסה להיות חכמה מדי.|יוסי ציטרון מונה חמישה כללים שאפשר ליישם כבר היום בכל מודעה ובכל דף.'},
{o:'פורטל העסקים (דוגמה)',h:'מיזם חדש לתיווך עסקים מגיע לקהילה',d:'חודש שנה',b:'המיזם מתווך בין בעלי עסקים ומלווה אותם מא׳ ועד ת׳, כולל משא ומתן ותמחור.|ציטרון, שהוביל את המיזם, אומר שהמטרה היא לחבר אנשים נכון, בלי סיבובים מיותרים.'}];
var PR=[{t:'יצירת סרטונים',p:1500,f:1,l:['סרטון תדמית או אנימציה','תסריט, קריינות ועריכה','גרסה לרוחב ולאורך']},{t:'בניית אתרים',p:3500,f:1,l:['אתר תדמית לעסק','טקסטים שמביאים פניות','מותאם לטלפון']},{t:'פגישת ייעוץ',p:350,f:1,l:['שעה אחת, פנים מול פנים או בזום','מניעת חסמים, ייעול ובידול','סיכום עם צעדים להמשך']},{t:'סדנת מכירות',p:1800,f:1,l:['סדנה לבעלי עסקים ולצוות','שיחת מכירה, תמחור ומשא ומתן','תרגול מעשי']},{t:'בניית מיתוג',p:2500,f:1,l:['שם, לוגו, צבעים וגופן','מסר מרכזי וסלוגן','ספר מותג קצר']},{t:'חבילת סלוגן ומסרים',p:490,l:['3 הצעות סלוגן','מסר מרכזי לעסק','סבב תיקונים']},{t:'תוכן שיווקי חודשי',p:1200,l:['8 פוסטים וכותרות','התאמה לקהל היעד','סבב תיקונים בכל שבוע']},{t:'טקסט לפרסומת רדיו',p:650,l:['תסריט עד 30 שניות','שתי גרסאות','התאמה לשידור']},{t:'דף נחיתה מנצח',p:900,l:['כותרות וטקסט מלא','קריאה לפעולה','ניסוח להמרה']}];
var EX=['מאפיית הגליל','קפה הנחל','סטודיו אורן','מרפאת הלב','פרחי נעמי','מוסך המרכז','מלון הגבעה','חנות הכלים'];
$('#cm').innerHTML=(CLIENTS.map(function(c){return '<span>'+c+'</span>'}).join('')+EX.map(function(c){return '<span class="ex" title="שם לדוגמה">'+c+'</span>'}).join('')).repeat(3);
$('#pg').innerHTML=NEWS.map(function(n,i){return '<article class="prow"><small>'+n.o+' · '+n.d+'</small><h3>'+n.h+'</h3><button class="lnk" type="button" data-n="'+i+'">קרא עוד</button></article>'}).join('');
$('#sg').innerHTML=PR.map(function(p,i){return '<div class="card prod"><h3>'+p.t+'</h3><div class="pr">'+(p.f?'<small class="from">החל מ־</small>':'')+p.p.toLocaleString('he-IL')+' ₪</div><ul>'+p.l.map(function(x){return '<li><svg class="i" aria-hidden="true"><use href="#i-check"/></svg><span>'+x+'</span></li>'}).join('')+'</ul><button class="btn p" type="button" data-a="'+i+'">הוסף לעגלה</button></div>'}).join('');
var ti=0,tt,rvHold=false,rvVis=true;
$('#ts').innerHTML=TS.map(function(t){return '<div class="slide"><blockquote>״'+t.q+'״</blockquote><div class="who"><b>'+t.n+'</b>, '+t.b+'</div></div>'}).join('');
$('#td').innerHTML=TS.map(function(t,i){return '<button data-i="'+i+'" aria-label="המלצה '+(i+1)+'"></button>'}).join('');
function sh(i){ti=(i+TS.length)%TS.length;$$('.slide').forEach(function(s,k){s.classList.toggle('on',k===ti)});$$('#td button').forEach(function(s,k){s.classList.toggle('on',k===ti)});clearInterval(tt);tt=setInterval(function(){if(!document.hidden&&!rvHold&&rvVis)sh(ti+1)},rm?5000:3000)}
sh(0);$('#tp').onclick=function(){sh(ti-1)};$('#tn').onclick=function(){sh(ti+1)};$('#td').onclick=function(e){if(e.target.dataset.i)sh(+e.target.dataset.i)};
(function(){var sec=document.getElementById('reviews');if(!sec)return;
if('IntersectionObserver' in window)new IntersectionObserver(function(e){rvVis=e[0].isIntersecting},{threshold:.3}).observe(sec)})();
(function(){var z=document.getElementById('ts');if(!z)return;z.style.cursor='pointer';z.setAttribute('title','לחיצה להמלצה הבאה');
z.addEventListener('click',function(){sh(ti+1)})})();
var cart={};
function rc(){var ids=Object.keys(cart),tot=0,n=0;$('#ci').innerHTML=ids.length?ids.map(function(i){var p=PR[i],q=cart[i];tot+=p.p*q;n+=q;return '<div class="li"><span>'+p.t+' × '+q+'</span><b>'+(p.p*q).toLocaleString('he-IL')+' ₪</b><button data-r="'+i+'" aria-label="הסר"><svg class="i" aria-hidden="true"><use href="#i-x"/></svg></button></div>'}).join(''):'<p>העגלה ריקה.</p>';$('#ct').textContent=ids.length?'סה״כ: '+tot.toLocaleString('he-IL')+' ₪':'';$('#cn').textContent=n;$('#co').href='https://wa.me/972585671970?text='+encodeURIComponent(orderText())}
rc();
$('#sg').onclick=function(e){var bt=e.target.closest('[data-a]');if(!bt)return;var i=bt.dataset.a;cart[i]=(cart[i]||0)+1;rc();toast('נוסף לעגלה')};
$('#ci').onclick=function(e){var bt=e.target.closest('[data-r]');if(!bt)return;var i=bt.dataset.r;delete cart[i];rc()};
$('#cartb').onclick=function(){$('#cart').classList.add('open')};$('#cx').onclick=function(){$('#cart').classList.remove('open')};
function orderText(){var ids=Object.keys(cart),tot=0;if(!ids.length)return 'שלום יוסי';return 'שלום יוסי, אני רוצה להזמין:\n'+ids.map(function(i){tot+=PR[i].p*cart[i];return '• '+PR[i].t+' × '+cart[i]}).join('\n')+'\nסה״כ: '+tot+' ₪'}
$('#co').onclick=function(e){if(!Object.keys(cart).length){e.preventDefault();toast('העגלה ריקה')}};
$('#cpo').onclick=function(){if(!Object.keys(cart).length){toast('העגלה ריקה');return}cp(orderText())};
rc();
var lf=null;
function om(i){var n=NEWS[i];lf=document.activeElement;$('#mo').textContent=n.o+' · '+n.d;$('#mt').textContent=n.h;$('#mb').innerHTML=n.b.split('|').map(function(p){return '<p>'+p+'</p>'}).join('');$('#md').hidden=false;document.body.style.overflow='hidden';$('#mx').focus()}
function cm2(){$('#md').hidden=true;document.body.style.overflow='';if(lf)lf.focus()}
$('#pg').onclick=function(e){var b=e.target.closest('[data-n]');if(b)om(+b.dataset.n)};
$('#mx').onclick=cm2;$('#md').onclick=function(e){if(e.target===this)cm2()};
addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('#md').hidden)cm2()});
var cv=$('#cv'),cx=cv.getContext('2d'),P=[];
function rs(){var h=cv.parentElement;cv.width=h.clientWidth;cv.height=h.clientHeight;P=[];for(var i=0;i<Math.min(46,cv.width/20);i++)P.push({x:Math.random()*cv.width,y:Math.random()*cv.height,v:.3+Math.random()*.7,t:Math.random()<.5?'✦':'·',g:Math.random()<.2})}
rs();addEventListener('resize',rs);
(function dr(){cx.clearRect(0,0,cv.width,cv.height);cx.font='18px sans-serif';P.forEach(function(p){cx.fillStyle=p.g?'rgba(255,210,110,.75)':'rgba(255,225,160,.32)';cx.fillText(p.t,p.x,p.y);if(!rm){p.y-=p.v;if(p.y<-10){p.y=cv.height+10;p.x=Math.random()*cv.width}}});if(!rm)requestAnimationFrame(dr)})();
function msgText(){return 'שלום יוסי, אני '+$('#n').value+'. אני מתעניין ב: '+$('#t').value+'.\n'+$('#m').value}
function updMsg(){var t=msgText();$('#wa').href='https://wa.me/972585671970?text='+encodeURIComponent(t);$('#ml').href='mailto:yossitron@gmail.com?subject='+encodeURIComponent('פנייה מהאתר: '+$('#t').value)+'&body='+encodeURIComponent(t)}
['#n','#t','#m'].forEach(function(q){$(q).addEventListener('input',updMsg);$(q).addEventListener('change',updMsg)});
updMsg();
$('#cpmsg').onclick=function(){cp(msgText())};
$('#f').onsubmit=function(e){e.preventDefault()};

/* ===== לוחות מבט ===== */
(function(){
var N=16,bt=$('#bt'),bd=$('#bd'),btn=$('#bpp'),paused=false;
function fig(i,dup){var b=document.createElement('button');b.type='button';b.className='bf';b.dataset.i=i;if(dup){b.setAttribute('aria-hidden','true');b.tabIndex=-1}else b.setAttribute('aria-label','פתח לוח מבט '+(i+1)+' בהגדלה');var im=document.createElement('img');im.src='boards/t/mabat-'+(i<9?'0':'')+(i+1)+'.webp';im.alt=dup?'':'לוח מבט '+(i+1);im.loading='lazy';im.decoding='async';b.appendChild(im);return b}
for(var d=0;d<2;d++)for(var i=0;i<N;i++)bt.appendChild(fig(i,d===1));
function setPause(p){paused=p;bd.classList.toggle('pz',p);btn.setAttribute('aria-pressed',p);btn.querySelector('span').textContent=p?'המשך תנועה':'עצור תנועה';btn.querySelector('use').setAttribute('href',p?'#i-play':'#i-pause')}
btn.onclick=function(){setPause(!paused)};
var lb=$('#lb'),img=$('#lbi'),st=$('#lbst'),cur=0,s=1,x=0,y=0,P={};
function src(i){return 'boards/mabat-'+(i<9?'0':'')+(i+1)+'.webp'}
function ap(){img.style.transform='translate('+x+'px,'+y+'px) scale('+s+')';$('#lbr').textContent=Math.round(s*100)+'%'}
function zoom(n,cx,cy){n=Math.max(1,Math.min(6,n));if(n===s)return;var r=st.getBoundingClientRect();if(cx==null){cx=r.left+r.width/2;cy=r.top+r.height/2}var ox=cx-(r.left+r.width/2),oy=cy-(r.top+r.height/2);x=ox-(ox-x)*n/s;y=oy-(oy-y)*n/s;s=n;if(s===1){x=0;y=0}ap()}
function show(i){cur=(i+N)%N;s=1;x=0;y=0;img.src=src(cur);ap();$('#lbc').textContent='לוח '+(cur+1)+' מתוך '+N;var u=src(cur);$('#lbd').href=u;}
function open(i){show(i);lb.hidden=false;document.body.style.overflow='hidden';bd.classList.add('pz');$('#lbx').focus()}
function close(){lb.hidden=true;document.body.style.overflow='';if(!paused)bd.classList.remove('pz')}
bt.addEventListener('click',function(e){var b=e.target.closest('.bf');if(b)open(+b.dataset.i)});
$('#lbx').onclick=close;$('#lbprev').onclick=function(){show(cur-1)};$('#lbnext').onclick=function(){show(cur+1)};
$('#lbp').onclick=function(){zoom(s*1.5)};$('#lbm').onclick=function(){zoom(s/1.5)};$('#lbr').onclick=function(){s=1;x=0;y=0;ap()};
st.addEventListener('wheel',function(e){e.preventDefault();zoom(s*(e.deltaY<0?1.15:1/1.15),e.clientX,e.clientY)},{passive:false});
st.addEventListener('dblclick',function(e){if(s>1){s=1;x=0;y=0;ap()}else zoom(2.5,e.clientX,e.clientY)});
var pd=0;
st.addEventListener('pointerdown',function(e){st.setPointerCapture(e.pointerId);P[e.pointerId]={x:e.clientX,y:e.clientY};st.classList.add('dr');pd=0});
st.addEventListener('pointermove',function(e){var p=P[e.pointerId];if(!p)return;var ids=Object.keys(P);
 if(ids.length===2){var o=ids[0]==e.pointerId?ids[1]:ids[0],q=P[o],d0=Math.hypot(p.x-q.x,p.y-q.y);p.x=e.clientX;p.y=e.clientY;var d1=Math.hypot(p.x-q.x,p.y-q.y);if(d0>0)zoom(s*d1/d0,(p.x+q.x)/2,(p.y+q.y)/2)}
 else if(s>1){x+=e.clientX-p.x;y+=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;ap()}});
function up(e){delete P[e.pointerId];if(!Object.keys(P).length)st.classList.remove('dr')}
st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowRight')show(cur-1);else if(e.key==='ArrowLeft')show(cur+1);else if(e.key==='+'||e.key==='=')zoom(s*1.5);else if(e.key==='-')zoom(s/1.5)});
})();

/* ===== ניווט בין דפים ===== */
function showPage(id){
 var pgs=$$('.pg'),t=null;
 pgs.forEach(function(p){var on=p.id===id;p.hidden=!on;if(on)t=p});
 if(!t)return false;
 $$('#links a').forEach(function(a){if(a.getAttribute('href')==='#'+id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.title=t.dataset.t;
 try{history.replaceState(null,'','#'+id)}catch(e){}
 try{dispatchEvent(new Event('resize'))}catch(e){}
 return true}
function goTo(id){
 if(window.__appGo)window.__appGo();
 if(id==='top')id='pg-home';
 var el=document.getElementById(id);if(!el)return;
 var p=el.classList&&el.classList.contains('pg')?el:el.closest('.pg');
 if(!p)return;
 var already=!p.hidden;if(!already&&!rm&&started){var cu=$('#curtain');$('#curt').textContent=p.dataset.t.split(' | ')[0];cu.classList.remove('go');void cu.offsetWidth;cu.classList.add('go');setTimeout(function(){showPage(p.id);scrollTo(0,0);if(el!==p)el.scrollIntoView({block:'start'})},420);setTimeout(function(){cu.classList.remove('go')},1000);$('#links').classList.remove('open');return}showPage(p.id);
 if(el===p){scrollTo(0,0)}
 else{setTimeout(function(){el.scrollIntoView({behavior:(rm||!already)?'auto':'smooth',block:'start'})},30)}
 $('#links').classList.remove('open')}
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;
 var id=a.getAttribute('href').slice(1);if(!id)return;
 if(id==='top'||document.getElementById(id)){e.preventDefault();goTo(id)}});
var started=false;
var h0=(location.hash||'').slice(1);
if(h0&&document.getElementById(h0))goTo(h0);else showPage('pg-home');
setTimeout(function(){started=true},300);

/* ===== אפקטים ===== */
(function(){
var fine=matchMedia('(hover:hover)').matches&&!rm;
if(!rm){var rw=$('#rotw'),W=['פרינט','רדיו','דיגיטל','עיתונות','מועדוני הטבות','מיזמים חדשים','מסרים חדים'],wi=0;
 setInterval(function(){rw.classList.add('sw');setTimeout(function(){wi=(wi+1)%W.length;rw.textContent=W[wi];rw.classList.remove('sw')},280)},2300)}
if(fine){
 var gl=$('#glow'),gx=0,gy=0,gq=false;
 addEventListener('pointermove',function(e){gx=e.clientX;gy=e.clientY;gl.classList.add('on');if(!gq){gq=true;requestAnimationFrame(function(){gq=false;gl.style.transform='translate('+gx+'px,'+gy+'px)'})}},{passive:true});
 document.addEventListener('pointerleave',function(){gl.classList.remove('on')});
 var SEL='.card,.proc li,.bb2-none';
 document.addEventListener('pointerover',function(e){var c=e.target.closest&&e.target.closest('.card,.proc li');if(c&&!c.classList.contains('tilt'))c.classList.add('tilt')});
 document.addEventListener('pointermove',function(e){var c=e.target.closest&&e.target.closest('.tilt');if(!c)return;var r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
  c.style.setProperty('--ry',((px-.5)*-9).toFixed(2)+'deg');c.style.setProperty('--rx',((py-.5)*9).toFixed(2)+'deg');c.style.setProperty('--gx',(px*100)+'%');c.style.setProperty('--gy',(py*100)+'%')});
 document.addEventListener('pointerout',function(e){var c=e.target.closest&&e.target.closest('.tilt');if(c&&!c.contains(e.relatedTarget)){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}});
 document.addEventListener('pointermove',function(e){var b=e.target.closest&&e.target.closest('.btn.p,.bb2');if(!b)return;var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*.28).toFixed(1)+'px)'});
 document.addEventListener('pointerout',function(e){var b=e.target.closest&&e.target.closest('.btn.p,.bb2');if(b)b.style.transform=''});
}
})();
})();

/* ===== ציטי והמילים: אפקטים ===== */
(function(){
var $=function(q){return document.querySelector(q)},$$=function(q){return Array.prototype.slice.call(document.querySelectorAll(q))};
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,de=document.documentElement;
de.classList.add('js');
function dawn(){var h=de.scrollHeight-innerHeight,p=h>0?Math.min(1,Math.max(0,scrollY/h)):0;de.style.setProperty('--dawn',p.toFixed(3))}
addEventListener('scroll',dawn,{passive:true});addEventListener('resize',dawn);dawn();
/* דיו זהובה */
var paths=['M3 9 Q40 2 82 8 T160 7 T240 8 T297 5','M3 7 Q60 12 120 6 T210 9 T297 6','M2 8 Q50 3 100 8 T200 6 T298 8'],pi=0;
$$('.ink').forEach(function(e){var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','inkl');s.setAttribute('viewBox','0 0 300 14');s.setAttribute('preserveAspectRatio','none');s.setAttribute('aria-hidden','true');var p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',paths[pi++%3]);p.setAttribute('pathLength','1');s.appendChild(p);e.appendChild(s);var sp=document.createElement('span');sp.className='spk';sp.setAttribute('aria-hidden','true');sp.textContent='\u2726';e.appendChild(sp)});
/* חשיפה */
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15}):null;
$$('.rv,.ink').forEach(function(e){if(io)io.observe(e);else e.classList.add('in')});
/* כרטיסי "התעוררות" */
var cards=$$('.pc');
function wake(c,on){c.classList.toggle('awake',on)}
cards.forEach(function(c){
 c.addEventListener('mouseenter',function(){wake(c,true)});c.addEventListener('mouseleave',function(){if(!c.dataset.stick)wake(c,false)});
 c.addEventListener('focus',function(){wake(c,true)});c.addEventListener('blur',function(){if(!c.dataset.stick)wake(c,false)});
 c.addEventListener('click',function(){var on=!c.classList.contains('awake');if(on){c.dataset.stick='1'}else{delete c.dataset.stick}wake(c,on)});
 c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();c.click()}})});
if(io&&!matchMedia('(hover:hover)').matches){var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&e.intersectionRatio>=.6){setTimeout(function(){wake(e.target,true)},500)}})},{threshold:[.6]});cards.forEach(function(c){io2.observe(c)})}
/* ציטי: קמע */
var ci=$('#citi');
if(ci){setTimeout(function(){ci.classList.add('hi');setTimeout(function(){ci.classList.remove('hi')},4200)},3500);
 ci.addEventListener('click',function(){$('#chatpop').hidden?openChat():closeChat()})}
window.openChat=function(){var p=$('#chatpop');if(!p)return;p.hidden=false;ci.setAttribute('aria-expanded','true');ci.classList.add('open');requestAnimationFrame(function(){p.classList.add('on');var i=$('#chatin');if(i&&matchMedia('(hover:hover)').matches)try{i.focus({preventScroll:true})}catch(e){}});var cl=document.getElementById('chatlog');if(cl)cl.scrollTop=cl.scrollHeight};
window.closeChat=function(){var p=$('#chatpop');if(!p||p.hidden)return;if(window.__chatClose)window.__chatClose();p.classList.remove('on');p.hidden=true;ci.setAttribute('aria-expanded','false');ci.classList.remove('open')};
if($('#chatx'))$('#chatx').onclick=function(){closeChat();ci.focus()};
/* אפליקציה (?app=1): צ'אט במסך מלא, בלי סגירה, עם בחירה בין ייעוץ עסקי להמלצות ושת"פ */
if(window.CITI_APP){var APP=true;document.documentElement.classList.add('app');var bg=document.createElement('div');bg.className='appbg';document.body.appendChild(bg);var ls=document.createElement('div');ls.className='appsite';ls.innerHTML='<a class="addb" href="join.html"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>הוספת העסק שלי למאגר</a><a href="index.html">מעבר לאתר של יוסי ציטרון ‹</a>';document.body.appendChild(ls);
 // במאגר על כל המסך: כפתור + צף להוספת עסק (השורה התחתונה מוסתרת שם)
 var adf=document.createElement('a');adf.className='add-fab';adf.href='join.html';adf.setAttribute('aria-label','הוספת העסק שלי למאגר');adf.innerHTML='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';document.body.appendChild(adf);
 var sw=document.createElement('div');sw.className='appsw';sw.setAttribute('role','tablist');sw.setAttribute('aria-label','סוג השיחה');
 sw.innerHTML='<button type="button" role="tab" data-m="yo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>ייעוץ עסקי</button><button type="button" role="tab" data-m="pm"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>אנשי מקצוע</button><button type="button" role="tab" data-m="co"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>שת"פ עסקי</button>';
 sw.insertAdjacentHTML('beforeend','<button type="button" class="appsw-fo" data-fo="1" aria-label="פורום בעלי עסקים"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 11a2 2 0 0 1-2 2H8l-4 3V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2z"/><path d="M20 9h.5A1.5 1.5 0 0 1 22 10.5V21l-3.5-3H11a2 2 0 0 1-2-2v-1"/></svg>פורום</button>');
 var hd=document.querySelector('.chath');if(hd)hd.parentNode.insertBefore(sw,hd.nextSibling);
 // לשונית "אנשי מקצוע": המאגר כמו בדף המקורי (biz.html), ומעבר לשיחה מורחבת עם ציטי על המלצות
 var pmv=document.createElement('div');pmv.className='pmv';pmv.setAttribute('role','tablist');pmv.setAttribute('aria-label','אנשי מקצוע');pmv.hidden=true;
 pmv.innerHTML='<button type="button" role="tab" data-v="dir"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>מאגר אנשי מקצוע</button><button type="button" role="tab" data-v="chat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg>המלצות מציטי</button>';
 var pmd=document.createElement('div');pmd.className='pmdir';pmd.hidden=true;
 (function(){var lg=document.getElementById('chatlog');if(lg){lg.parentNode.insertBefore(pmv,lg);lg.parentNode.insertBefore(pmd,lg)}})();
 function pmView(){try{return localStorage.getItem('citi-pm-view')||'dir'}catch(e){return 'dir'}}
 function pmShow(on,v){var cp=document.getElementById('chatpop');v=v||pmView();var dir=on&&v==='dir';pmv.hidden=!on;pmd.hidden=!dir;if(cp)cp.classList.toggle('pm-dir',dir);
  [].forEach.call(pmv.children,function(b){b.setAttribute('aria-selected',String(on&&b.dataset.v===v))});
  if(dir&&!pmd.firstChild){pmd.innerHTML='<iframe title="מאגר אנשי המקצוע" src="biz.html?embed=1&v=n9"></iframe>';pmd.firstChild.onload=function(){pmd.classList.add('ld')}}}
 // "להמשך שיחה עם ציטי" מתוך המאגר: עוברים ל"המלצות מציטי" וממשיכים שם את השיחה
 window.addEventListener('message',function(e){if(e.origin!==location.origin||!e.data||e.data.citi!=='pmchat')return;try{localStorage.setItem('citi-pm-view','chat')}catch(x){}pmShow(true,'chat');if(window.__resetChat)__resetChat();setTimeout(function(){var ci=document.getElementById('chatin');if(ci)ci.focus()},300)});
 pmv.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;try{localStorage.setItem('citi-pm-view',b.dataset.v)}catch(x){}pmShow(true,b.dataset.v);if(b.dataset.v==='chat'){var ci=document.getElementById('chatin');if(ci)ci.focus()}});
 window.__appMode=function(){var m=window.__getMode?__getMode():'pm';pmShow(m==='pm');[].forEach.call(sw.children,function(b){b.setAttribute('aria-selected',String(b.dataset.m===m))});try{localStorage.setItem('citi-app-mode',m)}catch(e){}};
 sw.addEventListener('click',function(e){var b=e.target.closest('button');if(b&&b.dataset.fo){if(window.__foOpen)__foOpen();return}if(!b||b.getAttribute('aria-selected')==='true')return;window.__setMode&&__setMode(b.dataset.m)});
 if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').then(function(){return navigator.serviceWorker.ready}).then(function(r){setTimeout(function(){r.active&&r.active.postMessage({cache:[location.href].concat(performance.getEntriesByType('resource').map(function(x){return x.name}))})},4000)}).catch(function(){});
 var ob=document.createElement('div');ob.className='offbar';ob.setAttribute('role','status');sw.parentNode.insertBefore(ob,sw.nextSibling);
 window.__offBar=function(){var on=navigator.onLine,o=window.__offGet&&__offGet();ob.hidden=on;ob.innerHTML='<b>אין חיבור לאינטרנט</b> · '+(o?'חיפוש בעלי מקצוע ברשימה השמורה מ־'+(new Date(o.t).getDate()+'/'+(new Date(o.t).getMonth()+1)):'עוד אין רשימה שמורה')};
 addEventListener('online',__offBar);addEventListener('offline',__offBar);__offBar();
 window.__offSave&&__offSave();
 /* דף מהאתר (למשל מיתוג על מוצרים): יוצאים זמנית מהאפליקציה לדף, וחוזרים לציטי בכפתור או בחזרה של הטלפון */
 window.__appGo=function(){var H=document.documentElement;if(!H.classList.contains('app'))return;H.classList.remove('app');H.classList.add('appout');try{history.pushState({ax:1},'')}catch(e){}};
 var bk=document.createElement('button');bk.type='button';bk.className='appback';bk.textContent='‹ חזרה לציטי';bk.onclick=function(){history.back()};document.body.appendChild(bk);
 addEventListener('popstate',function(){var H=document.documentElement;if(!H.classList.contains('appout'))return;H.classList.remove('appout');H.classList.add('app');scrollTo(0,0);window.openChat&&openChat()});
 setTimeout(function(){var PMG=window.__getPM?__getPM():true;window.__appMode(PMG);window.openChat&&openChat();var h=document.querySelector('.chath b');if(h)h.textContent=PMG?'ציטי, העוזר של עסקי פלוס מינוס':'ציטי, העוזר של יוסי';setTimeout(function(){document.documentElement.classList.remove('appboot')},120)},300);
}
/* קישור ישיר לציטי: ?citi או ?pm (קהילת פלוס מינוס) פותחים את הצ'אט מיד */
if(!window.CITI_APP&&/[?&](citi|pm)(=|&|$)/.test(location.search))setTimeout(function(){window.openChat&&openChat();var p=document.getElementById('chatpop'),f=document.getElementById('chatfs'),h=document.querySelector('.chath b');if(/[?&]pm(=|&|$)/.test(location.search)&&h)h.textContent='ציטי, העוזר של עסקי פלוס מינוס';if(/[?&]pm(=|&|$)/.test(location.search)&&p&&f&&!p.classList.contains('full'))f.click()},500);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&$('#chatpop')&&!$('#chatpop').hidden){closeChat();ci.focus()}});
/* ציטי ליד כותרות בעמודים הפנימיים */
$$('.pg:not(#pg-home):not(#pg-404) .ph h1').forEach(function(h){var im=document.createElement('img');im.className='phc';im.src='img/citi.webp';im.alt='ציטי';im.width=60;im.height=60;im.loading='lazy';h.insertBefore(im,h.firstChild)});
/* 404 */
function nf(){var id=(location.hash||'').slice(1);if(id&&!document.getElementById(id)){$$('.pg').forEach(function(p){p.hidden=p.id!=='pg-404'});document.title=$('#pg-404').dataset.t;scrollTo(0,0)}}
addEventListener('hashchange',nf);nf();
/* וידאו הירו */
var hv=$('.hv');if(hv){if(rm){hv.removeAttribute('autoplay');try{hv.pause()}catch(e){}}
 document.addEventListener('visibilitychange',function(){if(!rm){if(document.hidden)hv.pause();else hv.play().catch(function(){})}})}
/* פרלקסה קלה */
if(!rm){var ar=$('.arch');addEventListener('scroll',function(){if(ar&&scrollY<900)ar.style.transform='translateY('+(scrollY*.06)+'px)'},{passive:true})}
})();

/* ===== חבורה, שובל דיו, הטיה ===== */
(function(){
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var $$=function(q){return Array.prototype.slice.call(document.querySelectorAll(q))};
/* חבורה */
$$('.gc').forEach(function(b){b.addEventListener('click',function(){$$('.gc').forEach(function(x){x.classList.remove('on')});b.classList.add('on');b.querySelector('.gb').textContent=b.dataset.l;b.scrollIntoView({behavior:rm?'auto':'smooth',inline:'center',block:'nearest'})})});
/* הטיה תלת-ממדית עדינה */
if(!rm&&matchMedia('(hover:hover)').matches){$$('.gc,.pc').forEach(function(e){e.addEventListener('pointermove',function(ev){var r=e.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;e.style.setProperty('--ry',(x*10).toFixed(1)+'deg');e.style.setProperty('--rx',(-y*10).toFixed(1)+'deg');if(e.classList.contains('pc'))e.style.transform='perspective(700px) rotateX('+(-y*8).toFixed(1)+'deg) rotateY('+(x*8).toFixed(1)+'deg)'+(e.classList.contains('awake')?' translateY(-6px)':'')});e.addEventListener('pointerleave',function(){e.style.setProperty('--ry','0deg');e.style.setProperty('--rx','0deg');if(e.classList.contains('pc'))e.style.transform=''})})}
/* בועת ציטי מתחלפת */
var hb=document.querySelector('.hbub2');
if(false&&hb){var L=['יש לך מילה? אני אכתוב אותה.','בוא נדליק את השלט שלך.','כותרת טובה שווה לקוח.','אני עט קטן עם דיו זהובה.'],li=0;setInterval(function(){li=(li+1)%L.length;hb.style.opacity=0;setTimeout(function(){hb.textContent=L[li];hb.style.opacity=1},300)},4200);hb.style.transition='opacity .3s'}
/* שובל דיו זהובה */
if(!rm){var cv=document.createElement('canvas');cv.id='inktrail';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);var cx=cv.getContext('2d'),pts=[],W,H,dpr=Math.min(2,devicePixelRatio||1);
function rs(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}rs();addEventListener('resize',rs);
function add(x,y){pts.push({x:x,y:y,l:1,s:Math.random()<.12})}
addEventListener('pointermove',function(e){if(e.pointerType==='touch'&&e.buttons===0)return;add(e.clientX,e.clientY)},{passive:true});
addEventListener('touchmove',function(e){var t=e.touches[0];if(t)add(t.clientX,t.clientY)},{passive:true});
(function f(){cx.clearRect(0,0,W,H);for(var i=pts.length-1;i>=0;i--){var p=pts[i];p.l-=.025;if(p.l<=0){pts.splice(i,1);continue}}
 if(pts.length>1){cx.lineCap='round';cx.lineJoin='round';for(var k=1;k<pts.length;k++){var a=pts[k-1],b=pts[k];if(Math.hypot(a.x-b.x,a.y-b.y)>80)continue;cx.strokeStyle='rgba(255,200,70,'+(b.l*.8)+')';cx.lineWidth=1+b.l*3.5;cx.shadowColor='rgba(255,200,70,.9)';cx.shadowBlur=8*b.l;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
 cx.shadowBlur=0;pts.forEach(function(p){if(p.s){cx.fillStyle='rgba(255,236,160,'+p.l+')';cx.font=(8+p.l*8)+'px sans-serif';cx.fillText('\u2726',p.x+6,p.y-6*p.l)}});
 requestAnimationFrame(f)})()}
})();

/* קישורי שירותים לקטגוריה שלהם */
(function(){document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.sv[data-f]');if(!a)return;var f=a.getAttribute('data-f');setTimeout(function(){var t=document.querySelector('#services .tab[data-f="'+f+'"]');if(t)t.click();var s=document.getElementById('services');if(s)s.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})},450)})})();
/* ===== תנועה עדינה: סדר כניסה, התעוררות עוקבת, פרלקסה ===== */
(function(){
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;if(rm)return;
var $$=function(q){return Array.prototype.slice.call(document.querySelectorAll(q))};
/* השהיות מדורגות בתוך קבוצות */
['.sgrid','.gates','.pcards','.stats','.vrow','.sk3','.grid'].forEach(function(s){$$(s).forEach(function(g){Array.prototype.forEach.call(g.children,function(c,i){c.classList.add('rv');c.style.setProperty('--i',i);if(window.IntersectionObserver){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){c.classList.add('in');o.disconnect()}})},{threshold:.12});o.observe(c)}else c.classList.add('in')})})});
/* שלושת הכרטיסים מתעוררים בזה אחר זה */
var pc=$$('.pc'),box=document.querySelector('.pcards');
if(box&&pc.length&&window.IntersectionObserver){var vis=false,idx=0,t=null,touched=true;
 box.addEventListener('pointerdown',function(){touched=true});box.addEventListener('mouseenter',function(){touched=true});
 function step(){if(!vis||touched){return}pc.forEach(function(c,i){c.classList.toggle('awake',i===idx)});idx=(idx+1)%pc.length}
 new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!t){setTimeout(step,500);t=setInterval(step,2600)}if(!vis&&t){clearInterval(t);t=null}},{threshold:.35}).observe(box)}
/* פרלקסה עדינה לתמונת התפנית */
var tf=document.querySelector('.tw-fig img');
if(tf){var tick=false;addEventListener('scroll',function(){if(tick)return;tick=true;requestAnimationFrame(function(){var r=tf.getBoundingClientRect(),c=(r.top+r.height/2-innerHeight/2)/innerHeight;if(Math.abs(c)<1.2)tf.style.transform='translateY('+(c*-22).toFixed(1)+'px) scale(1.04)';tick=false})},{passive:true})}
})();

/* ===== הדמויות: סרט נע עם נורות ===== */
(function(){
var box=document.querySelector('.pcards');if(!box)return;
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var orig=Array.prototype.slice.call(box.querySelectorAll('.pc'));
var wrap=document.createElement('div');wrap.className='pstrip';box.parentNode.insertBefore(wrap,box);
var track=document.createElement('div');track.className='ptrack';wrap.appendChild(track);box.style.display='none';box.setAttribute('aria-hidden','true');
var bulb='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>';
var cards=[];
function mk(src,i,clone){var c=src.cloneNode(true);c.className='pc';c.dataset.i=i;
 var p=c.querySelector('.pimg');var b=document.createElement('span');b.className='bulb';b.innerHTML=bulb+'<em></em>';p.appendChild(b);
 c.setAttribute('role','button');c.setAttribute('aria-pressed','false');c.setAttribute('aria-label',(c.querySelector('h3')||{}).textContent+': להדליק או לכבות');
 if(clone){c.setAttribute('aria-hidden','true');c.tabIndex=-1}else c.tabIndex=0;
 return c}
for(var r=0;r<2;r++)orig.forEach(function(s,i){var c=mk(s,i,r===1);track.appendChild(c);cards.push(c)});
function set(i,on,stick){cards.forEach(function(c){if(+c.dataset.i!==i)return;c.classList.toggle('awake',on);if(stick!==undefined){if(stick)c.dataset.stick='1';else delete c.dataset.stick}c.setAttribute('aria-pressed',on?'true':'false');var e=c.querySelector('.bulb em');if(e)e.textContent=on?'אחרי':'לפני'})}
cards.forEach(function(c){var e=c.querySelector('.bulb em');if(e)e.textContent='לפני'});
function toggle(c){var i=+c.dataset.i,on=!c.classList.contains('awake');set(i,on,on);cards.forEach(function(x){if(+x.dataset.i===i){if(on)delete x.dataset.off;else x.dataset.off='1'}});pauseFor(450)}
var dragged=false;track.addEventListener('click',function(e){if(dragged){dragged=false;return}var c=e.target.closest('.pc');if(c)toggle(c)});
track.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('pc')){e.preventDefault();toggle(e.target)}});
var off=0,pausedUntil=0,drag=null,half=function(){return track.scrollWidth/2};
function pauseFor(ms){pausedUntil=performance.now()+ms}
function apply(){var h=half();if(h>0){off=((off%h)-h)%h;}track.style.transform='translate3d('+off+'px,0,0)'}
wrap.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button!==0)return;drag={x:e.clientX,off:off,moved:false,id:e.pointerId}});
addEventListener('pointermove',function(e){if(!drag||e.pointerId!==drag.id)return;var dx=e.clientX-drag.x;if(!drag.moved&&Math.abs(dx)>6){drag.moved=true;wrap.classList.add('grab');try{wrap.setPointerCapture(e.pointerId)}catch(_){}}if(drag.moved){off=drag.off+dx;apply();pausedUntil=performance.now()+1500}});
function endDrag(e){if(!drag||e.pointerId!==drag.id)return;if(drag.moved){dragged=true;setTimeout(function(){dragged=false},50);pausedUntil=performance.now()+900}drag=null;wrap.classList.remove('grab')}
addEventListener('pointerup',endDrag);addEventListener('pointercancel',endDrag);
wrap.addEventListener('wheel',function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();off-=e.deltaX;apply();pausedUntil=performance.now()+1200}},{passive:false});
var lastT=0;function loop(ts){requestAnimationFrame(loop);var dt=Math.min(50,ts-(lastT||ts));lastT=ts;if(rm||!vis||drag&&drag.moved||performance.now()<pausedUntil||document.hidden)return;off-=dt*.035;apply()}
requestAnimationFrame(loop);
/* נורה נדלקת כשהכרטיס עובר באמצע */
var vis=false;if(window.IntersectionObserver)new IntersectionObserver(function(es){vis=es[0].isIntersecting},{threshold:.2}).observe(wrap);else vis=true;
if(!rm)setInterval(function(){if(!vis)return;var r=wrap.getBoundingClientRect(),mid=r.left+r.width/2,on={};var best=null,bd=1e9,pad=r.width*.06;cards.forEach(function(c){var q=c.getBoundingClientRect();if(q.left>=r.left+pad&&q.right<=r.right-pad){var d=Math.abs(q.left+q.width/2-mid);if(d<bd){bd=d;best=c}}});if(best)on[best.dataset.i]=1;orig.forEach(function(s,i){var st=cards.some(function(c){return +c.dataset.i===i&&(c.dataset.stick||c.dataset.off)});if(st)return;var cur=cards.some(function(c){return +c.dataset.i===i&&c.classList.contains('awake')});if(!!on[i]!==cur)set(i,!!on[i])})},350);
else set(0,true,true);
})();

/* ===== וידאו הירו: שמע בלחיצה על הרמקול, לחיצה על הוידאו מובילה ליצירת קשר ===== */
(function(){
var v=document.querySelector('.hv'),arch=document.querySelector('.arch');if(!v||!arch)return;
var inn=arch.querySelector('.archin');
var b=document.createElement('button');b.type='button';b.className='hsnd';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label','הפעלת שמע');
var on='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',off='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>';
function paint(){var m=v.muted;b.innerHTML=(m?off:on);b.setAttribute('aria-pressed',m?'false':'true');b.setAttribute('aria-label',m?'הפעלת שמע':'כיבוי שמע')}
paint();
b.addEventListener('click',function(e){e.stopPropagation();v.muted=!v.muted;if(!v.muted){v.volume=1;v.play().catch(function(){})}paint()});
inn.appendChild(b);
function hush(){if(!v.muted){v.muted=true;paint()}}
if(window.IntersectionObserver)new IntersectionObserver(function(es){if(!es[0].isIntersecting)hush()},{threshold:.35}).observe(arch);
document.addEventListener('click',function(e){if(arch.contains(e.target))return;if(e.target.closest&&e.target.closest('a,button,[role=button],[role=link],summary'))hush()},true);
addEventListener('hashchange',hush);document.addEventListener('visibilitychange',function(){if(document.hidden)hush()});
var lastT=0;v.addEventListener('timeupdate',function(){var t=v.currentTime;if(t+1<lastT&&!v.muted){v.muted=true;paint()}lastT=t});
arch.setAttribute('role','link');arch.tabIndex=0;arch.setAttribute('aria-label','לחיצה על הסרטון מובילה ליצירת קשר');arch.style.cursor='pointer';
function go(){var a=document.createElement('a');a.href='#pg-contact';a.style.display='none';document.body.appendChild(a);a.click();a.remove()}
arch.addEventListener('click',function(e){if(e.target.closest('.hsnd'))return;go()});
arch.addEventListener('keydown',function(e){if(e.target===arch&&(e.key==='Enter'||e.key===' ')){e.preventDefault();go()}});
})();

/* ===== חיוג ומייל: בצד של תצוגה ממוסגרת הקישורים נחסמים, אז גם מעתיקים ומציגים הודעה ===== */
(function(){
var t=null;
function toast(msg){var e=document.getElementById('cpt');if(!e){e=document.createElement('div');e.id='cpt';e.setAttribute('role','status');e.setAttribute('aria-live','polite');document.body.appendChild(e)}e.textContent=msg;e.classList.add('on');clearTimeout(t);t=setTimeout(function(){e.classList.remove('on')},3200)}
function copy(s){try{if(navigator.clipboard&&navigator.clipboard.writeText){return navigator.clipboard.writeText(s).then(function(){return true},function(){return fb(s)})}}catch(_){}return Promise.resolve(fb(s))}
function fb(s){try{var x=document.createElement('textarea');x.value=s;x.setAttribute('readonly','');x.style.cssText='position:fixed;opacity:0;top:0';document.body.appendChild(x);x.select();var ok=document.execCommand('copy');x.remove();return ok}catch(_){return false}}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="tel:"],a[href^="mailto:"]');if(!a)return;var h=a.getAttribute('href'),tel=h.indexOf('tel:')===0,val=tel?'058-5671970':h.replace('mailto:','').split('?')[0];
 copy(val).then(function(ok){toast(ok?(tel?'מספר הטלפון הועתק: ':'כתובת המייל הועתקה: ')+val:(tel?'מספר הטלפון: ':'כתובת המייל: ')+val)})},true);
})();

/* ===== לוחות מבט: גרירה ידנית, גלגלת וחצים, בנוסף לתנועה האוטומטית ===== */
(function(){
var bd=document.getElementById('bd'),bt=document.getElementById('bt');if(!bd||!bt)return;
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
bt.style.animation='none';bt.style.willChange='transform';bd.style.touchAction='pan-y';bd.style.cursor='grab';
var pos=0,vel=0,drag=false,moved=false,sx=0,sp=0,lx=0,lt=0,resumeAt=0,hover=false,anim=null,last=performance.now();
function half(){return bt.scrollWidth/2}
function wrap(){var h=half();if(!h)return;while(pos>=h)pos-=h;while(pos<0)pos+=h}
function apply(){bt.style.transform='translateX('+pos.toFixed(1)+'px)'}
function hold(ms){resumeAt=performance.now()+(ms||2500)}
bd.addEventListener('mouseenter',function(){hover=true});bd.addEventListener('mouseleave',function(){hover=false});
bd.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button!==0)return;drag=true;moved=false;sx=e.clientX;sp=pos;lx=e.clientX;lt=performance.now();vel=0;anim=null});
window.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-sx;if(!moved&&Math.abs(dx)>6){moved=true;bd.style.cursor='grabbing';try{bd.setPointerCapture(e.pointerId)}catch(_){}}
 if(moved){pos=sp+dx;var n=performance.now();vel=(e.clientX-lx)/Math.max(1,n-lt)*1000;lx=e.clientX;lt=n;wrap();apply()}});
function end(){if(!drag)return;drag=false;bd.style.cursor='grab';if(moved){hold(2500);setTimeout(function(){moved=false},60)}}
window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);
bt.addEventListener('click',function(e){if(moved){e.stopPropagation();e.preventDefault()}},true);
bd.addEventListener('dragstart',function(e){e.preventDefault()});
bd.addEventListener('wheel',function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();pos-=e.deltaX;wrap();apply();hold(2500)}},{passive:false});
function step(dir){var f=bt.querySelector('.bf');var w=f?f.getBoundingClientRect().width+22:300;var from=pos,to=pos+dir*w,t0=performance.now(),D=420;hold(3500);
 anim=function(t){var p=Math.min(1,(t-t0)/D),e=1-Math.pow(1-p,3);pos=from+(to-from)*e;wrap();apply();if(p>=1)anim=null}}
var pb=document.getElementById('bprev'),nb=document.getElementById('bnext');
if(nb)nb.addEventListener('click',function(){step(1)});if(pb)pb.addEventListener('click',function(){step(-1)});
bd.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){step(1);e.preventDefault()}else if(e.key==='ArrowRight'){step(-1);e.preventDefault()}});
function loop(t){var dt=Math.min(64,t-last);last=t;
 if(anim)anim(t);
 else if(!drag&&Math.abs(vel)>8){pos+=vel*dt/1000;vel*=Math.pow(.0015,dt/1000);wrap();apply()}
 else if(!drag){vel=0;var paused=bd.classList.contains('pz')||hover||bd.matches(':focus-within')||t<resumeAt||document.hidden;
  if(!paused){pos+=half()/90*dt/1000;wrap();apply()}}
 requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();

/* ===== סרטוני העבודות: סרט נע, גרירה וחצים ===== */
(function(){
var g=document.getElementById('vstrip');if(!g)return;
var vs=g.querySelectorAll('video');
Array.prototype.forEach.call(vs,function(v){v.addEventListener('play',function(){Array.prototype.forEach.call(vs,function(o){if(o!==v)o.pause()})})});
function stepW(){var c=g.querySelector('.vc');return c?c.getBoundingClientRect().width+18:320}
function go(d){g.scrollBy({left:d*stepW(),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
var nb=document.getElementById('vnext'),pb=document.getElementById('vprev');
/* ב-RTL התקדמות לסרטון הבא היא גלילה שלילית */
if(nb)nb.addEventListener('click',function(){go(-1)});if(pb)pb.addEventListener('click',function(){go(1)});
g.addEventListener('keydown',function(e){if(e.target!==g)return;if(e.key==='ArrowLeft'){go(-1);e.preventDefault()}else if(e.key==='ArrowRight'){go(1);e.preventDefault()}});
var down=false,sx=0,sl=0,moved=false;
g.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button!==0)return;if(e.target.closest('video,button,a'))return;down=true;moved=false;sx=e.clientX;sl=g.scrollLeft});
window.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;if(!moved&&Math.abs(dx)>5){moved=true;g.classList.add('dr')}if(moved)g.scrollLeft=sl-dx});
function end(){if(!down)return;down=false;g.classList.remove('dr')}
window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);
})();

/* ===== סרטוני העבודות: תנועה אוטומטית איטית ===== */
(function(){
var g=document.getElementById('vstrip');if(!g)return;
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var p=g.scrollLeft,dir=-1,hover=false,vis=true,resumeAt=0,last=performance.now();
function hold(ms){resumeAt=performance.now()+(ms||4000)}
g.addEventListener('mouseenter',function(){hover=true});g.addEventListener('mouseleave',function(){hover=false});
['pointerdown','wheel','touchstart','keydown'].forEach(function(ev){g.addEventListener(ev,function(){hold(4000)},{passive:true})});
['vprev','vnext'].forEach(function(id){var b=document.getElementById(id);if(b)b.addEventListener('click',function(){hold(4500)})});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting},{threshold:.2}).observe(g);
function playing(){var v=g.querySelectorAll('video');for(var i=0;i<v.length;i++)if(!v[i].paused&&!v[i].ended)return true;return false}
function loop(t){var dt=Math.min(64,t-last);last=t;
 var stop=hover||!vis||document.hidden||t<resumeAt||playing()||g.matches(':focus-within')||g.classList.contains('dr');
 if(stop){p=g.scrollLeft}
 else{var max=g.scrollWidth-g.clientWidth;if(max>4){p+=dir*38*dt/1000;if(p<=-max){p=-max;dir=1}else if(p>=0){p=0;dir=-1}g.scrollLeft=p}}
 requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();

/* ===== הסרטונים נעצרים כשיוצאים מהמסך או מהדף ===== */
(function(){
if(!('IntersectionObserver' in window))return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting&&!e.target.paused)e.target.pause()})},{threshold:.15});
Array.prototype.forEach.call(document.querySelectorAll('video'),function(v){if(!v.classList.contains('hv'))io.observe(v)});
document.addEventListener('visibilitychange',function(){if(document.hidden)Array.prototype.forEach.call(document.querySelectorAll('video'),function(v){if(!v.classList.contains('hv')&&!v.paused)v.pause()})});
})();

/* לחיצה על קישור הקבוצה בצ׳אט: מעתיקים הודעה מוכנה לבקשת המלצה */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="https://chat.whatsapp.com/CIRntwdvGCIK522TJScUFO"]');if(!a||a.closest('.nm-box'))return;
 var m='עסקי פלוס מינוס שלום רב,\nאשמח להמלצה על '+(window.PM_NEED||'...')+'.\nתודה מראש 🙏';
 try{navigator.clipboard.writeText(m).then(function(){var t=document.createElement('div');t.textContent='ההודעה הועתקה. בקבוצה: לחיצה ארוכה, הדבקה ושליחה';t.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#17123F;color:#FFD24A;padding:10px 16px;border-radius:12px;font:600 14px Heebo,sans-serif;z-index:99999;box-shadow:0 6px 18px rgba(0,0,0,.25);max-width:90vw;text-align:center';document.body.appendChild(t);setTimeout(function(){t.remove()},3500)})}catch(x){}});
