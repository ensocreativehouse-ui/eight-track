export type TrackNum = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type StepId =
  | "genre"
  | "vibe"
  | "bpm"
  | "musicalKey"
  | "sample"
  | "drums"
  | "bass"
  | "melody"
  | "tension"
  | "instruments"
  | "performance"
  | "vocalType"
  | "vocalDelivery"
  | "lyricsInput"
  | "structure"
  | "tricks"
  | "trickPlacement"
  | "master";

export type TextSize = "sm" | "md" | "lg";

export interface Choice {
  id: string;
  label: string;
  desc: string;
  icon: string;
  accent?: string;
  prompt: string;
  bpm?: number;
  musicalKey?: string;
  genreGroup?: "rap" | "electronic" | "band" | "pop" | "chill";
  excludeAdd?: string[];
  isInstrumental?: boolean;
  isDuet?: boolean;
  isVocalChop?: boolean;
}

export interface StepDef {
  id: StepId;
  track: TrackNum;
  trackName: string;
  question: string;
  hint: string;
  choices: Choice[];
  multiPick?: boolean;
}

export interface WildcardPick {
  label: string;
  desc: string;
  prompt: string;
  icon?: string;
}

export type TweakId = "darker" | "push" | "brighter" | "strip" | "space" | "custom";

export interface SectionTweak {
  sectionIndex: number;
  sectionName: string;
  tweakId: TweakId;
  tweakLabel: string;
  customText?: string;
}

export interface ItemisedTrick {
  id: string;
  label: string;
  prompt: string;
  placement: string; // e.g. "Before Drop 1", "Breakdown", "Throughout"
}

export interface TrackPicks {
  genre?: string;
  vibe?: string;
  bpm?: string;
  musicalKey?: string;
  sample?: string;
  drums?: string;
  bass?: string;
  melody?: string;
  tension?: string;
  instruments?: string;
  performance?: string;
  vocalType?: string;
  vocalDelivery?: string;
  lyricsInput?: string;
  structure?: string;
  tricks?: string;
  trickPlacement?: string;
  master?: string;
}

export interface CustomValues {
  [key: string]: string | undefined;
}

export interface SunoAuthState {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  proxyUrl: string;
  creditsLeft?: number;
}

export interface SunoClip {
  id: string;
  title: string;
  audioUrl: string;
  status: string;
  imageUrl?: string;
}

export interface SupabaseSyncConfig {
  enabled: boolean;
  url: string;
  anonKey: string;
  email: string;
  accessToken: string;
  lastSyncedAt?: string;
}

export interface SavedSong {
  id: string;
  title: string;
  genreLabel: string;
  bpm: number;
  musicalKey: string;
  updatedAt: string;
  favourite: boolean;
  snapshot: {
    picks: TrackPicks;
    customs: CustomValues;
    wildcards: Partial<Record<StepId, WildcardPick>>;
    selectedTricks: ItemisedTrick[];
    userLyrics: string;
    tweaks: SectionTweak[];
    miniMode: boolean;
    customTitle?: string;
  };
}

export interface AppState {
  picks: TrackPicks;
  customs: CustomValues;
  wildcards: Partial<Record<StepId, WildcardPick>>;
  selectedTricks: ItemisedTrick[];
  userLyrics: string;
  tweaks: SectionTweak[];
  miniMode: boolean;
  textSize: TextSize;
  customTitle?: string;
  sunoAuth: SunoAuthState;
  syncConfig: SupabaseSyncConfig;
  currentSongId?: string;
}

export interface TrackSection {
  name: string;
  cue: string;
  lines: string[];
}

export interface LayerCard {
  id: string;
  stepNum: number;
  title: string;
  subtitle: string;
  icon: string;
  text: string;
}

export interface BuiltOutput {
  title: string;
  style: string;
  lyrics: string;
  exclude: string;
  layerPack: string;
  layerCards: LayerCard[];
  trickSummary: string[];
  sections: TrackSection[];
  bpm: number;
  musicalKey: string;
  isInstrumental: boolean;
  sampleTip: string;
  sunoTip: string;
}
