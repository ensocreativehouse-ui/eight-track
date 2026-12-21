import {
  BASS_CHOICES,
  BPM_CHOICES,
  DRUM_CHOICES,
  GENRE_CHOICES,
  INSTRUMENT_CHOICES,
  KEY_CHOICES,
  MASTER_CHOICES,
  MELODY_CHOICES,
  PERFORMANCE_CHOICES,
  SAMPLE_CHOICES,
  STRUCTURE_CHOICES,
  TENSION_CHOICES,
  TRICK_CHOICES,
  TWEAK_CHOICES,
  VIBE_CHOICES,
  VOCAL_DELIVERY_CHOICES,
  VOCAL_TYPE_CHOICES,
} from "./data";
import { AppState, BuiltOutput, Choice, LayerCard, StepId, TrackSection } from "./types";

const BASE_NEVER_LIVE = [
  "live performance",
  "live recording",
  "crowd noise",
  "applause",
  "concert",
  "audience",
  "stage chatter",
  "muddy mix",
  "muddy low end",
  "harsh clipping",
];

// Hidden SnowFlake pro sound layer — placed near the FRONT of Style so 1000-char limit never cuts it off.
const SNOWFLAKE_PRO_LAYER =
  "studio mix, mono low end below 120 Hz, crystal clear mids, bright saturated highs, wide stereo sides, clean separation, genre-master players";

function findChoice(list: Choice[], id?: string): Choice | undefined {
  if (!id) return undefined;
  return list.find((c) => c.id === id);
}

function getPromptPart(stepId: StepId, list: Choice[], state: AppState): string {
  const id = state.picks[stepId];
  if (id === "custom") return (state.customs[stepId] || "").trim();
  if (id === "wildcard") return (state.wildcards[stepId]?.prompt || state.customs[stepId] || "").trim();
  return findChoice(list, id)?.prompt || "";
}

function getLabelPart(stepId: StepId, list: Choice[], state: AppState): string {
  const id = state.picks[stepId];
  if (!id) return "";
  if (id === "custom") return (state.customs[stepId] || "Custom").trim();
  if (id === "wildcard") return (state.wildcards[stepId]?.label || "Wild").trim();
  return findChoice(list, id)?.label || id;
}

function trimToLimit(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastComma = Math.max(cut.lastIndexOf(", "), cut.lastIndexOf(". "), cut.lastIndexOf("\n"));
  if (lastComma > max * 0.72) {
    return cut.slice(0, lastComma).trim();
  }
  return cut.trim();
}

function capWords(text: string, maxChars: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length <= maxChars ? clean : clean.slice(0, maxChars - 1).trim();
}

function pickTitle(state: AppState, genreLabel: string, vibeLabel: string): string {
  const custom = state.customTitle?.trim();
  if (custom) return capWords(custom, 76);

  const vibeWords: Record<string, string[]> = {
    "dark-heavy": ["Midnight Pressure", "Iron Frequency", "Low End Shadow"],
    "peak-club": ["Mainstage Voltage", "Zero Gravity Drop", "Neon Strobe"],
    "heartbroken": ["Empty Side of the Bed", "Cracks in the Glass", "Still Got Your Coat"],
    "hypnotic": ["Clockwork Tunnel", "Subterranean Loop", "3AM Signal"],
    "sensual-night": ["Velvet After Hours", "Slow Burn Signal", "Silk & Shadow"],
    "quirky-playful": ["Pocket Bounce", "Sideways Groove", "Rubber Band Funk"],
    "menacing-cold": ["Cold Concrete", "Zero Degrees", "Black Ice"],
    "euphoric-release": ["Wide Open Sky", "Break the Ceiling", "Golden Surge"],
    "triumphant": ["Crown Heavy", "Last One Standing", "Victory Lap"],
    "gritty-street": ["Concrete Tape", "Raw Signal", "Night Shift Bars"],
    "warm-uplifting": ["Golden Horizon", "Morning Static", "Open Road"],
    "chaotic": ["High Voltage Cut", "Static Overload", "Broken Compass"],
  };
  const vId = state.picks.vibe || "";
  const pool = vibeWords[vId] || [`${vibeLabel || "Studio"} ${genreLabel || "Session"}`];
  const seed = (state.picks.genre || "").length + (state.picks.drums || "").length + (state.picks.bass || "").length;
  return capWords(pool[seed % pool.length], 76);
}

