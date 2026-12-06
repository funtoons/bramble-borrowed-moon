// Hint system: one contextual hint at a time, following the story's
// next unsolved beat. The hint button (and H key) never spoils more
// than the very next step.

export function nextHint(state) {
  const f = state.flags;
  const inv = state.inventory;
  if (!f.mothCaught) {
    return 'A moonmoth flutters near the greenhouse roof. Catch it with the empty jar in your inventory.';
  }
  if (!f.dewTaken) {
    return 'The rain barrel by the greenhouse wall holds cool dew. Click it to fill a vial.';
  }
  if (!f.flowerWatered) {
    return 'Take the dew to the Moon Garden and water the thirsty moonflower.';
  }
  if (!inv.includes('moonpetal') && !inv.includes('moonElixir') && !f.elixirGiven) {
    return 'Pick the blooming moonpetal in the garden, then steep it in dew — click the petal, then the vial.';
  }
  if (inv.includes('moonpetal') && inv.includes('dewVial')) {
    return 'Combine the moonpetal and the dew vial in your inventory: click one, then the other.';
  }
  if (!f.elixirGiven) {
    return 'Bring the Moonpetal Elixir to Mama Luna in the greenhouse. She has waited five hundred years.';
  }
  if (!f.cabinetOpen) {
    return 'The silver key opens the cabinet in the Attic Observatory. The stairs are in the greenhouse.';
  }
  if (!f.lensTaken) {
    return 'Take the brass lens from the open cabinet — or from the garden shed, where one also glints.';
  }
  if (!f.lensPlaced) {
    return 'Place the brass lens in the great telescope in the observatory.';
  }
  if (!f.prismsDone) {
    return 'Turn the prisms in the order on the star chart: red, then gold, then blue.';
  }
  if (!f.moonReturned) {
    return 'Pour the Jar of Moonlight into the moonbeam beneath the dome. Dawn is almost here.';
  }
  return 'The moonlight is home. Enjoy the dawn, keeper.';
}

export function showHint(state) {
  state.hintText = nextHint(state);
  state.hintMsLeft = 5200;
}
