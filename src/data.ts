import { Choice, StepDef, StepId, TrackNum, WildcardPick } from "./types";

export const TRACK_LABELS: Record<TrackNum, { short: string; name: string }> = {
  1: { short: "GENRE", name: "Genre & Vibe" },
  2: { short: "SMPL", name: "Samples" },
  3: { short: "DRUM", name: "Drums, Bass & Percussion" },
  4: { short: "MEL", name: "Melody & Hooks" },
  5: { short: "INST", name: "Instruments & Performance" },
  6: { short: "VOX", name: "Vocals & Lyrics" },
  7: { short: "FX", name: "Structure & Tricks" },
  8: { short: "MSTR", name: "Mix, Master & Output" },
};

export const SOMETHING_ELSE: Choice = {
  id: "custom",
  label: "Something else",
  desc: "Type or speak your own idea in plain words.",
  icon: "edit",
  accent: "#38BDF8",
  prompt: "",
};

export const DONE_MOVE_ON: Choice = {
  id: "done-tricks",
  label: "Done – go to 8",
  desc: "Finished picking tricks. Press OK to continue.",
  icon: "master",
  accent: "#10B981",
  prompt: "",
};

export const GENRE_CHOICES: Choice[] = [
  { id: "boombap", label: "Boom Bap Rap", desc: "Head-nod drums, dusty groove, full beat.", icon: "boombox", accent: "#F59E0B", bpm: 90, musicalKey: "A minor", genreGroup: "rap", prompt: "golden era boom bap hip hop, full beat, punchy sampled drums, warm analog groove", excludeAdd: ["a cappella", "EDM", "heavy metal", "country"] },
  { id: "dutch-minimal-clash", label: "2010 Dutch vs 2026 Minimal", desc: "Tight clicky verses, huge mainstage drops.", icon: "clash", accent: "#38BDF8", bpm: 130, musicalKey: "A minor", genreGroup: "electronic", prompt: "2010 Dutch house and tech trance versus 2026 high tech minimal techno, mainstage festival anthem", excludeAdd: ["acoustic", "guitar", "folk", "country", "lo-fi", "chill"] },
  { id: "hitech-minimal", label: "High-Tech Minimal", desc: "Hypnotic clicks, rubbery bass, futuristic club.", icon: "minimal", accent: "#10B981", bpm: 128, musicalKey: "F minor", genreGroup: "electronic", prompt: "2026 high tech minimal techno, hypnotic club groove, intricate clicky micro percussion, sleek futuristic sound design", excludeAdd: ["acoustic", "guitar", "rock", "country", "ballad"] },
  { id: "dutch-trance", label: "Dutch Tech Trance", desc: "Rolling offbeat bass, acid stabs, huge drops.", icon: "trance", accent: "#38BDF8", bpm: 134, musicalKey: "A minor", genreGroup: "electronic", prompt: "early 2010s Dutch tech trance, progressive big room trance, dark peak time club anthem", excludeAdd: ["acoustic", "folk", "chill", "lo-fi", "trap"] },
  { id: "psytrance-funk", label: "Psytrance Funk", desc: "Bouncy rolling bass, acid squelch, trippy groove.", icon: "acid", accent: "#10B981", bpm: 138, musicalKey: "F minor", genreGroup: "electronic", prompt: "full on psytrance with funky rolling bassline, squelchy acid, crisp offbeat percussion", excludeAdd: ["acoustic", "ballad", "country"] },
  { id: "funk-70s", label: "70s Funk Studio Band", desc: "Wah guitar, clavinet stabs, slap bass groove.", icon: "guitar", accent: "#F59E0B", bpm: 112, musicalKey: "E minor", genreGroup: "band", prompt: "1970s funk studio band, wah guitar licks, clavinet stabs, slap bass groove", excludeAdd: ["EDM", "trap", "heavy metal"] },
  { id: "grime-dubstep", label: "Grime & Dubstep", desc: "Dark half-time stomp, huge rumbling sub.", icon: "sub", accent: "#EF4444", bpm: 140, musicalKey: "C minor", genreGroup: "electronic", prompt: "dark grime and dubstep, sparse stomping half time beat, huge rumbling distorted sub", excludeAdd: ["country", "folk", "ballad"] },
  { id: "trap-drill", label: "Dark Trap / Drill", desc: "Sliding 808s, crisp hats, menacing bounce.", icon: "bolt", accent: "#EF4444", bpm: 140, musicalKey: "C minor", genreGroup: "rap", prompt: "dark hard hitting trap and drill hip hop, heavy sliding 808s, crisp rapid hi-hat rolls, sinister atmosphere", excludeAdd: ["country", "folk", "pop ballad", "acoustic"] },
  { id: "modern-pop-band", label: "Modern British Pop Band", desc: "Clean studio band, honest emotion, huge chorus.", icon: "band", accent: "#F59E0B", bpm: 78, musicalKey: "C major", genreGroup: "band", prompt: "modern British pop ballad with a full studio band, clean clear instrumentation, wide emotional dynamics", excludeAdd: ["EDM", "dubstep", "heavy metal", "trap", "autotune"] },
  { id: "ethereal-indie", label: "Ethereal Indie Ballad", desc: "Deep female voice, wide dreamy space, slow build.", icon: "moon", accent: "#A855F7", bpm: 80, musicalKey: "D minor", genreGroup: "chill", prompt: "ethereal indie electronic ballad, deep female contralto, spacious pads, slow build", excludeAdd: ["heavy metal", "trap", "punk"] },
  { id: "soulful-jungle", label: "Soulful Jungle", desc: "Chopped breaks, reggae sub, warm soul chords.", icon: "wave", accent: "#10B981", bpm: 168, musicalKey: "G minor", genreGroup: "electronic", prompt: "soulful 90s jungle, chopped breakbeats, rolling reggae sub, warm soul chords", excludeAdd: ["country", "heavy metal", "ballad"] },
  { id: "soul-piano-ballad", label: "Soul Piano Ballad", desc: "Slow felt piano, raw sadness, gentle brushes.", icon: "piano", accent: "#38BDF8", bpm: 72, musicalKey: "C minor", genreGroup: "band", prompt: "intimate melancholic soul piano ballad, felt piano, sparse brushed studio drums", excludeAdd: ["EDM", "trap", "heavy metal"] },
  { id: "dnb", label: "Drum & Bass", desc: "Fast rolling breaks, heavy sub pressure.", icon: "wave", accent: "#10B981", bpm: 174, musicalKey: "E minor", genreGroup: "electronic", prompt: "modern drum and bass, tight rolling breakbeats, deep sub bass pressure, high energy club sound", excludeAdd: ["slow", "ballad", "country", "acoustic"] },
  { id: "rnb-neosoul", label: "Neo-Soul / R&B", desc: "Warm Rhodes, swung pocket, lush chords.", icon: "keys", accent: "#A855F7", bpm: 84, musicalKey: "D minor", genreGroup: "pop", prompt: "warm neo-soul and modern R&B, swung pocket groove, lush jazz extended chords, intimate studio feel", excludeAdd: ["heavy metal", "EDM", "punk", "techno"] },
  { id: "alt-rock-funk", label: "Alt Rock / Funk Band", desc: "Tight pocket drums, funky rhythm, fiery guitar.", icon: "guitar", accent: "#EF4444", bpm: 108, musicalKey: "E minor", genreGroup: "band", prompt: "modern alternative rock and funk studio band, punchy tight rhythm section, expressive dynamics", excludeAdd: ["EDM", "trap", "autotune", "lo-fi"] },
  { id: "lofi-ambient", label: "Late-Night Chill / Ambient", desc: "Spacious textures, soft pulse, deep mood.", icon: "moon", accent: "#38BDF8", bpm: 76, musicalKey: "G minor", genreGroup: "chill", prompt: "atmospheric late night electronic chill, spacious stereo pads, warm analog texture, gentle hypnotic pulse", excludeAdd: ["screaming", "heavy metal", "aggressive"] },
];