function resolveBpm(state: AppState, genre?: Choice): { num: number; label: string } {
  const id = state.picks.bpm;
  const fallback = genre?.bpm || 120;
  if (!id || id === "auto") return { num: fallback, label: `${fallback} BPM` };
  if (id === "custom" || id === "wildcard") {
    const raw = (state.customs.bpm || state.wildcards.bpm?.prompt || "").trim();
    const match = raw.match(/\d{2,3}/);
    const num = match ? Number(match[0]) : fallback;
    return { num, label: raw ? (/bpm/i.test(raw) ? raw : `${raw} BPM`) : `${fallback} BPM` };
  }
  const choice = findChoice(BPM_CHOICES, id);
  const num = choice?.bpm || fallback;
  return { num, label: choice?.prompt || `${num} BPM` };
}

function resolveKey(state: AppState, genre?: Choice): string {
  const id = state.picks.musicalKey;
  const fallback = genre?.musicalKey || "A minor";
  if (!id || id === "auto") return fallback;
  if (id === "custom" || id === "wildcard") {
    return (state.customs.musicalKey || state.wildcards.musicalKey?.prompt || fallback).trim();
  }
  const choice = findChoice(KEY_CHOICES, id);
  return choice?.musicalKey || choice?.prompt || fallback;
}

const PLACEMENT_FALLBACK: Record<string, string[]> = {
  intro: ["intro"],
  build1: ["build1", "chorus", "break"],
  chorus: ["chorus", "build1"],
  break: ["break", "build1", "chorus"],
  build2: ["build2", "chorus"],
  outro: ["outro", "build2"],
  throughout: ["throughout", "chorus"],
};

/** v6: say where a trick goes in plain words instead of a "(Before Drop 1)" suffix. */
function placementPhrase(placement: string): string {
  const map: Record<string, string> = {
    "Before Drop 1": "before the first drop",
    "Before Final Drop": "before the final drop",
    "Into Chorus": "going into the chorus",
    Breakdown: "in the breakdown",
    Intro: "in the intro",
    Outro: "in the outro",
    Throughout: "throughout the track",
  };
  return map[placement] || (placement ? "in the " + placement.toLowerCase() : "");
}

function placementBucket(placement: string): string {
  const p = (placement || "").toLowerCase();
  if (p.includes("intro")) return "intro";
  if (p.includes("final drop")) return "build2";
  if (p.includes("drop 1") || p.includes("drop")) return "build1";
  if (p.includes("chorus") || p.includes("hook")) return "chorus";
  if (p.includes("breakdown") || p.includes("bridge")) return "break";
  if (p.includes("outro")) return "outro";
  return "throughout";
}

function shortTrick(t: { label: string; prompt: string }): string {
  return (t.label || t.prompt || "").trim();
}

/** Each itemised trick is written into exactly one section tag: its placement, or the nearest section in this song shape. */
function getTricksForSection(state: AppState, sectionKey: string, presentKeys: string[]): string[] {
  const out: string[] = [];
  for (const t of state.selectedTricks || []) {
    const want = placementBucket(t.placement);
    const chain = PLACEMENT_FALLBACK[want] || ["throughout"];
    const target = chain.find((k) => presentKeys.includes(k)) || presentKeys[0];
    if (target === sectionKey) out.push(shortTrick(t));
  }
  return out;
}

function sectionKeysFor(structureId: string, genreGroup: string): string[] {
  const club =
    structureId === "club-drop" ||
    structureId === "two-era-clash" ||
    structureId === "dj-extended" ||
    structureId === "halftime-breakdowns" ||
    genreGroup === "electronic";
  const rap = structureId === "rap-cypher" || structureId === "beat-switch-late" || genreGroup === "rap";
  if (club) return ["intro", "throughout", "build1", "chorus", "build2", "outro"];
  if (rap) return ["intro", "throughout", "chorus", "break", "build2", "outro"];
  return ["intro", "throughout", "chorus", "break", "build1", "build2"];
}

