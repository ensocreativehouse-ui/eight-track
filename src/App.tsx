import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  DONE_MOVE_ON,
  GENRE_CHOICES,
  getActiveSteps,
  getChoicesForStep,
  TRACK_LABELS,
  TRICK_PLACEMENTS,
  TWEAK_CHOICES,
  WILDCARDS,
  TRICK_CHOICES,
} from "./data";
import { pictureFor } from "./pictures";
import { buildOutput } from "./promptEngine";
import {
  infoFor,
  InfoKey,
  LEVEL_DESC,
  LEVEL_NAME,
  Level,
  LEVELS,
  levelChoice,
  levelQuestion,
  levelTrackName,
  loadLevel,
  saveLevel,
} from "./levels";
import {
  ControlRow,
  HeaderPlate,
  loadModePref,
  Mode,
  ModePref,
  saveModePref,
  SKIN_CSS,
  systemMode,
} from "./skin";
import {
  exportBackupFile,
  loadAppState,
  loadLibrary,
  parseBackupJson,
  saveAppState,
  saveLibrary,
} from "./storage";
import { completeSunoOAuthCallback, createSongInSuno, startSunoSignIn } from "./sunoClient";
import { extractSupabaseHashToken, sendMagicLink, syncLibraryWithSupabase } from "./sync";
import {
  AppState,
  Choice,
  ItemisedTrick,
  SavedSong,
  SectionTweak,
  SunoClip,
  SupabaseSyncConfig,
  TextSize,
  TrackNum,
  WildcardPick,
} from "./types";

const APP_VERSION = "v7";

type Screen = "home" | "wizard" | "output" | "layers" | "songs" | "edit" | "tweak" | "level";
type OutputTab = "style" | "lyrics" | "exclude" | "title" | "tricks" | "suno";

const TEXT_SCALES: Record<TextSize, number> = { sm: 0.92, md: 1, lg: 1.12 };
const NEXT_SIZE: Record<TextSize, TextSize> = { sm: "md", md: "lg", lg: "sm" };
const SIZE_LABEL: Record<TextSize, string> = { sm: "S", md: "M", lg: "L" };

const FRESH_STATE: AppState = {
  picks: {},
  customs: {},
  wildcards: {},
  selectedTricks: [],
  userLyrics: "",
  tweaks: [],
  miniMode: false,
  textSize: "md",
  sunoAuth: { accessToken: "", refreshToken: "", expiresAt: 0, proxyUrl: "" },
  syncConfig: { enabled: false, url: "", anonKey: "", email: "", accessToken: "" },
};

const TOP_BTN: React.CSSProperties = {};

const PILL_BTN: React.CSSProperties = {};