export const VIBE_CHOICES: Choice[] = [
  { id: "dark-heavy", label: "Dark & Heavy", desc: "Low-lit, weighty, tense and powerful.", icon: "dark", accent: "#EF4444", prompt: "dark menacing atmosphere, heavy low-end weight, intense focused energy" },
  { id: "peak-club", label: "Peak-Time Club", desc: "Hands up, massive tension and release.", icon: "peak", accent: "#38BDF8", prompt: "peak time festival energy, explosive tension and release, wide mainstage lift" },
  { id: "heartbroken", label: "Raw & Heartbroken", desc: "Quiet ache that builds until it breaks.", icon: "heart", accent: "#F59E0B", prompt: "aching raw heartbreak, intimate vulnerable verses building to a cathartic climax" },
  { id: "hypnotic", label: "Hypnotic & Trippy", desc: "Locks your head in a trance-like loop.", icon: "spiral", accent: "#10B981", prompt: "hypnotic locked-in groove, subtle evolving ear candy, late night underground feel" },
  { id: "sensual-night", label: "Sensual & Late Night", desc: "Slow, warm, close and seductive.", icon: "moon", accent: "#A855F7", prompt: "sensual late night mood, slow warm groove, intimate close feel" },
  { id: "quirky-playful", label: "Quirky & Playful", desc: "Goofy sounds, humour, bouncy energy.", icon: "minimal", accent: "#38BDF8", prompt: "quirky playful humour, bouncy offbeat energy, cheeky sound design" },
  { id: "menacing-cold", label: "Menacing & Cold", desc: "Dark, tense, sharp street edge.", icon: "dark", accent: "#EF4444", prompt: "menacing cold atmosphere, tense sinister mood" },
  { id: "euphoric-release", label: "Euphoric Release", desc: "Tension breaks open into pure joy.", icon: "sun", accent: "#10B981", prompt: "euphoric release, uplifting emotional payoff" },
  { id: "triumphant", label: "Triumphant", desc: "Proud, winning, big anthemic finish.", icon: "peak", accent: "#F59E0B", prompt: "triumphant proud energy, big anthemic finish" },
  { id: "gritty-street", label: "Gritty & Raw", desc: "Concrete edge, no gloss, straight truth.", icon: "grit", accent: "#F59E0B", prompt: "gritty raw street attitude, dry punchy impact, unapologetic delivery" },
  { id: "warm-uplifting", label: "Warm & Uplifting", desc: "Bright hope, golden chords, open air.", icon: "sun", accent: "#10B981", prompt: "warm uplifting glow, open harmonic lift, hopeful emotional arc" },
  { id: "chaotic", label: "Chaotic & Unhinged", desc: "Fast turns, sharp hits, wild energy.", icon: "bolt", accent: "#A855F7", prompt: "ferocious high-voltage intensity, sudden dynamic turns, razor-sharp transients" },
];

export const BPM_CHOICES: Choice[] = [
  { id: "auto", label: "Let it choose", desc: "Use the best tempo for your genre.", icon: "spark", accent: "#10B981", prompt: "" },
  { id: "bpm-76", label: "Slow (76 BPM)", desc: "Ballads, late-night chill, heavy emotion.", icon: "moon", accent: "#38BDF8", bpm: 76, prompt: "76 BPM" },
  { id: "bpm-90", label: "Boom Bap (90 BPM)", desc: "Classic head-nod hip hop pocket.", icon: "boombox", accent: "#F59E0B", bpm: 90, prompt: "90 BPM" },
  { id: "bpm-112", label: "Funk Groove (112 BPM)", desc: "Bouncy mid-tempo band & funk swing.", icon: "guitar", accent: "#F59E0B", bpm: 112, prompt: "112 BPM" },
  { id: "bpm-128", label: "Club / Minimal (128 BPM)", desc: "Locked-in four-on-the-floor dance groove.", icon: "minimal", accent: "#10B981", bpm: 128, prompt: "128 BPM" },
  { id: "bpm-134", label: "Tech Trance (134 BPM)", desc: "Driving peak-time festival pace.", icon: "trance", accent: "#38BDF8", bpm: 134, prompt: "134 BPM" },
  { id: "bpm-140", label: "Trap / Grime (140 BPM)", desc: "Half-time stomp and fast hi-hat bounce.", icon: "bolt", accent: "#EF4444", bpm: 140, prompt: "140 BPM" },
  { id: "bpm-174", label: "Jungle / DnB (174 BPM)", desc: "High-speed rolling breakbeats.", icon: "wave", accent: "#10B981", bpm: 174, prompt: "174 BPM" },
];

export const KEY_CHOICES: Choice[] = [
  { id: "auto", label: "Let it choose", desc: "Use the best musical key for your genre.", icon: "spark", accent: "#10B981", prompt: "" },
  { id: "A minor", label: "A minor", desc: "Classic dark minor, clean sub notes.", icon: "keys", accent: "#38BDF8", musicalKey: "A minor", prompt: "A minor" },
  { id: "C minor", label: "C minor", desc: "Heavy dramatic minor, deep club punch.", icon: "dark", accent: "#EF4444", musicalKey: "C minor", prompt: "C minor" },
  { id: "D minor", label: "D minor", desc: "Emotional, soulful and moody.", icon: "heart", accent: "#A855F7", musicalKey: "D minor", prompt: "D minor" },
  { id: "E minor", label: "E minor", desc: "Guitar & sub friendly, gritty drive.", icon: "guitar", accent: "#F59E0B", musicalKey: "E minor", prompt: "E minor" },
  { id: "F minor", label: "F minor", desc: "Deep booming sub range for club systems.", icon: "sub", accent: "#10B981", musicalKey: "F minor", prompt: "F minor" },
  { id: "G minor", label: "G minor", desc: "Rich bass weight, hypnotic dark glow.", icon: "moon", accent: "#38BDF8", musicalKey: "G minor", prompt: "G minor" },
  { id: "C major", label: "C major", desc: "Open, honest, bright and uplifting.", icon: "sun", accent: "#F59E0B", musicalKey: "C major", prompt: "C major" },
  { id: "G major", label: "G major", desc: "Warm, anthemic and wide open.", icon: "peak", accent: "#10B981", musicalKey: "G major", prompt: "G major" },
];

export const SAMPLE_CHOICES: Choice[] = [
  { id: "scratch", label: "Fresh From Scratch", desc: "Build the whole track from this prompt.", icon: "spark", accent: "#10B981", prompt: "original studio composition built from scratch" },
  { id: "uploaded-audio-cut", label: "Uploaded Audio Cut", desc: "Upload your own cut audio clip into Suno.", icon: "chop", accent: "#F59E0B", prompt: "built around an uploaded cut audio clip" },
  { id: "phone-rec", label: "Record on Phone", desc: "Tap a rhythm, hum or record a room sound.", icon: "phone", accent: "#38BDF8", prompt: "built around a rhythmic phone-recorded sample motif" },
  { id: "audio-upload", label: "Upload Audio Clip", desc: "Drop your own stem or loop into Suno.", icon: "upload", accent: "#F59E0B", prompt: "built around an uploaded studio audio loop" },
  { id: "sample-track", label: "Sample Part of a Track", desc: "Chop a bar or texture and flip the beat.", icon: "chop", accent: "#A855F7", prompt: "built around a chopped musical sample loop flipped into a new groove" },
  { id: "hum-melody", label: "Hum a Melody", desc: "Hum the hook and let Suno build around it.", icon: "hum", accent: "#38BDF8", prompt: "arranged around a hummed vocal melody guide" },
  { id: "record-riff", label: "Record a Riff", desc: "Play a quick guitar, keys or synth riff.", icon: "riff", accent: "#F59E0B", prompt: "arranged around a recorded instrumental riff" },
  { id: "midi-notes", label: "Upload MIDI Notes", desc: "MIDI gives the notes, prompt gives the sound.", icon: "midi", accent: "#10B981", prompt: "following uploaded MIDI melody and chord notes with full studio sound design" },
  { id: "make-oneshot", label: "Make a Loop / One-Shot", desc: "Use Suno Sounds to craft a sample first.", icon: "loop", accent: "#A855F7", prompt: "anchored by custom-designed one-shot samples and tight percussion loops" },
];

