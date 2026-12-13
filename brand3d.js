/* מוצרי מיתוג בתלת מימד אמיתי: מודלים, הדפס הלוגו על המשטח, צופה לסיבוב ידני, ותמונות לכרטיסים */
import * as THREE from './vendor/three.module.js';
import {OrbitControls} from './vendor/OrbitControls.js';
import {RoomEnvironment} from './vendor/RoomEnvironment.js';
import {RGBELoader} from './vendor/RGBELoader.js';
import {DecalGeometry} from './vendor/DecalGeometry.js';

const YD={"power":[353,662,8],"keys":[401,709,8],"cap":[674,514,8],"pen":[131,1183,8],"tote":[244,314,8],"bag":[241,311,8],"mug":[321,299,8],"thermo":[300,637,8],"cards":[319,242,8],"tshirt":[544,594,8]};
const NAVY='#1B2563',GOLD='#D2A43A',CREAM='#EFE5CF';
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- חומרים ---------- */
const M={
 ceramic:c=>new THREE.MeshPhysicalMaterial({color:new THREE.Color(c).multiplyScalar(.78),roughness:.32,clearcoat:1,clearcoatRoughness:.06,ior:1.5}),
 glaze:c=>new THREE.MeshPhysicalMaterial({color:c,roughness:.12,clearcoat:.6,clearcoatRoughness:.05}),
 matte:c=>new THREE.MeshStandardMaterial({color:c,roughness:.55,metalness:.15}),
 fabric:c=>new THREE.MeshPhysicalMaterial({color:c,roughness:.88,sheen:.6,sheenRoughness:.7,sheenColor:new THREE.Color(c).lerp(new THREE.Color('#ffffff'),.12)}),
 paper:c=>new THREE.MeshStandardMaterial({color:c,roughness:.75}),
 gold:()=>new THREE.MeshStandardMaterial({color:GOLD,roughness:.28,metalness:.95}),
 steel:()=>new THREE.MeshStandardMaterial({color:'#C9CDD4',roughness:.3,metalness:.95}),
 cream:()=>new THREE.MeshStandardMaterial({color:CREAM,roughness:.35})
};
function dark(c,k){return new THREE.Color(c).multiplyScalar(k)}

/* ---------- טקסטורת הלוגו: הסמל מעל השם, או בשורה (לעט) ---------- */
const IMGS={};
function loadImg(src){return IMGS[src]||(IMGS[src]=new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src}))}
function markSrc(B,ink){
 if(B.yossi)return 'img/citi-badge-hq.webp';
 let svg=B.markInk?B.markInk(ink):'';
 svg=svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" ');
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)}
async function fontReady(B){try{const fam=(B.font||'Rubik').split(',')[0];await document.fonts.load(`${B.weight||700} 80px ${fam}`,'אבג')}catch(e){}}
async function logoTex(B,ink,mode){
 await fontReady(B);
 const img=await loadImg(markSrc(B,ink)).catch(()=>null);
 const stack=mode!=='row',sq=mode==='sq',W=sq?1536:stack?2048:3072,H=stack?1536:576,c=document.createElement('canvas');c.width=W;c.height=H;
 const x=c.getContext('2d');x.clearRect(0,0,W,H);x.fillStyle=ink;x.direction='rtl';x.textAlign='center';x.textBaseline='middle';
 const name=B.name||'',font=s=>`${B.weight||700} ${s}px ${B.font||'Rubik,sans-serif'}`;
 const fit=(max,wmax)=>{let s=max;x.font=font(s);while(x.measureText(name).width>wmax&&s>20){s-=4;x.font=font(s)}return s};
 if(stack){
  const es=H*(sq?.66:.52);if(img)x.drawImage(img,(W-es)/2,H*.02,es,es);
  if(sq){fit(H*.17,W*.8);x.fillText(name,W/2,H*.82)}
  else if(B.slogan){fit(H*.24,W*.94);x.fillText(name,W/2,H*.72);const sl=B.slogan,sf=s=>`500 ${s}px ${B.font||'Rubik,sans-serif'}`;let ss=H*.1;x.font=sf(ss);while(x.measureText(sl).width>W*.96&&ss>14){ss-=2;x.font=sf(ss)}x.globalAlpha=.9;x.fillText(sl,W/2,H*.9);x.globalAlpha=1}
  else{fit(H*.27,W*.94);x.fillText(name,W/2,H*.8)}}
 else{
  const es=H*.8;fit(H*.62,W-es-H*.5);const tw=x.measureText(name).width,tot=es+H*.2+tw,s0=(W-tot)/2;
  if(img)x.drawImage(img,s0+tw+H*.2,(H-es)/2,es,es);x.textAlign='left';x.direction='ltr';x.fillText(name,s0,H/2)}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=16;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;return t}
function printMat(tex,foil){return new THREE.MeshStandardMaterial({map:tex,transparent:true,roughness:foil?.3:.55,metalness:foil?.55:0,polygonOffset:true,polygonOffsetFactor:-4,depthWrite:false})}

/* חלקי הדפס: קשת על גליל, פיסת כיפה, מישור */
function arcPrint(rTop,rBot,h,arc,mat){return new THREE.Mesh(new THREE.CylinderGeometry(rTop,rBot,h,64,1,true,-arc/2,arc),mat)}
function planePrint(w,h,mat){return new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat)}
function tube(points,r,mat){return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),48,r,12,false),mat)}
function rounded(w,h,d,r,mat){const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);
 const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:d*.25,bevelSize:d*.25,bevelSegments:5,curveSegments:16});g.translate(0,0,-d/2);return new THREE.Mesh(g,mat)}

/* כיפוף גאומטריה: z או y לפי פרבולה ב־x, לבד שנראה רך ולא קרטון */
function bend(g,axis,k,ax2){const P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i);if(axis==='z')P.setZ(i,P.getZ(i)-k*x*x);else P.setY(i,P.getY(i)-k*x*x)}P.needsUpdate=true;g.computeVertexNormals();return g}
/* בד ג'רסי: מפת נורמל ומפת חספוס אמיתיות של סריגת כותנה (Poly Haven cotton_jersey, CC0) */
const TXL=new THREE.TextureLoader(),TX={};
function tex(src,srgb){return TX[src]||(TX[src]=TXL.loadAsync(src).then(t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t}).catch(()=>null))}
async function jersey(c){const n=await tex('img/tex/jersey_nor.webp'),r=await tex('img/tex/jersey_arm.webp');
 return new THREE.MeshPhysicalMaterial({color:c,roughness:1,roughnessMap:r,normalMap:n,normalScale:new THREE.Vector2(.7,.7),sheen:.8,sheenRoughness:.6,sheenColor:new THREE.Color(c).lerp(new THREE.Color('#fff'),.25),side:THREE.DoubleSide})}
const GL={},GLTF=import('./vendor/GLTFLoader.js').then(m=>new m.GLTFLoader()).catch(()=>null);
async function bin(src,magic){try{const r=await fetch(src);if(r.ok){const b=await r.arrayBuffer(),h=new TextDecoder().decode(new Uint8Array(b,0,Math.min(4,b.byteLength)));if(h.startsWith(magic))return b}}catch(e){}
 const r=await fetch(src+'.b64.txt');if(!r.ok)throw new Error('no '+src);const t=atob((await r.text()).trim()),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);return u.buffer}
