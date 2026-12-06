// The Old Greenhouse — Bramble's home. Glass roof under a borrowed moon,
// hanging lanterns, potted plants, the rain barrel, and Mama Luna asleep
// on her mossy perch. Exits: garden door (right), attic stairs (left).

import { PALETTE, mulberry32 } from '../config.js';
import { skyGradient, drawStars, drawMoon, drawGrassTuft, softGlow, roundRect } from '../art.js';
import { drawMamaLuna, drawMoonmoth } from '../characters.js';

export function paintGreenhouse(ctx, state, timeMs) {
  skyGradient(ctx, 1280, 720, PALETTE.deepSky, '#2a3358');
  drawStars(ctx, 11, 70, 1280, 720, 240);
  drawMoon(ctx, 1050, 110, 52, timeMs);
  // Distant hills through the glass
  ctx.fillStyle = '#232c4a';
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.quadraticCurveTo(320, 330, 640, 400);
  ctx.quadraticCurveTo(960, 460, 1280, 380);
  ctx.lineTo(1280, 720);
  ctx.lineTo(0, 720);
  ctx.closePath();
  ctx.fill();
  // Greenhouse frame: arched glass panels
  ctx.fillStyle = 'rgba(127, 200, 188, 0.10)';
  ctx.fillRect(40, 60, 1200, 520);
  ctx.strokeStyle = '#3d5a4a';
  ctx.lineWidth = 10;
  ctx.strokeRect(40, 60, 1200, 520);
  ctx.lineWidth = 5;
  for (let i = 1; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(40 + i * 200, 60);
    ctx.lineTo(40 + i * 200, 580);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(40, 240);
  ctx.lineTo(1240, 240);
  ctx.stroke();
  // Arched roof line
  ctx.beginPath();
  ctx.moveTo(40, 60);
  ctx.quadraticCurveTo(640, -40, 1240, 60);
  ctx.stroke();
  // Wooden floor
  ctx.fillStyle = PALETTE.woodBrown;
  ctx.fillRect(40, 560, 1200, 120);
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  for (let y = 580; y < 680; y += 24) ctx.fillRect(40, y, 1200, 3);
  ctx.fillStyle = PALETTE.woodDark;
  for (let x = 160; x < 1240; x += 140) ctx.fillRect(x, 560, 4, 120);
  // Potted plants along the back
  const rand = mulberry32(7);
  for (let i = 0; i < 7; i++) {
    const px = 120 + i * 150 + rand() * 30;
    ctx.fillStyle = '#a8542f';
    ctx.beginPath();
    ctx.moveTo(px - 26, 520);
    ctx.lineTo(px + 26, 520);
    ctx.lineTo(px + 18, 560);
    ctx.lineTo(px - 18, 560);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = PALETTE.leafGreen;
    ctx.lineWidth = 4;
    for (let l = -2; l <= 2; l++) {
      ctx.beginPath();
      ctx.moveTo(px, 520);
      ctx.quadraticCurveTo(px + l * 14, 480 - Math.abs(l) * 6, px + l * 22, 452 - Math.abs(l) * 8);
      ctx.stroke();
    }
  }
  // Rain barrel (left)
  ctx.fillStyle = '#5a3d24';
  ctx.beginPath();
  ctx.ellipse(190, 470, 46, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(144, 470, 92, 90);
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(144, 500, 92, 6);
  ctx.fillRect(144, 530, 92, 6);
  ctx.fillStyle = '#7fa8c9';
  ctx.beginPath();
  ctx.ellipse(190, 470, 38, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  softGlow(ctx, 190, 470, 30, 'rgba(127, 168, 201, 0.25)');
  // Hanging lanterns
  for (const lx of [420, 640, 860]) {
    ctx.strokeStyle = '#2c2c1e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(lx, 60);
    ctx.lineTo(lx, 150);
    ctx.stroke();
    softGlow(ctx, lx, 175, 60, 'rgba(247, 230, 162, 0.35)');
    ctx.fillStyle = '#3a2f1a';
    ctx.fillRect(lx - 12, 150, 24, 34);
    ctx.fillStyle = PALETTE.moonGold;
    ctx.fillRect(lx - 8, 156, 16, 22);
  }
  // Mama Luna's mossy perch (right)
  ctx.fillStyle = '#4a5a3a';
  ctx.beginPath();
  ctx.ellipse(1060, 540, 110, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5a6a42';
  ctx.beginPath();
  ctx.ellipse(1060, 528, 96, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  drawMamaLuna(ctx, 1060, 540, !state.flags.elixirGiven, timeMs);
  // The moonmoth flutters near the roof until caught
  if (!state.flags.mothCaught) {
    drawMoonmoth(ctx, 760 + Math.sin(timeMs / 900) * 26, 210, timeMs);
  }
  // Garden door (right edge) and attic stairs (left edge)
  ctx.fillStyle = '#2f4a34';
  roundRect(ctx, 1170, 300, 70, 260, 8);
  ctx.fill();
  ctx.fillStyle = 'rgba(247, 230, 162, 0.25)';
  ctx.fillRect(1182, 316, 46, 100);
  ctx.fillRect(1182, 428, 46, 100);
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(1180, 430, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.woodDark;
  for (let s = 0; s < 4; s++) {
    ctx.fillRect(48, 520 - s * 26, 90 - s * 12, 16);
  }
  // Grass tufts and fireflies
  for (let i = 0; i < 10; i++) drawGrassTuft(ctx, 90 + i * 120, 600, PALETTE.leafDark);
  const frand = mulberry32(21);
  for (let i = 0; i < 8; i++) {
    const fx = 100 + frand() * 1080;
    const fy = 300 + frand() * 220 + Math.sin(timeMs / 700 + i) * 10;
    softGlow(ctx, fx, fy, 8, 'rgba(247, 230, 162, 0.5)');
  }
}
