/* מחולל מיתוג לעסק: שם, תחום וסגנון → לוגו, פלטת צבעים, גופן וסלוגנים, ומיד על המוצרים בקטלוג */
(function(){
'use strict';
var box=document.getElementById('bkit');if(!box||!window.BrandCat)return;
var WA='972585671970';
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function hex(h,s,l){h=(h%360+360)%360;s/=100;l/=100;var k=function(n){return (n+h/30)%12},a=s*Math.min(l,1-l),f=function(n){return l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)))};
 return '#'+[f(0),f(8),f(4)].map(function(x){return ('0'+Math.round(x*255).toString(16)).slice(-2)}).join('').toUpperCase()}

/* תחומים: אייקון, גוון בסיס וסלוגנים */
var CATS=[
 ['bakery','מאפייה',28,'M12 21V9 M12 9c-3-1-4-4-4-6 3 0 4 3 4 6z M12 9c3-1 4-4 4-6-3 0-4 3-4 6z M12 14c-3-1-4-4-4-6 3 0 4 3 4 6z M12 14c3-1 4-4 4-6-3 0-4 3-4 6z',['טרי מהתנור, כל בוקר','הריח שמביא אותך הביתה','אפוי באהבה, מדי יום']],
 ['coffee','בית קפה',24,'M5 9h11v6a4 4 0 01-4 4H9a4 4 0 01-4-4z M16 10h2a2 2 0 010 4h-2 M8 3v3 M11 3v3',['הקפה שמחכה לך','רגע של שקט בכוס','כל בוקר מתחיל כאן']],
 ['food','מסעדה',6,'M7 3v8 M5 3v5a2 2 0 004 0V3 M7 11v10 M17 3c-2.5 2-2.5 7 0 9v9',['טעם של בית','אוכל שמספר סיפור','בואו רעבים, צאו מאושרים']],
 ['beauty','יופי וטיפוח',330,'M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z M19 16l1 2 2 1-2 1-1 2-1-2-2-1 2-1z',['היופי שלך, בידיים טובות','להרגיש טוב, להיראות מושלם','רגע שכולו שלך']],
 ['hair','מספרה',268,'M9 6a3 3 0 11-6 0 3 3 0 016 0z M9 18a3 3 0 11-6 0 3 3 0 016 0z M8.2 7.8L20 18 M8.2 16.2L20 6',['התספורת שמדברת בשבילך','סטייל שמתחיל בראש','יוצאים חדשים']],
 ['fashion','אופנה',345,'M8 4L3 7l2 4 3-1v10h8V10l3 1 2-4-5-3c-1 2-7 2-8 0z',['הסטייל שלך מתחיל כאן','בגדים שמרגישים כמוך','לבוש עם אופי']],
 ['tech','טכנולוגיה',208,'M13 2L4 14h7l-1 8 9-12h-7z',['פתרונות חכמים, פשוט','הטכנולוגיה שעובדת בשבילך','קדימה, בקליק']],
 ['law','משפט ופיננסים',224,'M12 3v18 M6 21h12 M4 7h16 M7 7l-3 7a3 3 0 006 0z M17 7l-3 7a3 3 0 006 0z',['ליווי מקצועי, בראש שקט','הניסיון שעומד לצידך','אמינות שאפשר לסמוך עליה']],
 ['health','בריאות וטיפול',172,'M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z M12 9v5 M9.5 11.5h5',['הבריאות שלך בראש','טיפול אישי, תוצאות אמיתיות','לחזור להרגיש טוב']],
 ['home','בית ושיפוצים',32,'M3 11l9-7 9 7 M5 10v10h14V10 M10 20v-6h4v6',['עושים לך בית','עבודה נקייה, בזמן','הבית שלך בידיים טובות']],
 ['flowers','פרחים ומתנות',140,'M12 13a3 3 0 100-6 3 3 0 000 6z M12 7V4 M15 10h3 M9 10H6 M12 13v8 M12 17c-2 0-4-1-5-3 M12 17c2 0 4-1 5-3',['כל רגע ראוי לפרח','מתנה שמדברת מהלב','צבע ושמחה לכל אירוע']],
 ['kids','ילדים וחינוך',46,'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z',['מקום לגדול ולשמוח','לומדים בכיף','כל ילד הוא עולם']]
];
/* סגנונות: גופן, צורת סמל ופלטה */
var STYLES=[
 ['classic','קלאסי','"Frank Ruhl Libre",serif',700,'circle',function(h){return {p:hex(h,55,27),a:hex(42,72,56),bg:'#FBF5E6',lbg:hex(h,55,27),lfg:hex(42,80,62)}}],
 ['modern','מודרני','"Rubik","Heebo",sans-serif',800,'square',function(h){return {p:hex(h,72,42),a:hex(h,85,90),bg:'#FFFFFF',lbg:hex(h,72,42),lfg:'#FFFFFF'}}],
 ['playful','שובב','"Playpen Sans Hebrew","Heebo",sans-serif',700,'blob',function(h){return {p:hex(h,82,50),a:hex(h+150,85,60),bg:hex(h+150,90,95),lbg:'#FFF8E1',lfg:hex(h,82,42)}}],
 ['luxury','יוקרתי','"Suez One",serif',400,'ring',function(h){return {p:hex(h,22,12),a:'#D4AF37',bg:'#F7F3EA',lbg:hex(h,22,12),lfg:'#D4AF37'}}],
 ['natural','טבעי','"Varela Round","Heebo",sans-serif',400,'leaf',function(h){return {p:hex(h,30,33),a:hex(h+35,35,72),bg:hex(h+35,40,94),lbg:hex(h+35,38,80),lfg:hex(h,35,22)}}]
];
var S={more:false,name:'',cat:0,sty:1,slog:0,jit:0,tint:true,kit:null,txt:'',pool:[],own:false,print:true,tone:'auto',manual:false};
var TONES=[['auto','לפי הסגנון'],['fun','מצחיק'],['lux','יוקרתי'],['warm','חם ומשפחתי'],['bold','ישיר ומכירתי']];
/* זיהוי תחום משם העסק */
var DET=[[/מאפ|לחם|עוג|קונדיט|בייגל/,0],[/קפה|קפיטריה|בר קפה/,1],[/מסעד|אוכל|פיצ|שווארמ|בורגר|סושי|גריל|קייטרינג|פלאפל/,2],[/יופי|קוסמט|ציפורנ|איפור|טיפוח|לק |גבות|ספא/,3],[/מספר|ספר |שיער|ברבר|תספורת/,4],[/אופנ|בגד|בוטיק|הלבשה|נעל/,5],[/טכנו|מחשב|אפליק|תוכנ|סייבר|דיגיטל|הייטק/,6],[/עו"ד|עורך דין|משפט|חשבון|רו"ח|ביטוח|פיננס|משכנת/,7],[/רפוא|קליניק|פיזיו|בריאות|רופא|דיאט|פסיכו|שיניים/,8],[/שיפוצ|בני|אינסטל|חשמלא|ריהוט|נגר|צבע|מטבח/,9],[/פרח|מתנ|זר/,10],[/ילד|גן |חינוך|לימוד|שיעור|חוג|מורה/,11]];
function detectCat(n){for(var i=0;i<DET.length;i++)if(DET[i][0].test(n))return DET[i][1];var L=window.SloganLab;if(L){var k=L.detect(n);if(LABCAT_R[k]!=null)return LABCAT_R[k]}return -1}
/* חיבור למחולל הסלוגנים של האתר (מעבדת מילים): תחום → תחום בבנק, סגנון → טון */
var LABCAT={bakery:'food',coffee:'food',food:'food',beauty:'style',hair:'style',fashion:'style',tech:'tech',law:'law',health:'health',home:'home',flowers:'retail',kids:'edu'};
var LABCAT_R={food:0,style:3,tech:6,law:7,health:8,home:9,retail:10,edu:11,realestate:9,auto:9,clean:9,fit:8,events:10};
var TONE={classic:'warm',modern:'bold',playful:'fun',luxury:'lux',natural:'warm'};
function curTone(){return S.tone==='auto'?TONE[STYLES[S.sty][0]]:S.tone}
function pool(){var c=CATS[S.cat],st=STYLES[S.sty],nm=S.name.trim(),out=S.tone==='auto'?c[4].slice():[],L=window.SloganLab;
 if(L){try{L.pick(nm,LABCAT[c[0]]||'gen',curTone(),S.tone==='auto'?3:5).concat(L.pick(nm,LABCAT[c[0]]||'gen','all',2)).forEach(function(o){if(out.indexOf(o.s)<0)out.push(o.s)})}catch(e){}}
 var sh=out.slice(3).sort(function(){return Math.random()-.5});return out.slice(0,2).concat(sh).slice(0,6)}