export const DRUM_CHOICES: Choice[] = [
  { id: "boombap-drums", label: "Boom Bap Knock", desc: "Dusty punchy kick, cracking snare, swung hats.", icon: "drums", accent: "#F59E0B", prompt: "hard knocking dusty boom bap drums, punchy kick, crisp cracking snare, swung 16th hi-hats, subtle vinyl grit" },
  { id: "club-four", label: "Club Four-on-the-Floor", desc: "Layered punchy kick, 909 claps, crisp offbeat hats.", icon: "kick", accent: "#38BDF8", prompt: "layered punchy four-on-the-floor kick with sharp click and deep tuned body, 909 claps, crisp 16th hats, open offbeat hats, ride on drops" },
  { id: "minimal-clicks", label: "Clicky Minimal & Perc", desc: "Intricate micro-clicks, hard-panned perc loops.", icon: "perc", accent: "#10B981", prompt: "tight clicky intricate minimal percussion, ticking hats, hard-panned percussion loops left and right, crisp transient snap" },
  { id: "halftime-stomp", label: "Half-Time Stomp", desc: "Slow heavy stomp with massive space.", icon: "sub", accent: "#EF4444", prompt: "sparse stomping half time drums, heavy kick, crisp clap" },
  { id: "swung-mpc", label: "Swung MPC Pocket", desc: "Loose human swing, dusty drum machine groove.", icon: "drums", accent: "#F59E0B", prompt: "swung drum machine groove, unquantized human swing, dusty snare" },
  { id: "psy-offbeat", label: "Psy Offbeat Percussion", desc: "Crisp offbeat hats and rolling toms.", icon: "perc", accent: "#10B981", prompt: "crisp offbeat psytrance percussion, rolling toms, tight punchy kick" },
  { id: "drill-skip", label: "Drill Skip Hats", desc: "Skippy syncopated hats, off-beat snares.", icon: "bolt", accent: "#EF4444", prompt: "skippy syncopated drill hi hats, off-beat snares, half-time bounce" },
  { id: "brushed-ballad", label: "Brushed Ballad Kit", desc: "Soft studio brushes, gentle ghost notes.", icon: "kit", accent: "#38BDF8", prompt: "soft brushed studio drums, gentle ghost notes, warm kick" },
  { id: "ukg-shuffle", label: "UK Garage Shuffle", desc: "Shuffled swing, quick hats, snappy rims.", icon: "wave", accent: "#A855F7", prompt: "shuffling UK garage drums, swung hats, snappy rimshots" },
  { id: "trap-808-drums", label: "Trap / Drill Hats", desc: "Sharp clap, fast hat rolls, half-time snap.", icon: "bolt", accent: "#EF4444", prompt: "crisp trap drums, rapid triplet hi-hat rolls, sharp layered snare and rim, bouncy syncopated kick" },
  { id: "live-pocket", label: "Studio Kit in the Pocket", desc: "Tight human drummer, ghost notes, tasty fills.", icon: "kit", accent: "#F59E0B", prompt: "tight studio drummer deep in the pocket, crisp acoustic snare with ghost notes, warm punchy kick, tasteful tom fills" },
  { id: "breakbeat", label: "Rolling Breakbeats", desc: "Fast chopped breaks, tight snare rush.", icon: "wave", accent: "#10B981", prompt: "tight rolling chopped breakbeats, snappy crisp snare, fast shuffled ghost percussion" },
  { id: "sparse-pulse", label: "Minimal Sparse Pulse", desc: "Soft rim clicks, gentle sub thump, wide space.", icon: "moon", accent: "#38BDF8", prompt: "sparse understated percussion, soft brushed snare and rim clicks, deep gentle kick pulse" },
];

export const BASS_CHOICES: Choice[] = [
  { id: "rolling-sub", label: "Mono Sub + Rolling Bass", desc: "Deep centred sub under a gritty rolling mid-bass.", icon: "bass", accent: "#38BDF8", prompt: "rolling off-beat layered bassline, clean mono sub below 120 Hz, gritty distorted mid-bass" },
  { id: "vocoder-bass", label: "Talking Vocoder Bass", desc: "Bass that speaks vowel shapes and breathes.", icon: "vocoder", accent: "#A855F7", prompt: "vocoder talking bassline with vowel formant sweeps, oh ah ee shapes and breathy inhale exhale textures in the bass, mono sub underneath" },
  { id: "acid-303", label: "Acid 303 Squelch", desc: "Resonant filter slides and distorted stabs.", icon: "acid", accent: "#10B981", prompt: "distorted acid 303 bassline with resonant filter sweeps and biting stabs, solid mono sub foundation" },
  { id: "funk-bass-pro", label: "Funk Bass Pro", desc: "Real funk lines, ghost notes, octave pops.", icon: "fretless", accent: "#F59E0B", prompt: "expert funk bass player, syncopated funk lines, ghost notes, octave pops, locked to the drums" },
  { id: "slap-funk-bass", label: "Slap Funk Bass", desc: "Snappy thumb hits and popping octaves.", icon: "fretless", accent: "#F59E0B", prompt: "slap funk bass with snappy pops and thumb hits" },
  { id: "octave-jump-bass", label: "Octave-Jump Bass", desc: "Low notes jumping straight to high stabs.", icon: "wave", accent: "#38BDF8", prompt: "rolling bassline moving from low notes to high octave stabs" },
  { id: "growling-dubstep", label: "Growling Dubstep Bass", desc: "Heavy metallic growl, wobble and massive sub.", icon: "sub", accent: "#EF4444", prompt: "aggressive growling mid bass, metallic wobble, massive sub" },
  { id: "reggae-roller-sub", label: "Reggae Roller Sub", desc: "Deep rolling sub with slow heavy sway.", icon: "bass", accent: "#10B981", prompt: "deep rolling reggae sub bass, slow heavy sway" },
  { id: "melodic-upright", label: "Melodic Upright Bass", desc: "Warm walking upright groove, round tone.", icon: "keys", accent: "#F59E0B", prompt: "melodic upright bassline, warm round tone, walking groove" },
  { id: "rubbery-minimal", label: "Rubbery Minimal Bounce", desc: "Bouncy, elastic sub-bass that drives the room.", icon: "wave", accent: "#10B981", prompt: "rubbery bouncy minimal synth bassline, tight pitch bends, punchy mono sub" },
  { id: "fretless-chops", label: "Virtuoso Fretless Bass", desc: "Fluid melodic runs, harmonics, insane pocket.", icon: "fretless", accent: "#F59E0B", prompt: "virtuoso fretless electric bass with fluid melodic runs, singing harmonics, deep locked-in pocket" },
  { id: "booming-808", label: "Heavy Sliding 808", desc: "Deep tuned 808 glides that rattle the floor.", icon: "sub", accent: "#EF4444", prompt: "heavy tuned 808 sub bass with clean pitch slides, saturated upper harmonics for small speakers" },
  { id: "warm-analog-bass", label: "Warm Analog / Upright", desc: "Round, woody, musical bass foundation.", icon: "keys", accent: "#F59E0B", prompt: "warm round analog and acoustic bassline, deep musical sustain, tight low end" },
];

export const MELODY_CHOICES: Choice[] = [
  { id: "hook-motif", label: "Catchy Hook & Motif", desc: "One unforgettable phrase that anchors the track.", icon: "hook", accent: "#F59E0B", prompt: "memorable central hook and repeating musical motif" },
  { id: "call-response", label: "Call & Response", desc: "One line asks, a second voice or synth answers.", icon: "callresp", accent: "#38BDF8", prompt: "tight call and response phrasing between lead motif and answering stabs" },
  { id: "inv-call-response", label: "Inverted Call & Response", desc: "The answer flips upside-down against the call.", icon: "invert", accent: "#A855F7", prompt: "inverted call and response phrasing where the answering motif mirrors the lead in contrary motion" },
  { id: "main-counter", label: "Main + Counter Melody", desc: "Two melodies weaving around each other.", icon: "weave", accent: "#10B981", prompt: "expressive main melody interwoven with an independent contrapuntal counter melody" },
  { id: "inv-counter", label: "Inverted Melody & Counter", desc: "Flipped intervals and twisted counter-lines.", icon: "invert", accent: "#A855F7", prompt: "inverted main melody paired with inverted counter melody in clever contrary motion" },
  { id: "evolving-motif", label: "Evolving Motif", desc: "The hook shifts a little every single phrase.", icon: "wave", accent: "#38BDF8", prompt: "evolving motif that changes slightly every phrase" },
  { id: "hook-answer-fills", label: "Hook & Answer Fills", desc: "Short fills answer the hook in every gap.", icon: "callresp", accent: "#F59E0B", prompt: "main hook answered by short fills in every gap" },
  { id: "call-resp-oneshots", label: "Call & Response One-Shots", desc: "One sound calls, another answers left to right.", icon: "pan", accent: "#10B981", prompt: "call and response one-shots trading left and right" },
  { id: "piano-fx-dialogue", label: "Piano & Sound FX Dialogue", desc: "Dry piano stabs answered by crackles or hits.", icon: "piano", accent: "#A855F7", prompt: "dry piano stabs answered by crackle one-shots" },
  { id: "singalong-hook", label: "Simple Singalong Hook", desc: "Few notes, instant and easy to remember.", icon: "hook", accent: "#10B981", prompt: "simple memorable singalong hook" },
  { id: "psy-rolling-arp", label: "Psy Rolling Arp Hook", desc: "Fast repeating arpeggio with filter movement.", icon: "trance", accent: "#38BDF8", prompt: "fast repeating arpeggio hook with filter movement" },
  { id: "chord-prog", label: "Lush Chord Progression", desc: "Rich major 9th and 13th chords that carry emotion.", icon: "chords", accent: "#F59E0B", prompt: "lush harmonic progression with jazz-influenced major seventh, ninth and thirteenth chord extensions" },
  { id: "dissonance-tension", label: "Dissonance & Tension", desc: "Unresolved dark intervals that demand a drop.", icon: "tension", accent: "#EF4444", prompt: "dark dissonant intervals, suspended harmonic tension building pressure before release" },
  { id: "hypnotic-pluck", label: "Hypnotic Pluck Riff", desc: "Short rhythmic synth motif locked to the groove.", icon: "minimal", accent: "#10B981", prompt: "quirky plucky rhythmic synth motif, hypnotic repeating pattern with filter movement" },
];