function getTweakCueForSection(state: AppState, secIndex: number): string[] {
  return (state.tweaks || [])
    .filter((tw) => tw.sectionIndex === secIndex)
    .map((tw) => {
      if (tw.tweakId === "custom") return (tw.customText || "").trim();
      return TWEAK_CHOICES.find((c) => c.id === tw.tweakId)?.cueAdd || tw.tweakLabel;
    })
    .filter(Boolean);
}


/**
 * Suno sings anything in (round brackets), so performance and production cues must be
 * [square bracket] lines. Round brackets stay only for words meant to be sung as ad-libs or echoes.
 */
const SUNG_ADLIBS = ["yeah", "nothing fake", "step... lock... drop", "wait for it", "check the levels"];

function isSungAdlib(inner: string): boolean {
  const t = inner.trim().toLowerCase().replace(/[!?.\s]+$/, "");
  if (SUNG_ADLIBS.some((a) => t === a || t.startsWith(a))) return true;
  // echo repeats like "give way, give way"
  const parts = t.split(",").map((x) => x.trim()).filter(Boolean);
  return parts.length >= 2 && parts.every((x) => x === parts[0]);
}

function cueText(inner: string): string {
  return "[" + inner.trim() + "]";
}

export function normalizeLyricLine(line: string): string[] {
  const raw = line.trim();
  // "(Echo throw: give way, give way)" -> [Echo throw] + (give way, give way)
  const echo = raw.match(/^\(echo throw:\s*(.+)\)$/i);
  if (echo) return ["[Echo throw]", "(" + echo[1].trim() + ")"];
  // Vocal chop with a production note: "(Drop! — wide echo)" -> (Drop!) + [wide echo]
  const chop = raw.match(/^\(([^—]+?)\s+—\s+([^)]+)\)$/);
  if (chop && /^(drop|move)!?$/i.test(chop[1].trim())) return ["(" + chop[1].trim() + ")", cueText(chop[2])];
  // Whole line in round brackets
  const whole = raw.match(/^\((.+)\)$/);
  if (whole) {
    if (isSungAdlib(whole[1])) return [raw];
    return [cueText(whole[1])];
  }
  // Leading direction then sung words: "(Male, deadpan) Four in the morning..."
  const lead = raw.match(/^\(([^)]+)\)\s+(.+)$/);
  if (lead) return [cueText(lead[1]), lead[2].trim()];
  return [line];
}

function normalizeLyricLines(lines: string[]): string[] {
  const out: string[] = [];
  for (const l of lines) out.push(...normalizeLyricLine(l));
  return out;
}

/** Same rule for lyrics the user pasted: only full-line cues in round brackets are converted. */
export function normalizeUserLyrics(text: string): string {
  const DIRECTION = /(breath|mic|drum|vocal|voice|silence|slam|fade|drop out|beat|filter|echo|reverb|delay|bass|kick|solo|swell|instrument|build|strip|pause|whisper|spoken|sung|guitar|piano|synth|strings|choir|harmony|ad-lib|intro|outro|close|dry|wide)/i;
  return text
    .split("\n")
    .flatMap((l) => {
      const raw = l.trim();
      const echo = raw.match(/^\(echo throw:\s*(.+)\)$/i);
      if (echo) return ["[Echo throw]", "(" + echo[1].trim() + ")"];
      const whole = raw.match(/^\((.+)\)$/);
      if (!whole || isSungAdlib(whole[1])) return [l];
      const inner = whole[1].trim();
      const looksLikeCue = inner.includes(",") || DIRECTION.test(inner);
      return looksLikeCue ? [cueText(inner)] : [l];
    })
    .join("\n");
}

