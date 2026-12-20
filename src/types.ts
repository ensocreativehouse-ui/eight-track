export type TrackNum = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type StepId =
  | "genre"
  | "vibe"
  | "sample"
  | "drums"
  | "bass"
  | "melody"
  | "tension"
  | "instruments"
  | "performance"
  | "vocalType"
  | "vocalDelivery"
  | "structure"
  | "tricks"
  | "master";

export type TextSize = "sm" | "md" | "lg";

export interface Choice {
  id: string;
  label: string;
  desc: string;
  icon: string;
  accent?: string;
  /** Technical studio translation used by the hidden prompt layer */
  prompt: string;
  /** Optional extra metadata */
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
}

export interface WildcardPick {
  label: string;
  desc: string;
  prompt: string;
  icon?: string;
}

export type TweakId =
  | "darker"
  | "push"
  | "brighter"
  | "strip"
  | "space"
  | "custom";

export interface SectionTweak {
  sectionIndex: number;
  sectionName: string;
  tweakId: TweakId;
  tweakLabel: string;
  customText?: string;
}

export interface TrackPicks {
  genre?: string;
  vibe?: string;
  sample?: string;
  drums?: string;
  bass?: string;
  melody?: string;
  tension?: string;
  instruments?: string;
  performance?: string;
  vocalType?: string;
  vocalDelivery?: string;
  structure?: string;
  tricks?: string;
  master?: string;
}

export interface CustomValues {
  [key: string]: string | undefined;
}

export interface SunoConfig {
  endpoint: string;
  token: string;
}

export interface AppState {
  picks: TrackPicks;
  customs: CustomValues;
  wildcards: Partial<Record<StepId, WildcardPick>>;
  tweaks: SectionTweak[];
  monoMode: boolean;
  textSize: TextSize;
  customTitle?: string;
  sunoConfig: SunoConfig;
}

export interface TrackSection {
  name: string;
  cue: string;
  lines: string[];
}

export interface BuiltOutput {
  title: string;
  style: string;
  lyrics: string;
  exclude: string;
  layerPack: string;
  sections: TrackSection[];
  bpm: number;
  musicalKey: string;
  sampleTip: string;
  sunoTip: string;
}
