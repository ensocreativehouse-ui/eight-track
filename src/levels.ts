/* v6 level picker: Beginner = plain words, Medium = term + plain word, Hard = full music terms.
   Only the words on screen change. The Suno output boxes stay exactly the same at every level. */
import { Choice, StepDef, TrackNum } from "./types";

export type Level = "beginner" | "medium" | "hard";
export const LEVELS: Level[] = ["beginner", "medium", "hard"];
export const LEVEL_NAME: Record<Level, string> = { beginner: "Beginner", medium: "Medium", hard: "Hard" };
export const LEVEL_DESC: Record<Level, string> = {
  beginner: "Plain words, no music terms",
  medium: "Music words with plain words",
  hard: "Full music terms",
};
const LEVEL_KEY = "eight-track-level-v6";

export function loadLevel(): { level: Level; chosen: boolean } {
  try {
    const v = localStorage.getItem(LEVEL_KEY);
    if (v === "beginner" || v === "medium" || v === "hard") return { level: v, chosen: true };
  } catch {
    /* storage blocked */
  }
  return { level: "beginner", chosen: false };
}

export function saveLevel(level: Level): void {
  try {
    localStorage.setItem(LEVEL_KEY, level);
  } catch {
    /* storage blocked */
  }
}

type Pair = [string, string]; // [beginner, medium]

const QUESTIONS: Record<string, Pair> = {
  genre: ["What kind of song?", "Genre (kind of song)?"],
  vibe: ["What should it feel like?", "Vibe (feeling)?"],
  bpm: ["How fast the song feels?", "Tempo (speed)?"],
  musicalKey: ["Bright or dark sound?", "Key (bright or dark)?"],
  sample: ["How are we starting?", "Starting sound (sample)?"],
  drums: ["Pick the beat", "Drums and percussion (beat)"],
  bass: ["Pick the deep low sound", "Bassline (low sound)"],
  melody: ["How does the tune move?", "Melody (tune)?"],
  tension: ["Add a twist to the tune?", "Melodic twist (tension)?"],
  instruments: ["Main instruments?", "Main instruments?"],
  performance: ["How should they play?", "Performance (how they play)?"],
  vocalType: ["Who is singing or rapping?", "Vocals (who sings)?"],
  vocalDelivery: ["How should the voice sound?", "Vocal delivery (how it sounds)?"],
  lyricsInput: ["Got your own words?", "Got your own lyrics (words)?"],
  structure: ["Pick the song shape", "Song structure (shape)"],
  tricks: ["Pick sound tricks (more than one)", "Studio tricks (sound effects, multi)"],
  trickPlacement: ["Where does this trick go?", "Where does this trick go?"],
  master: ["Pick the final sound", "Mix and master (final sound)"],
};

const TRACKS: Record<TrackNum, Pair> = {
  1: ["Kind of Song & Feeling", "Genre & Vibe (kind and feeling)"],
  2: ["Starting Sounds", "Samples (starting sounds)"],
  3: ["Beat & Low Sounds", "Drums, Bass & Percussion (beat and low)"],
  4: ["Tune & Catchy Parts", "Melody & Hooks (tune and catchy parts)"],
  5: ["Instruments & Playing", "Instruments & Performance (playing)"],
  6: ["Voice & Words", "Vocals & Lyrics (voice and words)"],
  7: ["Song Shape & Tricks", "Structure & Tricks (shape and effects)"],
  8: ["Final Sound & Copy", "Mix, Master & Output (final sound)"],
};

