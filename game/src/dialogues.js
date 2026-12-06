// All spoken lines. Both NPCs remember what Bramble did: Mama Luna's
// greeting changes once she is awake and again once the elixir is given,
// and Pip's hints track whether the flower has been watered yet.

import { addItem, removeItem, setFlag, flag } from './state.js';

export function lunaLines(state) {
  const f = state.flags;
  if (f.elixirGiven) {
    return [
      { speaker: 'Mama Luna', text: 'Ahh… the elixir hums like a lullaby. My wings remember the sky now.' },
      { speaker: 'Mama Luna', text: 'Take the silver key and the star chart. The telescope upstairs waits — and so does the moon.' },
      { speaker: 'Bramble', text: 'Red, gold, blue. I will not forget the order.' },
    ];
  }
  if (f.metLuna) {
    return [
      { speaker: 'Mama Luna', text: 'Still here, little keeper? The moonflower in the garden is thirsty. Dew, petal, then me.' },
      { speaker: 'Mama Luna', text: 'Brew the petal in dew and bring it to me. My old wings need waking.' },
    ];
  }
  setFlag(state, 'metLuna');
  return [
    { speaker: 'Mama Luna', text: 'Mmm… five hundred years old and still sleepy. Who tiptoes in my greenhouse?' },
    { speaker: 'Bramble', text: 'It is me, Mama Luna. The moon lent us its light — and dawn is coming. I must give it back.' },
    { speaker: 'Mama Luna', text: 'Then wake me properly, child. A moonpetal, steeped in rain-barrel dew. Bring the elixir and I will help you.' },
    { speaker: 'Bramble', text: 'Dew from the barrel, a petal from the garden. I can do that.' },
  ];
}

export function pipLines(state) {
  const f = state.flags;
  if (!f.talkedPip) {
    setFlag(state, 'talkedPip');
    return [
      { speaker: 'Pip', text: 'Bzzzt! A keeper! I am Pip, fastest light in the garden. You look lost, friend.' },
      { speaker: 'Pip', text: 'The moonflower drinks dew from the greenhouse barrel. Water it, and it will open like a tiny moon.' },
      { speaker: 'Bramble', text: 'And the brass lens in the shed? It glints at me.' },
      { speaker: 'Pip', text: 'That is for later, when the cabinet upstairs is open. One puzzle at a time, keeper!' },
    ];
  }
  if (f.flowerWatered) {
    return [
      { speaker: 'Pip', text: 'Look at it bloom! Take the petal, steep it in dew, and wake old Mama Luna. You are nearly there.' },
    ];
  }
  return [
    { speaker: 'Pip', text: 'The moonflower is still thirsty. Barrel dew, garden flower — you know the way.' },
  ];
}

export function elixirGivenLines(state) {
  removeItem(state, 'moonElixir');
  setFlag(state, 'elixirGiven');
  addItem(state, 'silverKey');
  addItem(state, 'starChart');
  setFlag(state, 'keyTaken');
  setFlag(state, 'chartTaken');
  return lunaLines(state);
}
