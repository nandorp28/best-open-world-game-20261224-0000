// Emberfall Vale — world geography: regions, landmarks, roads, quests.
export const WORLD = { w: 3600, h: 2400 };
export const LANDMARKS = [
  { id:'town', name:'Emberfall Town', x:1150, y:1420, icon:'⌂', color:'#ffd166' },
  { id:'market', name:'Willow Market', x:760, y:1080, icon:'⚖', color:'#8be28b' },
  { id:'lighthouse', name:'Lantern Lighthouse', x:560, y:2050, icon:'✦', color:'#ffe9a3' },
  { id:'harbor', name:'Coral Harbor', x:1500, y:2080, icon:'⚓', color:'#7fd4ff' },
  { id:'ruins', name:'Sunspire Ruins', x:2650, y:1560, icon:'☀', color:'#ffb35c' },
  { id:'mine', name:'Cinder Mine', x:3000, y:820, icon:'⛏', color:'#ff8a7a' },
  { id:'shrine', name:'Frostpeak Shrine', x:2350, y:330, icon:'❄', color:'#cfeaff' },
  { id:'tower', name:'Skywatch Tower', x:1050, y:420, icon:'♜', color:'#d8b4ff' },
];
export const REGIONS = [
  { name:'Pinewood Reach', x:180, y:120, w:1500, h:760, tint:'#2e6b3e' },
  { name:'Frostpeak Highlands', x:1900, y:60, w:1600, h:620, tint:'#dfeef5' },
  { name:'Ember Meadow', x:120, y:850, w:1700, h:950, tint:'#79b84f' },
  { name:'Saffron Dunes', x:2050, y:680, w:1450, h:1250, tint:'#e8c476' },
  { name:'Coral Coast', x:80, y:1850, w:3440, h:500, tint:'#eed9a0' },
];
export const ROADS = [
  [[560,2050],[820,1760],[1150,1420],[1500,2080]],
  [[1150,1420],[760,1080],[1050,420],[2350,330]],
  [[1150,1420],[1850,1380],[2650,1560],[3000,820],[2350,330]],
  [[760,1080],[1500,980],[2200,1050],[3000,820]],
  [[1500,2080],[2250,1980],[3000,1820],[3300,1500]],
];
export const RIVER = [[1750,0],[1680,420],[1880,760],[1720,1120],[1900,1500],[1780,1900],[1980,2400]];
export const QUESTS = [
  { title:'Speak with Mayor Bramble', hint:'Emberfall Town square', x:1150, y:1420 },
  { title:'Gather 5 Ember Shards', hint:'Glowing shards in Ember Meadow', x:1450, y:1180 },
  { title:'Carry the shards to Lantern Lighthouse', hint:'Follow the coast road south-west', x:560, y:2050 },
  { title:'Drive the supply crate to Cinder Mine', hint:'Take the red buggy — press F', x:3000, y:820 },
  { title:'Drive off 3 wolves at Sunspire Ruins', hint:'Click to loose arrows', x:2650, y:1560 },
  { title:'Light the Frostpeak beacon', hint:'The final flame, high in the snow', x:2350, y:330 },
];
export const BUILDINGS = [];
const townHouses = [[980,1300,'#c96f4a'],[1090,1280,'#a85751'],[1240,1290,'#d18a4b'],[1360,1330,'#9c6644'],[960,1500,'#b5654d'],[1330,1520,'#c47b58'],[1080,1580,'#a9714b'],[1260,1600,'#bf6a4a']];
for (const [x,y,c] of townHouses) BUILDINGS.push({x,y,w:104,h:82,roof:c,label:''});
BUILDINGS.push({x:1150,y:1420,w:150,h:112,roof:'#8e3b46',label:'TOWN HALL'});
BUILDINGS.push({x:760,y:1080,w:190,h:96,roof:'#4f7d4a',label:'WILLOW MARKET'});
BUILDINGS.push({x:1500,y:2020,w:170,h:92,roof:'#3f6d8e',label:'HARBOR INN'});
BUILDINGS.push({x:3000,y:760,w:180,h:104,roof:'#5b4a42',label:'CINDER MINE'});
BUILDINGS.push({x:1050,y:420,w:92,h:150,roof:'#6b4a8e',label:'SKYWATCH'});
export function seededRandom(seed){ let s=seed>>>0; return ()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; }
