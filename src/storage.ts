import { AppState, SavedSong } from "./types";

export const STATE_KEY = "eight-track-state-v1"; // keep same key so v1/v2 saved picks persist!
export const LIBRARY_KEY = "eight-track-library-v3";

export const DEFAULT_STATE: AppState = {
  picks: {},
  customs: {},
  wildcards: {},
  selectedTricks: [],
  userLyrics: "",
  tweaks: [],
  miniMode: false,
  textSize: "md",
  sunoAuth: {
    accessToken: "",
    refreshToken: "",
    expiresAt: 0,
    proxyUrl: "",
  },
  syncConfig: {
    enabled: false,
    url: "",
    anonKey: "",
    email: "",
    accessToken: "",
  },
};

export function loadAppState(): AppState {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    // Migrate v1/v2 monoMode -> miniMode cleanly
    const miniMode =
      typeof parsed.miniMode === "boolean"
        ? parsed.miniMode
        : Boolean(parsed.monoMode);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      miniMode,
      picks: { ...DEFAULT_STATE.picks, ...(parsed.picks || {}) },
      customs: { ...DEFAULT_STATE.customs, ...(parsed.customs || {}) },
      wildcards: { ...(parsed.wildcards || {}) },
      selectedTricks: Array.isArray(parsed.selectedTricks) ? parsed.selectedTricks : [],
      userLyrics: typeof parsed.userLyrics === "string" ? parsed.userLyrics : "",
      tweaks: Array.isArray(parsed.tweaks) ? parsed.tweaks : [],
      sunoAuth: { ...DEFAULT_STATE.sunoAuth, ...(parsed.sunoAuth || {}) },
      syncConfig: { ...DEFAULT_STATE.syncConfig, ...(parsed.syncConfig || {}) },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveAppState(state: AppState): void {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
  } catch {
    /* storage blocked */
  }
}

export function loadLibrary(): SavedSong[] {
  try {
    const raw = localStorage.getItem(LIBRARY_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

export function saveLibrary(songs: SavedSong[]): void {
  try {
    localStorage.setItem(LIBRARY_KEY, JSON.stringify(songs));
  } catch {
    /* storage blocked */
  }
}

export function exportBackupFile(state: AppState, library: SavedSong[]): void {
  const payload = {
    app: "eight-track",
    version: "v3",
    exportedAt: new Date().toISOString(),
    state: {
      ...state,
      // Never export secret access tokens in plaintext backups
      sunoAuth: { ...state.sunoAuth, accessToken: "", refreshToken: "" },
      syncConfig: { ...state.syncConfig, accessToken: "" },
    },
    library,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "eight-track-backup-" + new Date().toISOString().slice(0, 10) + ".json";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function parseBackupJson(raw: string): { state?: Partial<AppState>; library?: SavedSong[] } {
  const parsed = JSON.parse(raw);
  if (!parsed || typeof parsed !== "object") throw new Error("Not a valid Eight Track backup file.");
  const library = Array.isArray(parsed.library) ? (parsed.library as SavedSong[]) : undefined;
  const state = parsed.state && typeof parsed.state === "object" ? (parsed.state as Partial<AppState>) : undefined;
  if (!library && !state) throw new Error("Backup file has no songs or picks.");
  return { state, library };
}
