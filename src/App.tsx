import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  getActiveSteps,
  getChoicesForStep,
  STEPS,
  TRACK_LABELS,
  TWEAK_CHOICES,
  WILDCARDS,
} from "./data";
import { StudioIcon } from "./icons";
import { buildOutput } from "./promptEngine";
import { AppState, StepId, TextSize, TrackNum, TweakId, WildcardPick } from "./types";

const STORAGE_KEY = "eight-track-state-v1";
const APP_VERSION = "v1";

const DEFAULT_STATE: AppState = {
  picks: {},
  customs: {},
  wildcards: {},
  tweaks: [],
  monoMode: false,
  textSize: "md",
  sunoConfig: { endpoint: "", token: "" },
};

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      picks: { ...DEFAULT_STATE.picks, ...(parsed.picks || {}) },
      customs: { ...DEFAULT_STATE.customs, ...(parsed.customs || {}) },
      wildcards: { ...(parsed.wildcards || {}) },
      tweaks: Array.isArray(parsed.tweaks) ? parsed.tweaks : [],
      sunoConfig: { endpoint: "", token: "", ...(parsed.sunoConfig || {}) },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

type Screen =
  | "home"
  | "step"
  | "edit"
  | "init"
  | "output"
  | "tweakSection"
  | "tweakChoice"
  | "sunoSettings";

type OutputTab = "style" | "lyrics" | "exclude" | "layers";

const FONT_SCALE: Record<TextSize, { title: number; cardTitle: number; desc: number; q: number }> = {
  sm: { title: 16, cardTitle: 20, desc: 14, q: 19 },
  md: { title: 18, cardTitle: 23, desc: 15.5, q: 21 },
  lg: { title: 20, cardTitle: 26, desc: 17, q: 23 },
};

const NEXT_SIZE: Record<TextSize, TextSize> = { sm: "md", md: "lg", lg: "sm" };
const SIZE_LABEL: Record<TextSize, string> = { sm: "A-", md: "A", lg: "A+" };

