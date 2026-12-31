/** Plucked-string sound (Karplus–Strong), off until the visitor turns it on. */

const NOTES = [329.63, 246.94, 196, 146.83, 110, 82.41]; // open strings, thin to thick
let ctx: AudioContext | null = null;
let on = false;
const cache = new Map<number, AudioBuffer>();
const listeners = new Set<() => void>();

function render(ac: AudioContext, freq: number) {
  const rate = ac.sampleRate;
  const buffer = ac.createBuffer(1, rate * 2, rate);
  const out = buffer.getChannelData(0);
  const size = Math.round(rate / freq);
  const ring = Float32Array.from({ length: size }, () => Math.random() * 2 - 1);
  for (let i = 0; i < out.length; i++) {
    const a = ring[i % size]!;
    const b = ring[(i + 1) % size]!;
    ring[i % size] = (a + b) * 0.4985;
    out[i] = a * Math.min(1, (out.length - i) / 4000);
  }
  return buffer;
}

export function pluckSound(index: number, strength = 1) {
  if (!on || !ctx) return;
  const note = index % NOTES.length;
  let buffer = cache.get(note);
  if (!buffer) cache.set(note, (buffer = render(ctx, NOTES[note]!)));
  const source = ctx.createBufferSource();
  const gain = ctx.createGain();
  const tone = ctx.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.value = 1400 + strength * 1800;
  gain.gain.value = 0.1 + 0.2 * Math.min(1, strength);
  source.buffer = buffer;
  source.connect(tone).connect(gain).connect(ctx.destination);
  source.start();
}

export const sound = {
  get: () => on,
  subscribe(fn: () => void) {
    listeners.add(fn);
    return () => void listeners.delete(fn);
  },
  toggle() {
    on = !on;
    if (on) {
      ctx ??= new AudioContext();
      void ctx.resume();
      [5, 3, 2, 1].forEach((n, i) => setTimeout(() => pluckSound(n, 0.5), i * 90));
    }
    listeners.forEach((fn) => fn());
  },
};