export const TENSION_CHOICES: Choice[] = [
  { id: "tension-release", label: "Build & Release", desc: "Pull the harmony tight, then let it explode.", icon: "peak", accent: "#38BDF8", prompt: "controlled harmonic tension building into wide cathartic release" },
  { id: "suspended-tension", label: "Suspended Tension", desc: "Chords hang in the air before they land.", icon: "chords", accent: "#A855F7", prompt: "suspended chords holding tension before release" },
  { id: "chromatic-rise", label: "Chromatic Rise", desc: "Notes climb step by step building pressure.", icon: "sweep", accent: "#EF4444", prompt: "chromatic rising line building pressure" },
  { id: "dark-minor-pull", label: "Dark Minor Tension", desc: "Moody minor pull that keeps it uneasy.", icon: "dark", accent: "#EF4444", prompt: "dark minor tension, uneasy pull" },
  { id: "bright-major-lift", label: "Bright Major Lift", desc: "Chorus opens wide into bright major.", icon: "sun", accent: "#10B981", prompt: "bright major lift opening the chorus" },
  { id: "key-change-finale", label: "Key Change Finale", desc: "Final chorus lifts up a key for the climax.", icon: "peak", accent: "#F59E0B", prompt: "key change up on the final chorus" },
  { id: "dissonant-edge", label: "Dark Dissonant Edge", desc: "Slightly sinister, uneasy, gripping notes.", icon: "tension", accent: "#EF4444", prompt: "subtle dissonant passing tones and dark chromatic tension" },
  { id: "clean-direct", label: "Clean & Direct", desc: "Pure, clear hook with zero clutter.", icon: "spark", accent: "#10B981", prompt: "clean direct melodic phrasing with zero clutter" },
  { id: "call-resp-fills", label: "Call & Response Fills", desc: "Little answering licks in the gaps.", icon: "callresp", accent: "#F59E0B", prompt: "playful call and response fills answering every vocal or rhythmic gap" },
  { id: "inverted-twists", label: "Inverted Counter-Lines", desc: "Melodies flip direction on the repeat.", icon: "invert", accent: "#A855F7", prompt: "inverted melodic variations and contrary-motion counter-lines on repeats" },
  { id: "jazz-extensions", label: "Jazzy 9th & 13th Chords", desc: "Sophisticated, emotional harmonic colour.", icon: "chords", accent: "#F59E0B", prompt: "rich jazzy ninth and thirteenth chord voicings with fluid modulations" },
];

export const INSTRUMENT_CHOICES: Choice[] = [
  { id: "supersaw-acid", label: "Supersaw & Acid Synths", desc: "Squealing lead riffs, wide chords, 303 stabs.", icon: "synth", accent: "#38BDF8", genreGroup: "electronic", prompt: "aggressive squealing lead synth riff, wide supersaw chords, distorted acid stabs, gated 16th arpeggio" },
  { id: "supersaw-pads-plucks", label: "Supersaw Pads & Plucks", desc: "Big trance chords, short plucks, gated arp.", icon: "trance", accent: "#38BDF8", genreGroup: "electronic", prompt: "wide supersaw chords, short plucks, gated arpeggio" },
  { id: "minimal-modular", label: "Minimal Plucks & Bleeps", desc: "Quirky plucks, ping-pong bleeps, modular FX.", icon: "minimal", accent: "#10B981", genreGroup: "electronic", prompt: "quirky plucky modular synths, ping-pong stereo bleeps, dark atmospheric pads" },
  { id: "modular-foley", label: "Modular Bleeps & Foley", desc: "Quirky modular bleeps and sci-fi foley textures.", icon: "minimal", accent: "#A855F7", genreGroup: "electronic", prompt: "quirky modular bleeps, sci-fi foley textures" },
  { id: "dusty-keys-brass", label: "Dusty Keys & Horn Stabs", desc: "Warm Rhodes, dark piano chops, punchy brass.", icon: "keys", accent: "#F59E0B", genreGroup: "rap", prompt: "dusty chopped electric piano, dark minor piano stabs, gritty muted brass hits" },
  { id: "horn-stabs-brass", label: "Horn Stabs & Brass", desc: "Soulful horn stabs and punchy brass hits.", icon: "keys", accent: "#F59E0B", genreGroup: "rap", prompt: "soulful horn stabs, punchy brass hits" },
  { id: "dark-bells-pads", label: "Dark Bells & Eerie Pads", desc: "Haunting bells, cold pads, cinema tension.", icon: "moon", accent: "#A855F7", genreGroup: "rap", prompt: "haunting dark bells, cold wide synth pads, subtle plucked counter-lines" },
  { id: "wah-funk-gtr", label: "Wah Funk Guitar", desc: "Dirty wah guitar licks and bluesy bends.", icon: "guitar", accent: "#F59E0B", genreGroup: "band", prompt: "dirty wah funk guitar riff, bluesy bent notes" },
  { id: "clean-jazz-gtr", label: "Clean Jazz Guitar", desc: "Smooth jazzy clean chords and melodic licks.", icon: "guitar", accent: "#38BDF8", genreGroup: "band", prompt: "smooth jazzy clean guitar chords and riffs" },
  { id: "piano-virtuoso-gtr", label: "Grand Piano & Shred Guitar", desc: "Lush acoustic piano + funky rhythm & fiery lead.", icon: "guitar", accent: "#F59E0B", genreGroup: "band", prompt: "resonant acoustic grand piano, virtuoso rock guitarist playing funky muted rhythm and tasty melodic fills who holds back then unleashes one fiery solo" },
  { id: "solo-grand-piano", label: "Solo Grand Piano", desc: "Bright resonant acoustic grand with room depth.", icon: "piano", accent: "#38BDF8", genreGroup: "band", prompt: "solo acoustic grand piano with bright resonant timbre, lyrical right hand, arpeggiated left hand, lush sustain pedal" },
  { id: "felt-piano", label: "Felt Piano", desc: "Soft, close, warm emotional studio piano.", icon: "piano", accent: "#A855F7", genreGroup: "chill", prompt: "warm felt piano, soft close tone" },
  { id: "warm-rhodes", label: "Warm Rhodes", desc: "Soft vintage electric piano chords.", icon: "keys", accent: "#A855F7", genreGroup: "pop", prompt: "warm vintage Rhodes chords" },
  { id: "rhodes-clean-gtr", label: "Warm Rhodes & Clean Guitar", desc: "Silky electric keys, smooth muted guitar chords.", icon: "keys", accent: "#A855F7", genreGroup: "pop", prompt: "warm vintage electric piano, silky clean muted guitar chords, subtle analog synth shimmer" },
  { id: "orchestra-strings", label: "Cinematic Strings & Brass", desc: "Sweeping strings and deep orchestral swell.", icon: "strings", accent: "#EF4444", genreGroup: "chill", prompt: "cinematic orchestral strings, deep cellos, warm brass swells" },
  { id: "synth-band-hybrid", label: "Hybrid Synth + Studio Band", desc: "Punchy studio band fused with modern synths.", icon: "clash", accent: "#38BDF8", genreGroup: "pop", prompt: "hybrid studio band fused with modern analog synthesizers and textured pads" },
];

