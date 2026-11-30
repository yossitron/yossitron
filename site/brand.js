/* קטלוג מוצרי מיתוג: 10 המוצרים המומלצים, בתלת מימד שמסתובב, עם שם העסק על התווית, ורשימת הצעת מחיר לוואטסאפ */
(function(){
'use strict';
var root=document.getElementById('brandcat');if(!root)return;
var WA='972585671970';
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* [מזהה, שם, תיאור, אפשרויות, כמות מינימום, רוחב פריים, גובה פריים, תוויות לפי זווית {זווית:[x,y,w,h,סיבוב]} באחוזים מהפריים] */
var P=[
 ['mug','כוס לשתייה חמה','ספל קרמיקה שהלקוח מחזיק כל בוקר, והלוגו איתו.',['קרמיקה','צבעונית מבפנים','כוס קסם שמשנה צבע','פורצלן מט'],24,132,125,{0:[23,44.5,29.6,24,0],1:[31.9,46.1,33.7,25.2,0]}],
 ['thermo','כוס תרמית לדרך','שומרת חום ונוסעת עם הלקוח לכל מקום.',['נירוסטה עם מכסה','350 מ״ל','500 מ״ל'],25,75,143,{0:[24,48,50,16,0],1:[24,48,50,16,0]}],
 ['tote','שקית בד','שקית לשימוש חוזר שמסתובבת בעיר שנים.',['כותנה','אלבד (בד לא ארוג)','יוטה'],50,104,168,{0:[26,58,48,16,0],1:[27,58,44,15,0]}],
 ['bag','שקית קניות איכותית','שקית נייר עבה עם ידיות חבל, לחנויות ומתנות.',['גימור מט','גימור מבריק','ידית חבל','ידית סרט'],250,109,125,{0:[24,55,50,15,0],1:[25,55,46,14,0]}],
 ['cards','כרטיסי ביקור','הדבר הראשון שנשאר ביד אחרי פגישה.',['מט','למינציה רכה','הטבעה בזהב','פינות עגולות'],100,129,91,{0:[33,44,32,20,0],1:[44,38,26,16,0]}],
 ['tshirt','חולצות','לצוות, לאירועים ולמכירה. הדפסה או רקמה.',['כותנה','דרייפיט','פולו','רקמה'],20,141,136,{0:[36,28,28,12,0]}],
 ['cap','כובע מצחייה','הלוגו בגובה העיניים של כל מי שעובר.',['רקמה','הדפסה','רשת מאחור'],25,147,100,{0:[34,38,32,14,0]}],
 ['pen','עטים ממותגים','המוצר הממותג הכי שימושי שיש.',['פלסטיק','מתכת','חריטה בלייזר'],100,133,89,{0:[34,40,32,10,-26]}],
 ['power','מטען נייד','מתנה שכולם משתמשים בה, והשם שלכם עליה.',['5,000 mAh','10,000 mAh','אלחוטי'],20,128,128,{0:[30,40,40,14,0]}],
 ['keys','מחזיק מפתחות','קטן, זול, ונשאר בכיס שנים.',['מתכת','עור','אקריליק'],50,72,126,{0:[22,66,56,14,0]}]
];
var QTY=[1,10,20,25,50,100,250,500,1000,2500];
var NAME='הלוגו שלך';
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function byId(id){for(var k=0;k<P.length;k++)if(P[k][0]===id)return P[k];return null}

/* תווית עם שם העסק על הפריים. גודל הגופן נמדד ביחידות של רוחב הסצנה */
function label(p,L){
 var t=NAME.length>14?NAME.slice(0,13)+'…':NAME,W=p[5],H=p[6];
 var fs=Math.min(L[3]/100*H/W*100*.55,L[2]/Math.max(3,t.length)*1.4);
 return '<i class="bp-lb" style="left:'+L[0]+'%;top:'+L[1]+'%;width:'+L[2]+'%;height:'+L[3]+'%;transform:rotate('+L[4]+'deg);font-size:'+fs.toFixed(2)+'cqw"><b>'+esc(t)+'</b></i>'}
function stage(p,cls){
 var f='';for(var k=0;k<4;k++){var L=p[7][k];f+='<span class="bp-f'+(k===0?' on':'')+'" style="background-position:'+(k*100/3)+'% 0">'+(L?label(p,L):'')+'</span>'}
 var r=p[5]/p[6];return '<div class="bp-st'+(cls?' '+cls:'')+'" style="aspect-ratio:'+p[5]+'/'+p[6]+';--w:min(86%,'+(58.5*r).toFixed(2)+'%);--mw:'+Math.min(100,100*r).toFixed(1)+'%;--img:url(img/prod/'+p[0]+'.webp)">'+f+'</div>'}

/* רשימת הצעת מחיר נשמרת בדפדפן */
var Q=[];
try{Q=JSON.parse(localStorage.getItem('brand-q')||'[]').filter(function(x){return byId(x.id)})}catch(e){}
try{var nm=localStorage.getItem('brand-name');if(nm)NAME=nm}catch(e){}
function save(){try{localStorage.setItem('brand-q',JSON.stringify(Q))}catch(e){}}

root.innerHTML='<div class="bc-try"><label for="bc-name"><b>✨ ראו את המוצרים עם השם שלכם</b><small>כתבו את שם העסק, והוא יופיע על כל המוצרים</small></label><input id="bc-name" type="text" maxlength="24" placeholder="שם העסק" autocomplete="organization"></div>'+
 '<div class="bc-head"><h2 class="serif">10 המוצרים הכי מבוקשים</h2><p>גררו כל מוצר כדי לסובב אותו ולראות אותו מכל הצדדים.</p></div>'+
 '<div class="bc-grid"></div>'+
 '<div class="bc-more"><b>מחפשים משהו אחר?</b><span>אפשר למתג כמעט כל דבר: מטריות, סינרים, אוהלים, מבשמי רכב, צמידים, כרטיסי ברכה, שקיות ניילון ועוד. ספרו לי מה אתם צריכים.</span><a class="btn wa" href="https://wa.me/'+WA+'?text='+encodeURIComponent('שלום יוסי, אני מחפש מוצר מיתוג נוסף: ')+'" rel="noopener">שאלו את יוסי</a></div>'+
 '<button type="button" class="bc-fab" hidden aria-haspopup="dialog"><span class="bc-n">0</span> מוצרים בבקשה להצעת מחיר <b>לצפייה ושליחה ←</b></button>'+
 '<div class="bc-sheet" hidden role="dialog" aria-modal="true" aria-labelledby="bc-st"><div class="bc-bg" data-x></div><div class="bc-panel"><div class="bc-ph"><h3 id="bc-st" class="serif">בקשה להצעת מחיר</h3><button type="button" class="bc-x" data-x aria-label="סגור">✕</button></div><ul class="bc-list"></ul>'+
 '<label class="bc-f">הערות (צבעים, תאריך יעד, כתובת למשלוח)<textarea id="bc-note" rows="2"></textarea></label><div class="bc-act"><a class="btn wa bc-send" rel="noopener">שליחה ליוסי בוואטסאפ</a><button type="button" class="btn bc-clear">ניקוי הרשימה</button></div><p class="bc-fine">המחיר תלוי בכמות, בחומר ובמספר צבעי ההדפסה. יוסי יחזור אליכם עם הצעה מסודרת והדמיה.</p></div></div>';

var grid=root.querySelector('.bc-grid');
function card(p,n){
 var inQ=Q.some(function(x){return x.id===p[0]});
 return '<article class="bp'+(inQ?' in':'')+'" data-id="'+p[0]+'"><div class="bp-pic" tabindex="0" role="img" aria-label="'+esc(p[1])+' בתלת מימד. גררו או השתמשו בחצים כדי לסובב">'+stage(p)+
  '<span class="bp-rank">'+(n<3?'🏆 ':'')+'#'+(n+1)+'</span><span class="bp-360" aria-hidden="true">↻ 360°</span><span class="bp-dots" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i></span></div>'+
  '<div class="bp-body"><h3>'+esc(p[1])+'</h3><p>'+esc(p[2])+'</p>'+
  '<div class="bp-opts" role="radiogroup" aria-label="סוג">'+p[3].map(function(o,k){return '<button type="button" role="radio" aria-checked="'+(k===0)+'" class="bp-o'+(k===0?' on':'')+'">'+esc(o)+'</button>'}).join('')+'</div>'+
  '<label class="bp-q bp-selw"><span>סוג</span><select class="bp-sel" aria-label="סוג">'+p[3].map(function(o){return '<option>'+esc(o)+'</option>'}).join('')+'</select></label>'+
  '<div class="bp-row"><label class="bp-q"><span>כמות</span><select aria-label="כמות">'+QTY.filter(function(q){return q>=p[4]}).slice(0,6).map(function(q){return '<option value="'+q+'">'+q.toLocaleString('he-IL')+'</option>'}).join('')+'</select></label><button type="button" class="btn p bp-add">'+(inQ?'✓ ברשימה':'+ להצעת מחיר')+'</button></div>'+
  '<small class="bp-min">מינימום להזמנה: '+p[4].toLocaleString('he-IL')+' יח׳</small></div></article>'}
function render(){grid.innerHTML=P.map(card).join('');[].forEach.call(grid.querySelectorAll('.bp-pic'),spin)}
function relabel(){[].forEach.call(document.querySelectorAll('.bp-lb'),function(el){var st=el.closest('.bp-st'),a=el.closest('[data-id]'),p=byId(a.dataset.id),k=[].indexOf.call(st.children,el.parentNode);el.outerHTML=label(p,p[7][k])})}

/* סיבוב: גרירה, חצים, ריחוף בעכבר, וסיבוב אחד כשהמוצר נכנס למסך */
function spin(pic){
 var fr=pic.querySelectorAll('.bp-f'),dots=pic.querySelectorAll('.bp-dots i'),cur=0,auto=null,drag=null;
 function show(k){cur=(k%4+4)%4;[].forEach.call(fr,function(f,j){f.classList.toggle('on',j===cur)});[].forEach.call(dots,function(d,j){d.classList.toggle('on',j===cur)})}
 function stop(){if(auto){clearInterval(auto);auto=null}}
 function play(times){stop();var n=0;auto=setInterval(function(){show(cur+1);if(times&&++n>=times*4){stop();show(0)}},650)}
 pic.addEventListener('pointerdown',function(e){if(e.button)return;stop();drag={x:e.clientX,k:cur};try{pic.setPointerCapture(e.pointerId)}catch(_){}pic.classList.add('grab')});
 pic.addEventListener('pointermove',function(e){if(!drag)return;show(drag.k+Math.round(-(e.clientX-drag.x)/45))});
 function up(){if(drag){drag=null;pic.classList.remove('grab')}}
 pic.addEventListener('pointerup',up);pic.addEventListener('pointercancel',up);
 pic.addEventListener('dragstart',function(e){e.preventDefault()});
 if(matchMedia('(hover:hover)').matches){pic.addEventListener('mouseenter',function(){if(!drag&&!rm)play(0)});pic.addEventListener('mouseleave',function(){stop();if(!drag)show(0)})}
 pic.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){e.preventDefault();stop();show(cur+1)}else if(e.key==='ArrowRight'){e.preventDefault();stop();show(cur-1)}});
 if(!rm&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();setTimeout(function(){if(!drag&&!auto)play(1)},300+Math.random()*500)}},{threshold:.6});io.observe(pic)}}

