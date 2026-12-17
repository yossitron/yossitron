/* נגישות: כפתור זכוכית מגדלת בתחתית הדף → גודל תצוגה, ניגודיות, קישורים, אנימציות, גופן קריא, והצהרת נגישות */
(function(){
var K='citi-a11y',H=document.documentElement,O={};
try{O=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){}
var OPTS=[['hc','ניגודיות גבוהה'],['ln','הדגשת קישורים'],['na','עצירת אנימציות'],['rf','גופן קריא']];
function apply(){OPTS.forEach(function(o){H.classList.toggle('a11y-'+o[0],!!O[o[0]])});
 if(O.na)[].forEach.call(document.querySelectorAll('video'),function(v){try{v.pause()}catch(e){}})}
function save(){try{localStorage.setItem(K,JSON.stringify(O))}catch(e){}}
function zNow(){try{return localStorage.getItem('citi-zoom')||'m'}catch(e){return 'm'}}
function setZ(z){if(window.ZS)window.ZS(z,1);else{var v={s:.88,m:1,l:1.15}[z]||1;H.style.zoom=v===1?'':v;try{localStorage.setItem('citi-zoom',z)}catch(e){}}}
apply();

var MAG='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></svg>';
function btn(){var b=document.createElement('button');b.type='button';b.className='a11y-b';b.innerHTML=MAG+'<span>נגישות וגודל תצוגה</span>';b.onclick=function(){open(b)};return b}

var w=null,from=null;
function close(){if(w){w.remove();w=null}if(from&&from.isConnected)from.focus()}
function draw(){var z=zNow();
 w.querySelector('.a11y-c').innerHTML='<div class="a11y-h"><h2 id="a11y-t" tabindex="-1">נגישות וגודל תצוגה</h2><button type="button" class="a11y-x" aria-label="סגירה">✕</button></div>'+
  '<p class="a11y-l" id="a11y-zl">גודל תצוגה</p><div class="a11y-z" role="group" aria-labelledby="a11y-zl">'+[['s','קטן'],['m','בינוני'],['l','גדול']].map(function(x){return '<button type="button" data-z="'+x[0]+'" aria-pressed="'+(z===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'+
  '<div class="a11y-o">'+OPTS.map(function(o){return '<button type="button" data-o="'+o[0]+'" aria-pressed="'+(!!O[o[0]])+'"><i aria-hidden="true"></i>'+o[1]+'</button>'}).join('')+'</div>'+
  '<div class="a11y-f"><button type="button" class="a11y-r">איפוס</button><button type="button" class="a11y-s">הצהרת נגישות</button></div>';
 var t=w.querySelector('#a11y-t');if(t)t.focus()}
function stmt(){w.querySelector('.a11y-c').innerHTML='<div class="a11y-h"><h2 id="a11y-t" tabindex="-1">הצהרת נגישות</h2><button type="button" class="a11y-x" aria-label="סגירה">✕</button></div><div class="a11y-st">'+
  '<p>חשוב לנו שכל אחד יוכל להשתמש באתר ובאפליקציה של ציטי, כולל אנשים עם מוגבלות. פעלנו להנגיש אותם לפי תקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע״ג־2013, ולפי התקן הישראלי 5568, המבוסס על הנחיות WCAG 2.0 ברמה AA.</p>'+
  '<h3>מה עשינו</h3><ul><li>אפשר לנווט באתר במקלדת, ויש קישור "דילוג לתוכן".</li><li>לתמונות יש טקסט חלופי, ולכפתורים יש שמות שקוראי מסך מקריאים.</li><li>הטקסט מנוגד לרקע, והאתר מותאם לטלפון.</li><li>בכפתור הנגישות בתחתית הדף: גודל תצוגה, ניגודיות גבוהה, הדגשת קישורים, עצירת אנימציות וגופן קריא.</li><li>האתר נבדק בכלי בדיקה אוטומטי לפי WCAG 2 ברמה AA.</li></ul>'+
  '<h3>מה עוד לא נגיש במלואו</h3><p>ייתכן שחלקים מסוימים עדיין לא נגישים במלואם, למשל חלק מהמשחקים, תצוגת המוצרים בתלת־ממד וסרטונים בלי כתוביות. אנחנו ממשיכים לשפר.</p>'+
  '<h3>נתקלתם בבעיה?</h3><p>נשמח לשמוע ולתקן. רכז הנגישות: יוסי ציטרון.<br>טלפון: <a href="tel:0585671970" dir="ltr">058-5671970</a><br>מייל: <a href="mailto:yossitron@gmail.com" dir="ltr">yossitron@gmail.com</a><br>כדאי לפרט באיזה עמוד הייתה הבעיה ומה ניסיתם לעשות.</p>'+
  '<p class="a11y-d">ההצהרה עודכנה ב־16.12.2026.</p></div><div class="a11y-f"><button type="button" class="a11y-bk">חזרה</button></div>';
 var t=w.querySelector('#a11y-t');if(t)t.focus()}
function open(b,st){from=b||document.activeElement;if(w)w.remove();
 w=document.createElement('div');w.className='a11y-w';w.innerHTML='<div class="a11y-bg"></div><section class="a11y-c" role="dialog" aria-modal="true" aria-labelledby="a11y-t"></section>';document.body.appendChild(w);
 st?stmt():draw();
 w.addEventListener('keydown',function(e){if(e.key==='Escape'){e.stopPropagation();close()}});
 w.addEventListener('click',function(e){if(e.target.classList.contains('a11y-bg'))return close();var x=e.target.closest('button');if(!x)return;
  if(x.classList.contains('a11y-x'))return close();if(x.classList.contains('a11y-s'))return stmt();if(x.classList.contains('a11y-bk'))return draw();
  if(x.dataset.z){setZ(x.dataset.z);return draw()}
  if(x.dataset.o){O[x.dataset.o]=!O[x.dataset.o];save();apply();x.setAttribute('aria-pressed',!!O[x.dataset.o]);return}
  if(x.classList.contains('a11y-r')){O={};save();apply();setZ('m');return draw()}})}
window.__a11y=open;

/* כפתור בתחתית: בפוטר של האתר ובשורה התחתונה של האפליקציה */
function place(){var f=document.querySelector('footer .wrap');if(f&&!f.querySelector('.a11y-b'))f.appendChild(btn());
 if(/[?&]app=1/.test(location.search)){if(window.top===window&&!document.querySelector('.a11y-fab')){var fb=btn();fb.className='a11y-b a11y-fab';fb.querySelector('span').textContent='';fb.setAttribute('aria-label','נגישות וגודל תצוגה');document.body.appendChild(fb)}return}
 var a=document.querySelector('.appsite');if(a&&!a.querySelector('.a11y-b')){var l=a.querySelector('a[href="index.html"]'),r=document.createElement('div');r.className='appsite-r';if(l){a.insertBefore(r,l);r.appendChild(l)}else a.appendChild(r);var b=btn();b.querySelector('span').textContent='נגישות';b.setAttribute('aria-label','נגישות וגודל תצוגה');r.appendChild(b)}}
place();new MutationObserver(function(){place()}).observe(document.body,{childList:true});
if(/[?&]a11y=1/.test(location.search))open(null,1);
})();
