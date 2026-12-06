// Bramble & the Borrowed Moon — shared constants and the colour palette.
// Every scene, hotspot and item id used anywhere else in the game lives here
// so the rest of the code can name things instead of repeating literals.

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const FLOOR_Y = 560;
export const INVENTORY_Y = 648;
export const DIALOGUE_Y = 470;

export const PALETTE = {
  nightSky: '#1b2340',
  deepSky: '#0e1428',
  moonGold: '#f7e6a2',
  moonPale: '#fdf6d8',
  glassTeal: '#7fc8bc',
  leafGreen: '#4d7a52',
  leafDark: '#2c4a33',
  woodBrown: '#6b4a2f',
  woodDark: '#4a3220',
  cloakGreen: '#3f7d5a',
  cloakDark: '#2a5540',
  brass: '#c9a227',
  petalPink: '#e8a7c3',
  ink: '#221d2e',
  parchment: '#f3e7c8',
  panelDark: 'rgba(14, 20, 40, 0.88)',
};

// Deterministic seeded random: the same seed always draws the same stars,
// fireflies and dust, so two runs of the game render byte-identical frames.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function nextRandom() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const SCENES = ['greenhouse', 'garden', 'observatory'];
export const SCENE_TITLES = {
  greenhouse: 'The Old Greenhouse',
  garden: 'The Moon Garden',
  observatory: 'The Attic Observatory',
};

export const ITEM_DEFS = {
  lantern: { name: 'Lantern', blurb: 'Warm light for dark corners.' },
  emptyJar: { name: 'Empty Jar', blurb: 'Glass jar, waiting for moonlight.' },
  moonmothJar: { name: 'Jar of Moonlight', blurb: 'A moonmoth glows inside.' },
  dewVial: { name: 'Dew Vial', blurb: 'Cool rain-barrel dew.' },
  moonpetal: { name: 'Moonpetal', blurb: 'A petal that hums at night.' },
  moonElixir: { name: 'Moonpetal Elixir', blurb: 'Petal steeped in dew. It smells of dawn.' },
  silverKey: { name: 'Silver Key', blurb: 'Cold, star-shaped, old.' },
  starChart: { name: 'Star Chart', blurb: 'Prism order: red, gold, blue.' },
  brassLens: { name: 'Brass Lens', blurb: 'A lens that catches moonbeams.' },
};

export const COMBINES = [
  { a: 'moonpetal', b: 'dewVial', result: 'moonElixir', text: 'You steep the petal in dew. It glows softly.' },
];