const LABELS: Record<string, Pair> = {
  // BPM
  "bpm-76": ["Very slow", "Slow (76 BPM)"],
  "bpm-90": ["Slow, head-nod", "Boom Bap (90 BPM)"],
  "bpm-112": ["Medium, bouncy", "Funk Groove (112 BPM)"],
  "bpm-128": ["Medium-fast, dance", "Club / Minimal (128 BPM)"],
  "bpm-134": ["Fast, driving", "Tech Trance (134 BPM)"],
  "bpm-140": ["Fast, heavy stomp", "Trap / Grime (140 BPM)"],
  "bpm-174": ["Very fast, rolling", "Jungle / DnB (174 BPM)"],
  // Key
  "A minor": ["Dark and moody", "A minor (dark)"],
  "C minor": ["Heavy and dramatic", "C minor (heavy)"],
  "D minor": ["Sad and soulful", "D minor (moody)"],
  "E minor": ["Gritty and driving", "E minor (gritty)"],
  "F minor": ["Deep and booming", "F minor (deep)"],
  "G minor": ["Dark and dreamy", "G minor (dark glow)"],
  "C major": ["Bright and happy", "C major (bright)"],
  "G major": ["Warm and big", "G major (warm)"],
  // Samples
  scratch: ["Start Fresh", "Fresh From Scratch"],
  "uploaded-audio-cut": ["Upload a Cut Sound", "Uploaded Audio Cut (clip)"],
  "audio-upload": ["Upload a Sound Clip", "Upload Audio Clip (stem or loop)"],
  "sample-track": ["Use Part of a Song", "Sample Part of a Track"],
  "hum-melody": ["Hum a Tune", "Hum a Melody"],
  "midi-notes": ["Upload Music Notes", "Upload MIDI Notes"],
  "make-oneshot": ["Make a Short Loop", "Make a Loop / One-Shot"],
  // Drums
  "club-four": ["Steady Dance Beat", "Club Four-on-the-Floor (steady kick)"],
  "halftime-stomp": ["Slow Heavy Stomp", "Half-Time Stomp (slow and heavy)"],
  "swung-mpc": ["Loose Swung Beat", "Swung MPC Pocket (loose swing)"],
  "drill-skip": ["Skippy Fast Hats", "Drill Skip Hats (syncopated)"],
  "ukg-shuffle": ["Shuffled Bouncy Beat", "UK Garage Shuffle (swung)"],
  breakbeat: ["Fast Chopped Breaks", "Rolling Breakbeats (chopped)"],
  // Bass
  "rolling-sub": ["Deep Rolling Low Sound", "Mono Sub + Rolling Bass"],
  "vocoder-bass": ["Talking Low Sound", "Talking Vocoder Bass"],
  "acid-303": ["Squelchy Low Sound", "Acid 303 Squelch (filter)"],
  "octave-jump-bass": ["Low Sound Jumping High", "Octave-Jump Bass"],
  "booming-808": ["Heavy Sliding Low Sound", "Heavy Sliding 808"],
  "warm-analog-bass": ["Warm Round Low Sound", "Warm Analog / Upright Bass"],
  // Melody
  "hook-motif": ["Catchy Tune", "Catchy Hook & Motif (tune)"],
  "inv-call-response": ["Flipped Question and Answer", "Inverted Call & Response"],
  "main-counter": ["Two Tunes Together", "Main + Counter Melody"],
  "inv-counter": ["Flipped Second Tune", "Inverted Melody & Counter"],
  "evolving-motif": ["Tune That Keeps Changing", "Evolving Motif (tune)"],
  "singalong-hook": ["Simple Sing-Along Tune", "Simple Singalong Hook"],
  "psy-rolling-arp": ["Fast Repeating Notes", "Psy Rolling Arp Hook (arpeggio)"],
  "chord-prog": ["Rich Chords", "Lush Chord Progression"],
  "dissonance-tension": ["Uneasy, Tense Notes", "Dissonance & Tension"],
  "hypnotic-pluck": ["Short Repeating Synth Tune", "Hypnotic Pluck Riff"],
  "chromatic-rise": ["Notes Climbing Up", "Chromatic Rise (step by step)"],
  "key-change-finale": ["Ending Lifts Higher", "Key Change Finale"],
  "inverted-twists": ["Flipped Tunes", "Inverted Counter-Lines"],
  "jazz-extensions": ["Rich Jazzy Chords", "Jazzy 9th & 13th Chords"],
  "rubato": ["Speed That Breathes", "Rubato (tempo pushes and pulls)"],
  // Vocals
  instrumental: ["Music Only (No Voice)", "Instrumental (No Vocals)"],
  "deadpan-pitched": ["Flat Voice, Lowered", "Deadpan Pitched-Down"],
  // Structure
  "dj-extended": ["Long DJ Mix", "DJ Extended Mix"],
  "halftime-breakdowns": ["Slow Heavy Breaks", "Half-Time Breakdowns"],
  "key-change-final": ["Last Chorus Lifts Higher", "Key Change Final Chorus"],
  // Tricks
  "mono-vortex": ["Sound Tunnel Before the Big Hit", "Mono Vortex Before Drop (tunnel)"],
  "low-end-cut": ["Low Sound Drops Out", "Low End Cut Before Drop (bass out)"],
  "tape-stop": ["Sound Slows to a Stop", "Tape Stop Transition"],
  "filter-close": ["Sound Goes Muffled Then Opens", "Filter Close Transition (low-pass)"],
  "ping-pong-delay": ["Echoes Left and Right", "Ping Pong Delay Throws (echoes)"],
  "sidechain-pump": ["Pumping With the Beat", "Sidechain Pump (ducking)"],
  "reverse-swell": ["Backwards Swell", "Reverse Swell Into Section"],
  "filter-reverb": ["Echo Sweeps", "Filter & Reverb Sweeps"],
  "hard-panned": ["Sounds Jump Left to Right", "Hard-Panned Perc & Bleeps"],
  "glitch-risers": ["Glitch Cuts and Build-Ups", "Glitch Stutters & Risers"],
  "one-beat-gap": ["One Beat of Silence", "One-Beat Silence Slam"],
  // Placement
  "Before Drop 1": ["Before the First Big Hit", "Before Drop 1 (first big hit)"],
  "Before Final Drop": ["Before the Last Big Hit", "Before Final Drop (last big hit)"],
  Breakdown: ["Quiet Middle Part", "Breakdown / Bridge (quiet middle)"],
  // Master
  "snowflake-sig": ["SnowFlake Signature Finish", "SnowFlake Signature Master (finish)"],
  "wide-clean-centre": ["Wide Sides, Clean Middle", "Wide Sides, Clean Centre"],
  "midside-club": ["Loud Club Finish", "Mid/Side Club Master (loud)"],
  "dynamic-song": ["Keeps Quiet and Loud Parts", "Dynamic Song Master"],
  "warm-tape": ["Warm Old-Tape Sound", "Warm Tape & Analog Glue"],
};

