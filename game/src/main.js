// Bramble & the Borrowed Moon — boot and game loop.
// The stage is a fixed 1280x720 canvas, scaled by CSS to the window.
// In screenshot mode (?shot=1..4) time is frozen at SHOT_TIME_MS so the
// frame is identical on every run.

import { newGameState } from './state.js';
import { renderFrame, stepGame } from './render.js';
import { handleClick, handleMouseMove, handleKey, toGameCoords } from './input.js';
import { applyShot, shotFromUrl, SHOT_TIME_MS } from './shots.js';
import { hasSave } from './save.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const state = newGameState();
const shot = shotFromUrl();
const frozen = shot > 0;
if (frozen) applyShot(state, shot);

let lastTs = 0;
let mouse = null;

function frame(ts) {
  const timeMs = frozen ? SHOT_TIME_MS : ts;
  const dtMs = frozen ? 0 : Math.min(50, lastTs ? ts - lastTs : 16);
  lastTs = ts;
  if (!frozen) stepGame(state, dtMs, timeMs);
  renderFrame(ctx, state, timeMs, mouse, hasSave());
  requestAnimationFrame(frame);
}

canvas.addEventListener('mousemove', (e) => {
  const p = toGameCoords(canvas, e.clientX, e.clientY);
  mouse = p;
  handleMouseMove(state, p.x, p.y);
});

canvas.addEventListener('click', (e) => {
  const p = toGameCoords(canvas, e.clientX, e.clientY);
  handleClick(state, p.x, p.y);
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') e.preventDefault();
  handleKey(state, e.key);
});

// Exposed for automated play-testing: the harness can read the state
// and drive clicks without touching the DOM.
window.__bramble = {
  state,
  shot,
  click(x, y) { handleClick(state, x, y); },
  key(k) { handleKey(state, k); },
};

requestAnimationFrame(frame);