function glb(src){return GL[src]||(GL[src]=bin(src,'glTF').then(async b=>{const L=await GLTF;return L?L.parseAsync(b,''):null}).catch(()=>null))}
const TSF=1;
/* קרדיט לדגמים ברישיון CC-BY */
const CREDIT={tshirt:['דגם החולצה: Pieter Ferreira · CC BY 4.0','https://sketchfab.com/3d-models/standard-t-shirt-1815c01895bd4538bc0bd05c3394698d'],cap:['דגם הכובע: Scott VanArsdale · CC BY 4.0','https://sketchfab.com/3d-models/baseball-cap-1c1d34d73fd94e6b9e8f82b1eb7194a0'],tote:['דגם השקית: MoonOctopus · CC BY 4.0','https://sketchfab.com/3d-models/tote-bag-a0e7535ca3464ff183d66e70b4cab3e4'],pen:['דגם העט: dylanheyes · CC BY 4.0','https://sketchfab.com/3d-models/luxury-pen-11c3a825d8cd4c16ab2edc3f5613fd84']};/* כיוון החזית של דגם החולצה */
/* ---------- המודלים ---------- */
const BUILD={
 async mug(B,base){const g=new THREE.Group(),body=M.ceramic(base),inner=M.glaze('#F4EEDF');
  /* פרופיל אמיתי: דופן בעובי 4 מ"מ, שפה מעוגלת, תחתית עם רגלית */
  const R=.52,H=1.1,T=.035,P=[];
  P.push(new THREE.Vector2(0,-H/2+.012),new THREE.Vector2(R-.07,-H/2+.012),new THREE.Vector2(R-.06,-H/2),new THREE.Vector2(R-.025,-H/2+.004));
  for(let i=0;i<=8;i++){const a=-Math.PI/2+i/8*Math.PI/2;P.push(new THREE.Vector2(R-.03+Math.cos(a)*.03,-H/2+.034+Math.sin(a)*.03))}
  P.push(new THREE.Vector2(R,H/2-.02));
  for(let i=0;i<=10;i++){const a=i/10*Math.PI;P.push(new THREE.Vector2(R-T/2+Math.cos(a)*T/2,H/2-.02+Math.sin(a)*T/2*1.1))}
  const outer=new THREE.Mesh(new THREE.LatheGeometry(P,128),body);g.add(outer);
  const Q=[new THREE.Vector2(R-T,H/2-.02),new THREE.Vector2(R-T,-H/2+.1)];for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;Q.push(new THREE.Vector2((R-T-.06)+Math.cos(a)*.06,-H/2+.1-Math.sin(a)*.06))}Q.push(new THREE.Vector2(0,-H/2+.04));
  const inn=new THREE.Mesh(new THREE.LatheGeometry(Q.reverse(),128),inner);inn.material.side=THREE.DoubleSide;g.add(inn);
  /* ידית: עקומת D עם חתך אליפטי שמתעבה בחיבורים */
  const cv=new THREE.CatmullRomCurve3([[R-.03,.36,0],[R+.14,.38,0],[R+.29,.27,0],[R+.33,.04,0],[R+.28,-.2,0],[R+.13,-.3,0],[R-.03,-.28,0]].map(p=>new THREE.Vector3(...p)));
  const hg=new THREE.TubeGeometry(cv,96,.044,24,false),hp=hg.attributes.position;
  for(let i=0;i<hp.count;i++){hp.setZ(i,hp.getZ(i)*1.5)}hg.computeVertexNormals();
  const h=new THREE.Mesh(hg,body);h.userData.side=1;g.add(h);
  const pm=printMat(await logoTex(B,B.inkL,'sq'),true);
  const p=arcPrint(R+.003,R+.003,.8,1.54,pm);p.position.y=-.01;g.add(p);return g},
 async thermo(B,base){const g=new THREE.Group(),V2=(x,y)=>new THREE.Vector2(x,y),L=(pts,mat)=>{const m=new THREE.Mesh(new THREE.LatheGeometry(pts,128),mat);g.add(m);return m};
  /* כוס תרמית לפי הצילום: גוף מחודד בציפוי אבקה מט, טבעת נירוסטה, מכסה ובסיס מפלסטיק מבריק בצבע ההדפס */
  const acc=new THREE.Color(B.inkL||GOLD).lerp(new THREE.Color('#E08A00'),.5).multiplyScalar(.62),plas=new THREE.MeshPhysicalMaterial({color:acc,roughness:.4,clearcoat:.35,clearcoatRoughness:.2,specularIntensity:.5}),
   coat=new THREE.MeshPhysicalMaterial({color:new THREE.Color(base).multiplyScalar(.8),roughness:.46,metalness:.45,clearcoat:.25,clearcoatRoughness:.5});
  const rAt=y=>.305+(y+.8)/1.23*.05;/* רדיוס הגוף לפי הגובה */
  const foot=[V2(0,-.9)];for(let i=0;i<=6;i++){const a=-Math.PI/2+i/6*Math.PI/2;foot.push(V2(.282+Math.cos(a)*.022,-.878+Math.sin(a)*.022))}foot.push(V2(.307,-.8));L(foot,plas);
  L([V2(.29,-.802),V2(rAt(-.8),-.8),V2(rAt(.43),.43),V2(.34,.432)],coat);
  L([V2(.35,.428),V2(.359,.432),V2(.362,.44),V2(.362,.495),V2(.356,.502),V2(.34,.502)],M.steel());
  const lid=[V2(.34,.5),V2(.372,.503)];for(let i=0;i<=6;i++){const a=i/6*Math.PI/2;lid.push(V2(.352+Math.cos(a)*.02,.7+Math.sin(a)*.02))}lid.push(V2(.3,.722),V2(.29,.712),V2(0,.712));L(lid,plas);
  const groove=new THREE.Mesh(new THREE.TorusGeometry(.373,.004,8,128),new THREE.MeshStandardMaterial({color:new THREE.Color(acc).multiplyScalar(.6),roughness:.5}));groove.rotation.x=Math.PI/2;groove.position.y=.6;g.add(groove);
  const sl=rounded(.2,.09,.018,.03,plas);sl.rotation.x=-Math.PI/2;sl.position.set(0,.724,.2);g.add(sl);
  const hole=new THREE.Mesh(new THREE.CircleGeometry(.03,24),new THREE.MeshStandardMaterial({color:'#222',roughness:.6}));hole.rotation.x=-Math.PI/2;hole.position.set(.13,.714,.22);g.add(hole);
  const y0=-.44,y1=.3,p=arcPrint(rAt(y1)+.002,rAt(y0)+.002,y1-y0,(y1-y0)/rAt((y0+y1)/2),printMat(await logoTex(B,B.inkL,'sq'),true));p.position.y=(y0+y1)/2;g.add(p);return g},
 async toteProc(B){const g=new THREE.Group(),cl=M.fabric(CREAM);
  g.add(rounded(1.0,1.1,.04,.01,cl));
  for(const z of [.05,-.05])g.add(tube([[-.24,.52,z],[-.22,.95,z],[0,1.18,z],[.22,.95,z],[.24,.52,z]],.022,cl));
  const p=planePrint(.82,.62,printMat(await logoTex(B,B.inkD),false));p.position.set(0,-.08,.036);g.add(p);return g},
 /* שקית בד: דגם "Tote Bag" של MoonOctopus ב־Sketchfab, CC-BY 4.0; בד קנבס בצבע שמנת והלוגו מוטבע על החזית */
 async tote(B){const gl=await glb('models/tote.glb');if(!gl)return BUILD.toteProc(B);
  const g=new THREE.Group(),src=gl.scene.clone(true),n=await tex('img/tex/jersey_nor.webp');
  const cv=new THREE.MeshPhysicalMaterial({color:new THREE.Color(CREAM).multiplyScalar(.92),roughness:.95,normalMap:n,normalScale:new THREE.Vector2(.9,.9),sheen:.5,sheenRoughness:.8,sheenColor:new THREE.Color('#fff'),side:THREE.DoubleSide});
  src.traverse(m=>{if(m.isMesh)m.material=cv});
  const box=new THREE.Box3().setFromObject(src),sz=box.getSize(new THREE.Vector3()),k=1.6/sz.y,c=box.getCenter(new THREE.Vector3());
  src.scale.setScalar(k);src.position.set(-c.x*k,-c.y*k,-c.z*k);g.add(src);g.updateMatrixWorld(true);
  const ray=new THREE.Raycaster(new THREE.Vector3(0,-.25,3),new THREE.Vector3(0,0,-1)),hit=ray.intersectObject(src,true)[0];
  if(hit){const pm=printMat(await logoTex(B,B.inkD,'sq'),false);pm.roughness=.9;pm.polygonOffsetFactor=-6;
   const outer=new Set();for(let x=-.3;x<=.3;x+=.05)for(const y of [-.55,-.25,.05]){ray.set(new THREE.Vector3(x,y,3),new THREE.Vector3(0,0,-1));const h=ray.intersectObject(src,true)[0];if(h)outer.add(h.object)}
   outer.forEach(m=>{const dg=new DecalGeometry(m,hit.point,new THREE.Euler(0,0,0),new THREE.Vector3(.62,.62,.2));if(dg.attributes.position.count)g.add(new THREE.Mesh(dg,pm))})}
  return g},
 async bag(B,base){const g=new THREE.Group(),W=1.0,H=1.0,D=.36,c=new THREE.Color(base).multiplyScalar(.66);
  /* שקית נייר מלומינציה מט: פנלים עם קיפול פנימי בצדדים, שוליים מקופלים למעלה, ידיות חבל שזור וטבעות */
  const pap=new THREE.MeshPhysicalMaterial({color:c,roughness:.62,clearcoat:.2,clearcoatRoughness:.6,side:THREE.DoubleSide}),inn=new THREE.MeshStandardMaterial({color:c.clone().multiplyScalar(.55),roughness:.9,side:THREE.DoubleSide});
  const quad=(pts,mat)=>{const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(pts.flat(),3));gg.setIndex([0,1,2,0,2,3]);gg.computeVertexNormals();const m=new THREE.Mesh(gg,mat);g.add(m);return m};
  const x=W/2,z=D/2,y0=-H/2,y1=H/2,k=.07;/* k: עומק הקיפול הפנימי */
  quad([[-x,y0,z],[x,y0,z],[x,y1,z],[-x,y1,z]],pap);quad([[x,y0,-z],[-x,y0,-z],[-x,y1,-z],[x,y1,-z]],pap);
  for(const sx of [-1,1]){const X=sx*x,Xi=sx*(x-k);
   quad([[X,y0,z],[X,y0,0],[Xi,y1,0],[X,y1,z]].map(p=>sx<0?p:p),pap);quad([[X,y0,0],[X,y0,-z],[X,y1,-z],[Xi,y1,0]],pap)}
  quad([[-x,y0,z],[-x,y0,-z],[x,y0,-z],[x,y0,z]],pap);
  /* שוליים מקופלים פנימה */
  const rimH=.09;quad([[-x+.002,y1-rimH,z-.004],[x-.002,y1-rimH,z-.004],[x-.002,y1,z-.004],[-x+.002,y1,z-.004]],inn);quad([[x-.002,y1-rimH,-z+.004],[-x+.002,y1-rimH,-z+.004],[-x+.002,y1,-z+.004],[x-.002,y1,-z+.004]],inn);
  /* ידיות: חבל שזור */
  const rope=new THREE.MeshStandardMaterial({color:c.clone().multiplyScalar(.85),roughness:.75});
  for(const zz of [z,-z]){const pts=[[-.17,y1-.06,zz*1.01],[-.2,y1+.18,zz*1.05],[-.1,y1+.4,zz*.95],[0,y1+.44,zz*.9],[.1,y1+.4,zz*.95],[.2,y1+.18,zz*1.05],[.17,y1-.06,zz*1.01]].map(p=>new THREE.Vector3(...p));
   const cv=new THREE.CatmullRomCurve3(pts),tg=new THREE.TubeGeometry(cv,160,.016,10,false),tp=tg.attributes.position,nr=tg.attributes.normal;
   for(let a=0;a<tp.count;a++){const seg=Math.floor(a/11),ring=a%11,tw=.0045*Math.sin(ring/10*Math.PI*2*3+seg*.9);tp.setXYZ(a,tp.getX(a)+nr.getX(a)*tw,tp.getY(a)+nr.getY(a)*tw,tp.getZ(a)+nr.getZ(a)*tw)}tg.computeVertexNormals();
   g.add(new THREE.Mesh(tg,rope));
   for(const hx of [-.17,.17]){const gr=new THREE.Mesh(new THREE.TorusGeometry(.024,.006,10,28),M.gold());gr.position.set(hx,y1-.06,zz*1.005);g.add(gr)}}
  const p=planePrint(.7,.7,printMat(await logoTex(B,B.inkL,'sq'),true));p.position.set(0,-.08,z+.002);g.add(p);return g},
 async cards(B,base){const g=new THREE.Group(),c=new THREE.Color(base).multiplyScalar(.7);
  /* ערימת כרטיסי ביקור עבים עם קצוות מוזהבים; כל כרטיס זז מעט כמו בערימה אמיתית */
  const paper=new THREE.MeshPhysicalMaterial({color:c,roughness:.78,sheen:.3,sheenColor:c.clone().lerp(new THREE.Color('#fff'),.2)}),edge=new THREE.MeshStandardMaterial({color:GOLD,roughness:.25,metalness:.95});
  const N=9,T=.016,Wc=.9,Hc=.52;
  for(let n=0;n<N;n++){const m=rounded(Wc,Hc,T*.7,.012,[paper,edge]);m.rotation.x=-Math.PI/2;m.position.set((Math.sin(n*2.3)*.006),n*T,(Math.cos(n*1.7)*.006));m.rotation.z=Math.sin(n*3.1)*.008;g.add(m)}
  const p=planePrint(.8,.46,printMat(await logoTex(B,B.inkL),true));p.rotation.x=-Math.PI/2;p.position.y=(N-1)*T+T*.62+.002;g.add(p);
  const w=new THREE.Group();w.add(g);w.rotation.x=.5;return w},
 async tshirtProc(B,base){const g=new THREE.Group();
  /* חולצה על בובת תצוגה שקופה: גוף נפחי בחתך "סופר־אליפסה", כתפיים משופעות, שרוולים, צווארון ריב ובד ג'רסי אמיתי (Poly Haven, CC0) */
  const fab=await jersey(base),rib=await jersey(new THREE.Color(base).multiplyScalar(.9));
  const NU=96,NV=60,se=(c,n)=>Math.sign(c)*Math.pow(Math.abs(c),2/n);
  const A=v=>.44+.025*Math.sin(Math.min(1,v/.78)*Math.PI*.9),Bd=v=>.19+.04*Math.sin(Math.min(1,v/.78)*Math.PI*.8);
  const yS=x=>.7-Math.max(0,Math.abs(x)-.18)*.36;/* קו הכתף */
  const pos=[],uv=[],idx=[];
  for(let j=0;j<=NV;j++){const v=j/NV;for(let i=0;i<=NU;i++){const u=i/NU,th=u*Math.PI*2,c=Math.cos(th),sn=Math.sin(th);
    let x,y,z;const a=A(Math.min(v,.78)),b=Bd(Math.min(v,.78)),x0=a*se(c,3.2),z0=b*se(sn,3.2);
    if(v<=.78){const t=v/.78;x=x0;z=z0;y=-.98+t*1.28}
    else{const t=(v-.78)/.22,nx=.18*c,nz=.13*sn-.03,ny=sn>0?.6+(1-sn)*.1:.7,k=Math.min(1,Math.max(0,(Math.abs(x0)-.12)/.26)),sx=x0,sz=z0*(.85-k*.75),sy=.5*(1-k)+(yS(x0)-.02)*k,P0=[x0,.3,z0],S=[sx,sy,sz],N=[nx,ny,nz];
     /* עקומה חלקה שעוברת דרך קו הכתף (S) בדרך מבית השחי לצוואר */
     const C=[0,1,2].map(k=>2*S[k]-(P0[k]+N[k])/2),q=k=>(1-t)*(1-t)*P0[k]+2*(1-t)*t*C[k]+t*t*N[k];x=q(0);y=q(1);z=q(2)}
    /* קפלים עדינים: ליד המכפלת ומתחת לבית השחי */
    const f=.004*Math.sin(x*9+y*4)+.0015*Math.sin(y*16-x*5)+(y<-.6?.0025*Math.sin(th*14):0);
    const L=Math.hypot(x,z)||1;x+=x/L*f;z+=z/L*f;
    pos.push(x,y,z);uv.push(u*5,v*4)}}
  for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const a=j*(NU+1)+i,b2=a+NU+1;idx.push(a,b2,a+1,b2,b2+1,a+1)}
  const tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));tg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));tg.setIndex(idx);tg.computeVertexNormals();
  const torso=new THREE.Mesh(tg,fab);g.add(torso);
  /* שרוולים: צינור אליפטי שמתחדד, יוצא מהכתף כלפי מטה והחוצה */
  for(const sx of [-1,1]){const sg=new THREE.CylinderGeometry(.15,.23,.42,48,8,true);sg.translate(0,-.21,0);const sp=sg.attributes.position;
   for(let i=0;i<sp.count;i++){sp.setZ(i,sp.getZ(i)*.78);const yy=sp.getY(i);sp.setX(i,sp.getX(i)+.006*Math.sin(yy*30+sp.getZ(i)*20))}sg.computeVertexNormals();
   const sl=new THREE.Mesh(sg,fab);sl.position.set(sx*.37,.52,0);sl.rotation.z=sx*.9;g.add(sl);
   const cuff=new THREE.Mesh(new THREE.TorusGeometry(.15,.012,10,48),rib);cuff.rotation.x=Math.PI/2;cuff.scale.set(1,.78,1);cuff.position.set(0,-.42,0);sl.add(cuff)}
  /* צווארון ריב */
  const cp=[];for(let i=0;i<=64;i++){const th=i/64*Math.PI*2,c=Math.cos(th),sn=Math.sin(th);cp.push(new THREE.Vector3(.18*c,(sn>0?.6+(1-sn)*.1:.7)+.012,.13*sn-.03))}
  const col=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cp,true),128,.02,12,true),rib);col.scale.set(1.04,1,1.06);g.add(col);
  const hem=new THREE.Mesh(new THREE.TorusGeometry(1,.008,8,96),rib);hem.rotation.x=Math.PI/2;hem.scale.set(.44,.19,1);hem.position.y=-.975;g.add(hem);
  /* ההדפס על החזה, מכופף לפי צורת הגוף */
  const pg=new THREE.PlaneGeometry(.68,.51,32,8),pp=pg.attributes.position;
  for(let i=0;i<pp.count;i++){const x=pp.getX(i),a=.5,b=.23;pp.setZ(i,b*Math.pow(Math.max(0,1-Math.pow(Math.abs(x)/a,3.2)),1/3.2)+.006)}pg.computeVertexNormals();
  const pm=printMat(await logoTex(B,B.inkL),false);pm.roughness=.6;const p=new THREE.Mesh(pg,pm);p.position.y=.06;g.add(p);
  return g},
 /* חולצה: דגם מקצועי "Standard T-shirt" של Pieter Ferreira (Badboy17Aiden) ב־Sketchfab, CC-BY 4.0; צבע הלקוח, בד ג'רסי והלוגו מוטבע על הבד (Decal) */
 async tshirt(B,base){const gl=await glb('models/tshirt.glb');if(!gl)return BUILD.tshirtProc(B,base);
  const g=new THREE.Group(),src=gl.scene.clone(true),fab=await jersey(new THREE.Color(base).multiplyScalar(.82));let main=null,mx=0;
  src.traverse(m=>{if(m.isMesh){m.material=fab;const n=m.geometry.attributes.position.count;if(n>mx){mx=n;main=m}}});
  const box=new THREE.Box3().setFromObject(src),sz=box.getSize(new THREE.Vector3()),k=1.55/sz.y,c=box.getCenter(new THREE.Vector3());
  src.scale.setScalar(k);src.position.set(-c.x*k,-c.y*k,-c.z*k);if(TSF<0)src.rotation.y=Math.PI;g.add(src);g.updateMatrixWorld(true);
  /* מוצאים את נקודת החזה על הבד וקורנים עליה את הלוגו */
  const ray=new THREE.Raycaster(new THREE.Vector3(0,.17,3),new THREE.Vector3(0,0,-1)),hit=ray.intersectObject(src,true)[0];
  if(hit){const tx=await logoTex(B,B.inkL,'sq'),pm=printMat(tx,false);pm.roughness=.7;pm.polygonOffsetFactor=-6;
   /* הדגם בנוי מכמה חלקי בד (ימין/שמאל): מטביעים על כל חלק שבתחום ההדפס */
   const outer=new Set();for(let x=-.32;x<=.32;x+=.04)for(const y of [-.03,.2,.43]){ray.set(new THREE.Vector3(x,y,3),new THREE.Vector3(0,0,-1));const h=ray.intersectObject(src,true)[0];if(h)outer.add(h.object)}
   outer.forEach(m=>{const dg=new DecalGeometry(m,hit.point,new THREE.Euler(0,0,0),new THREE.Vector3(.46,.46,.14));if(dg.attributes.position.count)g.add(new THREE.Mesh(dg,pm))})}
  return g},
 async capProc(B,base){const g=new THREE.Group(),f=M.fabric(base),R=.55,SY=.8;
  const crown=new THREE.Mesh(new THREE.SphereGeometry(R,96,48,0,Math.PI*2,0,Math.PI/2),f);crown.scale.y=SY;g.add(crown);
  const inner=new THREE.Mesh(new THREE.SphereGeometry(R*.985,64,32,0,Math.PI*2,0,Math.PI/2),M.fabric(dark(base,.55)));inner.material.side=THREE.BackSide;inner.scale.y=SY;g.add(inner);
  const band=new THREE.Mesh(new THREE.CylinderGeometry(R*1.003,R*1.003,.05,96,1,true),M.fabric(dark(base,.8)));band.position.y=.025;g.add(band);
  for(let i=0;i<3;i++){const seam=new THREE.Mesh(new THREE.TorusGeometry(R*1.002,.0035,6,64,Math.PI),M.fabric(dark(base,.7)));seam.rotation.y=i*Math.PI/3;seam.scale.y=SY;g.add(seam)}
  const btn=new THREE.Mesh(new THREE.SphereGeometry(.045,16,12),f);btn.position.y=R*SY;g.add(btn);
  const vs=new THREE.Shape();vs.absellipse(0,0,.52,.5,0,Math.PI,false);
  const vg=new THREE.ExtrudeGeometry(vs,{depth:.03,bevelEnabled:true,bevelThickness:.008,bevelSize:.008,bevelSegments:3,curveSegments:64});bend(vg,'z',-.22);const visor=new THREE.Mesh(vg,f);
  visor.rotation.x=Math.PI/2-.14;visor.position.set(0,.07,.28);visor.scale.set(1,1.15,1);g.add(visor);
  
  const pg=new THREE.SphereGeometry(R+.004,64,32,Math.PI/2-.6,1.2,.36,.66);
  const p=new THREE.Mesh(pg,printMat(await logoTex(B,B.inkL),true));p.scale.y=SY;g.add(p);
  g.rotation.y=.28;g.rotation.x=.1;return g},
 /* כובע: דגם "Baseball Cap" של Scott VanArsdale ב־Sketchfab, CC-BY 4.0; מפות התפרים והאריג שלו, בצבע הלקוח, והלוגו מוטבע על החזית */
 async cap(B,base){const gl=await glb('models/cap.glb');if(!gl)return BUILD.capProc(B,base);
  const g=new THREE.Group(),src=gl.scene.clone(true),col=new THREE.Color(base).multiplyScalar(.85);let crown=null,cn=0,bill=null,bz=-1e9;const caps=[];
  src.traverse(m=>{if(!m.isMesh)return;const o=m.material,nm=o.name||'';
   if(nm==='baseballCap'){m.material=new THREE.MeshPhysicalMaterial({color:col,map:o.map,normalMap:o.normalMap,normalScale:o.normalScale,roughnessMap:o.roughnessMap,roughness:1,sheen:.6,sheenRoughness:.7,sheenColor:col.clone().lerp(new THREE.Color('#fff'),.2),side:THREE.DoubleSide});
    const n=m.geometry.attributes.position.count;if(n>cn){cn=n;crown=m}caps.push(m)}
   else if(nm==='blinn1SG')m.material=M.steel();
   else m.material=new THREE.MeshStandardMaterial({color:'#2B2B30',roughness:.6,side:THREE.DoubleSide})});
  const box=new THREE.Box3().setFromObject(src),sz=box.getSize(new THREE.Vector3()),k=1.15/Math.max(sz.x,sz.z),c=box.getCenter(new THREE.Vector3());
  src.updateMatrixWorld(true);caps.forEach(m=>{const z=new THREE.Box3().setFromObject(m).max.z;if(z>bz){bz=z;bill=m}});bill.geometry.computeBoundingBox();
  /* פס צהוב בשפת המצחייה (כריך): עותק של המצחייה, רחב מעט ודק, שבולט רק בקצה */
  if(bill){const tr=new THREE.Mesh(bill.geometry,new THREE.MeshStandardMaterial({color:new THREE.Color(B.inkL||GOLD).multiplyScalar(.85),roughness:.7,polygonOffset:true,polygonOffsetFactor:8,polygonOffsetUnits:8,side:THREE.DoubleSide}));
   const bb=bill.geometry.boundingBox,cz=bb.min.z,cy=(bb.min.y+bb.max.y)/2,cx=(bb.min.x+bb.max.x)/2;tr.position.copy(bill.position);tr.quaternion.copy(bill.quaternion);
   const S=1.022,SY=1;tr.scale.copy(bill.scale);tr.updateMatrix();
   const m4=new THREE.Matrix4().makeTranslation(cx,cy,cz).multiply(new THREE.Matrix4().makeScale(S,SY,S)).multiply(new THREE.Matrix4().makeTranslation(-cx,-cy,-cz));
   tr.matrix.multiply(m4);tr.matrixAutoUpdate=false;bill.parent.add(tr)}
  src.scale.setScalar(k);src.position.set(-c.x*k,-c.y*k,-c.z*k);g.add(src);g.updateMatrixWorld(true);
  const cb=new THREE.Box3().setFromObject(crown),cy=cb.min.y+(cb.max.y-cb.min.y)*.6;
  const ray=new THREE.Raycaster(new THREE.Vector3(0,cy,3),new THREE.Vector3(0,0,-1)),hit=ray.intersectObject(crown,false)[0];
  if(hit){const nrm=hit.face.normal.clone().transformDirection(crown.matrixWorld),o=new THREE.Object3D();o.position.copy(hit.point);nrm.y*=.35;nrm.normalize();o.lookAt(hit.point.clone().add(nrm));
   const pm=printMat(await logoTex(B,B.inkL),true);pm.polygonOffsetFactor=-6;
   const dg=new DecalGeometry(crown,hit.point,o.rotation,new THREE.Vector3(.54,.405,.3));g.add(new THREE.Mesh(dg,pm))}
  g.rotation.y=.3;return g},
 async penProc(B,base){const g=new THREE.Group(),body=M.ceramic(base),gold=M.gold();
  const bar=new THREE.Mesh(new THREE.CylinderGeometry(.06,.055,1.4,48),body);g.add(bar);
  const tip=new THREE.Mesh(new THREE.ConeGeometry(.055,.2,32),gold);tip.position.y=-.8;tip.rotation.x=Math.PI;g.add(tip);
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(.045,.06,.12,32),gold);cap.position.y=.76;g.add(cap);
  const ring=new THREE.Mesh(new THREE.CylinderGeometry(.062,.062,.04,48),gold);ring.position.y=.1;g.add(ring);
  const clip=new THREE.Mesh(new THREE.BoxGeometry(.03,.45,.02),gold);clip.position.set(0,.45,-.075);g.add(clip);
  const tex=await logoTex(B,B.inkL,'row');tex.center.set(.5,.5);tex.rotation=Math.PI/2;
  const p=arcPrint(.0605,.0595,.62,1.9,printMat(tex,true));p.position.y=-.32;g.add(p);
  g.rotation.z=-Math.PI/2;const w=new THREE.Group();w.add(g);w.rotation.z=.45;w.rotation.x=.3;return w},
 /* עט: דגם "Luxury Pen" של dylanheyes ב־Sketchfab, CC-BY 4.0; גוף בלכה בצבע הלקוח, מתכת מוזהבת, והשם מוטבע לאורך הגוף */
 async pen(B,base){const gl=await glb('models/pen.glb');if(!gl)return BUILD.penProc(B,base);
  const g=new THREE.Group(),src=gl.scene.clone(true);let body=null;
  const lac=new THREE.MeshPhysicalMaterial({color:new THREE.Color(base).multiplyScalar(.8),roughness:.18,clearcoat:1,clearcoatRoughness:.05}),gold=new THREE.MeshStandardMaterial({color:GOLD,roughness:.18,metalness:1});
  src.traverse(m=>{if(!m.isMesh)return;if((m.material.name||'')==='Body'){m.material=lac;body=m}else m.material=gold});
  /* הציר הארוך של הדגם הוא z: מסובבים אותו לרוחב, ואז ממרכזים ומקטינים */
  const hold=new THREE.Group();hold.add(src);hold.rotation.y=Math.PI/2;hold.updateMatrixWorld(true);
  const box=new THREE.Box3().setFromObject(hold),sz=box.getSize(new THREE.Vector3()),k=1.5/Math.max(sz.x,sz.y,sz.z),c=box.getCenter(new THREE.Vector3());
  hold.scale.setScalar(k);hold.position.set(-c.x*k,-c.y*k,-c.z*k);g.add(hold);g.updateMatrixWorld(true);
  if(body){const bb=new THREE.Box3().setFromObject(body),cx=bb.min.x+(bb.max.x-bb.min.x)*.42,ray=new THREE.Raycaster(new THREE.Vector3(cx,0,3),new THREE.Vector3(0,0,-1)),hit=ray.intersectObject(body,false)[0];
   if(hit){const tx=await logoTex(B,B.inkL,'row');tx.center.set(.5,.5);tx.rotation=Math.PI;const pm=printMat(tx,true);pm.polygonOffsetFactor=-6;const hh=(bb.max.y-bb.min.y)*.68;
    const dg=new DecalGeometry(body,hit.point,new THREE.Euler(0,0,0),new THREE.Vector3(hh*5.33,hh,(bb.max.y-bb.min.y)*.8));g.add(new THREE.Mesh(dg,pm))}}
  /* עומד כמעט זקוף, כמו בצילום */
  g.rotation.z=-(Math.PI/2-.12);const w=new THREE.Group();w.add(g);w.rotation.y=.25;return w},
 async power(B,base){const g=new THREE.Group(),c=new THREE.Color(base).multiplyScalar(.7);
  /* מטען נייד בציפוי סופט־טאץ': פינות וקצוות מעוגלים, יציאות USB בתחתית, נורות קטנות */
  const soft=new THREE.MeshPhysicalMaterial({color:c,roughness:.55,clearcoat:.15,clearcoatRoughness:.5});
  const s0=new THREE.Shape(),w=.66,h=1.12,r=.11,x=-w/2,y=-h/2;s0.moveTo(x+r,y);s0.lineTo(x+w-r,y);s0.absarc(x+w-r,y+r,r,-Math.PI/2,0);s0.lineTo(x+w,y+h-r);s0.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s0.lineTo(x+r,y+h);s0.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s0.lineTo(x,y+r);s0.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);
  const geo=new THREE.ExtrudeGeometry(s0,{depth:.06,bevelEnabled:true,bevelThickness:.05,bevelSize:.045,bevelSegments:12,curveSegments:24});geo.translate(0,0,-.03);g.add(new THREE.Mesh(geo,soft));
  const dark=new THREE.MeshStandardMaterial({color:'#0C0C10',roughness:.5});
  for(const px of [-.12,.12]){const port=rounded(.13,.032,.008,.012,dark);port.rotation.x=Math.PI/2;port.position.set(px,-h/2-.047,0);g.add(port)}
  const usbc=rounded(.08,.022,.008,.011,dark);usbc.rotation.x=Math.PI/2;usbc.position.set(0,-h/2-.047,0);g.add(usbc);
  for(let i=0;i<4;i++){const d=new THREE.Mesh(new THREE.CircleGeometry(.009,16),new THREE.MeshBasicMaterial({color:'#9DE7FF'}));d.position.set(-.045+i*.03,-.46,.081);g.add(d)}
  const p=planePrint(.5,.5,printMat(await logoTex(B,B.inkL,'sq'),true));p.position.set(0,.06,.081);g.add(p);return g},
 async keys(B,base){const g=new THREE.Group(),c=new THREE.Color(base).multiplyScalar(.7);
  /* מחזיק מפתחות: דיסקית עור עם שפה מעוגלת ותפר, מחבר מוזהב, טבעת מפוצלת מבריקה */
  const lea=new THREE.MeshPhysicalMaterial({color:c,roughness:.6,clearcoat:.3,clearcoatRoughness:.4,sheen:.3});
  const R=.42,T=.06,P=[new THREE.Vector2(0,-T/2)];for(let i=0;i<=10;i++){const a=-Math.PI/2+i/10*Math.PI;P.push(new THREE.Vector2(R-T/2+Math.cos(a)*T/2,Math.sin(a)*T/2))}P.push(new THREE.Vector2(0,T/2));
  const disk=new THREE.Mesh(new THREE.LatheGeometry(P,96),lea);disk.rotation.x=Math.PI/2;g.add(disk);
  for(const zz of [T/2,-T/2]){const st=new THREE.Mesh(new THREE.TorusGeometry(R-.035,.0035,6,120),new THREE.MeshStandardMaterial({color:c.clone().multiplyScalar(1.5),roughness:.8}));st.position.z=zz*.98;g.add(st)}
  const tab=rounded(.14,.16,.04,.04,lea);tab.position.set(0,R+.02,0);g.add(tab);
  const bead=new THREE.Mesh(new THREE.SphereGeometry(.055,32,24),M.gold());bead.position.set(0,R+.12,0);bead.scale.set(1,.85,1);g.add(bead);
  const jr=new THREE.Mesh(new THREE.TorusGeometry(.045,.01,12,40),M.gold());jr.position.set(0,R+.19,0);jr.rotation.y=Math.PI/2;g.add(jr);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.24,.016,20,96),new THREE.MeshStandardMaterial({color:GOLD,roughness:.12,metalness:1}));ring.position.set(0,R+.46,0);g.add(ring);
  const ring2=ring.clone();ring2.position.z=.018;ring2.scale.setScalar(.995);g.add(ring2);
  const p=planePrint(.62,.62,printMat(await logoTex(B,B.inkL,'sq'),true));p.position.set(0,-.01,T/2+.003);g.add(p);return g}
};

