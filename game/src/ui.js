// HUD drawing: top bar with buttons, the inventory strip, the dialogue
// box, the objectives panel, thought bubbles and item icons. All layout
// is fixed to the 1280x720 stage so screenshots are identical every run.

import { PALETTE, VIEW_W, VIEW_H, ITEM_DEFS, SCENE_TITLES } from './config.js';
import { roundRect, softGlow } from './art.js';
import { objectives, itemName } from './state.js';
import { currentLine } from './dialogue.js';

export const TOP_BUTTONS = [
  { id: 'journal', label: 'Journal (J)', x: 880, y: 6, w: 108, h: 32 },
  { id: 'hint', label: 'Hint (H)', x: 996, y: 6, w: 92, h: 32 },
  { id: 'sound', label: 'Sound (M)', x: 1096, y: 6, w: 96, h: 32 },
  { id: 'save', label: 'Save', x: 1200, y: 6, w: 64, h: 32 },
];

export const SLOT_SIZE = 58;
export const SLOT_GAP = 8;
export const SLOT_X0 = 16;
export const SLOT_Y = 652;

export function inventorySlotRect(i) {
  return { x: SLOT_X0 + i * (SLOT_SIZE + SLOT_GAP), y: SLOT_Y, w: SLOT_SIZE, h: SLOT_SIZE };
}

export function inventorySlotAt(x, y) {
  for (let i = 0; i < 9; i++) {
    const r = inventorySlotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return i;
  }
  return -1;
}

export function topButtonAt(x, y) {
  return TOP_BUTTONS.find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) || null;
}