function canSpeak(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

function getSpeechRecognitionCtor(): (new () => any) | null {
  if (typeof window === "undefined") return null;
  return (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition || null;
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [savedSongs, setSavedSongs] = useState<SavedSong[]>(() => loadLibrary());

  const [screen, setScreen] = useState<Screen>(() =>
    !loadLevel().chosen ? "level" : Object.keys(loadAppState().picks || {}).length > 0 ? "wizard" : "home"
  );
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [choiceIdx, setChoiceIdx] = useState<number>(0);

  // Multi-pick trick placement cursor
  const [placeIdx, setPlaceIdx] = useState<number>(0);

  // Inline custom input / lyrics input
  const [customEditing, setCustomEditing] = useState<boolean>(false);
  const [customDraft, setCustomDraft] = useState<string>("");
  const [lyricsEditing, setLyricsEditing] = useState<boolean>(false);
  const [lyricsDraft, setLyricsDraft] = useState<string>(state.userLyrics || "");

  // Wildcard preview
  const [wildPreview, setWildPreview] = useState<WildcardPick | null>(null);
  const [wildRoll, setWildRoll] = useState<number>(0);

  // Top bar modals / states
  const [initConfirm, setInitConfirm] = useState<boolean>(false);
  const [editIdx, setEditIdx] = useState<number>(0);

  // Output screen state
  const [outTab, setOutTab] = useState<OutputTab>("style");
  const [copyStep, setCopyStep] = useState<number>(0);
  const [copiedKey, setCopiedKey] = useState<string>("");
  const [sunoClips, setSunoClips] = useState<SunoClip[]>([]);
  const [sunoCredits, setSunoCredits] = useState<number | null>(state.sunoAuth.creditsLeft ?? null);
  const [sunoBusy, setSunoBusy] = useState<boolean>(false);
  const [proxyDraft, setProxyDraft] = useState<string>(state.sunoAuth.proxyUrl || "");

  // Layer workflow screen
  const [layerIdx, setLayerIdx] = useState<number>(0);
  const [copiedLayers, setCopiedLayers] = useState<Record<string, boolean>>({});

  // Saved songs browser
  const [songIdx, setSongIdx] = useState<number>(0);
  const [favOnly, setFavOnly] = useState<boolean>(false);
  const [delConfirmId, setDelConfirmId] = useState<string | null>(null);
  const [showSyncModal, setShowSyncModal] = useState<boolean>(false);
  const [syncUrlDraft, setSyncUrlDraft] = useState<string>(state.syncConfig.url);
  const [syncKeyDraft, setSyncKeyDraft] = useState<string>(state.syncConfig.anonKey);
  const [syncEmailDraft, setSyncEmailDraft] = useState<string>(state.syncConfig.email);
  const [syncBusy, setSyncBusy] = useState<boolean>(false);

  // Tweak section loop
  const [tweakStage, setTweakStage] = useState<"section" | "choice">("section");
  const [tweakSecIdx, setTweakSecIdx] = useState<number>(0);
  const [tweakChoiceIdx, setTweakChoiceIdx] = useState<number>(0);
  const [tweakCustomEditing, setTweakCustomEditing] = useState<boolean>(false);
  const [tweakCustomDraft, setTweakCustomDraft] = useState<string>("");

  // Speech & mic state
  const [speaking, setSpeaking] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  // v6 level picker: asked once on first launch, remembered, changeable from the menu
  const [levelPref] = useState(() => loadLevel());
  const [level, setLevel] = useState<Level>(levelPref.level);
  const [levelIdx, setLevelIdx] = useState<number>(() => LEVELS.indexOf(levelPref.level));
  const [levelReturn, setLevelReturn] = useState<Screen>("home");
  const [infoOpen, setInfoOpen] = useState<boolean>(false);
  const [listening, setListening] = useState<boolean>(false);
  const [toast, setToast] = useState<string>("");

  // Day / night skin: follow the system unless the header toggle overrides it (remembered)
  const [modePref, setModePref] = useState<ModePref>(() => loadModePref());
  const [sysMode, setSysMode] = useState<Mode>(() => systemMode());
  const mode: Mode = modePref === "auto" ? sysMode : modePref;

  const toastTimer = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    setInfoOpen(false);
  }, [screen, stepIdx, placeIdx]);


  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2600);
  };

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => setSysMode(mq.matches ? "night" : "day");
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-mode", mode);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", mode === "night" ? "#141312" : "#EFEBE3");
  }, [mode]);

  const toggleMode = () => {
    const next: ModePref = mode === "day" ? "night" : "day";
    setModePref(next);
    saveModePref(next);
  };

  useEffect(() => {
    saveLibrary(savedSongs);
  }, [savedSongs]);

  // Complete Suno OAuth or Supabase magic-link redirect callback if returning
  useEffect(() => {
    const hashTok = extractSupabaseHashToken();
    if (hashTok) {
      setState((s) => ({ ...s, syncConfig: { ...s.syncConfig, enabled: true, accessToken: hashTok } }));
      showToast("Supabase sync signed in ✓");
    }
    const params = new URLSearchParams(window.location.search);
    if (params.get("code") && params.get("state") && state.sunoAuth.proxyUrl) {
      completeSunoOAuthCallback(state.sunoAuth.proxyUrl)
        .then((nextAuth) => {
          if (nextAuth) {
            setState((s) => ({ ...s, sunoAuth: { ...s.sunoAuth, ...nextAuth } }));
            setScreen("output");
            setOutTab("suno");
            showToast("Signed in with Suno ✓");
          }
        })
        .catch((err) => {
          showToast(err instanceof Error ? err.message : "Suno sign-in failed");
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scale = TEXT_SCALES[state.textSize] || 1;
  const activeSteps = useMemo(
    () => getActiveSteps(state.picks.vocalType, state.selectedTricks.length),
    [state.picks.vocalType, state.selectedTricks.length]
  );
  const safeStepIdx = Math.max(0, Math.min(stepIdx, activeSteps.length - 1));
  const currentStep = activeSteps[safeStepIdx];

  const currentChoices: Choice[] = useMemo(() => {
    if (!currentStep) return [];
    return getChoicesForStep(currentStep.id, state.picks.genre);
  }, [currentStep, state.picks.genre]);

  const safeChoiceIdx = currentChoices.length
    ? ((choiceIdx % currentChoices.length) + currentChoices.length) % currentChoices.length
    : 0;
  const currentChoiceRaw = currentChoices[safeChoiceIdx];
  const currentChoice = currentChoiceRaw ? levelChoice(currentChoiceRaw, level) : currentChoiceRaw;
  const shownTrick = (id: string, label: string) => {
    const c = TRICK_CHOICES.find((x) => x.id === id);
    return c ? levelChoice(c, level).label : label;
  };

  const output = useMemo(() => buildOutput(state), [state]);

  // Copy Next order matches Suno's exact fields: Lyrics -> Style -> Exclude (skipped in Mini Mode) -> Title
  const copyOrder = useMemo(() => {
    const items: { key: OutputTab; label: string; text: string }[] = [
      { key: "lyrics", label: "Lyrics", text: output.lyrics },
      { key: "style", label: "Style", text: output.style },
    ];
    if (!state.miniMode && output.exclude) {
      items.push({ key: "exclude", label: "Exclude", text: output.exclude });
    }
    items.push({ key: "title", label: "Title", text: output.title });
    return items;
  }, [output, state.miniMode]);

  const visibleSongs = useMemo(
    () => (favOnly ? savedSongs.filter((s) => s.favourite) : savedSongs),
    [savedSongs, favOnly]
  );
  const safeSongIdx = visibleSongs.length
    ? ((songIdx % visibleSongs.length) + visibleSongs.length) % visibleSongs.length
    : 0;
  const currentSavedSong = visibleSongs[safeSongIdx];

  // Track LED meter status
  const trackStatus = useMemo(() => {
    const res: Record<TrackNum, "done" | "current" | "ahead"> = {
      1: "ahead",
      2: "ahead",
      3: "ahead",
      4: "ahead",
      5: "ahead",
      6: "ahead",
      7: "ahead",
      8: "ahead",
    };
    const activeTrack: TrackNum =
      screen === "output" || screen === "layers" || screen === "tweak"
        ? 8
        : currentStep?.track || 1;
    ([1, 2, 3, 4, 5, 6, 7, 8] as TrackNum[]).forEach((t) => {
      const stepsForTrack = activeSteps.filter((s) => s.track === t);
      const anyPicked = stepsForTrack.some(
        (s) =>
          Boolean(state.picks[s.id]) ||
          (s.id === "tricks" && state.selectedTricks.length > 0) ||
          (s.id === "lyricsInput" && Boolean(state.userLyrics.trim()))
      );
      if (t === activeTrack && screen === "wizard") res[t] = "current";
      else if (anyPicked || (screen === "output" && t <= 8)) res[t] = "done";
      else res[t] = "ahead";
    });
    return res;
  }, [activeSteps, currentStep, screen, state.picks, state.selectedTricks.length, state.userLyrics]);

  const activeTrackNum: TrackNum =
    screen === "output" || screen === "layers" || screen === "tweak"
      ? 8
      : currentStep?.track || 1;

  const infoKey: InfoKey =
    screen === "output" ? "output" : screen === "layers" ? "layers" : screen === "home" && state.miniMode ? "mini" : (String(activeTrackNum) as InfoKey);
  const info = infoFor(infoKey, level);

  // Talking button (Read Aloud) & Mic Dictation
  const stopSpeaking = () => {
    if (canSpeak()) window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  const getCurrentCardSpeech = (): string => {
    if (screen === "home") {
      return "Eight Track studio prompt builder. Press OK to start building your track one step at a time.";
    }
    if (screen === "wizard" && currentStep) {
      if (wildPreview) {
        return `Wild idea for ${currentStep.question}. ${wildPreview.label}. ${wildPreview.desc}`;
      }
      if (currentStep.id === "trickPlacement") {
        const trick = state.selectedTricks[placeIdx];
        const target = TRICK_PLACEMENTS[safeChoiceIdx];
        return `Where should ${trick ? shownTrick(trick.id, trick.label) : "this trick"} go? ${target ? levelChoice(target, level).label : ""}. ${target?.desc || ""}`;
      }
      return `Track ${currentStep.track}, ${levelTrackName(currentStep.track, level, currentStep.trackName)}. ${levelQuestion(currentStep, level)}. ${currentChoice?.label || ""}. ${currentChoice?.desc || ""}`;
    }
    if (screen === "output") {
      return `Your track ${output.title} is ready. Tap Open in Suno, or tap Copy next to step through Lyrics, Style, Exclude and Title.`;
    }
    if (screen === "layers") {
      const card = output.layerCards[layerIdx];
      return card ? `${card.title}. ${card.subtitle}` : "Layer workflow.";
    }
    if (screen === "songs") {
      if (!currentSavedSong) return "No saved songs on this device yet.";
      return `Saved song: ${currentSavedSong.title}. Press OK to load it.`;
    }
    if (screen === "edit") {
      if (editIdx === 8) return "Jump to Output screen.";
      const tn = (editIdx + 1) as TrackNum;
      return `Jump to Track ${tn}, ${levelTrackName(tn, level, TRACK_LABELS[tn].name)}.`;
    }
    if (screen === "tweak") {
      if (tweakStage === "section") {
        const sec = output.sections[tweakSecIdx];
        return `Pick a section to tweak: ${sec?.name || ""}.`;
      }
      const tw = TWEAK_CHOICES[tweakChoiceIdx];
      return `Tweak choice: ${tw?.label || ""}. ${tw?.desc || ""}`;
    }
    return "Eight Track.";
  };

  const toggleSpeak = () => {
    if (!canSpeak()) {
      showToast("Voice read-aloud not supported here");
      return;
    }
    if (speaking) {
      stopSpeaking();
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(getCurrentCardSpeech());
    u.rate = 0.96;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  };

  const startDictation = (onText: (spoken: string) => void) => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      showToast("Mic dictation not supported in this browser");
      return;
    }
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }
    const rec = new Ctor();
    rec.lang = "en-AU";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onerror = () => {
      setListening(false);
      showToast("Could not hear mic — try again");
    };
    rec.onresult = (ev: any) => {
      const text = ev?.results?.[0]?.[0]?.transcript || "";
      if (text.trim()) {
        onText(text.trim());
        showToast("Heard: " + text.trim().slice(0, 32));
      }
    };
    recognitionRef.current = rec;
    rec.start();
  };

  const copyText = async (text: string, label: string, key?: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    if (key) setCopiedKey(key);
    showToast(`✓ Copied ${label}`);
  };

  // Wizard navigation
  const goToStep = (nextIdx: number, nextVocal?: string, nextTrickCount?: number) => {
    stopSpeaking();
    setCustomEditing(false);
    setLyricsEditing(false);
    setWildPreview(null);
    const stepsNow = getActiveSteps(
      nextVocal !== undefined ? nextVocal : state.picks.vocalType,
      nextTrickCount !== undefined ? nextTrickCount : state.selectedTricks.length
    );
    if (nextIdx >= stepsNow.length) {
      setScreen("output");
      setCopyStep(0);
      return;
    }
    const bounded = Math.max(0, nextIdx);
    const targetStep = stepsNow[bounded];
    setStepIdx(bounded);
    if (targetStep.id === "trickPlacement") {
      setPlaceIdx(0);
      setChoiceIdx(0);
      return;
    }
    const choices = getChoicesForStep(targetStep.id, state.picks.genre);
    const existingId = state.picks[targetStep.id];
    const found = existingId ? choices.findIndex((c) => c.id === existingId) : 0;
    setChoiceIdx(found >= 0 ? found : 0);
  };

  const stepBack = () => {
    if (customEditing) { setCustomEditing(false); return; }
    if (lyricsEditing) { setLyricsEditing(false); return; }
    if (wildPreview) { setWildPreview(null); return; }
    if (currentStep?.id === "trickPlacement" && placeIdx > 0) {
      setPlaceIdx((p) => p - 1);
      setChoiceIdx(0);
      return;
    }
    if (safeStepIdx === 0) { setScreen("home"); return; }
    goToStep(safeStepIdx - 1);
  };

  const handleWizardOk = () => {
    if (!currentStep) return;
    stopSpeaking();

    if (wildPreview) {
      if (currentStep.multiPick) {
        const newTrick: ItemisedTrick = {
          id: "wild-" + Date.now(),
          label: wildPreview.label,
          prompt: wildPreview.prompt,
          placement: "Before Drop 1",
        };
        setState((s) => ({ ...s, selectedTricks: [...s.selectedTricks, newTrick] }));
        setWildPreview(null);
        showToast(`Added: ${wildPreview.label}`);
        return;
      }
      setState((s) => ({
        ...s,
        picks: { ...s.picks, [currentStep.id]: "wildcard" },
        wildcards: { ...s.wildcards, [currentStep.id]: wildPreview },
      }));
      setWildPreview(null);
      goToStep(safeStepIdx + 1);
      return;
    }

    if (customEditing) {
      const val = customDraft.trim();
      if (!val) { showToast("Type or speak an idea first"); return; }
      if (currentStep.multiPick) {
        const newTrick: ItemisedTrick = {
          id: "custom-" + Date.now(),
          label: val.slice(0, 28),
          prompt: val,
          placement: "Before Drop 1",
        };
        setState((s) => ({ ...s, selectedTricks: [...s.selectedTricks, newTrick] }));
        setCustomDraft("");
        setCustomEditing(false);
        showToast(`Added: ${newTrick.label}`);
        return;
      }
      setState((s) => ({
        ...s,
        picks: { ...s.picks, [currentStep.id]: "custom" },
        customs: { ...s.customs, [currentStep.id]: val },
      }));
      setCustomDraft("");
      setCustomEditing(false);
      goToStep(safeStepIdx + 1);
      return;
    }

    if (lyricsEditing) {
      setState((s) => ({
        ...s,
        picks: { ...s.picks, lyricsInput: lyricsDraft.trim() ? "paste-lyrics" : "auto-lyrics" },
        userLyrics: lyricsDraft,
      }));
      setLyricsEditing(false);
      goToStep(safeStepIdx + 1);
      return;
    }

    if (currentStep.id === "trickPlacement") {
      const target = TRICK_PLACEMENTS[safeChoiceIdx] || TRICK_PLACEMENTS[0];
      setState((s) => ({
        ...s,
        selectedTricks: s.selectedTricks.map((t, idx) =>
          idx === placeIdx ? { ...t, placement: target.id } : t
        ),
      }));
      if (placeIdx + 1 < state.selectedTricks.length) {
        setPlaceIdx((p) => p + 1);
        setChoiceIdx(0);
      } else {
        goToStep(safeStepIdx + 1);
      }
      return;
    }

    if (!currentChoice) return;

    if (currentStep.multiPick) {
      if (currentChoice.id === DONE_MOVE_ON.id) {
        const nextCount = state.selectedTricks.length;
        const stepsNow = getActiveSteps(state.picks.vocalType, nextCount);
        const curIdxNow = stepsNow.findIndex((s) => s.id === "tricks");
        goToStep(curIdxNow + 1, state.picks.vocalType, nextCount);
        return;
      }
      if (currentChoice.id === "custom") {
        setCustomDraft("");
        setCustomEditing(true);
        return;
      }
      if (state.selectedTricks.some((t) => t.id === currentChoice.id)) {
        // v7: OK on a trick that is already picked takes it off again (toggle)
        setState((s) => ({ ...s, selectedTricks: s.selectedTricks.filter((t) => t.id !== currentChoice.id) }));
        showToast(`Removed: ${currentChoice.label}`);
        return;
      }
      const item: ItemisedTrick = {
        id: currentChoice.id,
        label: currentChoiceRaw.label,
        prompt: currentChoice.prompt,
        placement: "Before Drop 1",
      };
      setState((s) => ({ ...s, selectedTricks: [...s.selectedTricks, item] }));
      showToast(`✓ Added: ${currentChoice.label}`);
      return;
    }

    if (currentStep.id === "lyricsInput") {
      if (currentChoice.id === "paste-lyrics") {
        setLyricsDraft(state.userLyrics || "");
        setLyricsEditing(true);
        return;
      }
      setState((s) => ({ ...s, picks: { ...s.picks, lyricsInput: "auto-lyrics" }, userLyrics: "" }));
      goToStep(safeStepIdx + 1);
      return;
    }

    if (currentChoice.id === "custom") {
      setCustomDraft(state.customs[currentStep.id] || "");
      setCustomEditing(true);
      return;
    }

    // Standard single-pick: save and AUTO-ADVANCE immediately!
    const nextVocal = currentStep.id === "vocalType" ? currentChoice.id : state.picks.vocalType;
    setState((s) => ({
      ...s,
      picks: { ...s.picks, [currentStep.id]: currentChoice.id },
    }));
    const nextSteps = getActiveSteps(nextVocal, state.selectedTricks.length);
    const curPos = nextSteps.findIndex((s) => s.id === currentStep.id);
    goToStep((curPos >= 0 ? curPos : safeStepIdx) + 1, nextVocal, state.selectedTricks.length);
  };

  const triggerWildcard = () => {
    if (!currentStep) return;
    const pool = WILDCARDS[currentStep.id] || WILDCARDS.genre;
    const pick = pool[wildRoll % pool.length];
    setWildRoll((n) => n + 1);
    setWildPreview(pick);
  };

  const removeTrick = (id: string) => {
    setState((s) => ({ ...s, selectedTricks: s.selectedTricks.filter((t) => t.id !== id) }));
  };

  const saveCurrentSong = async (toggleFav = false) => {
    const genreLabel = GENRE_CHOICES.find((g) => g.id === state.picks.genre)?.label || "Custom";
    const existingIdx = savedSongs.findIndex((s) => s.title === output.title);
    const now = new Date().toISOString();
    let updatedList: SavedSong[];
    let isFav: boolean;

    const snapshot: SavedSong["snapshot"] = {
      picks: { ...state.picks },
      customs: { ...state.customs },
      wildcards: { ...state.wildcards },
      selectedTricks: [...state.selectedTricks],
      userLyrics: state.userLyrics,
      tweaks: [...state.tweaks],
      miniMode: state.miniMode,
      customTitle: state.customTitle,
    };

    if (existingIdx >= 0) {
      const prev = savedSongs[existingIdx];
      isFav = toggleFav ? !prev.favourite : prev.favourite;
      const nextItem: SavedSong = {
        ...prev,
        genreLabel,
        bpm: output.bpm,
        musicalKey: output.musicalKey,
        updatedAt: now,
        favourite: isFav,
        snapshot,
      };
      updatedList = [...savedSongs];
      updatedList[existingIdx] = nextItem;
    } else {
      isFav = toggleFav;
      const nextItem: SavedSong = {
        id: crypto.randomUUID(),
        title: output.title,
        genreLabel,
        bpm: output.bpm,
        musicalKey: output.musicalKey,
        updatedAt: now,
        favourite: isFav,
        snapshot,
      };
      updatedList = [nextItem, ...savedSongs];
    }

    setSavedSongs(updatedList);
    showToast(isFav ? "Saved ★ Favourite" : "Saved to Songs ✓");
    if (state.syncConfig.enabled && state.syncConfig.accessToken) {
      syncLibraryWithSupabase(state.syncConfig, updatedList).catch(() => {});
    }
  };

  const loadSongFromLibrary = (song: SavedSong) => {
    setState((s) => ({
      ...s,
      picks: { ...song.snapshot.picks },
      customs: { ...song.snapshot.customs },
      wildcards: { ...song.snapshot.wildcards },
      selectedTricks: [...song.snapshot.selectedTricks],
      userLyrics: song.snapshot.userLyrics,
      tweaks: [...song.snapshot.tweaks],
      miniMode: song.snapshot.miniMode,
      customTitle: song.snapshot.customTitle,
      currentSongId: song.id,
    }));
    setScreen("output");
    setOutTab("style");
    setCopyStep(0);
    showToast(`Loaded: ${song.title}`);
  };

  const handleOpenInSuno = () => {
    const first = copyOrder[0];
    if (first) {
      setOutTab(first.key);
      setCopyStep(copyOrder.length > 1 ? 1 : 0);
      setCopiedKey(first.key);
      void copyText(first.text, first.label, first.key);
    }
    window.open("https://suno.com/create", "_blank", "noopener,noreferrer");
    showToast(`Copied ${first?.label} ✓ Paste in Suno, then tap Copy next`);
  };

  const handleCopyNext = () => {
    const idx = copyStep % copyOrder.length;
    const item = copyOrder[idx];
    if (!item) return;
    const nextIdx = (idx + 1) % copyOrder.length;
    const nextLabel = copyOrder[nextIdx]?.label || "Lyrics";
    setOutTab(item.key);
    setCopyStep(nextIdx);
    setCopiedKey(item.key);
    void copyText(item.text, item.label, item.key);
    showToast(`✓ Copied ${item.label} → Next: ${nextLabel}`);
  };

  const handleSignInSuno = async () => {
    const url = proxyDraft.trim().replace(/\/+$/, "");
    if (!url) {
      showToast("Add your Vercel Suno proxy URL first");
      return;
    }
    try {
      setSunoBusy(true);
      setState((s) => ({ ...s, sunoAuth: { ...s.sunoAuth, proxyUrl: url } }));
      await startSunoSignIn(url);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Could not start Suno sign-in");
      setSunoBusy(false);
    }
  };

  const handleMakeInSuno = async () => {
    try {
      setSunoBusy(true);
      const res = await createSongInSuno(state.sunoAuth, output, state.miniMode);
      setSunoClips(res.clips);
      if (res.creditsLeft !== undefined) setSunoCredits(res.creditsLeft);
      showToast(res.clips.length ? "Song ready to play ✓" : "Sent to Suno ✓");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Suno generation failed");
    } finally {
      setSunoBusy(false);
    }
  };

  const handleInitReset = () => {
    if (!initConfirm) {
      setInitConfirm(true);
      window.setTimeout(() => setInitConfirm(false), 3200);
      return;
    }
    setInitConfirm(false);
    stopSpeaking();
    setState((prev) => ({
      ...FRESH_STATE,
      textSize: prev.textSize,
      sunoAuth: prev.sunoAuth,
      syncConfig: prev.syncConfig,
    }));
    setStepIdx(0);
    setChoiceIdx(0);
    setWildPreview(null);
    setCustomEditing(false);
    setLyricsEditing(false);
    setScreen("home");
    showToast("Fresh 8-Track session ready");
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseBackupJson(String(reader.result || ""));
      if (!parsed) {
        showToast("Invalid backup file");
        return;
      }
      const imported = parsed.library || [];
      const byId = new Map<string, SavedSong>();
      [...imported, ...savedSongs].forEach((s) => byId.set(s.id, s));
      setSavedSongs(Array.from(byId.values()));
      showToast(`Loaded ${imported.length} songs from backup ✓`);
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleSendMagicLink = async () => {
    if (!syncUrlDraft.trim() || !syncKeyDraft.trim() || !syncEmailDraft.trim()) {
      showToast("Fill in Project URL, Anon Key & Email");
      return;
    }
    try {
      setSyncBusy(true);
      const nextCfg: SupabaseSyncConfig = {
        ...state.syncConfig,
        enabled: true,
        url: syncUrlDraft.trim(),
        anonKey: syncKeyDraft.trim(),
        email: syncEmailDraft.trim(),
      };
      await sendMagicLink(nextCfg);
      setState((s) => ({ ...s, syncConfig: nextCfg }));
      showToast("Check your email for the sign-in link ✓");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Magic link failed");
    } finally {
      setSyncBusy(false);
    }
  };

  const handleSyncNow = async () => {
    try {
      setSyncBusy(true);
      const res = await syncLibraryWithSupabase(state.syncConfig, savedSongs);
      if (res.songs) setSavedSongs(res.songs);
      showToast(res.msg || "Synced ✓");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Sync failed");
    } finally {
      setSyncBusy(false);
    }
  };

  const currentOutText =
    outTab === "style"
      ? output.style
      : outTab === "lyrics"
      ? output.lyrics
      : outTab === "exclude"
      ? output.exclude
      : outTab === "title"
      ? output.title
      : output.trickSummary.join("\n") || "No tricks picked yet.";

  const currentOutLimit =
    outTab === "style" || outTab === "exclude" ? 1000 : outTab === "lyrics" ? 5000 : outTab === "title" ? 80 : 0;

  // v6: fit layer text to the space left under the picture, shrinking the picture first, then the text a little (no cut text, no scrolling)
  useEffect(() => {
    if (screen !== "layers") return;
    const fit = () => {
      const box = document.querySelector<HTMLElement>(".et-layertext");
      const inner = document.querySelector<HTMLElement>(".et-layertext-in");
      const pic = document.querySelector<HTMLElement>(".et-pic-layer");
      if (!box || !inner) return;
      const start = Math.round(16 * scale);
      const floor = Math.round(12.5 * scale * 2) / 2;
      if (pic) { pic.style.height = ""; pic.style.flex = ""; pic.style.display = ""; }
      inner.style.lineHeight = "";
      box.style.padding = "";
      inner.style.fontSize = start + "px";
      const body = box.parentElement as HTMLElement;
      const room = () => {
        const kids = Array.from(body.children).filter((k) => k !== box) as HTMLElement[];
        const used = kids.reduce((a, k) => a + k.getBoundingClientRect().height + 6, 0);
        return body.clientHeight - used - 18;
      };
      const fits = () => inner.getBoundingClientRect().height <= room();
      // 1) give the text more room by making the picture smaller (down to 64px)
      if (pic) {
        let h = pic.getBoundingClientRect().height;
        while (!fits() && h > 64) {
          h = Math.max(64, h - 10);
          pic.style.height = h + "px";
          pic.style.flex = "0 0 auto";
        }
      }
      // 2) then shrink the text a little, down to 12.5px
      let size = start;
      while (!fits() && size > 12.5) {
        size -= 0.5;
        inner.style.fontSize = size + "px";
      }
      // 3) still too long (small phones): hide the picture, then shrink to 11px at most
      if (!fits() && pic) {
        pic.style.display = "none";
        size = start;
        inner.style.fontSize = size + "px";
        while (!fits() && size > 11) {
          size -= 0.5;
          inner.style.fontSize = size + "px";
        }
        // 4) last resort on very small screens: slightly tighter lines
        if (!fits()) inner.style.lineHeight = "1.22";
        if (!fits()) box.style.padding = "2px 8px";
      }
    };
    const id = window.requestAnimationFrame(() => window.requestAnimationFrame(fit));
    window.addEventListener("resize", fit);
    return () => { window.cancelAnimationFrame(id); window.removeEventListener("resize", fit); };
  }, [screen, layerIdx, output, scale, mode]);

  const isCurrentSavedFav = savedSongs.some((s) => s.title === output.title && s.favourite);
  const micSupported = Boolean(getSpeechRecognitionCtor());

  return (
    <div
      className="et-root"
      data-mode={mode}
      style={{
        height: "100dvh",
        width: "100%",
        maxWidth: 460,
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        position: "relative",
        boxSizing: "border-box",
      }}
    >
      <style>{SKIN_CSS}</style>
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        style={{ display: "none" }}
        onChange={handleImportBackup}
      />

      {/* TOP STUDIO HEADER PLATE + UTILITY ROW */}
      <div style={{ display: "flex", flexDirection: "column", gap: 5, flexShrink: 0 }}>
        <HeaderPlate version={APP_VERSION} mode={mode} onToggleMode={toggleMode} onMenu={() => setMenuOpen((o) => !o)} menuOpen={menuOpen} />
        <div className="et-tools">
          <button type="button" className={"et-tool" + (screen === "home" ? " on" : "")} style={TOP_BTN} onClick={() => { stopSpeaking(); setScreen("home"); }}>
            Home
          </button>
          <button
            type="button"
            className={"et-tool" + (screen === "songs" ? " on" : "")} style={TOP_BTN}
            onClick={() => { stopSpeaking(); setScreen("songs"); }}
          >
            Songs
          </button>
          <button
            type="button"
            className={"et-tool" + (screen === "edit" ? " on" : "")} style={TOP_BTN}
            onClick={() => { stopSpeaking(); setEditIdx(activeTrackNum - 1); setScreen("edit"); }}
          >
            Edit
          </button>
          <button
            type="button"
            className={"et-tool" + (initConfirm ? " alert" : "")}
            style={TOP_BTN}
            onClick={handleInitReset}
          >
            {initConfirm ? "Sure?" : "Init"}
          </button>
          <button
            type="button"
            className="et-tool"
            style={TOP_BTN}
            onClick={() => setState((s) => ({ ...s, textSize: NEXT_SIZE[s.textSize] }))}
            title="Text size"
          >
            {SIZE_LABEL[state.textSize]}
          </button>
        </div>
      </div>

      {/* 1 TO 8 STICKER STEPS + TRACK NAME */}
      <div className="et-steps">
        {([1, 2, 3, 4, 5, 6, 7, 8] as TrackNum[]).map((num) => {
          const st = trackStatus[num];
          return (
            <button
              key={num}
              type="button"
              className={"et-step" + (st === "current" ? " now" : st === "done" ? " done" : "")}
              aria-label={"Track " + num + ", " + levelTrackName(num, level, TRACK_LABELS[num].name)}
              aria-current={st === "current" ? "step" : undefined}
              onClick={() => {
                const idx = activeSteps.findIndex((s) => s.track === num);
                if (idx >= 0) {
                  setScreen("wizard");
                  goToStep(idx);
                }
              }}
            >
              {num}
            </button>
          );
        })}
      </div>
      <div className="et-trackname">
        <span>Track {activeTrackNum} · {levelTrackName(activeTrackNum, level, TRACK_LABELS[activeTrackNum].name)}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <small>{APP_VERSION}{state.miniMode ? " · MINI" : ""}</small>
          {screen !== "level" && (
            <button
              type="button"
              className={"et-info-btn" + (infoOpen ? " on" : "")}
              aria-label={infoOpen ? "Close info" : "What does this do?"}
              aria-expanded={infoOpen}
              onClick={() => setInfoOpen((o) => !o)}
            >
              {infoOpen ? "✕" : "i"}
            </button>
          )}
        </span>
      </div>

      {/* MAIN STATIC STUDIO CARD (ZERO SCROLLING) */}
      <div className="et-main">
        {infoOpen && screen !== "level" && (
          <div className="et-info" role="dialog" aria-label={info.title + " info"} onClick={() => setInfoOpen(false)}>
            <div className="et-info-card">
              <div className="et-info-title">{screen === "home" && !state.miniMode ? "Eight Track" : info.title}</div>
              <div className="et-info-box">
                <b>What it does</b>
                <span>{screen === "home" && !state.miniMode ? "Build a song for Suno, one clear picture at a time. Use the arrows to look and OK to choose." : info.does}</span>
              </div>
              <div className="et-info-box">
                <b>How it changes your music</b>
                <span>{screen === "home" && !state.miniMode ? "Each step adds one part: sound, beat, tune, voice, shape and final polish." : info.changes}</span>
              </div>
              <div className="et-info-hint">Tap anywhere to close</div>
            </div>
          </div>
        )}

        {/* === LEVEL PICKER (first launch, or from the menu) === */}
        {screen === "level" && (
          <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", textAlign: "center", gap: 6, padding: "4px 4px" }}>
            <div className="et-level-head">
              <div className="et-level-title" style={{ fontSize: Math.round(30 * scale) }}>Choose your level</div>
              <div className="et-level-sub" style={{ fontSize: Math.round(17 * scale) }}>How much music words?</div>
            </div>
            <div className="et-level-card">
              <div className="et-level-name" style={{ fontSize: Math.round(34 * scale) }}>{LEVEL_NAME[LEVELS[levelIdx]]}</div>
              <div className="et-level-desc" style={{ fontSize: Math.round(18 * scale) }}>{LEVEL_DESC[LEVELS[levelIdx]]}</div>
            </div>
            <div className="et-level-dots" aria-hidden="true">
              {LEVELS.map((l, i) => (
                <span key={l} className={i === levelIdx ? "on" : ""}>{LEVEL_NAME[l]}</span>
              ))}
            </div>
            <div className="et-level-speed" style={{ fontSize: Math.round(16 * scale) }}>
              <b>Speed setting:</b>{" "}
              {LEVELS[levelIdx] === "beginner" ? "How fast the song feels" : LEVELS[levelIdx] === "medium" ? "Tempo (speed)" : "BPM 140, half-time"}
            </div>
            <div className="et-count">{levelIdx + 1} of {LEVELS.length}</div>
          </div>
        )}

        {/* === HOME SCREEN === */}
        {screen === "home" && (
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              textAlign: "center",
              padding: "6px 4px",
            }}
          >
            <div className="et-pic" style={{ flex: "0 1 250px" }}>
              <img src={pictureFor("home")} alt="" />
            </div>
            <div>
              <h1 style={{ margin: "0 0 6px", fontSize: Math.round(25 * scale), fontWeight: 900, color: "var(--text)" }}>
                Eight Track Studio
              </h1>
              <p style={{ margin: 0, fontSize: Math.round(15 * scale), lineHeight: 1.4, color: "var(--muted)" }}>
                Build a pro Suno track one clear picture at a time. No scrolling. Press OK to move forward.
              </p>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
              <button
                type="button"
                style={{
                  ...PILL_BTN,
                  borderColor: state.miniMode ? "#2F6B2A" : "var(--line)",
                  color: state.miniMode ? "var(--text)" : "var(--text)",
                }}
                onClick={() => setState((s) => ({ ...s, miniMode: !s.miniMode }))}
              >
                Mini Mode: {state.miniMode ? "ON" : "OFF"}
              </button>
              {savedSongs.length > 0 && (
                <button type="button" className="et-btn" onClick={() => setScreen("songs")}>
                  Saved Songs ({savedSongs.length})
                </button>
              )}
            </div>
          </div>
        )}

        {/* === WIZARD STEP SCREEN === */}
        {screen === "wizard" && currentStep && (
          <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 6 }}>
            <div className="et-qrow">
              <button type="button" className="et-back" onClick={stepBack}>
                ‹ Back
              </button>
              <div style={{ textAlign: "center", flex: 1, minWidth: 0 }}>
                <div className="et-q" style={{ fontSize: Math.round(23 * scale) }}>
                  {currentStep.id === "trickPlacement"
                    ? `Place Trick ${placeIdx + 1} of ${state.selectedTricks.length}`
                    : levelQuestion(currentStep, level)}
                </div>
              </div>
              {currentStep.id !== "lyricsInput" && currentStep.id !== "trickPlacement" ? (
                <button
                  type="button"
                  onClick={triggerWildcard}
                  className="et-wild"
                >
                  Wild
                </button>
              ) : (
                <span className="et-wildspacer" />
              )}
            </div>

            {currentStep.multiPick && state.selectedTricks.length > 0 && (
              <div className="et-tags" style={{ maxHeight: 76, overflow: "hidden" }}>
                {state.selectedTricks.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    className="et-tag"
                    onClick={() => removeTrick(t.id)}
                    title="Tap to remove"
                  >
                    <b style={idx === state.selectedTricks.length - 1 ? { background: "#A83326", color: "#FFF8E8" } : undefined}>{idx + 1}</b> {shownTrick(t.id, t.label).length > 26 ? shownTrick(t.id, t.label).slice(0, 25) + "…" : shownTrick(t.id, t.label)} ×
                  </button>
                ))}
              </div>
            )}

            {currentStep.id === "trickPlacement" && state.selectedTricks[placeIdx] && (
              <div
                className="et-place"
                style={{ fontSize: Math.round(16 * scale) }}
              >
                {shownTrick(state.selectedTricks[placeIdx].id, state.selectedTricks[placeIdx].label)}
              </div>
            )}

            {customEditing ? (
              <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 10 }}>
                <div style={{ fontSize: Math.round(15 * scale), fontWeight: 800, color: "var(--text)", textAlign: "center" }}>
                  Type or speak your idea:
                </div>
                <textarea
                  value={customDraft}
                  onChange={(e) => setCustomDraft(e.target.value)}
                  placeholder="Describe what you want in plain words..."
                  rows={4}
                  autoFocus
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    background: "#FFFDF6",
                    color: "#1B1714",
                    border: "2.5px solid #1B1714",
                    borderRadius: 10,
                    padding: 12,
                    fontSize: Math.round(16 * scale),
                    resize: "none",
                    outline: "none",
                  }}
                />
                {micSupported && (
                  <button
                    type="button"
                    onClick={() => startDictation((t) => setCustomDraft((prev) => (prev ? prev + " " + t : t)))}
                    style={{
                      ...PILL_BTN,
                      alignSelf: "center",
                      borderColor: listening ? "#A83326" : "var(--text)",
                      color: listening ? "#A83326" : "var(--text)",
                    }}
                  >
                    {listening ? "🎙 Listening… tap to stop" : "🎙 Speak Idea"}
                  </button>
                )}
              </div>
            ) : lyricsEditing ? (
              <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 8 }}>
                <div style={{ fontSize: Math.round(13.5 * scale), color: "var(--text)", textAlign: "center", fontWeight: 700 }}>
                  Use [square brackets] for cues, (round) for ad-libs
                </div>
                <textarea
                  value={lyricsDraft}
                  onChange={(e) => setLyricsDraft(e.target.value)}
                  placeholder={"[Verse 1]\nPaste or speak your lyrics here...\n(Yeah, keep it locked)"}
                  rows={6}
                  autoFocus
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    background: "#FFFDF6",
                    color: "#1B1714",
                    border: "2.5px solid #1B1714",
                    borderRadius: 10,
                    padding: 10,
                    fontSize: Math.round(14.5 * scale),
                    lineHeight: 1.4,
                    resize: "none",
                    outline: "none",
                  }}
                />
                {micSupported && (
                  <button
                    type="button"
                    onClick={() => startDictation((t) => setLyricsDraft((prev) => (prev ? prev + "\n" + t : t)))}
                    style={{
                      ...PILL_BTN,
                      alignSelf: "center",
                      borderColor: listening ? "#A83326" : "var(--text)",
                      color: listening ? "#A83326" : "var(--stickerText)",
                    }}
                  >
                    {listening ? "🎙 Listening… tap to stop" : "🎙 Speak Lyrics"}
                  </button>
                )}
              </div>
            ) : (
              <div
                style={{
                  flex: 1,
                  minHeight: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 0,
                }}
              >
                <div className="et-pic">
                  <img
                    src={pictureFor(
                      wildPreview ? "wild" : currentStep.id === "trickPlacement" ? (TRICK_PLACEMENTS[safeChoiceIdx]?.label || currentChoice?.id || "console") : currentChoice?.id || "custom",
                      currentChoice?.icon
                    )}
                    alt=""
                  />
                </div>
                <div style={{ padding: "0 4px" }}>
                  <div
                    className="et-title"
                    style={{
                      fontSize: Math.round(28 * scale),
                      color: undefined,
                    }}
                  >
                    {wildPreview ? `⚡ ${wildPreview.label}` : currentChoice?.label}
                  </div>
                  <div
                    className="et-desc"
                    style={{
                      fontSize: Math.round(18.5 * scale),
                      maxWidth: 330,
                      margin: "5px auto 0",
                    }}
                  >
                    {wildPreview ? wildPreview.desc : currentChoice?.desc}
                  </div>
                </div>
                <div className="et-count">
                  {wildPreview
                    ? "Wildcard · OK accepts · ‹ › cancels"
                    : `${safeChoiceIdx + 1} of ${currentChoices.length}${currentStep.multiPick ? " · OK picks or removes · Done is last" : ""}`}
                </div>
              </div>
            )}
          </div>
        )}

        {/* === OUTPUT SCREEN === */}
        {screen === "output" && (
          <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 7 }}>
            <div className="et-tabs">
              {(
                [
                  { id: "style", label: "Style" },
                  { id: "lyrics", label: "Lyrics" },
                  ...(!state.miniMode ? [{ id: "exclude", label: "Exclude" }] : []),
                  { id: "title", label: "Title" },
                  ...(output.trickSummary.length ? [{ id: "tricks", label: "Tricks" }] : []),
                  { id: "suno", label: "Suno" },
                ] as { id: OutputTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setOutTab(tab.id)}
                  className={"et-tab" + (outTab === tab.id ? " on" : "")}
                >
                  {copiedKey === tab.id ? "✓ " : ""}
                  {tab.label}
                </button>
              ))}
            </div>

            {outTab === "suno" ? (
              <div
                className="et-box"
                style={{
                  justifyContent: "space-between",
                  gap: 8,
                }}
              >
                {state.sunoAuth.accessToken && state.sunoAuth.proxyUrl ? (
                  <>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 13, fontWeight: 800, color: "var(--text)" }}>✓ Signed in with Suno</span>
                      {sunoCredits !== null && (
                        <span style={{ fontSize: 12, color: "var(--text)", fontWeight: 700 }}>{sunoCredits} credits left</span>
                      )}
                    </div>
                    <button
                      type="button"
                      disabled={sunoBusy}
                      onClick={handleMakeInSuno}
                      style={{
                        background: "#F0BE3C",
                        color: "#1B1714",
                        border: "none",
                        borderRadius: 10,
                        padding: "11px 14px",
                        fontSize: 15,
                        fontWeight: 900,
                        cursor: "pointer",
                      }}
                    >
                      {sunoBusy ? "Making your song…" : "Make my song"}
                    </button>
                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      {sunoClips.slice(0, 2).map((clip) => (
                        <div key={clip.id} style={{ background: "var(--sticker)", border: "2px solid var(--line)", borderRadius: 8, padding: 6 }}>
                          <div style={{ fontSize: 12, fontWeight: 800, color: "var(--text)", marginBottom: 4 }}>{clip.title}</div>
                          {clip.audioUrl ? (
                            <audio controls src={clip.audioUrl} style={{ width: "100%", height: 32 }} />
                          ) : (
                            <div style={{ fontSize: 11.5, color: "var(--muted)" }}>Status: {clip.status}</div>
                          )}
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="et-btn" style={{ alignSelf: "flex-end", fontSize: 11 }}
                      onClick={() => setState((s) => ({ ...s, sunoAuth: { ...s.sunoAuth, accessToken: "" } }))}
                    >
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <div style={{ fontSize: Math.round(13.5 * scale), color: "var(--text)", lineHeight: 1.4 }}>
                      <strong style={{ color: "var(--text)" }}>Ready now:</strong> Tap <strong>Open in Suno</strong> below, then tap <strong>Copy next</strong> to paste Lyrics → Style → {state.miniMode ? "" : "Exclude → "}Title in order.
                    </div>
                    <div style={{ borderTop: "2px solid var(--line)", paddingTop: 8, display: "flex", flexDirection: "column", gap: 6 }}>
                      <div style={{ fontSize: 12, fontWeight: 800, color: "var(--muted)" }}>
                        Optional direct Suno OAuth (needs your Vercel proxy URL):
                      </div>
                      <input
                        value={proxyDraft}
                        onChange={(e) => setProxyDraft(e.target.value)}
                        placeholder="https://your-eight-track.vercel.app"
                        style={{
                          background: "#FFFDF6",
                          color: "#1B1714",
                          border: "2px solid var(--line)",
                          borderRadius: 7,
                          padding: "7px 9px",
                          fontSize: 12.5,
                        }}
                      />
                      <button
                        type="button"
                        disabled={sunoBusy}
                        onClick={handleSignInSuno}
                        className="et-btn"
                      >
                        {sunoBusy ? "Connecting…" : "Sign in with Suno"}
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="et-box">
                <div className="et-boxlabel">
                  <b>{outTab === "style" ? "Style box" : outTab === "lyrics" ? "Lyrics box" : outTab === "exclude" ? "Exclude box" : outTab === "title" ? "Title" : "Studio tricks"}</b>
                  <span>{currentOutLimit > 0 ? currentOutText.length + " / " + currentOutLimit : output.trickSummary.length + " tricks"}</span>
                </div>
                <div
                  className="et-boxtext"
                  style={{
                    fontSize: Math.round(16.5 * scale),
                    lineHeight: 1.45,
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {currentOutText}
                </div>
              </div>
            )}

            <div className="et-actions">
              <button
                type="button"
                className={"et-act" + (copiedKey === outTab ? "" : " primary")}
                onClick={() => copyText(currentOutText, outTab.toUpperCase(), outTab)}
              >
                {copiedKey === outTab ? "✓ Copied" : outTab === "suno" ? "Copy all" : "Copy " + outTab}
              </button>
              <button
                type="button"
                className="et-act"
                onClick={handleOpenInSuno}
              >
                Open in Suno ↗
              </button>
            </div>

            <div className="et-mini">
              <button
                type="button"
                className="et-mini-btn"
                onClick={() => { setTweakStage("section"); setTweakSecIdx(0); setScreen("tweak"); }}
              >
                Tweak
              </button>
              <button type="button" className="et-mini-btn" onClick={() => { setLayerIdx(0); setScreen("layers"); }}>
                Layers
              </button>
              <button
                type="button"
                className={"et-mini-btn" + (isCurrentSavedFav ? " on" : "")}
                onClick={() => saveCurrentSong(true)}
              >
                {isCurrentSavedFav ? "★ Saved" : "☆ Save"}
              </button>
              <button
                type="button"
                className={"et-mini-btn" + (state.miniMode ? " on" : "")}
                onClick={() => {
                  setState((s) => ({ ...s, miniMode: !s.miniMode }));
                  if (!state.miniMode && outTab === "exclude") setOutTab("style");
                  setCopyStep(0);
                }}
              >
                Mini {state.miniMode ? "ON" : "OFF"}
              </button>
            </div>
          </div>
        )}

        {/* === LAYER WORKFLOW SCREEN === */}
        {screen === "layers" && output.layerCards[layerIdx] && (
          <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", justifyContent: "flex-start", textAlign: "center", gap: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <button type="button" className="et-btn" style={{ padding: "4px 9px", fontSize: 12 }} onClick={() => setScreen("output")}>
                ← Output
              </button>
              <span style={{ fontSize: 13, fontWeight: 800, color: "var(--text)" }}>
                Layer Workflow · {layerIdx + 1 < output.layerCards.length ? `${layerIdx + 1} of ${output.layerCards.length - 1}` : "Final"}
              </span>
              <span style={{ width: 58 }} />
            </div>
            <div className="et-pic et-pic-sm et-pic-layer">
              <img className="et-pic-img" src={pictureFor("layers")} alt="" />
            </div>
            <div className="et-layerbody">
              <div style={{ fontSize: Math.round(19 * scale), fontWeight: 900, color: "var(--text)", marginBottom: 4 }}>
                {output.layerCards[layerIdx].title}
              </div>
              <div style={{ fontSize: Math.round(13.5 * scale), color: "var(--muted)", marginBottom: 6 }}>
                {output.layerCards[layerIdx].subtitle}
              </div>
              <div
                className="et-layertext"
                style={{
                  background: "var(--sticker)",
                  border: "2px solid var(--line)",
                  borderRadius: 12,
                  padding: "8px 10px",
                  color: "var(--stickerText)",
                  flex: "0 1 auto",
                  minHeight: 0,
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span className="et-layertext-in" style={{ fontSize: Math.round(15 * scale), lineHeight: 1.4 }}>{output.layerCards[layerIdx].text}</span>
              </div>
            </div>
          </div>
        )}

        {/* === SAVED SONGS LIBRARY SCREEN === */}
        {screen === "songs" && (
          <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
              <button
                type="button"
                className="et-btn" style={{ padding: "4px 9px", fontSize: 12 }}
                onClick={() => setScreen(Object.keys(state.picks).length ? "output" : "home")}
              >
                ← Back
              </button>
              <button
                type="button"
                style={{
                  ...PILL_BTN,
                  padding: "4px 10px",
                  fontSize: 12,
                  borderColor: favOnly ? "#E07B2A" : "var(--line)",
                  color: favOnly ? "#7A4A00" : "var(--text)",
                }}
                onClick={() => { setFavOnly((f) => !f); setSongIdx(0); }}
              >
                {favOnly ? "★ Favourites Only" : `All Songs (${savedSongs.length})`}
              </button>
              <button
                type="button"
                style={{
                  ...PILL_BTN,
                  padding: "4px 9px",
                  fontSize: 12,
                  borderColor: state.syncConfig.enabled ? "#2F6B2A" : "var(--line)",
                }}
                onClick={() => setShowSyncModal(true)}
              >
                Sync ({state.syncConfig.enabled ? "On" : "Off"})
              </button>
            </div>

            {showSyncModal ? (
              <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 7 }}>
                <div style={{ fontSize: 14, fontWeight: 900, color: "var(--text)" }}>
                  Optional Cloud Sync (Off by default)
                </div>
                <div style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.35 }}>
                  Your songs already save free on this device. Only turn this on if you connect your own Supabase project.
                </div>
                <input
                  value={syncUrlDraft}
                  onChange={(e) => setSyncUrlDraft(e.target.value)}
                  placeholder="Supabase Project URL"
                  style={{ background: "#FFFDF6", color: "#1B1714", border: "2px solid var(--line)", borderRadius: 7, padding: "6px 8px", fontSize: 12 }}
                />
                <input
                  value={syncKeyDraft}
                  onChange={(e) => setSyncKeyDraft(e.target.value)}
                  placeholder="Supabase Anon Key"
                  style={{ background: "#FFFDF6", color: "#1B1714", border: "2px solid var(--line)", borderRadius: 7, padding: "6px 8px", fontSize: 12 }}
                />
                <input
                  value={syncEmailDraft}
                  onChange={(e) => setSyncEmailDraft(e.target.value)}
                  placeholder="Your email for magic link"
                  style={{ background: "#FFFDF6", color: "#1B1714", border: "2px solid var(--line)", borderRadius: 7, padding: "6px 8px", fontSize: 12 }}
                />
                <div style={{ display: "flex", gap: 6 }}>
                  <button type="button" disabled={syncBusy} className="et-btn" style={{ flex: 1, borderColor: "#2F6B2A", color: "var(--stickerText)" }} onClick={handleSendMagicLink}>
                    Send Magic Link
                  </button>
                  {state.syncConfig.accessToken && (
                    <button type="button" disabled={syncBusy} className="et-btn" onClick={handleSyncNow}>
                      Sync Now
                    </button>
                  )}
                  <button type="button" className="et-btn" onClick={() => setShowSyncModal(false)}>
                    Close
                  </button>
                </div>
              </div>
            ) : currentSavedSong ? (
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-around", textAlign: "center" }}>
                <div className="et-pic et-pic-sm">
                  <img className="et-pic-img" src={pictureFor(currentSavedSong.snapshot.picks.genre || "home")} alt="" />
                </div>
                <div>
                  <div style={{ fontSize: Math.round(20 * scale), fontWeight: 900, color: "var(--text)" }}>
                    {currentSavedSong.title}
                  </div>
                  <div style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 4 }}>
                    {currentSavedSong.genreLabel} · {currentSavedSong.bpm} BPM · {currentSavedSong.musicalKey} ({safeSongIdx + 1}/{visibleSongs.length})
                  </div>
                </div>
                <div style={{ display: "flex", gap: 7 }}>
                  <button
                    type="button"
                    style={{
                      ...PILL_BTN,
                      borderColor: currentSavedSong.favourite ? "#E07B2A" : "var(--line)",
                      color: currentSavedSong.favourite ? "#7A4A00" : "var(--text)",
                    }}
                    onClick={() => {
                      setSavedSongs((list) =>
                        list.map((s) => (s.id === currentSavedSong.id ? { ...s, favourite: !s.favourite } : s))
                      );
                    }}
                  >
                    {currentSavedSong.favourite ? "★ Favourite" : "☆ Favourite"}
                  </button>
                  <button
                    type="button"
                    style={{
                      ...PILL_BTN,
                      borderColor: delConfirmId === currentSavedSong.id ? "#A83326" : "var(--line)",
                      color: delConfirmId === currentSavedSong.id ? "#A83326" : "var(--text)",
                    }}
                    onClick={() => {
                      if (delConfirmId !== currentSavedSong.id) {
                        setDelConfirmId(currentSavedSong.id);
                        return;
                      }
                      setSavedSongs((list) => list.filter((s) => s.id !== currentSavedSong.id));
                      setDelConfirmId(null);
                      setSongIdx(0);
                      showToast("Deleted song");
                    }}
                  >
                    {delConfirmId === currentSavedSong.id ? "Tap again to Delete" : "Delete"}
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: 10 }}>
                <div className="et-pic et-pic-sm">
                  <img className="et-pic-img" src={pictureFor("home")} alt="" />
                </div>
                <div style={{ fontSize: 16, fontWeight: 800, color: "var(--text)" }}>No saved songs yet</div>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>
                  Finish a track and tap ☆ Save to keep it here on your device.
                </div>
              </div>
            )}

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
              <button
                type="button"
                className="et-btn"
                onClick={() => {
                  exportBackupFile(state, savedSongs);
                  showToast("Backup file downloaded ✓");
                }}
              >
                Save Backup
              </button>
              <button type="button" className="et-btn" onClick={() => fileInputRef.current?.click()}>
                Load Backup
              </button>
            </div>
          </div>
        )}

        {/* === EDIT JUMP SCREEN === */}
        {screen === "edit" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-around", textAlign: "center" }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: "var(--text)" }}>Jump to any track</div>
            <div className="et-pic et-pic-sm">
              <img className="et-pic-img" src={pictureFor(editIdx === 8 ? "club-master" : "home")} alt="" />
            </div>
            <div>
              <div style={{ fontSize: Math.round(22 * scale), fontWeight: 900, color: "var(--text)" }}>
                {editIdx === 8 ? "Output Screen" : `Track ${editIdx + 1} · ${levelTrackName((editIdx + 1) as TrackNum, level, TRACK_LABELS[(editIdx + 1) as TrackNum].name)}`}
              </div>
              <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 4 }}>
                {editIdx + 1} of 9 · Press OK to jump
              </div>
            </div>
          </div>
        )}

        {/* === TWEAK SECTION SCREEN === */}
        {screen === "tweak" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", textAlign: "center", gap: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <button
                type="button"
                className="et-btn" style={{ padding: "4px 9px", fontSize: 12 }}
                onClick={() => {
                  if (tweakCustomEditing) setTweakCustomEditing(false);
                  else if (tweakStage === "choice") setTweakStage("section");
                  else setScreen("output");
                }}
              >
                ← Back
              </button>
              <span style={{ fontSize: 13, fontWeight: 800, color: "var(--text)" }}>
                {tweakStage === "section" ? "Pick Section to Tweak" : `Tweak: ${output.sections[tweakSecIdx]?.name}`}
              </span>
              <span style={{ width: 50 }} />
            </div>

            {tweakCustomEditing ? (
              <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 10 }}>
                <textarea
                  value={tweakCustomDraft}
                  onChange={(e) => setTweakCustomDraft(e.target.value)}
                  placeholder="Describe how to change this section..."
                  rows={4}
                  autoFocus
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    background: "#FFFDF6",
                    color: "#1B1714",
                    border: "2.5px solid #1B1714",
                    borderRadius: 10,
                    padding: 10,
                    fontSize: 15,
                    resize: "none",
                  }}
                />
                {micSupported && (
                  <button
                    type="button"
                    className="et-btn"
                    onClick={() => startDictation((t) => setTweakCustomDraft((prev) => (prev ? prev + " " + t : t)))}
                  >
                    {listening ? "🎙 Listening…" : "🎙 Speak Tweak"}
                  </button>
                )}
              </div>
            ) : tweakStage === "section" ? (
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-around" }}>
                <div className="et-pic et-pic-sm">
                  <img className="et-pic-img" src={pictureFor("tweak")} alt="" />
                </div>
                <div>
                  <div style={{ fontSize: Math.round(21 * scale), fontWeight: 900, color: "var(--text)" }}>
                    {output.sections[tweakSecIdx]?.name}
                  </div>
                  <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 4 }}>
                    {tweakSecIdx + 1} of {output.sections.length} · Press OK to tweak
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-around" }}>
                <div className="et-pic et-pic-sm">
                  <img className="et-pic-img" src={pictureFor(TWEAK_CHOICES[tweakChoiceIdx]?.icon || "tweak")} alt="" />
                </div>
                <div>
                  <div style={{ fontSize: Math.round(21 * scale), fontWeight: 900, color: "var(--text)" }}>
                    {TWEAK_CHOICES[tweakChoiceIdx]?.label}
                  </div>
                  <div style={{ fontSize: 13.5, color: "var(--muted)", marginTop: 4 }}>
                    {TWEAK_CHOICES[tweakChoiceIdx]?.desc}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* BOTTOM ‹ OK › STUDIO CONTROL DECK */}
      <div style={{ flexShrink: 0 }}>
        {screen === "level" && (
          <ControlRow
            onLeft={() => setLevelIdx((i) => (i - 1 + LEVELS.length) % LEVELS.length)}
            onOk={() => {
              const chosen = LEVELS[levelIdx];
              setLevel(chosen);
              saveLevel(chosen);
              setScreen(levelReturn === "level" ? "home" : levelReturn);
              showToast("Level: " + LEVEL_NAME[chosen]);
            }}
            okLabel="OK"
            onRight={() => setLevelIdx((i) => (i + 1) % LEVELS.length)}
          />
        )}

        {screen === "home" && (
          <ControlRow
            onLeft={savedSongs.length > 0 ? () => setScreen("songs") : undefined}
            onOk={() => { setScreen("wizard"); goToStep(safeStepIdx); }}
            okLabel={Object.keys(state.picks).length > 0 ? "GO" : "OK"}
            onRight={() => { setScreen("wizard"); goToStep(safeStepIdx); }}
          />
        )}

        {screen === "wizard" && (
          <ControlRow
            onLeft={
              customEditing || lyricsEditing
                ? undefined
                : () => {
                    if (wildPreview) { setWildPreview(null); return; }
                    setChoiceIdx((i) => (i - 1 + currentChoices.length) % currentChoices.length);
                  }
            }
            onOk={handleWizardOk}
            okLabel="OK"
            tint={wildPreview ? "violet" : currentChoice?.id === DONE_MOVE_ON.id ? "green" : "red"}
            onRight={
              customEditing || lyricsEditing
                ? undefined
                : () => {
                    if (wildPreview) { setWildPreview(null); return; }
                    setChoiceIdx((i) => (i + 1) % currentChoices.length);
                  }
            }
          />
        )}

        {screen === "output" && (
          <ControlRow
            onLeft={() => {
              const tabs: OutputTab[] = [
                "style",
                "lyrics",
                ...(!state.miniMode ? (["exclude"] as OutputTab[]) : []),
                "title",
                ...(output.trickSummary.length ? (["tricks"] as OutputTab[]) : []),
                "suno",
              ];
              const i = tabs.indexOf(outTab);
              setOutTab(tabs[(i - 1 + tabs.length) % tabs.length]);
            }}
            onOk={handleCopyNext}
            okLabel="COPY"
            onRight={() => {
              const tabs: OutputTab[] = [
                "style",
                "lyrics",
                ...(!state.miniMode ? (["exclude"] as OutputTab[]) : []),
                "title",
                ...(output.trickSummary.length ? (["tricks"] as OutputTab[]) : []),
                "suno",
              ];
              const i = tabs.indexOf(outTab);
              setOutTab(tabs[(i + 1) % tabs.length]);
            }}
          />
        )}

        {screen === "layers" && output.layerCards[layerIdx] && (
          <ControlRow
            onLeft={() => setLayerIdx((i) => (i - 1 + output.layerCards.length) % output.layerCards.length)}
            onOk={() => {
              const card = output.layerCards[layerIdx];
              copyText(card.text, card.title, card.id);
              setCopiedLayers((prev) => ({ ...prev, [card.id]: true }));
            }}
            okLabel={copiedLayers[output.layerCards[layerIdx].id] ? "✓" : "COPY"}
            tint={copiedLayers[output.layerCards[layerIdx].id] ? "green" : "red"}
            onRight={() => setLayerIdx((i) => (i + 1) % output.layerCards.length)}
          />
        )}

        {screen === "songs" && (
          <ControlRow
            onLeft={visibleSongs.length > 1 ? () => setSongIdx((i) => (i - 1 + visibleSongs.length) % visibleSongs.length) : undefined}
            onOk={() => {
              if (currentSavedSong) loadSongFromLibrary(currentSavedSong);
              else setScreen("home");
            }}
            okLabel="OK"
            onRight={visibleSongs.length > 1 ? () => setSongIdx((i) => (i + 1) % visibleSongs.length) : undefined}
          />
        )}

        {screen === "edit" && (
          <ControlRow
            onLeft={() => setEditIdx((i) => (i - 1 + 9) % 9)}
            onOk={() => {
              if (editIdx === 8) { setScreen("output"); return; }
              const targetTrack = (editIdx + 1) as TrackNum;
              const idx = activeSteps.findIndex((s) => s.track === targetTrack);
              setScreen("wizard");
              goToStep(idx >= 0 ? idx : 0);
            }}
            okLabel="OK"
            onRight={() => setEditIdx((i) => (i + 1) % 9)}
          />
        )}

        {screen === "tweak" && (
          <ControlRow
            onLeft={
              tweakCustomEditing
                ? undefined
                : () => {
                    if (tweakStage === "section") {
                      setTweakSecIdx((i) => (i - 1 + output.sections.length) % output.sections.length);
                    } else {
                      setTweakChoiceIdx((i) => (i - 1 + TWEAK_CHOICES.length) % TWEAK_CHOICES.length);
                    }
                  }
            }
            onOk={() => {
              const sec = output.sections[tweakSecIdx];
              if (!sec) return;
              if (tweakCustomEditing) {
                const txt = tweakCustomDraft.trim();
                if (!txt) return;
                const newTw: SectionTweak = {
                  sectionIndex: tweakSecIdx,
                  sectionName: sec.name,
                  tweakId: "custom",
                  tweakLabel: "Custom",
                  customText: txt,
                };
                setState((s) => ({
                  ...s,
                  tweaks: [...s.tweaks.filter((x) => x.sectionIndex !== tweakSecIdx), newTw],
                }));
                setTweakCustomEditing(false);
                setTweakCustomDraft("");
                setScreen("output");
                showToast(`Tweaked ${sec.name} ✓`);
                return;
              }
              if (tweakStage === "section") {
                setTweakChoiceIdx(0);
                setTweakStage("choice");
                return;
              }
              const tw = TWEAK_CHOICES[tweakChoiceIdx];
              if (!tw) return;
              if (tw.id === "custom") {
                const prev = state.tweaks.find((x) => x.sectionIndex === tweakSecIdx)?.customText || "";
                setTweakCustomDraft(prev);
                setTweakCustomEditing(true);
                return;
              }
              const newTw: SectionTweak = {
                sectionIndex: tweakSecIdx,
                sectionName: sec.name,
                tweakId: tw.id,
                tweakLabel: tw.label,
              };
              setState((s) => ({
                ...s,
                tweaks: [...s.tweaks.filter((x) => x.sectionIndex !== tweakSecIdx), newTw],
              }));
              setScreen("output");
              showToast(`Tweaked ${sec.name}: ${tw.label} ✓`);
            }}
            okLabel="OK"
            onRight={
              tweakCustomEditing
                ? undefined
                : () => {
                    if (tweakStage === "section") {
                      setTweakSecIdx((i) => (i + 1) % output.sections.length);
                    } else {
                      setTweakChoiceIdx((i) => (i + 1) % TWEAK_CHOICES.length);
                    }
                  }
            }
          />
        )}
      </div>


      {/* HAMBURGER MENU: read aloud lives here so the top row matches the 5-pill Studio Black layout */}
      {menuOpen && (
        <>
          <div className="et-menu-back" onClick={() => setMenuOpen(false)} aria-hidden="true" />
          <div className="et-menu" role="menu" aria-label="Menu">
            <button
              type="button"
              role="menuitem"
              className={speaking ? "on" : ""}
              onClick={() => { setMenuOpen(false); toggleSpeak(); }}
            >
              <span aria-hidden="true">{speaking ? "⏹" : "🔊"}</span>
              {speaking ? "Stop reading" : "Read aloud"}
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => { setMenuOpen(false); toggleMode(); }}
            >
              <span aria-hidden="true">{mode === "day" ? "🌙" : "☀️"}</span>
              {mode === "day" ? "Night look" : "Day look"}
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                stopSpeaking();
                setLevelIdx(LEVELS.indexOf(level));
                setLevelReturn(screen === "level" ? "home" : screen);
                setScreen("level");
              }}
            >
              <span aria-hidden="true">🎚️</span>
              Level: {LEVEL_NAME[level]}
            </button>
            <button type="button" role="menuitem" onClick={() => setMenuOpen(false)}>
              <span aria-hidden="true">✕</span>
              Close menu
            </button>
            <div className="et-menu-ver">Eight Track {APP_VERSION}</div>
          </div>
        </>
      )}

      {/* TOAST BANNER */}
      {toast && (
        <div className="et-toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
