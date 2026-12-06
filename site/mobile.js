/* תצוגת טלפון: סרגל לשוניות תחתון וגיליון "עוד" עם כל הדפים. בדסקטופ הם מוסתרים ב-CSS. */
(function(){
'use strict';
var ICON={
 home:'<path d="M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1z"/>',
 work:'<path d="M5 4h12a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V4z M9 8h6 M9 12h6 M9 16h4"/>',
 game:'<path d="M7 9h10a4 4 0 014 4v1a3 3 0 01-5.2 2L14 14h-4l-1.8 2A3 3 0 013 14v-1a4 4 0 014-4z M8 11v3 M6.5 12.5h3 M15.5 12h.01 M17.5 13.5h.01"/>',
 shop:'<path d="M3 4h2l2.4 10.2a1 1 0 001 .8h8.2a1 1 0 001-.8L19 8H6 M9 20a1 1 0 100-2 1 1 0 000 2z M17 20a1 1 0 100-2 1 1 0 000 2z"/>',
 more:'<path d="M5 5h5v5H5z M14 5h5v5h-5z M5 14h5v5H5z M14 14h5v5h-5z"/>',
 quiz:'<path d="M4 19V5 M4 19h16 M8 15l4-4 3 3 5-6"/>',
 puzzle:'<path d="M12 15a3 3 0 100-6 3 3 0 000 6z M19 12l2-1-1-3-2 .5-1.5-1.5.5-2-3-1-1 2h-2l-1-2-3 1 .5 2L6.5 8.5 4.5 8l-1 3 2 1v2l-2 1 1 3 2-.5L8 19.5l-.5 2 3 1 1-2h2l1 2 3-1-.5-2 1.5-1.5 2 .5 1-3-2-1v-2z"/>',
 pen:'<path d="M4 20l4-1 11-11-3-3L5 16l-1 4z M14 7l3 3"/>',
 users:'<path d="M16 19v-1a4 4 0 00-4-4H8a4 4 0 00-4 4v1 M10 11a3 3 0 100-6 3 3 0 000 6z M20 19v-1a4 4 0 00-3-3.9 M16 5.1a3 3 0 010 5.8"/>',
 laptop:'<path d="M5 6h14v9H5z M3 19h18"/>',
 chat:'<path d="M4 5h16v11H9l-5 4V5z"/>',
 tag:'<path d="M3 12V4a1 1 0 011-1h8l9 9-9 9z M8 8h.01"/>',
 mail:'<path d="M3 6h18v12H3z M3 7l9 6 9-6"/>',
 bot:'<path d="M6 8h12a2 2 0 012 2v7a2 2 0 01-2 2H6a2 2 0 01-2-2v-7a2 2 0 012-2z M12 4v4 M9 13h.01 M15 13h.01 M10 16h4"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z"/>'
};
function ic(n){return '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICON[n]+'</svg>'}

var TABS=[['pg-home','בית','home'],['pg-business','העסק','work'],['pg-games','משחקים','game'],['pg-store','שירותים','shop']];
var SHEET=[
 ['pg-about','עליי','pen','ניסיון וכישורים'],['pg-business','על העסק','users','שירותים וסרטונים'],
 ['pg-quiz','אבחון','quiz','ציון וסלוגנים'],['pg-game','חידון התאמה','puzzle','בעיה ופתרון'],['pg-games','משחקים','game','נחש ומכונית'],['pg-store','ליווי עסקי','shop','שירותים ומחירים'],
 ['pg-brand','קטלוג מיתוג','tag','מוצרים עם לוגו'],['pg-contact','צור קשר','chat','השאירו פרטים'],
 ['citi','ציטי','bot','שיחה עם הבוט']
];
var WA='https://wa.me/972585671970?text='+encodeURIComponent('שלום יוסי, הגעתי מהאתר שלך');

var bar=document.createElement('nav');bar.className='tabbar';bar.setAttribute('aria-label','ניווט מהיר');
bar.innerHTML=TABS.map(function(t){return '<a href="#'+t[0]+'" data-pg="'+t[0]+'">'+ic(t[2])+'<span>'+t[1]+'</span></a>'}).join('')+
 '<button type="button" id="tb-more" aria-haspopup="dialog" aria-expanded="false">'+ic('more')+'<span>עוד</span></button>';
document.body.appendChild(bar);

var sh=document.createElement('div');sh.className='msheet';sh.hidden=true;sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');sh.setAttribute('aria-label','כל הדפים');
sh.innerHTML='<div class="ms-bg" data-x></div><div class="ms-panel"><span class="ms-grip" aria-hidden="true"></span>'+
 '<div class="ms-head"><img src="img/citi.webp" alt="" width="44" height="44"><div><b>לאן הולכים?</b><small>כל הדפים באתר</small></div><button type="button" class="ms-x" data-x aria-label="סגור"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12 M18 6L6 18"/></svg></button></div>'+
 '<div class="ms-grid">'+SHEET.map(function(t){return '<a href="#'+t[0]+'" data-pg="'+t[0]+'"><span class="ms-ic">'+ic(t[2])+'</span><b>'+t[1]+'</b><small>'+t[3]+'</small></a>'}).join('')+'</div>'+
 '<div class="ms-cta"><a class="btn wa" href="'+WA+'" rel="noopener">'+ic('chat')+' וואטסאפ</a><a class="btn" href="tel:0585671970">'+ic('phone')+' <span dir="ltr">058-5671970</span></a><a class="btn" href="mailto:y0504590062@gmail.com?subject='+encodeURIComponent('פנייה מהאתר')+'">'+ic('mail')+' מייל</a></div></div>';
document.body.appendChild(sh);

var more=document.getElementById('tb-more'),last=null;
function open(){last=document.activeElement;sh.hidden=false;more.setAttribute('aria-expanded','true');document.documentElement.classList.add('ms-open');requestAnimationFrame(function(){sh.classList.add('on');var f=sh.querySelector('.ms-grid a');if(f)f.focus({preventScroll:true})})}
function close(){sh.classList.remove('on');more.setAttribute('aria-expanded','false');document.documentElement.classList.remove('ms-open');setTimeout(function(){sh.hidden=true},matchMedia('(prefers-reduced-motion:reduce)').matches?0:260);if(last&&last.focus)last.focus({preventScroll:true})}
more.onclick=function(){sh.hidden?open():close()};
sh.addEventListener('click',function(e){var cb=e.target.closest('a[data-pg="citi"]');if(cb){e.preventDefault();e.stopPropagation();close();setTimeout(function(){var c=document.getElementById('citi'),p=document.getElementById('chatpop'),f=document.getElementById('chatfs');if(c&&p&&p.hidden)c.click();if(p&&f&&!p.classList.contains('full'))f.click()},280);return}if(e.target.closest('[data-x]'))close();else if(e.target.closest('a'))setTimeout(close,30)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!sh.hidden)close()});

/* הדגשת הלשונית של הדף הפעיל */
function mark(){
 var cur=null;[].forEach.call(document.querySelectorAll('.pg'),function(p){if(!p.hidden)cur=p.id});
 [].forEach.call(document.querySelectorAll('.tabbar a,.ms-grid a'),function(a){if(a.dataset.pg===cur)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(/^pg-(snake|ab|mem|dif|bld)$/.test(cur)){var gt=bar.querySelector('[data-pg="pg-games"]');if(gt)gt.setAttribute('aria-current','page')}
 var inTabs=TABS.some(function(t){return t[0]===cur})||/^pg-(snake|ab|mem|dif|bld)$/.test(cur);more.classList.toggle('cur',!inTabs&&cur!=='pg-404')}
var mo=new MutationObserver(mark);
[].forEach.call(document.querySelectorAll('.pg'),function(p){mo.observe(p,{attributes:true,attributeFilter:['hidden']})});
mark();
})();