export const PERFORMANCE_CHOICES: Choice[] = [
  { id: "genre-pro-players", label: "Genre Pro Players", desc: "Every player plays like a master of the style.", icon: "pocket", accent: "#10B981", prompt: "players who are masters of the genre, real musical parts, never lazy filler" },
  { id: "tight-pocket", label: "Tight in the Pocket", desc: "Locked-in groove, surgical timing, real bounce.", icon: "pocket", accent: "#10B981", prompt: "tight locked-in pocket performance with surgical groove and natural human swing" },
  { id: "virtuoso-restraint", label: "Knows When Not to Shred", desc: "Taste first, holds back, then one fiery solo.", icon: "guitar", accent: "#F59E0B", prompt: "tasteful restraint, holds back, then one fiery solo" },
  { id: "human-swing", label: "Human Swing & Breaths", desc: "Loose timing, slight flaws, real breathing feel.", icon: "wave", accent: "#38BDF8", prompt: "natural human swing, slightly imperfect timing, breathing phrasing" },
  { id: "emotional-playing", label: "Emotional Playing", desc: "Lots of real feeling in the way the band plays.", icon: "heart", accent: "#F59E0B", prompt: "lots of emotion in the way the studio band plays" },
  { id: "behind-beat", label: "Behind the Beat", desc: "Laid-back, relaxed pocket with cool swagger.", icon: "moon", accent: "#A855F7", prompt: "laid-back behind the beat pocket" },
  { id: "rubato", label: "Rubato & Breathing", desc: "Tempo pushes and pulls with raw emotion.", icon: "wave", accent: "#38BDF8", prompt: "expressive rubato phrasing with fluid push and pull dynamics from pianissimo to forte" },
  { id: "deadpan-machine", label: "Deadpan & Machine-Tight", desc: "Cold, razor-sharp, hypnotic precision.", icon: "minimal", accent: "#38BDF8", prompt: "deadpan razor-sharp machine-tight precision, hypnotic quantized drive" },
  { id: "aggressive-drive", label: "Aggressive & Driving", desc: "Leaning forward, pushing every bar hard.", icon: "bolt", accent: "#EF4444", prompt: "aggressive forward-leaning performance, high-impact transients, relentless drive" },
];

export const VOCAL_TYPE_CHOICES: Choice[] = [
  { id: "instrumental", label: "Instrumental (No Vocals)", desc: "Pure music — instruments and beat take the lead.", icon: "inst", accent: "#10B981", isInstrumental: true, prompt: "instrumental" },
  { id: "deep-male", label: "Super Deep Male Voice", desc: "Very low, dark bass voice, deadpan and close.", icon: "mic", accent: "#38BDF8", prompt: "super deep male vocal, very low dark bass voice, close mic presence", excludeAdd: ["female vocals", "high pitched vocals"] },
  { id: "raw-female", label: "Raw Emotional Female", desc: "Honest, aching tone that cracks with real feeling.", icon: "mic-heart", accent: "#F59E0B", prompt: "female lead vocal, expressive raw tone, light conversational accent, aching fragile vulnerability", excludeAdd: ["male vocals", "autotune", "robotic vocals"] },
  { id: "male-rap", label: "Male Rapper", desc: "Clear cadence, sharp bars, commanding mic presence.", icon: "rap", accent: "#F59E0B", prompt: "confident male rapper, crisp articulate cadence, gravelly mature tone, tight rhythmic pocket", excludeAdd: ["singing pop", "opera"] },
  { id: "female-rap", label: "Female Rapper", desc: "Razor-sharp flow, fierce delivery, clear tone.", icon: "rap", accent: "#A855F7", prompt: "fierce female rapper, razor-sharp articulate flow, punchy tone, commanding presence", excludeAdd: ["opera"] },
  { id: "duet-contrast", label: "Two Voices (Duet)", desc: "Contrasting male & female voices trading lines.", icon: "duet", accent: "#38BDF8", isDuet: true, prompt: "duet with strong vocal contrast, deep gritty male voice at a measured pace trading lines with a bright agile female voice" },
  { id: "three-voices", label: "2 MCs + Hook Singer", desc: "Two contrasting rappers trading, singer on hook.", icon: "duet", accent: "#F59E0B", isDuet: true, prompt: "two contrasting male rappers trading bars with a soulful hook singer" },
  { id: "vintage-radio", label: "Vintage Radio Announcer", desc: "Old AM radio voice, filtered and proper.", icon: "mic", accent: "#38BDF8", prompt: "vintage radio announcer voice, AM radio filter, calm proper tone" },
  { id: "processed-character", label: "Processed Character Voice", desc: "Vocoder, formant shifted and stutter-gated.", icon: "vocoder", accent: "#A855F7", prompt: "heavily processed character voice, vocoder, formant shifted, stutter gated" },
  { id: "breathy-whisper", label: "Breathy Female Whisper", desc: "Soft spoken whisper right up on the mic.", icon: "mic-heart", accent: "#A855F7", prompt: "breathy female whispered spoken word" },
  { id: "backing-hook", label: "Backing Singers on Hook", desc: "Gritty or smooth soulful harmonies on the hook.", icon: "duet", accent: "#10B981", isDuet: true, prompt: "lead vocal supported by gritty soulful backing singers on the hook" },
  { id: "gang-chant", label: "Gang Chant Hook", desc: "Group chant, punchy call and answer.", icon: "rap", accent: "#EF4444", isDuet: true, prompt: "gang chant hook, call and response group chants" },
  { id: "vocal-chops", label: "Deadpan Vocal Chops", desc: "Short rhythmic pitched chops and delay throws.", icon: "chop", accent: "#10B981", isVocalChop: true, prompt: "short deadpan pitched-down vocal chops with telephone filter and delay throws, wordless vocal accents", excludeAdd: ["full verses", "ballad singing"] },
];

export const VOCAL_DELIVERY_CHOICES: Choice[] = [
  { id: "heartbroken-crack", label: "Heartbroken & Cracking", desc: "Tears in the voice, quiet verses, belted hook.", icon: "heart", accent: "#F59E0B", prompt: "voice cracking with real pain, breathy intimate verses, soaring heartbroken belted final chorus, subtle whispered ad-libs" },
  { id: "deadpan-close", label: "Deadpan & Close Mic", desc: "Low, dry, hypnotic spoken-word authority.", icon: "mic", accent: "#38BDF8", prompt: "deadpan close-mic spoken delivery, slow commanding pace, dry intimacy with sparse delay throws" },
  { id: "deadpan-pitched", label: "Deadpan Pitched-Down", desc: "Low, flat, slow spoken lines.", icon: "mic", accent: "#38BDF8", prompt: "deep pitched down male spoken voice, deadpan, slow" },
  { id: "laid-back-flow", label: "Laid-Back Behind the Beat", desc: "Smooth, relaxed flow sitting behind the pocket.", icon: "moon", accent: "#A855F7", prompt: "laid-back flow, behind the beat pocket" },
  { id: "flow-switches", label: "Flow Switches", desc: "Triplet runs, double-time bursts, constant shifts.", icon: "bolt", accent: "#F59E0B", prompt: "melodic flow switches, triplet runs, double-time bursts" },
  { id: "whispered-intimate", label: "Whispered & Intimate", desc: "Quiet, close, soft right beside the ear.", icon: "wave", accent: "#A855F7", prompt: "whispered intimate delivery, close mic" },
  { id: "belted-finale", label: "Belted Final Chorus", desc: "Holds back early, biggest voice at the end.", icon: "peak", accent: "#EF4444", prompt: "belting emotional final chorus" },
  { id: "natural-human", label: "Natural Human Voice", desc: "Audible breaths and small real flaws kept.", icon: "callresp", accent: "#10B981", prompt: "natural human vocals, audible breaths, small imperfections" },
  { id: "gritty-aggressive", label: "Gritty & Aggressive", desc: "Sharp, punchy, chest-out energy.", icon: "bolt", accent: "#EF4444", prompt: "aggressive gritty delivery, hard-hitting cadence, punchy emphatic ad-libs" },
  { id: "honest-chatty", label: "Honest & Conversational", desc: "Like telling the truth to a mate in a cab.", icon: "callresp", accent: "#10B981", prompt: "honest conversational phrasing, natural storytelling pace, clear diction, human breaths" },
  { id: "smooth-breathy", label: "Smooth & Breathy", desc: "Silky, effortless, warm studio closeness.", icon: "wave", accent: "#A855F7", prompt: "smooth breathy delivery, warm silky tone, delicate layered backing harmonies" },
  { id: "call-resp-energy", label: "Call & Response Energy", desc: "Lead line hits, backing ad-libs fire back.", icon: "duet", accent: "#38BDF8", prompt: "dynamic call and response vocal arrangement with punchy backing ad-libs answering key phrases" },
];

