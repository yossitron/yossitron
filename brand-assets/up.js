// הגדלה חכמה (ESRGAN) לתמונה גולמית: node up.js in.rgb W H out.rgb scale
const tf=require('@tensorflow/tfjs-node');const fs=require('fs');
const [,,inp,W,H,out,SC]=process.argv;const w=+W,h=+H,sc=+SC;
(async()=>{
 await tf.ready();
 const L=tf.layers.Layer;
 class MultiplyBeta extends L{constructor(){super({});this.beta=.2}call(i){return tf.mul(Array.isArray(i)?i[0]:i,this.beta)}static get className(){return 'MultiplyBeta'}}
 class PS extends L{constructor(){super({})}computeOutputShape(s){return [s[0],s[1],s[2],3]}call(i){return tf.depthToSpace(Array.isArray(i)?i[0]:i,sc,'NHWC')}static get className(){return 'PixelShuffle'+sc+'x'}}
 tf.serialization.registerClass(MultiplyBeta);tf.serialization.registerClass(PS);
 const dir=`node_modules/@upscalerjs/esrgan-thick/models/x${sc}/`;const mj=JSON.parse(fs.readFileSync(dir+'model.json'));
 const bufs=mj.weightsManifest[0].paths.map(p=>fs.readFileSync(dir+p));const wb=Buffer.concat(bufs);
 const model=await tf.loadLayersModel(tf.io.fromMemory({modelTopology:mj.modelTopology,weightSpecs:mj.weightsManifest[0].weights,weightData:wb.buffer.slice(wb.byteOffset,wb.byteOffset+wb.byteLength)}));
 const src=new Uint8Array(fs.readFileSync(inp));const dst=new Uint8Array(w*sc*h*sc*3);
 const T=192,P=12;let n=0;const t0=Date.now();
 for(let y=0;y<h;y+=T)for(let x=0;x<w;x+=T){
  const x0=Math.max(0,x-P),y0=Math.max(0,y-P),x1=Math.min(w,x+T+P),y1=Math.min(h,y+T+P),tw=x1-x0,th=y1-y0;
  const tile=new Float32Array(tw*th*3);for(let j=0;j<th;j++)for(let i=0;i<tw;i++)for(let c=0;c<3;c++)tile[(j*tw+i)*3+c]=src[((y0+j)*w+x0+i)*3+c]/255;
  const o=tf.tidy(()=>model.predict(tf.tensor4d(tile,[1,th,tw,3])).clipByValue(0,1).mul(255));const d=await o.data();o.dispose();
  const ow=tw*sc;for(let j=(y-y0)*sc;j<(Math.min(h,y+T)-y0)*sc;j++)for(let i=(x-x0)*sc;i<(Math.min(w,x+T)-x0)*sc;i++)for(let c=0;c<3;c++)dst[((y0*sc+j)*w*sc+x0*sc+i)*3+c]=d[(j*ow+i)*3+c];
  n++;}
 fs.writeFileSync(out,dst);console.log('tiles',n,'sec',(Date.now()-t0)/1000);
})();
