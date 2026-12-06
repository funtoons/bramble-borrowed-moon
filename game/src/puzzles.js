// Puzzle logic: every hotspot action resolves here. Each action checks
// the story state, changes flags and inventory, and returns the line
// Bramble thinks or says. Walking happens first (walk.js), so by the
// time this runs Bramble is already standing at the hotspot.

import { addItem, removeItem, hasItem, setFlag, flag, itemName } from './state.js';
import { COMBINES } from './config.js';
import { openDialogue } from './dialogue.js';
import { lunaLines, pipLines, elixirGivenLines } from './dialogues.js';
import { sfxPickup, sfxSolve, sfxWrong, sfxTalk } from './audio.js';

function say(state, text, ms = 2600) {
  state.thought = text;
  state.thoughtMsLeft = ms;
}

export function resolveAction(state, action, hotspot) {
  const f = state.flags;
  switch (action) {
    case 'talkLuna': {
      sfxTalk();
      if (hasItem(state, 'moonElixir')) {
        openDialogue(state, elixirGivenLines(state));
        state.puzzlesSolved += 1;
        sfxSolve();
      } else {
        openDialogue(state, lunaLines(state));
      }
      return;
    }
    case 'talkPip': {
      sfxTalk();
      openDialogue(state, pipLines(state));
      return;
    }
    case 'catchMoth': {
      if (!hasItem(state, 'emptyJar')) {
        say(state, 'I need something to catch it in — an empty jar, perhaps.');
        sfxWrong();
        return;
      }
      removeItem(state, 'emptyJar');
      addItem(state, 'moonmothJar');
      setFlag(state, 'mothCaught');
      state.puzzlesSolved += 1;
      sfxPickup();
      say(state, 'Got it! The moonmoth glows inside the jar like a tiny moon.');
      return;
    }
    case 'takeDew': {
      addItem(state, 'dewVial');
      setFlag(state, 'dewTaken');
      sfxPickup();
      say(state, 'Cool dew, scooped into a vial. The moonflower will love this.');
      return;
    }
    case 'lookPlants': {
      say(state, 'The potted plants sleep under glass. One day they will bloom too.');
      return;
    }
    case 'moonflower': {
      if (!f.flowerWatered) {
        if (!hasItem(state, 'dewVial')) {
          say(state, 'The moonflower droops, thirsty. I need dew from the rain barrel.');
          sfxWrong();
          return;
        }
        // The vial keeps enough dew to steep the petal later.
        setFlag(state, 'flowerWatered');
        state.puzzlesSolved += 1;
        sfxSolve();
        say(state, 'The flower drinks the dew… and blooms, pale gold and humming!');
        return;
      }
      if (hasItem(state, 'moonpetal')) {
        say(state, 'I already picked the moonpetal.');
        return;
      }
      if (f.elixirGiven) {
        say(state, 'The moonflower rests now, its work done.');
        return;
      }
      addItem(state, 'moonpetal');
      sfxPickup();
      say(state, 'A moonpetal, soft as moonlight. Steep it in dew to brew the elixir.');
      return;
    }
    case 'lookShed': {
      say(state, 'The garden shed. Something brass glints on the shelf inside.');
      return;
    }
    case 'takeShedLens': {
      addItem(state, 'brassLens');
      setFlag(state, 'lensTaken');
      sfxPickup();
      say(state, 'The brass lens! It belongs in the telescope upstairs.');
      return;
    }
    case 'takeCabinetLens': {
      addItem(state, 'brassLens');
      setFlag(state, 'lensTaken');
      sfxPickup();
      say(state, 'The brass lens! It belongs in the telescope.');
      return;
    }
    case 'cabinet': {
      if (f.cabinetOpen) {
        say(state, 'The cabinet stands open. The lens shelf is empty now.');
        return;
      }
      if (!hasItem(state, 'silverKey')) {
        say(state, 'Locked. The keyhole is shaped like a tiny star.');
        sfxWrong();
        return;
      }
      setFlag(state, 'cabinetOpen');
      state.puzzlesSolved += 1;
      sfxSolve();
      say(state, 'The silver key turns. Inside: a brass lens, wrapped in velvet.');
      return;
    }
    case 'lookTelescope': {
      if (!f.lensPlaced) {
        if (!hasItem(state, 'brassLens')) {
          say(state, 'The great telescope — but its lens is missing. The cabinet may hold one.');
          return;
        }
        removeItem(state, 'brassLens');
        setFlag(state, 'lensPlaced');
        state.puzzlesSolved += 1;
        sfxSolve();
        say(state, 'The brass lens clicks into place. Now the prisms — red, gold, blue.');
        return;
      }
      if (f.prismsDone) {
        say(state, 'The prisms hum in perfect order. The moonbeam is ready for its light.');
        return;
      }
      say(state, 'The prisms wait. The star chart says: red, then gold, then blue.');
      return;
    }
    case 'prismRed':
    case 'prismGold':
    case 'prismBlue': {
      const order = ['prismRed', 'prismGold', 'prismBlue'];
      const next = order.find((id) => !f[id]);
      if (action !== next) {
        // Wrong order resets the prisms — the chart is the clue.
        setFlag(state, 'prismRed', false);
        setFlag(state, 'prismGold', false);
        setFlag(state, 'prismBlue', false);
        sfxWrong();
        say(state, 'The prisms shiver and reset. The chart says red first, then gold, then blue.');
        return;
      }
      setFlag(state, action);
      sfxPickup();
      if (f.prismRed && f.prismGold && f.prismBlue) {
        setFlag(state, 'prismsDone');
        state.puzzlesSolved += 1;
        sfxSolve();
        say(state, 'Red… gold… blue! The prisms sing and the moonbeam burns bright!');
      } else {
        say(state, `The ${action.replace('prism', '').toLowerCase()} prism clicks into place.`);
      }
      return;
    }
    case 'moonbeam': {
      if (!f.prismsDone) {
        say(state, 'A pale moonbeam falls through the dome. It needs the prisms aligned first.');
        return;
      }
      if (!hasItem(state, 'moonmothJar')) {
        say(state, 'The beam is ready — but I need the jar of moonlight to pour into it.');
        return;
      }
      removeItem(state, 'moonmothJar');
      setFlag(state, 'moonReturned');
      state.ended = true;
      state.puzzlesSolved += 1;
      sfxSolve();
      say(state, 'The moonlight pours home. The moon is whole again.');
      return;
    }
    case 'readChart': {
      say(state, 'The star chart: three prisms, in order — RED, then GOLD, then BLUE.');
      return;
    }
    case 'exitGarden':
      changeScene(state, 'garden');
      return;
    case 'exitObservatory':
      changeScene(state, 'observatory');
      return;
    case 'exitGreenhouse':
      changeScene(state, 'greenhouse');
      return;
    default:
      say(state, 'Nothing happens.');
  }
}