export function drawItemIcon(ctx, id, cx, cy, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  if (id === 'lantern') {
    ctx.fillStyle = '#3a2f1a';
    ctx.fillRect(-9, -12, 18, 24);
    ctx.fillStyle = PALETTE.moonGold;
    ctx.fillRect(-6, -8, 12, 16);
    ctx.strokeStyle = '#8a6d2f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -12, 6, Math.PI, 0);
    ctx.stroke();
  } else if (id === 'emptyJar') {
    ctx.strokeStyle = '#cfe8e2';
    ctx.lineWidth = 2;
    roundRect(ctx, -10, -14, 20, 28, 6);
    ctx.stroke();
    ctx.fillStyle = 'rgba(207, 232, 226, 0.25)';
    ctx.fill();
  } else if (id === 'moonmothJar') {
    ctx.strokeStyle = '#cfe8e2';
    ctx.lineWidth = 2;
    roundRect(ctx, -10, -14, 20, 28, 6);
    ctx.stroke();
    softGlow(ctx, 0, 0, 14, 'rgba(247, 230, 162, 0.8)');
    ctx.fillStyle = '#e8dcc0';
    ctx.beginPath();
    ctx.ellipse(-4, 0, 5, 3, -0.4, 0, Math.PI * 2);
    ctx.ellipse(4, 0, 5, 3, 0.4, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'dewVial') {
    ctx.fillStyle = '#7fa8c9';
    ctx.fillRect(-5, -12, 10, 26);
    ctx.fillStyle = '#cfe8e2';
    ctx.fillRect(-7, -16, 14, 5);
  } else if (id === 'moonpetal') {
    ctx.fillStyle = PALETTE.petalPink;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * 8, Math.sin(a) * 8, 7, 4, a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = PALETTE.moonGold;
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'moonElixir') {
    ctx.strokeStyle = '#cfe8e2';
    ctx.lineWidth = 2;
    roundRect(ctx, -9, -14, 18, 28, 6);
    ctx.stroke();
    ctx.fillStyle = '#e8a7c3';
    ctx.fillRect(-7, -4, 14, 16);
    softGlow(ctx, 0, 4, 12, 'rgba(232, 167, 195, 0.7)');
  } else if (id === 'silverKey') {
    ctx.strokeStyle = '#d9d9d9';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-6, -6, 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(12, 12);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(8, 8);
    ctx.lineTo(12, 4);
    ctx.moveTo(11, 11);
    ctx.lineTo(15, 7);
    ctx.stroke();
  } else if (id === 'starChart') {
    ctx.fillStyle = PALETTE.parchment;
    ctx.fillRect(-11, -14, 22, 28);
    ctx.fillStyle = '#d95f5f';
    ctx.beginPath(); ctx.arc(-4, -6, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8c95f';
    ctx.beginPath(); ctx.arc(4, 0, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5f8fd9';
    ctx.beginPath(); ctx.arc(-3, 7, 3, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'brassLens') {
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(247, 230, 162, 0.5)';
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawTopBar(ctx, state, muted) {
  ctx.fillStyle = 'rgba(10, 15, 34, 0.85)';
  ctx.fillRect(0, 0, VIEW_W, 44);
  ctx.fillStyle = PALETTE.moonGold;
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText('Bramble & the Borrowed Moon', 16, 28);
  ctx.fillStyle = '#b8c4d9';
  ctx.font = '15px Georgia, serif';
  ctx.fillText(SCENE_TITLES[state.scene] || '', 400, 28);
  for (const b of TOP_BUTTONS) {
    ctx.fillStyle = 'rgba(247, 230, 162, 0.12)';
    roundRect(ctx, b.x, b.y, b.w, b.h, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(247, 230, 162, 0.5)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#f3e7c8';
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'center';
    const label = b.id === 'sound' && muted ? 'Muted (M)' : b.label;
    ctx.fillText(label, b.x + b.w / 2, b.y + 21);
    ctx.textAlign = 'left';
  }
}

export function drawObjectivesPanel(ctx, state) {
  const list = objectives(state);
  const done = list.filter((o) => o.done).length;
  const x = 952;
  const y = 56;
  const w = 312;
  const h = 34 + list.length * 24 + 10;
  ctx.fillStyle = PALETTE.panelDark;
  roundRect(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.strokeStyle = 'rgba(247, 230, 162, 0.4)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = PALETTE.moonGold;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText(`Objectives  ${done}/${list.length}`, x + 14, y + 22);
  ctx.font = '13px Georgia, serif';
  list.forEach((o, i) => {
    const oy = y + 44 + i * 24;
    ctx.fillStyle = o.done ? '#7fc8bc' : '#f3e7c8';
    ctx.fillText(o.done ? '✓' : '○', x + 14, oy);
    ctx.fillStyle = o.done ? '#9ab8a8' : '#f3e7c8';
    ctx.fillText(o.text, x + 34, oy);
  });
}

export function drawInventoryStrip(ctx, state) {
  ctx.fillStyle = 'rgba(10, 15, 34, 0.9)';
  ctx.fillRect(0, 644, VIEW_W, 76);
  ctx.fillStyle = PALETTE.moonGold;
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('INVENTORY', SLOT_X0, 648);
  // Item slots
  for (let i = 0; i < 9; i++) {
    const r = inventorySlotRect(i);
    const id = state.inventory[i];
    const selected = id && state.selectedItem === id;
    ctx.fillStyle = selected ? 'rgba(247, 230, 162, 0.35)' : 'rgba(247, 230, 162, 0.08)';
    roundRect(ctx, r.x, r.y, r.w, r.h, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? PALETTE.moonGold : 'rgba(247, 230, 162, 0.35)';
    ctx.lineWidth = selected ? 2 : 1;
    ctx.stroke();
    if (id) drawItemIcon(ctx, id, r.x + r.w / 2, r.y + r.h / 2 + 2);
  }
  // Selected item blurb + hint about combining
  const sel = state.selectedItem;
  ctx.fillStyle = '#b8c4d9';
  ctx.font = '13px Georgia, serif';
  const blurb = sel ? `${itemName(sel)} — ${ITEM_DEFS[sel].blurb}  (click another item to combine, click a hotspot to use)` : 'Click an item to select it. Click two items to combine them.';
  ctx.fillText(blurb, 640, 688);
  // Puzzles solved counter
  ctx.fillStyle = PALETTE.moonGold;
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText(`Puzzles solved: ${state.puzzlesSolved} / 7`, 1120, 648);
}

export function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function drawDialogueBox(ctx, state) {
  const line = currentLine(state);
  if (!line) return null;
  const box = { x: 60, y: 56, w: 880, h: 140 };
  ctx.fillStyle = PALETTE.panelDark;
  roundRect(ctx, box.x, box.y, box.w, box.h, 12);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = PALETTE.moonGold;
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText(line.speaker, box.x + 24, box.y + 30);
  ctx.fillStyle = '#f3e7c8';
  ctx.font = '18px Georgia, serif';
  const wrapped = wrapText(ctx, line.text, box.w - 48);
  wrapped.forEach((l, i) => ctx.fillText(l, box.x + 24, box.y + 58 + i * 24));
  const choiceRects = [];
  if (line.choices && line.choices.length > 0) {
    line.choices.forEach((c, i) => {
      const cy = box.y + 58 + wrapped.length * 24 + 6 + i * 0;
      void cy;
      const rect = { x: box.x + 24 + i * 260, y: box.y + box.h - 42, w: 240, h: 30 };
      choiceRects.push(rect);
      ctx.fillStyle = 'rgba(247, 230, 162, 0.15)';
      roundRect(ctx, rect.x, rect.y, rect.w, rect.h, 6);
      ctx.fill();
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#f3e7c8';
      ctx.font = '14px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(c.text, rect.x + rect.w / 2, rect.y + 20);
      ctx.textAlign = 'left';
    });
  } else {
    ctx.fillStyle = '#b8c4d9';
    ctx.font = 'italic 13px Georgia, serif';
    ctx.fillText('Click to continue ▸', box.x + box.w - 150, box.y + box.h - 14);
  }
  return { box, choiceRects };
}

export function drawThought(ctx, state, timeMs) {
  if (!state.thought) return;
  const p = state.player;
  const x = Math.max(120, Math.min(1160, p.x));
  const y = p.y - 130;
  ctx.font = '15px Georgia, serif';
  const wrapped = wrapText(ctx, state.thought, 320);
  const w = Math.max(...wrapped.map((l) => ctx.measureText(l).width)) + 28;
  const h = wrapped.length * 20 + 18;
  ctx.fillStyle = 'rgba(243, 231, 200, 0.95)';
  roundRect(ctx, x - w / 2, y - h, w, h, 10);
  ctx.fill();
  ctx.fillStyle = '#221d2e';
  wrapped.forEach((l, i) => ctx.fillText(l, x - w / 2 + 14, y - h + 22 + i * 20));
  void timeMs;
}

export function drawHintToast(ctx, state) {
  if (!state.hintText) return;
  ctx.fillStyle = 'rgba(14, 20, 40, 0.92)';
  roundRect(ctx, 290, 96, 700, 56, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = PALETTE.moonGold;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('Hint — Pip whispers:', 310, 118);
  ctx.fillStyle = '#f3e7c8';
  ctx.font = '15px Georgia, serif';
  ctx.fillText(state.hintText, 310, 140);
}

export function drawHoverLabel(ctx, state, mouse) {
  if (!state.hover || !mouse) return;
  const text = `${state.hover.verb} — ${state.hover.label}`;
  ctx.font = '14px Georgia, serif';
  const w = ctx.measureText(text).width + 20;
  const x = Math.max(8, Math.min(VIEW_W - w - 8, mouse.x + 16));
  const y = Math.max(50, mouse.y - 30);
  ctx.fillStyle = 'rgba(14, 20, 40, 0.9)';
  roundRect(ctx, x, y, w, 26, 6);
  ctx.fill();
  ctx.fillStyle = PALETTE.moonGold;
  ctx.fillText(text, x + 10, y + 18);
}
