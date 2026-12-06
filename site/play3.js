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
function stars(n){return '<span class="p3-stars">'+'★★★'.slice(0,n)+'<i>'+'★★★'.slice(n)+'</i></span>'}

/* ================= 1. משחק זיכרון: בעיה ופתרון ================= */
(function(){
var root=document.getElementById('mem');if(!root)return;
var PAIRS=[
 ['הלקוחות לא זוכרים את השם','לוגו ומיתוג עקבי','מה שחוזר על עצמו נחרט בזיכרון.'],
 ['המתחרה זול יותר','בידול וסיפור','כשיש סיפור, המחיר פחות חשוב.'],
 ['קנו פעם אחת ולא חזרו','הודעת מעקב אחרי שבוע','"איך היה?" מחזיר לקוחות יותר מכל מבצע.'],
 ['הרבה עוקבים, מעט פניות','קריאה ברורה לפעולה','בסוף כל פוסט: מה עושים עכשיו.'],
 ['האתר לא מופיע בגוגל','פרופיל עסק בגוגל','לפני אתר יקר, פרופיל חינמי עם ביקורות.'],
 ['שואלים כל פעם אותן שאלות','עמוד שאלות נפוצות','עונים פעם אחת, וחוסכים שעות.'],
 ['ביקורת שלילית ברשת','תגובה מהירה ואדיבה','הלקוחות הבאים קוראים את התגובה שלך.'],
 ['המודעה עמוסה במלל','כותרת אחת חדה','מודעה שאומרת הכול לא אומרת כלום.'],
 ['לא יודעים כמה זה עולה','מחיר "החל מ־" גלוי','מחיר גלוי מוריד את החשש לפנות.'],
 ['פניות בלילה בלי מענה','מענה אוטומטי בוואטסאפ','"קיבלנו, נחזור בבוקר" שומר את הלקוח.'],
 ['אין אמון בעסק חדש','המלצות של לקוחות','לקוח מרוצה משכנע יותר ממך.'],
 ['לא מבינים מה אתם מוכרים','משפט אחד שמסביר','אם צריך פסקה, עוד לא מצאת את המשפט.'],
 ['עונה מתה בחודשי הקיץ','מבצע ללקוחות קיימים','הכי קל למכור למי שכבר קנה.'],
 ['העסק נראה חובבני','צבעים וגופן קבועים','עקביות משדרת מקצועיות.'],
 ['מוכרים רק לשכונה','משלוחים וחנות אונליין','הלקוחות כבר בטלפון. תהיו שם.'],
 ['נוטשים באמצע ההזמנה','תשלום פשוט בשלב אחד','כל שדה מיותר מאבד לקוחות.'],
 ['אף אחד לא צופה בסרטונים','3 שניות ראשונות חזקות','אם הפתיחה משעממת, גוללים הלאה.'],
 ['לקוחות מחכים לתשובה ומוותרים','מענה אוטומטי AI','בוט חכם עונה מיד, גם בלילה, ואתה מטפל רק במה שחשוב.']
];
var LV=[['e','קל','6 זוגות, הצצה בהתחלה'],['m','בינוני','8 זוגות'],['h','קשה','10 זוגות']],NP={e:6,m:8,h:10};
var cfg=ld('mem-cfg',{lv:'e'}),G=Gen(),st;
function setup(){G.next();
 root.innerHTML='<div class="p3-card p3-setup"><h3>משחק זיכרון: בעיה ופתרון</h3><p class="p3-lead">הופכים שני קלפים. בעיה והפתרון שלה הם זוג.</p>'+opts('lv',LV,cfg.lv)+'<button class="btn p3-go" type="button">מתחילים ←</button></div>';
 pickable(root,cfg);$('.p3-go',root).onclick=function(){sv('mem-cfg',cfg);start()}}
function start(){G.next();
 var n=NP[cfg.lv],ps=shuf(PAIRS.map(function(p,i){return i})).slice(0,n),cards=[];
 ps.forEach(function(i){cards.push({i:i,k:'p'},{i:i,k:'s'})});cards=shuf(cards);
 st={cards:cards,open:[],done:0,moves:0,t:0,lock:false,n:n};
 root.innerHTML=bar('מהלכים <b id="mem-mv">0</b> · זוגות <b id="mem-dn">0</b>/'+n+' · <b id="mem-t">0:00</b>')+
  '<div class="mem-grid mem-'+cfg.lv+'">'+cards.map(function(c,j){var p=PAIRS[c.i];
   return '<button type="button" class="mem-c" data-j="'+j+'" aria-label="קלף סגור"><span class="mem-in"><span class="mem-f mem-back"><img src="img/citi-badge-hq.webp" alt="" loading="lazy"></span><span class="mem-f mem-face '+(c.k==='p'?'mem-p':'mem-s')+'"><small>'+(c.k==='p'?'בעיה':'פתרון')+'</small>'+esc(c.k==='p'?p[0]:p[1])+'</span></span></button>'}).join('')+
  '</div><p class="mem-tip" id="mem-tip" aria-live="polite">&nbsp;</p>';
 wire(root,start,setup);
 var grid=$('.mem-grid',root);grid.onclick=function(e){var b=e.target.closest('.mem-c');if(b)flip(b)};
 if(cfg.lv==='e'){st.lock=true;[].forEach.call(grid.children,function(b){b.classList.add('up')});G.later(function(){[].forEach.call(grid.children,function(b){b.classList.remove('up')});st.lock=false},1800)}
 G.every(function(){st.t++;var t=$('#mem-t');if(t)t.textContent=mmss(st.t)},1000)}
function flip(b){if(st.lock||b.classList.contains('up'))return;var c=st.cards[+b.dataset.j];
 b.classList.add('up');b.setAttribute('aria-label',(c.k==='p'?'בעיה: ':'פתרון: ')+(c.k==='p'?PAIRS[c.i][0]:PAIRS[c.i][1]));st.open.push(b);
 if(st.open.length<2)return;
 st.moves++;$('#mem-mv').textContent=st.moves;var a=st.open[0],z=st.open[1],ca=st.cards[+a.dataset.j],cz=st.cards[+z.dataset.j];st.open=[];
 if(ca.i===cz.i){a.classList.add('ok');z.classList.add('ok');st.done++;$('#mem-dn').textContent=st.done;
  var tip=$('#mem-tip');tip.innerHTML='<b>'+esc(PAIRS[ca.i][0])+' ← '+esc(PAIRS[ca.i][1])+'.</b> '+esc(PAIRS[ca.i][2]);tip.classList.remove('pop');void tip.offsetWidth;tip.classList.add('pop');
  if(st.done===st.n)G.later(end,900)}
 else{st.lock=true;a.classList.add('no');z.classList.add('no');G.later(function(){a.classList.remove('up','no');z.classList.remove('up','no');a.setAttribute('aria-label','קלף סגור');z.setAttribute('aria-label','קלף סגור');st.lock=false},950)}}
function end(){var n=st.n,m=st.moves,s=m<=n*1.5?3:m<=n*2.2?2:1,k='mem-best-'+cfg.lv,b=ld(k,0),rec=!b||m<b;if(rec)sv(k,m);G.next();
 root.innerHTML='<div class="p3-card p3-end"><h3>כל הזוגות נמצאו!</h3>'+stars(s)+'<p><b>'+m+'</b> מהלכים · '+mmss(st.t)+'</p><p class="p3-rec">'+(rec?'שיא חדש!':'השיא שלך: '+b+' מהלכים')+'</p>'+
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
var STG=[['eq','🧰','ציוד','מה צריך לקנות בהתחלה?'],['pp','🤝','אנשים','עם מי כדאי לדבר?'],['rg','📋','רישום','מה מסדרים מול הרשויות?'],['br','🎨','מיתוג','איך העסק ייראה?'],['ad','📣','פרסום','איפה מפרסמים?']];
var X0=['משקיע הון סיכון',0,'עסק קטן מתחיל בהון עצמי. משקיעים מחפשים סטארט־אפים.'],X1=['כתב בעיתון ארצי',0,'מוקדם מדי. קודם לקוחות מרוצים, אחר כך כתבות.'];
var PP=[['רואה חשבון או יועץ מס',1,'יעזור לבחור עוסק פטור או מורשה, ויחסוך טעויות יקרות.'],['סוכן ביטוח',1,'ביטוח לציוד ואחריות מקצועית, עוד לפני הלקוח הראשון.'],['בעלי עסקים ותיקים בתחום',1,'שיחת קפה אחת חוסכת חודשים של ניסיון וטעייה.']];
var RG=[['פתיחת תיק במע״מ: עוסק פטור או מורשה',1,'חובה לפני הקבלה הראשונה.'],['רישום במס הכנסה ובביטוח לאומי כעצמאי',1,'בלי רישום יש קנסות וחובות.'],['חשבון בנק נפרד לעסק',1,'רואים בקלות מה נכנס ומה יצא.'],['לפתוח חברה בע״מ כבר ביום הראשון',0,'בדרך כלל מתחילים כעוסק. חברה שווה בדיקה כשההכנסות גדלות.'],['לרשום פטנט על שם העסק',0,'על שם לא רושמים פטנט. סימן מסחר אפשר, ובהמשך.']];
var BR=[['שם קצר שקל לזכור ולאיית',1,'אם צריך לאיית בטלפון, מאבדים לקוחות.'],['לוגו פשוט שנראה טוב גם קטן',1,'הוא יופיע בפרופיל, בכרטיס ובמדבקה.'],['משפט אחד שאומר מה מקבלים',1,'"צילומי משפחה טבעיים, בלי פוזות" עדיף על "צילום מקצועי".'],['תמונות אמיתיות מהעבודה',1,'תמונות מאגר נראות כמו כולם.'],['לוגו עם 5 צבעים ו־3 גופנים',0,'עמוס נראה חובבני. צבע או שניים מספיקים.'],['סלוגן באנגלית מסובכת',0,'מדברים בשפה של הלקוחות.']];
var LIC=['לבדוק ברשות המקומית אם צריך רישיון עסק',1,'לחלק מהעסקים, במיוחד מזון וטיפולים, יש דרישות מיוחדות.'];
var BIZ={
 ph:{n:'צילום',e:'📷',eq:[['מצלמה טובה ושתי עדשות',1,'הכלי המרכזי. אפשר להתחיל ממצלמה משומשת טובה.'],['כרטיסי זיכרון וגיבוי בענן',1,'תמונות של לקוח שנמחקו = לקוח שלא חוזר.'],['תוכנה לעריכת תמונות',1,'עריכה טובה היא חצי מהתוצאה.'],['פלאש או תאורה ניידת',1,'באולם או בערב, בלי אור אין תמונה.'],['סטודיו שכור בחוזה לשנתיים',0,'מוקדם מדי. מתחילים בצילומי חוץ ובבית הלקוח.'],['רחפן מקצועי ב־15,000 ₪',0,'נחמד, אבל לא זה מה שיביא את הלקוחות הראשונים.']],
  pp:['מעצבי אירועים ואולמות',1,'הם ממליצים על צלמים כל יום.'],
  ad:[['אינסטגרם עם תמונות מהעבודה',1,'צלם נמכר דרך התמונות שלו.'],['פרופיל עסק בגוגל',1,'מי שמחפש "צלם בירושלים" ימצא אותך.'],['לבקש מכל לקוח המלצה',1,'פה לאוזן הוא הפרסום הכי חזק.'],['קבוצות פייסבוק של הורים ואירועים',1,'שם בדיוק שואלים "מי מכיר צלם?".'],['שלט חוצות בכביש ראשי',0,'יקר מאוד ולא ממוקד.'],['פרסומת ברדיו ארצי',0,'משלמים על כל הארץ, כשהלקוחות בעיר שלך.']]},
 bk:{n:'מאפייה ביתית',e:'🥐',eq:[['תנור איכותי',1,'התנור קובע את התוצאה.'],['מיקסר וכלי אפייה',1,'חוסך שעות עבודה בכל שבוע.'],['אריזות יפות עם מדבקה',1,'האריזה היא הפרסומת שיוצאת מהבית.'],['מקרר ומקום אחסון נקי',1,'בטיחות מזון קודם לכל.'],['מאפייה תעשייתית שכורה',0,'מתחילים קטן ובודקים ביקוש.'],['משאית קירור',0,'בהתחלה משלוחים ברכב פרטי או עם שליח.']],
  pp:['ספקי חומרי גלם',1,'מחיר טוב לקמח ולחמאה = רווח.'],
  ad:[['קבוצות וואטסאפ של השכונה',1,'הלקוחות הראשונים גרים לידך.'],['אינסטגרם עם סרטוני אפייה',1,'בצק תופח מוכר לבד.'],['טעימות בשוק או באירוע קהילתי',1,'מי שטעם, קונה.'],['פרופיל עסק בגוגל',1,'"מאפייה קרוב אליי" מחפשים כל יום.'],['מודעה בעיתון ארצי',0,'יקר, ורוב הקוראים רחוקים מדי למשלוח.'],['שלט חוצות',0,'יקר מאוד ולא ממוקד.']]},
 cs:{n:'קוסמטיקה',e:'💅',eq:[['מיטת טיפולים נוחה',1,'לקוחה שנוח לה חוזרת.'],['חומרים איכותיים',1,'התוצאה על הפנים של הלקוחה היא הפרסומת.'],['ציוד חיטוי ועיקור',1,'היגיינה היא אמון.'],['תאורה טובה לחדר',1,'גם לטיפול וגם לתמונות לפני ואחרי.'],['מכשיר לייזר ב־80,000 ₪',0,'השקעה ענקית לפני שיש קהל.'],['קליניקה בקניון',0,'שכירות גבוהה. מתחילים בחדר בבית או בחדר משותף.']],
  pp:['ספק חומרים מקצועי',1,'מחיר טוב והדרכה על מוצרים חדשים.'],
  ad:[['אינסטגרם עם לפני ואחרי',1,'התוצאה מדברת לבד.'],['פרופיל עסק בגוגל עם ביקורות',1,'ביקורות הן הסיבה לבחור דווקא בך.'],['כרטיס "הביאי חברה"',1,'לקוחה מרוצה מביאה עוד לקוחה.'],['שיתוף פעולה עם ספרית או מאפרת',1,'אותו קהל, הפניות הדדיות.'],['פרסומת בטלוויזיה',0,'יקר מאוד ולא ממוקד.'],['פליירים בכל העיר',0,'מפוזר מדי. עדיף ממוקד בשכונה.']]},
 ft:{n:'מאמן כושר',e:'🏋️',eq:[['גומיות, משקולות קטנות ומזרן',1,'ציוד נייד שמגיע ללקוח.'],['תעודת מאמן מוסמך',1,'בלי הסמכה אין ביטוח ואין אמון.'],['אפליקציה למעקב אחרי לקוחות',1,'מתאמן שרואה התקדמות ממשיך.'],['רמקול קטן',1,'אימון עם מוזיקה עובר מהר.'],['חדר כושר שלם בבית',0,'מתחילים בפארקים ובבתי לקוחות.'],['500 חולצות ממותגות',0,'כמה חולצות מספיקות. 500 יישארו בארון.']],
  pp:['פיזיותרפיסט או תזונאית',1,'הפניות הדדיות = לקוחות.'],
  ad:[['סרטונים קצרים של תרגילים',1,'ערך חינמי בונה אמון.'],['אימון ניסיון בחינם',1,'הדרך הכי קלה לגרום למישהו להתחיל.'],['פרופיל עסק בגוגל',1,'"מאמן כושר אישי" + שם העיר.'],['שיתוף פעולה עם חנות ספורט',1,'הלקוחות שלה הם הלקוחות שלך.'],['שלט חוצות',0,'יקר מאוד ולא ממוקד.'],['פרסומת ברדיו ארצי',0,'משלמים על כל הארץ.']]},
 sh:{n:'חנות אונליין',e:'🛍️',eq:[['פלטפורמה מוכנה לחנות',1,'לא צריך לבנות מאפס.'],['סליקת אשראי',1,'בלי תשלום קל, אין מכירה.'],['צילום מוצרים טוב',1,'באונליין התמונה היא המוכר.'],['אריזות ומדבקות למשלוח',1,'פתיחת החבילה היא חלק מהחוויה.'],['מחסן גדול',0,'מתחילים ממלאי קטן בבית.'],['אפליקציה ייעודית',0,'אתר טוב בטלפון מספיק בהתחלה.']],
  pp:['חברת שליחויות',1,'משלוח מהיר ואמין הוא חצי מהחוויה.'],
  ad:[['אינסטגרם וטיקטוק עם המוצרים',1,'שם הקונים גוללים.'],['ממומן קטן וממוקד ברשתות',1,'מתחילים מסכום קטן ביום ובודקים מה עובד.'],['רשימת דיוור ללקוחות',1,'מי שקנה פעם יקנה שוב, אם תזכירו לו.'],['משפיענים קטנים בתחום',1,'קהל קטן אבל נאמן, ובמחיר שפוי.'],['שלט חוצות',0,'לא מוביל לקנייה באתר.'],['פרסומת בטלוויזיה',0,'יקר מאוד לעסק בתחילת הדרך.']]},
 gn:{n:'עסק אחר',e:'💼',eq:[['טלפון ומחשב שעובדים טוב',1,'כלי העבודה הבסיסיים של כל עסק.'],['תוכנה להפקת קבלות',1,'חובה מהיום הראשון, וחוסכת כאב ראש.'],['הכלים הבסיסיים של המקצוע',1,'רק מה שצריך בשביל הלקוח הראשון.'],['אתר או דף נחיתה פשוט',1,'מקום אחד שמסביר מה אתם עושים.'],['משרד מפואר במרכז העיר',0,'הוצאה קבועה גדולה לפני שיש הכנסה.'],['הציוד הכי יקר בשוק',0,'משדרגים כשיש לקוחות, לא לפני.']],
  pp:['ספקים בתחום',1,'מחירים טובים ותנאי תשלום נוחים.'],
  ad:[['פרופיל עסק בגוגל',1,'חינם, ומופיע למי שמחפש עכשיו.'],['רשתות חברתיות עם תוכן מהעבודה',1,'מראים, לא רק מספרים.'],['לבקש המלצה מכל לקוח',1,'פה לאוזן הוא הפרסום הכי חזק.'],['קבוצות פייסבוק ווואטסאפ מקומיות',1,'הלקוחות הראשונים קרובים.'],['שלט חוצות',0,'יקר מאוד ולא ממוקד.'],['פרסומת בטלוויזיה',0,'יקר מאוד לעסק בתחילת הדרך.']]}
};
var BL=[['ph','📷 צילום'],['bk','🥐 מאפייה ביתית'],['cs','💅 קוסמטיקה'],['ft','🏋️ מאמן כושר'],['sh','🛍️ חנות אונליין'],['gn','💼 עסק אחר']];
var LV=[['e','מתחיל','כתוב כמה צריך לבחור'],['m','מתקדם','לא כתוב כמה']];
var cfg=ld('bld-cfg',{b:'ph',lv:'e'}),G=Gen(),st;
function opts4(b,k){var B=BIZ[b];
 if(k==='eq')return B.eq;if(k==='ad')return B.ad;if(k==='br')return BR;
 if(k==='pp')return PP.concat([B.pp,X0,X1]);
 return RG.slice(0,3).concat([LIC],RG.slice(3))}
function setup(){G.next();
 root.innerHTML='<div class="p3-card p3-setup"><h3>בונים עסק</h3><p class="p3-lead">בוחרים עסק, ועוברים 5 שלבים: מה קונים, עם מי מדברים, מה מסדרים, איך נראים ואיפה מפרסמים.</p><h4>איזה עסק פותחים?</h4>'+opts('b',BL,cfg.b)+'<h4>רמה</h4>'+opts('lv',LV,cfg.lv)+'<button class="btn p3-go" type="button">מתחילים ←</button></div>';
 pickable(root,cfg);$('.p3-go',root).onclick=function(){sv('bld-cfg',cfg);start()}}
function start(){G.next();st={s:0,pts:0,max:0,plan:[],decks:STG.map(function(s){return shuf(opts4(cfg.b,s[0]))})};stage()}
function road(){return '<ol class="bld-road">'+STG.map(function(s,i){return '<li class="'+(i<st.s?'dn':i===st.s?'cur':'')+'"><span>'+s[1]+'</span><small>'+s[2]+'</small></li>'}).join('')+'</ol>'}
function stage(){var S=STG[st.s],d=st.decks[st.s],need=d.filter(function(o){return o[1]}).length,B=BIZ[cfg.b];
 root.innerHTML=bar(B.e+' '+B.n+' · שלב <b>'+(st.s+1)+'</b>/5 · ניקוד <b id="bld-sc">'+st.pts+'</b>')+road()+
  '<div class="p3-card bld-q"><h3>'+S[1]+' '+S[3]+'</h3><p class="p3-lead">'+(cfg.lv==='e'?'בחרו '+need+' דברים נכונים.':'בחרו את כל מה שנכון לעסק בתחילת הדרך.')+'</p>'+
  '<div class="bld-ops">'+d.map(function(o,i){return '<button type="button" class="bld-o" data-i="'+i+'" aria-pressed="false"><span class="bld-ck"></span><b>'+esc(o[0])+'</b><small class="bld-why"></small></button>'}).join('')+'</div>'+
  '<div class="bld-act"><button class="btn p3-go bld-chk" type="button" disabled>בודקים ✓</button><span class="bld-cnt" id="bld-cnt"></span></div></div>';
 wire(root,start,setup);
 var ops=$('.bld-ops',root),chk=$('.bld-chk',root),checked=false;
 function cnt(){var k=ops.querySelectorAll('.on').length;chk.disabled=!k;$('#bld-cnt').textContent=k?'נבחרו '+k+(cfg.lv==='e'?' מתוך '+need:''):''}
 ops.onclick=function(e){if(checked)return;var b=e.target.closest('.bld-o');if(!b)return;b.classList.toggle('on');b.setAttribute('aria-pressed',b.classList.contains('on'));cnt()};
 chk.onclick=function(){if(checked)return;checked=true;var got=0;
  [].forEach.call(ops.children,function(b){var o=d[+b.dataset.i],on=b.classList.contains('on'),right=on===!!o[1];if(right)got++;
   b.classList.add(o[1]?(on?'r-ok':'r-miss'):(on?'r-bad':'r-skip'));$('.bld-why',b).textContent=(o[1]?(on?'✓ ':'חסר: '):(on?'✗ ':'✓ דילגת. '))+o[2];if(o[1])st.plan.push([st.s,o[0]])});
  st.pts+=got;st.max+=d.length;$('#bld-sc').textContent=st.pts;
  var msg=got===d.length?'מושלם!':got>=d.length-1?'כמעט מושלם':got>=d.length-3?'לא רע':'יש מה ללמוד כאן';
  $('#bld-cnt').textContent=msg+' · '+got+'/'+d.length;
  chk.textContent=st.s===STG.length-1?'לתוכנית העסק ←':'לשלב הבא ←';chk.onclick=function(){st.s++;if(st.s<STG.length){stage();var r=document.getElementById('bld');if(r.getBoundingClientRect().top<0)r.scrollIntoView({block:'start'})}else end()};chk.focus({preventScroll:true})}}
function end(){G.next();var B=BIZ[cfg.b],p=st.max?st.pts/st.max:0,s=p>=.9?3:p>=.7?2:1,k='bld-best-'+cfg.b,b=ld(k,0),pc=Math.round(p*100),rec=pc>b;if(rec)sv(k,pc);
 var plan=STG.map(function(S,i){return '<li><b>'+S[1]+' '+S[2]+'</b><ul>'+st.plan.filter(function(x){return x[0]===i}).map(function(x){return '<li>'+esc(x[1])+'</li>'}).join('')+'</ul></li>'}).join('');
 var txt=STG.map(function(S,i){return S[2]+': '+st.plan.filter(function(x){return x[0]===i}).map(function(x){return x[1]}).join(', ')}).join('\n');
 root.innerHTML='<div class="p3-card p3-end bld-end"><h3>'+B.e+' '+(s===3?'העסק מוכן לפתיחה!':s===2?'בדרך הנכונה':'כדאי להתייעץ לפני שפותחים')+'</h3>'+stars(s)+'<p>ניקוד <b>'+pc+'%</b> · '+(rec?'שיא חדש!':'השיא שלך: '+b+'%')+'</p>'+
  '<h4>רשימת הצעדים שלך: '+esc(B.n)+'</h4><ol class="bld-plan">'+plan+'</ol><p class="bld-note">רשימה כללית ללמידה. לפני שפותחים עסק, כדאי לבדוק את הפרטים עם רואה חשבון.</p>'+
  '<p class="p3-biz">המיתוג והפרסום? כאן יוסי נכנס לתמונה.</p>'+endBtns('שלום יוסי, שיחקתי ב"בונים עסק" באתר. אני פותח עסק ('+B.n+') ואשמח לעזרה במיתוג ובפרסום.\n\n'+txt)+'</div>';
 wire(root,start,setup)}
setup();
})();
})();