/* ---------- סצנה, אור, צל ---------- */
function shadowTex(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),gr=x.createRadialGradient(128,128,0,128,128,128);
 gr.addColorStop(0,'rgba(23,18,63,.62)');gr.addColorStop(.35,'rgba(23,18,63,.3)');gr.addColorStop(.7,'rgba(23,18,63,.08)');gr.addColorStop(1,'rgba(23,18,63,0)');x.fillStyle=gr;x.fillRect(0,0,256,256);return new THREE.CanvasTexture(c)}
const SHT=shadowTex();
/* תאורת סטודיו צילום אמיתית: HDRI של Poly Haven (CC0), נטען פעם אחת לכל מנוע */
const ENV=new WeakMap();let HDR=null;
function hdrTex(){return HDR||(HDR=bin('img/env/studio.hdr','#?').then(b=>{const d=new RGBELoader().parse(b),t=new THREE.DataTexture(d.data,d.width,d.height,THREE.RGBAFormat,d.type);t.colorSpace=THREE.LinearSRGBColorSpace;t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;t.flipY=true;t.needsUpdate=true;return t}).catch(()=>null))}
async function envFor(renderer){if(ENV.has(renderer))return ENV.get(renderer);const pm=new THREE.PMREMGenerator(renderer),h=await hdrTex();
 const t=h?(h.mapping=THREE.EquirectangularReflectionMapping,pm.fromEquirectangular(h).texture):pm.fromScene(new RoomEnvironment(),.04).texture;pm.dispose();ENV.set(renderer,t);return t}
