import {
  BASS_CHOICES, DRUM_CHOICES, GENRE_CHOICES, INSTRUMENT_CHOICES, MASTER_CHOICES,
  MELODY_CHOICES, PERFORMANCE_CHOICES, SAMPLE_CHOICES, STRUCTURE_CHOICES,
  TENSION_CHOICES, TRICK_CHOICES, TWEAK_CHOICES, VIBE_CHOICES,
  VOCAL_DELIVERY_CHOICES, VOCAL_TYPE_CHOICES,
} from "./data";
import { AppState, BuiltOutput, Choice, StepId, TrackSection } from "./types";

const NO_LIVE_EXCLUDE = [
  "live performance",
  "live recording",
  "crowd noise",
  "applause",
  "concert",
  "audience",
];

function findChoice(list: Choice[], id?: string): Choice | undefined {
  return list.find((c) => c.id === id);
}

function getPromptText(state: AppState, stepId: StepId, list: Choice[], fallbackIdx = 0): { label: string; prompt: string; choice?: Choice } {
  const wild = state.wildcards[stepId];
  if (wild) return { label: wild.label, prompt: wild.prompt };
  const pickedId = state.picks[stepId];
  if (pickedId === "custom" && state.customs[stepId]?.trim()) {
    const txt = state.customs[stepId]!.trim();
    return { label: txt, prompt: txt };
  }
  const found = findChoice(list, pickedId) || list[fallbackIdx];
  return { label: found.label, prompt: found.prompt, choice: found };
}

function clampCommaList(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const parts = text.split(", ");
  let out = "";
  for (const p of parts) {
    const next = out ? out + ", " + p : p;
    if (next.length > maxLen) break;
    out = next;
  }
  return out || text.slice(0, maxLen).trim();
}

function makeTitle(genreId?: string, vibeId?: string, customTitle?: string): string {
  if (customTitle && customTitle.trim()) return customTitle.trim().slice(0, 78);
  const map: Record<string, string> = {
    boombap: "Concrete Pulse",
    "dutch-minimal-clash": "Voltage Tunnel",
    "hitech-minimal": "Signal Shift",
    "dutch-trance": "Static Horizon",
    "trap-drill": "Midnight Perimeter",
    "modern-pop-band": "Quiet Side of the Room",
    dnb: "Velocity Grid",
    "rnb-neosoul": "After Hours Glow",
    "alt-rock-funk": "Pocket Riot",
    "lofi-ambient": "Low Tide Signal",
  };
  const vibeSuffix: Record<string, string> = {
    "dark-heavy": " (Dark Cut)",
    "peak-club": " (Mainstage Mix)",
    heartbroken: " (Broken Heart)",
    chaotic: " (Overdrive)",
  };
  const base = (genreId && map[genreId]) || "Eight Track Session";
  const suffix = vibeId && vibeSuffix[vibeId] ? vibeSuffix[vibeId] : "";
  return (base + suffix).slice(0, 78);
}

function getSampleTip(sampleId?: string): string {
  switch (sampleId) {
    case "phone-rec": return "Start from Audio: record your phone idea into Suno Upload Audio and set Audio Influence to taste.";
    case "audio-upload": return "Start from Audio: upload your stem or loop (up to 8 min on Pro/Premier) before generating.";
    case "sample-track": return "Sample Flip: upload the short bar you want to chop, then use v6.1 to build the beat around it.";
    case "hum-melody": return "Hum Guide: record your hummed melody on phone, upload it in Suno, and keep Variety low.";
    case "record-riff": return "Riff Start: record your guitar, synth or keys riff clean, upload it, and let the prompt add the band.";
    case "midi-notes": return "MIDI Start: upload your MIDI file in Suno Simple mode (desktop web) — MIDI gives the notes, prompt gives the sound.";
    case "make-oneshot": return "Suno Sounds: generate your one-shot or percussion loop first with BPM & key, then drop it in.";
    default: return "Fresh Prompt: paste Style, Lyrics and Exclude into Suno Advanced mode.";
  }
}

