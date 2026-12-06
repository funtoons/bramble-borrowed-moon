// Input: mouse clicks and keyboard, translated into game actions.
// Clicking a hotspot walks Bramble there first; clicking an inventory
// item selects it; clicking a second item tries a combine; Tab cycles
// hotspots and Enter activates the hovered one.

import { hotspotAt, visibleHotspots } from './hotspots.js';
import { startWalk, cancelWalk } from './walk.js';
import { resolveAction, useItemOnHotspot, combineItems } from './puzzles.js';
import { advanceDialogue, chooseDialogue } from './dialogue.js';
import { showHint } from './hints.js';
import { saveGame, loadGame, hasSave } from './save.js';
import { toggleMute, sfxClick, sfxPickup, startMusic } from './audio.js';
import { inventorySlotAt, topButtonAt } from './ui.js';
import { newGameState } from './state.js';
import { resetWinSound } from './endings.js';

export function toGameCoords(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (clientX - rect.left) * (1280 / rect.width),
    y: (clientY - rect.top) * (720 / rect.height),
  };
}

export function handleMouseMove(state, x, y) {
  state.mouse = { x, y };
  if (!state.started || state.dialogue || state.journalOpen) {
    state.hover = null;
    return;
  }
  if (y >= 644 || y <= 44) {
    state.hover = null;
    return;
  }
  state.hover = hotspotAt(state.scene, state, x, y);
}

function clickHotspot(state, hotspot) {
  const p = state.player;
  const targetX = hotspot.kind === 'circle' ? hotspot.x : hotspot.x + hotspot.w / 2;
  const alreadyThere = Math.abs(p.x - targetX) < 24;
  if (state.selectedItem) {
    const used = useItemOnHotspot(state, state.selectedItem, hotspot);
    state.selectedItem = null;
    if (used) return;
  }
  if (hotspot.action.startsWith('exit')) {
    // Exits act at once — no long walk across the room.
    resolveAction(state, hotspot.action, hotspot);
    return;
  }
  if (alreadyThere) {
    resolveAction(state, hotspot.action, hotspot);
  } else {
    startWalk(state, targetX, hotspot.action, hotspot);
  }
}

export function handleClick(state, x, y, onStateChange) {
  if (!state.started) {
    // Title screen buttons
    for (const b of state.titleButtons || []) {
      if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
        sfxClick();
        startMusic();
        if (b.id === 'continue') {
          const loaded = loadGame();
          if (loaded) {
            Object.assign(state, loaded);
            state.started = true;
          }
        } else {
          state.started = true;
        }
        if (onStateChange) onStateChange();
        return;
      }
    }
    return;
  }
  if (state.ended) {
    // Ending card: any click starts a fresh night.
    const fresh = newGameState();
    fresh.started = true;
    Object.assign(state, fresh);
    resetWinSound();
    return;
  }
  if (state.journalOpen) {
    state.journalOpen = false;
    sfxClick();
    return;
  }
  // Dialogue open: choices first, otherwise advance.
  if (state.dialogue) {
    const box = state.dialogueBox;
    if (box && box.choiceRects) {
      for (let i = 0; i < box.choiceRects.length; i++) {
        const r = box.choiceRects[i];
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
          sfxClick();
          chooseDialogue(state, i);
          return;
        }
      }
    }
    sfxClick();
    advanceDialogue(state);
    return;
  }
  // Top bar buttons
  const top = topButtonAt(x, y);
  if (top) {
    sfxClick();
    if (top.id === 'journal') state.journalOpen = true;
    if (top.id === 'hint') showHint(state);
    if (top.id === 'sound') toggleMute();
    if (top.id === 'save') {
      saveGame(state);
      state.hintText = 'Progress saved. The night waits for you.';
      state.hintMsLeft = 3000;
    }
    return;
  }
  // Inventory strip
  if (y >= 644) {
    const slot = inventorySlotAt(x, y);
    if (slot >= 0) {
      const id = state.inventory[slot];
      if (!id) return;
      if (state.selectedItem && state.selectedItem !== id) {
        const made = combineItems(state, state.selectedItem, id);
        if (!made) {
          state.selectedItem = id;
          sfxClick();
        } else {
          sfxPickup();
        }
      } else if (state.selectedItem === id) {
        state.selectedItem = null;
        sfxClick();
      } else {
        state.selectedItem = id;
        sfxClick();
      }
    }
    return;
  }
  // Scene hotspot
  const hotspot = hotspotAt(state.scene, state, x, y);
  if (hotspot) {
    sfxClick();
    clickHotspot(state, hotspot);
    return;
  }
  // Empty floor: just walk there.
  cancelWalk(state);
  startWalk(state, x, null, null);
}

export function handleKey(state, key) {
  if (!state.started) {
    if (key === 'Enter' || key === ' ') {
      state.started = true;
      startMusic();
    }
    return;
  }
  if (key === 'Escape') {
    if (state.journalOpen) state.journalOpen = false;
    else if (state.dialogue) state.dialogue = null;
    else state.selectedItem = null;
    return;
  }
  if (key === 'm' || key === 'M') {
    toggleMute();
    return;
  }
  if (key === 'h' || key === 'H') {
    showHint(state);
    return;
  }
  if (key === 'j' || key === 'J') {
    state.journalOpen = !state.journalOpen;
    return;
  }
  if (state.dialogue) {
    if (key === 'Enter' || key === ' ') advanceDialogue(state);
    return;
  }
  if (key === 'Tab') {
    const list = visibleHotspots(state.scene, state);
    if (list.length === 0) return;
    state.tabIndex = (state.tabIndex + 1) % list.length;
    state.hover = list[state.tabIndex];
    return;
  }
  if (key === 'Enter' || key === ' ') {
    const target = state.hover || visibleHotspots(state.scene, state)[0];
    if (target) clickHotspot(state, target);
  }
}

export { hasSave };
