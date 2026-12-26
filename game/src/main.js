// Emberfall Vale — open-world engine: movement, driving, quests, combat.
import { WORLD, LANDMARKS, BUILDINGS, QUESTS, seededRandom } from './world-data.js';
import { paintTerrain, drawTree, drawCactus, drawBuilding, drawLandmarkProps } from './terrain.js';
import { makeVehicles, makeFolk, makeWildlife, drawHero, drawVehicle, drawPerson, drawAnimal } from './entities.js';
import { drawHud, drawFullMap } from './hud.js';
const cv=document.getElementById('game'), ctx=cv.getContext('2d');
const W=1280,H=720; cv.width=W; cv.height=H;
const terrain=paintTerrain();
const rnd=seededRandom(777);
const trees=[], rocks=[], lamps=[], shards=[], signs=[];
for(let i=0;i<1100;i++){ const x=60+rnd()*(WORLD.w-120), y=60+rnd()*(WORLD.h-300);
  if(y>2080||LANDMARKS.some(l=>Math.hypot(x-l.x,y-l.y)<270)) continue;
  if(BUILDINGS.some(b=>Math.hypot(x-b.x,y-b.y)<150)) continue;
  const dunes=x>2050&&y>680;
  if(dunes&&rnd()<.82) continue;
  trees.push({x,y,s:.75+rnd()*.8,pine:y<900,snow:x>1950&&y<640,cactus:dunes}); }
for(let i=0;i<220;i++) rocks.push({x:rnd()*WORLD.w,y:rnd()*2100,s:.5+rnd()*1.2});
for(const [x,y] of [[1150,1300],[1030,1420],[1270,1420],[1150,1550],[760,990],[1500,1930],[560,1940],[2650,1440],[3000,940],[2350,440]])
  lamps.push({x,y});
for(let i=0;i<5;i++) shards.push({x:1280+i*150,y:1080+((i*197)%320),taken:false});
for(const lm of LANDMARKS) signs.push({x:lm.x+90,y:lm.y+70,text:lm.name});
const g={ t:0, clock:10.2, day:1, weather:'clear', quest:0, coins:45, shards:0, hp:100, stamina:100,
  won:false, toast:'', toastT:0, prompt:'', mapOpen:false, wolvesDown:0,
  p:{x:1150,y:1520,dir:-Math.PI/2,aimA:-Math.PI/2,moving:false},
  vehicles:makeVehicles(), folk:makeFolk(), animals:makeWildlife(), arrows:[], driving:null, keys:{}, mouse:{x:W/2,y:H/3,down:false} };
function toast(s){ g.toast=s; g.toastT=4; }
function beep(f,d=.12,type='sine',v=.05){ try{ const A=beep.ctx||(beep.ctx=new (window.AudioContext||window.webkitAudioContext)());
  const o=A.createOscillator(),gn=A.createGain(); o.type=type;o.frequency.value=f;
  gn.gain.setValueAtTime(v,A.currentTime); gn.gain.exponentialRampToValueAtTime(.001,A.currentTime+d);
  o.connect(gn).connect(A.destination); o.start(); o.stop(A.currentTime+d);}catch(e){} }
addEventListener('keydown',e=>{ g.keys[e.key.toLowerCase()]=true;
  if(e.key.toLowerCase()==='m') g.mapOpen=!g.mapOpen;
  if(e.key.toLowerCase()==='r'){ g.weather=g.weather==='rain'?'clear':'rain'; toast(g.weather==='rain'?'Rain sweeps over the Vale':'The sky clears'); }
  if(e.key.toLowerCase()==='f') toggleDrive();
  if(e.key.toLowerCase()==='e') interact();
});
addEventListener('keyup',e=>g.keys[e.key.toLowerCase()]=false);
cv.addEventListener('mousemove',e=>{ const r=cv.getBoundingClientRect();
  g.mouse.x=(e.clientX-r.left)*W/r.width; g.mouse.y=(e.clientY-r.top)*H/r.height; });
cv.addEventListener('mousedown',()=>{ g.mouse.down=true; shoot(); });
addEventListener('mouseup',()=>g.mouse.down=false);
function nearestVehicle(){ let best=null,bd=1e9; for(const v of g.vehicles){const d=Math.hypot(v.x-g.p.x,v.y-g.p.y); if(d<bd){bd=d;best=v;}} return bd<95?best:null; }
function toggleDrive(){ if(g.driving){ const v=g.driving; v.speed=0; g.p.x=v.x+52; g.p.y=v.y+30; g.driving=null; toast('You step out onto the road'); beep(330); }
  else { const v=nearestVehicle(); if(v){ g.driving=v; toast(`Driving the ${v.name} — W/S throttle, A/D steer, F to park`); beep(520,.18,'triangle'); } } }