const DESCS: Record<string, Pair> = {
  "bpm-76": ["Ballads, late-night chill, heavy emotion.", "Slow tempo: ballads, late-night chill, heavy emotion."],
  "bpm-140": ["Slow heavy stomp with fast quick taps.", "Half-time stomp and fast hi-hat bounce."],
  "A minor": ["Classic dark sound, clean deep notes.", "Classic dark minor key, clean sub notes."],
  "F minor": ["Deep booming low sound for clubs.", "Deep booming sub range for club systems."],
  "make-oneshot": ["Make a short sample sound first.", "Use Suno Sounds to craft a sample first."],
  "rubato": ["Speed pushes and pulls with raw emotion.", "Tempo pushes and pulls with raw emotion."],
  "mono-vortex": ["Sound squeezes into a narrow tunnel, then bursts wide.", "Mix collapses into a mono tunnel, then explodes wide."],
  "low-end-cut": ["The deep low sound drops out, then slams back.", "Bass drops out on the last bar, then slams back."],
  "filter-close": ["Sound goes muffled, then opens wide again.", "Low-pass filter closes, then opens wide again."],
  "sidechain-pump": ["Low sounds and pads breathe with the beat.", "Bass and pads breathe rhythmically with the kick."],
};

function pick(pair: Pair | undefined, level: Level, hard: string): string {
  if (level === "hard" || !pair) return hard;
  return level === "beginner" ? pair[0] : pair[1];
}

export function levelQuestion(step: StepDef, level: Level): string {
  return pick(QUESTIONS[step.id], level, step.question);
}

export function levelTrackName(track: TrackNum, level: Level, hard: string): string {
  return pick(TRACKS[track], level, hard);
}

export function levelChoice(c: Choice, level: Level): Choice {
  if (level === "hard") return c;
  const lab = LABELS[c.id];
  const dsc = DESCS[c.id];
  if (!lab && !dsc) return c;
  return { ...c, label: pick(lab, level, c.label), desc: pick(dsc, level, c.desc) };
}

export type InfoKey = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "output" | "mini" | "layers";