function buildSections(
  state: AppState,
  isInstrumental: boolean,
  isDuet: boolean,
  isVocalChop: boolean,
  genreGroup: string,
  trickPrompt: string,
  deliveryCue: string
): TrackSection[] {
  // Only the one chosen (non-itemised) trick may sit in a section cue; itemised tricks are added once by placement.
  const fallbackTrick = (state.selectedTricks || []).length ? "" : trickPrompt;
  const structureId = state.picks.structure || "club-drop";
  const presentKeys = sectionKeysFor(structureId, genreGroup);
  const applyExtras = (secIndex: number, base: string, placementKey?: string) => {
    const extras: string[] = [];
    if (placementKey) {
      const tricks = getTricksForSection(state, placementKey, presentKeys);
      if (tricks.length > 2) extras.push(...tricks.slice(0, 2), "more tricks in Style box");
      else extras.push(...tricks);
    }
    extras.push(...getTweakCueForSection(state, secIndex));
    return extras.length ? `${base}, ${extras.join(", ")}` : base;
  };

  if (
    structureId === "club-drop" ||
    structureId === "two-era-clash" ||
    structureId === "dj-extended" ||
    structureId === "halftime-breakdowns" ||
    genreGroup === "electronic"
  ) {
    const voxTag = isInstrumental
      ? "instrumental groove, no vocals"
      : isVocalChop
      ? "short deadpan vocal chops, telephone filter"
      : isDuet
      ? "deep male spoken lead, answering female vocal"
      : `${deliveryCue || "deep close-mic vocal"}`;

    return [
      {
        name: "Intro",
        cue: applyExtras(0, "Intro, 32-bar DJ mixable studio intro, clean punchy kick, ticking hats", "intro"),
        lines: isInstrumental
          ? ["(Filtered pulse enters, tight mono sub locking in)"]
          : ["(Low breath, close mic)", "Lock the room.", "Turn the lights down."],
      },
      {
        name: "Main Groove / Verse 1",
        cue: applyExtras(1, `Verse 1, tight minimal groove, hard-panned percussion, ${voxTag}`, "throughout"),
        lines: isInstrumental
          ? ["(Hypnotic bass motif enters, call and response synth plucks left and right)"]
          : isVocalChop
          ? ["(Step... lock... drop...)", "(Wait for it...)"]
          : isDuet
          ? [
              "(Male, deadpan) Four in the morning, floor still shaking.",
              "(Female, bright) Hear the room breathe, bassline waking.",
              "(Male) Mono down low, wide up high.",
              "(Female) Watch the whole ceiling split the sky.",
            ]
          : [
              "Four in the morning, pulse stays locked.",
              "Every single click hits right on the clock.",
              "Low end heavy, room goes tight.",
              "Feel that pressure climb tonight.",
            ],
      },
      {
        name: "Breakdown & Build",
        cue: applyExtras(
          2,
          `Breakdown and Build, pads bloom wide, tension rising, ${fallbackTrick || "filter sweep and pitched snare roll"}`,
          "build1"
        ),
        lines: isInstrumental
          ? ["(Kick strips back, reverb opens wide, tension rises to a one-beat dead stop)"]
          : ["(Drums drop out, voice close and dry)", "Hold your breath.", "Pull it narrow...", "(One-beat dead silence)"],
      },
      {
        name: "Drop 1",
        cue: applyExtras(3, "Drop 1, explosive full-width stereo slam, heavy mono sub, wide lead hook", "chorus"),
        lines: isInstrumental
          ? ["(Full studio drop hits at maximum width and punch)"]
          : isVocalChop
          ? ["(Drop! — wide echo)", "(Move! — bounce left to right)"]
          : ["(Full drop slam!)", "Wide open now — feel the floor give way!", "(Echo throw: give way, give way)"],
      },
      {
        name: "Second Breakdown & Final Drop",
        cue: applyExtras(4, "Second Breakdown into Final Drop, maximum peak energy, inverted counter-melody, all layers locked", "build2"),
        lines: isInstrumental
          ? ["(Inverted counter-hook enters over pounding sub and crisp offbeat hats)"]
          : ["One last climb — no holding back.", "(Final drop slam!)", "Wide open now — feel the floor give way!"],
      },
      {
        name: "Outro",
        cue: applyExtras(5, "Outro, clean 32-bar DJ outro, layers strip back to kick and hats", "outro"),
        lines: ["(Bass fades clean, ticking hats close the room)"],
      },
    ];
  }

  if (structureId === "rap-cypher" || structureId === "beat-switch-late" || genreGroup === "rap") {
    return [
      {
        name: "Intro",
        cue: applyExtras(0, "Intro, dusty studio beat drop-in, vinyl warmth, punchy drums", "intro"),
        lines: isInstrumental
          ? ["(Chopped sample loop and heavy drums lock into the pocket)"]
          : ["(Beat breathes in)", "(Check the levels, eight tracks rolling)"],
      },
      {
        name: "Verse 1",
        cue: applyExtras(1, `Verse 1, ${deliveryCue || "sharp articulate rap cadence"}, tight boom bap pocket`, "throughout"),
        lines: isInstrumental
          ? ["(Main groove rides hard with crisp ghost snares and deep sub)"]
          : [
              "Late night studio glow, faders up in a row,",
              "Every knock in the drum hits deep down below.",
              "No gimmicks in the mix, just truth on the track,",
              "Put the weight in the kick, feel the low end snap.",
              "(Yeah — keep it locked)",
              "Carved space in the mids so the story cuts clean,",
              "Eight channels wide like a vintage machine.",
            ],
      },
      {
        name: "Hook",
        cue: applyExtras(2, "Chorus Hook, wide stereo backing ad-libs, heavy knock, unforgettable motif", "chorus"),
        lines: isInstrumental
          ? ["(Main melodic hook & horn stabs lift wide)"]
          : [
              "Turn the red light on, let the studio shake,",
              "Every single bar real, nothing plastic or fake.",
              "(Nothing fake!)",
              "Eight tracks deep and the sub stays tight,",
              "We built this sound in the dead of the night.",
            ],
      },
      {
        name: "Verse 2",
        cue: applyExtras(3, `Verse 2, call and response ad-libs, ${fallbackTrick || "tight pocket tension"}`, "break"),
        lines: isInstrumental
          ? ["(Counter-melody weaves through chopped percussion fills)"]
          : [
              "Second round heavier, pocket swings slow,",
              "Every bar lands clean where the listeners know.",
              "Left ear perc hit, right ear chime,",
              "Locked in the groove till the end of time.",
            ],
      },
      {
        name: "Switch-Up & Final Hook",
        cue: applyExtras(4, "Beat Switch-Up into Final Hook, dramatic drop-out then full slam", "build2"),
        lines: isInstrumental
          ? ["(Beat strips for one bar then slams into a darker half-time groove)"]
          : ["(One-beat cut!)", "Turn the red light on, let the studio shake,", "Eight tracks deep in the dead of the night."],
      },
      {
        name: "Outro",
        cue: applyExtras(5, "Outro, beat rides out clean, instruments fade one by one", "outro"),
        lines: ["(Drums ride out clean to the final bar)"],
      },
    ];
  }

  return [
    {
      name: "Intro",
      cue: applyExtras(0, "Intro, intimate studio room, close clear instrument tone", "intro"),
      lines: isInstrumental
        ? ["(Main instrument states the theme softly with warm room depth)"]
        : ["(Soft breath, room quiet)", "(Main chords open gently)"],
    },
    {
      name: "Verse 1",
      cue: applyExtras(1, `Verse 1, sparse arrangement, ${deliveryCue || "honest close-mic vocal"}`, "throughout"),
      lines: isInstrumental
        ? ["(Bass and pocket drums join gently underneath the melody)"]
        : isDuet
        ? [
            "(Voice 1, low and quiet) Keys on the table, coat by the door,",
            "(Voice 2, clear and close) Same quiet hallway we walked before.",
            "(Voice 1) Funny how silence gets loud in the dark,",
            "(Voice 2) Holding the pieces that fell apart.",
          ]
        : [
            "Keys on the table, light in the hall,",
            "Shadows stretched long on the bedroom wall.",
            "I kept the radio low all night,",
            "Waiting for morning to make it right.",
          ],
    },
    {
      name: "Chorus",
      cue: applyExtras(2, "Chorus, full studio band enters wide, soaring emotional lift", "chorus"),
      lines: isInstrumental
        ? ["(Full band blooms wide with counter-melody and rich chords)"]
        : [
            "Don't let the quiet take everything we built,",
            "Hold on to the fire, not the weight of the guilt.",
            "If the walls shake tonight, let the truth come through,",
            "Every single note still leads back to you.",
          ],
    },
    {
      name: "Solo / Instrumental Break",
      cue: applyExtras(3, "Instrumental Break, expressive solo taking centre stage, tight rhythm section", "break"),
      lines: ["(Expressive instrumental solo rises from restrained phrasing to a fiery peak)"],
    },
    {
      name: "Bridge",
      cue: applyExtras(4, `Bridge, stripped bare then swelling hard, ${fallbackTrick || "dramatic dynamic build"}`, "build1"),
      lines: isInstrumental
        ? ["(Arrangement strips down to bare chords before climbing back)"]
        : ["(Stripped back, voice cracking)", "I don't need perfect — I just need real.", "(Band swells underneath)", "Let it break open so we can feel!"],
    },
    {
      name: "Final Chorus & Outro",
      cue: applyExtras(5, "Final Chorus, biggest emotional peak, wide harmonies, clean fading studio outro", "build2"),
      lines: isInstrumental
        ? ["(Full ensemble hits peak dynamics, then resolves cleanly to a final chord)"]
        : [
            "(Full belted peak)",
            "Don't let the quiet take everything we built!",
            "Every single note still leads back to you.",
            "(Band fades softly — final quiet chord)",
          ],
    },
  ];
}

