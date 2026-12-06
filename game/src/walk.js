// Walking: Bramble strolls to a clicked floor point, then the queued
// action runs. Clicking a hotspot walks there first — the game never
// teleports the answer, it walks to it.

import { FLOOR_Y } from './config.js';
import { sfxStep } from './audio.js';

const WALK_SPEED = 260; // pixels per second

export function startWalk(state, x, action, hotspot) {
  const p = state.player;
  const clamped = Math.max(70, Math.min(1210, x));
  p.targetX = clamped;
  p.facing = clamped >= p.x ? 1 : -1;
  p.walking = true;
  state.pendingAction = { action, hotspot };
}

export function updateWalk(state, dtMs) {
  const p = state.player;
  if (!p.walking) return;
  const dt = dtMs / 1000;
  const dx = p.targetX - p.x;
  const step = WALK_SPEED * dt;
  if (Math.abs(dx) <= step) {
    p.x = p.targetX;
    p.walking = false;
    if (state.pendingAction) {
      const pending = state.pendingAction;
      state.pendingAction = null;
      return pending;
    }
    return null;
  }
  p.x += Math.sign(dx) * step;
  p.y = FLOOR_Y;
  if (Math.floor(p.x / 34) !== Math.floor((p.x - Math.sign(dx) * step) / 34)) sfxStep();
  return null;
}

export function cancelWalk(state) {
  state.player.walking = false;
  state.pendingAction = null;
}
