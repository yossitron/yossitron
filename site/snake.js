/* ===== משחק: נחש הקשרים (3 סוגים) ===== */
(function(){
var root=document.getElementById('sn');if(!root)return;
// סוג א: מוצר למוצר. [שם, אימוג׳י, תחומים]
var ITEMS=[
 ['מחשב','💻',['מחשבים']],['עכבר','🖱️',['מחשבים']],['מקלדת','⌨️',['מחשבים','משרד']],['מדפסת','🖨️',['מחשבים','משרד']],
 ['דיסק','💿',['מחשבים','מוזיקה']],['אוזניות','🎧',['מוזיקה','מחשבים']],
 ['גיטרה','🎸',['מוזיקה']],['כינור','🎻',['מוזיקה']],['חצוצרה','🎺',['מוזיקה']],['תוף','🥁',['מוזיקה','ריקוד']],
 ['נעלי בלט','🩰',['ריקוד']],['כדור דיסקו','🪩',['ריקוד','חתונה']],
 ['טבעת','💍',['חתונה','תכשיטים']],['שמלת כלה','👰',['חתונה']],['עוגה','🎂',['חתונה','מטבח']],['זר פרחים','💐',['חתונה','פרחים']],
 ['יהלום','💎',['תכשיטים']],['שעון','⌚',['תכשיטים']],['צדף','🐚',['תכשיטים','ים']],
 ['צבעוני','🌷',['פרחים']],['חמנייה','🌻',['פרחים']],['עציץ','🪴',['פרחים']],
 ['עט','🖊️',['משרד']],['מספריים','✂️',['משרד']],['קפה','☕',['משרד','מטבח']],
 ['מחבת','🍳',['מטבח']],['סכו״ם','🍴',['מטבח']],['דג','🐟',['ים','מטבח']],
 ['שמשייה','⛱️',['ים']],['גלשן','🏄',['ים','ספורט']],
 ['כדורגל','⚽',['ספורט']],['כדורסל','🏀',['ספורט']],['אופניים','🚲',['ספורט']],['נעלי ספורט','👟',['ספורט']]
];
// סוג ב: בעיה ופתרון. [בעיה, אימוג׳י, פתרון, אימוג׳י]
var LIFE=[
 ['בן אדם צמא','🥵','מים','💧'],['מד הדלק על אפס','🚗','דלק','⛽'],['הטלפון על 1%','🪫','מטען','🔌'],
 ['יורד גשם','🌧️','מטרייה','☂️'],['חושך בחדר','🌑','נורה','💡'],['קר בחוץ','🥶','מעיל','🧥'],
 ['שמש מסנוורת','☀️','משקפי שמש','🕶️'],['עייפות','😴','מיטה','🛏️'],['הדלת נעולה','🚪','מפתח','🔑'],
 ['שריטה בברך','🦵','פלסטר','🩹'],['רצפה מלוכלכת','🫧','מטאטא','🧹'],['תינוק רעב','👶','בקבוק','🍼'],
 ['רעש מסביב','📢','אוזניות','🎧'],['ציור בלי צבע','🖼️','צבעים','🎨'],['בטן מקרקרת','😋','כריך','🥪'],
 ['מחר יש פגישה מוקדמת','📅','שעון מעורר','⏰'],['גלגל מפונצ׳ר','🛞','מפתח ברגים','🔧'],['ידיים מלוכלכות','🤲','סבון','🧼']
];
// סוג ג: בעיות של עסקים. [בעיה, אימוג׳י, פתרון, אימוג׳י, תובנה]
var BIZ=[
 ['אף אחד לא מכיר את העסק','🏪','קמפיין פרסום','📣','קודם צריך שידעו שאתם קיימים.'],
 ['עוברים ליד החנות ולא נכנסים','🚶','שלט בולט','🪧','שלט טוב מכניס את מי שכבר עובר ליד.'],
 ['הלקוחות לא זוכרים את השם','🤔','לוגו ומיתוג','🎨','מיתוג עקבי נחרט בזיכרון.'],
 ['נכנסים לאתר ויוצאים מהר','💻','טקסט שיווקי','✍️','קופי חד עונה על השאלה של הלקוח תוך שניות.'],
 ['שואלים כמה זה עולה ונעלמים','💬','תסריט שיחת מכירה','🗣️','מראים ערך לפני שמדברים על מחיר.'],
 ['אין עוקבים ברשתות','📱','סרטונים קצרים','🎬','וידאו קצר ואמיתי עוצר את הגלילה.'],
 ['לקוח קנה פעם אחת ולא חזר','🔁','מתנה ממותגת','🎁','ספל עם הלוגו מזכיר אתכם כל בוקר.'],
 ['המתחרה זול יותר','💸','בידול וסיפור','💎','כשיש סיפור, המחיר פחות חשוב.'],
 ['לקוחות חדשים לא סומכים','🤨','המלצות לקוחות','⭐','אנשים סומכים על אנשים.'],
 ['אף אחד לא פותח את הניוזלטר','📧','כותרת חזקה','📝','הכותרת מחליטה אם יקראו את השאר.'],
 ['אירוע נגמר ונשכח','🎪','חולצות ממותגות','👕','מוצר ממותג ממשיך לפרסם אחרי האירוע.'],
 ['הצוות מסביר כל פעם אחרת','🧩','מסר אחיד','🎯','מסר אחד ברור שכולם אומרים.']
];
var MODES={a:['🔗','מוצר למוצר','שרשרת של מוצרים קשורים. מוצר עם שני תחומים פותח מעבר.','קל'],
 b:['💡','בעיה ופתרון','בן אדם צמא? מים. מד דלק ריק? דלק.','בינוני'],
 c:['🚀','בעיות של עסקים','לכל בעיה בעסק יש פתרון שיווקי.','מתקדם']};
var N=14,ON_BOARD=6,WA='https://wa.me/972585671970?text='+encodeURIComponent('שלום יוסי, שיחקתי בנחש הקשרים באתר ויש לי בעיה בעסק שצריכה פתרון');
var EF='"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
root.innerHTML=
 '<div class="sn-top"><p class="sn-st"><span id="sn-mn"></span> · ניקוד <b id="sn-sc">0</b> · שיא <b id="sn-best">0</b></p>'+
 '<button class="btn" id="sn-menu" type="button">☰ סוג משחק</button></div>'+
 '<div class="sn-nw"><div class="sn-need" id="sn-need"></div><p class="sn-msg" id="sn-msg" role="status"></p></div>'+
 '<div class="sn-leg" id="sn-leg"></div>'+
 '<div class="sn-wrap" id="sn-wrap"><canvas id="sn-cv" aria-label="לוח המשחק"></canvas><div class="sn-ov" id="sn-ov"></div></div>'+
 '<div class="sn-pad" aria-label="כיוונים"><button type="button" data-d="l" aria-label="שמאלה">◀</button><button type="button" data-d="u" aria-label="למעלה">▲</button><button type="button" data-d="d" aria-label="למטה">▼</button><button type="button" data-d="r" aria-label="ימינה">▶</button></div>'+
 '<div class="sn-chain" id="sn-chain"></div>'+
 '<p class="sn-help">מקשי חיצים, החלקה על הלוח או הכפתורים. אפשר לעבור דרך הקירות, רק לא לנגוס בעצמכם.</p>';
var $=function(i){return document.getElementById(i)},cv=$('sn-cv'),cx=cv.getContext('2d');
var mode='a',snake=null,prev,dir,nextDir,items=[],tags,need,score=0,streak,chain=[],used,alive=false,speed,last=0,parts=[],shake=0,W=0;
var D={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]};
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function shuf(a){return a.slice().sort(function(){return Math.random()-.5})}
function best(m){try{return +localStorage.getItem('sn-best-'+(m||mode))||0}catch(e){return 0}}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function okA(it){return !tags||it[2].some(function(t){return tags.indexOf(t)>-1})}
function busy(x,y){return snake.some(function(s){return s[0]===x&&s[1]===y})||items.some(function(o){return o.x===x&&o.y===y})}
function place(o){var h=snake[0],x,y,k=0;
 do{x=Math.floor(Math.random()*N);y=Math.floor(Math.random()*N);k++}while(k<500&&(busy(x,y)||Math.abs(x-h[0])+Math.abs(y-h[1])<3));
 o.x=x;o.y=y;o.ph=Math.random()*6;items.push(o)}
function fill(){
 if(mode==='a'){
  var onb=items.map(function(o){return o.src}),done=chain.map(function(c){return c[0]}),free=ITEMS.filter(function(i){return onb.indexOf(i)<0&&done.indexOf(i[0])<0});
  if(free.length<6)free=ITEMS.filter(function(i){return onb.indexOf(i)<0});
  var good=items.filter(function(o){return okA(o.src)}).length;
  while(good<2&&items.length<ON_BOARD){var g=free.filter(okA);if(!g.length)break;var p=rnd(g);free.splice(free.indexOf(p),1);place({n:p[0],e:p[1],src:p});good++}
  while(items.length<ON_BOARD){var b=tags?free.filter(function(i){return !okA(i)}):free;if(!b.length)b=free;var q=rnd(b);free.splice(free.indexOf(q),1);place({n:q[0],e:q[1],src:q})}
 }else{
  var L=mode==='b'?LIFE:BIZ;
  if(!items.some(function(o){return o.src===need}))place({n:need[2],e:need[3],src:need});
  var dec=shuf(L.filter(function(p){return p!==need&&items.every(function(o){return o.src!==p})}));
  while(items.length<ON_BOARD&&dec.length){var d=dec.pop();place({n:d[2],e:d[3],src:d})}
 }}
function isGood(o){return mode==='a'?okA(o.src):o.src===need}
function newNeed(){var L=mode==='b'?LIFE:BIZ,f=L.filter(function(p){return used.indexOf(p)<0});if(!f.length){used=[];f=L.filter(function(p){return p!==need})}need=rnd(f);used.push(need)}
function hud(){
 if(!snake)return;
 $('sn-sc').textContent=score;$('sn-best').textContent=Math.max(best(),score);$('sn-mn').textContent=MODES[mode][0]+' '+MODES[mode][1];
 var nd=$('sn-need');
 if(mode==='a')nd.innerHTML='<span class="sn-ne">🔗</span><span><span class="sn-nl">'+(tags?'ממשיכים בתחום':'בוחרים מוצר ראשון')+'</span><b class="sn-nt">'+(tags?tags.map(esc).join(' או '):'כל מוצר שתרצו')+'</b></span>';
 else nd.innerHTML='<span class="sn-ne">'+need[1]+'</span><span><span class="sn-nl">'+(mode==='b'?'הבעיה':'הבעיה בעסק')+'</span><b class="sn-nt">'+esc(need[0])+'</b></span>';
 $('sn-leg').innerHTML=items.map(function(o){return '<span>'+o.e+' '+esc(o.n)+'</span>'}).join('');
 $('sn-chain').innerHTML=chain.slice(-9).map(function(c){return '<span title="'+esc(c[0])+'">'+c[1]+'</span>'}).join('<i>←</i>')}
function pop(){var nd=$('sn-need');nd.classList.remove('pop');void nd.offsetWidth;nd.classList.add('pop')}
var mt;function msg(t,c){var m=$('sn-msg');m.textContent=t;m.className='sn-msg on '+(c||'');clearTimeout(mt);mt=setTimeout(function(){m.classList.remove('on')},c==='bad'?1900:1500)}
function menu(){alive=false;
 var o=$('sn-ov');o.hidden=false;
 o.innerHTML='<div class="sn-modes"><h3>נחש הקשרים</h3><p class="sn-lead">שיווק טוב מחבר: בעיה לפתרון, ומוצר למוצר. בחרו סוג:</p>'+
  Object.keys(MODES).map(function(k){var m=MODES[k];return '<button type="button" class="sn-mode" data-m="'+k+'"><span class="sn-me">'+m[0]+'</span><span class="sn-mt"><b>'+m[1]+'</b><small>'+m[2]+'</small></span><span class="sn-lv sn-lv-'+k+'">'+m[3]+(best(k)?'<br>שיא '+best(k):'')+'</span></button>'}).join('')+'</div>';
 o.querySelectorAll('.sn-mode').forEach(function(b){b.onclick=function(){mode=b.dataset.m;start()}})}
function start(){
 var c=Math.floor(N/2);snake=[[c,c],[c,c+1],[c,c+2]];prev=snake.map(function(s){return s.slice()});dir=nextDir='u';
 items=[];tags=null;need=null;used=[];score=0;streak=0;chain=[];parts=[];speed=mode==='c'?260:230;
 if(mode!=='a')newNeed();
 fill();hud();pop();$('sn-ov').hidden=true;$('sn-msg').className='sn-msg';size();
 {var hd=document.querySelector('header'),tb=root.getBoundingClientRect().top+scrollY-(hd?hd.offsetHeight:70)-6;scrollTo({top:tb,behavior:'smooth'})}
 alive=true;last=performance.now()}
function over(t){
 alive=false;var b=best();if(score>b){try{localStorage.setItem('sn-best-'+mode,score)}catch(e){}}
 var rec=score>b&&score>0?'<p class="sn-rec">🏆 שיא חדש!</p>':'';
 var o=$('sn-ov');o.hidden=false;
 o.innerHTML='<div class="sn-end"><h3>'+t+'</h3>'+rec+'<p>ניקוד <b>'+score+'</b>'+(chain.length?'<br><span class="sn-ch">'+chain.map(function(c){return c[1]}).join(' ')+'</span>':'')+'</p>'+
  '<p class="sn-biz">'+(mode==='c'?'בדיוק ככה אני עובד: מזהה את הבעיה בעסק ומתאים לה פתרון.':'בשיווק זה אותו דבר: מבינים מה הלקוח צריך, ומחברים לו את הפתרון הנכון.')+'</p>'+
  '<div class="sn-btns"><button class="btn sn-again" type="button">↻ עוד פעם</button><button class="btn sn-sw" type="button">☰ סוג אחר</button></div>'+
  '<div class="sn-btns"><a class="btn sn-wa" href="'+WA+'" target="_blank" rel="noopener">💬 יש לי בעיה בעסק</a><a class="btn sn-cat" href="#pg-brand">🎨 קטלוג המיתוג</a></div></div>';
 o.querySelector('.sn-again').onclick=start;o.querySelector('.sn-sw').onclick=menu;$('sn-best').textContent=Math.max(b,score)}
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
  streak++;var pts=1+Math.floor(streak/3);score+=pts;speed=Math.max(115,speed-5);chain.push([o.n,o.e]);
  burst(x,y,true,'+'+pts+(streak>=3?' 🔥':''));
  if(mode==='a'){var pv=tags;tags=o.src[2].slice();var op=pv?tags.filter(function(t){return pv.indexOf(t)<0}):[];
   msg(o.e+' '+o.n+(op.length?' פותח מעבר ל'+op.join(' ול')+'!':' ✓')+(streak>=3?' · רצף '+streak:''),'good')}
  else{msg(need[1]+' ← '+o.e+' '+(mode==='c'?need[4]:o.n+'. נכון!')+(streak>=3?' · רצף '+streak:''),'good');newNeed()}
  items=[];fill();hud();pop();
 }else{
  streak=0;snake.pop();prev.pop();snake.pop();prev.pop();shake=1;burst(x,y,false,'−1');
  msg(o.e+' '+o.n+(mode==='a'?' לא שייך ל'+tags.join(' או ל'):' לא פותר את "'+need[0]+'"')+'. הנחש התקצר','bad');
  if(snake.length<2)return over('הנחש נגמר');
  fill();hud();
 }}