function shoot(){ if(g.driving||g.mapOpen) return;
  g.arrows.push({x:g.p.x+12,y:g.p.y-10,a:g.p.aimA,vx:Math.cos(g.p.aimA)*760,vy:Math.sin(g.p.aimA)*760,life:.9}); beep(880,.07,'square',.03); }
function advanceQuest(msg){ g.quest++; g.coins+=30; toast(msg); beep(660,.25,'triangle',.07); setTimeout(()=>beep(990,.3,'triangle',.06),140);
  if(g.quest>=QUESTS.length){ g.won=true; g.quest=QUESTS.length-1; } }
function interact(){
  const q=QUESTS[g.quest], d=Math.hypot(q.x-g.p.x,q.y-g.p.y);
  if(g.quest===0&&d<170){ advanceQuest('Mayor Bramble: “Gather 5 Ember Shards, hero!”  +30 coins'); return; }
  if(g.quest===2&&d<190){ advanceQuest('Keeper Lumen lights the lantern. Now haul supplies to Cinder Mine!  +30'); return; }
  if(g.quest===5&&d<200){ advanceQuest('★ THE FROSTPEAK BEACON BURNS — YOU SAVED EMBERFALL VALE! ★'); return; }
  for(const n of g.folk) if(Math.hypot(n.x-g.p.x,n.y-g.p.y)<80){ toast(`${n.name}: “Fine day for the Ember Road, traveller.”`); beep(440); return; }
}
function update(dt){
  g.t+=dt; g.clock+=dt/28; if(g.clock>=24){g.clock-=24;g.day++;}
  if(g.toastT>0)g.toastT-=dt;
  const p=g.p, k=g.keys;
  if(g.driving){ const v=g.driving;
    if(k['w']||k['arrowup']) v.speed+=340*dt; if(k['s']||k['arrowdown']) v.speed-=300*dt;
    v.speed*=Math.pow(.35,dt); v.speed=Math.max(-190,Math.min(560,v.speed));
    if(Math.abs(v.speed)>8){ if(k['a']||k['arrowleft'])v.a-=1.9*dt*Math.sign(v.speed);
      if(k['d']||k['arrowright'])v.a+=1.9*dt*Math.sign(v.speed); }
    v.x=Math.max(50,Math.min(WORLD.w-50,v.x+Math.cos(v.a)*v.speed*dt));
    v.y=Math.max(50,Math.min(WORLD.h-60,v.y+Math.sin(v.a)*v.speed*dt));
    v.wheel=(v.wheel||0)+v.speed*dt/16; p.x=v.x; p.y=v.y; p.dir=v.a; p.moving=Math.abs(v.speed)>20;
    if(g.quest===3&&Math.hypot(3000-v.x,820-v.y)<210) advanceQuest('Crate delivered to Cinder Mine! Wolves haunt Sunspire Ruins…  +30');
  } else {
    let dx=(k['d']||k['arrowright']?1:0)-(k['a']||k['arrowleft']?1:0);
    let dy=(k['s']||k['arrowdown']?1:0)-(k['w']||k['arrowup']?1:0);
    const sprint=(k['shift'])&&g.stamina>2&&(dx||dy);
    const sp=sprint?330:205; p.moving=!!(dx||dy);
    if(dx||dy){ const m=Math.hypot(dx,dy); p.x+=dx/m*sp*dt; p.y+=dy/m*sp*dt; p.dir=Math.atan2(dy,dx); }
    g.stamina=Math.max(0,Math.min(100,g.stamina+(sprint?-26:17)*dt));
    p.x=Math.max(40,Math.min(WORLD.w-40,p.x)); p.y=Math.max(40,Math.min(WORLD.h-70,p.y));
    const cam=camera(); p.aimA=Math.atan2(g.mouse.y-(p.y-cam.y),g.mouse.x-(p.x-cam.x));
  }
  g.hp=Math.min(100,g.hp+dt*1.2);
  for(const n of g.folk){ n.x=n.homeX+Math.sin(g.t*.35+n.phase)*46; n.y=n.homeY+Math.cos(g.t*.28+n.phase)*30; }
  for(const a of g.animals){ if(a.kind==='bird'){ a.x+=dt*55; if(a.x>WORLD.w+60)a.x=-60; a.y+=Math.sin(g.t+a.phase)*dt*22; continue; }
    const d=Math.hypot(p.x-a.x,p.y-a.y);
    if(a.hostile&&d<330&&d>46){ a.x+=(p.x-a.x)/d*118*dt; a.y+=(p.y-a.y)/d*118*dt;
      if(d<58&&!g.driving){ g.hp=Math.max(5,g.hp-14*dt); if(Math.random()<dt*2)toast('A wolf snaps at you! Click to shoot!'); } }
    else { a.x+=Math.sin(g.t*.5+a.phase)*dt*(a.kind==='rabbit'?52:20); a.y+=Math.cos(g.t*.4+a.phase)*dt*16; } }
  for(const ar of g.arrows){ ar.x+=ar.vx*dt; ar.y+=ar.vy*dt; ar.life-=dt;
    for(const a of g.animals){ if(a.hp>0&&a.kind!=='bird'&&Math.hypot(a.x-ar.x,a.y-ar.y)<34){ a.hp--; ar.life=0; beep(220,.1,'square');
      if(a.hp<=0){ g.coins+=a.hostile?25:8; toast(a.hostile?`Wolf driven off! +25 coins (${++g.wolvesDown}/3)`:'A clean shot. +8 coins');
        if(g.quest===4&&g.wolvesDown>=3) advanceQuest('Sunspire is safe! Light the Frostpeak beacon to finish.  +30'); } } } }
  g.arrows=g.arrows.filter(a=>a.life>0);
  if(g.quest===1) for(const s of shards) if(!s.taken&&Math.hypot(s.x-p.x,s.y-p.y)<52){ s.taken=true; g.shards++; beep(1180,.2,'triangle',.06);
    toast(`Ember Shard gathered (${g.shards}/5)`);
    if(g.shards>=5) advanceQuest('All 5 shards! Carry them to Lantern Lighthouse, south-west.  +30'); }
  const nv=nearestVehicle(), q=QUESTS[g.quest];
  g.prompt=g.driving?`Driving ${g.driving.name} — F to park`:
    nv?`Press F — drive the ${nv.name}`:
    (Math.hypot(q.x-p.x,q.y-p.y)<190&&[0,2,5].includes(g.quest)&&!g.won)?'Press E — '+q.title:'';
}
function camera(){ const look=g.driving?90:36;
  return { x:Math.max(0,Math.min(WORLD.w-W,g.p.x-W/2+Math.cos(g.p.dir)*look)),
           y:Math.max(0,Math.min(WORLD.h-H,g.p.y-H/2+Math.sin(g.p.dir)*look)) }; }
