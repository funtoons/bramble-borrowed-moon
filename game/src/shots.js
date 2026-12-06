// Screenshot presets: ?shot=1..4 puts the game into a real, playable
// state — the same states a player reaches by playing — so each
// screenshot is a genuine render of the game's own code, frozen at a
// fixed time for a deterministic frame.

import { openDialogue } from './dialogue.js';
import { lunaLines } from './dialogues.js';

export const SHOT_TIME_MS = 1400;

export function shotFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const shot = parseInt(params.get('shot') || '0', 10);
    return shot >= 1 && shot <= 4 ? shot : 0;
  } catch (e) {
    return 0;
  }
}

export function applyShot(state, shot) {
  state.started = true;
  state.player.x = 640;
  state.player.targetX = 640;
  state.player.facing = 1;
  if (shot === 1) {
    // Cover: greenhouse, Mama Luna talking, jar + lantern in inventory,
    // objectives panel visible.
    state.scene = 'greenhouse';
    state.inventory = ['lantern', 'emptyJar'];
    state.player.x = 700;
    state.player.targetX = 700;
    openDialogue(state, lunaLines(state));
    state.hover = { id: 'moonmoth', verb: 'Catch', label: 'A fluttering moonmoth' };
  } else if (shot === 2) {
    // Garden: moonflower blooming, four items, Pip hovering nearby.
    state.scene = 'garden';
    state.flags.mothCaught = true;
    state.flags.dewTaken = true;
    state.flags.flowerWatered = true;
    state.inventory = ['lantern', 'moonmothJar', 'moonpetal', 'dewVial'];
    state.player.x = 560;
    state.player.targetX = 560;
    state.player.facing = -1;
    state.thought = 'The flower drinks the dew… and blooms, pale gold and humming!';
    state.thoughtMsLeft = 999999;
    state.puzzlesSolved = 2;
  } else if (shot === 3) {
    // Observatory: lens placed, red prism aligned, gold next — the
    // telescope puzzle mid-solve.
    state.scene = 'observatory';
    state.flags.mothCaught = true;
    state.flags.flowerWatered = true;
    state.flags.elixirGiven = true;
    state.flags.keyTaken = true;
    state.flags.chartTaken = true;
    state.flags.cabinetOpen = true;
    state.flags.lensTaken = true;
    state.flags.lensPlaced = true;
    state.flags.prismRed = true;
    state.inventory = ['lantern', 'moonmothJar', 'silverKey', 'starChart'];
    state.player.x = 420;
    state.player.targetX = 420;
    state.thought = 'Red… clicks into place. The chart says gold is next.';
    state.thoughtMsLeft = 999999;
    state.puzzlesSolved = 4;
  } else if (shot === 4) {
    // Ending: moonlight returned, journal open with every objective done.
    state.scene = 'observatory';
    state.flags.mothCaught = true;
    state.flags.flowerWatered = true;
    state.flags.elixirGiven = true;
    state.flags.cabinetOpen = true;
    state.flags.lensPlaced = true;
    state.flags.prismRed = true;
    state.flags.prismGold = true;
    state.flags.prismBlue = true;
    state.flags.prismsDone = true;
    state.flags.moonReturned = true;
    state.ended = true;
    state.inventory = ['lantern', 'silverKey', 'starChart'];
    state.player.x = 240;
    state.player.targetX = 240;
    state.journalOpen = false;
    state.puzzlesSolved = 7;
  }
}
