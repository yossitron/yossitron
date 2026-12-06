/* ===== שלושה משחקים: זיכרון, מצא את ההבדלים, בונים עסק ===== */
(function(){
var WA='https://wa.me/972585671970?text=';
function $(s,r){return (r||document).querySelector(s)}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ld(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function mmss(s){s=Math.max(0,s|0);return (s/60|0)+':'+('0'+s%60).slice(-2)}
/* טיימרים עם דור: טיימר ממשחק קודם לא פועל אחרי משחק חוזר */
function Gen(){var g={n:0,iv:[]};g.later=function(f,ms){var n=g.n;return setTimeout(function(){if(n===g.n)f()},ms)};
 g.every=function(f,ms){var n=g.n,id=setInterval(function(){if(n===g.n)f();else clearInterval(id)},ms);g.iv.push(id)};
 g.next=function(){g.n++;g.iv.forEach(clearInterval);g.iv=[]};return g}
function bar(stats){return '<div class="p3-top"><p class="p3-st">'+stats+'</p><span class="p3-tb"><button class="btn p3-rs" type="button" title="משחק חוזר, אותן הגדרות">🔁<span class="p3-tx"> שוב</span></button><button class="btn p3-set" type="button" title="שינוי הגדרות">⚙️<span class="p3-tx"> הגדרות</span></button></span></div>'}
function endBtns(msg){return '<div class="p3-btns"><button class="btn p3-again p3-rs" type="button">🔁 שוב</button><button class="btn p3-set" type="button">⚙️ שינוי הגדרות</button><a class="btn p3-wa" href="'+WA+encodeURIComponent(msg)+'" rel="noopener">לדבר עם יוסי בוואטסאפ</a></div>'}
function wire(root,again,setup){[].forEach.call(root.querySelectorAll('.p3-rs'),function(b){b.onclick=again});[].forEach.call(root.querySelectorAll('.p3-set'),function(b){b.onclick=setup})}
function opts(name,list,cur){return '<div class="p3-opts" data-k="'+name+'">'+list.map(function(o){return '<button type="button" class="p3-opt'+(o[0]===cur?' on':'')+'" data-v="'+o[0]+'"><b>'+o[1]+'</b>'+(o[2]?'<small>'+o[2]+'</small>':'')+'</button>'}).join('')+'</div>'}
function pickable(root,cfg){[].forEach.call(root.querySelectorAll('.p3-opts'),function(g){g.addEventListener('click',function(e){var b=e.target.closest('.p3-opt');if(!b)return;[].forEach.call(g.children,function(x){x.classList.toggle('on',x===b)});cfg[g.dataset.k]=b.dataset.v})})}
/* כל מסך משחק בגובה המסך הנראה, בלי גלילה: --p3h = חלון פחות הסרגל העליון והתחתון */
function fitH(){var h=document.querySelector('header.top'),t=document.querySelector('.tabbar'),tb=t&&getComputedStyle(t).display!=='none'?t.offsetHeight:0;
 document.documentElement.style.setProperty('--p3h',Math.max(400,innerHeight-(h?h.offsetHeight:0)-tb-14)+'px')}
fitH();addEventListener('resize',fitH);
function toTop(r){if(!r.offsetParent)return;var h=document.querySelector('header.top'),y=r.getBoundingClientRect().top+scrollY-(h?h.offsetHeight:0)-6;if(Math.abs(scrollY-y)>4)scrollTo(0,Math.max(0,y))}
['mem','bld','dif'].forEach(function(id){var r=document.getElementById(id);if(r&&window.MutationObserver)new MutationObserver(function(){fitH();toTop(r)}).observe(r,{childList:true})});
function topAll(){fitH();['mem','bld','dif'].forEach(function(id){var r=document.getElementById(id);if(r)toTop(r)})}
addEventListener('hashchange',function(){setTimeout(topAll,80)});addEventListener('load',function(){setTimeout(topAll,120)});
function stars(n){return '<span class="p3-stars">'+'★★★'.slice(0,n)+'<i>'+'★★★'.slice(n)+'</i></span>'}

/* ================= 1. משחק זיכרון: בעיה ופתרון ================= */
(function(){
var root=document.getElementById('mem');if(!root)return;
var PAIRS=[
 ['לקוחות לא זוכרים את שם העסק','שם קצר וקל לזכור','שם שקל להגיד, קל גם להמליץ עליו.'],
 ['המתחרה זול יותר','להראות מה מקבלים רק אצלך','כשהלקוח מבין מה מיוחד אצלך, המחיר פחות חשוב.'],
 ['לקוחות קנו פעם אחת ולא חזרו','הודעה אישית שבוע אחרי הקנייה','"איך היה?" מחזיר לקוחות יותר מכל מבצע.'],
 ['הרבה עוקבים, מעט פניות','בסוף כל פוסט: "שלחו לנו וואטסאפ"','כשכתוב בדיוק מה לעשות, יותר אנשים עושים את זה.'],
 ['לא מוצאים את העסק בגוגל','פרופיל עסק חינמי בגוגל','מופיע בחיפוש ובמפות, עם ביקורות, ובלי לשלם.'],
 ['שואלים כל פעם אותן שאלות','עמוד שאלות ותשובות באתר','עונים פעם אחת, וחוסכים שעות.'],
 ['ביקורת שלילית ברשת','תגובה מהירה ואדיבה','הלקוחות הבאים קוראים גם את התגובה שלך.'],
 ['המודעה עמוסה, אף אחד לא קורא','כותרת קצרה ותמונה אחת','מודעה שמנסה להגיד הכול לא אומרת כלום.'],
 ['לא יודעים כמה זה עולה','מחיר התחלתי גלוי באתר','כשיודעים בערך כמה זה עולה, פחות חוששים לפנות.'],
 ['אין אמון בעסק חדש','המלצות של לקוחות אמיתיים','לקוח מרוצה משכנע יותר ממך.'],
 ['לקוחות מבטלים תור ברגע האחרון','תזכורת בוואטסאפ יום לפני','תזכורת קצרה מורידה ביטולים ושכחות.'],
 ['בעונה חלשה אין קונים','מבצע ללקוחות קיימים','הכי קל למכור למי שכבר קנה.'],
 ['העסק נראה חובבני','לוגו, צבעים וגופן קבועים','כשהכול נראה אותו דבר בכל מקום, העסק נראה מקצועי.'],
 ['מוכרים רק למי שעובר ליד החנות','חנות אונליין ומשלוחים','הלקוחות כבר בטלפון. תהיו שם.'],
 ['לקוחות נוטשים באמצע ההזמנה באתר','הזמנה קצרה בשלב אחד','כל שדה מיותר מאבד לקוחות.'],
 ['אף אחד לא צופה בסרטונים','פתיחה חזקה ב־3 השניות הראשונות','אם הפתיחה משעממת, גוללים הלאה.'],
 ['פניות בלי מענה, בלילה ובעומס','מענה אוטומטי AI','בוט חכם עונה מיד בוואטסאפ, גם בלילה, ואתה מטפל רק במה שחשוב.']
];
var LV=[['e','מתחילים','6 זוגות, הצצה בהתחלה. בלי הגבלות'],['m','בינוני','8 זוגות, 3 טעויות, 3 רמזים'],['h','מתקדמים','10 זוגות, 3 טעויות, 3 רמזים, 2 דקות'],['c','בחירה ידנית','בוחרים הכול לבד']];
/* p זוגות, l טעויות (0 = בלי הגבלה), h רמזים (-1 = בלי הגבלה), t שניות (0 = בלי שעון), v הצצה */
var PR={e:{p:6,l:0,h:-1,t:0,v:1},m:{p:8,l:3,h:3,t:0,v:0},h:{p:10,l:3,h:3,t:120,v:0}};
var CP=[['6','6 זוגות'],['8','8 זוגות'],['10','10 זוגות']],CL=[['0','בלי הגבלה'],['5','5 טעויות'],['3','3 טעויות'],['1','טעות אחת']],
 CH=[['-1','בלי הגבלה'],['3','3 רמזים'],['1','רמז אחד'],['0','בלי רמזים']],CT=[['0','בלי שעון'],['180','3 דקות'],['120','2 דקות'],['60','דקה']];
var cfg=ld('mem-cfg',{});if(!/^[emhc]$/.test(cfg.lv))cfg.lv='e';['cp','cl','ch','ct'].forEach(function(k,i){if(cfg[k]==null)cfg[k]=['8','3','3','0'][i]});
var G=Gen(),st;
function rules(){return cfg.lv==='c'?{p:+cfg.cp,l:+cfg.cl,h:+cfg.ch,t:+cfg.ct,v:0}:PR[cfg.lv]}
function setup(){G.next();
 root.innerHTML='<div class="p3-card p3-setup"><img class="p3-hero mem-hero" src="img/citi/g-mem.webp" alt=""><h3>משחק זיכרון: בעיה ופתרון</h3><p class="p3-lead">הופכים שני קלפים. בעיה והפתרון שלה הם זוג.</p>'+opts('lv',LV,cfg.lv)+'<p class="mem-rule">טעות = לפספס קלף שכבר ראיתם.</p><button class="btn p3-go" type="button">'+(cfg.lv==='c'?'הבא ←':'מתחילים ←')+'</button></div>';
 pickable(root,cfg);var go=$('.p3-go',root);$('.p3-opts',root).addEventListener('click',function(){go.textContent=cfg.lv==='c'?'הבא ←':'מתחילים ←'});
 go.onclick=function(){sv('mem-cfg',cfg);if(cfg.lv==='c')custom();else start()}}
function custom(){G.next();
 root.innerHTML='<div class="p3-card p3-setup mem-cus"><h3>בחירה ידנית</h3><h4>כמה זוגות?</h4>'+opts('cp',CP,cfg.cp)+'<h4>טעויות</h4>'+opts('cl',CL,cfg.cl)+'<h4>רמזים</h4>'+opts('ch',CH,cfg.ch)+'<h4>זמן</h4>'+opts('ct',CT,cfg.ct)+
  '<div class="bld-wn"><button class="btn bld-bk" type="button">→ חזרה</button><button class="btn p3-go" type="button">מתחילים ←</button></div></div>';
 pickable(root,cfg);$('.bld-bk',root).onclick=setup;$('.p3-go',root).onclick=function(){sv('mem-cfg',cfg);start()}}
function hearts(){var R=st.R;return R.l?'<b id="mem-lv" class="mem-lv">'+'❤'.repeat(Math.max(0,R.l-st.miss))+'<i>'+'❤'.repeat(Math.min(R.l,st.miss))+'</i></b>':''}
function start(){G.next();
 var R=rules(),n=R.p,ps=shuf(PAIRS.map(function(p,i){return i})).slice(0,n),cards=[];
 ps.forEach(function(i){cards.push({i:i,k:'p'},{i:i,k:'s'})});cards=shuf(cards);
 st={cards:cards,open:[],done:0,moves:0,t:0,lock:false,n:n,R:R,h:R.h,miss:0,seen:{},over:false};
 root.innerHTML=bar('זוגות <b id="mem-dn">0</b>/'+n+(R.l?' · '+hearts():' · מהלכים <b id="mem-mv">0</b>')+' · <b id="mem-t">'+mmss(R.t||0)+'</b>')+
  '<div class="mem-grid mem-'+(n>8?'h':n>6?'m':'e')+'">'+cards.map(function(c,j){var p=PAIRS[c.i];
   return '<button type="button" class="mem-c" data-j="'+j+'" aria-label="קלף סגור"><span class="mem-in"><span class="mem-f mem-back"><img src="img/citi-badge-hq.webp" alt="" loading="lazy"></span><span class="mem-f mem-face '+(c.k==='p'?'mem-p':'mem-s')+'"><small>'+(c.k==='p'?'בעיה':'פתרון')+'</small>'+esc(c.k==='p'?p[0]:p[1])+'</span></span></button>'}).join('')+
  '</div><div class="mem-act">'+(R.h?'<button class="btn mem-hint" type="button" title="כל הקלפים נהפכים לרגע">💡 רמז <b id="mem-h">'+(R.h<0?'∞':R.h)+'</b></button>':'')+'</div><p class="mem-tip" id="mem-tip" aria-live="polite">&nbsp;</p>';
 wire(root,start,setup);
 var grid=$('.mem-grid',root);grid.onclick=function(e){var b=e.target.closest('.mem-c');if(b)flip(b)};var hb=$('.mem-hint',root);if(hb)hb.onclick=hint;
 if(R.v){st.lock=true;seeAll();[].forEach.call(grid.children,function(b){b.classList.add('up')});G.later(function(){[].forEach.call(grid.children,function(b){b.classList.remove('up')});st.lock=false},1800)}
 G.every(function(){if(st.over)return;st.t++;var t=$('#mem-t');if(!t)return;
  if(R.t){var left=R.t-st.t;t.textContent=mmss(left);t.classList.toggle('mem-low',left<=15);if(left<=0)lose('time')}else t.textContent=mmss(st.t)},1000)}
function seeAll(){st.cards.forEach(function(c,j){st.seen[j]=1})}
function hint(){var hb=$('.mem-hint',root);if(st.lock||st.over||st.h===0||st.done===st.n)return;if(st.h>0)st.h--;$('#mem-h').textContent=st.h<0?'∞':st.h;hb.disabled=true;st.lock=true;
 var grid=$('.mem-grid',root),shut=[].filter.call(grid.children,function(b){return !b.classList.contains('up')});
 shut.forEach(function(b){b.classList.add('up');st.seen[+b.dataset.j]=1});
 G.later(function(){shut.forEach(function(b){b.classList.remove('up')});st.lock=false;hb.disabled=st.h===0},1500)}
function partner(j){var c=st.cards[j];for(var k=0;k<st.cards.length;k++)if(k!==j&&st.cards[k].i===c.i)return k}
function flip(b){if(st.lock||st.over||b.classList.contains('up'))return;var j=+b.dataset.j,c=st.cards[j];
 b.classList.add('up');b.setAttribute('aria-label',(c.k==='p'?'בעיה: ':'פתרון: ')+(c.k==='p'?PAIRS[c.i][0]:PAIRS[c.i][1]));st.open.push(b);
 if(st.open.length<2)return;
 st.moves++;var mv=$('#mem-mv');if(mv)mv.textContent=st.moves;var a=st.open[0],z=st.open[1],ja=+a.dataset.j,jz=+z.dataset.j,ca=st.cards[ja],cz=st.cards[jz];st.open=[];
 if(ca.i===cz.i){a.classList.add('ok');z.classList.add('ok');st.done++;$('#mem-dn').textContent=st.done;
  var tip=$('#mem-tip');tip.innerHTML='<b>✓</b> '+esc(PAIRS[ca.i][2]);tip.classList.remove('pop');void tip.offsetWidth;tip.classList.add('pop');
  if(st.done===st.n){st.over=true;G.later(end,900)}}
 else{var known=st.seen[partner(ja)]||st.seen[jz];st.lock=true;a.classList.add('no');z.classList.add('no');
  if(known){st.miss++;var tp=$('#mem-tip');tp.innerHTML='<b class="mem-x">✗</b> את '+(st.seen[partner(ja)]?'הקלף המתאים':'הקלף הזה')+' כבר ראיתם.'+(st.R.l?' נשארו '+Math.max(0,st.R.l-st.miss):'');tp.classList.remove('pop');void tp.offsetWidth;tp.classList.add('pop');var lv=$('#mem-lv');if(lv)lv.outerHTML=hearts()}
  st.seen[ja]=1;st.seen[jz]=1;
  G.later(function(){a.classList.remove('up','no');z.classList.remove('up','no');a.setAttribute('aria-label','קלף סגור');z.setAttribute('aria-label','קלף סגור');st.lock=false;
   if(st.R.l&&st.miss>=st.R.l)lose('miss')},950)}}
function lose(why){if(st.over&&why!=='miss')return;st.over=true;G.next();
 root.innerHTML='<div class="p3-card p3-end"><img class="p3-hero" src="img/citi-oops.webp" alt=""><h3>'+(why==='time'?'נגמר הזמן':'נגמרו הטעויות')+'</h3><p>נמצאו <b>'+st.done+'</b> מתוך '+st.n+' זוגות · '+mmss(st.t)+'</p><p class="p3-rec">כמעט! עוד ניסיון ואתם שם.</p>'+
  endBtns('שלום יוסי, שיחקתי במשחק הזיכרון באתר ויש לי בעיה בעסק שצריכה פתרון')+'</div>';
 wire(root,start,setup)}
function end(){var n=st.n,m=st.moves,s=st.R.l?(st.miss===0?3:st.miss<st.R.l-1?2:1):(m<=n*1.5?3:m<=n*2.2?2:1),key=cfg.lv==='c'?'c'+st.R.p:cfg.lv,k='mem-best-'+key,b=ld(k,0),rec=!b||m<b;if(rec)sv(k,m);G.next();
 root.innerHTML='<div class="p3-card p3-end"><img class="p3-hero" src="img/'+(s>1?'citi-yay':'citi-oops')+'.webp" alt=""><h3>כל הזוגות נמצאו!</h3>'+stars(s)+'<p><b>'+m+'</b> מהלכים · '+(st.R.l?st.miss+' טעויות · ':'')+mmss(st.t)+'</p><p class="p3-rec">'+(rec?'שיא חדש!':'השיא שלך: '+b+' מהלכים')+'</p>'+
  '<p class="p3-biz">מזהים בעיה כזו בעסק שלך? יוסי עוזר למצוא את הפתרון.</p>'+endBtns('שלום יוסי, שיחקתי במשחק הזיכרון באתר ויש לי בעיה בעסק שצריכה פתרון')+'</div>';
 wire(root,start,setup)}
setup();
})();

/* ================= 2. מצא את ההבדלים: עסק טוב מול עסק גרוע ================= */
(function(){
var root=document.getElementById('dif');if(!root)return;
/* שורה: k סוג, g טוב, b גרוע (חסר = זהה), s סגנון השורה הגרועה, w למה */
var SC=[
 {t:'מודעה בפייסבוק: מספרה',rows:[
  {k:'name',g:'מספרת ליאור',b:'*** מספרת ליאור בע״מ ***',s:'shout',w:'כוכביות וצעקות מורידות אמינות.'},
  {k:'head',g:'תספורת שמחזיקה שבועיים',b:'הנך מוזמן לבוא ולהתרשם משירותינו המגוונים',s:'old',w:'שפה מיושנת. מדברים כמו בן אדם, ומבטיחים משהו.'},
  {k:'img',g:'✂️'},
  {k:'body',g:'תור תוך 24 שעות. בלי לחכות.',b:'תספורות, צבע, פן, החלקות, תוספות, גבות, שעווה, טיפולי פנים, מניקור, פדיקור ועוד ועוד ועוד',s:'crowd',w:'ריבוי פרטים. מבטיחים דבר אחד, ברור.'},
  {k:'foot',g:'תספורת גברים 60 ₪'},
  {k:'cta',g:'לקביעת תור בוואטסאפ ←',b:'לפרטים נוספים ניתן לפנות בשעות הפעילות',s:'gray',w:'אין קריאה לפעולה. הלקוח לא יודע מה לעשות עכשיו.'},
  {k:'foot',g:'050-1234567',b:'טל׳ 02-6543210 · פקס 02-6543211',s:'old',w:'פקס? זה משדר עסק משנות ה־90.'}]},
 {t:'כרטיס ביקור: חשמלאי',rows:[
  {k:'img',g:'⚡',b:'⚡💡🔌🔧🏠✨👍',s:'clip',w:'קליפ־ארט עמוס. סמל אחד נקי מספיק.'},
  {k:'name',g:'אבי חשמל'},
  {k:'head',g:'חשמלאי מוסמך · ירושלים',b:'חשמל, אינסטלציה, מיזוג, צבע, הובלות, גינון',s:'crowd',w:'מי שעושה הכול נראה כמו אף אחד. מומחה מקבל יותר.'},
  {k:'body',g:'מגיע היום. משאיר נקי.',b:'שירות אמין, מקצועי ואדיב',s:'old',w:'כולם כותבים "אמין ומקצועי". הבטחה מוחשית נזכרת.'},
  {k:'foot',g:'050-1234567'},
  {k:'foot',g:'avi@avi-hashmal.co.il',b:'avi_the_best_1975@mail.com',s:'gray',w:'מייל עם כינוי ושנה לא נראה מקצועי.'}]},
 {t:'דף הבית: מאפייה',rows:[
  {k:'foot',g:'בית · מוצרים · הזמנה',b:'דף הבית | אודותינו | חזון | צוות | גלריה | מאמרים | קישורים | צור קשר | מפת אתר',s:'crowd',w:'יותר מדי אפשרויות, ואף אחת לא נבחרת.'},
  {k:'head',g:'לחם חם עד הדלת, כל שישי',b:'ברוכים הבאים לאתר האינטרנט הרשמי שלנו!',s:'shout',w:'"ברוכים הבאים" לא אומר כלום. הכותרת היא המכירה.'},
  {k:'img',g:'🥐'},
  {k:'body',g:'מזמינים עד חמישי ב־12:00.',b:'המאפייה הוקמה בשנת 1987 על ידי משפחת לוי, שעלתה ארצה ו...',s:'old',w:'הסיפור חשוב, אבל לא בשורה הראשונה. קודם: מה הלקוח מקבל.'},
  {k:'cta',g:'להזמנה ←',b:'לחצו כאן',s:'link',w:'"לחצו כאן" לא אומר לאן. הכפתור אומר מה יקרה.'},
  {k:'foot',g:'★ 4.9 · 212 ביקורות',b:'מונה מבקרים: 004521',s:'old',w:'מונה מבקרים זה אינטרנט של פעם. ביקורות בונות אמון.'}]},
 {t:'הודעת וואטסאפ ללקוחות: בוטיק',rows:[
  {k:'head',g:'היי דנה, יש לנו משהו בשבילך',b:'לקוח/ה יקר/ה, 🔥🔥🔥💥💥🎉🎉',s:'clip',w:'פנייה בשם מרגישה אישית. אימוג׳י בערימה מרגיש ספאם.'},
  {k:'body',g:'20% על כל המעילים, עד מוצאי שבת.',b:'ברצוננו לעדכנך כי מתקיים מבצע מיוחד על מגוון פריטים נבחרים בהנחות של עד 70%*',s:'old',w:'"עד 70%" עם כוכבית מעורר חשד. הנחה ברורה, תאריך ברור.'},
  {k:'img',g:'🧥'},
  {k:'cta',g:'לשמור לך מידה? תשיבי "כן"',b:'*בכפוף לתקנון. לא כולל פריטים מסומנים. ט.ל.ח.',s:'crowd',w:'אותיות קטנות מבריחות. שאלה פשוטה מזמינה תשובה.'},
  {k:'foot',g:'בוטיק נועה, רחוב יפו 12'}]},
 {t:'פוסט באינסטגרם: מאמן כושר',rows:[
  {k:'img',g:'🏋️',b:'🏋️‍♂️💪🔥🥇⭐🏆💯',s:'clip',w:'יותר מדי אימוג׳י. תמונה אחת חזקה עדיפה.'},
  {k:'head',g:'3 תרגילים לגב, בלי ציוד',b:'אימון!!! כושר!!! תוצאות!!!',s:'shout',w:'מילים בלי תוכן. ערך אמיתי גורם לשמור ולשתף.'},
  {k:'body',g:'10 דקות ביום. שמרו את הפוסט.'},
  {k:'body',g:'התוצאה של רונית אחרי חודשיים',b:'אנו מאמינים במקצועיות, מצוינות וחדשנות',s:'old',w:'סיסמאות כלליות. תוצאה של לקוחה אמיתית משכנעת.'},
  {k:'cta',g:'אימון ראשון עליי ← בלינק',b:'לפרטים בפרטי',s:'gray',w:'"בפרטי" זה עוד צעד. הצעה ברורה וקישור ישיר.'}]}
];
var LV=[['e','רגוע','בלי שעון, יש רמזים'],['m','רגיל','60 שניות לכל סיבוב'],['h','מהיר','35 שניות, בלי רמזים']],TL={e:0,m:60,h:35};
var cfg=ld('dif-cfg',{lv:'e'}),G=Gen(),st;
function setup(){G.next();
 root.innerHTML='<div class="p3-card p3-setup"><h3>מצא את ההבדלים</h3><p class="p3-lead">עסק טוב מול עסק גרוע. לוחצים על מה שהשתנה לרעה.</p>'+opts('lv',LV,cfg.lv)+'<button class="btn p3-go" type="button">מתחילים ←</button></div>';
 pickable(root,cfg);$('.p3-go',root).onclick=function(){sv('dif-cfg',cfg);start()}}
function start(){G.next();st={order:shuf(SC.map(function(s,i){return i})),r:0,score:0,found:0,total:0,miss:0};round()}
function panel(sc,side){return '<div class="dif-pn dif-'+side+'"><span class="dif-lb">'+(side==='g'?'✓ עסק טוב':'✗ עסק גרוע')+'</span><div class="dif-mock">'+
 sc.rows.map(function(r,i){var bad=side==='b'&&r.b;return '<button type="button" class="dif-r dif-'+r.k+(bad?' bs-'+r.s:'')+'" data-i="'+i+'">'+esc(bad?r.b:r.g)+'</button>'}).join('')+'</div></div>'}
function round(){G.next();var sc=SC[st.order[st.r]],n=sc.rows.filter(function(r){return r.b}).length,tl=TL[cfg.lv];
 st.cur={sc:sc,n:n,got:{},tl:tl,left:tl,over:false};st.total+=n;
 root.innerHTML=bar('סיבוב <b>'+(st.r+1)+'</b>/'+SC.length+' · נמצאו <b id="dif-n">0</b>/'+n+' · ניקוד <b id="dif-sc">'+st.score+'</b>'+(tl?' · <b id="dif-t">'+mmss(tl)+'</b>':''))+
  '<h3 class="dif-h">'+esc(sc.t)+'</h3><div class="dif-two">'+panel(sc,'g')+panel(sc,'b')+'</div>'+
  '<div class="dif-act">'+(cfg.lv!=='h'?'<button class="btn dif-hint" type="button">💡 רמז</button>':'')+'<span class="dif-msg" id="dif-msg" aria-live="polite"></span></div><ol class="dif-list" id="dif-list"></ol>';
 wire(root,start,setup);
 $('.dif-two',root).onclick=function(e){var b=e.target.closest('.dif-r');if(b)tap(+b.dataset.i,b)};
 var h=$('.dif-hint',root);if(h)h.onclick=hint;
 if(tl)G.every(function(){var c=st.cur;if(c.over)return;c.left--;var t=$('#dif-t');if(t){t.textContent=mmss(c.left);t.classList.toggle('dif-low',c.left<=10)}if(c.left<=0)timeUp()},1000)}
function mark(i,cls){[].forEach.call(root.querySelectorAll('.dif-r[data-i="'+i+'"]'),function(b){b.classList.add(cls)})}
function say(t,cls){var m=$('#dif-msg');m.className='dif-msg '+cls;m.textContent=t;G.later(function(){if(m.textContent===t)m.textContent=''},1800)}
function tap(i,b){var c=st.cur;if(c.over||c.got[i])return;var r=c.sc.rows[i];
 if(r.b){c.got[i]=1;mark(i,'found');st.found++;st.score+=10;add(r,false);var k=Object.keys(c.got).length;$('#dif-n').textContent=k;$('#dif-sc').textContent=st.score;say('נכון!','good');if(k===c.n)done()}
 else{st.miss++;st.score=Math.max(0,st.score-3);$('#dif-sc').textContent=st.score;b.classList.remove('miss');void b.offsetWidth;b.classList.add('miss');say('זה דווקא אותו דבר בשניהם','bad')}}
function add(r,late){var li=document.createElement('li');if(late)li.className='late';li.innerHTML='<b>'+esc(r.b)+'</b> ← '+esc(r.g)+'<span>'+esc(r.w)+'</span>';$('#dif-list').appendChild(li)}
function hint(){var c=st.cur;if(c.over)return;var rows=c.sc.rows;for(var i=0;i<rows.length;i++)if(rows[i].b&&!c.got[i]){st.score=Math.max(0,st.score-5);$('#dif-sc').textContent=st.score;
 var bs=root.querySelectorAll('.dif-b .dif-r[data-i="'+i+'"]');[].forEach.call(bs,function(b){b.classList.remove('hint');void b.offsetWidth;b.classList.add('hint')});return}}
function timeUp(){var c=st.cur;c.sc.rows.forEach(function(r,i){if(r.b&&!c.got[i]){mark(i,'late');add(r,true)}});say('נגמר הזמן. הנה מה שפספסת:','bad');done()}
function done(){var c=st.cur;if(c.over)return;c.over=true;if(c.tl&&c.left>0){var bonus=Math.round(c.left/3);st.score+=bonus;$('#dif-sc').textContent=st.score;if(bonus)say('בונוס זמן +'+bonus,'good')}
 var last=st.r===SC.length-1,act=$('.dif-act',root);var nb=document.createElement('button');nb.type='button';nb.className='btn p3-go dif-next';nb.textContent=last?'לתוצאה ←':'לסיבוב הבא ←';act.insertBefore(nb,act.firstChild);var h=$('.dif-hint',root);if(h)h.remove();
 nb.onclick=function(){if(last)end();else{st.r++;round();scrollIntoViewTop()}};nb.focus({preventScroll:true})}
function scrollIntoViewTop(){var p=document.getElementById('dif');if(p&&p.getBoundingClientRect().top<0)p.scrollIntoView({block:'start'})}
function end(){G.next();var p=st.total?st.found/st.total:0,s=p>=.9&&st.miss<=3?3:p>=.65?2:1,k='dif-best-'+cfg.lv,b=ld(k,0),rec=st.score>b;if(rec)sv(k,st.score);
 root.innerHTML='<div class="p3-card p3-end"><h3>'+(s===3?'עין של קופירייטר!':s===2?'עין טובה!':'יש עוד מה לחדד')+'</h3>'+stars(s)+'<p>נמצאו <b>'+st.found+'</b> מתוך '+st.total+' הבדלים · ניקוד <b>'+st.score+'</b></p><p class="p3-rec">'+(rec?'שיא חדש!':'השיא שלך: '+b)+'</p>'+
  '<p class="p3-biz">רוצה לדעת איך העסק שלך נראה מבחוץ? יוסי יעבור על המודעה, הכרטיס או האתר שלך.</p>'+endBtns('שלום יוסי, שיחקתי ב"מצא את ההבדלים" באתר. אשמח שתעבור על החומרים של העסק שלי')+'</div>';
 wire(root,start,setup)}
setup();
})();

/* ================= 3. בונים עסק ================= */
(function(){
var root=document.getElementById('bld');if(!root)return;
/* ותק: 0 עוד לא נפתח, 1 חדש, 2 צעיר, 3 רגיל, 4 ותיק. 'A' = כולם */
var AGES=[['0','עוד לא נפתח','מתכננים לפתוח'],['1','חדש','שנה ראשונה'],['2','צעיר','1–3 שנים'],['3','רגיל','3–10 שנים'],['4','ותיק','10 שנים ומעלה']];
var STG=[['eq','🧰','ציוד','במה באמת צריך להשקיע לפני שפותחים?','במה כדאי להשקיע עכשיו?'],['pp','🤝','אנשים','עם מי כדאי לדבר לפני הפתיחה?','עם מי כדאי לעבוד עכשיו?'],['rg','📋','רישום','מה צריך לסדר לפני שמתחילים לעבוד?','מה כדאי לסדר עכשיו בכסף ובניהול?'],['br','🎨','מיתוג','מה נכון לעשות במיתוג של עסק חדש?','מה נכון לעשות עכשיו עם המיתוג?'],['ad','📣','פרסום','איך נכון לפרסם בהתחלה?','איך מביאים עוד לקוחות?']];
/* אפשרות: [טקסט, נכון 1/0, ותק, קושי 1-3, למה] */
var GEN={
eq:[
 ['אמצעי תשלום נוחים: אשראי וביט',1,'A',1,'לקוח שלא יכול לשלם בקלות, לא משלם.'],
 ['ציוד שחסר לעבודות שכבר הזמינו ממך',1,'12',2,'קונים לפי עבודה שכבר יש, לא לפי עבודה שמקווים שתגיע.'],
 ['תוכנה לניהול תורים או הזמנות',1,'1234',2,'הלקוח קובע לבד ומקבל תזכורת. פחות טלפונים ופחות ביטולים.'],
 ['כלי גיבוי לציוד שבלעדיו אי אפשר לעבוד',1,'1234',3,'אם הכלי מתקלקל באמצע עבודה, הגיבוי מציל את העבודה ואת הלקוח.'],
 ['לשדרג את הכלי שהכי משפיע על התוצאה ללקוח',1,'234',2,'משקיעים במה שהלקוח רואה ומרגיש, לא במה שרק נחמד לך.'],
 ['תוכנה שמרכזת את כל פרטי הלקוחות',1,'234',3,'פרטים, הזמנות קודמות ותזכורות במקום אחד, ואף לקוח לא נשכח.'],
 ['להחליף ציוד ישן ושחוק',1,'34',1,'ציוד שחוק מאט את העבודה ונראה רע מול הלקוח.'],
 ['רכב יוקרה בליסינג על חשבון העסק',0,'A',2,'תשלום חודשי גבוה שלא מביא אף לקוח.'],
 ['לקנות כל דגם חדש שיוצא',0,'1234',1,'קונים כשיש צורך, לא כשיוצא דגם חדש.'],
 ['ציוד יקר לשירות שאף לקוח עוד לא ביקש',0,'1234',2,'קודם בודקים שיש ביקוש, ורק אחר כך קונים.'],
 ['לעבור למקום גדול פי שניים',0,'12',3,'שכירות כפולה לפני שבאמת צפוף מכבידה על הקופה.'],
 ['לחכות שהציוד יישבר, ורק אז להחליף',0,'34',3,'תקלה באמצע עבודה עולה בלקוח. מתכננים החלפה מראש.']],
pp:[
 ['רואה חשבון או יועץ מס',1,'A',1,'עוזר לבחור סוג עוסק, להגיש דוחות בזמן ולחסוך טעויות יקרות.'],
 ['סוכן ביטוח',1,'01',1,'ביטוח לציוד ואחריות מקצועית, עוד לפני הלקוח הראשון.'],
 ['בעלי עסקים ותיקים בתחום',1,'012',2,'שיחת קפה אחת חוסכת חודשים של ניסיון וטעייה.'],
 ['עובד או עוזר ראשון',1,'23',2,'כשאין לך זמן לכל העבודה, עזרה מפנה אותך למה שמכניס כסף.'],
 ['עורך דין לחוזים עם לקוחות וספקים',1,'234',3,'חוזה מסודר חוסך סכסוכים יקרים.'],
 ['לקוחות קבועים, לשאול מה חסר להם',1,'234',3,'הם יודעים בדיוק מה עוד היו קונים ממך.'],
 ['יועץ עסקי שיבנה תוכנית צמיחה',1,'34',2,'מבט מבחוץ מוצא את מה שמפספסים מבפנים.'],
 ['מישהו שמבין ברשתות החברתיות',1,'4',3,'לקוחות חדשים מחפשים שם. צריך מישהו שמכיר את הרשתות.'],
 ['משקיע הון סיכון',0,'012',1,'הם משקיעים בחברות טכנולוגיה שיכולות לגדול פי מאה, לא בעסק קטן.'],
 ['כתב בעיתון ארצי, שיכתוב על העסק',0,'01',2,'מוקדם מדי. קודם לקוחות מרוצים, אחר כך כתבות.'],
 ['לגייס 5 עובדים לפני שיש עבודה',0,'01',1,'משכורות בלי הכנסה מרוקנות את הקופה.'],
 ['חבר שמבין "קצת" במחשבים, שיבנה אתר בחינם',0,'012',3,'אתר חובבני גורם ללקוחות לוותר ולעבור למתחרה.'],
 ['ספק אחד בלבד לכל הדברים',0,'234',3,'אם הספק נתקע, גם העסק נתקע. כדאי ספק גיבוי.'],
 ['רק בני משפחה, בלי אנשי מקצוע',0,'34',2,'משפחה זה נהדר, אבל בכסף, בחוזים ובמס צריך אנשי מקצוע.'],
 ['רק עם מי שתמיד עבדת, בלי לבדוק אחרים',0,'34',3,'כדאי לבדוק מדי פעם הצעות אחרות. אולי יש מחיר או שירות טובים יותר.']],
rg:[
 ['לפתוח תיק במע״מ: עוסק פטור או מורשה',1,'0',1,'חובה לפני שמקבלים את התשלום הראשון.'],
 ['להירשם במס הכנסה ובביטוח לאומי כעצמאי',1,'0',1,'בלי רישום מצטברים קנסות וחובות.'],
 ['חשבון בנק נפרד לעסק',1,'0',2,'רואים בקלות מה נכנס ומה יצא, וגם לרואה החשבון קל יותר.'],
 ['לבדוק ברשות המקומית אם צריך רישיון עסק',1,'0',2,'עסקים מסוימים חייבים ברישיון עסק. עסקי מזון צריכים גם אישור ממשרד הבריאות.'],
 ['לבדוק כל חודש כמה נכנס וכמה יצא',1,'1234',1,'מי שלא יודע את המספרים, לא יודע אם הוא מרוויח.'],
 ['לשים בצד כל חודש כסף למס',1,'12',2,'כך תשלום המס לא מפתיע ולא מרוקן את הקופה.'],
 ['לבדוק עם רואה החשבון אם לעבור לעוסק מורשה',1,'12',2,'עוסק פטור שעובר את תקרת ההכנסות השנתית חייב לעבור למורשה. עדיף לדעת מראש.'],
 ['ביטוח לציוד ולאחריות מקצועית',1,'1234',2,'תקלה אחת בלי ביטוח יכולה לסגור עסק.'],
 ['חידוש ביטוחים ורישיונות בזמן',1,'234',2,'רישיון שפג הוא קנס, וביטוח שפג הוא סיכון.'],
 ['לעדכן את המחירים פעם בשנה',1,'234',2,'העלויות עולות כל שנה. מחיר שלא מתעדכן אוכל את הרווח.'],
 ['לבדוק אם הגיע הזמן לחברה בע״מ',1,'34',3,'כשההכנסות גבוהות, חברה יכולה לחסוך מס. רואה החשבון יגיד מתי.'],
 ['לרשום סימן מסחר על השם',1,'34',3,'שם מוכר הוא נכס. כדאי להגן עליו.'],
 ['לפתוח חברה בע״מ כבר ביום הראשון',0,'0',2,'בדרך כלל מתחילים כעוסק. חברה שווה בדיקה כשההכנסות גדלות.'],
 ['לרשום פטנט על שם העסק',0,'0',2,'פטנט רושמים על המצאה, לא על שם. על שם רושמים סימן מסחר, וגם זה בהמשך.'],
 ['לחכות עם הרישום עד שיהיו לקוחות',0,'0',3,'צריך להירשם לפני שמתחילים לעבוד ולקבל כסף.'],
 ['לפתוח עוסק מורשה, כי זה תמיד עדיף',0,'0',3,'זה תלוי בגובה ההכנסות ובסוג הלקוחות. רואה חשבון יעזור לבחור.'],
 ['לסדר את כל החשבונות בסוף השנה',0,'1234',1,'בסוף השנה מגלים הפתעות. מסדרים כל חודש.'],
 ['חשבון בנק אחד לבית ולעסק',0,'1234',2,'מתבלבלים מה שייך לעסק, וגם רואה החשבון מתבלבל.'],
 ['לקחת הלוואה גדולה כדי לגדול מהר',0,'12',3,'בלי ביקוש מוכח, ההלוואה הופכת לחוב שצריך להחזיר כל חודש.'],
 ['לעבוד בלי חוזה, על לחיצת יד',0,'234',2,'כשיש מחלוקת, לחיצת יד לא מספיקה.'],
 ['לא להעלות מחירים אף פעם, כדי לא לאבד לקוחות',0,'34',3,'העלויות עולות כל שנה. מחיר שלא זז שוחק את הרווח, ולקוחות טובים מבינים עלייה מוצדקת.']],
br:[
 ['שם קצר שקל לזכור ולאיית',1,'01',1,'אם צריך לאיית בטלפון, מאבדים לקוחות.'],
 ['לוגו פשוט שנראה טוב גם קטן',1,'012',2,'הוא יופיע בפרופיל, בכרטיס ובמדבקה.'],
 ['צבע אחד או שניים שחוזרים בכל מקום',1,'012',2,'עקביות בונה זיהוי.'],
 ['להחליט מי הלקוח העיקרי, ולדבר אליו',1,'012',3,'מסר שמנסה לדבר לכולם לא נוגע באף אחד. כשברור למי מדברים, המסר חד.'],
 ['משפט אחד שאומר מה מקבלים',1,'A',2,'"צילומי משפחה טבעיים, בלי פוזות" עדיף על "צילום מקצועי".'],
 ['תמונות אמיתיות מהעבודה',1,'A',1,'הלקוח רואה מה הוא באמת יקבל.'],
 ['המלצות לקוחות במקום בולט',1,'234',1,'לקוח מרוצה משכנע יותר מכל פרסומת.'],
 ['אתר שנראה טוב בטלפון',1,'234',1,'רוב הלקוחות מגיעים מהנייד.'],
 ['לרענן את הלוגו בעדינות, בלי לאבד את המוכר',1,'34',2,'מעדכנים את המראה, ושומרים על מה שהלקוחות מכירים.'],
 ['סיפור העסק במשפט או שניים',1,'34',3,'סיפור אמיתי מבדיל אותך מהמתחרים יותר מכל מבצע.'],
 ['להבליט את הוותק: "מאז 1998"',1,'4',2,'ותק הוא אמון. שווה להבליט אותו.'],
 ['לוגו עם 5 צבעים ו־3 גופנים',0,'012',1,'עמוס נראה חובבני. צבע או שניים מספיקים.'],
 ['שם שמתאר את כל השירותים',0,'01',2,'"צילום, וידאו ועריכה בע״מ" ארוך ונשכח. שם קצר נזכר.'],
 ['שם באנגלית, כדי להישמע בינלאומי',0,'01',2,'אם הלקוחות מדברים עברית, שם שקשה להגות מאבד אותם.'],
 ['לוגו מפורט עם איור של כל מה שעושים',0,'012',2,'לוגו מפורט נעלם בגודל קטן, כמו בתמונת פרופיל.'],
 ['סלוגן כמו "איכות, שירות ומקצועיות"',0,'A',3,'זה מה שכולם כותבים. סלוגן טוב אומר מה מיוחד אצלך.'],
 ['תמונות מאגר מקצועיות ונקיות',0,'012',3,'יפות, אבל אותן תמונות מופיעות אצל כולם. תמונות אמיתיות בונות אמון.'],
 ['להעתיק את הסגנון של המתחרה המצליח',0,'012',3,'כך נראים כמו העתק שלו. מיתוג טוב מבדיל אותך ממנו.'],
 ['לוגו חדש בכל עונה, כדי להתחדש',0,'12',2,'כל החלפה מוחקת את הזיהוי שבנית.'],
 ['לכתוב "העסק הכי טוב בעיר"',0,'A',2,'כל אחד יכול לכתוב את זה. הוכחה משכנעת: מספרים, המלצות, תמונות.'],
 ['שם חדש ו"מודרני" במקום השם הוותיק',0,'34',3,'שם ותיק הוא נכס. מרעננים את המראה, לא מוחקים את השם.'],
 ['להשאיר את האתר מ־2010, "הוא עובד"',0,'34',2,'אתר מיושן משדר עסק מיושן.']],
ad:[
 ['לבקש ביקורות בגוגל מלקוחות מרוצים',1,'1234',1,'ביקורות הן הסיבה לבחור דווקא בך.'],
 ['רשימת דיוור או וואטסאפ ללקוחות קיימים',1,'234',1,'הכי זול למכור למי שכבר קנה.'],
 ['תוכנית "חבר מביא חבר"',1,'234',2,'לקוח מרוצה מביא עוד לקוח.'],
 ['למדוד מאיפה מגיעים הלקוחות',1,'234',3,'משקיעים במה שעובד, ומפסיקים את מה שלא.'],
 ['תוכן שמראה ניסיון: לפני ואחרי, טיפים',1,'34',2,'ניסיון שרואים בעיניים משכנע.'],
 ['לנסות רשת חברתית שבה נמצאים הלקוחות הצעירים',1,'4',3,'לקוחות צעירים מחפשים בטיקטוק ובאינסטגרם. כדאי שגם עסק ותיק יהיה שם.'],
 ['פוסט כל יום, על כל נושא',0,'01',3,'כמות בלי כיוון לא מביאה לקוחות. עדיף פחות, וממוקד.'],
 ['קמפיין ממומן גדול ביום הפתיחה',0,'0',3,'בלי לבדוק קודם בסכום קטן מה עובד, שורפים תקציב.'],
 ['כל הרשתות בבת אחת',0,'01',2,'מתחילים ברשת אחת, זו שבה הלקוחות נמצאים.'],
 ['לקנות עוקבים כדי להיראות גדולים',0,'1234',2,'עוקבים קנויים לא קונים, ופוגעים בחשיפה.'],
 ['הנחה גדולה וקבועה לכל לקוח',0,'234',3,'הנחות קבועות מרגילות לחכות להנחה ושוחקות את המחיר.'],
 ['רק המודעה בעיתון המקומי, כמו תמיד',0,'34',2,'מה שעבד לפני 10 שנים לא בהכרח עובד היום.']]};
/* ספציפי לכל עסק: ציוד לפתיחה (ותק 0), שותף, פרסום */
var BIZ={
 ph:{n:'צילום',e:'📷',eq:[['מצלמה טובה ושתי עדשות',1,1,'הכלי המרכזי. אפשר להתחיל ממצלמה משומשת טובה.'],['כרטיסי זיכרון וגיבוי בענן',1,2,'תמונות של לקוח שנמחקו = לקוח שלא חוזר.'],['תוכנה לעריכת תמונות',1,1,'עריכה טובה משפרת מאוד את התוצאה.'],['פלאש או תאורה ניידת',1,2,'באולם או בערב, בלי אור אין תמונה.'],['סטודיו שכור בחוזה לשנתיים',0,2,'מוקדם מדי. מתחילים בצילומי חוץ ובבית הלקוח.'],['רחפן מקצועי ב־15,000 ₪',0,1,'נחמד, אבל לא זה מה שיביא את הלקוחות הראשונים.'],['המצלמה הכי חדשה, במקום משומשת טובה',0,3,'ההבדל בתמונה קטן, וההבדל במחיר גדול.']],
  pp:['מעצבי אירועים ואולמות',1,2,'הם ממליצים על צלמים כל יום.'],
  ad:[['אינסטגרם עם תמונות מהעבודה',1,1,'צלם נמכר דרך התמונות שלו.'],['פרופיל עסק בגוגל',1,1,'מי שמחפש "צלם בירושלים" ימצא אותך.'],['לבקש מכל לקוח המלצה',1,2,'פה לאוזן הוא הפרסום הכי חזק.'],['קבוצות פייסבוק של הורים ואירועים',1,2,'שם בדיוק שואלים "מי מכיר צלם?".'],['שלט חוצות בכביש ראשי',0,1,'יקר מאוד ולא ממוקד.'],['פרסומת ברדיו ארצי',0,1,'משלמים על כל הארץ, כשהלקוחות בעיר שלך.']]},
 bk:{n:'מאפייה ביתית',e:'🥐',eq:[['תנור איכותי',1,1,'התנור קובע את התוצאה.'],['מיקסר וכלי אפייה',1,1,'חוסך שעות עבודה בכל שבוע.'],['אריזות יפות עם מדבקה',1,2,'האריזה היא הפרסומת שיוצאת מהבית.'],['מקרר ומקום אחסון נקי',1,2,'בטיחות מזון קודם לכל.'],['לשכור מאפייה תעשייתית',0,1,'מתחילים קטן ובודקים ביקוש.'],['משאית קירור',0,1,'בהתחלה משלוחים ברכב פרטי או עם שליח.'],['לאפות מלאי גדול מראש ולהקפיא',0,3,'בלי לדעת מה נמכר, זורקים כסף. מתחילים מהזמנות מראש.']],
  pp:['ספקי חומרי גלם',1,2,'מחיר טוב לקמח ולחמאה = רווח.'],
  ad:[['קבוצות וואטסאפ של השכונה',1,1,'הלקוחות הראשונים גרים לידך.'],['אינסטגרם עם סרטוני אפייה',1,1,'בצק תופח מוכר לבד.'],['טעימות בשוק או באירוע קהילתי',1,2,'מי שטעם, קונה.'],['פרופיל עסק בגוגל',1,2,'"מאפייה קרוב אליי" מחפשים כל יום.'],['מודעה בעיתון ארצי',0,1,'יקר, ורוב הקוראים רחוקים מדי למשלוח.'],['שלט חוצות',0,1,'יקר מאוד ולא ממוקד.']]},
 cs:{n:'קוסמטיקה',e:'💅',eq:[['מיטת טיפולים נוחה',1,1,'לקוחה שנוח לה חוזרת.'],['חומרים איכותיים',1,1,'התוצאה על הפנים של הלקוחה היא הפרסומת.'],['ציוד חיטוי ועיקור',1,2,'היגיינה היא אמון.'],['תאורה טובה לחדר',1,2,'גם לטיפול וגם לתמונות לפני ואחרי.'],['מכשיר לייזר ב־80,000 ₪',0,1,'השקעה ענקית לפני שיש קהל.'],['קליניקה בקניון',0,2,'שכירות גבוהה. מתחילים בחדר בבית או בחדר משותף.'],['למכור 30 סוגי קרמים',0,3,'מתחילים מכמה מוצרים שעובדים, ומרחיבים לפי ביקוש.']],
  pp:['ספק חומרים מקצועי',1,2,'מחיר טוב והדרכה על מוצרים חדשים.'],
  ad:[['אינסטגרם עם לפני ואחרי',1,1,'התוצאה מדברת לבד.'],['פרופיל עסק בגוגל עם ביקורות',1,1,'ביקורות הן הסיבה לבחור דווקא בך.'],['כרטיס "הביאי חברה"',1,2,'לקוחה מרוצה מביאה עוד לקוחה.'],['שיתוף פעולה עם ספרית או מאפרת',1,3,'אותו קהל, הפניות הדדיות.'],['פרסומת בטלוויזיה',0,1,'יקר מאוד ולא ממוקד.'],['פליירים בכל העיר',0,2,'מפוזר מדי. עדיף ממוקד בשכונה.']]},
 ft:{n:'מאמן כושר',e:'🏋️',eq:[['גומיות, משקולות קטנות ומזרן',1,1,'ציוד נייד שמגיע ללקוח.'],['קורס הסמכה מוכר למאמני כושר',1,1,'בלי הסמכה קשה לקבל ביטוח ולעבוד במכונים, והיא גם בונה אמון.'],['אפליקציה למעקב אחרי מתאמנים',1,2,'מתאמן שרואה התקדמות ממשיך.'],['תיק מסודר לציוד, שנוסע איתך',1,3,'מאמן שמגיע ללקוח צריך את כל הציוד איתו, מסודר ומוכן.'],['חדר כושר שלם בבית',0,1,'מתחילים בפארקים ובבתי לקוחות.'],['500 חולצות ממותגות',0,2,'כמה חולצות מספיקות. 500 יישארו בארון.'],['מכשירים גדולים במקום ציוד נייד',0,3,'ציוד נייד מאפשר לאמן בכל מקום, ובזול.']],
  pp:['פיזיותרפיסט או תזונאית',1,2,'הפניות הדדיות = לקוחות.'],
  ad:[['סרטונים קצרים של תרגילים',1,1,'ערך חינמי בונה אמון.'],['אימון ניסיון בחינם',1,1,'הדרך הכי קלה לגרום למישהו להתחיל.'],['פרופיל עסק בגוגל',1,2,'מי שמחפש "מאמן כושר אישי בירושלים" ימצא אותך.'],['שיתוף פעולה עם חנות ספורט',1,3,'הלקוחות שלה הם הלקוחות שלך.'],['שלט חוצות',0,1,'יקר מאוד ולא ממוקד.'],['פרסומת ברדיו ארצי',0,1,'משלמים על כל הארץ.']]},
 sh:{n:'חנות אונליין',e:'🛍️',eq:[['פלטפורמה מוכנה לחנות',1,1,'לא צריך לבנות מאפס.'],['צילום מוצרים טוב',1,1,'באונליין התמונה היא המוכר.'],['אריזות ומדבקות למשלוח',1,2,'פתיחת החבילה היא חלק מהחוויה.'],['מעט מוצרים שנבדקו',1,3,'מתחילים מכמה מוצרים מנצחים, ומרחיבים.'],['לשכור מחסן גדול',0,1,'מתחילים ממלאי קטן בבית.'],['לפתח אפליקציה משלך',0,2,'אתר טוב בטלפון מספיק בהתחלה.'],['מלאי של 50 דגמים שונים',0,3,'בלי לדעת מה נמכר, הכסף תקוע במדפים.']],
  pp:['חברת שליחויות',1,2,'משלוח מהיר ואמין הוא חצי מהחוויה.'],
  ad:[['אינסטגרם וטיקטוק עם המוצרים',1,1,'שם הקונים גוללים.'],['ממומן קטן וממוקד ברשתות',1,2,'מתחילים מסכום קטן ביום ובודקים מה עובד.'],['רשימת דיוור ללקוחות',1,2,'מי שקנה פעם יקנה שוב, אם תזכירו לו.'],['משפיענים קטנים בתחום',1,3,'קהל קטן אבל נאמן, ובמחיר שפוי.'],['שלט חוצות',0,1,'לא מוביל לקנייה באתר.'],['פרסומת בטלוויזיה',0,1,'יקר מאוד לעסק קטן.']]},
 gn:{n:'עסק אחר',e:'💼',eq:[['טלפון ומחשב שעובדים טוב',1,1,'כלי העבודה הבסיסיים של כל עסק.'],['תוכנה להפקת קבלות',1,1,'קבלות חייבים לתת מהיום הראשון. תוכנה פשוטה עושה את זה בקלות.'],['הכלים הבסיסיים של המקצוע',1,2,'רק מה שצריך בשביל הלקוח הראשון.'],['אתר או דף נחיתה פשוט',1,3,'מקום אחד שמסביר מה אתם עושים.'],['משרד מפואר במרכז העיר',0,1,'הוצאה קבועה גדולה לפני שיש הכנסה.'],['הציוד הכי יקר בשוק',0,2,'קונים ציוד טוב שמספיק. משדרגים כשיש לקוחות.'],['להדפיס 5,000 כרטיסי ביקור',0,3,'עד שייגמרו, הפרטים כבר ישתנו. מדפיסים מעט.']],
  pp:['ספקים בתחום',1,2,'מחירים טובים ותנאי תשלום נוחים.'],
  ad:[['פרופיל עסק בגוגל',1,1,'חינם, ומופיע למי שמחפש עכשיו.'],['רשתות חברתיות עם תוכן מהעבודה',1,1,'מראים, לא רק מספרים.'],['לבקש המלצה מכל לקוח',1,2,'פה לאוזן הוא הפרסום הכי חזק.'],['קבוצות פייסבוק ווואטסאפ מקומיות',1,2,'הלקוחות הראשונים קרובים.'],['שלט חוצות',0,1,'יקר מאוד ולא ממוקד.'],['פרסומת בטלוויזיה',0,1,'יקר מאוד לעסק קטן.']]}
};
var BL=[['ph','צילום'],['bk','מאפייה ביתית'],['cs','קוסמטיקה'],['ft','מאמן כושר'],['sh','חנות אונליין'],['gn','עסק אחר']];
function im(n,c){return '<img class="'+c+'" src="img/bld/'+n+'.webp" alt="" loading="lazy">'}
var LV=[['e','מתחיל','שאלות קלות, כתוב כמה לבחור'],['m','בינוני','שאלות מעורבות'],['h','מתקדם','מלכודות מתוחכמות, לא כתוב כמה']];
var NN={e:[3,2,1],m:[4,2,2],h:[4,3,3]};/* נכונים, שגויים, קושי יעד */
var cfg=ld('bld-cfg',{});if(!BIZ[cfg.b])cfg.b='ph';if(!NN[cfg.lv])cfg.lv='e';if(!/^[0-4]$/.test(cfg.a))cfg.a='0';
var G=Gen(),st;
function pool(k){var a=cfg.a,B=BIZ[cfg.b],p=GEN[k].filter(function(o){return o[2]==='A'||o[2].indexOf(a)>=0}).map(function(o){return [o[0],o[1],o[4],o[3]]});
 function add(l){l.forEach(function(o){p.push([o[0],o[1],o[3],o[2]])})}
 if(k==='eq'&&a==='0')add(B.eq);if(k==='pp')add([B.pp]);if(k==='ad')add(B.ad);return p}
function pick(list,n,t){return shuf(list).map(function(o){return [o,Math.abs(o[3]-t)+Math.random()*.9]}).sort(function(x,y){return x[1]-y[1]}).slice(0,n).map(function(x){return x[0]})}
function deck(k){var p=pool(k),N=NN[cfg.lv];return shuf(pick(p.filter(function(o){return o[1]}),N[0],N[2]).concat(pick(p.filter(function(o){return !o[1]}),N[1],N[2])))}
var WZ=[['b','איזה עסק?'],['a','ותק העסק'],['lv','באיזו רמה?']];
function setup(w){G.next();w=w|0;var W=WZ[w],o=W[0]==='b'?opts('b',BL,cfg.b).replace(/data-v="(\w+)"><b>/g,function(m,v){return m.replace('<b>',im(v,'bld-bi')+'<b>')}):W[0]==='a'?opts('a',AGES,cfg.a).replace(/data-v="(\d)"><b>/g,function(m,v){return m.replace('<b>',im('a'+v,'bld-ai')+'<b>')}):opts('lv',LV,cfg.lv);
 root.innerHTML='<div class="p3-card p3-setup bld-wz">'+(w===0?im('wave','bld-wave')+'<h3>בונים עסק</h3><p class="p3-lead">5 שלבים: ציוד, אנשים, רישום, מיתוג ופרסום.</p>':'')+
  '<ol class="bld-wd" aria-label="שלב '+(w+1)+' מתוך 3">'+WZ.map(function(x,k){return '<li class="'+(k<w?'dn':k===w?'cur':'')+'"></li>'}).join('')+'</ol><h4>'+W[1]+'</h4>'+o+
  '<div class="bld-wn">'+(w?'<button class="btn bld-bk" type="button">→ חזרה</button>':'')+'<button class="btn p3-go" type="button">'+(w<2?'הבא ←':'מתחילים ←')+'</button></div></div>';
 pickable(root,cfg);var go=function(){sv('bld-cfg',cfg);if(w<2)setup(w+1);else start()};
 $('.p3-opts',root).addEventListener('click',function(e){if(e.target.closest('.p3-opt'))G.later(go,320)});
 $('.p3-go',root).onclick=go;var bk=$('.bld-bk',root);if(bk)bk.onclick=function(){setup(w-1)};
 var r=root.getBoundingClientRect();if(w&&r.top<0)root.scrollIntoView({block:'start'})}
function lab(S){return S[0]==='rg'&&cfg.a!=='0'?'ניהול':S[2]}
function start(){G.next();st={s:0,pts:0,max:0,plan:[],err:[],decks:STG.map(function(s){return deck(s[0])})};stage()}
function road(){return '<ol class="bld-road">'+STG.map(function(s,i){return '<li class="'+(i<st.s?'dn':i===st.s?'cur':'')+'">'+im(s[0],'bld-ri')+'<small>'+lab(s)+'</small></li>'}).join('')+'</ol>'}
function stage(){var S=STG[st.s],d=st.decks[st.s],need=d.filter(function(o){return o[1]}).length,B=BIZ[cfg.b],A=AGES[+cfg.a];
 root.innerHTML=bar(B.n+' · '+A[1]+' · שלב <b>'+(st.s+1)+'</b>/5 · ניקוד <b id="bld-sc">'+st.pts+'</b>')+road()+
  '<div class="p3-card bld-q">'+im('s-'+S[0],'bld-qc')+'<h3>'+im(S[0],'bld-hi')+(cfg.a==='0'?S[3]:S[4])+'</h3><p class="p3-lead">'+(cfg.lv!=='h'?'יש כאן '+need+' תשובות נכונות. בחרו אותן.':'בחרו את כל התשובות הנכונות. לא כתוב כמה.')+'</p>'+
  '<div class="bld-ops">'+d.map(function(o,i){return '<button type="button" class="bld-o" data-i="'+i+'" aria-pressed="false"><span class="bld-ck"></span><b>'+esc(o[0])+'</b><small class="bld-why"></small></button>'}).join('')+'</div>'+
  '<div class="bld-act"><button class="btn p3-go bld-chk" type="button" disabled>בודקים ✓</button><span class="bld-cnt" id="bld-cnt"></span></div></div>';
 wire(root,start,setup);
 var ops=$('.bld-ops',root),chk=$('.bld-chk',root),checked=false;
 function cnt(){var k=ops.querySelectorAll('.on').length;chk.disabled=!k;$('#bld-cnt').textContent=k?'נבחרו '+k+(cfg.lv!=='h'?' מתוך '+need:''):''}
 ops.onclick=function(e){if(checked)return;var b=e.target.closest('.bld-o');if(!b)return;b.classList.toggle('on');b.setAttribute('aria-pressed',b.classList.contains('on'));cnt()};
 chk.onclick=function(){if(checked)return;checked=true;var got=0;
  [].forEach.call(ops.children,function(b){var o=d[+b.dataset.i],on=b.classList.contains('on'),right=on===!!o[1];if(right)got++;
   b.classList.add(o[1]?(on?'r-ok':'r-miss'):(on?'r-bad':'r-skip'));$('.bld-why',b).textContent=(o[1]?(on?'✓ ':'חסר: '):(on?'✗ ':'✓ דילגת. '))+o[2];if(o[1])st.plan.push([st.s,o[0],on?0:1]);if(!right)st.err.push([st.s,o[0],o[2],o[1]?'miss':'bad'])});
  st.pts+=got;st.max+=d.length;$('#bld-sc').textContent=st.pts;
  var msg=got===d.length?'מושלם!':got>=d.length-1?'כמעט מושלם':got>=d.length-3?'לא רע':'יש מה ללמוד כאן';
  $('#bld-cnt').textContent=msg+' · '+got+'/'+d.length;if(got<d.length-1)$('.bld-qc',root).src='img/bld/think.webp';
  if(ops.scrollHeight>ops.clientHeight+2){var cd=$('.bld-q',root),ex=document.createElement('p');ex.className='bld-exp';ex.setAttribute('aria-live','polite');cd.classList.add('bld-tap');$('.p3-lead',cd).textContent=got+'/'+d.length+' · '+msg+'. לחצו על תשובה להסבר';ops.parentNode.insertBefore(ex,ops.nextSibling);
   var pick=function(b){[].forEach.call(ops.children,function(x){x.classList.toggle('sel',x===b)});ex.textContent=$('.bld-why',b).textContent};
   pick(ops.querySelector('.r-bad,.r-miss')||ops.firstChild);ops.onclick=function(e){var b=e.target.closest('.bld-o');if(b)pick(b)}}
  chk.textContent=st.s===STG.length-1?'לרשימת הצעדים ←':'לשלב הבא ←';chk.onclick=function(){st.s++;if(st.s<STG.length){stage();var r=document.getElementById('bld');if(r.getBoundingClientRect().top<0)r.scrollIntoView({block:'start'})}else end()};chk.focus({preventScroll:true})}}
function end(){G.next();var B=BIZ[cfg.b],A=AGES[+cfg.a],p=st.max?st.pts/st.max:0,s=p>=.9?3:p>=.7?2:1,k='bld-best-'+cfg.b+cfg.a+cfg.lv,b=ld(k,0),pc=Math.round(p*100),rec=pc>b;if(rec)sv(k,pc);
 var plan=STG.map(function(S,i){return '<li><b>'+im(S[0],'bld-pi')+lab(S)+'</b><ul>'+st.plan.filter(function(x){return x[0]===i}).map(function(x){return '<li'+(x[2]?' class="bld-mx" title="פספסת"':'')+'>'+esc(x[1])+'</li>'}).join('')+'</ul></li>'}).join('');
 var E=st.err,ne=E.length;
 var txt=STG.map(function(S,i){return lab(S)+': '+st.plan.filter(function(x){return x[0]===i}).map(function(x){return x[1]}).join(', ')}).join('\n');
 var head=cfg.a==='0'?(s===3?'העסק מוכן לפתיחה!':s===2?'בדרך הנכונה':'כדאי להתייעץ לפני שפותחים'):(s===3?'אתה יודע איך לחזק את העסק!':s===2?'בדרך הנכונה':'יש מה לחזק');
 var wa=endBtns('שלום יוסי, שיחקתי ב"בונים עסק" באתר. יש לי עסק ('+B.n+', '+A[1]+') ואשמח לעזרה במיתוג ובפרסום.\n\n'+txt);
 function sum(){root.innerHTML='<div class="p3-card p3-end bld-end"><div class="bld-hero">'+(cfg.a==='0'&&s>1?im('open','bld-shop'):'')+im(cfg.b,'bld-me')+'</div><h3>'+head+'</h3>'+stars(s)+'<p>ניקוד <b>'+pc+'%</b> · '+(rec?'שיא חדש!':'השיא שלך: '+b+'%')+'</p>'+
  (ne?'<button type="button" class="btn bld-fx">🎯 במה להשתפר <b>'+ne+'</b></button>':'<p class="bld-perfect">בלי אף טעות!</p>')+'<button type="button" class="btn p3-go bld-sp">📋 רשימת הצעדים שלך ←</button><p class="p3-biz">המיתוג והפרסום? כאן יוסי נכנס לתמונה.</p>'+wa+'</div>';
  wire(root,start,setup);$('.bld-sp',root).onclick=planV;var f=$('.bld-fx',root);if(f)f.onclick=function(){fixV()}}
 function fixV(k){var ss=STG.map(function(S,i){return E.filter(function(x){return x[0]===i})}),has=ss.map(function(l,i){return l.length?i:-1}).filter(function(i){return i>=0});if(has.indexOf(k)<0)k=has[0];
  root.innerHTML='<div class="p3-card p3-end bld-end bld-pv bld-fv"><h3>במה להשתפר</h3><p class="bld-pk">'+ne+' סעיפים. <span class="bld-lg m">פספסת</span> <span class="bld-lg b">בחרת בטעות</span></p>'+
  '<div class="bld-ft" role="tablist">'+STG.map(function(S,i){var n=ss[i].length;return '<button type="button" role="tab" class="bld-tb'+(i===k?' on':'')+'" data-k="'+i+'"'+(n?'':' disabled')+' aria-selected="'+(i===k)+'">'+im(S[0],'bld-ri')+'<small>'+lab(S)+'</small>'+(n?'<i>'+n+'</i>':'<i class="z">✓</i>')+'</button>'}).join('')+'</div>'+
  '<ul class="bld-fix">'+ss[k].map(function(x){return '<li class="'+x[3]+'"><strong>'+(x[3]==='miss'?'פספסת: ':'בחרת בטעות: ')+esc(x[1])+'</strong><span>'+esc(x[2])+'</span></li>'}).join('')+'</ul>'+
  '<div class="p3-btns"><button type="button" class="btn bld-bk2">→ חזרה לתוצאה</button><button type="button" class="btn p3-rs">🔁 לנסות שוב</button></div></div>';
  $('.bld-bk2',root).onclick=sum;wire(root,start,setup);$('.bld-ft',root).onclick=function(e){var b=e.target.closest('.bld-tb');if(b&&!b.disabled)fixV(+b.dataset.k)}}
 function planV(){root.innerHTML='<div class="p3-card p3-end bld-end bld-pv"><h3>רשימת הצעדים שלך</h3><p class="bld-pk">'+esc(B.n)+', '+A[1]+'</p><ol class="bld-plan">'+plan+'</ol><p class="bld-note">רשימה כללית ללמידה. לפני החלטות על מס ורישום, כדאי לבדוק עם רואה חשבון.</p>'+
  '<div class="p3-btns"><button type="button" class="btn bld-bk2">→ חזרה לתוצאה</button><a class="btn p3-wa" href="'+WA+encodeURIComponent('שלום יוסי, שיחקתי ב"בונים עסק" באתר. יש לי עסק ('+B.n+', '+A[1]+') ואשמח לעזרה במיתוג ובפרסום.\n\n'+txt)+'" rel="noopener">לשלוח ליוסי בוואטסאפ</a></div></div>';
  $('.bld-bk2',root).onclick=sum}
 sum()}
setup();
})();
})();