async function stageFor(renderer){
 const scene=new THREE.Scene();scene.environment=await envFor(renderer);scene.environmentIntensity=.75;
 const key=new THREE.DirectionalLight('#FFF4E2',1.1);key.position.set(1.2,5,2.2);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=16;key.shadow.blurSamples=24;key.shadow.bias=-.0004;
 const sc=key.shadow.camera;sc.left=sc.bottom=-2;sc.right=sc.top=2;sc.near=.5;sc.far=12;scene.add(key);
 const rim=new THREE.DirectionalLight('#FFE3B0',.45);rim.position.set(-3,2,-3);scene.add(rim);return scene}
function place(obj,scene){
 const box=new THREE.Box3().setFromObject(obj),s=box.getSize(new THREE.Vector3()),cb=new THREE.Box3();obj.updateMatrixWorld(true);obj.traverse(m=>{if(m.isMesh&&!m.userData.side)cb.expandByObject(m)});const c=box.getCenter(new THREE.Vector3()),cc=cb.getCenter(new THREE.Vector3());c.x=cc.x;c.z=cc.z;/* מרכז לפי גוף המוצר, בלי ידית שבולטת לצד */
 obj.position.sub(c);const sh=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:SHT,transparent:true,depthWrite:false}));
 sh.rotation.x=-Math.PI/2;sh.position.y=-s.y/2-.01;sh.scale.set(s.x*1.5+.3,s.z*1.5+.4,1);
 obj.traverse(m=>{if(m.isMesh&&!m.material.transparent)m.castShadow=true});const cat=new THREE.Mesh(new THREE.PlaneGeometry(8,8),new THREE.ShadowMaterial({opacity:.16}));cat.rotation.x=-Math.PI/2;cat.position.y=-s.y/2-.005;cat.receiveShadow=true;
 const w=new THREE.Group();w.add(obj);w.add(sh);w.add(cat);scene.add(w);return {w,size:s}}