function buildSections(
  state: AppState,
  structId: string,
  vocalId: string,
  isVocoderBass: boolean,
  isVortex: boolean
): TrackSection[] {
  const isInst = vocalId === "instrumental";
  const isDuet = vocalId === "duet-contrast";
  const isChop = vocalId === "vocal-chops";
  const isDeepMale = vocalId === "deep-male";
  const isRawFemale = vocalId === "raw-female";
  const isRap = vocalId === "male-rap" || vocalId === "female-rap";

  const bassIntroCue = isVocoderBass
    ? "vocoder talking bass enters, slow vowel sweeps oh to ah, soft breathy exhales"
    : "mono sub and rolling bassline lock in";

  const buildCue = isVortex
    ? "snare roll rising, mix collapses into a mono vortex tunnel, low end cut, one-beat silence gap"
    : "riser climbing, filter opening, tension peaking before the drop";

  const dropCue = isVortex
    ? "huge impact, stereo explodes full wide, full lead riff and heavy mono sub"
    : "full impact, wide stereo drop, driving bass and main hook";

  const v1Tag = isDuet
    ? "deep gritty male voice, measured pace"
    : isDeepMale
    ? "super deep male voice, deadpan, close mic"
    : isRawFemale
    ? "fragile female vocal, close mic, soft piano"
    : isRap
    ? "tight pocket rap flow, clear dry mic"
    : "main groove locking in";

  const v2Tag = isDuet
    ? "bright agile female voice, sharper pace"
    : isDeepMale
    ? "super deep male voice, slow, menacing"
    : isRawFemale
    ? "female vocal building, voice starting to crack"
    : isRap
    ? "faster cadence, double-time pocket switch"
    : "second layer enters, counter-melody weaving in";

  const chorusTag = isDuet
    ? "both voices, call and response, full band wide"
    : isRawFemale
    ? "full band enters, voice breaking with raw emotion"
    : isDeepMale
    ? "super deep male voice, commanding, wide synths"
    : isRap
    ? "anthemic hook, punchy backing ad-libs, full beat"
    : "main hook, full energy, wide stereo";

  const verse1Lines = isInst ? [] : isChop ? ["(Sig... sig-sig-signal...)"] : isDeepMale
    ? ["Feel the low end", "Pulling through the floor", "Lock the channel in", "Open up the door"]
    : isRawFemale
    ? ["I told my mates that I was doing fine", "I got good at saying it most of the time", "Your keys are still sitting right beside the frame", "Funny how the silence still calls out your name"]
    : ["Eight red lights glowing in the dark room", "Kick hits heavy like a midnight storm", "No fake gloss, every bar sits tight", "Built from the basement to the mainstage light"];

  const chorusLines = isInst ? [] : isChop ? ["(Feel the voltage rising...)"] : isDeepMale
    ? ["Turn the dial down", "Let the tunnel close", "(Breathe)"]
    : isRawFemale
    ? ["You took the quiet when you walked out the door", "I do not know what I am waiting here for", "Still leaving lights on down the empty hall", "Holding onto echoes while the shadows fall"]
    : ["Lock it in the pocket, let the low end roll", "(Roll it!) Every single channel under full control", "Pull it to the centre till the tension breaks", "Watch the whole room move when the drop awakes"];

  const verse2Lines = isInst ? [] : isChop ? ["(Move... move-move-move...)"] : isDeepMale
    ? ["Counter-line answers", "Shadow in the bass", "Hold the narrow line", "Then explode the space"]
    : isRawFemale
    ? ["Saw you walking past the station last week", "Had a hundred words that I could not speak", "I play it calm when somebody asks how I am", "Then stare out the window in the back of the cab"]
    : ["Flip the counter melody, invert the line", "Tight in the pocket, never off of time", "Hard-panned perc dancing left to right", "One beat of silence then we ignite"];

  const bridgeLines = isInst ? [] : isChop ? ["(Rise...)"] : isDeepMale
    ? ["Hold your breath", "Now let it go"]
    : isRawFemale
    ? ["I would trade it all for one more ordinary night", "Standing in the doorway in the amber light"]
    : ["Strip the drums away, let the tension climb", "One last count before we cross the line"];

  let sections: TrackSection[];
  if (structId === "club-drop" || structId === "two-era-clash") {
    sections = [
      { name: "Intro", cue: "DJ friendly, punchy kick and crisp hats, hard-panned perc", lines: [] },
      { name: "Bass Entry", cue: bassIntroCue, lines: isChop ? ["(Vol... vol-voltage...)"] : [] },
      { name: "Groove", cue: isInst ? "tight hypnotic groove, main motif teasing through filter" : v1Tag, lines: verse1Lines },
      { name: "Breakdown", cue: "kick drops out, wide dark pads, inverted counter-melody teased", lines: bridgeLines },
      { name: "Build", cue: buildCue, lines: isDeepMale ? ["Breathe"] : [] },
      { name: "Drop", cue: dropCue, lines: isVocoderBass ? [] : isChop ? ["(Feel the voltage)"] : chorusLines.slice(0, 2) },
      { name: "Groove 2", cue: isInst ? "full groove rolling, call and response stabs" : v2Tag, lines: verse2Lines },
      { name: "Final Drop", cue: "biggest impact, all layers locked, wide stereo climax", lines: isChop ? ["(Rise...)"] : [] },
      { name: "Outro", cue: "DJ friendly, elements strip back every 8 bars, filter closing", lines: [] },
    ];
  } else if (structId === "rap-cypher") {
    sections = [
      { name: "Intro", cue: "dusty sample motif, drums drop in hard", lines: isInst ? [] : ["(Check the levels, eight tracks live)"] },
      { name: "Verse 1", cue: v1Tag, lines: verse1Lines },
      { name: "Hook", cue: chorusTag, lines: chorusLines },
      { name: "Verse 2", cue: v2Tag, lines: verse2Lines },
      { name: "Hook", cue: chorusTag + ", bigger energy", lines: chorusLines },
      { name: "Switch-Up", cue: isVortex ? buildCue : "beat flips darker, stripped drums and heavy bass", lines: bridgeLines },
      { name: "Outro", cue: "drums ride out clean, final motif fades", lines: [] },
    ];
  } else if (structId === "slow-crescendo") {
    sections = [
      { name: "Intro", cue: "stripped bare, solo motif, quiet room depth", lines: [] },
      { name: "Part 1", cue: v1Tag, lines: verse1Lines },
      { name: "Lift", cue: bassIntroCue + ", tension steadily rising", lines: [] },
      { name: "Part 2", cue: v2Tag + ", counter-melody enters", lines: verse2Lines },
      { name: "Build", cue: buildCue, lines: bridgeLines },
      { name: "Climax", cue: dropCue + ", maximum emotional peak", lines: chorusLines },
      { name: "Outro", cue: "layers fall away gently into silence", lines: [] },
    ];
  } else {
    sections = [
      { name: "Intro", cue: "intimate opening motif, rubato feel, warm space", lines: [] },
      { name: "Verse 1", cue: v1Tag, lines: verse1Lines },
      { name: "Pre-Chorus", cue: "bass slides in, drums build subtle tension", lines: bridgeLines.slice(0, 1) },
      { name: "Chorus", cue: chorusTag, lines: chorusLines },
      { name: "Verse 2", cue: v2Tag, lines: verse2Lines },
      { name: "Solo", cue: "expressive lead solo, starts restrained then unleashes fire", lines: [] },
      { name: "Bridge", cue: "band strips bare, intimate raw space", lines: bridgeLines },
      { name: "Final Chorus", cue: isVortex ? "one-beat silence then full band explodes wide" : chorusTag + ", highest peak", lines: chorusLines },
      { name: "Outro", cue: "band falls away, final sustained chord fades cleanly", lines: [] },
    ];
  }

  for (const tw of state.tweaks) {
    const target = sections[tw.sectionIndex];
    if (!target) continue;
    const preset = TWEAK_CHOICES.find((t) => t.id === tw.tweakId);
    const addition = tw.tweakId === "custom" ? (tw.customText || "").trim() : preset?.cueAdd || "";
    if (addition) {
      target.cue = target.cue + ", " + addition;
    }
  }
  return sections;
}

