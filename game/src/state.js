// Game state: one plain object, every flag the story needs, plus the
// inventory, the current scene, and the walk/dialogue runtime fields.
// Nothing here touches the DOM; save.js persists it, render.js reads it.

import { ITEM_DEFS } from './config.js';

export function newGameState() {
  return {
    scene: 'greenhouse',
    started: false,
    ended: false,
    player: { x: 640, y: 560, targetX: 640, facing: 1, walking: false },
    inventory: ['lantern', 'emptyJar'],
    selectedItem: null,
    flags: {
      metLuna: false,
      mothCaught: false,
      dewTaken: false,
      flowerWatered: false,
      elixirGiven: false,
      keyTaken: false,
      chartTaken: false,
      cabinetOpen: false,
      lensTaken: false,
      lensPlaced: false,
      prismRed: false,
      prismGold: false,
      prismBlue: false,
      prismsDone: false,
      moonReturned: false,
      pipHinted: false,
      talkedPip: false,
    },
    dialogue: null, // { speaker, text, choices } or null
    thought: null, // short floating line above the player
    thoughtUntil: 0,
    journalOpen: false,
    hintText: null,
    hintUntil: 0,
    message: null, // transient centre-screen line
    messageUntil: 0,
    hover: null, // hotspot id under the mouse
    tabIndex: -1,
    moves: 0,
    puzzlesSolved: 0,
  };
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function addItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  const i = state.inventory.indexOf(id);
  if (i >= 0) state.inventory.splice(i, 1);
  if (state.selectedItem === id) state.selectedItem = null;
}

export function itemName(id) {
  return (ITEM_DEFS[id] && ITEM_DEFS[id].name) || id;
}

export function setFlag(state, key, value = true) {
  state.flags[key] = value;
}

export function flag(state, key) {
  return !!state.flags[key];
}

// Objectives shown in the journal panel, derived from flags so the list
// can never drift out of sync with the story.
export function objectives(state) {
  const f = state.flags;
  return [
    { text: 'Catch a moonmoth in the empty jar', done: f.mothCaught },
    { text: 'Water the moonflower with barrel dew', done: f.flowerWatered },
    { text: 'Brew the Moonpetal Elixir', done: hasItem(state, 'moonElixir') || f.elixirGiven },
    { text: 'Wake Mama Luna with the elixir', done: f.elixirGiven },
    { text: 'Open the telescope cabinet', done: f.cabinetOpen },
    { text: 'Align the prisms: red, gold, blue', done: f.prismsDone },
    { text: 'Return the moonlight before dawn', done: f.moonReturned },
  ];
}
