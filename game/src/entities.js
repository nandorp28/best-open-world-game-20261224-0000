// Living things and machines: hero, vehicles, townsfolk, wildlife, wolves.
export function makeVehicles(){ return [
  { name:'Ember Buggy', x:1330, y:1470, a:-.5, speed:0, color:'#d64541', kind:'buggy' },
  { name:'Harbor Truck', x:1620, y:1960, a:2.6, speed:0, color:'#3f7d9e', kind:'truck' },
  { name:'Dune Runner', x:2480, y:1420, a:.4, speed:0, color:'#e0a03f', kind:'buggy' },
  { name:'Market Cart', x:880, y:1140, a:1.2, speed:0, color:'#5e9e5e', kind:'truck' },
];}
const FOLK=[['Mayor Bramble',1045,1375,'#8e3b46'],['Fisher Wren',1440,1990,'#3f7d9e'],['Baker Sol',1020,1460,'#d18a4b'],
 ['Smith Ada',1270,1490,'#5b4a42'],['Herbalist Ivy',720,1030,'#4f7d4a'],['Keeper Lumen',600,1980,'#e8e2d4'],
 ['Miner Flint',2930,900,'#7a5230'],['Scout Noor',1080,500,'#6b4a8e'],['Trader Paz',820,1130,'#c96f4a'],['Child Pip',1190,1520,'#ffd166']];
export function makeFolk(){ return FOLK.map(([name,x,y,color],i)=>({name,x,y,homeX:x,homeY:y,color,phase:i*1.7,dir:0})); }
export function makeWildlife(){ const out=[];
  for(let i=0;i<14;i++) out.push({kind:'deer',x:500+((i*397)%2400),y:500+((i*613)%1300),phase:i*2.1,hp:3});
  for(let i=0;i<9;i++) out.push({kind:'rabbit',x:400+((i*503)%2600),y:900+((i*389)%1000),phase:i*3.3,hp:1});
  for(let i=0;i<6;i++) out.push({kind:'wolf',x:2520+((i*173)%320),y:1460+((i*211)%260),phase:i*1.3,hp:3,hostile:true});
  for(let i=0;i<10;i++) out.push({kind:'bird',x:(i*367)%3600,y:300+((i*281)%1600),phase:i,hp:1});
  return out; }