export function buildOutput(state: AppState): BuiltOutput {
  const genre = getPromptText(state, "genre", GENRE_CHOICES, 0);
  const vibe = getPromptText(state, "vibe", VIBE_CHOICES, 0);
  const sample = getPromptText(state, "sample", SAMPLE_CHOICES, 0);
  const drums = getPromptText(state, "drums", DRUM_CHOICES, 0);
  const bass = getPromptText(state, "bass", BASS_CHOICES, 0);
  const melody = getPromptText(state, "melody", MELODY_CHOICES, 0);
  const tension = getPromptText(state, "tension", TENSION_CHOICES, 0);
  const instruments = getPromptText(state, "instruments", INSTRUMENT_CHOICES, 0);
  const performance = getPromptText(state, "performance", PERFORMANCE_CHOICES, 0);
  const vocalType = getPromptText(state, "vocalType", VOCAL_TYPE_CHOICES, 0);
  const vocalDelivery = getPromptText(state, "vocalDelivery", VOCAL_DELIVERY_CHOICES, 0);
  const structure = getPromptText(state, "structure", STRUCTURE_CHOICES, 0);
  const tricks = getPromptText(state, "tricks", TRICK_CHOICES, 0);
  const master = getPromptText(state, "master", MASTER_CHOICES, 0);

  const genreChoice = genre.choice || GENRE_CHOICES[0];
  const bpm = genreChoice.bpm || 120;
  const musicalKey = genreChoice.musicalKey || "A minor";
  const isInst = Boolean(vocalType.choice?.isInstrumental);
  const isDuet = Boolean(vocalType.choice?.isDuet);
  const isVocalChop = Boolean(vocalType.choice?.isVocalChop);

  const title = makeTitle(state.picks.genre, state.picks.vibe, state.customTitle);

  const styleParts: string[] = [
    genre.prompt,
    bpm + " BPM",
    musicalKey,
    vibe.prompt,
    drums.prompt,
    bass.prompt,
    melody.prompt,
    tension.prompt,
    instruments.prompt,
    performance.prompt,
  ];

  if (!isInst) {
    styleParts.push(vocalType.prompt);
    if (!isVocalChop) styleParts.push(vocalDelivery.prompt);
  }
  styleParts.push(tricks.prompt);
  styleParts.push(master.prompt);
  if (state.monoMode && !styleParts.join(", ").toLowerCase().includes("studio mix")) {
    styleParts.push("studio mix, clean studio recording");
  }
  if (isInst) styleParts.push("instrumental");

  const style = clampCommaList(styleParts.filter(Boolean).join(", "), 1000);

  const sections = buildSections(
    state,
    state.picks.structure || structure.choice?.id || "club-drop",
    state.picks.vocalType || vocalType.choice?.id || "instrumental",
    state.picks.bass === "vocoder-bass",
    state.picks.tricks === "mono-vortex"
  );

  const lyricsBlocks: string[] = [];
  if (isInst) lyricsBlocks.push("[Instrumental]");
  for (const sec of sections) {
    const cleanCue = sec.cue.length > 110 ? sec.cue.slice(0, 107).trim() + "..." : sec.cue;
    const tagLine = "[" + sec.name + ", " + cleanCue + "]";
    if (sec.lines.length > 0) lyricsBlocks.push(tagLine + "\n" + sec.lines.join("\n"));
    else lyricsBlocks.push(tagLine);
  }
  lyricsBlocks.push("[End]");
  const lyrics = lyricsBlocks.join("\n\n").slice(0, 5000);

  const excludeSet = new Set<string>(NO_LIVE_EXCLUDE);
  for (const item of genreChoice.excludeAdd || []) excludeSet.add(item);
  if (!isDuet && !isVocalChop && vocalType.choice?.excludeAdd) {
    for (const item of vocalType.choice.excludeAdd) excludeSet.add(item);
  }
  if (isInst) {
    excludeSet.add("singing");
    excludeSet.add("rapping");
  }
  excludeSet.add("muddy mix");
  const exclude = clampCommaList(Array.from(excludeSet).join(", "), 1000);

  const sampleTip = getSampleTip(state.picks.sample);
  const sunoTip = "v6.1 + Variety 0 follows the plan · v6.1-wild explores melodies · Check the last 30s";

  const packLines: string[] = [
    "EIGHT TRACK — GEMINI LAYER PACK",
    "Title: " + title,
    "Specs: " + genre.label + " | " + bpm + " BPM | " + musicalKey + " | " + vibe.label,
    "",
    "INSTRUCTIONS FOR GEMINI:",
    "Write one clean, spaced-out prompt for each of the 9 layers below.",
    "Keep the exact same BPM (" + bpm + "), key (" + musicalKey + "), and mood (" + vibe.label + ") across all layers.",
    "Never use artist or song names. Never include live, crowd, or audience sounds.",
    "",
    "LAYER 1 — SAMPLES & START POINT: " + sample.label + " (" + sample.prompt + ")",
    "LAYER 2 — DRUMS & PERCUSSION: " + drums.label + " (" + drums.prompt + ")",
    "LAYER 3 — BASS FOUNDATION: " + bass.label + " (" + bass.prompt + ")",
    "LAYER 4 — MELODY, HOOKS & TENSION: " + melody.label + " + " + tension.label + " (" + melody.prompt + "; " + tension.prompt + ")",
    "LAYER 5 — INSTRUMENTS & PERFORMANCE: " + instruments.label + " played " + performance.label + " (" + instruments.prompt + "; " + performance.prompt + ")",
    "LAYER 6 — VOCALS: " + vocalType.label + (!isInst && !isVocalChop ? " — " + vocalDelivery.label : "") + " (" + vocalType.prompt + ")",
    "LAYER 7 — FX, WIDTH & TRICKS: " + tricks.label + " (" + tricks.prompt + ")",
    "LAYER 8 — ARRANGEMENT: " + structure.label + " (" + sections.map((s) => s.name).join(" -> ") + ")",
    "LAYER 9 — MIX & MASTER: " + master.label + " (" + master.prompt + ")",
  ];
  if (state.tweaks.length > 0) {
    packLines.push("", "SECTION TWEAKS APPLIED:");
    for (const t of state.tweaks) {
      packLines.push("- " + t.sectionName + ": " + t.tweakLabel + (t.customText ? " (" + t.customText + ")" : ""));
    }
  }
  packLines.push(
    "",
    "--- READY-TO-PASTE SUNO v6.1 ---",
    "TITLE: " + title,
    "",
    "STYLE (" + style.length + "/1000):",
    style,
    "",
    "LYRICS / STRUCTURE (" + lyrics.length + "/5000):",
    lyrics,
    ""
  );
  if (state.monoMode) {
    packLines.push("(Mono Mode Advanced ON — Exclude box omitted; studio steering is in Style box)");
  } else {
    packLines.push("EXCLUDE (" + exclude.length + "/1000):", exclude);
  }

  return {
    title,
    style,
    lyrics,
    exclude,
    layerPack: packLines.join("\n"),
    sections,
    bpm,
    musicalKey,
    sampleTip,
    sunoTip,
  };
}