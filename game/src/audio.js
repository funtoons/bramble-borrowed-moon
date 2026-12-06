// WebAudio music and effects, generated live — no audio files, no network.
// A soft pad loop under everything, a chime on pickups, a pluck on clicks,
// and a little arpeggio when a puzzle is solved. M toggles mute.

let audioCtx = null;
let padNodes = null;
let muted = false;
let musicTimer = null;

const PAD_NOTES = [220.0, 261.63, 329.63, 392.0];

function ensureCtx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

export function isMuted() {
  return muted;
}

export function toggleMute() {
  muted = !muted;
  if (padNodes) {
    padNodes.gain.gain.value = muted ? 0 : 0.05;
  }
  return muted;
}

export function startMusic() {
  const ctx = ensureCtx();
  if (!ctx || padNodes) return;
  const gain = ctx.createGain();
  gain.gain.value = muted ? 0 : 0.05;
  gain.connect(ctx.destination);
  const oscillators = PAD_NOTES.map((freq, i) => {
    const osc = ctx.createOscillator();
    osc.type = i % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.value = freq;
    osc.detune.value = (i - 1.5) * 4;
    osc.connect(gain);
    osc.start();
    return osc;
  });
  padNodes = { gain, oscillators };
  // A slow breathing swell so the pad never feels frozen.
  let step = 0;
  musicTimer = window.setInterval(() => {
    if (!padNodes || muted) return;
    step += 1;
    padNodes.oscillators[2].frequency.value = 329.63 + Math.sin(step * 0.35) * 1.5;
  }, 900);
}

export function stopMusic() {
  if (musicTimer) window.clearInterval(musicTimer);
  musicTimer = null;
  if (padNodes) {
    padNodes.oscillators.forEach((o) => { try { o.stop(); } catch (e) { /* already stopped */ } });
    padNodes = null;
  }
}

function blip(freq, dur, type, vol, when = 0) {
  const ctx = ensureCtx();
  if (!ctx || muted) return;
  const t = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(vol, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export function sfxClick() { blip(660, 0.08, 'sine', 0.08); }
export function sfxPickup() { blip(880, 0.18, 'sine', 0.12); blip(1318, 0.22, 'sine', 0.08, 0.07); }
export function sfxTalk() { blip(520, 0.1, 'triangle', 0.07); blip(780, 0.12, 'triangle', 0.05, 0.06); }
export function sfxWrong() { blip(180, 0.25, 'sawtooth', 0.05); }
export function sfxSolve() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => blip(f, 0.35, 'sine', 0.1, i * 0.09));
}
export function sfxStep() { blip(240, 0.05, 'sine', 0.03); }
export function sfxWin() {
  [392, 523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => blip(f, 0.5, 'sine', 0.09, i * 0.12));
}
