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
  var pr=document.createElement('button');pr.className='mini sl-prod';pr.type='button';pr.textContent='👀 על המוצרים';pr.title='ראו את הסלוגן על מוצרי מיתוג';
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
if($('#cpm'))$('#cpm').onclick=function(){cp('y0504590062@gmail.com')};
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
var DEF=['מי זה יוסי?','מה הוא עושה?','איפה הוא עבד?','כישורים','סלוגן לעסק שלי','יצירת קשר'];
var clog=$('#chatlog'),cqs=$('#chatq'),lastSl='',lastName='',st=null,chain=Promise.resolve(),cg=0;
var LINKS=[{l:'שלח הודעה בוואטסאפ',h:'https://wa.me/972585671970?text=%D7%A9%D7%9C%D7%95%D7%9D%20%D7%99%D7%95%D7%A1%D7%99%2C%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%9E%D7%94%D7%90%D7%AA%D7%A8%20%D7%A9%D7%9C%D7%9A%20%D7%91%D7%A7%D7%A9%D7%A8%20%D7%9C'},{l:'חיוג: 058-5671970',h:'tel:0585671970'},{l:'שלח מייל',h:'mailto:y0504590062@gmail.com?subject=%D7%A4%D7%A0%D7%99%D7%99%D7%94%20%D7%9E%D7%94%D7%90%D7%AA%D7%A8&body=%D7%A9%D7%9C%D7%95%D7%9D%20%D7%99%D7%95%D7%A1%D7%99%2C%0A%D7%A8%D7%90%D7%99%D7%AA%D7%99%20%D7%90%D7%AA%20%D7%94%D7%90%D7%AA%D7%A8%20%D7%A9%D7%9C%D7%9A%20%D7%95%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A9%D7%9E%D7%95%D7%A2%20%D7%A2%D7%95%D7%93%20%D7%A2%D7%9C%20%D7%A9%D7%99%D7%A8%D7%95%D7%AA%D7%99%20%D7%94%D7%9B%D7%AA%D7%99%D7%91%D7%94%20%D7%95%D7%94%D7%AA%D7%95%D7%9B%D7%9F.%0A%D7%A9%D7%9E%D7%99%3A%20%0A%D7%94%D7%A2%D7%A1%D7%A7%3A%20%0A%D7%91%D7%9E%D7%94%20%D7%90%D7%A4%D7%A9%D7%A8%20%D7%9C%D7%A2%D7%96%D7%95%D7%A8%3A%20%0A'}];
function norm(s){return s.toLowerCase().replace(/[\u0591-\u05C7]/g,'').replace(/[״"׳'.,!?;:()\-]/g,' ').replace(/\s+/g,' ').trim()}
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
function bub(who,msg){
 var d=document.createElement('div'),t=document.createElement('div');
 d.className='cbub '+who;t.className='ctx';t.textContent=typeof msg==='string'?msg:msg.t;d.appendChild(t);
 if(msg.links){var l=document.createElement('div');l.className='clinks';
  msg.links.forEach(function(k){var a=document.createElement('a');a.className='clink';a.href=k.h;a.textContent=k.l;if(/^https/.test(k.h)){a.rel='noopener'}l.appendChild(a)});d.appendChild(l)}
 if(who==='bot'&&window.speechSynthesis){var sp=document.createElement('button');sp.type='button';sp.className='cspk';sp.setAttribute('aria-label','הקרא את התשובה');sp.title='הקרא';sp.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z M16 9a4 4 0 010 6 M18.5 6.5a8 8 0 010 11"/></svg>';sp.onclick=function(){if(window.__citiRead)window.__citiRead(t.textContent,sp)};d.appendChild(sp)}
 clog.appendChild(d);clog.scrollTop=clog.scrollHeight;if(who==='bot'&&window.__citiSpeak)window.__citiSpeak(t.textContent)}
function typing(on){
 var e=document.getElementById('chtyp');
 if(on&&!e){e=document.createElement('div');e.id='chtyp';e.className='cbub bot';e.setAttribute('aria-hidden','true');e.innerHTML='<div class="cdots"><i></i><i></i><i></i></div>';clog.appendChild(e)}
 else if(!on&&e)e.remove();
 clog.scrollTop=clog.scrollHeight}
function setQ(arr){
 cqs.innerHTML='';
 arr.forEach(function(t){var b=document.createElement('button');b.type='button';b.className='cqr';b.textContent=t;b.onclick=function(){ask(t)};cqs.appendChild(b)})}
function say(msgs,chips){
 var g=cg;
 chain=chain.then(function(){
  if(g!==cg)return;setQ([]);
  return msgs.reduce(function(p,m){
   return p.then(function(){if(g!==cg)return;typing(true);return wait(rm?0:450+Math.min(800,(m.t||m).length*7))})
    .then(function(){if(g!==cg)return;typing(false);bub('bot',m)})},Promise.resolve())
 }).then(function(){if(g===cg)setQ(chips||DEF)})}
function ask(text){if(window.__citiHush)window.__citiHush();bub('user',text);reply(text)}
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
  chain=chain.then(function(){if(lastName&&window.BrandKit)BrandKit.fromSlogan(lastName,detect(lastName),lastSl);if($('#biz'))$('#biz').value=lastName;goTo('brandcat');window.closeChat&&window.closeChat()})}},
 {re:/טופס/,f:function(){
  say(['מעביר אתכם לטופס יצירת הקשר. ההודעה שתמלאו תיפתח בוואטסאפ או במייל, מוכנה לשליחה.'],DEF);
  chain=chain.then(function(){goTo('contact');window.closeChat&&window.closeChat()})}},
 {re:/קשר|טלפון|טלפן|התקשר|מייל|אימייל|דוא|וואטסאפ|ווטסאפ|וואצאפ|פרטי|לפנות/,m:[{t:'אפשר ליצור קשר עם יוסי כך:\n• טלפון: 058-5671970\n• מייל: y0504590062@gmail.com',links:LINKS}],c:['לטופס יצירת קשר','מה הוא עושה?','איפה הוא עבד?']},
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
 {re:/מה (הוא )?(עושה|מציע|כותב)|שירותים|תחום|במה (הוא )?(עוזר|מתמחה)|פעילות|מה אפשר|התמחות/,m:['יוסי כותב ומנהל תוכן במגוון תחומים:\n• סלוגנים וכותרות\n• תוכן שיווקי\n• תוכן לרדיו ולשידור\n• כתיבה ועריכה לעיתונות\n• הקמת מועדוני הטבות ושיווק מיזמים'],c:['סלוגן לעסק שלי','איפה הוא עבד?','כישורים','יצירת קשר']},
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
 var best=null,bs=0;
 for(i=0;i<KB.length;i++){var m=q.match(new RegExp(KB[i].k.source,'g'));var sc=m?m.length:0;if(sc>bs){bs=sc;best=KB[i]}}
 if(best&&!/^(תן|תכתוב|תכין)/.test(q)){say([best.a],['סלוגן לעסק שלי','איך כותבים כותרת?','איך מתמחרים?','יצירת קשר']);return true}
 return false}
function creative(raw,q){
 var t=topicOf(q);
 if(!t||t.length<3){return say(['לא הצלחתי לתפוס את הנושא. אפשר לנסח שוב במשפט אחד? למשל "איך כותבים כותרת", "איך מתמחרים", או "סלוגן לחנות פרחים".'],DEF)}
 var a=ANG.slice().sort(function(){return Math.random()-.5}).slice(0,3).map(function(f){return f(t)});
 say(['זו שאלה שיוצאת מעט מתחום המומחיות שלי, ולכן לא אמציא עובדות. אבל אפשר להסתכל על "'+t+'" כמו קופירייטר, ולמצוא זווית חדשה:',a.join('\n'),'רוצים שנהפוך את זה לסלוגן או לכותרת? כתבו "סלוגן ל'+t+'".'],['סלוגן ל'+t,'איך כותבים כותרת?','מה הוא עושה?','יצירת קשר'])}

function reply(raw){
 var q=norm(raw);
 if(st==='slogan'&&NOTNAME.indexOf(raw.trim())>=0&&raw.trim()!=='סלוגן לעסק שלי')st=null;
 if(st==='slogan'){st=null;
  if(/^(לא|ביטול|עזוב)/.test(q))return say(['בסדר. אפשר לשאול אותי כל דבר אחר על יוסי.'],DEF);
  return slog(raw.trim())}
 if((/^(מה|איך|למה|האם|איזה|כמה|מהו|מהי|מי)( |$)/.test(q)||!/(סלוגן (ל|עבור)|עוד רעיונות|עוד סלוגן|(תן|תכתוב|תכין|תציע).{0,20}סלוגן)/.test(q))&&general(raw,q))return;
 for(var i=0;i<IN.length;i++){
  if(IN[i].re.test(q)){var it=IN[i];if(it.f)return it.f(raw,q);return say(it.m,it.c)}}
 creative(raw,q)}
function resetChat(){
 cg++;chain=Promise.resolve();st=null;lastName='';clog.innerHTML='';typing(false);setQ([]);
 say(['שלום. אני העוזר הדיגיטלי של יוסי ציטרון. אפשר לשאול אותי מי הוא, מה הוא עושה, איפה עבד ואיך יוצרים איתו קשר.','בחרו שאלה למטה או כתבו משלכם.'],DEF)}
$('#chatform').onsubmit=function(e){e.preventDefault();var inp=$('#chatin'),v=inp.value.trim();if(!v)return;inp.value='';ask(v.slice(0,200))};
$('#chatreset').onclick=resetChat;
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
 function speak(t){if(!voice||!tts||!t)return;var u=new SpeechSynthesisUtterance(t.replace(/[•\n]+/g,'. '));u.lang='he-IL';if(hv)u.voice=hv;u.rate=1.02;tts.speak(u)}
 window.__citiSpeak=speak;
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
  rec.onerror=function(e){ui(false);if(e.error==='not-allowed'||e.error==='service-not-allowed')bub('bot','כדי לשאול בקול צריך לאשר גישה למיקרופון בדפדפן 🎙️');else if(e.error==='no-speech')bub('bot','לא שמעתי כלום. נסו שוב 🙂')};
  rec.onend=function(){ui(false);var t=(heard||'').trim();if(t){inp.value='';voice=true;ask(t.slice(0,200))}};
  try{rec.start();ui(true)}catch(e){ui(false)}
 };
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
function updMsg(){var t=msgText();$('#wa').href='https://wa.me/972585671970?text='+encodeURIComponent(t);$('#ml').href='mailto:y0504590062@gmail.com?subject='+encodeURIComponent('פנייה מהאתר: '+$('#t').value)+'&body='+encodeURIComponent(t)}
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
