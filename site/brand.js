/* קטלוג מוצרי מיתוג: 10 המוצרים המומלצים, בתלת מימד שמסתובב, עם שם העסק על התווית, ורשימת הצעת מחיר לוואטסאפ */
(function(){
'use strict';
var root=document.getElementById('brandcat');if(!root)return;
var WA='972585671970';
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* [מזהה, שם, תיאור, אפשרויות, כמות מינימום, רוחב פריים, גובה פריים, תוויות לפי זווית {זווית:[x,y,w,h,סיבוב]} באחוזים מהפריים] */
var P=[
 ['mug','כוס לשתייה חמה','ספל קרמיקה שהלקוח מחזיק כל בוקר, והלוגו איתו.',['קרמיקה', 'צבעונית מבפנים', 'פורצלן מט', 'כוס קסם שמשנה צבע'],24,320,304,{0:[23,44.5,29.6,24,0],1:[31.9,46.1,33.7,25.2,0]}],
 ['thermo','כוס תרמית לדרך','שומרת חום ונוסעת עם הלקוח לכל מקום.',['350 מ״ל', 'נירוסטה 450 מ״ל', '500 מ״ל'],25,166,322,{0:[24,48,50,16,0],1:[24,48,50,16,0]}],
 ['tote','שקית בד','שקית לשימוש חוזר שמסתובבת בעיר שנים.',['אלבד (בד לא ארוג)', 'כותנה', 'יוטה'],50,230,362,{0:[26,58,48,16,0],1:[27,58,44,15,0]}],
 ['bag','שקית קניות איכותית','שקית נייר עבה עם ידיות חבל, לחנויות ומתנות.',['גימור מט', 'גימור מבריק', 'ידית חבל', 'ידית סרט'],250,322,308,{0:[24,55,50,15,0],1:[25,55,46,14,0]}],
 ['cards','כרטיסי ביקור','הדבר הראשון שנשאר ביד אחרי פגישה.',['מט', 'פינות עגולות', 'למינציה רכה', 'הטבעה בזהב'],100,129,91,{0:[33,44,32,20,0],1:[44,38,26,16,0]}],
 ['tshirt','חולצות','לצוות, לאירועים ולמכירה. הדפסה או רקמה.',['כותנה', 'דרייפיט', 'רקמה', 'פולו'],20,141,136,{0:[36,28,28,12,0]}],
 ['cap','כובע מצחייה','הלוגו בגובה העיניים של כל מי שעובר.',['הדפסה', 'רשת מאחור', 'רקמה'],25,147,100,{0:[34,38,32,14,0]}],
 ['pen','עטים ממותגים','המוצר הממותג הכי שימושי שיש.',['פלסטיק', 'מתכת', 'מתכת + חריטה בלייזר'],100,576,444,{0:[34,40,32,10,-26]}],
 ['power','מטען נייד','מתנה שכולם משתמשים בה, והשם שלכם עליה.',['5,000 mAh', '10,000 mAh', 'אלחוטי'],20,504,376,{0:[30,40,40,14,0]}],
 ['keys','מחזיק מפתחות','קטן, זול, ונשאר בכיס שנים.',['אקריליק', 'מתכת', 'עור'],50,230,402,{0:[22,66,56,14,0]}]
];
var QTY=[1,10,20,25,50,100,250,500,1000,2500];
/* מחירון: מחיר ליחידה (כולל הדפסת לוגו, לפני מע״מ), ומדרגות כמות: בסיסית, בינונית (5%), גדולה (10%) */
var PRICE={"mug": {"v": {"קרמיקה": 28, "צבעונית מבפנים": 32, "פורצלן מט": 36, "כוס קסם שמשנה צבע": 42}, "t": [100, 250]}, "thermo": {"v": {"350 מ״ל": 39, "נירוסטה 450 מ״ל": 45, "500 מ״ל": 52}, "t": [100, 250]}, "tote": {"v": {"אלבד (בד לא ארוג)": 7, "כותנה": 14, "יוטה": 18}, "t": [250, 500]}, "bag": {"v": {"גימור מט": 6.5, "גימור מבריק": 7, "ידית חבל": 7.5, "ידית סרט": 8.5}, "t": [500, 1000]}, "cards": {"v": {"מט": 0.6, "פינות עגולות": 0.8, "למינציה רכה": 0.9, "הטבעה בזהב": 1.6}, "t": [500, 1000]}, "tshirt": {"v": {"כותנה": 32, "דרייפיט": 38, "רקמה": 48, "פולו": 55}, "t": [50, 100]}, "cap": {"v": {"הדפסה": 26, "רשת מאחור": 29, "רקמה": 32}, "t": [100, 250]}, "pen": {"v": {"פלסטיק": 3.5, "מתכת": 9, "מתכת + חריטה בלייזר": 12}, "t": [500, 1000]}, "power": {"v": {"5,000 mAh": 49, "10,000 mAh": 69, "אלחוטי": 89}, "t": [50, 100]}, "keys": {"v": {"אקריליק": 7, "מתכת": 12, "עור": 16}, "t": [250, 500]}};
function nis(v){return '₪'+(Math.round(v*100)/100).toLocaleString('he-IL',{minimumFractionDigits:Math.round(v*100)%100?2:0,maximumFractionDigits:2})}
function unitOf(id,opt){var r=PRICE[id];if(!r)return 0;return r.v[opt]!=null?r.v[opt]:Math.min.apply(null,Object.keys(r.v).map(function(k){return r.v[k]}))}
function minPrice(id){var r=PRICE[id];return r?Math.min.apply(null,Object.keys(r.v).map(function(k){return r.v[k]})):0}
function disc(id,q){var r=PRICE[id];return !r?0:q>=r.t[1]?.1:q>=r.t[0]?.05:0}
function quote(id,q,opt){var r=PRICE[id];if(!r)return null;var b=unitOf(id,opt),d=disc(id,q),u=b*(1-d);return {base:b,unit:u,total:u*q,d:d,save:b*q*d}}
function fmtN(n){return n.toLocaleString('he-IL')}
/* תיבת המחיר: מחיר לסוג שנבחר, טבלת מדרגות כמות, וסיכום */
function priceBox(p){if(!PRICE[p[0]])return '';
 return '<div class="bp-price" aria-live="polite"><div class="bp-head"><span>מחיר ליחידה</span><b class="bp-unit"></b><small>לפני מע״מ</small></div>'+
  '<table class="bp-tbl"><thead><tr><th>כמות</th><th>ליחידה</th><th>הנחה</th></tr></thead><tbody></tbody></table>'+
  '<div class="bp-total"><span class="bp-tl"></span><b class="bp-tv"></b></div><div class="bp-save"></div></div>'}
function paintPrice(a){var id=a.dataset.id,p=byId(id),r=PRICE[id],box=a.querySelector('.bp-price');if(!box)return;
 var sel=a.querySelector('.bp-sel'),opt=sel&&getComputedStyle(sel.parentNode).display!=='none'?sel.value:(a.querySelector('.bp-o.on')||{}).textContent,q=+a.querySelector('.bp-row select').value,o=quote(id,q,opt),b=o.base;
 box.querySelector('.bp-unit').textContent=nis(b);
 var rows=[[p[4],r.t[0]-1,0],[r.t[0],r.t[1]-1,.05],[r.t[1],0,.1]],ai=o.d>=.1?2:o.d>=.05?1:0;
 box.querySelector('tbody').innerHTML=rows.map(function(x,j){return '<tr'+(j===ai?' class="on"':'')+'><td><bdi dir="ltr">'+fmtN(x[0])+(x[1]?'–'+fmtN(x[1]):'+')+'</bdi></td><td>'+nis(b*(1-x[2]))+'</td><td>'+(x[2]?'<i>'+Math.round(x[2]*100)+'%</i>':'—')+'</td></tr>'}).join('');
 box.querySelector('.bp-tl').textContent='סה״כ ל־'+fmtN(q)+' יח׳';box.querySelector('.bp-tv').textContent=nis(o.total);
 box.querySelector('.bp-save').textContent=o.d?'חסכתם '+nis(o.save)+' ('+Math.round(o.d*100)+'% הנחת כמות)':'';}
function qtyOpts(p){var r=(PRICE[p[0]]||{t:[0,0]}).t,L=QTY.filter(function(q){return q>=p[4]}).slice(0,6);[r[0],r[1]].forEach(function(t){if(t&&L.indexOf(t)<0)L.push(t)});return L.sort(function(a,b){return a-b})}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function byId(id){for(var k=0;k<P.length;k++)if(P[k][0]===id)return P[k];return null}

/* המיתוג שמוצג על המוצרים. ברירת המחדל: המיתוג של יוסי ציטרון עם ציטי.
   מחולל המיתוג (brandkit.js) מחליף אותו דרך window.BrandCat.set() */
var YOSSI={inkL:'#FFD24A',inkD:'#17123F',name:'יוסי ציטרון',font:'"Rubik","Heebo",sans-serif',weight:800,fg:'#FFD24A',bg:'#17123F',ring:'#FFD24A',mark:'<img src="img/citi-badge.webp" alt="">',primary:null,yossi:true};
var BRAND=YOSSI,SPR={};
/* אזורי ההדפסה המדויקים על כל זווית: 4 פינות באחוזים מהפריים, האם המשטח גלילי, ובהירות האזור (להצללה) */
var QD={"mug":{"0":{"q":[[14,32],[60,32],[60,84],[14,84]],"c":1,"l":0.3},"1":{"q":[[20,38],[64,37],[64,87],[20,88]],"c":1,"l":0.3}},"thermo":{"0":{"q":[[16,36],[84,36],[84,80],[16,80]],"c":1,"l":0.3},"1":{"q":[[16,37],[82,37],[82,80],[16,80]],"c":1,"l":0.3}},"tote":{"0":{"q":[[16,46],[84,46],[84,88],[16,88]],"c":0,"l":0.3},"1":{"q":[[20,46],[80,46],[80,88],[20,88]],"c":0,"l":0.3}},"bag":{"0":{"q":[[16,50],[84,50],[84,90],[16,90]],"c":0,"l":0.3},"1":{"q":[[31,51],[73,49],[73,88],[31,90]],"c":0,"l":0.3}},"cards":{"0":{"q":[[30.5,39.5],[72.5,40.5],[72,61.5],[29.8,60.5]],"c":0,"l":0.693},"1":{"q":[[29.5,36.5],[66,26.5],[70.5,46.5],[33.3,56.5]],"c":0,"l":0.698}},"tshirt":{"0":{"q":[[30,22],[70,22],[70,56],[30,56]],"c":0,"l":0.3},"1":{"q":[[35,22],[66,20],[66,52],[35,54]],"c":0,"l":0.3}},"cap":{"0":{"q":[[33,24],[67,24],[67,56],[33,56]],"c":1,"l":0.3},"1":{"q":[[29,31],[55,27],[55,56],[29,60]],"c":1,"l":0.3}},"pen":{"0":{"q":[[30,48.6],[56,48.6],[56,53.4],[30,53.4]],"c":1,"l":0.3},"1":{"q":[[40,38.7],[56.7,55],[54.9,58],[38.2,41.7]],"c":1,"l":0.3}},"power":{"0":{"q":[[22,26],[78,26],[78,74],[22,74]],"c":0,"l":0.3},"1":{"q":[[27.6,55.6],[53,29.9],[68.7,38.6],[43.3,67.6]],"c":0,"l":0.3}},"keys":{"0":{"q":[[20,57],[80,57],[80,93],[20,93]],"c":0,"l":0.3},"1":{"q":[[24,58],[76,58],[76,92],[24,92]],"c":0,"l":0.3}}};
var BW=400;
/* תווית: הסמל והשם בצבעי המותג, נבנית ישרה ואז "נמתחת" אל ארבע הפינות של אזור ההדפסה */
function ratio(p,d){var q=d.q,W=p[5],H=p[6];function dist(a,b){var dx=(a[0]-b[0])*W,dy=(a[1]-b[1])*H;return Math.sqrt(dx*dx+dy*dy)}
 return (dist(q[0],q[3])+dist(q[1],q[2]))/(dist(q[0],q[1])+dist(q[3],q[2]))}
var LIGHT={tote:1};
function label(p,d){
 var nm=BRAND.name||'',t=nm.length>16?nm.slice(0,15)+'…':nm,R=ratio(p,d),BH=Math.round(BW*R),stk=R>.42;
 var ink=LIGHT[p[0]]?(BRAND.inkD||BRAND.bg):(BRAND.inkL||BRAND.fg),mk=BRAND.markInk?BRAND.markInk(ink):BRAND.mark;
 var ms=stk?Math.round(Math.min(BH*.56,BW*.42)):Math.round(BH*.86);
 var fs=stk?Math.min(BH*.3,BW*.96/Math.max(3,t.length)*1.55):Math.min(BH*.58,(BW-BH*1.05)/Math.max(3,t.length)*1.5);
 return '<i class="bp-lb'+(stk?' stk':'')+(d.c?' cyl':'')+(LIGHT[p[0]]?' dk':'')+'" data-q="'+d.q.join(';')+'" style="width:'+BW+'px;height:'+BH+'px;font-size:'+fs.toFixed(1)+'px;color:'+ink+';font-family:'+BRAND.font+';font-weight:'+BRAND.weight+'">'+
  '<span class="bp-mk" style="width:'+ms+'px;height:'+ms+'px">'+mk+'</span><b>'+esc(t)+'</b></i>'}
/* הצללה: אותה תמונה בגווני אפור, רק בתוך אזור ההדפסה, במצב הכפלה. כך ההדפס מקבל את האור והקפלים של המוצר */
function shade(p,d,k){var b=Math.min(4.2,.93/Math.max(.12,d.l)),o=d.l>.45?.9:.6;
 return '<i class="bp-sh" style="clip-path:polygon('+d.q.map(function(x){return x[0]+'% '+x[1]+'%'}).join(',')+');background-image:url(img/prod/'+p[0]+'.webp);background-position:'+(k*100/3)+'% 0;filter:grayscale(1) brightness('+b.toFixed(2)+') contrast(1.15);opacity:'+o+'"></i>'}
/* מתיחה פרספקטיבית: מלבן התווית אל ארבע הפינות (מטריצה תלת־ממדית) */
function proj(w,h,q){var x0=q[0][0],y0=q[0][1],x1=q[1][0],y1=q[1][1],x2=q[2][0],y2=q[2][1],x3=q[3][0],y3=q[3][1];
 var dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,det=dx1*dy2-dx2*dy1,g=(dx3*dy2-dx2*dy3)/det,hh=(dx1*dy3-dx3*dy1)/det;
 var a=(x1-x0+g*x1)/w,d=(y1-y0+g*y1)/w,b=(x3-x0+hh*x3)/h,e=(y3-y0+hh*y3)/h;g/=w;hh/=h;
 return 'matrix3d('+[a,d,0,g,b,e,0,hh,0,0,1,0,x0,y0,0,1].map(function(v){return +v.toFixed(6)}).join(',')+')'}
function place(st){var w=st.clientWidth,h=st.clientHeight;if(!w||!h)return;
 [].forEach.call(st.querySelectorAll('.bp-lb'),function(el){var q=el.dataset.q.split(';').map(function(s){var v=s.split(',');return [v[0]/100*w,v[1]/100*h]});
  el.style.transform=proj(el.offsetWidth,el.offsetHeight,q)})}
var RO=window.ResizeObserver?new ResizeObserver(function(es){es.forEach(function(e){place(e.target)})}):null;
function watch(scope){[].forEach.call(scope.querySelectorAll('.bp-st'),function(st){if(RO)RO.observe(st);place(st)})}
addEventListener('resize',function(){watch(document)});
function stage(p,cls){
 var f='',Q=QD[p[0]]||{};for(var k=0;k<4;k++){var d=Q[k];f+='<span class="bp-f'+(k===0?' on':'')+'"><i class="bp-im" style="background-position:'+(k*100/3)+'% 0"></i>'+(d?label(p,d):'')+'</span>'}
 var r=p[5]/p[6],src=SPR[p[0]]||'img/prod/'+p[0]+'.webp';
 return '<div class="bp-st'+(cls?' '+cls:'')+'" style="aspect-ratio:'+p[5]+'/'+p[6]+';--w:min(86%,'+(58.5*r).toFixed(2)+'%);--mw:'+Math.min(100,100*r).toFixed(1)+'%;--img:url('+src+')">'+f+'</div>'}

/* צביעת המוצר בצבע המותג: רק החלקים הכחולים מקבלים את הצבע החדש, הזהב והבד נשארים */
function rgb2hsl(r,g,b){r/=255;g/=255;b/=255;var mx=Math.max(r,g,b),mn=Math.min(r,g,b),h=0,s=0,l=(mx+mn)/2,d=mx-mn;
 if(d){s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return [h,s,l]}
function hsl2rgb(h,s,l){h=(h%360+360)%360/360;function f(p,q,t){if(t<0)t+=1;if(t>1)t-=1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p}
 if(!s)return [l*255,l*255,l*255];var q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;return [f(p,q,h+1/3)*255,f(p,q,h)*255,f(p,q,h-1/3)*255]}
function hex2hsl(x){x=x.replace('#','');return rgb2hsl(parseInt(x.substr(0,2),16),parseInt(x.substr(2,2),16),parseInt(x.substr(4,2),16))}
var IMGS={};
function loadImg(id){return IMGS[id]||(IMGS[id]=new Promise(function(res,rej){var im=new Image();im.onload=function(){res(im)};im.onerror=rej;im.src='img/prod/'+id+'.webp'}))}
function recolor(hex){
 var T=hex2hsl(hex),ref=.27;
 return Promise.all(P.map(function(p){return loadImg(p[0]).then(function(im){
  var c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;var x=c.getContext('2d');x.drawImage(im,0,0);
  var d=x.getImageData(0,0,c.width,c.height),a=d.data;
  for(var i=0;i<a.length;i+=4){if(a[i+3]<8)continue;var h=rgb2hsl(a[i],a[i+1],a[i+2]);
   if(h[0]>180&&h[0]<300&&h[1]>.015&&h[2]<.9){var L=Math.min(.95,h[2]/ref*T[2]);var o=hsl2rgb(T[0],Math.min(1,T[1]*(.75+h[1]*.4)),L);a[i]=o[0];a[i+1]=o[1];a[i+2]=o[2]}}
  x.putImageData(d,0,0);return [p[0],c.toDataURL('image/webp',.9)]})}))}
var tok=0;
/* תמונות התלת מימד של המיתוג הנוכחי (נוצרות במנוע brand3d.js) */
var T3={thumbs:null,hero:null},YD={"power":[353,662,8],"keys":[401,709,8],"cap":[674,514,8],"pen":[131,1183,8],"tote":[244,314,8],"bag":[241,311,8],"mug":[321,299,8],"thermo":[300,637,8],"cards":[319,242,8],"tshirt":[544,594,8]};
function when3d(){if(window.Brand3D)return Promise.resolve();if(!document.getElementById('b3d-js')){var sc=document.createElement('script');sc.type='module';sc.src='brand3d.js?v=12';sc.id='b3d-js';document.head.appendChild(sc)}return new Promise(function(r){document.addEventListener('brand3d-ready',r,{once:true})})}
function fire(){document.dispatchEvent(new CustomEvent('brandcat-hero'))}
window.BrandCat={set:function(kit){
 var was=!BRAND.yossi;BRAND=kit||YOSSI;var my=++tok;if(BRAND.yossi||!was)T3={thumbs:null,hero:null};render();
 if(BRAND.yossi){fire();return Promise.resolve()}
 function ok(){return my===tok}
 /* קודם התמונה של כל המוצרים (מהירה, מוצגת גם במחולל), ואחר כך גיליונות הסיבוב לרשת */
 return when3d().then(function(){return Brand3D.hero(BRAND)}).then(function(h){if(!ok()||!h)return;T3.hero=h;render();fire();return Brand3D.thumbs(BRAND,ok)}).then(function(t){if(!ok()||!t)return;T3.thumbs=t;render()}).catch(function(e){console.warn(e)})},
 hero:function(){return BRAND.yossi?null:T3.hero},
 title:function(id){var p=byId(id);return p?p[1]:id},
 yossi:YOSSI};

/* רשימת הצעת מחיר נשמרת בדפדפן */
var Q=[];
try{Q=JSON.parse(localStorage.getItem('brand-q')||'[]').filter(function(x){return byId(x.id)})}catch(e){}
function save(){try{localStorage.setItem('brand-q',JSON.stringify(Q))}catch(e){}}

root.innerHTML='<div id="bkit"></div>'+
 '<div class="bc-head"><h2 class="serif">10 המוצרים הכי מבוקשים</h2><p>גררו כל מוצר כדי לסובב אותו ולראות אותו מכל הצדדים.</p></div>'+
 '<div class="bc-scene"></div><div class="bc-grid"></div>'+
 '<div class="bc-more"><b>מחפשים משהו אחר?</b><span>אפשר למתג כמעט כל דבר: מטריות, סינרים, אוהלים, מבשמי רכב, צמידים, כרטיסי ברכה, שקיות ניילון ועוד. ספרו לי מה אתם צריכים.</span><a class="btn wa" href="https://wa.me/'+WA+'?text='+encodeURIComponent('שלום יוסי, אני מחפש מוצר מיתוג נוסף: ')+'" rel="noopener">שאלו את יוסי</a></div>'+
 '<button type="button" class="bc-fab" hidden aria-haspopup="dialog"><span class="bc-n">0</span> מוצרים בבקשה להצעת מחיר <b>לצפייה ושליחה ←</b></button>'+
 '<div class="bc-sheet" hidden role="dialog" aria-modal="true" aria-labelledby="bc-st"><div class="bc-bg" data-x></div><div class="bc-panel"><div class="bc-ph"><h3 id="bc-st" class="serif">בקשה להצעת מחיר</h3><button type="button" class="bc-x" data-x aria-label="סגור">✕</button></div><ul class="bc-list"></ul>'+
 '<label class="bc-f">הערות (צבעים, תאריך יעד, כתובת למשלוח)<textarea id="bc-note" rows="2"></textarea></label><div class="bc-act"><a class="btn wa bc-send" rel="noopener">שליחה ליוסי בוואטסאפ</a><button type="button" class="btn bc-clear">ניקוי הרשימה</button></div><p class="bc-fine">המחיר תלוי בכמות, בחומר ובמספר צבעי ההדפסה. יוסי יחזור אליכם עם הצעה מסודרת והדמיה.</p></div></div>';

var grid=root.querySelector('.bc-grid');
/* כרטיס קומפקטי ברשת: תמונה, שם ומחיר בסיסי. לחיצה פותחת את המחירון המלא */
/* גיליונות חזית: זוויות צפופות סביב החזית לנדנוד חלק ברשת. [רוחב, גובה, מספר, זווית:מסגרת] */
var YF={cap:[294,209,7,'-45:0,-35:1,-25:2,-12:3,0:4,20:5,35:6'],cards:[229,182,6,'-40:0,-26:1,-13:2,0:3,22:4,40:5']};
/* כל גיליון מקבל מפה של זווית→מסגרת סביב החזית. השכבה העליונה מתמזגת לאט למסגרת הבאה */
function spr(src,n,w,h,fa,cls){var bs='background-image:url('+src+');background-size:'+(n*100)+'% 100%;background-position:0 0';
 return '<span class="bp-ys'+(cls||'')+'" data-n="'+n+'" data-fa="'+fa+'" style="aspect-ratio:'+w+'/'+h+';'+bs+'"><i class="bp-ys2" style="'+bs+'"></i></span>'}
function picHTML(p){var id=p[0];
 /* המיתוג של יוסי: הצילום החד מהחזית, עם הטיה תלת־ממדית רציפה (CSS) במקום החלפת תמונות */
 if(BRAND.yossi)return '<span class="bp-hq" style="--d:'+(-(P.findIndex(function(x){return x[0]===id})*1.3)).toFixed(1)+'s"><img src="img/yossi/hq/'+id+'.webp" alt="" draggable="false"></span>';
 var t=T3.thumbs&&T3.thumbs[id];if(!t)return '<span class="bp-wait">יוצר הדמיה…</span>';
 return '<span class="bp-hq bp-3d" style="--d:'+(-(P.findIndex(function(x){return x[0]===id})*1.3)).toFixed(1)+'s"><img src="'+t.src+'" alt="" draggable="false"></span>'}
/* תנועה עדינה: נדנוד איטי סביב החזית עם המיתוג, לא סיבוב מלא */
var SPIN=[],SIO=window.IntersectionObserver?new IntersectionObserver(function(es){es.forEach(function(e){e.target._vis=e.isIntersecting})}):null,RM=matchMedia('(prefers-reduced-motion:reduce)');
function pos(el,k){var n=+el.dataset.n||4;return (k*100/(n-1))+'% 0'}
function sway(el,a){var M=el._fa,i=0;while(i<M.length-2&&a>M[i+1][0])i++;
 var A=M[i],B=M[i+1],t=Math.max(0,Math.min(1,(a-A[0])/(B[0]-A[0])));
 /* כל זווית מחזיקה יציב, והמעבר לזווית הבאה קצר ורך, כדי שלא ייראה לוגו כפול */
 t=Math.max(0,Math.min(1,(t-.4)/.2));t=t*t*(3-2*t);
 var near=t<.5?A:B,far=t<.5?B:A,w=t<.5?t:1-t;
 if(el._f!==near[1]){el._f=near[1];el.style.backgroundPosition=pos(el,near[1])}
 if(el._g!==far[1]){el._g=far[1];el._two.style.backgroundPosition=pos(el,far[1])}
 el._two.style.opacity=w.toFixed(3)}
function spinAll(scope){[].forEach.call(scope.querySelectorAll('.bp-ys[data-fa]'),function(el,j){if(el._sp)return;el._sp=1;el._off=j*1.7;el._vis=!SIO;el._two=el.querySelector('.bp-ys2');
 el._fa=el.dataset.fa.split(',').map(function(x){x=x.split(':');return [+x[0],+x[1]]});if(SIO)SIO.observe(el);SPIN.push(el);sway(el,0)})}
(function tick(t){requestAnimationFrame(tick);SPIN=SPIN.filter(function(el){return el.isConnected});if(RM.matches)return;
 SPIN.forEach(function(el){if(!el._vis)return;var M=el._fa,amp=Math.min(-M[0][0],M[M.length-1][0])*.85;sway(el,amp*Math.sin(t/1700+el._off))})})(0);
function compact(p,n){var inQ=Q.some(function(x){return x.id===p[0]});
 return '<article class="bpc'+(inQ?' in':'')+'" data-id="'+p[0]+'"><button type="button" class="bpc-btn" aria-haspopup="dialog" aria-label="'+esc(p[1])+', החל מ־'+nis(minPrice(p[0]))+' ליחידה. לחצו למחירון המלא">'+
  '<span class="bpc-pic">'+picHTML(p)+'<span class="bp-rank">'+(n<3?'🏆 ':'')+'#'+(n+1)+'</span>'+(inQ?'<span class="bpc-in">✓ ברשימה</span>':'')+'</span>'+
  '<span class="bpc-b"><b class="bpc-n">'+esc(p[1])+'</b><span class="bpc-p"><small>החל מ־</small><strong>'+nis(minPrice(p[0]))+'</strong><small>ליח׳</small></span><span class="bpc-go">מחירון ופרטים ←</span></span></button></article>'}
function card(p,n){
 var inQ=Q.some(function(x){return x.id===p[0]});
 var real=BRAND.yossi,rk='<span class="bp-rank">'+(n<3?'🏆 ':'')+'#'+(n+1)+'</span>';
 return '<article class="bp'+(inQ?' in':'')+'" data-id="'+p[0]+'">'+'<button type="button" class="bp-pic real" data-3d="'+p[0]+'" aria-label="'+esc(p[1])+': צפייה וסיבוב בתלת מימד">'+
  picHTML(p)+
  rk+'<span class="bp-360">🔄 תלת מימד</span></button>'+
  '<div class="bp-body"><h3>'+esc(p[1])+'</h3><p>'+esc(p[2])+'</p>'+
  '<div class="bp-opts" role="radiogroup" aria-label="סוג">'+p[3].map(function(o,k){return '<button type="button" role="radio" aria-checked="'+(k===0)+'" class="bp-o'+(k===0?' on':'')+'" data-p="'+nis(unitOf(p[0],o))+'">'+esc(o)+'</button>'}).join('')+'</div>'+
  '<label class="bp-q bp-selw"><span>סוג</span><select class="bp-sel" aria-label="סוג">'+p[3].map(function(o){return '<option value="'+esc(o)+'">'+esc(o)+' · '+nis(unitOf(p[0],o))+'</option>'}).join('')+'</select></label>'+
  priceBox(p)+'<div class="bp-row"><label class="bp-q"><span>כמות</span><select aria-label="כמות">'+qtyOpts(p).map(function(q){return '<option value="'+q+'">'+q.toLocaleString('he-IL')+'</option>'}).join('')+'</select></label><button type="button" class="btn p bp-add">'+(inQ?'✓ ברשימה':'+ להצעת מחיר')+'</button></div>'+
  '<small class="bp-min">מינימום להזמנה: '+p[4].toLocaleString('he-IL')+' יח׳ · המחירים כוללים הדפסת לוגו, לפני מע״מ</small></div></article>'}
/* תמונת אווירה: בית קפה אמיתי, והמיתוג מודפס על המוצרים שבתמונה */
var SCENE=['scene','','',[],0,1376,768,{}],SQ=[
 {q:[[22.2,45.4],[41.6,45.4],[41.6,55.6],[22.2,55.6]],c:0},
 {q:[[26.4,68.2],[37.6,68.2],[37.6,77.4],[26.4,77.4]],c:1},
 {q:[[43.8,54],[50.6,54],[50.6,64.4],[43.8,64.4]],c:1},
 {q:[[64.2,50.4],[71.4,47.8],[72.2,55.6],[64.9,58.8]],c:1}];
function scene(){
 if(BRAND.yossi)return '<div class="bc-gal" tabindex="0" role="region" aria-label="גלריית מוצרי המיתוג"><figure class="g-main"><img src="img/brand/all.webp" alt="כל מוצרי המיתוג של יוסי ציטרון" width="1376" height="768"><figcaption>כל המוצרים, עם המיתוג של יוסי ציטרון וציטי</figcaption></figure>'+
  [['cafe','בבית הקפה: ספל וכוס תרמית'],['street','ברחובות ירושלים: שקיות שמסתובבות בעיר'],['shop','בחנות: חולצה וכובע לצוות']].map(function(x){return '<figure><img src="img/brand/'+x[0]+'.webp" alt="'+x[1]+'" width="1376" height="768" loading="lazy"><figcaption>'+x[1]+'</figcaption></figure>'}).join('')+'</div>';
 return '<figure class="bc-hero3">'+(T3.hero?'<img src="'+T3.hero+'" alt="כל המוצרים עם המיתוג של '+esc(BRAND.name)+'" width="1376" height="768">':'<span class="bp-wait">יוצר הדמיה של כל המוצרים…</span>')+'<figcaption>כל המוצרים עם המיתוג של '+esc(BRAND.name)+'. לחצו על מוצר כדי לסובב אותו</figcaption></figure>';
 var f='';SQ.forEach(function(d){f+=label(SCENE,d)});
 return '<div class="bp-st bc-sst" style="aspect-ratio:1376/768"><img src="img/prod/scene.webp" alt="מוצרי מיתוג על דלפק של בית קפה" width="1376" height="768" loading="lazy">'+f+'</div><p class="bc-cap">כך זה נראה במציאות: המוצרים עם '+(BRAND.yossi?'המיתוג של יוסי':'המיתוג של '+esc(BRAND.name))+' על הדלפק</p>'}
function render(){var hp=root.querySelector('.bc-head p');if(hp)hp.textContent=BRAND.yossi?'לחצו על מוצר כדי לראות ולסובב אותו בתלת מימד מכל כיוון. רוצים לראות את העסק שלכם? צרו מיתוג במחולל למעלה.':'המוצרים עם המיתוג של '+BRAND.name+'. לחצו על מוצר כדי לראות ולסובב אותו בתלת מימד.';root.querySelector('.bc-scene').innerHTML=scene();watch(root.querySelector('.bc-scene'));grid.innerHTML=P.map(compact).join('');spinAll(grid);watch(grid)}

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

document.addEventListener('brand3d-add',function(e){var p=byId(e.detail);if(!p)return;if(!Q.some(function(x){return x.id===p[0]}))Q.push({id:p[0],opt:p[3][0],qty:QTY.filter(function(q){return q>=p[4]})[0]});save();bar();render()});
/* חלון המוצר: מחירון מלא, סוגים, כמויות והוספה להצעה */
var dlg=document.createElement('div');dlg.className='bc-dlg';dlg.hidden=true;dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');dlg.setAttribute('aria-label','פרטי מוצר ומחירון');
dlg.innerHTML='<div class="bc-dbg" data-dx></div><div class="bc-dpanel"><button type="button" class="bc-dx" data-dx aria-label="סגור">✕</button><div class="bc-dbody"></div></div>';document.body.appendChild(dlg);
var dLast=null;
function openDetail(id){var n=P.findIndex(function(x){return x[0]===id}),p=P[n];dLast=document.activeElement;
 var b=dlg.querySelector('.bc-dbody');b.innerHTML=card(p,n);var a=b.querySelector('.bp');a.addEventListener('change',function(){paintPrice(a)});paintPrice(a);watch(b);spinAll(b);
 dlg.hidden=false;document.documentElement.classList.add('ms-open');requestAnimationFrame(function(){dlg.classList.add('on');dlg.querySelector('.bc-dx').focus({preventScroll:true})});bar()}
function closeDetail(){if(dlg.hidden)return;dlg.classList.remove('on');dlg.hidden=true;if(sh.hidden)document.documentElement.classList.remove('ms-open');render();bar();if(dLast&&dLast.focus){var t=grid.querySelector('.bpc[data-id="'+(dLast.closest&&dLast.closest('[data-id]')?dLast.closest('[data-id]').dataset.id:'')+'"] .bpc-btn');(t||dLast).focus({preventScroll:true})}}
dlg.addEventListener('click',function(e){if(e.target.closest('[data-dx]'))return closeDetail();cardAct(e)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!dlg.hidden&&(!document.querySelector('.b3d')||document.querySelector('.b3d').hidden))closeDetail()});
grid.addEventListener('click',function(e){var c=e.target.closest('.bpc');if(c)openDetail(c.dataset.id)});
function cardAct(e){
 var v=e.target.closest('[data-3d]');if(v){var id=v.dataset['3d'];when3d().then(function(){Brand3D.open(id,BRAND)});return}
 var a=e.target.closest('.bp');if(!a)return;
 var o=e.target.closest('.bp-o');
 if(o){[].forEach.call(a.querySelectorAll('.bp-o'),function(x){var on=x===o;x.classList.toggle('on',on);x.setAttribute('aria-checked',on)});var sl=a.querySelector('.bp-sel');if(sl)sl.value=o.textContent;paintPrice(a);return}
 if(e.target.closest('.bp-add')){
  var p=byId(a.dataset.id),sel=a.querySelector('.bp-sel'),opt=getComputedStyle(sel.parentNode).display!=='none'?sel.value:a.querySelector('.bp-o.on').textContent,qty=+a.querySelector('.bp-row select').value;
  var ex=Q.filter(function(x){return x.id===p[0]&&x.opt===opt})[0];
  if(ex)ex.qty=qty;else Q.push({id:p[0],opt:opt,qty:qty});
  save();a.classList.add('in','pop');setTimeout(function(){a.classList.remove('pop')},500);a.querySelector('.bp-add').textContent='✓ נוסף להצעת המחיר';bar()}}

/* הסרגל הצף והגיליון, ישירות בגוף הדף כדי שיכסו את המסך כראוי */
var fab=root.querySelector('.bc-fab'),sh=root.querySelector('.bc-sheet'),last=null,pg=root.closest('.pg');
document.body.appendChild(fab);document.body.appendChild(sh);
function bar(){var n=Q.length;fab.hidden=!n||!sh.hidden||pg.hidden||!dlg.hidden;fab.querySelector('.bc-n').textContent=n;if(!sh.hidden)fill()}
function msg(){var nm=!BRAND.yossi&&BRAND.name?' עבור '+BRAND.name:'';var kit=!BRAND.yossi&&BRAND.desc?'\nהמיתוג שבחרתי: '+BRAND.desc:'';var note=document.getElementById('bc-note').value.trim();
 return 'שלום יוסי, אשמח להצעת מחיר למוצרי מיתוג'+nm+':\n'+Q.map(function(x,k){var p=byId(x.id);var o=quote(p[0],x.qty,x.opt);return (k+1)+'. '+p[1]+' ('+x.opt+') · '+x.qty.toLocaleString('he-IL')+' יח׳'+(o?' · '+nis(o.unit)+' ליח׳ = '+nis(o.total)+(o.d?' (הנחה '+Math.round(o.d*100)+'%)':''):'')}).join('\n')+'\nסה״כ משוער: '+nis(Q.reduce(function(s,x){var o=quote(x.id,x.qty,x.opt);return s+(o?o.total:0)},0))+' לפני מע״מ'+kit+(note?'\nהערות: '+note:'')}
function fill(){
 var ul=sh.querySelector('.bc-list');
 ul.innerHTML=Q.length?Q.map(function(x,k){var p=byId(x.id);return '<li><span class="bc-th">'+stage(p,'mini')+'</span><div><b>'+esc(p[1])+'</b><small>'+esc(x.opt)+'</small><small class="bc-lp">'+(function(){var o=quote(p[0],x.qty,x.opt);return o?nis(o.unit)+' ליח׳ · '+nis(o.total)+(o.d?' · '+Math.round(o.d*100)+'% הנחה':''):''})()+'</small></div><label class="bp-q"><span class="vh">כמות</span><input type="number" min="1" step="1" value="'+x.qty+'" data-k="'+k+'" aria-label="כמות של '+esc(p[1])+'"></label><button type="button" class="bc-rm" data-k="'+k+'" aria-label="הסרת '+esc(p[1])+'">✕</button></li>'}).join(''):'<li class="bc-empty">הרשימה ריקה. בחרו מוצרים מהקטלוג.</li>';
 var tot=Q.reduce(function(s,x){var o=quote(x.id,x.qty,x.opt);return s+(o?o.total:0)},0),sv=Q.reduce(function(s,x){var o=quote(x.id,x.qty,x.opt);return s+(o?o.save:0)},0),te=sh.querySelector('.bc-total');
 if(!te){te=document.createElement('p');te.className='bc-total';ul.after(te)}te.innerHTML=Q.length?'סה״כ משוער: <b>'+nis(tot)+'</b> לפני מע״מ'+(sv?' · <em>חסכתם '+nis(sv)+'</em>':''):'';
 sh.querySelector('.bc-send').href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg());
 sh.querySelector('.bc-send').classList.toggle('off',!Q.length);requestAnimationFrame(function(){watch(ul)})}
function open(){closeDetail();last=document.activeElement;fill();sh.hidden=false;fab.hidden=true;document.documentElement.classList.add('ms-open');requestAnimationFrame(function(){sh.classList.add('on');sh.querySelector('.bc-x').focus({preventScroll:true})})}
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
