// Alle Klänge entstehen im Browser, es gibt keine Audiodateien.
import { INTRO } from "./intro";
import { useConsole } from "./store";

let context: AudioContext | undefined;
let master: GainNode | undefined;
let pad: GainNode | undefined;
let intro: GainNode | undefined;

/**
 * Baut den Ton auf. Die meisten Browser lassen ihn erst nach der ersten Eingabe
 * laufen. Bis dahin wartet er stumm und steigt dann an der richtigen Stelle ein.
 */
export function startSound() {
  try {
    if (!context) {
      context = new AudioContext();
      master = new GainNode(context, { gain: 0 });
      master.connect(context.destination);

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
      filter.connect(pad).connect(master);

      context.addEventListener("statechange", update);
      useConsole.subscribe(update);
    }
    if (context.state !== "running") void context.resume().catch(() => {});
    update();
  } catch {
    // Kein WebAudio: die Seite bleibt stumm
  }
}

/** Ton an oder aus. Ist er noch blockiert, schaltet der erste Klick ihn frei. */
export function toggleSound() {
  const { sound, audioReady, toggle } = useConsole.getState();
  startSound();
  if (audioReady || !sound) toggle("sound");
}

function update() {
  if (!context || !master || !pad) return;
  const running = context.state === "running";
  const { sound, phase, audioReady, setAudioReady } = useConsole.getState();
  if (running !== audioReady) {
    setAudioReady(running); // ruft update erneut auf
    return;
  }
  const now = context.currentTime;
  master.gain.setTargetAtTime(sound ? 1 : 0, now, 0.04);
  pad.gain.setTargetAtTime(phase === "ready" ? 0.014 : 0, now, 0.8);
  syncIntro();
}

/** Startet die Intro-Musik passend zur Stelle, an der das Bild gerade ist. */
function syncIntro() {
  if (!context || !master || context.state !== "running") return;
  const { phase, introStart } = useConsole.getState();
  const elapsed =
    introStart === null ? 0 : (performance.now() - introStart) / 1000;

  const skipped = phase === "ready" && elapsed < INTRO.end - 0.3;
  const replayed = phase === "boot" && introStart === null;
  if (intro && (skipped || replayed)) {
    // Alte Musik samt Nachklang ausblenden
    intro.gain.setTargetAtTime(0, context.currentTime, 0.12);
    intro = undefined;
  }
  if (phase === "boot" && introStart !== null && !intro) {
    intro = new GainNode(context, { gain: 0.8 });
    intro.connect(master);
    for (const tone of introTones) schedule(tone, intro, elapsed);
    for (const wind of introWind) blow(wind, intro, elapsed);
  }
}

interface Tone {
  frequency: number;
  seconds: number;
  volume?: number;
  type?: OscillatorType;
  glideTo?: number;
  delay?: number;
  /** Sekunden bis zur vollen Lautstärke */
  attack?: number;
}

/** Plant einen Ton. `elapsed` Sekunden davon sind schon vorbei. */
function schedule(tone: Tone, output: AudioNode, elapsed = 0) {
  if (!context) return;
  const { frequency, seconds, volume = 0.06, type = "sine" } = tone;
  const { delay = 0, attack = 0.012, glideTo } = tone;
  const passed = Math.max(0, elapsed - delay);
  if (passed > seconds - 0.05) return;
  const start = context.currentTime + Math.max(0, delay - elapsed);
  const end = start + seconds - passed;
  const voice = new OscillatorNode(context, { type, frequency });
  const gain = new GainNode(context, { gain: 0 });
  if (glideTo) {
    const from = frequency * (glideTo / frequency) ** (passed / seconds);
    voice.frequency.setValueAtTime(from, start);
    voice.frequency.exponentialRampToValueAtTime(glideTo, end);
  }
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(
    volume,
    start + Math.min(attack, (end - start) / 2),
  );
  gain.gain.exponentialRampToValueAtTime(0.0001, end);
  voice.connect(gain).connect(output);
  voice.start(start);
  voice.stop(end);
}

interface Wind {
  delay: number;
  seconds: number;
  volume: number;
  from: number;
  to: number;
}

/** Gefiltertes Rauschen, das anschwillt und wieder verschwindet. */
function blow(wind: Wind, output: AudioNode, elapsed: number) {
  if (!context) return;
  const passed = Math.max(0, elapsed - wind.delay);
  const left = wind.seconds - passed;
  if (left < 0.3) return;
  const start = context.currentTime + Math.max(0, wind.delay - elapsed);
  const length = Math.ceil(context.sampleRate * left);
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  const source = new AudioBufferSourceNode(context, { buffer });
  const filter = new BiquadFilterNode(context, { type: "bandpass", Q: 0.8 });
  const from = wind.from * (wind.to / wind.from) ** (passed / wind.seconds);
  filter.frequency.setValueAtTime(from, start);
  filter.frequency.exponentialRampToValueAtTime(wind.to, start + left);
  const gain = new GainNode(context, { gain: 0 });
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(wind.volume, start + left * 0.75);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + left);
  source.connect(filter).connect(gain).connect(output);
  source.start(start);
}

const introTones: Tone[] = [
  // tiefes Grollen
  { frequency: 41, seconds: 9.4, volume: 0.22, type: "triangle", attack: 1.2 },
  {
    frequency: 61.7,
    delay: 0.4,
    seconds: 8.6,
    volume: 0.09,
    type: "sawtooth",
    glideTo: 58,
    attack: 1.2,
  },
  // Glitzern der vorbeifliegenden Lichter
  ...[1568, 2093, 1760, 2637, 2349].map((frequency, i) => ({
    frequency,
    delay: 2.2 + i * 0.95,
    seconds: 0.9,
    volume: 0.012,
    attack: 0.25,
  })),
  // Akkord, sobald der Titel verschwindet
  ...[233.1, 349.2, 440].map((frequency, i) => ({
    frequency,
    delay: INTRO.chord - 0.2 + i * 0.22,
    seconds: 4,
    volume: 0.035,
    attack: 1.2,
  })),
  // Aufschlag und Ausklang im Menü
  {
    frequency: 110,
    delay: INTRO.end - 0.1,
    seconds: 2.6,
    volume: 0.2,
    glideTo: 36,
    attack: 0.08,
  },
  ...[174.6, 261.6, 392].map((frequency) => ({
    frequency,
    delay: INTRO.end + 0.5,
    seconds: 4.5,
    volume: 0.03,
    attack: 1.2,
  })),
];

const introWind: Wind[] = [
  { delay: 0, seconds: 6.5, volume: 0.03, from: 260, to: 700 },
  { delay: INTRO.dive - 0.3, seconds: 2.4, volume: 0.22, from: 180, to: 2600 },
];

function play(...tones: Tone[]) {
  if (!master || context?.state !== "running") return;
  for (const tone of tones) schedule(tone, master);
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
};
