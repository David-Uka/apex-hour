# Apex Hour

A 3D racing game that runs in the browser. Fourteen cars in five classes, three tracks, five rivals, drifting, slipstreaming, a championship and a ghost of your best lap.

**Play it:** https://david-uka.github.io/apex-hour/

## Controls

| | Controller | Keyboard |
|---|---|---|
| Steer | Left stick | A D or arrows |
| Throttle | Right trigger | W or up |
| Brake, reverse | Left trigger | S or down |
| Handbrake | A button | Space |
| Shift up, down (manual) | RB, LB | E, Q |
| Look behind (hold) | X button | B |
| Camera | Y button | C |
| Pause | Start | P or Esc |

The game is for laptops and desktop computers. Phones and tablets get a notice instead, because it needs a keyboard or a controller.

## Offline play

On first load the game offers to download every car and track (about 111 MB) to the device. After that nothing has to load when a car is first picked, and the game runs with no connection; only the world times board needs the internet. The choice can be changed in Settings under "Keep all cars on this device", and turning it off deletes the files.

`pack.json` lists the files in that download. After adding or changing a model or picture, run `node tools/make-pack.js` so players get the new file.

## Running it yourself

Double-click `play.command` on a Mac, or serve the folder with any static web server:

```
python3 -m http.server 8765
```

Then open http://localhost:8765. Opening `index.html` straight from disk works too, but the car models and photo textures will not load.

## Credits

A David Uka game.

Car models are the work of their authors on Sketchfab and are used under Creative Commons licences. Several are non-commercial, so this game is free and must stay that way. Car names in the game are altered, and the game is not endorsed by any manufacturer.

| Model | Author | Licence |
|---|---|---|
| 2021 BMW M3 (G80) | twr422 | CC BY 4.0 |
| 2021 Toyota GR Supra A91-CF Edition | Ddiaz Design | CC BY-NC-SA 4.0 |
| 2023 Porsche 911 GT3 RS | Res1n | CC BY 4.0 |
| Formula F226 | CarlosCG31 | CC BY 4.0 |
| 2026 Ford Shelby Super Snake Tekken 8 | Ddiaz Design | CC BY-NC-SA 4.0 |
| Koenigsegg Jesko Attack | amogusstrikesback2 | CC BY 4.0 |
| 2026 Tushek Aeon R Concept | Ddiaz Design | CC BY-NC-SA 4.0 |
| 2024 Lotus Evija X | Ddiaz Design | CC BY-NC-SA 4.0 |
| Lamborghini Terzo Millennio | amogusstrikesback2 | CC BY 4.0 |
| RAESR Tachyon Tartarus | amogusstrikesback2 | CC BY 4.0 |
| Tushek Aeon E | amogusstrikesback2 | CC BY 4.0 |
| Ferrari Daytona SP3 | vecarz | CC BY-NC-SA 4.0 |
| Lamborghini Aventador Roadster | vecarz | CC BY-NC 4.0 |
| F1 Ferrari SF26 | vecarz | CC BY-NC-SA 4.0 |
| 2026 Audi R26 | Dave Love | CC BY 4.0 |
| 2026 Aston Martin AMR26 | Dave Love | CC BY 4.0 |
| Aston Martin formula 1 car | annabellecomstock | CC BY 4.0 |
| 2020 Aston Martin Vantage GTE | Ddiaz Design | CC BY-NC-SA 4.0 |
| 1997 McLaren F1 GT | Ddiaz Design | CC BY-NC-SA 4.0 |
| Race Car Driver | tomkart | CC BY 4.0 |
| 18' McLaren Senna Crxw Widebody Kit | Crxw._ | CC BY 4.0 |
| 2023 Hennessey Venom F5 Revolution Roadster | kevin (sohyalebret) | CC BY 4.0 |
| 2023 SSC Tuatara Striker | Ddiaz Design | CC BY-NC-SA 4.0 |
| Bugatti Chiron Super Sport 300+ | kevin (sohyalebret) | CC BY 4.0 |
| Pagani Zonda F | GT Cars: Hyperspeed | CC BY 4.0 |
| BMW M4 Widebody Modified | VTDAT23 | CC BY 4.0 |
| 2024 BYD Yangwang U9 | love.me.again.r | CC BY 4.0 |
| 2026 McMurtry Speirling | Kevin Love | CC BY 4.0 |
| 2026 Redbull RB22 | Dave Love | CC BY 4.0 |
| [20 NPC Characters Pack - Lowpoly](https://sketchfab.com/3d-models/20-npc-characters-pack-lowpoly-be953ba983844586895ef8caf303e3f4) (the crowd, rendered to flat pictures) | Sketchfab user `antisemitic` | CC BY 4.0 |
| Drift Race Track Free (Drift Park scenery, unmodified apart from file compression) | Nicholas-3D | CC BY-ND 4.0 |

Sky, ground and tree assets are from Poly Haven (CC0). The 3D engine is three.js (MIT).

## World times server

`server/` holds the small Cloudflare Worker behind the World times board. It keeps the best lap per driver name for each track, dry and wet, in a KV namespace.

```
cd server
npm install
npm test          # runs the Worker tests locally
npx cf deploy     # needs `cf auth login` first
```

The game reads the server address from the `LB` constant in `index.html`. Leave it empty to hide the board.
