/* v6: designed black and gold boombox-style pictures. Every choice gets a picture that explains it on its own. */
const PIC: Record<string, string> = {
  // Track 1: genre
  boombap: "boombox", "dutch-minimal-clash": "synth", "hitech-minimal": "modular", "dutch-trance": "synth", "psytrance-funk": "modular",
  "funk-70s": "bassgtr", "grime-dubstep": "subwoofer", "trap-drill": "drummachine", "modern-pop-band": "drumkit", "ethereal-indie": "headphones",
  "soulful-jungle": "turntable", "soul-piano-ballad": "piano", dnb: "turntable", "rnb-neosoul": "rhodes", "alt-rock-funk": "guitar", "lofi-ambient": "sampler",
  // Track 1: vibe (feelings get their own symbol)
  "dark-heavy": "storm", "peak-club": "disco", heartbroken: "heart", hypnotic: "spiral", "sensual-night": "moon", "quirky-playful": "playful",
  "menacing-cold": "ice", "euphoric-release": "sunrise", triumphant: "trophy", "gritty-street": "street", "warm-uplifting": "sunrise", chaotic: "chaos",
  // Track 1: speed (speedometer shows slow / medium / fast)
  auto: "dice", "bpm-76": "speed-slow", "bpm-90": "speed-slow", "bpm-112": "speed-mid", "bpm-128": "speed-mid", "bpm-134": "speed-fast", "bpm-140": "speed-fast", "bpm-174": "speed-fast",
  // Track 1: key (dark stormy keys for minor, sunny keys for major)
  "A minor": "key-minor", "C minor": "key-minor", "D minor": "key-minor", "E minor": "key-minor", "F minor": "key-minor", "G minor": "key-minor",
  "C major": "key-major", "G major": "key-major",
  // Track 2: samples
  scratch: "console", "uploaded-audio-cut": "cut", "phone-rec": "phone", "audio-upload": "upload", "sample-track": "turntable", "hum-melody": "hum",
  "record-riff": "guitar", "midi-notes": "synth", "make-oneshot": "loop",
  // Track 3: drums
  "boombap-drums": "drummachine", "club-four": "drummachine", "minimal-clicks": "drummachine", "halftime-stomp": "drumkit", "swung-mpc": "drummachine",
  "psy-offbeat": "drummachine", "drill-skip": "drummachine", "brushed-ballad": "drumkit", "ukg-shuffle": "drummachine", "trap-808-drums": "drummachine",
  "live-pocket": "drumkit", breakbeat: "vinyl", "sparse-pulse": "drumkit",
  // Track 3: bass
  "rolling-sub": "subwoofer", "vocoder-bass": "synth", "acid-303": "synth", "funk-bass-pro": "bassgtr", "slap-funk-bass": "bassgtr", "octave-jump-bass": "bassgtr",
  "growling-dubstep": "subwoofer", "reggae-roller-sub": "subwoofer", "melodic-upright": "bassgtr", "rubbery-minimal": "synth", "fretless-chops": "bassgtr",
  "booming-808": "subwoofer", "warm-analog-bass": "bassgtr",
  // Track 4: melody
  "hook-motif": "synth", "call-response": "duet", "inv-call-response": "duet", "main-counter": "rhodes", "inv-counter": "rhodes", "evolving-motif": "synth",
  "hook-answer-fills": "duet", "call-resp-oneshots": "delay", "piano-fx-dialogue": "piano", "singalong-hook": "mic", "psy-rolling-arp": "synth",
  "chord-prog": "piano", "dissonance-tension": "strings", "hypnotic-pluck": "modular",
  // Track 4: twist
  "tension-release": "strings", "suspended-tension": "hourglass", "chromatic-rise": "rhodes", "dark-minor-pull": "key-minor", "bright-major-lift": "key-major",
  "key-change-finale": "key-major", "dissonant-edge": "strings", "clean-direct": "check", "call-resp-fills": "duet", "inverted-twists": "rhodes", "jazz-extensions": "rhodes",
  // Track 5: instruments
  "supersaw-acid": "synth", "supersaw-pads-plucks": "synth", "minimal-modular": "modular", "modular-foley": "modular", "dusty-keys-brass": "horns",
  "horn-stabs-brass": "horns", "dark-bells-pads": "synth", "wah-funk-gtr": "guitar", "clean-jazz-gtr": "guitar", "piano-virtuoso-gtr": "guitar",
  "solo-grand-piano": "piano", "felt-piano": "piano", "warm-rhodes": "rhodes", "rhodes-clean-gtr": "rhodes", "orchestra-strings": "strings", "synth-band-hybrid": "synth",
  // Track 5: performance
  "genre-pro-players": "trophy", "tight-pocket": "drumkit", "virtuoso-restraint": "guitar", "human-swing": "drumkit", "emotional-playing": "heart",
  "behind-beat": "hourglass", rubato: "hourglass", "deadpan-machine": "robot", "aggressive-drive": "speed-fast",
  // Track 6: vocals
  instrumental: "drumkit", "deep-male": "mic", "raw-female": "mic", "male-rap": "mic", "female-rap": "mic", "duet-contrast": "duet", "three-voices": "gang",
  "vintage-radio": "radio", "processed-character": "robot", "breathy-whisper": "mic", "backing-hook": "duet", "gang-chant": "gang", "vocal-chops": "sampler",
  "heartbroken-crack": "heart", "deadpan-close": "mic", "deadpan-pitched": "mic", "laid-back-flow": "headphones", "flow-switches": "mic", "whispered-intimate": "mic",
  "belted-finale": "mic", "natural-human": "mic", "gritty-aggressive": "mic", "honest-chatty": "mic", "smooth-breathy": "mic", "call-resp-energy": "duet",
  "auto-lyrics": "dice", "paste-lyrics": "clipboard",
  // Track 7: structure
  "club-drop": "structure", "two-era-clash": "structure", "dj-extended": "structure", "halftime-breakdowns": "structure", "classic-song": "structure",
  "solo-middle": "guitar", "key-change-final": "key-major", "bridge-strips": "structure", "rap-cypher": "boombox", "beat-switch-late": "structure", "slow-crescendo": "structure",
  // Track 7: tricks
  "mono-vortex": "vortex", "low-end-cut": "subwoofer", "tape-stop": "tapereel", "filter-close": "filter", "evolving-fx": "spiral", "ping-pong-delay": "delay",
  "sidechain-pump": "subwoofer", "reverse-swell": "loop", "filter-reverb": "filter", "hard-panned": "delay", "glitch-risers": "sampler", "one-beat-gap": "silence",
  "minimal-fx": "silence", "natural-dynamics": "console", "done-tricks": "check",
  // Track 7: placement
  "Before Drop 1": "structure", "Before Final Drop": "trophy", "Into Chorus": "mic", Breakdown: "hourglass", Intro: "turntable", Outro: "turntable", Throughout: "layers",
  // Track 8: master
  "snowflake-sig": "console", "wide-clean-centre": "monitors", "vocal-front": "mic", "gritty-vocal-master": "street", "midside-club": "monitors", "dynamic-song": "console",
  "club-master": "monitors", "warm-tape": "tapereel", "pop-polish": "console", "raw-underground": "console",
  // Tweaks and screens
  darker: "storm", push: "speed-fast", brighter: "sunrise", strip: "silence", space: "delay", custom: "pencil",
  home: "boombox", tweak: "console", wild: "wild", mini: "miniradio", layers: "layers", clipboard: "clipboard", songs: "clipboard",
};

