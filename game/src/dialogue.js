// Dialogue engine: a line is { speaker, text, choices? }. Opening a
// dialogue pauses walking; choosing a choice runs its effect and either
// advances to the next line or closes the box. The engine remembers
// nothing itself — memory lives in state.flags, read by dialogues.js.

export function openDialogue(state, lines) {
  if (!lines || lines.length === 0) return;
  state.dialogue = { lines, index: 0 };
}

export function currentLine(state) {
  if (!state.dialogue) return null;
  return state.dialogue.lines[state.dialogue.index] || null;
}

export function advanceDialogue(state) {
  if (!state.dialogue) return;
  const line = currentLine(state);
  if (line && line.choices && line.choices.length > 0) return; // must pick
  state.dialogue.index += 1;
  if (state.dialogue.index >= state.dialogue.lines.length) {
    state.dialogue = null;
  }
}

export function chooseDialogue(state, choiceIndex) {
  if (!state.dialogue) return;
  const line = currentLine(state);
  if (!line || !line.choices) return;
  const choice = line.choices[choiceIndex];
  if (!choice) return;
  if (choice.effect) choice.effect(state);
  if (choice.goto != null) {
    state.dialogue.index = choice.goto;
  } else {
    state.dialogue.index += 1;
    if (state.dialogue.index >= state.dialogue.lines.length) state.dialogue = null;
  }
}

export function closeDialogue(state) {
  state.dialogue = null;
}