try{var sv=JSON.parse(localStorage.getItem('bkit')||'null');if(sv){S.tone=sv.tone||'auto';S.manual=!!sv.manual;S.txt=sv.txt||'';S.own=!!sv.own;S.print=sv.print!==false;S.name=sv.name||'';S.cat=sv.cat|0;S.sty=sv.sty|0;S.slog=sv.slog|0;S.jit=sv.jit|0;S.tint=sv.tint!==false}}catch(e){}

/* הסמל: צורה בצבע המותג עם האייקון של התחום */
function emblem(c,st,pal,big){
 var ic='<path d="'+c[3]+'" fill="none" stroke="'+(st[4]==='ring'?pal.a:'#FFF')+'" stroke-width="'+(big?1.7:2)+'" stroke-linecap="round" stroke-linejoin="round" transform="translate(12 12) scale(.62) translate(-12 -12)"/>',sh;
 switch(st[4]){
  case 'circle':sh='<circle cx="12" cy="12" r="11.2" fill="'+pal.p+'"/><circle cx="12" cy="12" r="9.6" fill="none" stroke="'+pal.a+'" stroke-width=".8"/>';break;
  case 'square':sh='<rect x=".8" y=".8" width="22.4" height="22.4" rx="6" fill="'+pal.p+'"/>';break;
  case 'blob':sh='<path d="M12 1.2c5.6 0 10.8 3.6 10.8 10.2S18.4 22.8 12 22.8 1.2 18.6 1.2 12.6 6.4 1.2 12 1.2z" fill="'+pal.p+'" transform="rotate(-8 12 12)"/>';break;
  case 'ring':sh='<circle cx="12" cy="12" r="11.2" fill="'+pal.p+'"/><circle cx="12" cy="12" r="10" fill="none" stroke="'+pal.a+'" stroke-width=".6"/>';break;
  default:sh='<path d="M2 22V12C2 6.5 6.5 2 12 2h10v10c0 5.5-4.5 10-10 10z" fill="'+pal.p+'"/>'}
 return '<svg viewBox="0 0 24 24" aria-hidden="true">'+sh+ic+'</svg>'}