const ICON_PIC: Record<string, string> = {
  boombox: "boombox", clash: "synth", minimal: "modular", trance: "synth", acid: "synth", guitar: "guitar", sub: "subwoofer", bolt: "drummachine", band: "drumkit",
  moon: "moon", wave: "turntable", piano: "piano", keys: "rhodes", dark: "storm", peak: "disco", heart: "heart", spiral: "spiral", sun: "sunrise",
  grit: "street", spark: "dice", chop: "sampler", phone: "phone", upload: "upload", hum: "hum", riff: "guitar", midi: "synth", loop: "loop", drums: "drummachine",
  kick: "drummachine", perc: "drummachine", kit: "drumkit", bass: "subwoofer", vocoder: "synth", fretless: "bassgtr", hook: "synth", callresp: "duet", invert: "rhodes",
  weave: "rhodes", pan: "delay", chords: "piano", tension: "strings", sweep: "filter", synth: "synth", strings: "strings", pocket: "drumkit", inst: "drumkit",
  mic: "mic", "mic-heart": "mic", rap: "mic", duet: "duet", arc: "structure", vortex: "vortex", gap: "silence", tape: "tapereel", glitch: "sampler", vu: "console",
  edit: "pencil", master: "console",
};

export function pictureFor(name: string, fallback?: string): string {
  const k = PIC[name] || (fallback ? PIC[fallback] || ICON_PIC[fallback] : undefined) || ICON_PIC[name] || "console";
  return "./img/" + k + ".webp";
}