function baseColor(B){return B.primary||NAVY}
async function model(id,B){return BUILD[id](B,baseColor(B))}

/* ---------- תמונות לכרטיסים ולראש העמוד ---------- */
let R0=null;
function snapRenderer(){if(R0)return R0;R0=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R0.outputColorSpace=THREE.SRGBColorSpace;R0.shadowMap.enabled=true;R0.shadowMap.type=THREE.VSMShadowMap;R0.toneMapping=THREE.ACESFilmicToneMapping;R0.toneMappingExposure=1.05;R0.setPixelRatio(1);return R0}
const IDS=['mug','thermo','tote','bag','cards','tshirt','cap','pen','power','keys'];
/* לכל מוצר: גיליון של N זוויות זה לצד זה (סיבוב מלא), כדי שהכרטיס ברשת יסתובב בלי מנוע תלת־ממד חי */
/* תמונה חדה אחת לכל מוצר (פי 2), והתנועה ברשת נעשית ב־CSS */
const TW=720,TH=540;
async function thumbs(B,alive){
 const r=snapRenderer();r.setSize(TW,TH);const out={};
 for(const id of IDS){
  if(alive&&!alive())return null;
  const scene=await stageFor(r),{w,size}=place(await model(id,B),scene);
  const cam=new THREE.PerspectiveCamera(30,TW/TH,.1,50),d=Math.max(size.x,size.y*1.25,size.z)*2.1+.3;cam.position.set(0,d*.3,d);cam.lookAt(0,0,0);
  w.rotation.y=-.22;r.render(scene,cam);out[id]={src:r.domElement.toDataURL('image/webp',.9),w:TW,h:TH};dispose(scene);
  await new Promise(res=>setTimeout(res,0))}
 return out}
