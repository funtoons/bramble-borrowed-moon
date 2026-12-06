// Characters, drawn as readable silhouettes with a few strong shapes:
// Bramble the moth keeper (green cloak, wide hat, lantern), Mama Luna the
// great old moth (dusty wings, sleepy eyes), and Pip the firefly guide.

import { PALETTE } from './config.js';
import { softGlow } from './art.js';

export function drawBramble(ctx, x, y, facing, walking, timeMs, scale = 1) {
  const bob = walking ? Math.sin(timeMs / 90) * 3 : Math.sin(timeMs / 600) * 1.5;
  const legSwing = walking ? Math.sin(timeMs / 90) * 6 : 0;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(facing * scale, scale);
  // Cloak
  ctx.fillStyle = PALETTE.cloakGreen;
  ctx.beginPath();
  ctx.moveTo(-16, 0);
  ctx.quadraticCurveTo(-20, -52, -8, -58);
  ctx.lineTo(8, -58);
  ctx.quadraticCurveTo(20, -52, 16, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.cloakDark;
  ctx.beginPath();
  ctx.moveTo(-16, 0);
  ctx.lineTo(16, 0);
  ctx.lineTo(12, -8);
  ctx.lineTo(-12, -8);
  ctx.closePath();
  ctx.fill();
  // Legs peeking out while walking
  ctx.fillStyle = '#3a2a1c';
  ctx.fillRect(-7 + legSwing * 0.4, -6, 5, 8);
  ctx.fillRect(2 - legSwing * 0.4, -6, 5, 8);
  // Head and wide hat
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(0, -66, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2f6b4a';
  ctx.beginPath();
  ctx.ellipse(0, -74, 24, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-9, -92, 18, 18);
  ctx.beginPath();
  ctx.ellipse(0, -74, 24, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // Eyes
  ctx.fillStyle = '#221d2e';
  ctx.beginPath();
  ctx.arc(4, -66, 1.8, 0, Math.PI * 2);
  ctx.fill();
  // Lantern in the front hand, warm glow
  softGlow(ctx, 22, -30, 26, 'rgba(247, 230, 162, 0.5)');
  ctx.strokeStyle = '#8a6d2f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(14, -44);
  ctx.lineTo(22, -34);
  ctx.stroke();
  ctx.fillStyle = '#3a2f1a';
  ctx.fillRect(17, -34, 10, 14);
  ctx.fillStyle = PALETTE.moonGold;
  ctx.fillRect(19, -31, 6, 8);
  ctx.restore();
}

export function drawMamaLuna(ctx, x, y, sleeping, timeMs) {
  const breathe = Math.sin(timeMs / 700) * 2;
  ctx.save();
  ctx.translate(x, y);
  // Dusty wings, folded while she sleeps
  ctx.fillStyle = '#b8a88a';
  ctx.beginPath();
  ctx.ellipse(-26, -30 + breathe, 26, 40, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#cbbd9c';
  ctx.beginPath();
  ctx.ellipse(26, -30 + breathe, 26, 40, 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a7a5c';
  ctx.beginPath();
  ctx.arc(-26, -38, 7, 0, Math.PI * 2);
  ctx.arc(26, -38, 7, 0, Math.PI * 2);
  ctx.fill();
  // Fuzzy body
  ctx.fillStyle = '#e6d9b8';
  ctx.beginPath();
  ctx.ellipse(0, -18, 16, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  // Head with long antennae
  ctx.fillStyle = '#d9c9a3';
  ctx.beginPath();
  ctx.arc(0, -52, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a7a5c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-6, -62);
  ctx.quadraticCurveTo(-18, -80, -26, -76);
  ctx.moveTo(6, -62);
  ctx.quadraticCurveTo(18, -80, 26, -76);
  ctx.stroke();
  if (sleeping) {
    ctx.strokeStyle = '#221d2e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-8, -54);
    ctx.quadraticCurveTo(-4, -51, 0, -54);
    ctx.moveTo(0, -54);
    ctx.quadraticCurveTo(4, -51, 8, -54);
    ctx.stroke();
    ctx.fillStyle = '#7fa8c9';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('z', 22, -72 + Math.sin(timeMs / 500) * 3);
    ctx.fillText('z', 32, -86);
  } else {
    ctx.fillStyle = '#221d2e';
    ctx.beginPath();
    ctx.arc(-5, -54, 2.6, 0, Math.PI * 2);
    ctx.arc(5, -54, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f7e6a2';
    ctx.beginPath();
    ctx.arc(-4, -55, 1, 0, Math.PI * 2);
    ctx.arc(6, -55, 1, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawPip(ctx, x, y, timeMs) {
  const hover = Math.sin(timeMs / 300) * 8;
  const wing = Math.sin(timeMs / 40) * 0.6;
  ctx.save();
  ctx.translate(x, y + hover);
  softGlow(ctx, 0, 0, 22, 'rgba(247, 230, 162, 0.55)');
  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.beginPath();
  ctx.ellipse(-7, -4, 8, 3, -0.5 - wing * 0.2, 0, Math.PI * 2);
  ctx.ellipse(7, -4, 8, 3, 0.5 + wing * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c2c1e';
  ctx.beginPath();
  ctx.ellipse(0, 0, 5, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.moonGold;
  ctx.beginPath();
  ctx.arc(0, 6, 3.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#221d2e';
  ctx.beginPath();
  ctx.arc(-2, -3, 1.2, 0, Math.PI * 2);
  ctx.arc(2, -3, 1.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawMoonmoth(ctx, x, y, timeMs) {
  const flutter = Math.sin(timeMs / 180) * 10;
  const wing = Math.sin(timeMs / 60) * 0.5;
  ctx.save();
  ctx.translate(x, y + flutter);
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.ellipse(-9, -2, 10, 6, -0.4 - wing * 0.15, 0, Math.PI * 2);
  ctx.ellipse(9, -2, 10, 6, 0.4 + wing * 0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.arc(-9, -3, 2.5, 0, Math.PI * 2);
  ctx.arc(9, -3, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a3226';
  ctx.beginPath();
  ctx.ellipse(0, 0, 3.5, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
