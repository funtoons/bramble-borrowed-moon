// Main render loop: paint the current scene, the player, hotspot glows,
// particles, then every HUD layer. The loop is driven by
// requestAnimationFrame; in screenshot mode time is frozen so frames
// are deterministic.

import { VIEW_W, VIEW_H, PALETTE } from './config.js';
import { paintGreenhouse } from './scenes/scene-greenhouse.js';
import { paintGarden } from './scenes/scene-garden.js';
import { paintObservatory } from './scenes/scene-observatory.js';
import { drawBramble } from './characters.js';
import { drawFireflies, drawMoonbeamMotes } from './particles.js';
import { roundRect } from './art.js';
import { visibleHotspots } from './hotspots.js';
import { updateWalk } from './walk.js';
import { resolveAction } from './puzzles.js';
import { endingOverlay } from './endings.js';
import { journalLines } from './journal.js';
import {
  drawTopBar, drawObjectivesPanel, drawInventoryStrip, drawDialogueBox,
  drawThought, drawHintToast, drawHoverLabel,
} from './ui.js';
import { isMuted } from './audio.js';

const SCENE_PAINTERS = {
  greenhouse: paintGreenhouse,
  garden: paintGarden,
  observatory: paintObservatory,
};

function drawHotspotGlows(ctx, state, timeMs) {
  const pulse = 0.45 + 0.25 * Math.sin(timeMs / 350);
  for (const h of visibleHotspots(state.scene, state)) {
    const hovered = state.hover && state.hover.id === h.id;
    ctx.save();
    ctx.globalAlpha = hovered ? 0.95 : pulse;
    ctx.strokeStyle = hovered ? PALETTE.moonGold : 'rgba(247, 230, 162, 0.8)';
    ctx.lineWidth = hovered ? 3 : 2;
    ctx.setLineDash([8, 6]);
    if (h.kind === 'circle') {
      ctx.beginPath();
      ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      roundRect(ctx, h.x, h.y, h.w, h.h, 10);
      ctx.stroke();
    }
    ctx.restore();
  }
}

function drawTitleScreen(ctx, state, timeMs, hasSaveFlag) {
  paintGreenhouse(ctx, state, timeMs);
  ctx.fillStyle = 'rgba(10, 15, 34, 0.72)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = PALETTE.moonGold;
  ctx.font = 'bold 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Bramble & the', VIEW_W / 2, 190);
  ctx.fillText('Borrowed Moon', VIEW_W / 2, 254);
  ctx.fillStyle = '#f3e7c8';
  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillText('A point-and-click tale of a moth keeper, a borrowed light,', VIEW_W / 2, 310);
  ctx.fillText('and one last night before dawn.', VIEW_W / 2, 340);
  ctx.font = '16px Georgia, serif';
  ctx.fillStyle = '#b8c4d9';
  ctx.fillText('Click hotspots to walk and act • Tab cycles hotspots • H hint • J journal • M sound', VIEW_W / 2, 392);
  // Buttons
  const buttons = [];
  const startBtn = { id: 'start', x: 490, y: 430, w: 300, h: 56 };
  buttons.push(startBtn);
  if (hasSaveFlag) buttons.push({ id: 'continue', x: 490, y: 500, w: 300, h: 56 });
  for (const b of buttons) {
    ctx.fillStyle = 'rgba(247, 230, 162, 0.16)';
    roundRect(ctx, b.x, b.y, b.w, b.h, 10);
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = PALETTE.moonPale;
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText(b.id === 'start' ? 'Begin the Night' : 'Continue', b.x + b.w / 2, b.y + 36);
  }
  ctx.textAlign = 'left';
  ctx.fillStyle = '#8a94a8';
  ctx.font = '13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('An original game — art, music and story drawn and written for this night.', VIEW_W / 2, 620);
  ctx.textAlign = 'left';
  return buttons;
}

function drawJournalOverlay(ctx, state) {
  const data = journalLines(state);
  ctx.fillStyle = 'rgba(10, 15, 34, 0.78)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = PALETTE.parchment;
  roundRect(ctx, 240, 80, 800, 560, 14);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#221d2e';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText("Bramble's Journal", 280, 130);
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText('Objectives', 280, 170);
  ctx.font = '15px Georgia, serif';
  data.objectives.forEach((o, i) => {
    const y = 196 + i * 24;
    ctx.fillStyle = o.done ? '#2f6b4a' : '#6b5a44';
    ctx.fillText(o.done ? '✓' : '○', 280, y);
    ctx.fillStyle = '#221d2e';
    ctx.fillText(o.text, 306, y);
  });
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText('Notes', 280, 400);
  ctx.font = 'italic 15px Georgia, serif';
  let y = 426;
  for (const entry of data.entries) {
    const words = entry.split(' ');
    let line = '';
    for (const word of words) {
      const test = line ? line + ' ' + word : word;
      if (ctx.measureText(test).width > 720 && line) {
        ctx.fillStyle = '#3a3226';
        ctx.fillText('• ' + line, 280, y);
        y += 22;
        line = word;
      } else line = test;
    }
    if (line) {
      ctx.fillStyle = '#3a3226';
      ctx.fillText('• ' + line, 280, y);
      y += 22;
    }
    y += 6;
  }
  ctx.fillStyle = '#6b5a44';
  ctx.font = '13px Georgia, serif';
  ctx.fillText('Press J or click anywhere to close', 280, 616);
}

export function renderFrame(ctx, state, timeMs, mouse, hasSaveFlag) {
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  if (!state.started) {
    state.titleButtons = drawTitleScreen(ctx, state, timeMs, hasSaveFlag);
    return;
  }
  // Scene
  const painter = SCENE_PAINTERS[state.scene];
  painter(ctx, state, timeMs);
  drawFireflies(ctx, timeMs, state.scene);
  if (state.flags.moonReturned) drawMoonbeamMotes(ctx, timeMs);
  drawHotspotGlows(ctx, state, timeMs);
  // Player
  const p = state.player;
  drawBramble(ctx, p.x, p.y, p.facing, p.walking, timeMs);
  // HUD
  drawObjectivesPanel(ctx, state);
  drawTopBar(ctx, state, isMuted());
  drawInventoryStrip(ctx, state);
  drawThought(ctx, state, timeMs);
  drawHintToast(ctx, state);
  drawHoverLabel(ctx, state, mouse);
  state.dialogueBox = drawDialogueBox(ctx, state);
  if (state.journalOpen) drawJournalOverlay(ctx, state);
  if (state.ended) endingOverlay(ctx, state, timeMs);
}

export function stepGame(state, dtMs, timeMs) {
  if (!state.started || state.dialogue) return;
  const pending = updateWalk(state, dtMs);
  if (pending) resolveAction(state, pending.action, pending.hotspot);
  // Thought and hint expiry, counted down in real time.
  if (state.thought) {
    state.thoughtMsLeft = (state.thoughtMsLeft ?? 0) - dtMs;
    if (state.thoughtMsLeft <= 0) state.thought = null;
  }
  if (state.hintText) {
    state.hintMsLeft = (state.hintMsLeft ?? 0) - dtMs;
    if (state.hintMsLeft <= 0) state.hintText = null;
  }
  void timeMs;
}
