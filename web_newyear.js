(()=>{
'use strict';
if(window.__n59ny)return;
window.__n59ny=true;
if(Date.now()>new Date('2027-01-11T00:00:00+05:00').getTime())return;
const reduce=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const NS='http://www.w3.org/2000/svg';
const style=document.createElement('style');
style.id='n59-newyear-style';
style.textContent='#n59-garland{position:fixed;left:0;top:0;width:100%;height:34px;pointer-events:none;z-index:60;overflow:hidden}#n59-garland svg{display:block;width:100%;height:34px}#n59-snow{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:59}.n59-bulb{animation:n59-tw 2.6s ease-in-out infinite;filter:drop-shadow(0 0 3px currentColor)}@keyframes n59-tw{0%,100%{opacity:1}50%{opacity:.35}}@media(prefers-reduced-motion:reduce){.n59-bulb{animation:none}}';
document.head.appendChild(style);
const frostStyle=document.createElement('style');
frostStyle.id='n59-frost-style';
frostStyle.textContent='.n59-frost{position:fixed;width:150px;height:150px;pointer-events:none;z-index:58;background:radial-gradient(circle at 0 0,rgba(215,232,255,.30) 0,rgba(215,232,255,.11) 45%,rgba(215,232,255,0) 72%);animation:n59-fr 9s ease-in-out infinite}.n59-frost svg{display:block;width:100%;height:100%}.n59-frost.tl{top:0;left:0}.n59-frost.tr{top:0;right:0;transform:scaleX(-1)}.n59-frost.bl{bottom:0;left:0;transform:scaleY(-1)}.n59-frost.br{bottom:0;right:0;transform:scale(-1,-1)}@keyframes n59-fr{0%,100%{opacity:.78}50%{opacity:1}}@media(prefers-reduced-motion:reduce){.n59-frost{animation:none}}';
document.head.appendChild(frostStyle);
const COLORS=['#f5d58a','#ffb347','#fff3d1','#e8a24a','#f0c46c'];
function crystalPath(){
 let d='';
 const arm=(x,y,ang,len,depth)=>{
  const x2=x+Math.cos(ang)*len,y2=y+Math.sin(ang)*len;
  d+=`M${x.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`;
  if(depth>0){
   for(const f of [0.4,0.7]){
    const bx=x+(x2-x)*f,by=y+(y2-y)*f;
    arm(bx,by,ang+0.9,len*0.38,depth-1);
    arm(bx,by,ang-0.9,len*0.38,depth-1);
   }
  }
 };
 arm(0,0,Math.PI/4,120,2);
 arm(0,0,0.2,90,2);
 arm(0,0,Math.PI/2-0.2,90,2);
 return d;
}
function buildFrost(){
 const d=crystalPath();
 const dots=[[40,36],[72,62],[24,78],[96,28],[58,18],[18,44]].map(([x,y])=>`<circle cx='${x}' cy='${y}' r='1.1' fill='#eaf4ff' fill-opacity='.7'/>`).join('');
 for(const pos of ['tl','tr','bl','br']){
  const el=document.createElement('div');
  el.className='n59-frost '+pos;
  el.setAttribute('aria-hidden','true');
  el.innerHTML=`<svg xmlns='${NS}' viewBox='0 0 150 150' aria-hidden='true'><path d='${d}' fill='none' stroke='#e6f1ff' stroke-opacity='.6' stroke-width='.9' stroke-linecap='round'/>${dots}</svg>`;
  document.body.appendChild(el);
 }
}
const garland=document.createElement('div');
garland.id='n59-garland';
garland.setAttribute('aria-hidden','true');
function buildGarland(){
 const w=Math.max(document.documentElement.clientWidth||0,320);
 const seg=Math.max(2,Math.round(w/80));
 const sw=w/seg;
 const sag=11;
 let d='M0 4';
 let bulbs='';
 let k=0;
 for(let i=0;i<seg;i++){
  const x0=i*sw,x1=x0+sw,cx=x0+sw/2;
  d+=`Q${cx.toFixed(1)} ${4+sag*2} ${x1.toFixed(1)} 4`;
  for(const t of [0.25,0.5,0.75]){
   const x=(1-t)*(1-t)*x0+2*(1-t)*t*cx+t*t*x1;
   const y=(1-t)*(1-t)*4+2*(1-t)*t*(4+sag*2)+t*t*4;
   const c=COLORS[k%COLORS.length];
   const delay=((k*0.37)%2.6).toFixed(2);
   bulbs+=`<g class='n59-bulb' style='color:${c};animation-delay:-${delay}s'><rect x='${(x-1.6).toFixed(1)}' y='${y.toFixed(1)}' width='3.2' height='3' rx='.8' fill='#3b3326'/><ellipse cx='${x.toFixed(1)}' cy='${(y+6).toFixed(1)}' rx='2.8' ry='3.8' fill='${c}'/></g>`;
   k++;
  }
 }
 garland.innerHTML=`<svg xmlns='${NS}' viewBox='0 0 ${w} 34' preserveAspectRatio='none' aria-hidden='true'><path d='${d}' fill='none' stroke='#6b5a38' stroke-width='1.2'/>${bulbs}</svg>`;
}
const canvas=document.createElement('canvas');
canvas.id='n59-snow';
canvas.setAttribute('aria-hidden','true');
const ctx=canvas.getContext('2d');
let W=0,H=0,raf=0,last=0;
const flakes=[];
const COUNT=26;
function resize(){
 const dpr=Math.min(window.devicePixelRatio||1,2);
 W=window.innerWidth;
 H=window.innerHeight;
 canvas.width=Math.round(W*dpr);
 canvas.height=Math.round(H*dpr);
 if(ctx)ctx.setTransform(dpr,0,0,dpr,0,0);
}
function spawn(initial){
 return {
  x:Math.random()*W,
  y:initial?Math.random()*H:-10,
  r:1+Math.random()*2.2,
  s:18+Math.random()*30,
  a:0.35+Math.random()*0.45,
  p:Math.random()*6.28,
  w:6+Math.random()*14
 };
}
function frame(ts){
 raf=0;
 if(document.hidden||!ctx)return;
 const dt=Math.min((ts-last)/1000||0.016,0.05);
 last=ts;
 ctx.clearRect(0,0,W,H);
 for(const f of flakes){
  f.y+=f.s*dt;
  f.p+=dt*0.9;
  f.x+=Math.sin(f.p)*f.w*dt;
  if(f.y>H+10||f.x<-20||f.x>W+20){Object.assign(f,spawn(false));f.x=Math.random()*W;}
  ctx.beginPath();
  ctx.fillStyle='rgba(245,225,170,'+f.a.toFixed(2)+')';
  ctx.arc(f.x,f.y,f.r,0,6.2832);
  ctx.fill();
 }
 raf=requestAnimationFrame(frame);
}
function start(){
 if(reduce||!ctx||raf)return;
 last=performance.now();
 raf=requestAnimationFrame(frame);
}
function mount(){
 if(!document.body)return;
 buildFrost();
 buildGarland();
 document.body.appendChild(garland);
 let rt=0;
 window.addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{buildGarland();resize();},150);});
 if(reduce||!ctx)return;
 document.body.appendChild(canvas);
 resize();
 for(let i=0;i<COUNT;i++)flakes.push(spawn(true));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)start();});
 start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});
else mount();
})();
