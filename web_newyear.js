(()=>{
'use strict';
if(window.__n59ny)return;
window.__n59ny=true;
if(Date.now()>new Date('2027-01-11T00:00:00+05:00').getTime())return;
const reduce=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const NS='http://www.w3.org/2000/svg';
const style=document.createElement('style');
style.id='n59-newyear-style';
style.textContent='#n59-snow{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:59}';
document.head.appendChild(style);
const frostStyle=document.createElement('style');
frostStyle.id='n59-frost-style';
frostStyle.textContent='.n59-frost{position:fixed;width:60px;height:60px;pointer-events:none;z-index:58;animation:n59-fr 9s ease-in-out infinite}.n59-frost.bl,.n59-frost.br{width:44px;height:44px}.n59-frost svg{display:block;width:100%;height:100%}.n59-frost.tl{top:0;left:0}.n59-frost.tr{top:0;right:0;transform:scaleX(-1)}.n59-frost.bl{bottom:0;left:0;transform:scaleY(-1)}.n59-frost.br{bottom:0;right:0;transform:scale(-1,-1)}@keyframes n59-fr{0%,100%{opacity:.8}50%{opacity:1}}@media(prefers-reduced-motion:reduce){.n59-frost{animation:none}}';
document.head.appendChild(frostStyle);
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
const canvas=document.createElement('canvas');
canvas.id='n59-snow';
canvas.setAttribute('aria-hidden','true');
const ctx=canvas.getContext('2d');
const sprite=document.createElement('canvas');
sprite.width=32;
sprite.height=32;
{
 const sg=sprite.getContext('2d');
 if(sg){
  const g=sg.createRadialGradient(16,16,0,16,16,16);
  g.addColorStop(0,'rgba(255,255,255,1)');
  g.addColorStop(0.35,'rgba(244,248,255,0.85)');
  g.addColorStop(1,'rgba(235,242,255,0)');
  sg.fillStyle=g;
  sg.fillRect(0,0,32,32);
 }
}
const rnd=(a,b)=>a+Math.random()*(b-a);
const LAYERS=[
 {n:6,r:[0.9,1.5],s:[14,22],a:[0.35,0.5],w:[4,8]},
 {n:5,r:[1.6,2.5],s:[24,36],a:[0.5,0.7],w:[6,12]},
 {n:3,r:[3,4.2],s:[44,62],a:[0.55,0.75],w:[8,16]}
];
let W=0,H=0,raf=0,last=0;
const flakes=[];
function resize(){
 const dpr=Math.min(window.devicePixelRatio||1,2);
 W=window.innerWidth;
 H=window.innerHeight;
 canvas.width=Math.round(W*dpr);
 canvas.height=Math.round(H*dpr);
 if(ctx)ctx.setTransform(dpr,0,0,dpr,0,0);
}
function spawn(l,initial){
 const L=LAYERS[l];
 return {
  l:l,
  x:Math.random()*W,
  y:initial?Math.random()*H:rnd(-20,-6),
  r:rnd(L.r[0],L.r[1]),
  s:rnd(L.s[0],L.s[1]),
  a:rnd(L.a[0],L.a[1]),
  p:Math.random()*6.28,
  w:rnd(L.w[0],L.w[1])
 };
}
function frame(ts){
 raf=0;
 if(document.hidden||!ctx)return;
 const dt=Math.min((ts-last)/1000||0.016,0.05);
 last=ts;
 const wind=Math.sin(ts/4000)*10;
 ctx.clearRect(0,0,W,H);
 for(const f of flakes){
  f.y+=f.s*dt;
  f.p+=dt*0.8;
  f.x+=(Math.sin(f.p)*f.w+wind*(0.4+f.s/60))*dt;
  if(f.x<-20)f.x=W+20;
  if(f.x>W+20)f.x=-20;
  if(f.y>H+10){Object.assign(f,spawn(f.l,false));}
  const d=f.r*2.6;
  ctx.globalAlpha=f.a;
  ctx.drawImage(sprite,f.x-d/2,f.y-d/2,d,d);
 }
 ctx.globalAlpha=1;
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
 if(reduce||!ctx)return;
 document.body.appendChild(canvas);
 resize();
 window.addEventListener('resize',resize);
 LAYERS.forEach((L,l)=>{for(let i=0;i<L.n;i++)flakes.push(spawn(l,true));});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)start();});
 start();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});
else mount();
})();
