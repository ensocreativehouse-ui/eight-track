import React from "react";

interface IconProps {
  name: string;
  color?: string;
  size?: number;
}

export const StudioIcon: React.FC<IconProps> = ({ name, color = "#38BDF8", size = 92 }) => {
  const s = {
    fill: "none",
    stroke: color,
    strokeWidth: 2.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  const dim = {
    fill: "none",
    stroke: "#475569",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  const renderShape = () => {
    switch (name) {
      case "boombox":
        return (
          <>
            <rect x="10" y="24" width="60" height="38" rx="6" {...s} />
            <path d="M24 24v-6a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v6" {...dim} />
            <circle cx="24" cy="45" r="10" {...s} />
            <circle cx="24" cy="45" r="3" fill={color} />
            <circle cx="56" cy="45" r="10" {...s} />
            <circle cx="56" cy="45" r="3" fill={color} />
            <rect x="35" y="34" width="10" height="7" rx="1.5" {...dim} />
            <line x1="16" y1="30" x2="26" y2="30" {...dim} />
            <line x1="54" y1="30" x2="64" y2="30" {...dim} />
          </>
        );
      case "clash":
        return (
          <>
            <circle cx="28" cy="40" r="18" {...dim} />
            <circle cx="52" cy="40" r="18" {...s} />
            <path d="M40 16l-6 20h10l-6 28" {...s} stroke="#F59E0B" strokeWidth={2.8} />
          </>
        );
      case "minimal":
        return (
          <>
            <line x1="12" y1="40" x2="68" y2="40" {...dim} />
            <circle cx="20" cy="40" r="3.5" fill={color} />
            <rect x="31" y="24" width="4" height="32" rx="2" fill={color} />
            <circle cx="44" cy="28" r="3" fill={color} />
            <circle cx="44" cy="52" r="3" {...s} />
            <rect x="54" y="30" width="4" height="20" rx="2" fill={color} />
            <circle cx="65" cy="40" r="2.5" {...s} />
          </>
        );
      case "trance":
        return (
          <>
            <path d="M10 56L24 22l12 24 12-30 12 28 10-16" {...s} />
            <path d="M10 64h60" {...dim} />
            <circle cx="48" cy="16" r="3.5" fill={color} />
          </>
        );
      case "bolt":
        return (
          <>
            <path d="M45 12L21 44h18l-5 24 26-34H42l3-22z" {...s} />
            <circle cx="60" cy="20" r="2.5" fill={color} />
            <circle cx="20" cy="60" r="2.5" {...dim} />
          </>
        );
      case "band":
        return (
          <>
            <rect x="14" y="44" width="24" height="18" rx="3" {...s} />
            <line x1="20" y1="44" x2="20" y2="62" {...dim} />
            <line x1="26" y1="44" x2="26" y2="62" {...dim} />
            <line x1="32" y1="44" x2="32" y2="62" {...dim} />
            <circle cx="56" cy="52" r="11" {...s} />
            <circle cx="56" cy="52" r="4" {...dim} />
            <path d="M40 16v20m0-20l16-4v18" {...s} />
            <circle cx="36" cy="36" r="4" fill={color} />
            <circle cx="52" cy="30" r="4" fill={color} />
          </>
        );
      case "wave":
        return (
          <>
            <path d="M8 40c6-18 12-18 18 0s12 18 18 0 12-18 18 0 6 10 10 0" {...s} />
            <path d="M8 52c8-10 16-10 24 0s16 10 24 0 12-8 16 0" {...dim} />
          </>
        );
      case "keys":
      case "piano":
        return (
          <>
            <rect x="12" y="22" width="56" height="36" rx="4" {...s} />
            <line x1="23" y1="22" x2="23" y2="58" {...dim} />
            <line x1="34" y1="22" x2="34" y2="58" {...dim} />
            <line x1="45" y1="22" x2="45" y2="58" {...dim} />
            <line x1="56" y1="22" x2="56" y2="58" {...dim} />
            <rect x="19" y="22" width="7" height="21" rx="1" fill={color} />
            <rect x="30" y="22" width="7" height="21" rx="1" fill={color} />
            <rect x="52" y="22" width="7" height="21" rx="1" fill={color} />
          </>
        );
      case "guitar":
      case "fretless":
        return (
          <>
            <path d="M56 14l10 10-8 8-10-10z" {...s} />
            <line x1="52" y1="28" x2="34" y2="46" {...s} />
            <path d="M20 42c-8 4-10 14-4 20s16 4 20-4c3-6 1-11-3-14-4-4-8-4-13-2z" {...s} />
            <circle cx="24" cy="54" r="3.5" {...dim} />
            <line x1="55" y1="25" x2="37" y2="43" {...dim} />
          </>
        );
      case "moon":
        return (
          <>
            <path d="M50 18a22 22 0 1 0 12 38 18 18 0 1 1-12-38z" {...s} />
            <circle cx="56" cy="24" r="2.2" fill={color} />
            <circle cx="64" cy="34" r="1.6" fill={color} />
          </>
        );
      case "dark":
        return (
          <>
            <polygon points="40,14 64,58 16,58" {...s} />
            <polygon points="40,28 54,53 26,53" {...dim} />
            <circle cx="40" cy="45" r="3.5" fill={color} />
          </>
        );
      case "peak":
        return (
          <>
            <path d="M10 60L28 38l10 10 14-30 18 42" {...s} />
            <line x1="10" y1="64" x2="70" y2="64" {...dim} />
            <circle cx="52" cy="18" r="3.5" fill={color} />
          </>
        );
      case "heart":
        return (
          <>
            <path d="M40 62S16 47 16 30a13 13 0 0 1 24-7 13 13 0 0 1 24 7c0 17-24 32-24 32z" {...s} />
            <path d="M40 24l-5 11 8 6-6 12" {...dim} stroke={color} />
          </>
        );
      case "spiral":
        return (
          <>
            <path d="M40 40m-4 0a4 4 0 1 1 8 0 8 8 0 1 1-16 0 13 13 0 1 1 26 0 18 18 0 1 1-36 0 24 24 0 1 1 48 0" {...s} />
          </>
        );
      case "grit":
        return (
          <>
            <rect x="14" y="18" width="52" height="44" rx="4" {...dim} />
            <path d="M18 40l6-12 6 22 6-18 6 20 6-24 6 18 6-10" {...s} />
          </>
        );
      case "sun":
        return (
          <>
            <circle cx="40" cy="40" r="13" {...s} />
            <path d="M40 14v8M40 58v8M14 40h8M58 40h8M22 22l6 6M52 52l6 6M58 22l-6 6M28 52l-6 6" {...s} />
          </>
        );
      case "spark":
        return (
          <>
            <path d="M40 12l6 22 22 6-22 6-6 22-6-22-22-6 22-6z" {...s} />
            <circle cx="40" cy="40" r="4" fill={color} />
          </>
        );
      case "phone":
        return (
          <>
            <rect x="24" y="12" width="32" height="56" rx="5" {...s} />
            <line x1="35" y1="18" x2="45" y2="18" {...dim} />
            <circle cx="40" cy="61" r="2.2" fill={color} />
            <path d="M32 40v-6m5 10V30m6 14V32m5 8v-4" {...s} />
          </>
        );
      case "upload":
        return (
          <>
            <path d="M40 50V18m0 0l-12 12m12-12l12 12" {...s} />
            <path d="M16 48v10a4 4 0 0 0 4 4h40a4 4 0 0 0 4-4V48" {...dim} />
          </>
        );
      case "chop":
        return (
          <>
            <rect x="12" y="24" width="16" height="32" rx="3" {...s} />
            <rect x="33" y="18" width="14" height="44" rx="3" {...s} stroke="#F59E0B" />
            <rect x="52" y="28" width="16" height="24" rx="3" {...dim} />
            <line x1="30" y1="12" x2="30" y2="68" strokeDasharray="3 4" {...dim} />
          </>
        );
      case "hum":
      case "mic":
        return (
          <>
            <rect x="31" y="14" width="18" height="30" rx="9" {...s} />
            <path d="M22 36a18 18 0 0 0 36 0" {...s} />
            <line x1="40" y1="54" x2="40" y2="66" {...s} />
            <line x1="29" y1="66" x2="51" y2="66" {...dim} />
          </>
        );
      case "mic-heart":
        return (
          <>
            <rect x="24" y="16" width="16" height="28" rx="8" {...s} />
            <path d="M17 36a15 15 0 0 0 30 0" {...s} />
            <line x1="32" y1="51" x2="32" y2="64" {...s} />
            <path d="M58 46s-10-6-10-13a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 7-10 13-10 13z" {...s} stroke="#EF4444" />
          </>
        );
      case "riff":
        return (
          <>
            <path d="M14 54L30 26l12 18 10-24 14 26" {...s} />
            <circle cx="30" cy="26" r="3" fill={color} />
            <circle cx="52" cy="20" r="3" fill={color} />
          </>
        );
      case "midi":
        return (
          <>
            <rect x="12" y="18" width="56" height="44" rx="4" {...dim} />
            <rect x="18" y="26" width="16" height="6" rx="2" fill={color} />
            <rect x="38" y="37" width="20" height="6" rx="2" fill={color} />
            <rect x="24" y="48" width="14" height="6" rx="2" fill={color} />
            <rect x="46" y="26" width="14" height="6" rx="2" {...s} />
          </>
        );
      case "loop":
        return (
          <>
            <path d="M22 34a18 18 0 0 1 34-6" {...s} />
            <polyline points="50,28 57,29 56,21" {...s} />
            <path d="M58 46a18 18 0 0 1-34 6" {...s} />
            <polyline points="30,52 23,51 24,59" {...s} />
          </>
        );
      case "drums":
      case "kick":
      case "kit":
        return (
          <>
            <circle cx="40" cy="42" r="21" {...s} />
            <circle cx="40" cy="42" r="11" {...dim} />
            <circle cx="40" cy="42" r="3.5" fill={color} />
            <line x1="20" y1="16" x2="36" y2="30" {...s} />
            <line x1="60" y1="16" x2="44" y2="30" {...s} />
          </>
        );
      case "perc":
        return (
          <>
            <circle cx="22" cy="40" r="10" {...s} />
            <circle cx="58" cy="40" r="10" {...s} />
            <path d="M35 28h10M33 40h14M35 52h10" {...dim} />
            <circle cx="22" cy="40" r="3" fill={color} />
            <circle cx="58" cy="40" r="3" fill={color} />
          </>
        );
      case "bass":
      case "sub":
        return (
          <>
            <rect x="16" y="14" width="48" height="52" rx="6" {...dim} />
            <circle cx="40" cy="44" r="15" {...s} />
            <circle cx="40" cy="44" r="5" fill={color} />
            <circle cx="40" cy="22" r="4" {...s} />
          </>
        );
      case "vocoder":
        return (
          <>
            <path d="M14 40c8-14 18-18 26-18s18 4 26 18c-8 14-18 18-26 18S22 54 14 40z" {...s} />
            <path d="M26 40h4l3-7 5 14 4-10 3 6h9" {...s} stroke="#F59E0B" />
          </>
        );
      case "acid":
        return (
          <>
            <circle cx="40" cy="40" r="22" {...s} />
            <circle cx="32" cy="34" r="3" fill={color} />
            <circle cx="48" cy="34" r="3" fill={color} />
            <path d="M29 46c4 6 18 6 22 0" {...s} />
          </>
        );
      case "hook":
        return (
          <>
            <path d="M46 16v34a10 10 0 1 1-10-10h10" {...s} />
            <circle cx="36" cy="50" r="3.5" fill={color} />
            <path d="M46 16c8 2 14 8 14 15" {...dim} />
          </>
        );
      case "callresp":
        return (
          <>
            <rect x="12" y="18" width="30" height="18" rx="6" {...s} />
            <rect x="38" y="44" width="30" height="18" rx="6" {...s} stroke="#F59E0B" />
            <path d="M42 27h10v13" {...dim} />
          </>
        );
      case "invert":
        return (
          <>
            <path d="M14 26l14-10 14 10 14-10 10 8" {...s} />
            <line x1="12" y1="40" x2="68" y2="40" strokeDasharray="3 4" {...dim} />
            <path d="M14 54l14 10 14-10 14 10 10-8" {...s} stroke="#F59E0B" />
          </>
        );
      case "weave":
        return (
          <>
            <path d="M10 30c15-16 30 26 45 10s12-10 15-10" {...s} />
            <path d="M10 50c15 16 30-26 45-10s12 10 15 10" {...s} stroke="#F59E0B" />
          </>
        );
      case "chords":
        return (
          <>
            <circle cx="26" cy="52" r="6" {...s} />
            <circle cx="40" cy="40" r="6" {...s} />
            <circle cx="54" cy="28" r="6" {...s} />
            <line x1="32" y1="52" x2="32" y2="20" {...dim} />
            <line x1="46" y1="40" x2="46" y2="14" {...dim} />
            <line x1="60" y1="28" x2="60" y2="12" {...dim} />
          </>
        );
      case "tension":
        return (
          <>
            <path d="M12 40h14l6-16 8 32 8-32 6 16h14" {...s} />
            <circle cx="40" cy="14" r="2.5" fill={color} />
            <circle cx="40" cy="66" r="2.5" fill={color} />
          </>
        );
      case "synth":
        return (
          <>
            <rect x="10" y="20" width="60" height="40" rx="5" {...s} />
            <circle cx="24" cy="34" r="5" {...dim} />
            <line x1="24" y1="34" x2="27" y2="31" {...s} />
            <circle cx="40" cy="34" r="5" {...dim} />
            <line x1="40" y1="34" x2="43" y2="31" {...s} />
            <line x1="54" y1="28" x2="54" y2="44" {...dim} />
            <rect x="51" y="32" width="6" height="4" rx="1" fill={color} />
            <line x1="62" y1="28" x2="62" y2="44" {...dim} />
            <rect x="59" y="37" width="6" height="4" rx="1" fill={color} />
            <line x1="16" y1="51" x2="64" y2="51" {...dim} />
          </>
        );
      case "strings":
        return (
          <>
            <path d="M36 16c-8 10-16 14-16 26 0 10 8 18 20 18s20-8 20-18c0-12-8-16-16-26z" {...s} />
            <line x1="40" y1="12" x2="40" y2="66" {...dim} />
            <line x1="18" y1="58" x2="62" y2="22" {...s} stroke="#F59E0B" />
          </>
        );
      case "pocket":
        return (
          <>
            <circle cx="40" cy="40" r="22" {...dim} />
            <circle cx="40" cy="40" r="10" {...s} />
            <line x1="40" y1="12" x2="40" y2="24" {...s} />
            <line x1="40" y1="56" x2="40" y2="68" {...s} />
            <line x1="12" y1="40" x2="24" y2="40" {...s} />
            <line x1="56" y1="40" x2="68" y2="40" {...s} />
          </>
        );
      case "inst":
        return (
          <>
            <circle cx="40" cy="40" r="20" {...s} />
            <path d="M26 40h6l4-10 8 20 4-10h6" {...s} />
          </>
        );
      case "rap":
        return (
          <>
            <circle cx="40" cy="28" r="11" {...s} />
            <path d="M32 37l-4 27h24l-4-27" {...dim} />
            <line x1="33" y1="28" x2="47" y2="28" {...dim} />
            <path d="M18 26c-3 4-3 10 0 14M62 26c3 4 3 10 0 14" {...s} />
          </>
        );
      case "duet":
        return (
          <>
            <rect x="18" y="18" width="14" height="24" rx="7" {...s} />
            <line x1="25" y1="42" x2="25" y2="60" {...s} />
            <rect x="48" y="24" width="14" height="24" rx="7" {...s} stroke="#F59E0B" />
            <line x1="55" y1="48" x2="55" y2="62" {...s} stroke="#F59E0B" />
          </>
        );
      case "arc":
        return (
          <>
            <path d="M10 58C22 58 26 20 40 20s18 38 30 38" {...s} />
            <line x1="10" y1="62" x2="70" y2="62" {...dim} />
            <circle cx="40" cy="20" r="3.5" fill={color} />
          </>
        );
      case "vortex":
        return (
          <>
            <path d="M12 18L36 36 12 62" {...s} />
            <path d="M68 18L44 36 68 62" {...s} stroke="#F59E0B" />
            <circle cx="40" cy="36" r="5" fill={color} />
            <line x1="40" y1="12" x2="40" y2="68" strokeDasharray="3 4" {...dim} />
          </>
        );
      case "sweep":
        return (
          <>
            <path d="M12 58C28 58 46 46 66 18" {...s} />
            <path d="M12 58h56" {...dim} />
            <circle cx="52" cy="35" r="4" fill={color} />
          </>
        );
      case "pan":
        return (
          <>
            <circle cx="20" cy="40" r="9" {...s} />
            <circle cx="60" cy="40" r="9" {...s} stroke="#F59E0B" />
            <path d="M32 34l16 0m-4-4l4 4-4 4" {...dim} />
            <path d="M48 46l-16 0m4-4l-4 4 4 4" {...dim} />
          </>
        );
      case "glitch":
        return (
          <>
            <rect x="14" y="22" width="22" height="10" rx="2" {...s} />
            <rect x="40" y="34" width="26" height="10" rx="2" {...s} stroke="#F59E0B" />
            <rect x="20" y="48" width="28" height="10" rx="2" {...dim} />
          </>
        );
      case "gap":
        return (
          <>
            <rect x="12" y="26" width="18" height="28" rx="3" {...dim} />
            <rect x="50" y="20" width="18" height="40" rx="3" {...s} />
            <line x1="40" y1="16" x2="40" y2="64" strokeDasharray="4 4" {...s} stroke="#F59E0B" />
          </>
        );
      case "vu":
      case "master":
        return (
          <>
            <rect x="12" y="18" width="56" height="44" rx="6" {...dim} />
            <path d="M22 48a20 20 0 0 1 36 0" {...s} />
            <line x1="40" y1="52" x2="52" y2="28" {...s} stroke="#F59E0B" />
            <circle cx="40" cy="52" r="3" fill={color} />
          </>
        );
      case "tape":
        return (
          <>
            <rect x="10" y="20" width="60" height="40" rx="6" {...s} />
            <circle cx="28" cy="40" r="9" {...s} />
            <circle cx="52" cy="40" r="9" {...s} />
            <circle cx="28" cy="40" r="3" fill={color} />
            <circle cx="52" cy="40" r="3" fill={color} />
            <line x1="28" y1="49" x2="52" y2="49" {...dim} />
          </>
        );
      case "wild":
        return (
          <>
            <rect x="18" y="18" width="44" height="44" rx="9" {...s} stroke="#A855F7" />
            <circle cx="30" cy="30" r="3.5" fill="#A855F7" />
            <circle cx="50" cy="30" r="3.5" fill="#A855F7" />
            <circle cx="40" cy="40" r="3.5" fill="#F59E0B" />
            <circle cx="30" cy="50" r="3.5" fill="#A855F7" />
            <circle cx="50" cy="50" r="3.5" fill="#A855F7" />
          </>
        );
      case "warn":
        return (
          <>
            <polygon points="40,14 66,60 14,60" {...s} stroke="#EF4444" />
            <line x1="40" y1="30" x2="40" y2="44" {...s} stroke="#EF4444" />
            <circle cx="40" cy="52" r="2.5" fill="#EF4444" />
          </>
        );
      case "edit":
      default:
        return (
          <>
            <path d="M50 18l12 12-30 30H20V48L50 18z" {...s} />
            <line x1="44" y1="24" x2="56" y2="36" {...dim} />
          </>
        );
    }
  };

  return (
    <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true" style={{ display: "block", flexShrink: 0 }}>
      {renderShape()}
    </svg>
  );
};
