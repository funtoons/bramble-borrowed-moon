// The Moon Garden — outside under the open sky. A stone path, the old
// moonflower bed, a garden shed, Pip the firefly, and the greenhouse door
// behind. Exits: greenhouse (left), observatory path (right, up the hill).

import { PALETTE, mulberry32 } from '../config.js';
import { skyGradient, drawStars, drawMoon, drawHill, drawTree, drawFlower, drawGrassTuft, softGlow, roundRect } from '../art.js';
import { drawPip } from '../characters.js';

export function paintGarden(ctx, state, timeMs) {
  skyGradient(ctx, 1280, 720, PALETTE.deepSky, '#31406b');
  drawStars(ctx, 23, 120, 1280, 720, 300);
  drawMoon(ctx, 240, 100, 58, timeMs);
  // Rolling hills and trees
  drawHill(ctx, 1280, 480, '#1d2c44');
  drawTree(ctx, 120, 500, 1.2, '#16223a');
  drawTree(ctx, 1150, 490, 1.0, '#16223a');
  drawHill(ctx, 1280, 560, '#24384f');
  ctx.fillStyle = '#2c4a33';
  ctx.fillRect(0, 560, 1280, 160);
  // Stone path
  ctx.fillStyle = '#8a8578';
  ctx.beginPath();
  ctx.moveTo(520, 720);
  ctx.lineTo(580, 560);
  ctx.lineTo(700, 560);
  ctx.lineTo(760, 720);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(545 + i * 8, 585 + i * 26, 190 - i * 16, 4);
  }
  // Moonflower bed (centre-left)
  ctx.fillStyle = '#3a2f22';
  ctx.beginPath();
  ctx.ellipse(380, 600, 150, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a3a28';
  ctx.beginPath();
  ctx.ellipse(380, 592, 150, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  const watered = state.flags.flowerWatered;
  const petalTaken = state.flags.elixirGiven || state.flags.flowerWatered && false;
  drawFlower(ctx, 330, 600, PALETTE.petalPink, watered);
  drawFlower(ctx, 380, 606, watered ? '#f7e6a2' : '#d9c9a3', watered);
  drawFlower(ctx, 430, 600, PALETTE.petalPink, watered);
  if (watered) {
    softGlow(ctx, 380, 556, 70, 'rgba(247, 230, 162, 0.4)');
    softGlow(ctx, 330, 556, 40, 'rgba(232, 167, 195, 0.35)');
    softGlow(ctx, 430, 556, 40, 'rgba(232, 167, 195, 0.35)');
  }
  // Garden shed (right) with a brass lens glinting on its shelf
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(920, 380, 220, 180);
  ctx.fillStyle = '#5a3d24';
  ctx.beginPath();
  ctx.moveTo(900, 380);
  ctx.lineTo(1030, 300);
  ctx.lineTo(1160, 380);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2f2113';
  roundRect(ctx, 1000, 450, 70, 110, 6);
  ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(1062, 505, 5, 0, Math.PI * 2);
  ctx.fill();
  if (!state.flags.lensTaken) {
    softGlow(ctx, 950, 420, 18, 'rgba(201, 162, 39, 0.6)');
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(950, 420, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  // Greenhouse door behind (left)
  ctx.fillStyle = '#2f4a34';
  roundRect(ctx, 60, 330, 90, 230, 8);
  ctx.fill();
  ctx.fillStyle = 'rgba(127, 200, 188, 0.3)';
  ctx.fillRect(74, 346, 62, 90);
  ctx.fillRect(74, 448, 62, 90);
  // Observatory hill path (far right)
  ctx.fillStyle = '#6b5a44';
  ctx.beginPath();
  ctx.moveTo(1180, 560);
  ctx.lineTo(1280, 560);
  ctx.lineTo(1280, 470);
  ctx.lineTo(1230, 470);
  ctx.closePath();
  ctx.fill();
  // Fireflies and grass
  const frand = mulberry32(31);
  for (let i = 0; i < 14; i++) {
    const fx = 80 + frand() * 1120;
    const fy = 320 + frand() * 240 + Math.sin(timeMs / 800 + i * 1.7) * 12;
    softGlow(ctx, fx, fy, 9, 'rgba(247, 230, 162, 0.55)');
  }
  for (let i = 0; i < 14; i++) drawGrassTuft(ctx, 60 + i * 90, 640 + (i % 3) * 22, '#3d6a45');
  drawPip(ctx, 700 + Math.sin(timeMs / 1100) * 40, 380, timeMs);
  void petalTaken;
}
