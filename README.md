# Bramble & the Borrowed Moon

[![Make.fun competition](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/funtoons/bramble-borrowed-moon/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/funtoons/bramble-borrowed-moon/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

A complete, original point-and-click adventure that plays offline in a
desktop browser from static files — no network, no build step.

**The story:** Bramble, a young moth keeper, tends an old greenhouse under
a moon that lent its light away long ago. Dawn is coming. Before it breaks,
she must return the borrowed moonlight: catch a moonmoth, water the
moonflower, wake Mama Luna with a Moonpetal Elixir, align the observatory
prisms (red, gold, blue), and pour the light home.

**What is inside:**

- 3 explorable scenes — the Old Greenhouse, the Moon Garden, the Attic Observatory
- 2 NPCs who remember what you did — Mama Luna and Pip the firefly
- 9 inventory items with a real combine (moonpetal + dew = elixir)
- 5 chained puzzles, a journal with objectives, a hint system, save/continue
- Music and sound effects generated live with WebAudio — no audio files
- All art painted in code on canvas — no downloaded assets, no network

**Play it:** serve `game/` with any static server (`node serve.ts`, then
open http://localhost:8080) or open `game/index.html` directly.
Click hotspots to walk and act, Tab cycles hotspots, Enter uses them,
H hints, J opens the journal, M mutes.

**Entry:** `main.ts` (Node 22) copies `game/` and `screenshots/` to
`/output` and writes `dossier.json` with `vendor/makefun-game.ts`.
Run it locally with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

Made for the [Make the best point and click game](https://make.fun/c/best-point-and-click-game-20261206-2000) competition on make.fun.