/* Beginner wording is copied from the approved tutorial cards. */
const INFO: Record<InfoKey, { title: [string, string, string]; does: [string, string, string]; changes: [string, string, string] }> = {
  "1": {
    title: ["Kind of Song & Feeling", "Genre & Vibe", "Genre & Vibe"],
    does: [
      "Pick the kind of music, the feeling, the speed and the key.",
      "Pick the genre (kind of music), the vibe (feeling), the tempo (speed) and the key.",
      "Choose genre, vibe, BPM and musical key.",
    ],
    changes: [
      "It sets the main sound and mood of your song.",
      "It sets the core sound, mood, tempo and key of your song.",
      "It sets the core sound, mood, tempo and tonal centre of the track.",
    ],
  },
  "2": {
    title: ["Starting Sounds", "Samples", "Samples"],
    does: [
      "Choose how the song begins: fresh, or from a sound you add.",
      "Choose how the song starts: fresh, or from a sample (a sound you add).",
      "Choose the source: fresh generation, audio upload, sample, hum or MIDI.",
    ],
    changes: [
      "It decides what the song is built from.",
      "It decides what the song is built from: your sample or a fresh start.",
      "It decides the source material the track is built from.",
    ],
  },
  "3": {
    title: ["Beat & Low Sounds", "Drums, Bass & Percussion", "Drums, Bass & Percussion"],
    does: [
      "Pick the drums, then the bass.",
      "Pick the drums and percussion (beat), then the bassline (low sound).",
      "Pick the drum pattern and percussion, then the bassline.",
    ],
    changes: [
      "Drums make the beat. Bass adds the deep, low sound.",
      "Drums and percussion make the beat. Bass adds the low end.",
      "Drums set the groove and pocket. Bass sets the low end and sub weight.",
    ],
  },
  "4": {
    title: ["Tune & Catchy Parts", "Melody & Hooks", "Melody & Hooks"],
    does: [
      "Choose how the tune moves, and if it gets a twist.",
      "Choose how the melody (tune) moves, and if it gets a twist.",
      "Choose the melodic motif and hook, then the harmonic twist or tension.",
    ],
    changes: [
      "It shapes the catchy tune people remember.",
      "It shapes the hook (catchy tune) people remember.",
      "It shapes the hook, motif and harmonic tension people remember.",
    ],
  },
  "5": {
    title: ["Instruments & Playing", "Instruments & Performance", "Instruments & Performance"],
    does: [
      "Pick the main instruments and how they are played.",
      "Pick the main instruments and the performance (how they are played).",
      "Pick the main instrumentation and the performance style.",
    ],
    changes: [
      "Instruments add colour. How they play changes the feel.",
      "Instruments add colour. The performance changes the feel and groove.",
      "Instrumentation sets the timbre. Performance sets pocket, timing and feel.",
    ],
  },
  "6": {
    title: ["Voice & Words", "Vocals & Lyrics", "Vocals & Lyrics"],
    does: [
      "Choose who sings or raps, and add your own words if you like.",
      "Choose the vocals (who sings or raps), and add your own lyrics if you like.",
      "Choose the vocal type and delivery, and paste your own lyrics if you like.",
    ],
    changes: [
      "It sets the voice and the words. No vocals means music only.",
      "It sets the vocals and lyrics. Instrumental means music only.",
      "It sets the vocal character, delivery and lyrics. Instrumental means no vocals.",
    ],
  },
  "7": {
    title: ["Song Shape & Tricks", "Structure & Tricks", "Structure & Tricks"],
    does: [
      "Pick the order of the song parts. Then add studio tricks.",
      "Pick the structure (order of the song parts). Then add studio tricks.",
      "Pick the arrangement structure. Then add itemised studio tricks and place them.",
    ],
    changes: [
      "It sets the song's shape and adds special sound effects.",
      "It sets the song's structure (shape) and adds studio effects.",
      "It sets the arrangement and adds transitions and FX at chosen sections.",
    ],
  },
  "8": {
    title: ["Final Sound & Copy", "Mix, Master & Output", "Mix, Master & Output"],
    does: [
      "Pick the final sound finish.",
      "Pick the final mix and master (sound finish).",
      "Pick the final mix and mastering profile.",
    ],
    changes: [
      "It is the last polish, so the song sounds clean and finished.",
      "It is the last polish of the mix and master, so the song sounds clean and finished.",
      "It is the final polish: loudness, stereo width and tonal balance.",
    ],
  },
  output: {
    title: ["Output", "Output", "Output"],
    does: [
      "Copy your four boxes into Suno: Style, Lyrics, Exclude and Title.",
      "Copy your four boxes into Suno: Style, Lyrics, Exclude and Title.",
      "Copy the Style, Lyrics, Exclude and Title boxes into Suno Custom Mode.",
    ],
    changes: [
      "These boxes tell Suno which song to make.",
      "These boxes tell Suno which song to make.",
      "These prompts and lyrics tell Suno which track to generate.",
    ],
  },
  mini: {
    title: ["Mini Mode", "Mini Mode", "Mini Mode"],
    does: [
      "A switch on Home. When it is on, there is no Exclude box.",
      "A switch on Home. When Mini Mode is on, there is no Exclude box.",
      "A switch on Home. In Mini Mode the Exclude field is not used.",
    ],
    changes: [
      "Words that keep out sounds like crowd noise go into Style instead.",
      "Exclude words that keep out sounds like crowd noise go into Style instead.",
      "Negative style terms, such as no crowd noise, move into the Style prompt.",
    ],
  },
  layers: {
    title: ["Layer Workflow", "Layer Workflow", "Layer Workflow"],
    does: [
      "Shows your song as 7 layers, one at a time.",
      "Shows your song as 7 layers (parts), one at a time.",
      "Shows the track as 7 stem layers, one at a time.",
    ],
    changes: [
      "You can copy the song one part at a time.",
      "You can copy the song one layer (part) at a time.",
      "You can copy each layer prompt separately to build the track in parts.",
    ],
  },
};

export function infoFor(key: InfoKey, level: Level): { title: string; does: string; changes: string } {
  const i = INFO[key];
  const n = level === "beginner" ? 0 : level === "medium" ? 1 : 2;
  return { title: i.title[n], does: i.does[n], changes: i.changes[n] };
}
