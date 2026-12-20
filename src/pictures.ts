/* v4 realistic product-style card pictures (neutral warm studio background suits day and night). */
const PIC: Record<string, string> = {
  boombap: "boombox", "dutch-minimal-clash": "synth", "hitech-minimal": "modular", "dutch-trance": "synth", "psytrance-funk": "modular",
  "funk-70s": "bassgtr", "grime-dubstep": "subwoofer", "trap-drill": "drummachine", "modern-pop-band": "drumkit", "ethereal-indie": "headphones",
  "soulful-jungle": "turntable", "soul-piano-ballad": "piano", dnb: "turntable", "rnb-neosoul": "rhodes", "alt-rock-funk": "guitar", "lofi-ambient": "sampler",
  "dark-heavy": "subwoofer", "peak-club": "monitors", heartbroken: "piano", hypnotic: "modular", "sensual-night": "headphones", "quirky-playful": "sampler",
  "menacing-cold": "subwoofer", "euphoric-release": "synth", triumphant: "horns", "gritty-street": "boombox", "warm-uplifting": "piano", chaotic: "modular",
  auto: "metronome", "bpm-76": "metronome", "bpm-90": "drummachine", "bpm-112": "bassgtr", "bpm-128": "drummachine", "bpm-134": "synth", "bpm-140": "drummachine", "bpm-174": "turntable",
  "A minor": "rhodes", "C minor": "piano", "D minor": "piano", "E minor": "guitar", "F minor": "subwoofer", "G minor": "rhodes", "C major": "piano", "G major": "guitar",
  scratch: "console", "uploaded-audio-cut": "sampler", "phone-rec": "phone", "audio-upload": "sampler", "sample-track": "turntable", "hum-melody": "mic",
  "record-riff": "guitar", "midi-notes": "rhodes", "make-oneshot": "sampler",
  "boombap-drums": "drummachine", "club-four": "drummachine", "minimal-clicks": "drummachine", "halftime-stomp": "drumkit", "swung-mpc": "drummachine",
  "psy-offbeat": "drummachine", "drill-skip": "drummachine", "brushed-ballad": "drumkit", "ukg-shuffle": "drummachine", "trap-808-drums": "drummachine",
  "live-pocket": "drumkit", breakbeat: "turntable", "sparse-pulse": "drumkit",
  "rolling-sub": "subwoofer", "vocoder-bass": "synth", "acid-303": "synth", "funk-bass-pro": "bassgtr", "slap-funk-bass": "bassgtr", "octave-jump-bass": "bassgtr",
  "growling-dubstep": "subwoofer", "reggae-roller-sub": "subwoofer", "melodic-upright": "bassgtr", "rubbery-minimal": "synth", "fretless-chops": "bassgtr",
  "booming-808": "subwoofer", "warm-analog-bass": "bassgtr",
  "hook-motif": "synth", "call-response": "duet", "inv-call-response": "duet", "main-counter": "rhodes", "inv-counter": "rhodes", "evolving-motif": "synth",
  "hook-answer-fills": "duet", "call-resp-oneshots": "monitors", "piano-fx-dialogue": "piano", "singalong-hook": "mic", "psy-rolling-arp": "synth",
  "chord-prog": "piano", "dissonance-tension": "strings", "hypnotic-pluck": "modular",
  "tension-release": "strings", "suspended-tension": "piano", "chromatic-rise": "rhodes", "dark-minor-pull": "strings", "bright-major-lift": "piano",
  "key-change-finale": "piano", "dissonant-edge": "strings", "clean-direct": "rhodes", "call-resp-fills": "duet", "inverted-twists": "rhodes", "jazz-extensions": "rhodes",
  "supersaw-acid": "synth", "supersaw-pads-plucks": "synth", "minimal-modular": "modular", "modular-foley": "modular", "dusty-keys-brass": "horns",
  "horn-stabs-brass": "horns", "dark-bells-pads": "synth", "wah-funk-gtr": "guitar", "clean-jazz-gtr": "guitar", "piano-virtuoso-gtr": "guitar",
  "solo-grand-piano": "piano", "felt-piano": "piano", "warm-rhodes": "rhodes", "rhodes-clean-gtr": "rhodes", "orchestra-strings": "strings", "synth-band-hybrid": "synth",
  "genre-pro-players": "console", "tight-pocket": "drumkit", "virtuoso-restraint": "guitar", "human-swing": "drumkit", "emotional-playing": "piano",
  "behind-beat": "drummachine", rubato: "piano", "deadpan-machine": "drummachine", "aggressive-drive": "guitar",
  instrumental: "console", "deep-male": "mic", "raw-female": "mic", "male-rap": "mic", "female-rap": "mic", "duet-contrast": "duet", "three-voices": "duet",
  "vintage-radio": "radio", "processed-character": "modular", "breathy-whisper": "mic", "backing-hook": "duet", "gang-chant": "duet", "vocal-chops": "sampler",
  "heartbroken-crack": "mic", "deadpan-close": "mic", "deadpan-pitched": "mic", "laid-back-flow": "headphones", "flow-switches": "mic", "whispered-intimate": "mic",
  "belted-finale": "mic", "natural-human": "mic", "gritty-aggressive": "mic", "honest-chatty": "mic", "smooth-breathy": "mic", "call-resp-energy": "duet",
  "auto-lyrics": "pencil", "paste-lyrics": "pencil",
  "club-drop": "monitors", "two-era-clash": "synth", "dj-extended": "turntable", "halftime-breakdowns": "turntable", "classic-song": "piano",
  "solo-middle": "guitar", "key-change-final": "piano", "bridge-strips": "piano", "rap-cypher": "boombox", "beat-switch-late": "drummachine", "slow-crescendo": "strings",
  "mono-vortex": "monitors", "low-end-cut": "monitors", "tape-stop": "turntable", "filter-close": "console", "evolving-fx": "modular", "ping-pong-delay": "monitors",
  "sidechain-pump": "subwoofer", "reverse-swell": "console", "filter-reverb": "console", "hard-panned": "monitors", "glitch-risers": "sampler", "one-beat-gap": "drummachine",
  "minimal-fx": "console", "natural-dynamics": "console", "done-tricks": "console",
  "Before Drop 1": "monitors", "Before Final Drop": "monitors", "Into Chorus": "mic", Breakdown: "headphones", Intro: "turntable", Outro: "turntable", Throughout: "console",
  "snowflake-sig": "console", "wide-clean-centre": "monitors", "vocal-front": "mic", "gritty-vocal-master": "mic", "midside-club": "console", "dynamic-song": "console",
  "club-master": "console", "warm-tape": "console", "pop-polish": "console", "raw-underground": "console",
  darker: "subwoofer", push: "monitors", brighter: "synth", strip: "piano", space: "monitors", custom: "pencil",
  home: "boombox", tweak: "console", wild: "sampler",
};