grid.addEventListener('click',function(e){
 var a=e.target.closest('.bp');if(!a)return;
 var o=e.target.closest('.bp-o');
 if(o){[].forEach.call(a.querySelectorAll('.bp-o'),function(x){var on=x===o;x.classList.toggle('on',on);x.setAttribute('aria-checked',on)});return}
 if(e.target.closest('.bp-add')){
  var p=byId(a.dataset.id),sel=a.querySelector('.bp-sel'),opt=getComputedStyle(sel.parentNode).display!=='none'?sel.value:a.querySelector('.bp-o.on').textContent,qty=+a.querySelector('.bp-row select').value;
  var ex=Q.filter(function(x){return x.id===p[0]&&x.opt===opt})[0];
  if(ex)ex.qty=qty;else Q.push({id:p[0],opt:opt,qty:qty});
  save();a.classList.add('in','pop');setTimeout(function(){a.classList.remove('pop')},500);a.querySelector('.bp-add').textContent='✓ נוסף';bar()}});
var ni=root.querySelector('#bc-name'),nt;if(NAME!=='הלוגו שלך')ni.value=NAME;
ni.addEventListener('input',function(){clearTimeout(nt);nt=setTimeout(function(){NAME=ni.value.trim()||'הלוגו שלך';try{localStorage.setItem('brand-name',ni.value.trim())}catch(e){}relabel()},120)});

