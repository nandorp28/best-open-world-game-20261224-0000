// Terrain painter: pre-renders biomes, river, roads, town and props once.
import { WORLD, REGIONS, ROADS, RIVER, BUILDINGS, LANDMARKS, seededRandom } from './world-data.js';
const rnd = seededRandom(20261224);
function blob(ctx,x,y,r,color){ ctx.fillStyle=color; ctx.beginPath(); for(let i=0;i<9;i++){const a=i/9*Math.PI*2,rr=r*(0.72+rnd()*0.5);const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr*0.72;i?ctx.lineTo(px,py):ctx.moveTo(px,py);} ctx.closePath(); ctx.fill(); }
function pathStroke(ctx,pts,width,color,dash){ ctx.save(); ctx.strokeStyle=color; ctx.lineWidth=width; ctx.lineCap='round'; ctx.lineJoin='round'; if(dash)ctx.setLineDash(dash); ctx.beginPath(); pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y)); ctx.stroke(); ctx.restore(); }
export function paintTerrain(){
  const c=document.createElement('canvas'); c.width=WORLD.w; c.height=WORLD.h;
  const x=c.getContext('2d');
  const grad=x.createLinearGradient(0,0,0,WORLD.h); grad.addColorStop(0,'#4d8a52'); grad.addColorStop(.55,'#7cb653'); grad.addColorStop(1,'#e6cf92');
  x.fillStyle=grad; x.fillRect(0,0,WORLD.w,WORLD.h);
  for(const r of REGIONS){ x.globalAlpha=.55; for(let i=0;i<46;i++) blob(x,r.x+rnd()*r.w,r.y+rnd()*r.h,90+rnd()*210,r.tint); x.globalAlpha=1; }
  // sea + coast
  const sea=x.createLinearGradient(0,2050,0,2400); sea.addColorStop(0,'#57b7c9'); sea.addColorStop(1,'#166d92');
  x.fillStyle=sea; x.beginPath(); x.moveTo(0,2180);
  for(let px=0;px<=WORLD.w;px+=120) x.lineTo(px,2140+Math.sin(px/260)*46);
  x.lineTo(WORLD.w,2400); x.lineTo(0,2400); x.closePath(); x.fill();
  x.strokeStyle='rgba(255,255,255,.75)'; x.lineWidth=7; x.beginPath();
  for(let px=0;px<=WORLD.w;px+=60){const py=2146+Math.sin(px/260)*46; px?x.lineTo(px,py):x.moveTo(px,py);} x.stroke();
  // lake
  blob(x,520,620,250,'#4fa8c4'); blob(x,520,620,205,'#6fc3d8');
  x.strokeStyle='rgba(255,255,255,.5)'; for(let i=0;i<12;i++){x.beginPath();x.arc(400+rnd()*260,520+rnd()*190,16+rnd()*34,.2,2.4);x.stroke();}
  // river with banks
  pathStroke(x,RIVER,86,'#d9c184'); pathStroke(x,RIVER,62,'#4fa8c4'); pathStroke(x,RIVER,34,'#79c7dc');
  // fields near town/market
  const crops=['#d9b64f','#9bc34f','#c98a3f','#7fae4c'];
  for(let i=0;i<14;i++){ const fx=420+(i%5)*310, fy=880+Math.floor(i/5)*250; if(Math.abs(fx-1150)<260&&Math.abs(fy-1420)<260)continue;
    x.fillStyle=crops[i%4]; x.globalAlpha=.8; x.fillRect(fx,fy,230,150); x.globalAlpha=1;
    x.strokeStyle='rgba(90,60,20,.35)'; for(let l=0;l<8;l++){x.beginPath();x.moveTo(fx,fy+l*20);x.lineTo(fx+230,fy+l*20);x.stroke();} }
  // roads: casing, surface, centre dashes, bridges over river crossings
  for(const road of ROADS){ pathStroke(x,road,54,'#8a6b45'); pathStroke(x,road,42,'#c9a86d'); pathStroke(x,road,4,'rgba(255,246,210,.85)',[26,30]); }
  for(const [bx,by] of [[1805,1010],[1840,1430]]){ x.fillStyle='#7a5230'; x.fillRect(bx-95,by-30,190,60);
    x.strokeStyle='#5b3a20'; x.lineWidth=4; for(let i=-4;i<=4;i++){x.beginPath();x.moveTo(bx+i*21,by-30);x.lineTo(bx+i*21,by+30);x.stroke();}
    x.fillStyle='#96683c'; x.fillRect(bx-95,by-38,190,10); x.fillRect(bx-95,by+28,190,10); }
  // town plaza + paths
  blob(x,1150,1420,300,'#d8bd8a'); blob(x,1150,1420,230,'#e3cb9c');
  x.strokeStyle='#b99a68'; x.lineWidth=5; x.beginPath(); x.arc(1150,1420,150,0,7); x.stroke(); x.beginPath(); x.arc(1150,1420,90,0,7); x.stroke();
  // ground speckle: grass tufts, flowers, sand ripples, snow sparkle
  for(let i=0;i<5200;i++){ const px=rnd()*WORLD.w, py=rnd()*WORLD.h;
    x.fillStyle=py<620&&px>1900?'rgba(255,255,255,.8)':px>2050&&py>680?'rgba(190,140,60,.35)':rnd()<.12?'#ffd7e8':'rgba(40,100,40,.4)';
    x.fillRect(px,py,3,6); }
  for(let i=0;i<260;i++){ const px=2100+rnd()*1400, py=720+rnd()*1150; x.strokeStyle='rgba(180,130,55,.4)'; x.beginPath(); x.arc(px,py,22+rnd()*30,.15,2.6); x.stroke(); }
  // mountains (snow + desert mesas)
  for(let i=0;i<26;i++){ const px=1980+rnd()*1500, py=70+rnd()*480, s=70+rnd()*110;
    x.fillStyle='rgba(0,0,0,.18)'; x.beginPath(); x.ellipse(px+14,py+s*.42,s*.75,s*.22,0,0,7); x.fill();
    x.fillStyle='#8fa5b5'; x.beginPath(); x.moveTo(px-s,py+s*.45); x.lineTo(px,py-s); x.lineTo(px+s,py+s*.45); x.closePath(); x.fill();
    x.fillStyle='#ffffff'; x.beginPath(); x.moveTo(px-s*.34,py-s*.48); x.lineTo(px,py-s); x.lineTo(px+s*.34,py-s*.48); x.lineTo(px+s*.12,py-s*.34); x.lineTo(px,py-s*.5); x.lineTo(px-s*.14,py-s*.34); x.closePath(); x.fill(); }
  for(let i=0;i<12;i++){ const px=2250+rnd()*1250, py=900+rnd()*950, s=60+rnd()*90;
    x.fillStyle='rgba(0,0,0,.16)'; x.beginPath(); x.ellipse(px+12,py+26,s,s*.3,0,0,7); x.fill();
    x.fillStyle='#c07a45'; x.beginPath(); x.moveTo(px-s,py+24); x.lineTo(px-s*.55,py-s*.7); x.lineTo(px+s*.55,py-s*.7); x.lineTo(px+s,py+24); x.closePath(); x.fill();
    x.fillStyle='#e0a05f'; x.fillRect(px-s*.55,py-s*.7,s*1.1,14); }
  return c;
}
export function drawTree(ctx,x,y,s,pine,snow){
  ctx.fillStyle='rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(x+8*s,y+6*s,20*s,8*s,0,0,7); ctx.fill();
  ctx.fillStyle='#6b4426'; ctx.fillRect(x-3*s,y-8*s,6*s,16*s);
  if(pine){ const cols=snow?['#2c5f4a','#35755a','#eaf6ff']:['#1f5c38','#2a7046','#359055'];
    for(let i=0;i<3;i++){ ctx.fillStyle=cols[i]; ctx.beginPath(); const w=(26-i*6)*s, top=y-(58-i*17)*s;
      ctx.moveTo(x-w,y-(14+i*15)*s); ctx.lineTo(x,top); ctx.lineTo(x+w,y-(14+i*15)*s); ctx.closePath(); ctx.fill(); } }
  else { const cols=['#2f7d3c','#3f9a4a','#5cb85e'];
    for(let i=0;i<5;i++){ ctx.fillStyle=cols[i%3]; ctx.beginPath(); ctx.arc(x+Math.cos(i*2.4)*13*s,y-26*s+Math.sin(i*2.4)*10*s,(17-(i%2)*4)*s,0,7); ctx.fill(); }
    ctx.fillStyle='#ffdf6b'; for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(x-12*s+i*8*s,y-30*s+(i%2)*9*s,2.4*s,0,7);ctx.fill();} }
}
export function drawCactus(ctx,x,y,s){
  ctx.fillStyle='rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(x+7,y+5,18*s,7*s,0,0,7); ctx.fill();
  ctx.strokeStyle='#3e8e5a'; ctx.lineCap='round'; ctx.lineWidth=15*s;
  ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x,y-52*s); ctx.stroke();
  ctx.lineWidth=10*s; ctx.beginPath();
  ctx.moveTo(x,y-30*s); ctx.lineTo(x-20*s,y-30*s); ctx.lineTo(x-20*s,y-46*s);
  ctx.moveTo(x,y-20*s); ctx.lineTo(x+20*s,y-20*s); ctx.lineTo(x+20*s,y-38*s); ctx.stroke();
  ctx.fillStyle='#ff8fab'; ctx.beginPath(); ctx.arc(x,y-58*s,6*s,0,7); ctx.fill();
}
export function drawBuilding(ctx,b){
  const {x,y,w,h,roof,label}=b;
  ctx.fillStyle='rgba(0,0,0,.25)'; ctx.fillRect(x-w/2+12,y-h/2+16,w,h);
  ctx.fillStyle='#f2e2c4'; ctx.fillRect(x-w/2,y-h/2,w,h);
  ctx.fillStyle=roof; ctx.beginPath(); ctx.moveTo(x-w/2-10,y-h/2+8); ctx.lineTo(x,y-h/2-34); ctx.lineTo(x+w/2+10,y-h/2+8); ctx.lineTo(x+w/2-8,y+h/2-14); ctx.lineTo(x-w/2+8,y+h/2-14); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.18)'; ctx.lineWidth=3; for(let i=1;i<5;i++){ctx.beginPath();ctx.moveTo(x-w/2+8,y-h/2+i*(h-20)/5);ctx.lineTo(x+w/2-8,y-h/2+i*(h-20)/5);ctx.stroke();}
  ctx.fillStyle='#5b3a20'; ctx.fillRect(x-13,y+h/2-34,26,34);
  ctx.fillStyle='#ffe9a3'; ctx.fillRect(x-w/2+16,y-4,20,20); ctx.fillRect(x+w/2-36,y-4,20,20);
  ctx.strokeStyle='#7a5230'; ctx.lineWidth=3; ctx.strokeRect(x-w/2+16,y-4,20,20); ctx.strokeRect(x+w/2-36,y-4,20,20);
  if(label){ ctx.font='bold 17px Georgia'; ctx.textAlign='center';
    ctx.fillStyle='rgba(40,24,10,.85)'; const tw=ctx.measureText(label).width+22; ctx.fillRect(x-tw/2,y-h/2-62,tw,26);
    ctx.fillStyle='#ffe9a3'; ctx.fillText(label,x,y-h/2-43); }
}
export function drawLandmarkProps(ctx,t){
  // lighthouse with rotating beam
  const L=LANDMARKS[2];
  ctx.save(); ctx.translate(L.x,L.y);
  ctx.fillStyle='rgba(255,240,170,.20)'; ctx.beginPath(); ctx.moveTo(0,-120);
  const a=t*.5; ctx.lineTo(Math.cos(a)*430,-120+Math.sin(a)*430); ctx.lineTo(Math.cos(a+.22)*430,-120+Math.sin(a+.22)*430); ctx.closePath(); ctx.fill();
  ctx.fillStyle='rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(16,8,58,16,0,0,7); ctx.fill();
  for(let i=0;i<5;i++){ ctx.fillStyle=i%2?'#e8e2d4':'#c94f4f'; const w=64-i*7; ctx.fillRect(-w/2,-i*28-28,w,28); }
  ctx.fillStyle='#33424f'; ctx.fillRect(-24,-168,48,30); ctx.fillStyle='#ffe66b'; ctx.beginPath(); ctx.arc(0,-153,13,0,7); ctx.fill();
  ctx.fillStyle='#22303c'; ctx.beginPath(); ctx.moveTo(-32,-168); ctx.lineTo(0,-198); ctx.lineTo(32,-168); ctx.closePath(); ctx.fill();
  ctx.restore();
  // Sunspire ruins: broken columns + arch
  const R=LANDMARKS[4]; ctx.save(); ctx.translate(R.x,R.y);
  ctx.fillStyle='rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(0,30,190,42,0,0,7); ctx.fill();
  for(let i=-3;i<=3;i++){ const hgt=110-Math.abs(i)*16+(i%2)*22; ctx.fillStyle='#e8d3a8'; ctx.fillRect(i*52-15,-hgt,30,hgt+26);
    ctx.fillStyle='#c9ab74'; ctx.fillRect(i*52-19,-hgt-10,38,12); ctx.fillRect(i*52-19,16,38,12); }
  ctx.fillStyle='#dcc08d'; ctx.fillRect(-172,-128,344,20);
  ctx.fillStyle='#ffb35c'; ctx.beginPath(); ctx.arc(0,-160,30,0,7); ctx.fill();
  ctx.strokeStyle='#ffcf7d'; ctx.lineWidth=6; for(let i=0;i<8;i++){const a=i/8*Math.PI*2+t*.2;ctx.beginPath();ctx.moveTo(Math.cos(a)*40,-160+Math.sin(a)*40);ctx.lineTo(Math.cos(a)*56,-160+Math.sin(a)*56);ctx.stroke();}
  ctx.restore();
  // Frostpeak shrine + beacon
  const S=LANDMARKS[6]; ctx.save(); ctx.translate(S.x,S.y);
  ctx.fillStyle='#eaf6ff'; ctx.beginPath(); ctx.ellipse(0,26,150,36,0,0,7); ctx.fill();
  ctx.fillStyle='#7a4a5e'; ctx.fillRect(-8,-120,16,140); ctx.fillRect(-70,-118,140,14);
  ctx.beginPath(); ctx.moveTo(-88,-118); ctx.lineTo(0,-162); ctx.lineTo(88,-118); ctx.closePath(); ctx.fillStyle='#4a5e8e'; ctx.fill();
  const fl=1+Math.sin(t*9)*.12; ctx.fillStyle='#ffb347'; ctx.beginPath(); ctx.ellipse(0,-52,20*fl,34*fl,0,0,7); ctx.fill();
  ctx.fillStyle='#ffe66b'; ctx.beginPath(); ctx.ellipse(0,-46,10,20,0,0,7); ctx.fill();
  ctx.restore();
  // harbor boats + docks
  ctx.fillStyle='#7a5230'; for(let i=0;i<3;i++) ctx.fillRect(1320+i*210,2110,26,150);
  for(let i=0;i<4;i++){ const bx=1380+i*205, by=2200+((i*53)%60); ctx.save(); ctx.translate(bx,by); ctx.rotate(Math.sin(t+i)*.05);
    ctx.fillStyle=['#c94f4f','#3f7d9e','#e0a03f','#5e9e5e'][i]; ctx.beginPath(); ctx.moveTo(-52,0); ctx.lineTo(52,0); ctx.lineTo(34,26); ctx.lineTo(-34,26); ctx.closePath(); ctx.fill();
    ctx.strokeStyle='#5b3a20'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0,-64); ctx.stroke();
    ctx.fillStyle='#fff6e0'; ctx.beginPath(); ctx.moveTo(2,-62); ctx.lineTo(2,-6); ctx.lineTo(36,-6); ctx.closePath(); ctx.fill(); ctx.restore(); }
  // mine entrance + carts
  const M=LANDMARKS[5]; ctx.fillStyle='#4a3a32'; ctx.beginPath(); ctx.arc(M.x,M.y+40,74,Math.PI,0); ctx.fill();
  ctx.fillStyle='#17100c'; ctx.beginPath(); ctx.arc(M.x,M.y+40,52,Math.PI,0); ctx.fill();
  ctx.strokeStyle='#6b6b6b'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(M.x-24,M.y+44); ctx.lineTo(M.x-24,M.y+150); ctx.moveTo(M.x+24,M.y+44); ctx.lineTo(M.x+24,M.y+150); ctx.stroke();
}
export { BUILDINGS };