export default function App() {
  const [state, setState] = useState<AppState>(loadState);
  const [screen, setScreen] = useState<Screen>("home");
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [choiceIdx, setChoiceIdx] = useState<number>(0);
  const [slideDir, setSlideDir] = useState<"r" | "l">("r");
  const [animKey, setAnimKey] = useState<number>(0);

  // Custom input inside "Something else"
  const [editingCustom, setEditingCustom] = useState<boolean>(false);
  const [customDraft, setCustomDraft] = useState<string>("");

  // Wildcard preview state on current step
  const [wildPreview, setWildPreview] = useState<WildcardPick | null>(null);
  const [wildRollCount, setWildRollCount] = useState<number>(0);

  // Edit jump screen index (0..8: Tracks 1..8 + Output)
  const [editIdx, setEditIdx] = useState<number>(0);

  // Output screen state
  const [outTab, setOutTab] = useState<OutputTab>("style");
  const [toast, setToast] = useState<string>("");
  const [sendingSuno, setSendingSuno] = useState<boolean>(false);

  // Feedback tweak loop state
  const [tweakSecIdx, setTweakSecIdx] = useState<number>(0);
  const [tweakChoiceIdx, setTweakChoiceIdx] = useState<number>(0);
  const [tweakCustomEditing, setTweakCustomEditing] = useState<boolean>(false);
  const [tweakCustomText, setTweakCustomText] = useState<string>("");

  // Suno optional endpoint draft
  const [endpointDraft, setEndpointDraft] = useState<string>(state.sunoConfig.endpoint);
  const [tokenDraft, setTokenDraft] = useState<string>(state.sunoConfig.token);

  const toastTimer = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage blocked */
    }
  }, [state]);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2400);
  };

  const activeSteps = useMemo(() => getActiveSteps(state.picks.vocalType), [state.picks.vocalType]);
  const safeStepIdx = Math.min(stepIdx, activeSteps.length - 1);
  const currentStep = activeSteps[safeStepIdx];

  const currentChoices = useMemo(() => {
    if (!currentStep) return [];
    return getChoicesForStep(currentStep.id, state.picks.genre);
  }, [currentStep, state.picks.genre]);

  const output = useMemo(() => buildOutput(state), [state]);

  const completedTracks = useMemo(() => {
    const done = new Set<TrackNum>();
    for (let t = 1 as TrackNum; t <= 8; t = (t + 1) as TrackNum) {
      const stepsForTrack = activeSteps.filter((s) => s.track === t);
      if (
        stepsForTrack.length > 0 &&
        stepsForTrack.every((s) => Boolean(state.picks[s.id] || state.wildcards[s.id]))
      ) {
        done.add(t);
      }
    }
    return done;
  }, [activeSteps, state.picks, state.wildcards]);

  const activeTrack: TrackNum | null =
    screen === "step" && currentStep ? currentStep.track : screen === "output" ? 8 : null;

  const fs = FONT_SCALE[state.textSize];

  // Sync choiceIdx when entering a step
  const openStep = (idx: number, picksOverride?: AppState["picks"]) => {
    const steps = getActiveSteps((picksOverride || state.picks).vocalType);
    const clamped = Math.max(0, Math.min(idx, steps.length - 1));
    const st = steps[clamped];
    const choices = getChoicesForStep(st.id, (picksOverride || state.picks).genre);
    const existingPick = (picksOverride || state.picks)[st.id];
    const foundIdx = existingPick ? choices.findIndex((c) => c.id === existingPick) : 0;
    setStepIdx(clamped);
    setChoiceIdx(foundIdx >= 0 ? foundIdx : 0);
    setWildPreview(state.wildcards[st.id] || null);
    setEditingCustom(false);
    setCustomDraft(state.customs[st.id] || "");
    setScreen("step");
    setAnimKey((k) => k + 1);
  };

  const openTrack = (track: TrackNum) => {
    const idx = activeSteps.findIndex((s) => s.track === track);
    if (idx >= 0) openStep(idx);
  };

  const triggerWildcard = () => {
    if (!currentStep) return;
    const pool = WILDCARDS[currentStep.id] || [];
    if (pool.length === 0) return;
    const nextRoll = wildRollCount + 1;
    setWildRollCount(nextRoll);
    const pick = pool[nextRoll % pool.length];
    setWildPreview(pick);
    setEditingCustom(false);
    setSlideDir("r");
    setAnimKey((k) => k + 1);
    showToast("Wildcard rolled! Hit OK to lock it in.");
  };

  const commitStepAndAdvance = (choiceId: string, customVal?: string, wild?: WildcardPick | null) => {
    if (!currentStep) return;
    const nextPicks = { ...state.picks, [currentStep.id]: choiceId };
    const nextCustoms = { ...state.customs };
    const nextWilds = { ...state.wildcards };

    if (wild) {
      nextWilds[currentStep.id] = wild;
    } else {
      delete nextWilds[currentStep.id];
    }

    if (choiceId === "custom" && customVal !== undefined) {
      nextCustoms[currentStep.id] = customVal;
    }

    const updatedSteps = getActiveSteps(nextPicks.vocalType);
    const currentPosInUpdated = updatedSteps.findIndex((s) => s.id === currentStep.id);
    const nextIdx = currentPosInUpdated + 1;

    setState((prev) => ({
      ...prev,
      picks: nextPicks,
      customs: nextCustoms,
      wildcards: nextWilds,
    }));

    setWildPreview(null);
    setEditingCustom(false);

    if (nextIdx >= updatedSteps.length) {
      setOutTab("style");
      setScreen("output");
    } else {
      setSlideDir("r");
      openStep(nextIdx, nextPicks);
    }
  };

  const handleStepOk = () => {
    if (!currentStep) return;
    if (wildPreview) {
      commitStepAndAdvance("wildcard", undefined, wildPreview);
      return;
    }
    const ch = currentChoices[choiceIdx];
    if (!ch) return;
    if (ch.id === "custom") {
      if (!editingCustom) {
        setEditingCustom(true);
        setCustomDraft(state.customs[currentStep.id] || "");
        window.setTimeout(() => inputRef.current?.focus(), 40);
        return;
      }
      const trimmed = customDraft.trim();
      if (!trimmed) {
        showToast("Type a short idea first.");
        return;
      }
      commitStepAndAdvance("custom", trimmed, null);
      return;
    }
    commitStepAndAdvance(ch.id, undefined, null);
  };

  const browseChoices = (dir: -1 | 1) => {
    if (wildPreview) {
      setWildPreview(null);
      setSlideDir(dir > 0 ? "r" : "l");
      setAnimKey((k) => k + 1);
      return;
    }
    setEditingCustom(false);
    setSlideDir(dir > 0 ? "r" : "l");
    setChoiceIdx((i) => (i + dir + currentChoices.length) % currentChoices.length);
    setAnimKey((k) => k + 1);
  };

  const availableOutTabs: OutputTab[] = state.monoMode
    ? ["style", "lyrics", "layers"]
    : ["style", "lyrics", "exclude", "layers"];

  useEffect(() => {
    if (state.monoMode && outTab === "exclude") setOutTab("style");
  }, [state.monoMode, outTab]);

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label + " copied!");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(label + " copied!");
      } catch {
        showToast("Copy blocked — select text manually.");
      }
      document.body.removeChild(ta);
    }
  };

  const handleSendToSuno = async () => {
    const url = state.sunoConfig.endpoint.trim();
    if (!url) return;
    setSendingSuno(true);
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (state.sunoConfig.token.trim()) {
        headers["Authorization"] = "Bearer " + state.sunoConfig.token.trim();
      }
      const res = await fetch(url, {
        method: "POST",
        headers,
        body: JSON.stringify({
          source: "eight-track",
          sunoRules: "6.1",
          title: output.title,
          style: output.style,
          lyrics: output.lyrics,
          exclude: state.monoMode ? "" : output.exclude,
          monoMode: state.monoMode,
        }),
      });
      if (res.ok) showToast("Sent to Suno endpoint!");
      else showToast("Suno hook returned " + res.status);
    } catch {
      showToast("Could not reach Suno endpoint.");
    } finally {
      setSendingSuno(false);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === "INPUT") {
        if (e.key === "Enter") {
          if (screen === "step") handleStepOk();
          if (screen === "tweakChoice" && tweakCustomEditing) applyTweak();
        }
        return;
      }
      if (screen === "step") {
        if (e.key === "ArrowLeft") browseChoices(-1);
        if (e.key === "ArrowRight") browseChoices(1);
        if (e.key === "Enter") handleStepOk();
      } else if (screen === "home" && e.key === "Enter") {
        openStep(0);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const applyTweak = () => {
    const sec = output.sections[tweakSecIdx];
    const tw = TWEAK_CHOICES[tweakChoiceIdx];
    if (!sec || !tw) return;
    if (tw.id === "custom" && !tweakCustomEditing) {
      setTweakCustomEditing(true);
      setTweakCustomText("");
      window.setTimeout(() => inputRef.current?.focus(), 40);
      return;
    }
    if (tw.id === "custom" && !tweakCustomText.trim()) {
      showToast("Type your tweak first.");
      return;
    }
    setState((prev) => ({
      ...prev,
      tweaks: [
        ...prev.tweaks,
        {
          sectionIndex: tweakSecIdx,
          sectionName: sec.name,
          tweakId: tw.id as TweakId,
          tweakLabel: tw.id === "custom" ? tweakCustomText.trim() : tw.label,
          customText: tw.id === "custom" ? tweakCustomText.trim() : undefined,
        },
      ],
    }));
    setTweakCustomEditing(false);
    setOutTab("lyrics");
    setScreen("output");
    showToast("Updated " + sec.name + " -> " + (tw.id === "custom" ? tweakCustomText.trim() : tw.label));
  };

  // Shared styles
  const topBtn = (active = false, danger = false): React.CSSProperties => ({
    flex: 1,
    height: 36,
    borderRadius: 8,
    border: "1px solid " + (danger ? "#7F1D1D" : active ? "#38BDF8" : "#2B3342"),
    background: danger ? "#2A1518" : active ? "#162A3A" : "#1C212A",
    color: danger ? "#FCA5A5" : active ? "#7DD3FC" : "#CBD5E1",
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: "0.03em",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  });

  const navArrowBtn: React.CSSProperties = {
    width: 72,
    height: 60,
    borderRadius: 14,
    border: "1px solid #334155",
    background: "#1C212A",
    color: "#F1F5F9",
    fontSize: 30,
    fontWeight: 700,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  };

  const okBtn = (accent = "#10B981", darkText = true): React.CSSProperties => ({
    flex: 1,
    height: 60,
    borderRadius: 14,
    border: "1px solid " + accent,
    background: accent,
    color: darkText ? "#0B1117" : "#F8FAFC",
    fontSize: 20,
    fontWeight: 800,
    letterSpacing: "0.04em",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  });

  const renderEightChannelStrip = () => (
    <div
      aria-label="8-channel track progress"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(8, 1fr)",
        gap: 4,
        padding: "6px 10px",
        background: "#101318",
        borderBottom: "1px solid #232A36",
        flexShrink: 0,
      }}
    >
      {([1, 2, 3, 4, 5, 6, 7, 8] as TrackNum[]).map((t) => {
        const isDone = completedTracks.has(t);
        const isActive = activeTrack === t;
        const ledColor = isActive ? "#F59E0B" : isDone ? "#10B981" : "#2D3748";
        return (
          <button
            key={t}
            type="button"
            onClick={() => openTrack(t)}
            title={"Track " + t + ": " + TRACK_LABELS[t].name}
            style={{
              background: isActive ? "#1E2530" : "#151921",
              border: "1px solid " + (isActive ? "#F59E0B" : isDone ? "#14532D" : "#232A36"),
              borderRadius: 6,
              padding: "4px 2px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              cursor: "pointer",
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: ledColor,
                boxShadow: isActive || isDone ? "0 0 7px " + ledColor : "none",
              }}
            />
            <span
              style={{
                fontSize: 9,
                fontWeight: 700,
                color: isActive ? "#FDE68A" : isDone ? "#6EE7B7" : "#64748B",
                letterSpacing: "0.02em",
              }}
            >
              {t}·{TRACK_LABELS[t].short.slice(0, 3)}
            </span>
          </button>
        );
      })}
    </div>
  );

  const editCards = useMemo(() => {
    const items: { label: string; desc: string; icon: string; accent: string; action: () => void }[] = (
      [1, 2, 3, 4, 5, 6, 7, 8] as TrackNum[]
    ).map((t) => {
      const steps = activeSteps.filter((s) => s.track === t);
      const pickedNames = steps
        .map((s) => {
          if (state.wildcards[s.id]) return "Wild: " + state.wildcards[s.id]!.label;
          const p = state.picks[s.id];
          if (!p) return null;
          if (p === "custom") return state.customs[s.id] || "Custom";
          const found = STEPS.find((x) => x.id === s.id)?.choices.find((c) => c.id === p);
          return found?.label || p;
        })
        .filter(Boolean);
      const icons: Record<TrackNum, string> = {
        1: "boombox",
        2: "phone",
        3: "drums",
        4: "hook",
        5: "guitar",
        6: "mic",
        7: "vortex",
        8: "vu",
      };
      return {
        label: "Track " + t + " · " + TRACK_LABELS[t].name,
        desc: pickedNames.length > 0 ? pickedNames.join(" + ") : "Not set yet — tap OK to pick.",
        icon: icons[t],
        accent: completedTracks.has(t) ? "#10B981" : "#38BDF8",
        action: () => openTrack(t),
      };
    });
    items.push({
      label: "Output Desk",
      desc: "View and copy Style, Lyrics, Exclude & Layer Pack.",
      icon: "master",
      accent: "#F59E0B",
      action: () => setScreen("output"),
    });
    return items;
  }, [activeSteps, completedTracks, state]);

  const activeOutContent =
    outTab === "style"
      ? { label: "STYLE BOX", count: output.style.length + "/1000", text: output.style }
      : outTab === "lyrics"
      ? { label: "LYRICS & CUES", count: output.lyrics.length + "/5000", text: output.lyrics }
      : outTab === "exclude"
      ? { label: "EXCLUDE BOX", count: output.exclude.length + "/1000", text: output.exclude }
      : { label: "GEMINI LAYER PACK", count: "9 LAYERS", text: output.layerPack };

  const anyPicks = Object.keys(state.picks).length > 0 || Object.keys(state.wildcards).length > 0;

  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        maxWidth: 480,
        margin: "0 auto",
        background: "#14171C",
        color: "#F1F5F9",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        position: "relative",
        borderLeft: "1px solid #1E242F",
        borderRight: "1px solid #1E242F",
      }}
    >
      {/* Top Rack Control Bar */}
      <header
        style={{
          display: "flex",
          gap: 6,
          padding: "8px 10px 6px",
          background: "#181C24",
          borderBottom: "1px solid #232A36",
          flexShrink: 0,
        }}
      >
        <button type="button" onClick={() => setScreen("home")} style={topBtn(screen === "home")}>
          Home
        </button>
        <button
          type="button"
          onClick={() => {
            setEditIdx(0);
            setScreen("edit");
          }}
          style={topBtn(screen === "edit")}
        >
          Edit
        </button>
        <button type="button" onClick={() => setScreen("init")} style={topBtn(screen === "init", true)}>
          Init
        </button>
        <button
          type="button"
          onClick={() => setState((prev) => ({ ...prev, textSize: NEXT_SIZE[prev.textSize] }))}
          style={topBtn(false)}
          aria-label="Text size"
        >
          Size {SIZE_LABEL[state.textSize]}
        </button>
      </header>

      {/* 8-Channel Studio LED Strip */}
      {renderEightChannelStrip()}

      {/* Toast Banner */}
      {toast && (
        <div
          role="status"
          style={{
            position: "absolute",
            bottom: 82,
            left: 16,
            right: 16,
            zIndex: 30,
            background: "#0F2922",
            border: "1px solid #10B981",
            color: "#A7F3D0",
            borderRadius: 10,
            padding: "8px 12px",
            fontSize: 13.5,
            fontWeight: 700,
            textAlign: "center",
            boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
          }}
        >
          {toast}
        </div>
      )}

      {/* MAIN SCREEN BAY (never scrolls) */}
      <main
        style={{
          flex: 1,
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
          padding: "10px 12px 8px",
          overflow: "hidden",
        }}
      >
        {/* HOME SCREEN */}
        {screen === "home" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10, minHeight: 0 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, color: "#38BDF8", letterSpacing: "0.12em" }}>
                  STUDIO PROMPT DESK · SUNO 6.1
                </div>
                <h1 style={{ margin: "2px 0 0", fontSize: 24, fontWeight: 800, letterSpacing: "0.02em" }}>
                  EIGHT TRACK
                </h1>
              </div>
              <span
                style={{
                  background: "#1C212A",
                  border: "1px solid #334155",
                  color: "#94A3B8",
                  borderRadius: 999,
                  padding: "4px 10px",
                  fontSize: 12,
                  fontWeight: 800,
                }}
              >
                {APP_VERSION}
              </span>
            </div>

            <div
              style={{
                flex: 1,
                minHeight: 0,
                background: "#1A1F28",
                border: "1px solid #2B3342",
                borderRadius: 18,
                padding: "18px 16px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                gap: 12,
              }}
            >
              <StudioIcon name="vu" color="#F59E0B" size={102} />
              <div style={{ fontSize: fs.cardTitle, fontWeight: 800, color: "#F8FAFC" }}>
                {anyPicks ? completedTracks.size + " of 8 tracks lit" : "Build a full track in 8 steps"}
              </div>
              <div style={{ fontSize: fs.desc, color: "#9BA7B8", lineHeight: 1.45, maxWidth: 300 }}>
                {anyPicks
                  ? "Jump back in where you left off, or open Output Desk straight away."
                  : "One simple choice at a time. All the studio mix & Suno 6.1 rules run under the hood."}
              </div>

              {/* Compact Studio Switches */}
              <div style={{ display: "flex", gap: 8, marginTop: 4, flexWrap: "wrap", justifyContent: "center" }}>
                <button
                  type="button"
                  onClick={() => setState((p) => ({ ...p, monoMode: !p.monoMode }))}
                  style={{
                    background: state.monoMode ? "#2D1E0B" : "#12161E",
                    border: "1px solid " + (state.monoMode ? "#F59E0B" : "#2D3748"),
                    color: state.monoMode ? "#FCD34D" : "#94A3B8",
                    borderRadius: 10,
                    padding: "7px 12px",
                    fontSize: 12.5,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Mono Mode: {state.monoMode ? "ON" : "OFF"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEndpointDraft(state.sunoConfig.endpoint);
                    setTokenDraft(state.sunoConfig.token);
                    setScreen("sunoSettings");
                  }}
                  style={{
                    background: state.sunoConfig.endpoint ? "#0F2922" : "#12161E",
                    border: "1px solid " + (state.sunoConfig.endpoint ? "#10B981" : "#2D3748"),
                    color: state.sunoConfig.endpoint ? "#6EE7B7" : "#94A3B8",
                    borderRadius: 10,
                    padding: "7px 12px",
                    fontSize: 12.5,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  ⚙ Suno Hook{state.sunoConfig.endpoint ? " · ON" : ""}
                </button>
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, paddingTop: 4, flexShrink: 0 }}>
              <button
                type="button"
                onClick={() => openStep(0)}
                style={okBtn("#10B981", true)}
              >
                OK · {anyPicks ? "CONTINUE" : "START"}
              </button>
              {anyPicks && (
                <button
                  type="button"
                  onClick={() => setScreen("output")}
                  style={{
                    width: 112,
                    height: 60,
                    borderRadius: 14,
                    border: "1px solid #38BDF8",
                    background: "#132635",
                    color: "#7DD3FC",
                    fontSize: 15,
                    fontWeight: 800,
                    cursor: "pointer",
                  }}
                >
                  OUTPUT ›
                </button>
              )}
            </div>
          </div>
        )}

        {/* STEP WIZARD SCREEN */}
        {screen === "step" && currentStep && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8, minHeight: 0 }}>
            {/* Step header with optional back arrow & Wildcard button */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                {safeStepIdx > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setSlideDir("l");
                      openStep(safeStepIdx - 1);
                    }}
                    aria-label="Back one step"
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 8,
                      border: "1px solid #334155",
                      background: "#1C212A",
                      color: "#CBD5E1",
                      fontSize: 18,
                      fontWeight: 700,
                      cursor: "pointer",
                      flexShrink: 0,
                    }}
                  >
                    ←
                  </button>
                )}
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: "#F59E0B", letterSpacing: "0.08em" }}>
                    TRACK {currentStep.track} · {currentStep.trackName.toUpperCase()}
                  </div>
                  <div
                    style={{
                      fontSize: fs.q,
                      fontWeight: 800,
                      color: "#F8FAFC",
                      lineHeight: 1.2,
                    }}
                  >
                    {currentStep.question}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={triggerWildcard}
                style={{
                  height: 36,
                  padding: "0 11px",
                  borderRadius: 10,
                  border: "1px solid #A855F7",
                  background: wildPreview ? "#3B175E" : "#221336",
                  color: "#E9D5FF",
                  fontSize: 13,
                  fontWeight: 800,
                  cursor: "pointer",
                  flexShrink: 0,
                  whiteSpace: "nowrap",
                }}
              >
                ⚡ Wild
              </button>
            </div>

            {/* ONE BIG CARD AT A TIME */}
            {(() => {
              const ch = currentChoices[choiceIdx] || currentChoices[0];
              const isWild = Boolean(wildPreview);
              const accent = isWild ? "#A855F7" : ch?.accent || "#38BDF8";
              return (
                <div
                  key={animKey}
                  style={{
                    flex: 1,
                    minHeight: 0,
                    background: isWild ? "#1F162B" : "#1A1F28",
                    border: "2px solid " + (isWild ? "#A855F7" : "#2D3646"),
                    borderRadius: 18,
                    padding: "16px 18px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    gap: 12,
                    animation: (slideDir === "r" ? "etInR" : "etInL") + " 160ms ease-out",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 14,
                      right: 14,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontSize: 12,
                      fontWeight: 700,
                      color: isWild ? "#D8B4FE" : "#64748B",
                    }}
                  >
                    <span>{isWild ? "⚡ WILDCARD" : currentStep.hint}</span>
                    <span>{isWild ? "ROLL" : choiceIdx + 1 + " / " + currentChoices.length}</span>
                  </div>

                  <StudioIcon
                    name={isWild ? "wild" : ch.icon}
                    color={accent}
                    size={state.textSize === "lg" ? 90 : 104}
                  />

                  <div style={{ fontSize: fs.cardTitle, fontWeight: 800, color: "#F8FAFC", lineHeight: 1.2 }}>
                    {isWild ? wildPreview!.label : ch.label}
                  </div>

                  {!isWild && ch.id === "custom" && editingCustom ? (
                    <div style={{ width: "100%", maxWidth: 320 }}>
                      <input
                        ref={inputRef}
                        type="text"
                        value={customDraft}
                        onChange={(e) => setCustomDraft(e.target.value)}
                        placeholder="Type your own idea..."
                        maxLength={140}
                        style={{
                          width: "100%",
                          padding: "12px 14px",
                          borderRadius: 10,
                          border: "2px solid #38BDF8",
                          background: "#0F131A",
                          color: "#F8FAFC",
                          fontSize: 16,
                          fontWeight: 600,
                          outline: "none",
                        }}
                      />
                    </div>
                  ) : (
                    <div style={{ fontSize: fs.desc, color: "#CBD5E1", lineHeight: 1.45, maxWidth: 310 }}>
                      {isWild ? wildPreview!.desc : ch.desc}
                    </div>
                  )}

                  {!isWild && ch.bpm && (
                    <div
                      style={{
                        background: "#11161F",
                        border: "1px solid #2B3342",
                        color: "#7DD3FC",
                        borderRadius: 999,
                        padding: "4px 12px",
                        fontSize: 12.5,
                        fontWeight: 700,
                      }}
                    >
                      Suggested: {ch.bpm} BPM · {ch.musicalKey}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* BOTTOM CONTROLS: ‹  OK  › */}
            <div style={{ display: "flex", gap: 10, paddingTop: 4, flexShrink: 0 }}>
              <button type="button" onClick={() => browseChoices(-1)} aria-label="Previous option" style={navArrowBtn}>
                ‹
              </button>
              <button
                type="button"
                onClick={handleStepOk}
                style={okBtn(wildPreview ? "#A855F7" : "#10B981", !wildPreview)}
              >
                OK
              </button>
              <button type="button" onClick={() => browseChoices(1)} aria-label="Next option" style={navArrowBtn}>
                ›
              </button>
            </div>
          </div>
        )}

        {/* EDIT JUMP SCREEN (one card at a time) */}
        {screen === "edit" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10, minHeight: 0 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#38BDF8", letterSpacing: "0.08em" }}>
                JUMP TO ANY TRACK
              </div>
              <div style={{ fontSize: fs.q, fontWeight: 800 }}>Which track to edit?</div>
            </div>

            {(() => {
              const card = editCards[editIdx];
              return (
                <div
                  key={"edit-" + editIdx}
                  style={{
                    flex: 1,
                    minHeight: 0,
                    background: "#1A1F28",
                    border: "2px solid #2D3646",
                    borderRadius: 18,
                    padding: 18,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    gap: 12,
                    position: "relative",
                  }}
                >
                  <div style={{ position: "absolute", top: 10, right: 14, fontSize: 12, fontWeight: 700, color: "#64748B" }}>
                    {editIdx + 1} / {editCards.length}
                  </div>
                  <StudioIcon name={card.icon} color={card.accent} size={96} />
                  <div style={{ fontSize: fs.cardTitle, fontWeight: 800 }}>{card.label}</div>
                  <div style={{ fontSize: fs.desc, color: "#CBD5E1", maxWidth: 300, lineHeight: 1.4 }}>
                    {card.desc}
                  </div>
                </div>
              );
            })()}

            <div style={{ display: "flex", gap: 10, paddingTop: 4, flexShrink: 0 }}>
              <button
                type="button"
                onClick={() => setEditIdx((i) => (i - 1 + editCards.length) % editCards.length)}
                style={navArrowBtn}
              >
                ‹
              </button>
              <button type="button" onClick={() => editCards[editIdx].action()} style={okBtn("#38BDF8", true)}>
                OK
              </button>
              <button
                type="button"
                onClick={() => setEditIdx((i) => (i + 1) % editCards.length)}
                style={navArrowBtn}
              >
                ›
              </button>
            </div>
          </div>
        )}

        {/* INIT ONE-TAP CONFIRM SCREEN */}
        {screen === "init" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10, minHeight: 0 }}>
            <div
              style={{
                flex: 1,
                minHeight: 0,
                background: "#201519",
                border: "2px solid #7F1D1D",
                borderRadius: 18,
                padding: 20,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                gap: 14,
              }}
            >
              <StudioIcon name="warn" color="#EF4444" size={102} />
              <div style={{ fontSize: fs.cardTitle, fontWeight: 800, color: "#FEE2E2" }}>Clear everything?</div>
              <div style={{ fontSize: fs.desc, color: "#FCA5A5", maxWidth: 300, lineHeight: 1.45 }}>
                This resets all 8 tracks, wildcards and section tweaks back to a clean desk.
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, paddingTop: 4, flexShrink: 0 }}>
              <button
                type="button"
                onClick={() => {
                  setState((prev) => ({
                    ...DEFAULT_STATE,
                    textSize: prev.textSize,
                    sunoConfig: prev.sunoConfig,
                  }));
                  setScreen("home");
                  showToast("Desk cleared.");
                }}
                style={okBtn("#EF4444", false)}
              >
                OK · Yes, clear
              </button>
              <button
                type="button"
                onClick={() => setScreen("home")}
                style={{
                  flex: 1,
                  height: 60,
                  borderRadius: 14,
                  border: "1px solid #334155",
                  background: "#1C212A",
                  color: "#F1F5F9",
                  fontSize: 17,
                  fontWeight: 800,
                  cursor: "pointer",
                }}
              >
                › No, keep it
              </button>
            </div>
          </div>
        )}

        {/* OUTPUT DESK SCREEN */}
        {screen === "output" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 7, minHeight: 0 }}>
            {/* Title & Mono toggle */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: "#10B981", letterSpacing: "0.08em" }}>
                  {output.bpm} BPM · {output.musicalKey} · READY TO PASTE
                </div>
                <div
                  style={{
                    fontSize: fs.title,
                    fontWeight: 800,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {output.title}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setState((p) => ({ ...p, monoMode: !p.monoMode }))}
                style={{
                  height: 32,
                  padding: "0 9px",
                  borderRadius: 8,
                  border: "1px solid " + (state.monoMode ? "#F59E0B" : "#334155"),
                  background: state.monoMode ? "#2D1E0B" : "#1C212A",
                  color: state.monoMode ? "#FCD34D" : "#94A3B8",
                  fontSize: 11.5,
                  fontWeight: 800,
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                Mono {state.monoMode ? "ON" : "OFF"}
              </button>
            </div>

            {/* Output Box Tabs */}
            <div style={{ display: "flex", gap: 5, flexShrink: 0 }}>
              {availableOutTabs.map((tab) => {
                const active = outTab === tab;
                const labels: Record<OutputTab, string> = {
                  style: "Style",
                  lyrics: "Lyrics",
                  exclude: "Exclude",
                  layers: "Layer Pack",
                };
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setOutTab(tab)}
                    style={{
                      flex: 1,
                      height: 32,
                      borderRadius: 8,
                      border: "1px solid " + (active ? "#38BDF8" : "#2B3342"),
                      background: active ? "#162A3A" : "#1A1F28",
                      color: active ? "#7DD3FC" : "#94A3B8",
                      fontSize: 12.5,
                      fontWeight: 800,
                      cursor: "pointer",
                    }}
                  >
                    {labels[tab]}
                  </button>
                );
              })}
            </div>

            {/* Recessed Studio Output Monitor */}
            <div
              style={{
                flex: 1,
                minHeight: 0,
                background: "#0E1117",
                border: "1px solid #2D3646",
                borderRadius: 14,
                padding: "10px 12px",
                display: "flex",
                flexDirection: "column",
                gap: 6,
                overflow: "hidden",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
                <span style={{ fontSize: 11, fontWeight: 800, color: "#F59E0B", letterSpacing: "0.08em" }}>
                  {activeOutContent.label}
                </span>
                <span style={{ fontSize: 11, fontWeight: 700, color: "#64748B" }}>{activeOutContent.count}</span>
              </div>
              <pre
                style={{
                  flex: 1,
                  minHeight: 0,
                  margin: 0,
                  overflowY: "auto",
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                  fontSize: state.textSize === "lg" ? 14 : 12.5,
                  lineHeight: 1.5,
                  color: "#E2E8F0",
                }}
              >
                {activeOutContent.text}
              </pre>
            </div>

            {/* Suno 6.1 & Sample Tip Strip */}
            <div
              style={{
                background: "#161B24",
                border: "1px solid #252E3D",
                borderRadius: 10,
                padding: "6px 10px",
                fontSize: 11.5,
                color: "#94A3B8",
                lineHeight: 1.35,
                flexShrink: 0,
              }}
            >
              <strong style={{ color: "#7DD3FC" }}>6.1 Tip:</strong> {output.sunoTip}
              {state.picks.sample && state.picks.sample !== "scratch" ? " · " + output.sampleTip : ""}
            </div>

            {/* Action Row: Tweak Loop + Layer Pack + Optional Suno Send */}
            <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
              <button
                type="button"
                onClick={() => {
                  setTweakSecIdx(0);
                  setTweakChoiceIdx(0);
                  setTweakCustomEditing(false);
                  setScreen("tweakSection");
                }}
                style={{
                  flex: 1,
                  height: 38,
                  borderRadius: 10,
                  border: "1px solid #A855F7",
                  background: "#221336",
                  color: "#E9D5FF",
                  fontSize: 13,
                  fontWeight: 800,
                  cursor: "pointer",
                }}
              >
                🎛 Tweak Section
              </button>
              <button
                type="button"
                onClick={() => copyText(output.layerPack, "Layer Pack")}
                style={{
                  flex: 1,
                  height: 38,
                  borderRadius: 10,
                  border: "1px solid #334155",
                  background: "#1C212A",
                  color: "#E2E8F0",
                  fontSize: 13,
                  fontWeight: 800,
                  cursor: "pointer",
                }}
              >
                📋 Copy Layer Pack
              </button>
              {state.sunoConfig.endpoint.trim() !== "" && (
                <button
                  type="button"
                  disabled={sendingSuno}
                  onClick={handleSendToSuno}
                  style={{
                    height: 38,
                    padding: "0 12px",
                    borderRadius: 10,
                    border: "1px solid #10B981",
                    background: "#0F2922",
                    color: "#6EE7B7",
                    fontSize: 12.5,
                    fontWeight: 800,
                    cursor: "pointer",
                  }}
                >
                  {sendingSuno ? "..." : "▶ Suno"}
                </button>
              )}
            </div>

            {/* Bottom Controls: ‹  COPY  › */}
            <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
              <button
                type="button"
                onClick={() => {
                  const idx = availableOutTabs.indexOf(outTab);
                  setOutTab(availableOutTabs[(idx - 1 + availableOutTabs.length) % availableOutTabs.length]);
                }}
                style={navArrowBtn}
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => copyText(activeOutContent.text, activeOutContent.label)}
                style={okBtn("#10B981", true)}
              >
                COPY {outTab.toUpperCase()}
              </button>
              <button
                type="button"
                onClick={() => {
                  const idx = availableOutTabs.indexOf(outTab);
                  setOutTab(availableOutTabs[(idx + 1) % availableOutTabs.length]);
                }}
                style={navArrowBtn}
              >
                ›
              </button>
            </div>
          </div>
        )}

        {/* FEEDBACK LOOP STEP 1: PICK SECTION */}
        {screen === "tweakSection" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10, minHeight: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button
                type="button"
                onClick={() => setScreen("output")}
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 8,
                  border: "1px solid #334155",
                  background: "#1C212A",
                  color: "#CBD5E1",
                  fontSize: 18,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                ←
              </button>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, color: "#A855F7", letterSpacing: "0.08em" }}>
                  FEEDBACK LOOP · STEP 1 OF 2
                </div>
                <div style={{ fontSize: fs.q, fontWeight: 800 }}>Which section to tweak?</div>
              </div>
            </div>

            {(() => {
              const sec = output.sections[tweakSecIdx] || output.sections[0];
              return (
                <div
                  style={{
                    flex: 1,
                    minHeight: 0,
                    background: "#1A1F28",
                    border: "2px solid #3B2854",
                    borderRadius: 18,
                    padding: 18,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    gap: 12,
                    position: "relative",
                  }}
                >
                  <div style={{ position: "absolute", top: 10, right: 14, fontSize: 12, fontWeight: 700, color: "#94A3B8" }}>
                    {tweakSecIdx + 1} / {output.sections.length}
                  </div>
                  <StudioIcon name="sweep" color="#A855F7" size={96} />
                  <div style={{ fontSize: fs.cardTitle, fontWeight: 800 }}>{sec.name}</div>
                  <div style={{ fontSize: fs.desc, color: "#CBD5E1", maxWidth: 300, lineHeight: 1.4 }}>
                    Current cue: {sec.cue}
                  </div>
                </div>
              );
            })()}

            <div style={{ display: "flex", gap: 10, paddingTop: 4, flexShrink: 0 }}>
              <button
                type="button"
                onClick={() => setTweakSecIdx((i) => (i - 1 + output.sections.length) % output.sections.length)}
                style={navArrowBtn}
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => {
                  setTweakChoiceIdx(0);
                  setTweakCustomEditing(false);
                  setScreen("tweakChoice");
                }}
                style={okBtn("#A855F7", false)}
              >
                OK
              </button>
              <button
                type="button"
                onClick={() => setTweakSecIdx((i) => (i + 1) % output.sections.length)}
                style={navArrowBtn}
              >
                ›
              </button>
            </div>
          </div>
        )}

        {/* FEEDBACK LOOP STEP 2: PICK TWEAK */}
        {screen === "tweakChoice" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10, minHeight: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button
                type="button"
                onClick={() => setScreen("tweakSection")}
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 8,
                  border: "1px solid #334155",
                  background: "#1C212A",
                  color: "#CBD5E1",
                  fontSize: 18,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                ←
              </button>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, color: "#A855F7", letterSpacing: "0.08em" }}>
                  TWEAKING: {output.sections[tweakSecIdx]?.name.toUpperCase()}
                </div>
                <div style={{ fontSize: fs.q, fontWeight: 800 }}>How should we shift it?</div>
              </div>
            </div>

            {(() => {
              const tw = TWEAK_CHOICES[tweakChoiceIdx];
              return (
                <div
                  style={{
                    flex: 1,
                    minHeight: 0,
                    background: "#1A1F28",
                    border: "2px solid #3B2854",
                    borderRadius: 18,
                    padding: 18,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    gap: 12,
                    position: "relative",
                  }}
                >
                  <div style={{ position: "absolute", top: 10, right: 14, fontSize: 12, fontWeight: 700, color: "#94A3B8" }}>
                    {tweakChoiceIdx + 1} / {TWEAK_CHOICES.length}
                  </div>
                  <StudioIcon name={tw.icon} color={tw.accent} size={96} />
                  <div style={{ fontSize: fs.cardTitle, fontWeight: 800 }}>{tw.label}</div>
                  {tw.id === "custom" && tweakCustomEditing ? (
                    <input
                      ref={inputRef}
                      type="text"
                      value={tweakCustomText}
                      onChange={(e) => setTweakCustomText(e.target.value)}
                      placeholder="e.g. drop the hats, heavier sub"
                      maxLength={100}
                      style={{
                        width: "100%",
                        maxWidth: 300,
                        padding: "12px 14px",
                        borderRadius: 10,
                        border: "2px solid #A855F7",
                        background: "#0F131A",
                        color: "#F8FAFC",
                        fontSize: 15.5,
                        outline: "none",
                      }}
                    />
                  ) : (
                    <div style={{ fontSize: fs.desc, color: "#CBD5E1", maxWidth: 300, lineHeight: 1.4 }}>
                      {tw.desc}
                    </div>
                  )}
                </div>
              );
            })()}

            <div style={{ display: "flex", gap: 10, paddingTop: 4, flexShrink: 0 }}>
              <button
                type="button"
                onClick={() => {
                  setTweakCustomEditing(false);
                  setTweakChoiceIdx((i) => (i - 1 + TWEAK_CHOICES.length) % TWEAK_CHOICES.length);
                }}
                style={navArrowBtn}
              >
                ‹
              </button>
              <button type="button" onClick={applyTweak} style={okBtn("#A855F7", false)}>
                OK
              </button>
              <button
                type="button"
                onClick={() => {
                  setTweakCustomEditing(false);
                  setTweakChoiceIdx((i) => (i + 1) % TWEAK_CHOICES.length);
                }}
                style={navArrowBtn}
              >
                ›
              </button>
            </div>
          </div>
        )}

        {/* OPTIONAL SUNO ENDPOINT SETTINGS */}
        {screen === "sunoSettings" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10, minHeight: 0 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#10B981", letterSpacing: "0.08em" }}>
                OPTIONAL BONUS PIPE
              </div>
              <div style={{ fontSize: fs.q, fontWeight: 800 }}>Suno Connection Hook</div>
            </div>

            <div
              style={{
                flex: 1,
                minHeight: 0,
                background: "#1A1F28",
                border: "1px solid #2D3646",
                borderRadius: 16,
                padding: 16,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 12,
              }}
            >
              <div style={{ fontSize: 13.5, color: "#9BA7B8", lineHeight: 1.45 }}>
                Copy-paste always works by default. Only fill this in if you run a Suno MCP or webhook bridge. Leave
                blank to hide the Send button completely.
              </div>
              <label style={{ display: "flex", flexDirection: "column", gap: 5, fontSize: 12.5, fontWeight: 700, color: "#CBD5E1" }}>
                Endpoint URL (stored locally)
                <input
                  type="url"
                  value={endpointDraft}
                  onChange={(e) => setEndpointDraft(e.target.value)}
                  placeholder="https://your-suno-bridge.example/generate"
                  style={{
                    padding: "10px 12px",
                    borderRadius: 10,
                    border: "1px solid #334155",
                    background: "#0F131A",
                    color: "#F8FAFC",
                    fontSize: 14,
                  }}
                />
              </label>
              <label style={{ display: "flex", flexDirection: "column", gap: 5, fontSize: 12.5, fontWeight: 700, color: "#CBD5E1" }}>
                Bearer Token (optional)
                <input
                  type="password"
                  value={tokenDraft}
                  onChange={(e) => setTokenDraft(e.target.value)}
                  placeholder="Optional secret token"
                  style={{
                    padding: "10px 12px",
                    borderRadius: 10,
                    border: "1px solid #334155",
                    background: "#0F131A",
                    color: "#F8FAFC",
                    fontSize: 14,
                  }}
                />
              </label>
            </div>

            <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
              <button
                type="button"
                onClick={() => {
                  setState((p) => ({
                    ...p,
                    sunoConfig: { endpoint: endpointDraft.trim(), token: tokenDraft.trim() },
                  }));
                  setScreen("home");
                  showToast(endpointDraft.trim() ? "Suno hook saved." : "Suno hook cleared.");
                }}
                style={okBtn("#10B981", true)}
              >
                OK · Save
              </button>
              <button
                type="button"
                onClick={() => setScreen("home")}
                style={{
                  width: 110,
                  height: 60,
                  borderRadius: 14,
                  border: "1px solid #334155",
                  background: "#1C212A",
                  color: "#CBD5E1",
                  fontSize: 16,
                  fontWeight: 800,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
