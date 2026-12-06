// Save and continue: the whole state object goes to localStorage as
// JSON. Loading restores flags, inventory and scene; runtime-only fields
// (dialogue, hover, pending walk) are reset so a loaded game never
// resumes mid-animation.

import { newGameState } from './state.js';

const SAVE_KEY = 'bramble-borrowed-moon-save-v1';

export function saveGame(state) {
  try {
    const snapshot = {
      scene: state.scene,
      ended: state.ended,
      player: { x: state.player.x, y: state.player.y, targetX: state.player.targetX, facing: state.player.facing },
      inventory: state.inventory,
      flags: state.flags,
      puzzlesSolved: state.puzzlesSolved,
      moves: state.moves,
    };
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(snapshot));
    return true;
  } catch (e) {
    return false;
  }
}

export function loadGame() {
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object' || !Array.isArray(data.inventory)) return null;
    const state = newGameState();
    state.scene = data.scene || 'greenhouse';
    state.ended = !!data.ended;
    state.inventory = data.inventory;
    state.flags = { ...state.flags, ...(data.flags || {}) };
    state.puzzlesSolved = data.puzzlesSolved || 0;
    state.moves = data.moves || 0;
    if (data.player) {
      state.player.x = data.player.x ?? 640;
      state.player.targetX = data.player.targetX ?? state.player.x;
      state.player.facing = data.player.facing ?? 1;
    }
    state.started = true;
    return state;
  } catch (e) {
    return null;
  }
}

export function hasSave() {
  try {
    return !!window.localStorage.getItem(SAVE_KEY);
  } catch (e) {
    return false;
  }
}

export function clearSave() {
  try {
    window.localStorage.removeItem(SAVE_KEY);
  } catch (e) { /* storage unavailable */ }
}