export const LYRICS_INPUT_CHOICES: Choice[] = [
  { id: "auto-lyrics", label: "Skip (Auto-Build)", desc: "Let Eight Track build clean section tags & lyrics.", icon: "spark", accent: "#10B981", prompt: "" },
  { id: "paste-lyrics", label: "Paste or Speak Lyrics", desc: "Use [square brackets] for cues, (round) for ad-libs.", icon: "edit", accent: "#38BDF8", prompt: "" },
];

export const STRUCTURE_CHOICES: Choice[] = [
  { id: "club-drop", label: "Club Build & Drop", desc: "DJ Intro → Groove → Breakdown → Build → Drop → Outro.", icon: "peak", accent: "#38BDF8", genreGroup: "electronic", prompt: "DJ friendly club arrangement with 32-bar intro, main groove, atmospheric breakdown, tense build, explosive drop and mixable outro" },
  { id: "two-era-clash", label: "Minimal Verse / Big Drop", desc: "Tight minimal verses exploding into mainstage drops.", icon: "clash", accent: "#A855F7", genreGroup: "electronic", prompt: "contrasting arrangement where tight hypnotic minimal verses build into huge wide mainstage drops" },
  { id: "dj-extended", label: "DJ Extended Mix", desc: "Long 32-bar intro, patient builds, long mixable outro.", icon: "trance", accent: "#38BDF8", genreGroup: "electronic", prompt: "extended DJ mix format, long intro and outro" },
  { id: "halftime-breakdowns", label: "Half-Time Breakdowns", desc: "Drops to heavy half-time, then snaps back full speed.", icon: "wave", accent: "#10B981", genreGroup: "electronic", prompt: "half time breakdowns into full speed rollers" },
  { id: "classic-song", label: "Classic Song Arc", desc: "Intro → Verse → Pre → Chorus → V2 → Bridge → Big Finale.", icon: "arc", accent: "#F59E0B", genreGroup: "band", prompt: "classic emotional song structure with intimate intro, verse, pre-chorus lift, big chorus, instrumental solo, stripped bridge and soaring final chorus" },
  { id: "solo-middle", label: "Solo in the Middle", desc: "Full instrumental solo spotlight in the centre.", icon: "guitar", accent: "#F59E0B", genreGroup: "band", prompt: "instrumental solo section in the middle" },
  { id: "key-change-final", label: "Key Change Final Chorus", desc: "Last chorus lifts up a key for the finale.", icon: "peak", accent: "#F59E0B", genreGroup: "pop", prompt: "key change up on the final chorus" },
  { id: "bridge-strips", label: "Bridge Strips Bare", desc: "Bridge drops right down to voice and one part.", icon: "moon", accent: "#A855F7", genreGroup: "band", prompt: "stripped bridge with voice and one instrument" },
  { id: "rap-cypher", label: "Rap Verses & Hooks", desc: "Intro → Verse 1 → Hook → Verse 2 → Hook → Switch-Up.", icon: "boombox", accent: "#F59E0B", genreGroup: "rap", prompt: "structured hip hop arrangement with hard intro, two sharp verses, anthemic hooks, late beat switch-up and clean outro" },
  { id: "beat-switch-late", label: "Beat Switch Late", desc: "Beat flips into a darker groove near the end.", icon: "clash", accent: "#EF4444", genreGroup: "rap", prompt: "late beat switch-up" },
  { id: "slow-crescendo", label: "Slow Burn Crescendo", desc: "Starts stripped bare and climbs to a huge peak.", icon: "wave", accent: "#10B981", genreGroup: "chill", prompt: "gradual slow-burn energy curve starting stripped bare and layering instruments to a massive emotional peak before fading out" },
];

export const TRICK_CHOICES: Choice[] = [
  { id: "mono-vortex", label: "Mono Vortex Before Drop", desc: "Mix collapses into a mono tunnel, then explodes wide.", icon: "vortex", accent: "#A855F7", prompt: "mix collapses into a mono vortex tunnel before the drop, one-beat silence, then stereo explodes wide" },
  { id: "low-end-cut", label: "Low End Cut Before Drop", desc: "Bass drops out on the last bar, then slams back.", icon: "gap", accent: "#EF4444", prompt: "low end cut in the last bar of the build, slammed back on the drop" },
  { id: "tape-stop", label: "Tape Stop Transition", desc: "Sound slows and dives in pitch at the turn.", icon: "tape", accent: "#F59E0B", prompt: "tape stop on the bass at the transition" },
  { id: "filter-close", label: "Filter Close Transition", desc: "Low-pass filter closes, then opens wide again.", icon: "sweep", accent: "#38BDF8", prompt: "low pass filter closing on the groove into the next section" },
  { id: "evolving-fx", label: "Evolving FX", desc: "A sound effect that grows across every phrase.", icon: "spiral", accent: "#A855F7", prompt: "evolving sound effect that changes every phrase" },
  { id: "ping-pong-delay", label: "Ping Pong Delay Throws", desc: "Echoes bounce cleanly left to right.", icon: "pan", accent: "#10B981", prompt: "ping pong delay throws bouncing left to right" },
  { id: "sidechain-pump", label: "Sidechain Pump", desc: "Bass and pads breathe rhythmically with the kick.", icon: "wave", accent: "#38BDF8", prompt: "tight sidechain pump, bass ducking under the kick" },
  { id: "reverse-swell", label: "Reverse Swell Into Section", desc: "Backwards swell pulls into the next part.", icon: "sweep", accent: "#F59E0B", prompt: "reverse swell leading into each new section" },
  { id: "filter-reverb", label: "Filter & Reverb Sweeps", desc: "Reverb blooms into breakdowns, snaps dry on drop.", icon: "sweep", accent: "#38BDF8", prompt: "automated filter cutoff sweeps on synths, lush reverb throws swelling into breakdowns then snapping bone dry on the drop" },
  { id: "hard-panned", label: "Hard-Panned Perc & Bleeps", desc: "Ping-pong bleeps and wide percussion L to R.", icon: "pan", accent: "#10B981", prompt: "hard-panned left and right percussion loops, ping-pong stereo bleeps, call-and-response ear-candy one-shots" },
  { id: "glitch-risers", label: "Glitch Stutters & Risers", desc: "Forward/reverse noise, snare rolls, glitch cuts.", icon: "glitch", accent: "#EF4444", prompt: "forward and reverse white noise risers, pitched snare rolls, glitch stutters, reverse cymbals and sub impacts" },
  { id: "one-beat-gap", label: "One-Beat Silence Slam", desc: "Everything cuts dead for one beat, then slams back.", icon: "gap", accent: "#F59E0B", prompt: "dramatic one-beat dead silence cut right before the chorus and drop slams back at full width" },
  { id: "minimal-fx", label: "Minimal FX Throughout", desc: "Few effects, clean air, lots of space.", icon: "moon", accent: "#10B981", prompt: "sparse minimal fx throughout" },
  { id: "natural-dynamics", label: "Pure Studio Dynamics", desc: "Real band swells from whisper quiet to full roar.", icon: "arc", accent: "#10B981", prompt: "wide natural dynamic curve shifting smoothly from delicate pianissimo passages to roaring forte peaks" },
];

export const TRICK_PLACEMENTS: Choice[] = [
  { id: "Before Drop 1", label: "Before Drop 1", desc: "Right at the build into the first big hit.", icon: "peak", accent: "#A855F7", prompt: "Before Drop 1" },
  { id: "Before Final Drop", label: "Before Final Drop", desc: "Save the biggest trick for the final climax.", icon: "bolt", accent: "#EF4444", prompt: "Before Final Drop" },
  { id: "Into Chorus", label: "Into Chorus", desc: "Leads right into the main hook or chorus.", icon: "hook", accent: "#F59E0B", prompt: "Into Chorus" },
  { id: "Breakdown", label: "Breakdown / Bridge", desc: "Hits in the quiet middle section.", icon: "moon", accent: "#38BDF8", prompt: "Breakdown" },
  { id: "Intro", label: "Intro", desc: "Sets the tone right from bar one.", icon: "spark", accent: "#10B981", prompt: "Intro" },
  { id: "Outro", label: "Outro", desc: "Closes the track out cleanly.", icon: "tape", accent: "#38BDF8", prompt: "Outro" },
  { id: "Throughout", label: "Throughout Track", desc: "Weaves across the whole arrangement.", icon: "wave", accent: "#10B981", prompt: "Throughout" },
];

