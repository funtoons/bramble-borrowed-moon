// The ending: when the moonlight is poured home, the moon grows whole,
// the beam flares, and dawn breaks over the garden in a short sequence
// drawn over the scene. Restarting starts a fresh night.

import { PALETTE } from './config.js';
import { drawMoon, softGlow, roundRect } from './art.js';
import { sfxWin } from './audio.js';

let winPlayed = false;

export function endingOverlay(ctx, state, timeMs) {
  if (!state.ended) return;
  if (!winPlayed) {
    winPlayed = true;
    sfxWin();
  }
  // Dawn wash rising over the scene
  const dawn = ctx.createLinearGradient(0, 0, 0, 720);
  dawn.addColorStop(0, 'rgba(247, 190, 120, 0.25)');
  dawn.addColorStop(1, 'rgba(247, 230, 162, 0.12)');
  ctx.fillStyle = dawn;
  ctx.fillRect(0, 0, 1280, 720);
  // The moon, whole again
  drawMoon(ctx, 640, 200, 74, timeMs, true);
  softGlow(ctx, 640, 200, 200, 'rgba(247, 230, 162, 0.45)');
  // Ending card
  ctx.fillStyle = PALETTE.panelDark;
  roundRect(ctx, 340, 420, 600, 150, 14);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = PALETTE.moonGold;
  ctx.font = 'bold 30px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The Moonlight Is Home', 640, 468);
  ctx.fillStyle = '#f3e7c8';
  ctx.font = '17px Georgia, serif';
  ctx.fillText('The moon is whole again. Dawn breaks over the garden,', 640, 500);
  ctx.fillText('and Bramble the moth keeper has kept her promise.', 640, 526);
  ctx.fillStyle = PALETTE.moonPale;
  ctx.font = 'italic 15px Georgia, serif';
  ctx.fillText('Click anywhere to play again', 640, 554);
  ctx.textAlign = 'left';
}

export function resetWinSound() {
  winPlayed = false;
}
