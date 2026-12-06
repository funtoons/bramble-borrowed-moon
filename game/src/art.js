// Painting helpers: every background in the game is drawn with these
// canvas primitives — gradients, soft glows, silhouettes and foliage.
// No image files are loaded anywhere; the art is code.

import { mulberry32, PALETTE } from './config.js';

export function skyGradient(ctx, w, h, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function drawStars(ctx, seed, count, w, h, maxY) {
  const rand = mulberry32(seed);
  for (let i = 0; i < count; i++) {
    const x = rand() * w;
    const y = rand() * maxY;
    const r = 0.6 + rand() * 1.6;
    const tw = 0.5 + rand() * 0.5;
    ctx.globalAlpha = tw;
    ctx.fillStyle = '#fdf6d8';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function drawMoon(ctx, x, y, r, timeMs, whole = false) {
  const glow = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 3.2);
  glow.addColorStop(0, 'rgba(247, 230, 162, 0.55)');
  glow.addColorStop(1, 'rgba(247, 230, 162, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - r * 3.2, y - r * 3.2, r * 6.4, r * 6.4);
  ctx.fillStyle = PALETTE.moonPale;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(200, 180, 120, 0.5)';
  const craters = [[-0.3, -0.2, 0.16], [0.25, 0.15, 0.12], [0.05, 0.35, 0.09]];
  for (const [dx, dy, cr] of craters) {
    ctx.beginPath();
    ctx.arc(x + dx * r, y + dy * r, cr * r, 0, Math.PI * 2);
    ctx.fill();
  }
  // The moon is "borrowed": a small bite is missing from its lower edge
  // until the light is returned.
  if (!whole) {
    ctx.fillStyle = PALETTE.nightSky;
    ctx.beginPath();
    ctx.arc(x + r * 0.62, y + r * 0.55, r * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }
  void timeMs;
}

export function drawHill(ctx, w, baseY, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(0, baseY + 40);
  ctx.bezierCurveTo(w * 0.25, baseY - 60, w * 0.6, baseY - 30, w, baseY + 10);
  ctx.lineTo(w, 720);
  ctx.lineTo(0, 720);
  ctx.closePath();
  ctx.fill();
}

export function drawTree(ctx, x, baseY, scale, colour) {
  ctx.strokeStyle = colour;
  ctx.fillStyle = colour;
  ctx.lineWidth = 6 * scale;
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.lineTo(x + 4 * scale, baseY - 90 * scale);
  ctx.lineTo(x - 10 * scale, baseY - 130 * scale);
  ctx.lineTo(x + 12 * scale, baseY - 150 * scale);
  ctx.lineTo(x, baseY - 190 * scale);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, baseY - 190 * scale, 34 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x - 26 * scale, baseY - 160 * scale, 24 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 28 * scale, baseY - 165 * scale, 26 * scale, 0, Math.PI * 2);
  ctx.fill();
}

export function drawGrassTuft(ctx, x, y, colour) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2;
  for (const dx of [-8, -3, 2, 7]) {
    ctx.beginPath();
    ctx.moveTo(x + dx, y);
    ctx.quadraticCurveTo(x + dx + 3, y - 12, x + dx + 6, y - 18);
    ctx.stroke();
  }
}

export function drawFlower(ctx, x, y, petalColour, open) {
  ctx.strokeStyle = PALETTE.leafDark;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x - 4, y - 22, x, y - 40);
  ctx.stroke();
  const petals = open ? 6 : 3;
  ctx.fillStyle = petalColour;
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2;
    const px = x + Math.cos(a) * (open ? 11 : 6);
    const py = y - 44 + Math.sin(a) * (open ? 11 : 6);
    ctx.beginPath();
    ctx.ellipse(px, py, open ? 8 : 5, open ? 5 : 8, a, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = PALETTE.moonGold;
  ctx.beginPath();
  ctx.arc(x, y - 44, 5, 0, Math.PI * 2);
  ctx.fill();
}

export function softGlow(ctx, x, y, radius, colour) {
  const g = ctx.createRadialGradient(x, y, 1, x, y, radius);
  g.addColorStop(0, colour);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
