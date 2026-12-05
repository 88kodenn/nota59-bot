(()=>{
'use strict';
if(window.__n59ny)return;
window.__n59ny=true;
if(Date.now()>new Date('2027-01-11T00:00:00+05:00').getTime())return;
const GARLAND_MODE='flow';
const CYCLE=45;
const reduce=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const NS='http://www.w3.org/2000/svg';
let hueFrames='';
for(let i=0;i<=24;i++){hueFrames+=`${(i/24*100).toFixed(2)}%{color:hsl(${i*15},90%,60%)}`;}
const style=document.createElement('style');
style.id='n59-newyear-style';
style.textContent='#n59-garland{position:fixed;left:0;top:0;width:100%;height:34px;pointer-events:none;z-index:60;overflow:hidden}#n59-garland svg{display:block;width:100%;height:34px}#n59-snow{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:59}.n59-bulb{animation:n59-tw 4.2s ease-in-out infinite;filter:drop-shadow(0 0 3px currentColor)}.n59-flow .n59-bulb{animation:n59-tw 4.2s ease-in-out infinite,n59-hue '+CYCLE+'s linear infinite}@keyframes n59-tw{0%,100%{opacity:1}50%{opacity:.6}}@keyframes n59-hue{'+hueFrames+'}@media(prefers-reduced-motion:reduce){.n59-bulb,.n59-flow .n59-bulb{animation:none}}';
document.head.appendChild(style);
const frostStyle=document.createElement('style');
frostStyle.id='n59-frost-style';
frostStyle.textContent='.n59-frost{position:fixed;width:60px;height:60px;pointer-events:none;z-index:58;animation:n59-fr 9s ease-in-out infinite}.n59-frost.bl,.n59-frost.br{width:44px;height:44px}.n59-frost svg{display:block;width:100%;height:100%}.n59-frost.tl{top:0;left:0}.n59-frost.tr{top:0;right:0;transform:scaleX(-1)}.n59-frost.bl{bottom:0;left:0;transform:scaleY(-1)}.n59-frost.br{bottom:0;right:0;transform:scale(-1,-1)}@keyframes n59-fr{0%,100%{opacity:.8}50%{opacity:1}}@media(prefers-reduced-motion:reduce){.n59-frost{animation:none}}';
document.head.appendChild(frostStyle);
const COLORS=['#e53935','#43a047','#1e88e5','#fdd835','#fb8c00','#8e24aa','#00acc1','#ec407a'];
function fern(x,y,ang,len){
 let d='';
 const ux=Math.cos(ang),uy=Math.sin(ang);
 d+=`M${x} ${y}L${(x+ux*len).toFixed(1)} ${(y+uy*len).toFixed(1)}`;
 const n=Math.floor(len/7);
 for(let i=1;i<=n;i++){
  const t=i/(n+1);
  const bx=x+ux*len*t,by=y+uy*len*t;
  const bl=len*0.34*(1-t*0.8);
  for(const s of [1,-1]){
   const a=ang+s*0.95;
   d+=`M${bx.toFixed(1)} ${by.toFixed(1)}L${(bx+Math.cos(a)*bl).toFixed(1)} ${(by+Math.sin(a)*bl).toFixed(1)}`;
   if(bl>6){
    const tx=bx+Math.cos(a)*bl*0.55,ty=by+Math.sin(a)*bl*0.55;
    for(const s2 of [1,-1]){
     const a2=a+s2*0.9;
     d+=`M${tx.toFixed(1)} ${ty.toFixed(1)}L${(tx+Math.cos(a2)*bl*0.3).toFixed(1)} ${(ty+Math.sin(a2)*bl*0.3).toFixed(1)}`;
    }
   }
  }
 }
 return d;
}
function crystalPath(){
 return fern(3,3,Math.PI/4,64)+fern(3,3,0.18,44)+fern(3,3,Math.PI/2-0.18,44);
}
function buildFrost(){
 const d=crystalPath();
 const seeds={tl:3,tr:7,bl:11,br:5};
 for(const pos of ['tl','tr','bl','br']){
  const id='n59fr-'+pos;
  const el=document.createElement('div');
  el.className='n59-frost '+pos;
  el.setAttribute('aria-hidden','true');
  el.innerHTML=`<svg xmlns='${NS}' viewBox='0 0 96 96' aria-hidden='true'><defs><radialGradient id='${id}g' cx='0' cy='0' r='96' gradientUnits='userSpaceOnUse'><stop offset='0' stop-color='#fff' stop-opacity='.95'/><stop offset='.4' stop-color='#fff' stop-opacity='.55'/><stop offset='1' stop-color='#fff' stop-opacity='0'/></radialGradient><mask id='${id}m'><rect width='96' height='96' fill='url(#${id}g)'/></mask><filter id='${id}f' x='0' y='0' width='96' height='96' filterUnits='userSpaceOnUse'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' seed='${seeds[pos]}' result='n'/><feColorMatrix in='n' type='matrix' values='0 0 0 0 .88 0 0 0 0 .94 0 0 0 0 1 3.2 0 0 0 -1.35'/></filter></defs><g mask='url(#${id}m)'><rect width='96' height='96' filter='url(#${id}f)' opacity='.75'/></g><path d='${d}' fill='none' stroke='#eaf4ff' stroke-opacity='.62' stroke-width='.7' stroke-linecap='round' stroke-linejoin='round' style='filter:drop-shadow(0 0 1.4px rgba(200,225,255,.7))'/></svg>`;
  document.body.appendChild(el);
 }
}
const garland=document.createElement('div');
garland.id='n59-garland';
garland.setAttribute('aria-hidden','true');
if(GARLAND_MODE==='flow')garland.classList.add('n59-flow');
function buildGarland(){
 const w=Math.max(document.documentElement.clientWidth||0,320);
 const seg=Math.max(2,Math.round(w/80));
 const total=seg*3;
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
   const delay=((k*0.61)%4.2).toFixed(2);
   const hd=((k/total)*CYCLE).toFixed(2);
   bulbs+=`<g class='n59-bulb' style='color:${c};animation-delay:-${delay}s,-${hd}s'><rect x='${(x-1.6).toFixed(1)}' y='${y.toFixed(1)}' width='3.2' height='3' rx='.8' fill='#3b3326'/><ellipse cx='${x.toFixed(1)}' cy='${(y+6).toFixed(1)}' rx='2.8' ry='3.8' fill='currentColor'/></g>`;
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