async function hero(B){
 const r=snapRenderer();r.setSize(1376,768);const scene=await stageFor(r);
 const L={mug:[-2.6,0,.3,.5],thermo:[-1.4,0,-.7,.3],tote:[-.1,0,-1.3,0],bag:[1.5,0,-1.1,-.4],cap:[2.8,0,-.1,-.7],tshirt:[-.1,0,.6,0],cards:[-2.6,0,1.9,.25],pen:[.1,0,2.25,.2],power:[1.5,0,1.9,-.25],keys:[2.9,0,1.8,-.35]};
 for(const id of IDS){const mo=await model(id,B);if(id==='power')mo.rotation.x=-1.25;const {w}=place(mo,scene);const box=new THREE.Box3().setFromObject(w);const[x,,z,ry]=L[id];w.position.set(x,-box.min.y,z);w.rotation.y=ry}
 const cam=new THREE.PerspectiveCamera(32,1376/768,.1,60);cam.position.set(0,5.2,7.2);cam.lookAt(0,.25,.55);
 r.render(scene,cam);const url=r.domElement.toDataURL('image/webp',.9);dispose(scene);return url}
function dispose(scene){scene.traverse(o=>{if(o.geometry)o.geometry.dispose();const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>{if(x.map&&x.map!==SHT)x.map.dispose();x.dispose()})})}

