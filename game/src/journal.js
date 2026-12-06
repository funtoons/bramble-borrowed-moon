// Journal and objectives: the panel Bramble keeps, listing every goal
// with a checkmark when done, plus the story notes collected so far.
// Objectives are derived from state (state.js), never stored twice.

import { objectives } from './state.js';

export function journalEntries(state) {
  const f = state.flags;
  const entries = [
    'Night falls on the old greenhouse. The moon lent us its light long ago — tonight, before dawn, I must give it back.',
  ];
  if (f.metLuna) entries.push('Mama Luna sleeps on her perch. She wants a Moonpetal Elixir: petal steeped in dew.');
  if (f.mothCaught) entries.push('A moonmoth glows in my jar. Its light is the moon’s own, borrowed twice over.');
  if (f.flowerWatered) entries.push('The moonflower bloomed, pale gold and humming. Its petal is the key to waking Mama Luna.');
  if (f.elixirGiven) entries.push('Mama Luna is awake! She gave me the silver key and the star chart: prisms red, gold, blue.');
  if (f.cabinetOpen) entries.push('The telescope cabinet is open. The brass lens fits the great telescope.');
  if (f.prismsDone) entries.push('The prisms sing in order. The moonbeam is ready — all it needs now is the jar of moonlight.');
  if (f.moonReturned) entries.push('The moonlight is home. The moon is whole again, and dawn can come.');
  return entries;
}

export function journalLines(state) {
  return {
    objectives: objectives(state),
    entries: journalEntries(state),
  };
}
