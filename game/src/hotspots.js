// Hotspots: every clickable thing in every scene. Each hotspot has a
// shape (circle or rect), a verb for the cursor, a label, and a handler
// id that puzzles.js resolves. Hotspots can hide when their story beat
// is done, and exits move Bramble between scenes.

export function hotspotsForScene(scene, state) {
  const f = state.flags;
  const common = [];
  if (scene === 'greenhouse') {
    return [
      { id: 'mamaLuna', kind: 'circle', x: 1060, y: 480, r: 90, verb: 'Talk', label: 'Mama Luna, the old moth', action: 'talkLuna' },
      { id: 'moonmoth', kind: 'circle', x: 760, y: 210, r: 46, verb: 'Catch', label: 'A fluttering moonmoth', action: 'catchMoth', hidden: f.mothCaught },
      { id: 'barrel', kind: 'circle', x: 190, y: 500, r: 60, verb: 'Take', label: 'Rain barrel — cool dew', action: 'takeDew', hidden: f.dewTaken },
      { id: 'plants', kind: 'rect', x: 120, y: 440, w: 900, h: 120, verb: 'Look', label: 'Sleeping potted plants', action: 'lookPlants' },
      { id: 'toGarden', kind: 'rect', x: 1160, y: 290, w: 90, h: 280, verb: 'Go', label: 'Door to the Moon Garden', action: 'exitGarden' },
      { id: 'toObservatory', kind: 'rect', x: 40, y: 420, w: 110, h: 150, verb: 'Go', label: 'Stairs to the Observatory', action: 'exitObservatory' },
      ...common,
    ];
  }
  if (scene === 'garden') {
    return [
      { id: 'pip', kind: 'circle', x: 700, y: 380, r: 50, verb: 'Talk', label: 'Pip the firefly', action: 'talkPip' },
      { id: 'moonflower', kind: 'circle', x: 380, y: 560, r: 110, verb: f.flowerWatered ? 'Take' : 'Water', label: f.flowerWatered ? 'The blooming moonflower' : 'A thirsty moonflower', action: 'moonflower' },
      { id: 'shed', kind: 'rect', x: 920, y: 300, w: 240, h: 260, verb: 'Look', label: 'Garden shed', action: 'lookShed' },
      { id: 'shedLens', kind: 'circle', x: 950, y: 420, r: 26, verb: 'Take', label: 'Something brass glints', action: 'takeShedLens', hidden: f.lensTaken || !f.cabinetOpen },
      { id: 'toGreenhouse', kind: 'rect', x: 50, y: 320, w: 110, h: 250, verb: 'Go', label: 'Back to the Greenhouse', action: 'exitGreenhouse' },
      { id: 'toObservatory', kind: 'rect', x: 1170, y: 460, w: 110, h: 110, verb: 'Go', label: 'Hill path to the Observatory', action: 'exitObservatory' },
      ...common,
    ];
  }
  // observatory
  return [
    { id: 'telescope', kind: 'circle', x: 640, y: 450, r: 110, verb: 'Look', label: 'The great brass telescope', action: 'lookTelescope' },
    { id: 'cabinet', kind: 'rect', x: 110, y: 290, w: 170, h: 240, verb: f.cabinetOpen ? 'Look' : 'Open', label: 'The old cabinet', action: 'cabinet' },
    { id: 'cabinetLens', kind: 'circle', x: 195, y: 360, r: 26, verb: 'Take', label: 'A brass lens', action: 'takeCabinetLens', hidden: !f.cabinetOpen || f.lensTaken },
    { id: 'prismRed', kind: 'circle', x: 520, y: 300, r: 34, verb: 'Turn', label: 'Red prism', action: 'prismRed', hidden: !f.lensPlaced },
    { id: 'prismGold', kind: 'circle', x: 640, y: 260, r: 34, verb: 'Turn', label: 'Gold prism', action: 'prismGold', hidden: !f.lensPlaced },
    { id: 'prismBlue', kind: 'circle', x: 760, y: 300, r: 34, verb: 'Turn', label: 'Blue prism', action: 'prismBlue', hidden: !f.lensPlaced },
    { id: 'moonbeam', kind: 'circle', x: 640, y: 240, r: 90, verb: 'Use', label: 'The moonbeam', action: 'moonbeam' },
    { id: 'chart', kind: 'rect', x: 1020, y: 290, w: 120, h: 140, verb: 'Read', label: 'Star chart on the wall', action: 'readChart', hidden: !f.chartTaken },
    { id: 'toGreenhouse', kind: 'rect', x: 10, y: 420, w: 120, h: 150, verb: 'Go', label: 'Stairs down to the Greenhouse', action: 'exitGreenhouse' },
    ...common,
  ];
}

export function hotspotAt(scene, state, x, y) {
  const list = hotspotsForScene(scene, state).filter((h) => !h.hidden);
  // Smallest shapes win so the moth beats the plants behind it.
  let best = null;
  let bestArea = Infinity;
  for (const h of list) {
    let inside = false;
    let area = 0;
    if (h.kind === 'circle') {
      const dx = x - h.x;
      const dy = y - h.y;
      inside = dx * dx + dy * dy <= h.r * h.r;
      area = h.r * h.r;
    } else {
      inside = x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h;
      area = h.w * h.h;
    }
    if (inside && area < bestArea) {
      best = h;
      bestArea = area;
    }
  }
  return best;
}

export function visibleHotspots(scene, state) {
  return hotspotsForScene(scene, state).filter((h) => !h.hidden);
}
