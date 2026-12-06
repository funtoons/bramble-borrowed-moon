// Particles: fireflies, moth dust and the moonbeam motes that drift up
// when the light is returned. Seeded and time-driven, so a screenshot
// taken at a fixed time always shows the same drift.

import { mulberry32 } from './config.js';
import { softGlow } from './art.js';

const FIREFLIES = [];
{
  const rand = mulberry32(99);
  for (let i = 0; i < 16; i++) {
    FIREFLIES.push({
      baseX: 90 + rand() * 1100,
      baseY: 280 + rand() * 260,
      phase: rand() * Math.PI * 2,
      speed: 0.4 + rand() * 0.8,
    });
  }
}

export function drawFireflies(ctx, timeMs, scene) {
  if (scene === 'observatory') return;
  for (const f of FIREFLIES) {
    const x = f.baseX + Math.sin(timeMs / 1000 * f.speed + f.phase) * 26;
    const y = f.baseY + Math.cos(timeMs / 900 * f.speed + f.phase) * 14;
    const glow = 0.35 + 0.3 * Math.sin(timeMs / 300 + f.phase);
    softGlow(ctx, x, y, 10, `rgba(247, 230, 162, ${glow.toFixed(2)})`);
  }
}

export function drawMoonbeamMotes(ctx, timeMs) {
  const rand = mulberry32(7);
  for (let i = 0; i < 24; i++) {
    const x = 560 + rand() * 160;
    const cycle = ((timeMs / 2400 + rand()) % 1);
    const y = 560 - cycle * 380;
    const alpha = (1 - cycle) * 0.8;
    softGlow(ctx, x, y, 7, `rgba(253, 246, 216, ${alpha.toFixed(2)})`);
  }
}