function size(){
 var cw=Math.min(root.clientWidth,560);if(!cw)return;
 var top=cv.getBoundingClientRect().top-root.getBoundingClientRect().top,w;
 if(matchMedia('(pointer:coarse)').matches){var hd=document.querySelector('header'),tb=document.querySelector('.tabbar');
  w=innerHeight-(hd?hd.offsetHeight:70)-(tb?tb.offsetHeight:0)-top-(root.querySelector('.sn-pad').offsetHeight||0)-24}else w=innerHeight-(document.querySelector('header')||{offsetHeight:70}).offsetHeight-top-60;
 w=Math.round(Math.max(240,Math.min(cw,w)));var r=Math.min(devicePixelRatio||1,2);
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
  cx.font=Math.round(c*.74*s)+'px '+EF;cx.fillStyle='#fff';cx.fillText(o.e,cxp,cyp+c*.05)});
 var P=snake.map(function(s,k){var p=prev[k]||s;return [lp(p[0],s[0],t)*c+c/2,lp(p[1],s[1],t)*c+c/2]}),n=P.length;
 for(var k=n-1;k>=0;k--){var R=c*(.43-.13*k/Math.max(1,n-1)),hue=46-16*k/Math.max(1,n-1);
  if(k<n-1){var q=P[k+1];if(Math.abs(q[0]-P[k][0])<c*1.5&&Math.abs(q[1]-P[k][1])<c*1.5){cx.fillStyle='hsl('+hue+',95%,'+(58-8*k/n)+'%)';cx.beginPath();cx.arc((q[0]+P[k][0])/2,(q[1]+P[k][1])/2,R*.96,0,7);cx.fill()}}
  var sg=cx.createRadialGradient(P[k][0]-R*.35,P[k][1]-R*.35,R*.1,P[k][0],P[k][1],R);sg.addColorStop(0,'hsl('+hue+',100%,'+(k?78:88)+'%)');sg.addColorStop(1,'hsl('+hue+',90%,'+(50-10*k/n)+'%)');
  if(!k){cx.shadowColor='rgba(255,200,70,.8)';cx.shadowBlur=c*.6}
  cx.fillStyle=sg;cx.beginPath();cx.arc(P[k][0],P[k][1],k?R:c*.47,0,7);cx.fill();cx.shadowBlur=0}
 var d=D[dir],hx=P[0][0],hy=P[0][1];
 if(Math.sin(now/180)>.3){cx.strokeStyle='#F0476B';cx.lineWidth=c*.07;cx.lineCap='round';cx.beginPath();cx.moveTo(hx+d[0]*c*.42,hy+d[1]*c*.42);cx.lineTo(hx+d[0]*c*.66,hy+d[1]*c*.66);cx.stroke()}
 [-1,1].forEach(function(s){var ex=hx+d[0]*c*.14+d[1]*s*c*.19,ey=hy+d[1]*c*.14+d[0]*s*c*.19;cx.fillStyle='#fff';cx.beginPath();cx.arc(ex,ey,c*.12,0,7);cx.fill();cx.fillStyle='#1a1030';cx.beginPath();cx.arc(ex+d[0]*c*.04,ey+d[1]*c*.04,c*.065,0,7);cx.fill()});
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
function pause(){if(!alive)return;alive=false;var o=$('sn-ov');o.hidden=false;o.innerHTML='<div class="sn-end"><h3>הפסקה</h3><div class="sn-btns"><button class="btn sn-again" type="button">▶ ממשיכים</button></div></div>';
 o.querySelector('.sn-again').onclick=function(){o.hidden=true;alive=true;last=performance.now()}}
addEventListener('keydown',function(e){
 if(root.closest('.pg').hidden)return;
 var m={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',w:'u',s:'d',a:'l',d:'r'}[e.key];
 if(m&&alive){e.preventDefault();turn(m)}});
root.querySelectorAll('.sn-pad button').forEach(function(b){b.addEventListener('pointerdown',function(e){e.preventDefault();turn(b.dataset.d)})});
var t0=null;
cv.addEventListener('touchstart',function(e){var t=e.touches[0];t0=[t.clientX,t.clientY]},{passive:true});
cv.addEventListener('touchmove',function(e){if(alive)e.preventDefault()},{passive:false});
cv.addEventListener('touchend',function(e){if(!t0)return;var t=e.changedTouches[0],dx=t.clientX-t0[0],dy=t.clientY-t0[1];t0=null;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;turn(Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u'))});
$('sn-menu').onclick=menu;
document.addEventListener('visibilitychange',function(){if(document.hidden)pause()});
addEventListener('resize',function(){if(!alive)size()});
$('sn-mn').textContent=MODES.a[0]+' '+MODES.a[1];
size();menu();requestAnimationFrame(frame);
})();