function buildLayerCards(state: AppState, bpmLabel: string, key: string, genrePrompt: string, masterPrompt: string): LayerCard[] {
  const samplePrompt = getPromptPart("sample", SAMPLE_CHOICES, state) || "original studio sample";
  const drumsPrompt = getPromptPart("drums", DRUM_CHOICES, state) || "punchy studio drums";
  const bassPrompt = getPromptPart("bass", BASS_CHOICES, state) || "tight mono sub bass";
  const melodyPrompt = getPromptPart("melody", MELODY_CHOICES, state) || "catchy central motif";
  const tensionPrompt = getPromptPart("tension", TENSION_CHOICES, state);
  const instPrompt = getPromptPart("instruments", INSTRUMENT_CHOICES, state) || "clean studio instruments";
  const perfPrompt = getPromptPart("performance", PERFORMANCE_CHOICES, state);
  const vocalPrompt = getPromptPart("vocalType", VOCAL_TYPE_CHOICES, state) || "instrumental";
  const deliveryPrompt = getPromptPart("vocalDelivery", VOCAL_DELIVERY_CHOICES, state);
  const tricksText =
    (state.selectedTricks || []).map((t) => `${t.label} ${placementPhrase(t.placement)}`).join(", ") ||
    "clean studio transitions";

  return [
    {
      id: "layer-1",
      stepNum: 1,
      title: "Layer 1 — Samples",
      subtitle: "Start with your audio cut, sample chop or blank studio canvas.",
      text: trimToLimit(`${genrePrompt}, ${bpmLabel}, ${key}, ${samplePrompt}, studio mix, clean separation`, 500),
      icon: "chop",
    },
    {
      id: "layer-2",
      stepNum: 2,
      title: "Layer 2 — Drums & Bass",
      subtitle: "Lock the groove and mono sub foundation before anything else.",
      text: trimToLimit(`${bpmLabel}, ${key}, ${drumsPrompt}, ${bassPrompt}, mono low end below 120 Hz, tight studio mix`, 500),
      icon: "drums",
    },
    {
      id: "layer-3",
      stepNum: 3,
      title: "Layer 3 — Melody & Hooks",
      subtitle: "Add your main hook, call & response, and harmonic twist.",
      text: trimToLimit(`${bpmLabel}, ${key}, ${melodyPrompt}${tensionPrompt ? `, ${tensionPrompt}` : ""}, crystal clear mids, studio mix`, 500),
      icon: "hook",
    },
    {
      id: "layer-4",
      stepNum: 4,
      title: "Layer 4 — Instruments",
      subtitle: "Layer the genre-master players and main instruments.",
      text: trimToLimit(`${bpmLabel}, ${key}, ${instPrompt}${perfPrompt ? `, ${perfPrompt}` : ""}, genre-master players, clean separation`, 500),
      icon: "guitar",
    },
    {
      id: "layer-5",
      stepNum: 5,
      title: "Layer 5 — Vocals",
      subtitle: "Place the voice upfront with clear room around it.",
      text: trimToLimit(`${bpmLabel}, ${key}, ${vocalPrompt}${deliveryPrompt ? `, ${deliveryPrompt}` : ""}, upfront studio vocal, clear diction`, 500),
      icon: "mic",
    },
    {
      id: "layer-6",
      stepNum: 6,
      title: "Layer 6 — Studio Tricks",
      subtitle: "Drop in your itemised FX, sweeps, vortexes and cuts.",
      text: trimToLimit(`${bpmLabel}, ${key}, ${tricksText}, wide stereo sides, clean studio FX`, 500),
      icon: "vortex",
    },
    {
      id: "layer-7",
      stepNum: 7,
      title: "Layer 7 — Mix & Master",
      subtitle: "Apply the SnowFlake signature studio finish.",
      text: trimToLimit(`${SNOWFLAKE_PRO_LAYER}, ${masterPrompt}`, 500),
      icon: "vu",
    },
    {
      id: "layer-join",
      stepNum: 8,
      title: "Final — Join All Layers",
      subtitle: "Copy the complete combined 8-track master prompt.",
      text: "",
      icon: "master",
    },
  ];
}

