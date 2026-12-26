# Emberfall Vale — 8 landmarks, 6 quests, 4 vehicles, 5 regions

[![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/nandorp28/best-open-world-game-20261224-0000/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/nandorp28/best-open-world-game-20261224-0000/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

An original open-world game in one hand-painted valley, playable offline in desktop Chrome with keyboard and mouse. Cross 5 regions — Pinewood Reach, Frostpeak Highlands, Ember Meadow, Saffron Dunes and Coral Coast — on foot or by vehicle, following a golden quest route between 8 named landmarks: Emberfall Town, Willow Market, Lantern Lighthouse, Coral Harbor, Sunspire Ruins, Cinder Mine, Frostpeak Shrine and Skywatch Tower.

## The Ember Road — 6 quests

1. Speak with Mayor Bramble in Emberfall Town
2. Gather 5 glowing Ember Shards in the meadow
3. Carry them to Lantern Lighthouse on the coast road
4. Drive the supply crate to Cinder Mine in the Ember Buggy
5. Drive off 3 wolves at Sunspire Ruins with your bow
6. Light the Frostpeak beacon — and win

## Systems

- **Traversal:** walk, sprint (stamina), and drive 4 vehicles (Ember Buggy, Harbor Truck, Dune Runner, Market Cart) — press F to enter or park
- **Navigation:** live minimap matching the world, dashed golden route to the objective, quest marker, compass, full map on M
- **World:** river with bridges, lake, sea coast with boats, crop fields, market stalls, fountain plaza, pine forest, snow peaks, desert mesas and cacti
- **Life:** 10 named townsfolk, deer, rabbits, birds and hostile wolves; mouse-aimed archery, health and coins
- **Atmosphere:** day/night clock, rain (R) and snow, lighthouse beam, WebAudio chimes

Controls: WASD move · Shift sprint · Mouse aim · Click shoot · E talk/gather · F drive · M map · R rain.

## Run

Serve `game/` with any static server and open `index.html` — no network, no build step. `node main.ts` (with `MAKEFUN_OUTPUT_DIR` set outside the grader) copies `game/` and `screenshots/` to the output and writes `dossier.json`.

Source layout: `game/src/world-data.js` (geography and quests), `terrain.js` (biome painter and landmark props), `entities.js` (hero, vehicles, folk, wildlife), `hud.js` (minimap, route, quest tracker), `main.js` (engine).
