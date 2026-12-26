// Alle Klänge entstehen im Browser, es gibt keine Audiodateien.
import { useConsole } from "./store";

let context: AudioContext | undefined;
let pad: GainNode | undefined;

/** Browser erlauben Ton erst nach einer Eingabe, deshalb hier und nicht beim Laden. */
export function unlockSound() {
  try {
    if (!context) {
      context = new AudioContext();
      const filter = new BiquadFilterNode(context, { frequency: 320 });
      for (const frequency of [55, 82.6, 110.4, 164.5]) {
        const voice = new OscillatorNode(context, {
          type: "sawtooth",
          frequency,
        });
        voice.connect(filter);
        voice.start();
      }
      pad = new GainNode(context, { gain: 0 });
      filter.connect(pad).connect(context.destination);
      useConsole.subscribe(updatePad);
    }
    void context.resume();
    updatePad();
  } catch {
    // Kein WebAudio: die Seite bleibt stumm
  }
}

function updatePad() {
  if (!context || !pad) return;
  const { sound } = useConsole.getState();
  pad.gain.setTargetAtTime(sound ? 0.014 : 0, context.currentTime, 0.8);
}

interface Tone {
  frequency: number;
  seconds: number;
  volume?: number;
  type?: OscillatorType;
  glideTo?: number;
  delay?: number;
}

function play(...tones: Tone[]) {
  if (!context || !useConsole.getState().sound) return;
  for (const tone of tones) {
    const { frequency, seconds, volume = 0.06, type = "sine" } = tone;
    const start = context.currentTime + (tone.delay ?? 0);
    const end = start + seconds;
    const voice = new OscillatorNode(context, { type, frequency });
    const gain = new GainNode(context, { gain: 0 });
    if (tone.glideTo) {
      voice.frequency.setValueAtTime(frequency, start);
      voice.frequency.exponentialRampToValueAtTime(tone.glideTo, end);
    }
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, end);
    voice.connect(gain).connect(context.destination);
    voice.start(start);
    voice.stop(end);
  }
}

export const sounds = {
  move: () =>
    play({ frequency: 620, seconds: 0.09, type: "triangle", volume: 0.05 }),
  select: () =>
    play(
      { frequency: 520, seconds: 0.35 },
      { frequency: 1040, seconds: 0.5, volume: 0.035 },
    ),
  back: () => play({ frequency: 420, seconds: 0.25, glideTo: 210 }),
  boot: () =>
    play(
      {
        frequency: 48,
        seconds: 3.4,
        type: "sawtooth",
        volume: 0.05,
        glideTo: 96,
      },
      ...[196, 294, 440, 587].map((frequency, i) => ({
        frequency,
        seconds: 2.6,
        volume: 0.035,
        delay: 1.3 + i * 0.14,
      })),
    ),
};