/* ---------- הצופה: מוצר אחד, סיבוב ידני מלא ---------- */
let V=null;
function viewerUI(){
 const d=document.createElement('div');d.className='b3d';d.hidden=true;d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','צפייה במוצר בתלת מימד');
 d.innerHTML='<div class="b3d-bg" data-x></div><div class="b3d-card"><div class="b3d-top"><button type="button" class="b3d-nav" data-d="-1" aria-label="המוצר הקודם">→</button><b class="b3d-t"></b><button type="button" class="b3d-nav" data-d="1" aria-label="המוצר הבא">←</button><button type="button" class="b3d-x" data-x aria-label="סגור">✕</button></div>'+
  '<div class="b3d-stage"><canvas></canvas><div class="b3d-photo" hidden><div class="b3d-ph"></div><span class="b3d-deg" aria-hidden="true">0°</span></div><span class="b3d-load">טוען מודל…</span><a class="b3d-cr" hidden target="_blank" rel="noopener" href="https://sketchfab.com/3d-models/standard-t-shirt-1815c01895bd4538bc0bd05c3394698d">דגם החולצה: Pieter Ferreira · CC BY 4.0</a><span class="b3d-hint">👆 גררו לסיבוב · צביטה או גלגלת לזום</span></div>'+
  '<div class="b3d-ctl"><button type="button" data-v="front">חזית</button><button type="button" data-v="side">צד</button><button type="button" data-v="back">גב</button><button type="button" data-v="top">מלמעלה</button><button type="button" data-v="spin" aria-pressed="true">⟳ סיבוב</button><button type="button" data-v="mode" hidden>📷 צילום אמיתי</button><button type="button" class="b3d-add btn p">+ להצעת מחיר</button></div></div>';
 document.body.appendChild(d);
 const cv=d.querySelector('canvas'),r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.outputColorSpace=THREE.SRGBColorSpace;r.shadowMap.enabled=true;r.shadowMap.type=THREE.VSMShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=.92;r.setPixelRatio(Math.min(2,devicePixelRatio));
 const cam=new THREE.PerspectiveCamera(32,1,.05,50),ctl=new OrbitControls(cam,cv);ctl.enableDamping=true;ctl.enablePan=false;ctl.autoRotate=!rm;ctl.autoRotateSpeed=2.2;ctl.minPolarAngle=.15;ctl.maxPolarAngle=Math.PI/2+.25;
 V={d,r,cam,ctl,scene:null,id:null,B:null,raf:0,dist:3,mode:'3d'};
 ctl.addEventListener('start',()=>{setSpin(false);d.querySelector('.b3d-hint').classList.add('off')});
 /* מצב צילומים: 4 זוויות אמיתיות, גרירה מחליפה זווית */
 /* מצב צילומים: זווית רציפה 0–360 בגרירה, מעבר חלק בין הצילומים האמיתיים והטיה למעלה ולמטה */
 const ph=d.querySelector('.b3d-photo');let drag=null,raf=0,auto=false,last=0;
 const KF=[[0,0,1],[45,1,1],[90,2,1],[180,3,1],[270,2,1],[315,1,1]];
 V.ang=0;V.tilt=0;
 V.el=0;
 /* 12 צילומים: 8 זוויות בגובה העיניים (כל 45°), 3 מלמעלה בזווית 45° (חזית, צד, גב), ומבט ישר מלמעלה */
 V.render12=()=>{const L=ph.querySelectorAll('.b3d-pf'),a=((V.ang%360)+360)%360,el=V.el;let f,off;
  /* ליד החזית: הצילום החד מתנדנד ברצף (הטיה תלת־ממדית), ורק בסיבוב רחוק עוברים לשאר הזוויות */
  const sa=a>180?a-360:a,wq=V.hq?Math.max(0,Math.min(1,1-(Math.abs(sa)-24)/14))*Math.max(0,Math.min(1,1-(el-10)/12)):0;
  const tx=V.noTop?V.tilt:el*.5;if(V.hq){V.hq.style.opacity=wq.toFixed(3);V.hq.style.transform='rotateY('+(Math.max(-26,Math.min(26,sa*.7))).toFixed(2)+'deg) rotateX('+tx.toFixed(1)+'deg)'}
  ph.firstChild.style.opacity=(1-wq).toFixed(3);
  if(el<28){const i0=Math.floor(a/45)%8,i1=(i0+1)%8;let t=(a-i0*45)/45;t=Math.max(0,Math.min(1,(t-.44)/.12));t=t*t*(3-2*t);
   L.forEach((x,j)=>{const o=j===i0?1-t:j===i1?t:0,off=j===i0?a-i0*45:j===i1?a-(i0+1)*45:0;x.style.opacity=o.toFixed(3);if(o)x.style.transform='rotateY('+Math.max(-14,Math.min(14,off*.3)).toFixed(2)+'deg) rotateX('+(V.noTop?V.tilt:el*.35).toFixed(1)+'deg)'});
   ph.firstChild.style.transform='';const dg=ph.querySelector('.b3d-deg');if(dg)dg.textContent=Math.round(a)+'°'+(V.noTop&&Math.abs(V.tilt)>3?' · '+(V.tilt>0?'מלמעלה ':'מלמטה ')+Math.round(Math.abs(V.tilt))+'°':'');return}
  else if(el<70){const opts=[[0,8],[90,9],[180,10],[360,8]];let best=opts[0];for(const o of opts)if(Math.abs(a-o[0])<Math.abs(a-best[0]))best=o;f=best[1];off=a-best[0]}
  else{f=11;off=0}
  L.forEach((x,j)=>{x.style.opacity=j===f?1:0;if(j===f)x.style.transform='rotateY('+Math.max(-20,Math.min(20,off*.45)).toFixed(2)+'deg) rotateX('+(el<28?el*.35:el<70?(el-49)*.3:0).toFixed(1)+'deg)'});
  ph.firstChild.style.transform='';const dg=ph.querySelector('.b3d-deg');if(dg)dg.textContent=(el>=70?'מלמעלה':el>=28?'45° מלמעלה · ':'')+(el>=70?'':Math.round(a)+'°')};
 V.render=()=>{const L=ph.querySelectorAll('.b3d-pf');if(!L.length)return;if(V.n12)return V.render12();let a=((V.ang%360)+360)%360,i=KF.length-1;
  for(let j=0;j<KF.length;j++)if(a>=KF[j][0])i=j;
  const n=(i+1)%KF.length,k0=KF[i][0],k1=n?KF[n][0]:360,t=(a-k0)/(k1-k0),e=t<.5?0:1;
  L.forEach((el,j)=>{let o=0,off=0;if(j===i){o=1-e;off=a-k0}else if(j===n){o=e;off=a-k1}
   el.style.opacity=o.toFixed(3);el.style.transform='rotateY('+(Math.max(-24,Math.min(24,off*.5))).toFixed(2)+'deg)'});
  ph.firstChild.style.transform='rotateX('+V.tilt.toFixed(1)+'deg)';
  const dg=ph.querySelector('.b3d-deg');if(dg)dg.textContent=Math.round(a)+'°'};
 let ph0=0;function tick(t){raf=requestAnimationFrame(tick);if(auto&&!drag){if(!last)ph0=t-Math.asin(Math.max(-1,Math.min(1,(((V.ang+180)%360+360)%360-180)/20)))*2600;V.ang=20*Math.sin((t-ph0)/2600);V.render()}last=t}
 V.pspin=on=>{auto=on&&!rm;cancelAnimationFrame(raf);last=0;if(on&&!d.hidden)raf=requestAnimationFrame(tick)};
 V.to=(a,el)=>{auto=false;const e0=V.el,e1=el==null?0:el,s0=V.ang,sm=((s0%360)+360)%360;let dlt=a-sm;if(dlt>180)dlt-=360;if(dlt<-180)dlt+=360;const t0=performance.now(),T=rm?1:600,t1=V.tilt;
  (function st(t){const k=Math.min(1,(t-t0)/T),e=1-Math.pow(1-k,3);V.ang=s0+dlt*e;V.tilt=t1*(1-e);V.el=e0+(e1-e0)*e;V.render();if(k<1)requestAnimationFrame(st)})(t0)};
 const PT=new Map();let pinch=null;V.zoom=1;V.setZoom=z=>{V.zoom=Math.max(1,Math.min(3,z));ph.style.setProperty('--z',V.zoom.toFixed(3))};
 ph.addEventListener('pointerdown',e=>{PT.set(e.pointerId,[e.clientX,e.clientY]);if(PT.size===2){const [p1,p2]=[...PT.values()];pinch={d:Math.hypot(p1[0]-p2[0],p1[1]-p2[1]),z:V.zoom};drag=null;return}drag={x:e.clientX,y:e.clientY,a:V.ang,t:V.tilt,el:V.el};setSpin(false);d.querySelector('.b3d-hint').classList.add('off');ph.classList.add('grab');try{ph.setPointerCapture(e.pointerId)}catch(_){}});
 ph.addEventListener('pointermove',e=>{if(PT.has(e.pointerId))PT.set(e.pointerId,[e.clientX,e.clientY]);if(pinch&&PT.size===2){const [p1,p2]=[...PT.values()];V.setZoom(pinch.z*Math.hypot(p1[0]-p2[0],p1[1]-p2[1])/pinch.d);return}if(!drag)return;const now=performance.now(),na=drag.a-(e.clientX-drag.x)*.55/V.zoom,nt=Math.max(-32,Math.min(32,drag.t-(e.clientY-drag.y)*.3/V.zoom));if(drag.pt){const dt=Math.max(1,now-drag.pt);drag.v=.8*(na-drag.pa)/dt+.2*(drag.v||0);drag.vt=.8*(nt-drag.pv)/dt+.2*(drag.vt||0)}drag.pt=now;drag.pa=na;drag.pv=nt;V.ang=na;if(V.noTop)V.tilt=0;else if(V.n12)V.el=Math.max(0,Math.min(90,drag.el+(e.clientY-drag.y)*.45));else V.tilt=Math.max(-16,Math.min(16,drag.t-(e.clientY-drag.y)*.12));V.render()});
 const up=e=>{if(e&&e.pointerId!=null)PT.delete(e.pointerId);if(PT.size<2)pinch=null;if(drag){const fresh=performance.now()-(drag.pt||0)<80;let v=(fresh?drag.v:0)||0,vt=0;drag=null;ph.classList.remove('grab');if(!rm&&(Math.abs(v)>.02||Math.abs(vt)>.02)){let lt=performance.now();(function glide(t){if(drag)return;if(Math.abs(v)<.004&&Math.abs(vt)<.004)return settle();const dt=Math.min(40,t-lt);lt=t;V.ang+=v*dt;V.tilt=Math.max(-32,Math.min(32,V.tilt+vt*dt));const k=Math.pow(.993,dt);v*=k;vt*=k;V.render();requestAnimationFrame(glide)})(lt)}else settle()}};
 /* בסוף תנועה: נחיתה רכה על הזווית הקרובה (חזית חדה או אחד מ־8 הצילומים), כדי שלא יישאר מיזוג באמצע */
 function settle(){if(!V.photo||rm)return;const a=V.ang,sa=((a%360)+540)%360-180;if(V.hq&&Math.abs(sa)<26)return;const tg=Math.round(a/45)*45;if(Math.abs(tg-a)<.5)return;const t0=performance.now();(function st(t){if(drag)return;const q=Math.min(1,(t-t0)/380),e=1-Math.pow(1-q,3);V.ang=a+(tg-a)*e;V.render();if(q<1)requestAnimationFrame(st)})(t0)}ph.addEventListener('pointerup',up);ph.addEventListener('pointercancel',up);ph.addEventListener('dblclick',()=>V.setZoom(V.zoom>1.4?1:2));ph.addEventListener('dragstart',e=>e.preventDefault());
 ph.addEventListener('wheel',e=>{e.preventDefault();setSpin(false);V.setZoom(V.zoom*Math.exp(-e.deltaY*.0015))},{passive:false});
 function setSpin(on){ctl.autoRotate=on&&!V.photo;if(V.photo&&V.pspin)V.pspin(on);d.querySelector('[data-v="spin"]').setAttribute('aria-pressed',on)}
 d.addEventListener('click',e=>{
  if(e.target.closest('[data-x]'))return close();
  const n=e.target.closest('.b3d-nav');if(n){const i=(IDS.indexOf(V.id)+ +n.dataset.d+IDS.length)%IDS.length;return show(IDS[i],V.B)}
  const v=e.target.closest('[data-v]');if(v&&v.dataset.v==='mode'){V.mode=V.mode==='photo'?'3d':'photo';return show(V.id,V.B)}if(v){const k=v.dataset.v;if(k==='spin')return setSpin(v.getAttribute('aria-pressed')!=='true');setSpin(false);if(V.photo){if(k==='top'&&V.noTop){const t0=performance.now(),s0=V.tilt;return (function st(t){const q=Math.min(1,(t-t0)/600),e2=1-Math.pow(1-q,3);V.tilt=s0+(30-s0)*e2;V.render();if(q<1)requestAnimationFrame(st)})(t0)}return k==='top'?V.to(V.ang,90):V.to({front:0,side:90,back:180}[k])}go(k)}
  if(e.target.closest('.b3d-add'))document.dispatchEvent(new CustomEvent('brand3d-add',{detail:V.id}))});
 addEventListener('keydown',e=>{if(d.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft'||e.key==='ArrowRight'){const s=e.key==='ArrowLeft'?.35:-.35;setSpin(false);if(V.photo){V.ang+=s>0?-15:15;V.render()}else rotateBy(s)}});
 function rotateBy(a){const p=cam.position.clone().sub(ctl.target);p.applyAxisAngle(new THREE.Vector3(0,1,0),a);cam.position.copy(ctl.target).add(p)}
 function size(){const s=d.querySelector('.b3d-stage'),w=s.clientWidth,h=s.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
 addEventListener('resize',()=>{if(!d.hidden)size()});V.size=size;V.setSpin=setSpin;
 function loop(){V.raf=requestAnimationFrame(loop);ctl.update();if(V.scene)r.render(V.scene,cam)}
 V.loop=loop;return V}
const VIEWS={front:[0,.18],side:[Math.PI/2,.18],back:[Math.PI,.18],top:[0,1.05]};
let tween=0;
function go(k){const [az,el]=VIEWS[k],c=V.ctl,cam=V.cam,start=cam.position.clone(),d=V.dist,end=new THREE.Vector3(Math.sin(az)*Math.cos(el)*d,Math.sin(el)*d,Math.cos(az)*Math.cos(el)*d);
 cancelAnimationFrame(tween);const t0=performance.now(),T=rm?1:650;
 (function step(t){const k=Math.min(1,(t-t0)/T),e=1-Math.pow(1-k,3);
  const s=new THREE.Spherical().setFromVector3(start),en=new THREE.Spherical().setFromVector3(end);let dth=en.theta-s.theta;if(dth>Math.PI)dth-=2*Math.PI;if(dth<-Math.PI)dth+=2*Math.PI;
  cam.position.setFromSpherical(new THREE.Spherical(s.radius+(en.radius-s.radius)*e,s.phi+(en.phi-s.phi)*e,s.theta+dth*e));c.update();if(k<1)tween=requestAnimationFrame(step)})(t0)}
async function show(id,B){
 V.id=id;V.B=B;const d=V.d;d.querySelector('.b3d-t').textContent=(window.BrandCat&&BrandCat.title(id))||id;
 const canPhoto=!!(B.yossi&&YD[id]),photo=canPhoto&&V.mode==='photo',mb=d.querySelector('[data-v="mode"]');mb.hidden=!canPhoto;mb.textContent=photo?'🔄 תצוגת 360°':'📷 התמונה המקורית';mb.setAttribute('aria-pressed',photo);const ph=d.querySelector('.b3d-photo');V.photo=photo;ph.hidden=!photo;d.querySelector('canvas').style.visibility=photo?'hidden':'';
 V.n12=photo&&YD[id][2]>=8;V.noTop=photo&&YD[id][2]===8;d.querySelector('[data-v="top"]').hidden=photo;d.querySelector('.b3d-hint').textContent=V.noTop?'צביטה או לחיצה כפולה להגדלה':V.n12?'👆 גררו הצידה לסיבוב, ולמטה כדי לראות מלמעלה':photo?'👆 גררו לכל כיוון כדי לסובב את המוצר':'👆 גררו לסיבוב · צביטה או גלגלת לזום';
 d.querySelector('.b3d-cr').hidden=true;if(photo){ph.firstChild.style.aspectRatio='';ph.firstChild.innerHTML='<img class="b3d-one" src="img/yossi/hq/'+id+'.webp" alt="" draggable="false">';const oh=ph.querySelector('.b3d-hq');if(oh)oh.remove();V.hq=null;V.ang=0;V.tilt=0;V.el=0;if(V.setZoom)V.setZoom(1);const dg=ph.querySelector('.b3d-deg');if(dg)dg.hidden=true;
  d.querySelector('.b3d-load').hidden=true;V.setSpin(false);if(V.scene){dispose(V.scene);V.scene=null}return}d.querySelector('.b3d-load').hidden=false;{const cr=d.querySelector('.b3d-cr'),C=CREDIT[id];cr.hidden=!C;if(C){cr.href=C[1];cr.textContent=C[0]}}
 const scene=await stageFor(V.r),obj=await model(id,B);if(V.id!==id)return;
 const {size}=place(obj,scene);if(V.scene)dispose(V.scene);V.scene=scene;
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));V.size();const tf=Math.tan(THREE.MathUtils.degToRad(V.cam.fov/2)),rad=Math.max(size.x,size.z)/2,need=Math.max(size.y/2/tf,rad/(tf*V.cam.aspect));V.dist=need*1.2+Math.max(size.z,.3)*.6;V.ctl.minDistance=V.dist*.45;V.ctl.maxDistance=V.dist*1.8;V.ctl.target.set(0,0,0);
 V.cam.position.set(V.dist*.35,V.dist*.25,V.dist*.9);V.ctl.update();d.querySelector('.b3d-load').hidden=true;if(V.pspin)V.pspin(false);V.setSpin(!rm)}
let last=null;
async function open(id,B){
 if(!V)viewerUI();last=document.activeElement;V.d.hidden=false;document.documentElement.classList.add('ms-open');
 requestAnimationFrame(()=>{V.d.classList.add('on');V.size();V.d.querySelector('.b3d-x').focus({preventScroll:true})});
 V.setSpin(!rm);V.d.querySelector('.b3d-hint').classList.remove('off');cancelAnimationFrame(V.raf);V.loop();await show(id,B)}
function close(){if(!V)return;if(V.pspin)V.pspin(false);V.d.classList.remove('on');V.d.hidden=true;cancelAnimationFrame(V.raf);document.documentElement.classList.remove('ms-open');if(last&&last.focus)last.focus({preventScroll:true})}

window.Brand3D={open,thumbs,hero,ids:IDS};
document.dispatchEvent(new Event('brand3d-ready'));