export function drawHero(ctx,p,t){
  ctx.save(); ctx.translate(p.x,p.y);
  ctx.fillStyle='rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(3,16,17,7,0,0,7); ctx.fill();
  const bob=p.moving?Math.sin(t*13)*3:Math.sin(t*2)*1, swing=p.moving?Math.sin(t*13)*9:0;
  ctx.strokeStyle='#3a4a6b'; ctx.lineWidth=8; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(-5,4+bob*.3); ctx.lineTo(-6+swing,17); ctx.moveTo(6,4+bob*.3); ctx.lineTo(7-swing,17); ctx.stroke();
  ctx.fillStyle='#c94f4f'; ctx.beginPath(); ctx.moveTo(-13,-14+bob); ctx.lineTo(13,-14+bob); ctx.lineTo(10,9+bob); ctx.lineTo(-10,9+bob); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#ffd166'; ctx.fillRect(-11,-2+bob,22,5);
  ctx.strokeStyle='#e8b08a'; ctx.lineWidth=7;
  ctx.beginPath(); ctx.moveTo(-12,-10+bob); ctx.lineTo(-19,-1+bob-swing*.5); ctx.stroke();
  const aim=p.aimA??p.dir; ctx.beginPath(); ctx.moveTo(12,-10+bob); ctx.lineTo(12+Math.cos(aim)*17,-10+bob+Math.sin(aim)*17); ctx.stroke();
  ctx.strokeStyle='#7a4a26'; ctx.lineWidth=4; ctx.beginPath();
  ctx.arc(12+Math.cos(aim)*20,-10+bob+Math.sin(aim)*20,15,aim-1.15,aim+1.15); ctx.stroke();
  ctx.fillStyle='#f0c39a'; ctx.beginPath(); ctx.arc(0,-24+bob,12,0,7); ctx.fill();
  ctx.fillStyle='#4a2f1d'; ctx.beginPath(); ctx.arc(0,-29+bob,12,Math.PI,0); ctx.fill();
  ctx.fillStyle='#2e7d5b'; ctx.beginPath(); ctx.moveTo(-13,-31+bob); ctx.lineTo(0,-48+bob); ctx.lineTo(14,-31+bob); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#ffe66b'; ctx.beginPath(); ctx.arc(0,-48+bob,4,0,7); ctx.fill();
  ctx.restore();
}
export function drawVehicle(ctx,v,t){
  ctx.save(); ctx.translate(v.x,v.y); ctx.rotate(v.a);
  const L=v.kind==='truck'?96:82, W=v.kind==='truck'?46:44;
  ctx.fillStyle='rgba(0,0,0,.32)'; ctx.beginPath(); ctx.ellipse(6,8,L*.55,W*.55,0,0,7); ctx.fill();
  ctx.fillStyle='#22262b'; for(const [wx,wy] of [[-L*.34,-W/2],[L*.34,-W/2],[-L*.34,W/2],[L*.34,W/2]]){
    ctx.save(); ctx.translate(wx,wy); ctx.rotate((v.wheel||0)); ctx.fillRect(-11,-6,22,12);
    ctx.fillStyle='#8b95a1'; ctx.fillRect(-3,-6,6,12); ctx.restore(); ctx.fillStyle='#22262b'; }
  ctx.fillStyle=v.color; ctx.beginPath(); ctx.roundRect(-L/2,-W/2,L,W,13); ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.28)'; ctx.beginPath(); ctx.roundRect(-L/2+5,-W/2+4,L-10,11,6); ctx.fill();
  ctx.fillStyle='#22303c'; ctx.beginPath(); ctx.roundRect(-L*.18,-W/2+7,L*.42,W-14,9); ctx.fill();
  ctx.fillStyle='#a8d8ea'; ctx.beginPath(); ctx.roundRect(-L*.1,-W/2+11,L*.2,W-22,6); ctx.fill();
  if(v.kind==='truck'){ ctx.fillStyle='#8a6b45'; ctx.fillRect(-L/2+6,-W/2+6,L*.3,W-12);
    ctx.strokeStyle='#6b4a26'; ctx.lineWidth=3; ctx.strokeRect(-L/2+6,-W/2+6,L*.3,W-12);
    ctx.beginPath(); ctx.moveTo(-L/2+6,0); ctx.lineTo(-L*.2,0); ctx.stroke(); }
  else { ctx.strokeStyle='#333'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(-L*.34,-W/2+5); ctx.lineTo(-L*.34,W/2-5); ctx.stroke();
    ctx.fillStyle='#ffd166'; ctx.fillRect(-L/2+8,-8,20,16); }
  ctx.fillStyle='#ffeeb0'; ctx.beginPath(); ctx.arc(L/2-3,-W/2+10,5,0,7); ctx.arc(L/2-3,W/2-10,5,0,7); ctx.fill();
  if(Math.abs(v.speed)>30){ ctx.fillStyle='rgba(255,240,190,.20)'; ctx.beginPath();
    ctx.moveTo(L/2,-W/2+8); ctx.lineTo(L/2+120,-W*.8); ctx.lineTo(L/2+120,W*.8); ctx.lineTo(L/2,W/2-8); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  ctx.font='bold 14px Georgia'; ctx.textAlign='center';
  ctx.fillStyle='rgba(20,16,10,.72)'; const tw=ctx.measureText(v.name).width+16;
  ctx.fillRect(v.x-tw/2,v.y-52,tw,21); ctx.fillStyle='#fff3d6'; ctx.fillText(v.name,v.x,v.y-37);
}
export function drawPerson(ctx,n,t){
  ctx.save(); ctx.translate(n.x,n.y+Math.sin(t*3+n.phase)*1.5);
  ctx.fillStyle='rgba(0,0,0,.26)'; ctx.beginPath(); ctx.ellipse(2,13,13,5,0,0,7); ctx.fill();
  ctx.fillStyle=n.color; ctx.beginPath(); ctx.moveTo(-10,-8); ctx.lineTo(10,-8); ctx.lineTo(13,13); ctx.lineTo(-13,13); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#f0c39a'; ctx.beginPath(); ctx.arc(0,-17,9,0,7); ctx.fill();
  ctx.fillStyle='#4a2f1d'; ctx.beginPath(); ctx.arc(0,-21,9,Math.PI,0); ctx.fill();
  ctx.restore();
  ctx.font='bold 13px Georgia'; ctx.textAlign='center'; ctx.fillStyle='rgba(20,16,10,.66)';
  const tw=ctx.measureText(n.name).width+14; ctx.fillRect(n.x-tw/2,n.y-48,tw,19);
  ctx.fillStyle='#fff3d6'; ctx.fillText(n.name,n.x,n.y-34);
}
export function drawAnimal(ctx,a,t){
  ctx.save(); ctx.translate(a.x,a.y);
  const hop=a.kind==='rabbit'?Math.abs(Math.sin(t*7+a.phase))*7:0;
  ctx.fillStyle='rgba(0,0,0,.24)'; ctx.beginPath(); ctx.ellipse(2,9,a.kind==='deer'?20:13,5,0,0,7); ctx.fill();
  ctx.translate(0,-hop);
  if(a.kind==='deer'){ ctx.fillStyle='#a9744f'; ctx.beginPath(); ctx.ellipse(0,0,24,13,0,0,7); ctx.fill();
    ctx.fillStyle='#fff'; for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(-14+i*7,-4+(i%2)*7,2.6,0,7);ctx.fill();}
    ctx.strokeStyle='#8a5a38'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(18,-6); ctx.lineTo(30,-22); ctx.stroke();
    ctx.fillStyle='#b98a5e'; ctx.beginPath(); ctx.ellipse(34,-25,10,7,-.4,0,7); ctx.fill();
    ctx.strokeStyle='#e8d8b8'; ctx.lineWidth=3; ctx.beginPath();
    ctx.moveTo(30,-31); ctx.lineTo(24,-46); ctx.moveTo(24,-40); ctx.lineTo(16,-44); ctx.moveTo(36,-32); ctx.lineTo(38,-48); ctx.stroke();
    ctx.strokeStyle='#8a5a38'; ctx.lineWidth=4; for(const lx of [-16,-8,12,19]){ctx.beginPath();ctx.moveTo(lx,9);ctx.lineTo(lx+(Math.sin(t*6+a.phase)>0?3:-3),22);ctx.stroke();} }
  else if(a.kind==='wolf'){ ctx.fillStyle='#5a6068'; ctx.beginPath(); ctx.ellipse(0,0,25,12,0,0,7); ctx.fill();
    ctx.fillStyle='#454b52'; ctx.beginPath(); ctx.ellipse(28,-8,13,9,-.3,0,7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(20,-16); ctx.lineTo(24,-27); ctx.lineTo(29,-15); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#ffcf4d'; ctx.beginPath(); ctx.arc(31,-10,2.6,0,7); ctx.fill();
    ctx.strokeStyle='#454b52'; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(-23,-3); ctx.lineTo(-38,-12+Math.sin(t*5+a.phase)*4); ctx.stroke();
    ctx.lineWidth=4; for(const lx of [-16,-7,13,20]){ctx.beginPath();ctx.moveTo(lx,9);ctx.lineTo(lx,21);ctx.stroke();}
    if(a.hp<3){ ctx.fillStyle='#33150f'; ctx.fillRect(-20,-34,40,6); ctx.fillStyle='#e5484d'; ctx.fillRect(-20,-34,40*a.hp/3,6); } }
  else if(a.kind==='rabbit'){ ctx.fillStyle='#e8e0d4'; ctx.beginPath(); ctx.ellipse(0,0,13,9,0,0,7); ctx.fill();
    ctx.beginPath(); ctx.arc(12,-6,7,0,7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(10,-19,3.4,10,-.25,0,7); ctx.ellipse(16,-19,3.4,10,.25,0,7); ctx.fill();
    ctx.fillStyle='#f2a7bb'; ctx.beginPath(); ctx.ellipse(10,-19,1.6,7,-.25,0,7); ctx.fill(); }
  else { const f=Math.sin(t*10+a.phase)*8; ctx.strokeStyle='#33424f'; ctx.lineWidth=3.4; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(-15,-f); ctx.quadraticCurveTo(-5,2,0,0); ctx.quadraticCurveTo(6,2,16,-f); ctx.stroke(); }
  ctx.restore();
}