var INK={classic:function(p){return p.a},modern:function(){return '#FFFFFF'},playful:function(){return '#FFFFFF'},luxury:function(p){return p.a},natural:function(p){return p.a}};
/* סמל בצבע אחד, כמו הדפס אמיתי: קו המתאר והאייקון בצבע הדיו */
function emblemInk(c,st,ink){
 var sw=1.1,ic='<path d="'+c[3]+'" fill="none" stroke="'+ink+'" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" transform="translate(12 12) scale(.6) translate(-12 -12)"/>',sh;
 switch(st[4]){
  case 'square':sh='<rect x="1.4" y="1.4" width="21.2" height="21.2" rx="6" fill="none" stroke="'+ink+'" stroke-width="'+sw+'"/>';break;
  case 'blob':sh='<path d="M12 1.6c5.4 0 10.4 3.5 10.4 9.8S18.2 22.4 12 22.4 1.6 18.4 1.6 12.6 6.6 1.6 12 1.6z" fill="none" stroke="'+ink+'" stroke-width="'+sw+'" transform="rotate(-8 12 12)"/>';break;
  case 'ring':sh='<circle cx="12" cy="12" r="10.8" fill="none" stroke="'+ink+'" stroke-width=".7"/><circle cx="12" cy="12" r="9.6" fill="none" stroke="'+ink+'" stroke-width=".4"/>';break;
  case 'leaf':sh='<path d="M2.4 21.6V12C2.4 6.7 6.7 2.4 12 2.4h9.6V12c0 5.3-4.3 9.6-9.6 9.6z" fill="none" stroke="'+ink+'" stroke-width="'+sw+'"/>';break;
  default:sh='<circle cx="12" cy="12" r="10.8" fill="none" stroke="'+ink+'" stroke-width="'+sw+'"/>'}
 return '<svg viewBox="0 0 24 24" aria-hidden="true">'+sh+ic+'</svg>'}