function drawRoute(cam){
  const q=QUESTS[g.quest]; if(g.won) return;
  ctx.save(); ctx.translate(-cam.x,-cam.y);
  ctx.strokeStyle='rgba(255,230,107,.92)'; ctx.lineWidth=6; ctx.setLineDash([20,16]); ctx.lineDashOffset=-g.t*70; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(g.p.x,g.p.y);
  ctx.quadraticCurveTo((g.p.x+q.x)/2,Math.min(g.p.y,q.y)-260,q.x,q.y); ctx.stroke(); ctx.setLineDash([]);
  const pulse=1+Math.sin(g.t*5)*.18;
  ctx.fillStyle='rgba(255,230,107,.28)'; ctx.beginPath(); ctx.arc(q.x,q.y,58*pulse,0,7); ctx.fill();
  ctx.fillStyle='#ffe66b'; ctx.beginPath(); ctx.arc(q.x,q.y-96+Math.sin(g.t*3)*8,26,0,7); ctx.fill();
  ctx.strokeStyle='#7a4a00'; ctx.lineWidth=3; ctx.stroke();
  ctx.fillStyle='#7a4a00'; ctx.font='bold 34px Georgia'; ctx.textAlign='center'; ctx.fillText('!',q.x,q.y-84+Math.sin(g.t*3)*8);
  ctx.restore();
}
function draw(){
  const cam=camera();
  ctx.drawImage(terrain,cam.x,cam.y,W,H,0,0,W,H);
  ctx.save(); ctx.translate(-cam.x,-cam.y);
  for(const r of rocks){ if(r.x<cam.x-60||r.x>cam.x+W+60||r.y<cam.y-60||r.y>cam.y+H+60)continue;
    ctx.fillStyle='rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(r.x+5,r.y+8,20*r.s,8*r.s,0,0,7); ctx.fill();
    ctx.fillStyle='#8b95a1'; ctx.beginPath(); ctx.moveTo(r.x-20*r.s,r.y+8*r.s); ctx.lineTo(r.x-7*r.s,r.y-16*r.s);
    ctx.lineTo(r.x+13*r.s,r.y-11*r.s); ctx.lineTo(r.x+21*r.s,r.y+8*r.s); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#aeb8c2'; ctx.beginPath(); ctx.moveTo(r.x-7*r.s,r.y-16*r.s); ctx.lineTo(r.x+13*r.s,r.y-11*r.s); ctx.lineTo(r.x+2*r.s,r.y+2*r.s); ctx.closePath(); ctx.fill(); }
  drawLandmarkProps(ctx,g.t);
  for(const b of BUILDINGS) drawBuilding(ctx,b);
  // market stalls + fountain
  for(let i=0;i<5;i++){ const sx=640+i*62, sy=1180; ctx.fillStyle='#8a6b45'; ctx.fillRect(sx,sy,48,30);
    ctx.fillStyle=['#c94f4f','#3f7d9e','#e0a03f','#5e9e5e','#8e5ea8'][i];
    ctx.beginPath(); ctx.moveTo(sx-5,sy); ctx.lineTo(sx+24,sy-24); ctx.lineTo(sx+53,sy); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle='#9aa5b1'; ctx.beginPath(); ctx.arc(1150,1420,44,0,7); ctx.fill();
  ctx.fillStyle='#6fc3d8'; ctx.beginPath(); ctx.arc(1150,1420,35,0,7); ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.85)'; ctx.lineWidth=3;
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2+g.t; ctx.beginPath(); ctx.moveTo(1150,1420);
    ctx.quadraticCurveTo(1150+Math.cos(a)*22,1420-34,1150+Math.cos(a)*34,1420+Math.sin(a)*20); ctx.stroke();}
  for(const s of shards){ if(s.taken)continue; const bob=Math.sin(g.t*4+s.x)*6;
    ctx.fillStyle='rgba(255,150,60,.35)'; ctx.beginPath(); ctx.arc(s.x,s.y+bob,30,0,7); ctx.fill();
    ctx.fillStyle='#ff8c42'; ctx.beginPath(); ctx.moveTo(s.x,s.y-26+bob); ctx.lineTo(s.x+15,s.y+bob); ctx.lineTo(s.x,s.y+24+bob); ctx.lineTo(s.x-15,s.y+bob); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#ffe66b'; ctx.beginPath(); ctx.moveTo(s.x,s.y-15+bob); ctx.lineTo(s.x+7,s.y+bob); ctx.lineTo(s.x,s.y+13+bob); ctx.lineTo(s.x-7,s.y+bob); ctx.closePath(); ctx.fill(); }
  const sorted=[...trees.map(o=>({y:o.y,f:()=>o.cactus?drawCactus(ctx,o.x,o.y,o.s):drawTree(ctx,o.x,o.y,o.s,o.pine,o.snow)})),
    ...g.vehicles.map(v=>({y:v.y,f:()=>drawVehicle(ctx,v,g.t)})),
    ...g.folk.map(n=>({y:n.y,f:()=>drawPerson(ctx,n,g.t)})),
    ...g.animals.filter(a=>a.hp>0).map(a=>({y:a.y,f:()=>drawAnimal(ctx,a,g.t)})),
    ...(g.driving?[]:[{y:g.p.y,f:()=>drawHero(ctx,g.p,g.t)}])].sort((a,b)=>a.y-b.y);
  for(const o of sorted) if(o.y>cam.y-140&&o.y<cam.y+H+140) o.f();
  for(const l of lamps){ ctx.strokeStyle='#33424f'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(l.x,l.y); ctx.lineTo(l.x,l.y-52); ctx.stroke();
    ctx.fillStyle='#ffe9a3'; ctx.beginPath(); ctx.arc(l.x,l.y-58,9,0,7); ctx.fill();
    ctx.fillStyle='rgba(255,233,163,.25)'; ctx.beginPath(); ctx.arc(l.x,l.y-58,26,0,7); ctx.fill(); }
  for(const s of signs){ ctx.fillStyle='#6b4426'; ctx.fillRect(s.x-3,s.y-26,6,34);
    ctx.font='bold 15px Georgia'; const tw=ctx.measureText(s.text).width+20;
    ctx.fillStyle='rgba(74,47,29,.92)'; ctx.beginPath(); ctx.roundRect(s.x-tw/2,s.y-58,tw,28,6); ctx.fill();
    ctx.strokeStyle='#ffd166'; ctx.lineWidth=2; ctx.stroke();
    ctx.fillStyle='#ffe9a3'; ctx.textAlign='center'; ctx.fillText(s.text,s.x,s.y-39); }
  for(const ar of g.arrows){ ctx.save(); ctx.translate(ar.x,ar.y); ctx.rotate(ar.a);
    ctx.strokeStyle='#e8d8b8'; ctx.lineWidth=3.4; ctx.beginPath(); ctx.moveTo(-16,0); ctx.lineTo(16,0); ctx.stroke();
    ctx.fillStyle='#c0c8d0'; ctx.beginPath(); ctx.moveTo(16,-4); ctx.lineTo(24,0); ctx.lineTo(16,4); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.restore();
  drawRoute(cam);
  // day/night + weather overlays
  const night=g.clock<6.5||g.clock>18.5? .34 : g.clock>17? .16 : 0;
  if(night){ ctx.fillStyle=`rgba(16,22,64,${night})`; ctx.fillRect(0,0,W,H); }
  if(g.weather==='rain'){ ctx.strokeStyle='rgba(190,220,255,.55)'; ctx.lineWidth=2; ctx.beginPath();
    for(let i=0;i<130;i++){ const rx=(i*97+g.t*620)%W, ry=(i*173+g.t*900)%H; ctx.moveTo(rx,ry); ctx.lineTo(rx-7,ry+20);} ctx.stroke(); }
  if(g.weather==='snow'){ ctx.fillStyle='rgba(255,255,255,.9)';
    for(let i=0;i<150;i++){ const rx=(i*89+Math.sin(g.t+i)*30)%W, ry=(i*151+g.t*110)%H; ctx.beginPath(); ctx.arc(rx,ry,2.6,0,7); ctx.fill(); } }
  const vg=ctx.createRadialGradient(W/2,H/2,H*.42,W/2,H/2,H*.95);
  vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(20,12,4,.30)'); ctx.fillStyle=vg; ctx.fillRect(0,0,W,H);
  drawHud(ctx,g,W,H);
  if(g.mapOpen) drawFullMap(ctx,g,W,H);
}
// Screenshot staging: ?shot=cover|map|dunes|harbor poses a real moment.
const shot=new URLSearchParams(location.search).get('shot');
if(shot==='cover'){ g.quest=1; g.shards=2; shards[0].taken=shards[1].taken=true; g.coins=135; g.clock=10.4;
  g.p.x=1305; g.p.y=1565; g.p.dir=-.7; g.p.aimA=-.7; g.p.moving=true;
  g.vehicles[0].x=1470; g.vehicles[0].y=1505; g.vehicles[0].a=-.4;
  toast('Ember Shard gathered (2/5) — follow the golden route!'); }
if(shot==='map'){ g.quest=3; g.shards=5; g.coins=225; g.clock=15.6; g.mapOpen=true; g.p.x=1850; g.p.y=1360; }
if(shot==='dunes'){ g.quest=4; g.shards=5; g.coins=310; g.clock=17.4; g.wolvesDown=1;
  g.p.x=2490; g.p.y=1660; g.p.dir=-.4; g.p.aimA=-.5; g.p.moving=true; g.driving=null;
  g.vehicles[2].x=2330; g.vehicles[2].y=1720; g.vehicles[2].a=.3;
  g.arrows.push({x:2575,y:1605,a:-.5,vx:0,vy:0,life:99});
  toast('Sunspire Ruins — drive off the wolves!'); }
if(shot==='harbor'){ g.quest=2; g.shards=5; g.coins=190; g.clock=18.9; g.weather='rain';
  g.p.x=940; g.p.y=1830; g.p.dir=2.55; g.p.aimA=2.55; g.driving=g.vehicles[0];
  g.vehicles[0].x=940; g.vehicles[0].y=1830; g.vehicles[0].a=2.55; g.vehicles[0].speed=340;
  toast('Driving the Ember Buggy to Lantern Lighthouse'); }
let last=performance.now();
function frame(now){ const dt=Math.min(.05,(now-last)/1000); last=now;
  if(shot){ g.t+=dt; if(g.toastT>0)g.toastT-=dt*.25; }
  else if(!g.mapOpen) update(dt); else g.t+=dt;
  draw(); requestAnimationFrame(frame); }
requestAnimationFrame(frame);
