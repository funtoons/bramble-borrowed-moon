// The Attic Observatory — a round tower room under the dome. The great
// brass telescope points at the borrowed moon, a cabinet holds the spare
// lens, and three prisms wait to be aligned. Exit: stairs down (left).

import { PALETTE } from '../config.js';
import { skyGradient, drawStars, drawMoon, softGlow, roundRect } from '../art.js';

const PRISM_POS = [
  { id: 'red', x: 520, y: 300, colour: '#d95f5f' },
  { id: 'gold', x: 640, y: 260, colour: '#e8c95f' },
  { id: 'blue', x: 760, y: 300, colour: '#5f8fd9' },
];

export function prismPositions() {
  return PRISM_POS;
}

export function paintObservatory(ctx, state, timeMs) {
  skyGradient(ctx, 1280, 720, '#0a0f22', '#1c2547');
  // Dome window: the moon framed in an arch
  ctx.fillStyle = '#0e1428';
  ctx.beginPath();
  ctx.moveTo(440, 420);
  ctx.lineTo(440, 200);
  ctx.quadraticCurveTo(640, 40, 840, 200);
  ctx.lineTo(840, 420);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3d5a4a';
  ctx.lineWidth = 8;
  ctx.stroke();
  drawStars(ctx, 41, 60, 1280, 720, 380);
  drawMoon(ctx, 640, 220, 66, timeMs, state.flags.moonReturned);
  // Moonbeam shaft through the dome (grows as prisms align)
  const aligned = (state.flags.prismRed ? 1 : 0) + (state.flags.prismGold ? 1 : 0) + (state.flags.prismBlue ? 1 : 0);
  const beamAlpha = state.flags.moonReturned ? 0.85 : 0.12 + aligned * 0.18;
  ctx.save();
  ctx.globalAlpha = beamAlpha;
  const beam = ctx.createLinearGradient(640, 180, 640, 560);
  beam.addColorStop(0, 'rgba(247, 230, 162, 0.9)');
  beam.addColorStop(1, 'rgba(247, 230, 162, 0.05)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(600, 180);
  ctx.lineTo(680, 180);
  ctx.lineTo(760, 560);
  ctx.lineTo(520, 560);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  if (state.flags.moonReturned) {
    softGlow(ctx, 640, 240, 160, 'rgba(247, 230, 162, 0.5)');
  }
  // Wooden floor and rug
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(0, 560, 1280, 160);
  ctx.fillStyle = '#5a3d24';
  for (let x = 0; x < 1280; x += 90) ctx.fillRect(x, 560, 3, 160);
  ctx.fillStyle = '#6b2f3a';
  ctx.beginPath();
  ctx.ellipse(640, 640, 260, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(640, 640, 230, 36, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Telescope on its brass mount
  ctx.fillStyle = '#2c2c22';
  ctx.fillRect(620, 500, 40, 60);
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.ellipse(640, 500, 60, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.translate(640, 470);
  ctx.rotate(-0.6);
  const tube = ctx.createLinearGradient(-140, 0, 140, 0);
  tube.addColorStop(0, '#8a6d2f');
  tube.addColorStop(0.5, '#c9a227');
  tube.addColorStop(1, '#8a6d2f');
  ctx.fillStyle = tube;
  roundRect(ctx, -150, -22, 300, 44, 20);
  ctx.fill();
  ctx.fillStyle = '#1b2340';
  ctx.beginPath();
  ctx.ellipse(150, 0, 12, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = state.flags.lensPlaced ? '#f7e6a2' : '#3a2f1a';
  ctx.beginPath();
  ctx.arc(-150, 0, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  if (state.flags.lensPlaced) softGlow(ctx, 510, 400, 40, 'rgba(247, 230, 162, 0.4)');
  // The three prisms on their stand
  ctx.fillStyle = '#3a2f1a';
  ctx.fillRect(480, 330, 320, 14);
  ctx.fillRect(630, 344, 20, 60);
  for (const p of PRISM_POS) {
    const lit = state.flags['prism' + p.id[0].toUpperCase() + p.id.slice(1)];
    softGlow(ctx, p.x, p.y, lit ? 46 : 22, lit ? p.colour : 'rgba(120,120,120,0.25)');
    ctx.fillStyle = p.colour;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y - 26);
    ctx.lineTo(p.x + 22, p.y + 16);
    ctx.lineTo(p.x - 22, p.y + 16);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath();
    ctx.moveTo(p.x, p.y - 26);
    ctx.lineTo(p.x + 10, p.y + 16);
    ctx.lineTo(p.x - 2, p.y + 16);
    ctx.closePath();
    ctx.fill();
  }
  // Cabinet on the left wall
  ctx.fillStyle = '#5a3d24';
  roundRect(ctx, 120, 300, 150, 220, 10);
  ctx.fill();
  ctx.strokeStyle = '#3a2f1a';
  ctx.lineWidth = 4;
  ctx.strokeRect(132, 312, 126, 96);
  ctx.strokeRect(132, 416, 126, 92);
  if (state.flags.cabinetOpen) {
    ctx.fillStyle = '#1b1420';
    ctx.fillRect(132, 312, 126, 96);
    if (!state.flags.lensTaken) {
      softGlow(ctx, 195, 360, 24, 'rgba(201, 162, 39, 0.7)');
      ctx.fillStyle = PALETTE.brass;
      ctx.beginPath();
      ctx.arc(195, 360, 10, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(252, 360, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  // Star chart pinned to the wall
  if (state.flags.chartTaken) {
    ctx.fillStyle = PALETTE.parchment;
    ctx.save();
    ctx.translate(1080, 360);
    ctx.rotate(0.04);
    ctx.fillRect(-50, -64, 100, 128);
    ctx.restore();
    ctx.fillStyle = '#221d2e';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillText('RED', 1052, 330);
    ctx.fillText('GOLD', 1048, 356);
    ctx.fillText('BLUE', 1050, 382);
    ctx.fillStyle = '#d95f5f';
    ctx.beginPath(); ctx.arc(1108, 326, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8c95f';
    ctx.beginPath(); ctx.arc(1108, 352, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5f8fd9';
    ctx.beginPath(); ctx.arc(1108, 378, 6, 0, Math.PI * 2); ctx.fill();
  }
  // Stairs down (left edge)
  ctx.fillStyle = PALETTE.woodDark;
  for (let s = 0; s < 4; s++) ctx.fillRect(20, 520 - s * 26, 90 - s * 12, 16);
  // Books and candles on the right
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = ['#6b2f3a', '#2f4a6b', '#4a6b2f', '#6b5a2f'][i];
    ctx.fillRect(1140 + i * 22, 520 - i * 4, 18, 40 + i * 4);
  }
  softGlow(ctx, 1120, 520, 30, 'rgba(247, 230, 162, 0.4)');
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(1116, 500, 8, 22);
  ctx.fillStyle = '#f7e6a2';
  ctx.beginPath();
  ctx.ellipse(1120, 494, 4, 7, 0, 0, Math.PI * 2);
  ctx.fill();
}