export const MASTER_CHOICES: Choice[] = [
  { id: "snowflake-sig", label: "SnowFlake Signature Master", desc: "Mono sub <120Hz, clear mids, wide hard-panned FX.", icon: "vu", accent: "#38BDF8", prompt: "mono low end below 120 Hz, crystal clear mids, bright saturated highs, wide stereo, hard-panned fx, studio mix" },
  { id: "wide-clean-centre", label: "Wide Sides, Clean Centre", desc: "FX out wide, kick bass and lead vocal dead centre.", icon: "pan", accent: "#10B981", prompt: "hard-panned percussion and fx on the far sides, clean centre for kick, bass and lead vocal, studio mix" },
  { id: "vocal-front", label: "Vocal Front Master", desc: "Lead vocal clear and upfront, mix carved around it.", icon: "mic", accent: "#F59E0B", prompt: "lead vocal front and centre, clear pronunciation, mix carved around the vocal, backing on the sides, studio mix" },
  { id: "gritty-vocal-master", label: "Gritty Vocal Master", desc: "Parallel compression & light drive on the voice.", icon: "grit", accent: "#EF4444", prompt: "parallel compression and light drive for grit on the vocal, reverb and delay pushed to the sides, studio mix" },
  { id: "midside-club", label: "Mid/Side Club Master", desc: "Low end mono, bright air on sides, loud club punch.", icon: "vu", accent: "#38BDF8", prompt: "mid side master, mono low end, air added on the sides, loud club master, studio mix" },
  { id: "dynamic-song", label: "Dynamic Song Master", desc: "Keeps quiet and loud parts, hi-fi console clarity.", icon: "master", accent: "#10B981", prompt: "dynamic clean master, wide emotional range kept, polished hi-fi clarity, studio mix" },
  { id: "club-master", label: "Loud Club Master", desc: "Mono low end <120Hz, wide sides, peak punch.", icon: "vu", accent: "#38BDF8", prompt: "mono low end below 120 Hz, carved clear mids, bright saturated highs, wide stereo sides above 2 kHz, loud polished club master, studio mix" },
  { id: "warm-tape", label: "Warm Tape & Analog Glue", desc: "Rich harmonic warmth, gentle bus compression.", icon: "tape", accent: "#F59E0B", prompt: "warm analog tape saturation, gentle SSL bus glue compression, tight mono low end below 120 Hz, smooth highs, studio mix" },
  { id: "pop-polish", label: "Crystal Pop Studio Polish", desc: "Vocal up front, sparkling depth, radio clarity.", icon: "spark", accent: "#A855F7", prompt: "polished modern studio mix, upfront vocal clarity, warm moderate room reverb, mono low end below 120 Hz, bright detailed top end" },
  { id: "raw-underground", label: "Raw Punchy Underground", desc: "Gritty transients, dry punch, zero fluff.", icon: "grit", accent: "#EF4444", prompt: "raw punchy underground studio mix, dry forward drums, tight mono sub below 120 Hz, gritty harmonic saturation" },
];

export const STEPS: StepDef[] = [
  { id: "genre", track: 1, trackName: "Genre & Vibe", question: "What kind of track?", hint: "Sets the core sound.", choices: GENRE_CHOICES },
  { id: "vibe", track: 1, trackName: "Genre & Vibe", question: "What should it feel like?", hint: "Shapes the mood and energy.", choices: VIBE_CHOICES },
  { id: "bpm", track: 1, trackName: "Genre & Vibe", question: "Pick the tempo (BPM)", hint: "Or let Eight Track choose.", choices: BPM_CHOICES },
  { id: "musicalKey", track: 1, trackName: "Genre & Vibe", question: "Pick the musical key", hint: "Or let Eight Track choose.", choices: KEY_CHOICES },
  { id: "sample", track: 2, trackName: "Samples", question: "How are we starting?", hint: "Samples, audio cut, hum or scratch.", choices: SAMPLE_CHOICES },
  { id: "drums", track: 3, trackName: "Drums, Bass & Percussion", question: "Drums & percussion first", hint: "Build the groove foundation.", choices: DRUM_CHOICES },
  { id: "bass", track: 3, trackName: "Drums, Bass & Percussion", question: "Pick the bassline", hint: "Locks underneath your drums.", choices: BASS_CHOICES },
  { id: "melody", track: 4, trackName: "Melody & Hooks", question: "How does the melody move?", hint: "Hooks, call & response, counter-lines.", choices: MELODY_CHOICES },
  { id: "tension", track: 4, trackName: "Melody & Hooks", question: "Add a melodic twist?", hint: "Tension, dissonance or clean clarity.", choices: TENSION_CHOICES },
  { id: "instruments", track: 5, trackName: "Instruments & Performance", question: "Main instruments?", hint: "Best fits for your genre come first.", choices: INSTRUMENT_CHOICES },
  { id: "performance", track: 5, trackName: "Instruments & Performance", question: "How should they play?", hint: "Pro players, pocket, restraint or swing.", choices: PERFORMANCE_CHOICES },
  { id: "vocalType", track: 6, trackName: "Vocals & Lyrics", question: "Who is on the mic?", hint: "Solo, duet, 3 voices, chops or none.", choices: VOCAL_TYPE_CHOICES },
  { id: "vocalDelivery", track: 6, trackName: "Vocals & Lyrics", question: "Vocal delivery?", hint: "Emotion, tone, pace and ad-libs.", choices: VOCAL_DELIVERY_CHOICES },
  { id: "lyricsInput", track: 6, trackName: "Vocals & Lyrics", question: "Got your own lyrics?", hint: "Paste, speak or skip to auto-build.", choices: LYRICS_INPUT_CHOICES },
  { id: "structure", track: 7, trackName: "Structure & Tricks", question: "Pick the song shape", hint: "Order of verses, drops & breaks.", choices: STRUCTURE_CHOICES },
  { id: "tricks", track: 7, trackName: "Structure & Tricks", question: "Pick studio tricks (multi)", hint: "OK picks or removes a trick. Done is last.", choices: TRICK_CHOICES, multiPick: true },
  { id: "trickPlacement", track: 7, trackName: "Structure & Tricks", question: "Where does this trick go?", hint: "Place each trick on a section.", choices: TRICK_PLACEMENTS },
  { id: "master", track: 8, trackName: "Mix, Master & Output", question: "Final mix & master", hint: "SnowFlake pro layer runs automatically.", choices: MASTER_CHOICES },
];