export function changeScene(state, scene) {
  state.scene = scene;
  state.dialogue = null;
  state.selectedItem = null;
  state.hover = null;
  if (scene === 'greenhouse') {
    state.player.x = 1180;
    state.player.targetX = 1180;
  } else if (scene === 'garden') {
    state.player.x = 120;
    state.player.targetX = 120;
  } else {
    state.player.x = 120;
    state.player.targetX = 120;
  }
  state.player.y = 560;
  state.moves += 1;
}

// Using an inventory item on a hotspot (item-first play): returns true
// when the combination made sense, so the click is consumed.
export function useItemOnHotspot(state, itemId, hotspot) {
  if (itemId === 'dewVial' && hotspot.action === 'moonflower') {
    resolveAction(state, 'moonflower', hotspot);
    return true;
  }
  if (itemId === 'emptyJar' && hotspot.action === 'catchMoth') {
    resolveAction(state, 'catchMoth', hotspot);
    return true;
  }
  if (itemId === 'silverKey' && hotspot.action === 'cabinet') {
    resolveAction(state, 'cabinet', hotspot);
    return true;
  }
  if (itemId === 'brassLens' && hotspot.action === 'lookTelescope') {
    resolveAction(state, 'lookTelescope', hotspot);
    return true;
  }
  if (itemId === 'moonmothJar' && hotspot.action === 'moonbeam') {
    resolveAction(state, 'moonbeam', hotspot);
    return true;
  }
  if (itemId === 'moonElixir' && hotspot.action === 'talkLuna') {
    resolveAction(state, 'talkLuna', hotspot);
    return true;
  }
  if (itemId === 'moonpetal' && hotspot.action === 'talkLuna') {
    say(state, 'Mama Luna needs the petal brewed first — steep it in dew.');
    sfxWrong();
    return true;
  }
  return false;
}

export function combineItems(state, a, b) {
  const recipe = COMBINES.find(
    (r) => (r.a === a && r.b === b) || (r.a === b && r.b === a),
  );
  if (!recipe) return null;
  removeItem(state, recipe.a);
  removeItem(state, recipe.b);
  addItem(state, recipe.result);
  sfxSolve();
  say(state, recipe.text);
  return recipe.result;
}

export { itemName };