/* הסרגל הצף והגיליון, ישירות בגוף הדף כדי שיכסו את המסך כראוי */
var fab=root.querySelector('.bc-fab'),sh=root.querySelector('.bc-sheet'),last=null,pg=root.closest('.pg');
document.body.appendChild(fab);document.body.appendChild(sh);
function bar(){var n=Q.length;fab.hidden=!n||!sh.hidden||pg.hidden;fab.querySelector('.bc-n').textContent=n;if(!sh.hidden)fill()}
function msg(){var nm=NAME!=='הלוגו שלך'?' עבור '+NAME:'';var note=document.getElementById('bc-note').value.trim();
 return 'שלום יוסי, אשמח להצעת מחיר למוצרי מיתוג'+nm+':\n'+Q.map(function(x,k){var p=byId(x.id);return (k+1)+'. '+p[1]+' ('+x.opt+') · '+x.qty.toLocaleString('he-IL')+' יח׳'}).join('\n')+(note?'\nהערות: '+note:'')}
function fill(){
 var ul=sh.querySelector('.bc-list');
 ul.innerHTML=Q.length?Q.map(function(x,k){var p=byId(x.id);return '<li><span class="bc-th">'+stage(p,'mini')+'</span><div><b>'+esc(p[1])+'</b><small>'+esc(x.opt)+'</small></div><label class="bp-q"><span class="vh">כמות</span><input type="number" min="1" step="1" value="'+x.qty+'" data-k="'+k+'" aria-label="כמות של '+esc(p[1])+'"></label><button type="button" class="bc-rm" data-k="'+k+'" aria-label="הסרת '+esc(p[1])+'">✕</button></li>'}).join(''):'<li class="bc-empty">הרשימה ריקה. בחרו מוצרים מהקטלוג.</li>';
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
new MutationObserver(bar).observe(pg,{attributes:true,attributeFilter:['hidden']});
render();bar();
})();