export const WILDCARDS: Record<StepId, WildcardPick[]> = {
  genre: [
    { label: "Opera-Rave Clash", desc: "136 BPM dark club bass under dramatic choir stabs.", prompt: "dark 136 BPM warehouse techno colliding with dramatic cinematic minor choir stabs" },
    { label: "Jazz-Drill Hybrid", desc: "Sliding 808s under frantic bebop upright bass & sax.", prompt: "dark sliding drill hip hop fused with frantic late-night bebop jazz horns and brushed ride" },
  ],
  vibe: [
    { label: "Haunted Carnival 3AM", desc: "Eerie detuned charm over a massive sub.", prompt: "eerie haunted 3am tension with detuned music-box charm colliding with massive club weight" },
    { label: "Euphoric Breakdown", desc: "Crying in the strobe lights at peak volume.", prompt: "bittersweet euphoric heartbreak, tears in the strobe lights, colossal emotional release" },
  ],
  bpm: [
    { label: "Speed-Shift 122 to 144", desc: "Starts hypnotic house, ramps into frantic club pace.", prompt: "132 BPM with dramatic double-time acceleration on drops" },
  ],
  musicalKey: [
    { label: "F# Phrygian Dark", desc: "Exotic sinister half-step pull.", prompt: "F sharp minor with dark Phrygian tension" },
  ],
  sample: [
    { label: "Kitchen Spoon Percussion", desc: "Sample clinking glass & spoons into a tight loop.", prompt: "built around found-sound metallic kitchen percussion chopped into razor-sharp rhythmic loops" },
    { label: "Reversed Voicemail Chop", desc: "Slice a muffled voice note into a haunted motif.", prompt: "built around a reversed lo-fi phone voice memo chopped into a hypnotic melodic texture" },
  ],
  drums: [
    { label: "Half-Time to Double-Time Flip", desc: "Starts heavy half-time, snaps into frantic breaks.", prompt: "drums that morph from heavy half-time boom into frantic double-time chopped breakbeats on drops" },
    { label: "Industrial Foley Pocket", desc: "Heavy doors, chains and tight 909 kick.", prompt: "tight 909 kick fused with rhythmic industrial metallic foley snaps and hard-panned rim shots" },
  ],
  bass: [
    { label: "Breathing Monster Vocoder", desc: "Growling vowel bass that inhales before every bar.", prompt: "growling vocoder talking bassline sweeping deep ooh-aah-eee formants with sharp audible inhales before every downbeat" },
    { label: "Octave-Jumping Acid Fuzz", desc: "Screaming 303 jumping two octaves mid-bar.", prompt: "screaming distorted acid bassline making sudden two-octave glides over a brick-solid mono sub" },
  ],
  melody: [
    { label: "Upside-Down Canon", desc: "Main hook plays backwards & inverted underneath.", prompt: "hypnotic main motif answered simultaneously by its own inverted mirror counter-melody in contrary motion" },
    { label: "Microtonal Earworm", desc: "Bent pitch-wheel lead that refuses to sit still.", prompt: "unhinged pitch-bent lead motif with eerie quarter-tone slides locking back into a huge minor hook" },
  ],
  tension: [
    { label: "Shepard-Tone Spiral", desc: "Feels like it rises forever before snapping.", prompt: "endlessly rising Shepard-tone harmonic tension spiralling upward until a sudden drop release" },
    { label: "Tritone Alarm Stabs", desc: "Nasty tritone stabs answering the main hook.", prompt: "sharp dissonant tritone horn and synth stabs answering the main riff in inverted call and response" },
  ],
  instruments: [
    { label: "Distorted Harpsichord & 303", desc: "Baroque pluck smashed through club acid.", prompt: "saturated baroque harpsichord plucks colliding with distorted 303 acid synths and wide sub" },
    { label: "Talk-Box + Bowed Cello", desc: "Funky robotic talk-box trading licks with raw cello.", prompt: "funky analog talk-box synth trading aggressive phrases with a dark close-mic bowed cello" },
  ],
  performance: [
    { label: "Drunk Swung Pocket", desc: "Off-grid human stagger that hits dead hard.", prompt: "deeply unquantized staggered human swing that drags then snaps hard onto every downbeat" },
    { label: "Whisper to Riot", desc: "Pin-drop quiet playing that detonates without warning.", prompt: "extreme dynamic contrast moving from pin-drop delicate playing to sudden ferocious full-band detonation" },
  ],
  vocalType: [
    { label: "Sub-Bass Whisper + Choir", desc: "Ice-cold bass voice answered by huge distant choir.", prompt: "ice-cold super deep whispered male lead answered by a haunting wide cinematic choir in call and response" },
    { label: "Telephone Megaphone Duel", desc: "Two voices fighting through gritty megaphone distortion.", prompt: "duet of gritty megaphone-filtered male voice and razor-sharp dry female voice trading rapid lines" },
  ],
  vocalDelivery: [
    { label: "Laughing Through Tears", desc: "Half-smiling, half-breaking on every punchline.", prompt: "unhinged emotional delivery hovering between wry dark humour and voice-cracking heartbreak" },
    { label: "Accelerating Spoken Cadence", desc: "Relentless speeding spoken flow into a dead stop.", prompt: "relentless accelerating spoken cadence building breathless speed before dropping to a dead whisper" },
  ],
  lyricsInput: [
    { label: "Skip (Auto-Build)", desc: "Let Eight Track craft crisp original lines.", prompt: "" },
  ],
  structure: [
    { label: "Fake-Out Double Drop", desc: "Tiny music-box tease, fake drop, then the real monster.", prompt: "fake-out arrangement with a tiny stripped tease, false mini-drop, one-bar silence, then a colossal real drop" },
    { label: "Beat Switch Mid-Song", desc: "Halfway through, the whole tempo & genre flips.", prompt: "dramatic mid-track beat switch cutting the groove dead and dropping into a darker half-time finale" },
  ],
  tricks: [
    { label: "Black-Hole Mono Implosion", desc: "Tape-stop pitch dive into mono vortex, then detonation.", prompt: "tape-stop pitch dive sucking the entire mix into a narrow mono vortex, one beat of dead silence, then full-width stereo detonation" },
    { label: "Reverse-Room Echo Slam", desc: "Ghostly backwards reverb pulls you into every snare.", prompt: "ghostly reverse reverb pre-echoes pulling into every snare hit with hard-panned glitch stutters" },
  ],
  trickPlacement: [
    { label: "Before Final Drop", desc: "Throw it right before the climax.", prompt: "Before Final Drop" },
  ],
  master: [
    { label: "Warehouse PA Pressure", desc: "Sub-heavy, clipped transients, huge room width.", prompt: "heavy warehouse club master, soft-clipped punchy kick peaks, brick-solid mono low end below 120 Hz, wide sizzling highs, studio mix" },
    { label: "Hyper-Intimate Binaural", desc: "Dry whisper-close centre, huge 3D wraparound sides.", prompt: "hyper-intimate studio mix, bone-dry close centre, wide 3D stereo wraparound effects above 2 kHz, tight mono sub below 120 Hz" },
  ],
};

export const TWEAK_CHOICES: { id: "darker" | "push" | "brighter" | "strip" | "space" | "custom"; label: string; desc: string; icon: string; accent: string; cueAdd: string }[] = [
  { id: "darker", label: "Darker", desc: "Lower filter, heavier sub, moodier edge.", icon: "dark", accent: "#EF4444", cueAdd: "darker tone, lower filter, heavier low end" },
  { id: "push", label: "Push It Harder", desc: "More drive, bigger energy, punchier hits.", icon: "bolt", accent: "#F59E0B", cueAdd: "pushed harder, heavier drive, maximum impact" },
  { id: "brighter", label: "Brighter", desc: "Open the highs, lift the chords and air.", icon: "sun", accent: "#38BDF8", cueAdd: "brighter open highs, lifted harmonic energy" },
  { id: "strip", label: "Strip It Back", desc: "Drop layers out, make it raw and sparse.", icon: "moon", accent: "#10B981", cueAdd: "stripped back, sparse minimal layers, raw focus" },
  { id: "space", label: "More Space", desc: "Wider reverb tail, breathing room, echoes.", icon: "wave", accent: "#A855F7", cueAdd: "wider stereo space, longer reverb tail, breathing room" },
  { id: "custom", label: "Something else", desc: "Type or speak your own tweak for this section.", icon: "edit", accent: "#38BDF8", cueAdd: "" },
];

export function getChoicesForStep(stepId: StepId, genreId?: string): Choice[] {
  const step = STEPS.find((s) => s.id === stepId);
  if (!step) return [SOMETHING_ELSE];
  let list = [...step.choices];

  if (genreId && (stepId === "instruments" || stepId === "structure")) {
    const genre = GENRE_CHOICES.find((g) => g.id === genreId);
    const group = genre?.genreGroup;
    if (group) {
      const primary = list.filter((c) => c.genreGroup === group);
      const rest = list.filter((c) => c.genreGroup !== group);
      list = [...primary, ...rest];
    }
  }

  if (stepId === "lyricsInput" || stepId === "trickPlacement") {
    return list;
  }
  if (step.multiPick) {
    // v7: repeat the Done card after every 4 tricks, and keep it last, so Done is never more than 4 taps away.
    const out: Choice[] = [];
    list.forEach((c, i) => {
      out.push(c);
      if ((i + 1) % 4 === 0 && i + 1 < list.length) out.push(DONE_MOVE_ON);
    });
    return [...out, SOMETHING_ELSE, DONE_MOVE_ON];
  }
  return [...list, SOMETHING_ELSE];
}

export function getActiveSteps(vocalType?: string, trickCount = 0): StepDef[] {
  return STEPS.filter((s) => {
    if (vocalType === "instrumental" && (s.id === "vocalDelivery" || s.id === "lyricsInput")) {
      return false;
    }
    if (s.id === "trickPlacement" && trickCount === 0) {
      return false;
    }
    return true;
  });
}
