// HUD: vitals, quest tracker, compass, minimap with route, full map.
import { WORLD, LANDMARKS, ROADS, RIVER, REGIONS, QUESTS } from './world-data.js';
function panel(ctx,x,y,w,h){ ctx.fillStyle='rgba(24,20,14,.78)'; ctx.beginPath(); ctx.roundRect(x,y,w,h,13); ctx.fill();
  ctx.strokeStyle='rgba(255,209,102,.55)'; ctx.lineWidth=2; ctx.stroke(); }
function bar(ctx,x,y,w,v,color,label){ ctx.fillStyle='rgba(0,0,0,.55)'; ctx.beginPath(); ctx.roundRect(x,y,w,15,7); ctx.fill();
  ctx.fillStyle=color; if(v>0){ctx.beginPath(); ctx.roundRect(x+2,y+2,(w-4)*Math.min(1,v),11,5); ctx.fill();}
  ctx.font='bold 11px Georgia'; ctx.textAlign='left'; ctx.fillStyle='#fff6e0'; ctx.fillText(label,x+8,y+12); }
export function drawMinimap(ctx,g,x,y,w,h,full){
  const sx=w/WORLD.w, sy=h/WORLD.h;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x,y,w,h,full?18:12); ctx.clip();
  ctx.fillStyle='#79b84f'; ctx.fillRect(x,y,w,h);
  for(const r of REGIONS){ ctx.fillStyle=r.tint; ctx.globalAlpha=.75; ctx.fillRect(x+r.x*sx,y+r.y*sy,r.w*sx,r.h*sy); ctx.globalAlpha=1; }
  ctx.fillStyle='#2e86a8'; ctx.fillRect(x,y+2110*sy,w,h-2110*sy);
  ctx.strokeStyle='#4fa8c4'; ctx.lineWidth=full?9:5; ctx.beginPath();
  RIVER.forEach(([px,py],i)=>i?ctx.lineTo(x+px*sx,y+py*sy):ctx.moveTo(x+px*sx,y+py*sy)); ctx.stroke();
  ctx.strokeStyle='#c9a86d'; ctx.lineWidth=full?6:3.4;
  for(const road of ROADS){ ctx.beginPath(); road.forEach(([px,py],i)=>i?ctx.lineTo(x+px*sx,y+py*sy):ctx.moveTo(x+px*sx,y+py*sy)); ctx.stroke(); }
  // dashed quest route from hero to objective
  const q=QUESTS[g.quest];
  if(q&&!g.won){ ctx.strokeStyle='#ffe66b'; ctx.lineWidth=full?5:3.4; ctx.setLineDash([9,7]); ctx.lineDashOffset=-g.t*36;
    ctx.beginPath(); ctx.moveTo(x+g.p.x*sx,y+g.p.y*sy);
    ctx.quadraticCurveTo(x+(g.p.x+q.x)/2*sx,y+(Math.min(g.p.y,q.y)-260)*sy,x+q.x*sx,y+q.y*sy); ctx.stroke(); ctx.setLineDash([]);
    const pulse=1+Math.sin(g.t*5)*.25; ctx.fillStyle='#ffe66b'; ctx.beginPath();
    ctx.arc(x+q.x*sx,y+q.y*sy,(full?13:9)*pulse,0,7); ctx.fill();
    ctx.fillStyle='#7a4a00'; ctx.font=`bold ${full?17:13}px Georgia`; ctx.textAlign='center'; ctx.fillText('!',x+q.x*sx,y+q.y*sy+6); }
  for(const lm of LANDMARKS){ ctx.fillStyle=lm.color; ctx.beginPath(); ctx.arc(x+lm.x*sx,y+lm.y*sy,full?7:4.6,0,7); ctx.fill();
    ctx.strokeStyle='rgba(30,20,10,.8)'; ctx.lineWidth=1.6; ctx.stroke();
    if(full){ ctx.font='bold 16px Georgia'; ctx.textAlign='left'; ctx.fillStyle='#2b1d0e';
      ctx.fillText(`${lm.icon} ${lm.name}`,x+lm.x*sx+11,y+lm.y*sy+5); } }
  for(const v of g.vehicles){ ctx.fillStyle=v.color; ctx.fillRect(x+v.x*sx-4,y+v.y*sy-3,8,6); }
  // hero arrow
  ctx.save(); ctx.translate(x+g.p.x*sx,y+g.p.y*sy); ctx.rotate(g.p.dir);
  ctx.fillStyle='#fff'; ctx.strokeStyle='#c0392b'; ctx.lineWidth=2; ctx.beginPath();
  ctx.moveTo(11,0); ctx.lineTo(-7,-7); ctx.lineTo(-3,0); ctx.lineTo(-7,7); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  if(full) for(const r of REGIONS){ ctx.font='italic bold 19px Georgia'; ctx.textAlign='center';
    ctx.fillStyle='rgba(43,29,14,.75)'; ctx.fillText(r.name,x+(r.x+r.w/2)*sx,y+(r.y+44)*sy); }
  ctx.restore();
  ctx.strokeStyle='rgba(255,209,102,.8)'; ctx.lineWidth=2.4; ctx.beginPath(); ctx.roundRect(x,y,w,h,full?18:12); ctx.stroke();
}
export function drawHud(ctx,g,W,H){
  // title chip
  panel(ctx,16,14,300,58);
  ctx.textAlign='left'; ctx.fillStyle='#ffd166'; ctx.font='bold 24px Georgia'; ctx.fillText('EMBERFALL VALE',32,42);
  ctx.fillStyle='#fff3d6'; ctx.font='13px Georgia';
  ctx.fillText('8 landmarks · 6 quests · 4 vehicles · 5 regions',32,62);
  // vitals
  panel(ctx,16,H-108,300,92);
  bar(ctx,32,H-92,220,g.hp/100,'#e5484d',`♥ Health ${Math.round(g.hp)}`);
  bar(ctx,32,H-68,220,g.stamina/100,'#57c96b',`⚡ Stamina`);
  ctx.fillStyle='#ffd166'; ctx.font='bold 19px Georgia'; ctx.fillText(`◉ ${g.coins} coins`,32,H-28);
  ctx.fillStyle='#a8d8ea'; ctx.font='bold 16px Georgia'; ctx.fillText(`✦ ${g.shards}/5 shards`,160,H-28);
  // clock / weather / compass
  panel(ctx,W/2-190,14,380,50);
  const hh=Math.floor(g.clock), mm=Math.floor((g.clock%1)*60);
  ctx.textAlign='center'; ctx.fillStyle='#fff3d6'; ctx.font='bold 19px Georgia';
  ctx.fillText(`${g.clock>6&&g.clock<19?'☀':'☾'} ${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}   ${g.weather==='rain'?'🌧 Rain':g.weather==='snow'?'❄ Snow':'✿ Clear'}   Day ${g.day}`,W/2,38);
  ctx.font='bold 14px Georgia'; ctx.fillStyle='#ffd166';
  ctx.fillText('W        NW        N        NE        E        SE        S        SW',W/2,58);
  // quest tracker
  const q=QUESTS[g.quest];
  panel(ctx,W-356,14,340,104);
  ctx.textAlign='left'; ctx.fillStyle='#ffd166'; ctx.font='bold 15px Georgia';
  ctx.fillText(g.won?'★ QUEST COMPLETE':`QUEST ${g.quest+1} / 6 — THE EMBER ROAD`,W-338,40);
  ctx.fillStyle='#ffffff'; ctx.font='bold 19px Georgia';
  ctx.fillText(g.won?'The beacon burns over the Vale!':q.title,W-338,66,308);
  ctx.fillStyle='#d8e6c8'; ctx.font='14px Georgia';
  if(!g.won){ const d=Math.round(Math.hypot(q.x-g.p.x,q.y-g.p.y)/10);
    ctx.fillText(`${q.hint}`,W-338,88,308);
    ctx.fillStyle='#ffe66b'; ctx.font='bold 15px Georgia'; ctx.fillText(`◆ ${d} m — follow the golden route`,W-338,108); }
  // minimap bottom-right
  drawMinimap(ctx,g,W-286,H-206,270,180,false);
  ctx.fillStyle='rgba(24,20,14,.8)'; ctx.beginPath(); ctx.roundRect(W-286,H-232,150,24,8); ctx.fill();
  ctx.fillStyle='#ffd166'; ctx.font='bold 14px Georgia'; ctx.textAlign='left'; ctx.fillText('MAP OF THE VALE  [M]',W-276,H-215);
  // controls strip
  ctx.fillStyle='rgba(24,20,14,.66)'; ctx.beginPath(); ctx.roundRect(W/2-330,H-42,660,30,9); ctx.fill();
  ctx.fillStyle='#fff3d6'; ctx.font='14px Georgia'; ctx.textAlign='center';
  ctx.fillText('WASD move · Shift sprint · Mouse aim · Click shoot · E talk / gather · F drive · M map · R rain',W/2,H-22);
  if(g.toastT>0){ ctx.globalAlpha=Math.min(1,g.toastT); panel(ctx,W/2-300,84,600,52);
    ctx.fillStyle='#ffe66b'; ctx.font='bold 21px Georgia'; ctx.textAlign='center'; ctx.fillText(g.toast,W/2,117); ctx.globalAlpha=1; }
  if(g.prompt){ ctx.fillStyle='rgba(24,20,14,.85)'; ctx.beginPath(); ctx.roundRect(W/2-210,H-150,420,42,11); ctx.fill();
    ctx.strokeStyle='#ffd166'; ctx.lineWidth=2; ctx.stroke();
    ctx.fillStyle='#fff'; ctx.font='bold 19px Georgia'; ctx.textAlign='center'; ctx.fillText(g.prompt,W/2,H-122); }
}
export function drawFullMap(ctx,g,W,H){
  ctx.fillStyle='rgba(18,14,8,.72)'; ctx.fillRect(0,0,W,H);
  panel(ctx,90,44,W-180,H-88);
  ctx.fillStyle='#ffd166'; ctx.font='bold 30px Georgia'; ctx.textAlign='center';
  ctx.fillText('MAP OF EMBERFALL VALE — the golden route is your quest',W/2,88);
  drawMinimap(ctx,g,130,104,W-260,H-190,true);
  ctx.fillStyle='#fff3d6'; ctx.font='16px Georgia';
  ctx.fillText('Press M to return to the road',W/2,H-62);
}
