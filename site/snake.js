/* ===== משחק: נחש הקשרים ===== */
(function(){
var root=document.getElementById('sn');if(!root)return;
// מוצר: [שם, אימוג׳י, קטגוריות]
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
var N=14,ON_BOARD=6,KEY='sn-best';
root.innerHTML=
 '<div class="sn-top"><p class="sn-st">ניקוד <b id="sn-sc">0</b> · אורך <b id="sn-len">3</b> · שיא <b id="sn-best">0</b></p>'+
 '<button class="btn" id="sn-go" type="button">▶ התחלה</button></div>'+
 '<p class="sn-cat" id="sn-cat">בוחרים מוצר ראשון, וממנו ממשיכים רק למוצרים מאותו תחום.</p>'+
 '<div class="sn-wrap"><canvas id="sn-cv" aria-label="לוח המשחק"></canvas><p class="sn-msg" id="sn-msg" role="status"></p>'+
 '<div class="sn-ov" id="sn-ov"><div><h3>נחש הקשרים</h3><p>אוכלים מוצר, ואז רק מוצרים מאותו תחום.<br>מוצר עם שני תחומים פותח מעבר: 💿 ← 🎸 ← 🥁 ← 🪩 ← 💍<br>נכון: הנחש גדל. לא קשור: הנחש מתקצר.</p><button class="btn" id="sn-go2" type="button">▶ יאללה</button></div></div></div>'+
  '<div class="sn-pad" aria-label="כיוונים"><button type="button" data-d="u" aria-label="למעלה">▲</button><button type="button" data-d="l" aria-label="שמאלה">◀</button><button type="button" data-d="d" aria-label="למטה">▼</button><button type="button" data-d="r" aria-label="ימינה">▶</button></div>'+
 '<div class="sn-chain" id="sn-chain"></div>'+
 '<div class="sn-leg" id="sn-leg"></div>'+
 '<p class="sn-help">מקשי חיצים, החלקה על הלוח או הכפתורים. אפשר לעבור דרך הקירות, רק לא לנגוס בעצמכם.</p>';
var cv=document.getElementById('sn-cv'),cx=cv.getContext('2d'),$=function(i){return document.getElementById(i)};
var snake,dir,nextDir,items,tags,score,chain,timer=null,alive=false,speed,best=0,flash=0;
try{best=+localStorage.getItem(KEY)||0}catch(e){}
$('sn-best').textContent=best;
var D={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]};
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function ok(it){return !tags||it[2].some(function(t){return tags.indexOf(t)>-1})}
function busy(x,y){return snake.some(function(s){return s[0]===x&&s[1]===y})||items.some(function(o){return o.x===x&&o.y===y})}
function place(it){
 var h=snake[0],x,y,k=0;
 do{x=Math.floor(Math.random()*N);y=Math.floor(Math.random()*N);k++}
 while(k<500&&(busy(x,y)||Math.abs(x-h[0])+Math.abs(y-h[1])<3));
 items.push({x:x,y:y,it:it})}
function fill(){
 var used=items.map(function(o){return o.it}).concat(chain.map(function(c){return c}));
 var free=ITEMS.filter(function(i){return used.indexOf(i)<0});
 if(free.length<4)free=ITEMS.filter(function(i){return items.every(function(o){return o.it!==i})});
 var good=items.filter(function(o){return ok(o.it)}).length;
 while(good<2&&items.length<ON_BOARD){var g=free.filter(ok);if(!g.length)break;var p=rnd(g);free.splice(free.indexOf(p),1);place(p);good++}
 while(items.length<ON_BOARD){var b=tags?free.filter(function(i){return !ok(i)}):free;if(!b.length)b=free;var q=rnd(b);free.splice(free.indexOf(q),1);place(q)}
}
function legend(){
 $('sn-leg').innerHTML=items.map(function(o){return '<span>'+o.it[1]+' '+o.it[0]+'</span>'}).join('')}
function hud(){
 $('sn-sc').textContent=score;$('sn-len').textContent=snake.length;
 $('sn-cat').innerHTML=tags?'ממשיכים בתחום: '+tags.map(function(t){return '<b>'+t+'</b>'}).join(' או '):'בוחרים מוצר ראשון, וממנו ממשיכים רק למוצרים מאותו תחום.';
 $('sn-chain').innerHTML=chain.slice(-8).map(function(c){return '<span title="'+c[0]+'">'+c[1]+'</span>'}).join('<i>←</i>')}
var mt;function msg(t,c){var m=$('sn-msg');m.textContent=t;m.className='sn-msg '+(t?'on ':'')+(c||'');clearTimeout(mt);if(t)mt=setTimeout(function(){m.classList.remove('on')},2200)}
function start(){
 var c=Math.floor(N/2);snake=[[c,c],[c,c+1],[c,c+2]];dir=nextDir='u';items=[];tags=null;score=0;chain=[];speed=230;flash=0;
 fill();legend();hud();msg('');$('sn-ov').hidden=true;alive=true;$('sn-go').textContent='↻ מההתחלה';
 clearTimeout(timer);if(matchMedia('(pointer:coarse)').matches){var tb=root.getBoundingClientRect().top+scrollY-(document.querySelector('header')||{offsetHeight:70}).offsetHeight-6;scrollTo({top:tb,behavior:'smooth'})}loop()}
function over(t){
 alive=false;clearTimeout(timer);
 if(score>best){best=score;try{localStorage.setItem(KEY,best)}catch(e){}$('sn-best').textContent=best}
 $('sn-ov').innerHTML='<div><h3>'+t+'</h3><p>ניקוד: <b>'+score+'</b> · שרשרת: '+(chain.map(function(c){return c[1]}).join(' ')||'—')+'</p><button class="btn" id="sn-go2" type="button">↻ עוד פעם</button></div>';
 $('sn-ov').hidden=false;$('sn-go2').onclick=start;draw()}
function step(){
 dir=nextDir;var h=snake[0],d=D[dir],x=(h[0]+d[0]+N)%N,y=(h[1]+d[1]+N)%N;
 if(snake.slice(0,-1).some(function(s){return s[0]===x&&s[1]===y}))return over('אופס, נגסת בעצמך');
 snake.unshift([x,y]);
 var i=items.findIndex(function(o){return o.x===x&&o.y===y});
 if(i<0){snake.pop();return}
 var o=items.splice(i,1)[0],it=o.it;
 if(ok(it)){
  var prev=tags;score++;chain.push(it);tags=it[2].slice();speed=Math.max(120,speed-6);flash=1;
  var opened=prev?tags.filter(function(t){return prev.indexOf(t)<0}):[];
  msg(it[1]+' '+it[0]+(opened.length?' פותח מעבר ל: '+opened.join(', ')+'!':' ✓'),'good');
  items=[];fill();
 }else{
  snake.pop();snake.pop();flash=-1;
  msg(it[1]+' '+it[0]+' לא קשור ל'+tags.join(' או ל')+'. הנחש התקצר','bad');
  if(snake.length<2)return over('הנחש נגמר');
  fill();
 }
 legend();hud()}
function loop(){if(!alive)return;if(root.closest('.pg').hidden){pause();return}step();draw();if(alive)timer=setTimeout(loop,speed)}
function size(){
 var w=Math.min(root.clientWidth,560,matchMedia('(pointer:coarse)').matches?Math.max(250,innerHeight-345):Math.max(320,innerHeight-200));if(!w)return;var r=Math.min(devicePixelRatio||1,2);
 cv.style.width=cv.style.height=w+'px';cv.width=cv.height=Math.round(w*r);draw()}
function rr(x,y,w,h,r){cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath()}
function draw(){
 var W=cv.width,c=W/N;cx.clearRect(0,0,W,W);
 for(var a=0;a<N;a++)for(var b=0;b<N;b++){cx.fillStyle=(a+b)%2?'rgba(255,236,160,.05)':'rgba(255,236,160,.02)';cx.fillRect(a*c,b*c,c,c)}
 if(!snake)return;
 cx.textAlign='center';cx.textBaseline='middle';cx.font=Math.round(c*.72)+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
 items.forEach(function(o){cx.fillStyle='rgba(255,255,255,.1)';rr(o.x*c+2,o.y*c+2,c-4,c-4,c*.3);cx.fill();cx.fillStyle='#fff';cx.fillText(o.it[1],o.x*c+c/2,o.y*c+c/2+c*.04)});
 var col=flash>0?'#58D68D':flash<0?'#ff8a80':'#FFC846';
 snake.forEach(function(s,k){var p=k?c*.12:c*.04;cx.fillStyle=k?col:'#FFECA0';cx.globalAlpha=k?Math.max(.45,1-k*.04):1;rr(s[0]*c+p,s[1]*c+p,c-2*p,c-2*p,c*.35);cx.fill()});
 cx.globalAlpha=1;
 var h=snake[0],d=D[dir],ex=h[0]*c+c/2+d[0]*c*.18,ey=h[1]*c+c/2+d[1]*c*.18;cx.fillStyle='#2A1A0E';
 [[-1],[1]].forEach(function(s){cx.beginPath();cx.arc(ex+d[1]*s[0]*c*.18,ey+d[0]*s[0]*c*.18,c*.08,0,7);cx.fill()});
 if(flash)flash=flash>0?flash-.5:flash+.5}
function turn(n){if(!alive)return;var a=D[n],b=D[dir];if(a[0]===-b[0]&&a[1]===-b[1])return;nextDir=n}
addEventListener('keydown',function(e){
 if(root.closest('.pg').hidden)return;
 var m={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',w:'u',s:'d',a:'l',d:'r'}[e.key];
 if(m&&alive){e.preventDefault();turn(m)}});
root.querySelectorAll('.sn-pad button').forEach(function(b){b.addEventListener('click',function(){turn(b.dataset.d)})});
var t0=null;
cv.addEventListener('touchstart',function(e){var t=e.touches[0];t0=[t.clientX,t.clientY]},{passive:true});
cv.addEventListener('touchmove',function(e){if(alive)e.preventDefault()},{passive:false});
cv.addEventListener('touchend',function(e){if(!t0)return;var t=e.changedTouches[0],dx=t.clientX-t0[0],dy=t.clientY-t0[1];t0=null;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;turn(Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u'))});
$('sn-go').onclick=start;$('sn-go2').onclick=start;
function pause(){if(alive){alive=false;clearTimeout(timer);$('sn-ov').innerHTML='<div><h3>הפסקה</h3><button class="btn" id="sn-go2" type="button">▶ ממשיכים</button></div>';$('sn-ov').hidden=false;$('sn-go2').onclick=function(){$('sn-ov').hidden=true;alive=true;loop()}}}
document.addEventListener('visibilitychange',function(){if(document.hidden)pause()});
addEventListener('hashchange',function(){if(root.closest('.pg').hidden)pause()});
addEventListener('resize',size);size();
})();