function build(){
 var c=CATS[S.cat],st=STYLES[S.sty],h=c[2]+[0,28,-28,55,-55,95,-95,180][S.jit%8],pal=st[5](h),name=S.name.trim()||'העסק שלך';if(!S.pool.length)S.pool=pool();if(!S.txt||(!S.own&&S.pool.indexOf(S.txt)<0))S.txt=S.pool[0];var slog=S.txt;
 return {c:c,st:st,pal:pal,name:name,slog:slog,
  brand:{slogan:S.print?slog:'',inkL:INK[st[0]](pal),inkD:pal.p,markInk:function(ink){return emblemInk(c,st,ink)},name:name,font:st[2],weight:st[3],fg:pal.lfg,bg:pal.lbg,ring:pal.a,mark:emblem(c,st,pal),primary:S.tint?pal.p:null,yossi:false,
   desc:name+' · '+c[1]+' · סגנון '+st[1]+' · צבעים '+pal.p+', '+pal.a+' · גופן '+st[2].split(',')[0].replace(/"/g,'')+' · סלוגן: "'+slog+'"'}}}
function save(){try{localStorage.setItem('bkit',JSON.stringify({tone:S.tone,manual:S.manual,txt:S.txt,own:S.own,print:S.print,name:S.name,cat:S.cat,sty:S.sty,slog:S.slog,jit:S.jit,tint:S.tint,on:!!S.kit}))}catch(e){}}

box.className='bk';
box.innerHTML='<div class="bk-form"><h2 class="serif">מחולל מיתוג וסלוגנים לעסק</h2><p class="bk-sub">ארבעה צעדים, ומקבלים לוגו, צבעים, גופן וסלוגנים שמתאימים לעסק. הכול מודפס מיד על המוצרים למטה.</p>'+
 '<label class="bk-l" for="bk-name"><i>1</i>שם העסק</label><input id="bk-name" class="bk-in" type="text" maxlength="22" placeholder="למשל: מאפיית שלום" autocomplete="organization"><small class="bk-det" aria-live="polite"></small>'+
 '<span class="bk-l"><i>2</i>תחום</span><div class="bk-cats" role="radiogroup" aria-label="תחום">'+CATS.map(function(c,k){return '<button type="button" role="radio" class="bk-c" data-k="'+k+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+c[3]+'"/></svg>'+c[1]+'</button>'}).join('')+'</div>'+
 '<span class="bk-l"><i>3</i>סגנון עיצובי <small>לוגו, צבעים וגופן</small></span><div class="bk-sty" role="radiogroup" aria-label="סגנון">'+STYLES.map(function(s,k){return '<button type="button" role="radio" class="bk-s" data-k="'+k+'" style="font-family:'+s[2].replace(/"/g,"'")+'">'+s[1]+'</button>'}).join('')+'</div>'+
 '<span class="bk-l"><i>4</i>טון הסלוגן</span><div class="bk-tones" role="radiogroup" aria-label="טון הסלוגן">'+TONES.map(function(t){return '<button type="button" role="radio" class="bk-t" data-t="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div>'+
 '<label class="bk-tint"><input type="checkbox" id="bk-tint"> לצבוע את המוצרים בצבע המותג</label>'+
 '<div class="bk-go"><button type="button" class="btn p bk-make">✨ צרו לי מיתוג וסלוגן</button><button type="button" class="btn bk-yossi">המיתוג של יוסי</button></div></div>'+
 '<div class="bk-card" aria-live="polite"></div>';
var nameIn=box.querySelector('#bk-name'),tintIn=box.querySelector('#bk-tint'),card=box.querySelector('.bk-card');
nameIn.value=S.name;tintIn.checked=S.tint;
function marks(){[].forEach.call(box.querySelectorAll('.bk-t'),function(b){var on=b.dataset.t===S.tone;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)});[].forEach.call(box.querySelectorAll('.bk-c'),function(b){var on=+b.dataset.k===S.cat;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)});
 [].forEach.call(box.querySelectorAll('.bk-s'),function(b){var on=+b.dataset.k===S.sty;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)})}

/* כרטיס המותג: לוגו, צבעים, גופן, סלוגן */
function showYossi(){
 card.innerHTML='<span class="bk-tag">המיתוג של יוסי ציטרון</span><div class="bk-logo" style="--bg:#17123F;--fg:#FFF6DE"><span class="bk-em"><img src="img/citi-badge.webp" alt="ציטי, העט של יוסי"></span><div><b style="font-family:Rubik,Heebo,sans-serif;font-weight:800">יוסי ציטרון</b><small>מסר פשוט. כותרת שנתפסת.</small></div></div>'+
  '<div class="bk-pal">'+[['#17123F','כחול לילה'],['#FFD24A','זהב'],['#FFF6DE','שמנת']].map(function(x){return '<span><i style="background:'+x[0]+'"></i><b>'+x[1]+'</b><small>'+x[0]+'</small></span>'}).join('')+'</div>'+
  '<p class="bk-note">כך נראים המוצרים עם המיתוג שלי, וציטי מלווה כל אחד מהם. רוצים לראות את העסק שלכם? מלאו שם, תחום וסגנון.</p>'}
function prodHTML(){var h=window.BrandCat.hero&&window.BrandCat.hero();
 return (h?'<img src="'+h+'" alt="המוצרים עם המיתוג החדש" width="1376" height="768">':'<span class="bp-wait">מדפיס את המיתוג על המוצרים…</span>')}
function showKit(k){
 var p=k.pal,fnt=k.st[2].replace(/"/g,"'");
 card.innerHTML='<span class="bk-tag bk-rec"><img src="img/citi/thumb.webp" alt="" width="207" height="378">ההמלצה שלנו ל'+esc(k.name)+'</span>'+
  '<div class="bk-logo" style="--bg:'+p.bg+';--fg:'+p.p+'"><span class="bk-em">'+emblem(k.c,k.st,p,1)+'</span><div><b style="font-family:'+fnt+';font-weight:'+k.st[3]+'">'+esc(k.name)+'</b><small style="color:'+p.p+'">'+esc(k.slog)+'</small></div></div>'+
  '<div class="bk-sh"><span class="bk-l">צבעים וגופן</span><button type="button" class="bk-more">🎨 לעיצוב חדש</button></div>'+
  '<div class="bk-pal">'+[[p.p,'צבע ראשי'],[p.a,'צבע משני'],[p.bg,'רקע']].map(function(x){return '<span><i style="background:'+x[0]+'"></i><b>'+x[1]+'</b><small>'+x[0]+'</small></span>'}).join('')+
  '<span class="bk-font"><i style="font-family:'+fnt+';font-weight:'+k.st[3]+'">אב</i><b>גופן</b><small>'+k.st[2].split(',')[0].replace(/"/g,'')+'</small></span></div>'+
  '<figure class="bk-prod">'+prodHTML()+'<figcaption><button type="button" class="bk-tocat">לכל המוצרים והמחירים ↓</button></figcaption></figure>'+
  '<div class="bk-sh"><span class="bk-l">'+(S.own?'הסלוגן שלכם':'הסלוגן המומלץ')+'</span><button type="button" class="bk-togl" aria-expanded="'+!!S.more+'">'+(S.more?'▲ הסתרת הסלוגנים':'💬 סלוגנים נוספים')+'</button></div>'+
  (S.more?'':'<div class="bk-rec"><b>'+esc(k.slog)+'</b><button type="button" class="bk-cp" data-t="'+esc(k.slog)+'" aria-label="העתקת הסלוגן">העתק</button></div>')+
  (S.more?'<div class="bk-moreS"><ul class="bk-slist">'+S.pool.map(function(t,j){var on=!S.own&&t===S.txt;return '<li class="'+(on?'on':'')+'"><button type="button" class="bk-sl" data-j="'+j+'" aria-pressed="'+on+'"><span class="bk-rad" aria-hidden="true"></span>'+esc(t)+'</button><button type="button" class="bk-cp" data-t="'+esc(t)+'" aria-label="העתקת הסלוגן">העתק</button></li>'}).join('')+'</ul>'+
   '<button type="button" class="bk-smore">🎲 החליפו לסלוגנים אחרים</button>'+
   '<label class="bk-own"><span>✍️ או כתבו סלוגן משלכם</span><input id="bk-own" class="bk-oin" type="text" maxlength="48" placeholder="הסלוגן שלכם" value="'+(S.own?esc(S.txt):'')+'"></label></div>':'')+
  '<label class="bk-tint bk-pr"><input type="checkbox" id="bk-print"'+(S.print?' checked':'')+'> להדפיס את הסלוגן על המוצרים</label>'+
  '<div class="bk-act"><a class="btn wa" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent('שלום יוסי, יצרתי באתר הצעת מיתוג ואשמח שתעצב לי מיתוג אמיתי:\n'+k.brand.desc)+'">רוצים מיתוג אמיתי? דברו עם יוסי</a></div>'+
  '<p class="bk-note">זו הדמיה ראשונית שנוצרה אוטומטית. מיתוג מקצועי כולל לוגו מקורי, שפה גרפית מלאה וקבצים לדפוס.</p>'}
document.addEventListener('brandcat-hero',function(){var f=card.querySelector('.bk-prod');if(f&&S.kit){var c=f.querySelector('figcaption');f.innerHTML=prodHTML();f.appendChild(c)}});
function apply(scroll){
 var k=build();S.kit=k;save();showKit(k);box.classList.add('made');
 window.BrandCat.set(k.brand);
 if(scroll){var g=matchMedia('(max-width:860px)').matches?card:box;if(g)setTimeout(function(){g.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})},250)}}
function yossi(){S.kit=null;save();showYossi();box.classList.remove('made');window.BrandCat.set(null)}

box.addEventListener('click',function(e){
 var b=e.target.closest('.bk-c');if(b){S.manual=true;S.cat=+b.dataset.k;S.pool=[];S.own=false;marks();if(S.kit)apply();return}
 b=e.target.closest('.bk-s');if(b){S.sty=+b.dataset.k;S.pool=[];S.own=false;marks();if(S.kit)apply();return}
 b=e.target.closest('.bk-cp');if(b){var tx=b.dataset.t;try{navigator.clipboard.writeText(tx).then(function(){b.textContent='✓ הועתק';setTimeout(function(){b.textContent='העתק'},1400)})}catch(_){}return}
 b=e.target.closest('.bk-t');if(b){S.tone=b.dataset.t;S.pool=[];S.own=false;marks();if(S.kit)apply();return}
 b=e.target.closest('.bk-sl');if(b){S.txt=S.pool[+b.dataset.j];S.own=false;apply();return}
 if(e.target.closest('.bk-smore')){S.pool=pool();S.own=false;S.txt=S.pool[0];apply();return}
 if(e.target.closest('.bk-make')){S.more=false;apply(true);return}
 if(e.target.closest('.bk-togl')){S.more=!S.more;showKit(S.kit);var t=card.querySelector('.bk-togl');if(t)t.focus({preventScroll:true});return}
 if(e.target.closest('.bk-tocat')){var g=document.querySelector('.bc-grid');if(g)g.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(e.target.closest('.bk-more')){S.jit++;apply();return}
 if(e.target.closest('.bk-yossi')){yossi()}});
var nt;nameIn.addEventListener('input',function(){S.name=nameIn.value;autoCat();clearTimeout(nt);nt=setTimeout(function(){if(!S.own){S.pool=pool();S.txt=S.pool[0]}save();if(S.kit)apply()},350)});
tintIn.addEventListener('change',function(){S.tint=tintIn.checked;if(S.kit)apply()});
var ot;box.addEventListener('input',function(e){if(e.target.id!=='bk-own')return;var v=e.target.value.trim();clearTimeout(ot);ot=setTimeout(function(){if(v){S.txt=v;S.own=true}else{S.own=false;S.txt=S.pool[0]}var f=document.activeElement===e.target,pos=e.target.selectionStart;apply();if(f){var n=box.querySelector('#bk-own');n.focus();try{n.setSelectionRange(pos,pos)}catch(_){}}},600)});
box.addEventListener('change',function(e){if(e.target.id==='bk-print'){S.print=e.target.checked;apply()}});
/* כניסה מבחוץ: סלוגן ממעבדת המילים → מיתוג על המוצרים */
window.BrandKit={fromSlogan:function(name,labCat,text){if(name){S.name=name;nameIn.value=name}if(LABCAT_R[labCat]!=null)S.cat=LABCAT_R[labCat];S.pool=pool();if(S.pool.indexOf(text)<0)S.pool.unshift(text);S.pool=S.pool.slice(0,6);S.txt=text;S.own=false;S.print=true;marks();apply()}};
function autoCat(){var d=box.querySelector('.bk-det'),n=S.name.trim();if(!n){d.textContent='';return}var k=detectCat(n);
 if(k>=0&&!S.manual&&k!==S.cat){S.cat=k;S.pool=[];marks()}d.textContent=k>=0?(S.manual&&k!==S.cat?'':'✓ זיהינו את התחום: '+CATS[S.cat][1]+' (אפשר לשנות)'):'בחרו תחום מהרשימה'}
marks();
var was=false;try{was=(JSON.parse(localStorage.getItem('bkit')||'{}')||{}).on}catch(e){}
if(was)apply();else showYossi();
})();