const ICON_PIC: Record<string, string> = {
  boombox: "boombox", clash: "synth", minimal: "modular", trance: "synth", acid: "synth", guitar: "guitar", sub: "subwoofer", bolt: "drummachine", band: "drumkit",
  moon: "headphones", wave: "turntable", piano: "piano", keys: "rhodes", dark: "subwoofer", peak: "monitors", heart: "piano", spiral: "modular", sun: "synth",
  grit: "boombox", spark: "console", chop: "sampler", phone: "phone", upload: "sampler", hum: "mic", riff: "guitar", midi: "rhodes", loop: "sampler", drums: "drummachine",
  kick: "drummachine", perc: "drummachine", kit: "drumkit", bass: "bassgtr", vocoder: "synth", fretless: "bassgtr", hook: "synth", callresp: "duet", invert: "rhodes",
  weave: "rhodes", pan: "monitors", chords: "piano", tension: "strings", sweep: "console", synth: "synth", strings: "strings", pocket: "drumkit", inst: "console",
  mic: "mic", "mic-heart": "mic", rap: "mic", duet: "duet", arc: "piano", vortex: "monitors", gap: "monitors", tape: "turntable", glitch: "sampler", vu: "console",
  edit: "pencil", master: "console",
};

export function pictureFor(name: string, fallback?: string): string {
  const k = PIC[name] || (fallback ? PIC[fallback] || ICON_PIC[fallback] : undefined) || ICON_PIC[name] || "console";
  return "./img/" + k + ".webp";
}