export function buildOutput(state: AppState): BuiltOutput {
  const genre = findChoice(GENRE_CHOICES, state.picks.genre);
  const vocal = findChoice(VOCAL_TYPE_CHOICES, state.picks.vocalType);
  const isInstrumental = Boolean(vocal?.isInstrumental || state.picks.vocalType === "instrumental");
  const isDuet = Boolean(vocal?.isDuet);
  const isVocalChop = Boolean(vocal?.isVocalChop);
  const genreGroup = genre?.genreGroup || "electronic";

  const bpmInfo = resolveBpm(state, genre);
  const musicalKey = resolveKey(state, genre);

  const genrePrompt = getPromptPart("genre", GENRE_CHOICES, state) || "modern studio track";
  const vibePrompt = getPromptPart("vibe", VIBE_CHOICES, state);
  const samplePrompt = getPromptPart("sample", SAMPLE_CHOICES, state);
  const drumsPrompt = getPromptPart("drums", DRUM_CHOICES, state);
  const bassPrompt = getPromptPart("bass", BASS_CHOICES, state);
  const melodyPrompt = getPromptPart("melody", MELODY_CHOICES, state);
  const tensionPrompt = getPromptPart("tension", TENSION_CHOICES, state);
  const instPrompt = getPromptPart("instruments", INSTRUMENT_CHOICES, state);
  const perfPrompt = getPromptPart("performance", PERFORMANCE_CHOICES, state);
  const vocalPrompt = getPromptPart("vocalType", VOCAL_TYPE_CHOICES, state);
  const deliveryPrompt = getPromptPart("vocalDelivery", VOCAL_DELIVERY_CHOICES, state);
  const structurePrompt = getPromptPart("structure", STRUCTURE_CHOICES, state);
  const masterPrompt = getPromptPart("master", MASTER_CHOICES, state) || "wide stereo studio master";

  const itemisedTricks = state.selectedTricks || [];
  const tricksPrompt = itemisedTricks.length
    ? itemisedTricks.map((t) => `${t.prompt} ${placementPhrase(t.placement)}`).join(", ")
    : getPromptPart("tricks", TRICK_CHOICES, state);

  const trickSummary = itemisedTricks.map((t) => `${t.label} → ${t.placement}`);

  // Hidden SnowFlake pro layer placed RIGHT NEAR THE FRONT so 1000-char limit never cuts it off
  const styleParts: string[] = [
    genrePrompt,
    bpmInfo.label,
    musicalKey,
    SNOWFLAKE_PRO_LAYER,
    vibePrompt,
    state.picks.sample && state.picks.sample !== "scratch" ? samplePrompt : "",
    drumsPrompt,
    bassPrompt,
    melodyPrompt,
    tensionPrompt,
    instPrompt,
    perfPrompt,
    isInstrumental ? "strictly instrumental, no vocals" : vocalPrompt,
    isInstrumental ? "" : deliveryPrompt,
    structurePrompt,
    tricksPrompt,
    masterPrompt,
  ].filter(Boolean);

  if (state.miniMode) {
    styleParts.push("clean studio recording only, no crowd noise, crisp balanced separation");
    if (isInstrumental) styleParts.push("no singing, no spoken words, pure instruments");
  }

  const rawStyle = styleParts.join(", ").replace(/\blive\b/gi, "studio");
  const style = trimToLimit(rawStyle, 1000);

  const excludeSet = new Set<string>(BASE_NEVER_LIVE);
  (genre?.excludeAdd || []).forEach((x) => excludeSet.add(x));
  (vocal?.excludeAdd || []).forEach((x) => excludeSet.add(x));
  if (isInstrumental) {
    excludeSet.add("vocals");
    excludeSet.add("singing");
    excludeSet.add("rap");
    excludeSet.add("spoken word");
  }
  const exclude = state.miniMode ? "" : trimToLimit(Array.from(excludeSet).join(", "), 1000);

  const sections = buildSections(
    state,
    isInstrumental,
    isDuet,
    isVocalChop,
    genreGroup,
    tricksPrompt,
    deliveryPrompt
  );

  const userLyrics = (state.userLyrics || "").trim();
  let lyrics: string;
  if (userLyrics && !isInstrumental) {
    const headerLines: string[] = [];
    // v6: pasted lyrics stay exactly as the user wrote them (no added [Studio Tricks: ...] line).
    const tweakLines = (state.tweaks || []).map((tw) => `[Tweak ${tw.sectionName}: ${tw.customText || tw.tweakLabel}]`);
    lyrics = trimToLimit([...headerLines, ...tweakLines, normalizeUserLyrics(userLyrics)].join("\n"), 5000);
  } else {
    const lyricsLines: string[] = [];
    for (const sec of sections) {
      lyricsLines.push(`[${sec.cue}]`);
      for (const line of normalizeLyricLines(sec.lines)) lyricsLines.push(line);
      lyricsLines.push("");
    }
    lyrics = trimToLimit(lyricsLines.join("\n").trim(), 5000);
  }

  const title = pickTitle(
    state,
    getLabelPart("genre", GENRE_CHOICES, state),
    getLabelPart("vibe", VIBE_CHOICES, state)
  );

  const layerCards = buildLayerCards(state, bpmInfo.label, musicalKey, genrePrompt, masterPrompt);
  layerCards[layerCards.length - 1].text = style;
  const layerPack = layerCards.map((c) => `${c.title}:\n${c.text}`).join("\n\n");

  return {
    title,
    style,
    lyrics,
    exclude,
    layerPack,
    layerCards,
    trickSummary,
    sections,
    bpm: bpmInfo.num,
    musicalKey,
    isInstrumental,
    sampleTip: samplePrompt || "Fresh from scratch.",
    sunoTip: state.miniMode
      ? "Mini Mode ON: paste Lyrics, Style and Title into Suno."
      : "Paste Lyrics, Style, Exclude and Title into Suno Custom Mode.",
  };
}
