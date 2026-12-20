import React from "react";

/* v2 studio skin: brushed graphite rack panels, red record-style OK, square arrows, VU meters. */

export const METAL_BG =
  "repeating-linear-gradient(90deg, rgba(255,255,255,0.018) 0px, rgba(255,255,255,0.018) 1px, rgba(0,0,0,0.05) 2px, rgba(0,0,0,0.05) 3px), linear-gradient(180deg, #26282C 0%, #1B1D21 45%, #15171A 100%)";
export const PANEL_BG =
  "repeating-linear-gradient(90deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 3px), linear-gradient(180deg, #232529 0%, #1A1C20 60%, #141619 100%)";
export const CARD_BG =
  "radial-gradient(120% 90% at 50% 40%, #15181B 0%, #0E1013 70%, #0A0B0D 100%)";

export const Screw: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <span
    aria-hidden="true"
    style={{
      position: "absolute",
      width: 7,
      height: 7,
      borderRadius: "50%",
      background: "radial-gradient(circle at 35% 35%, #8A8F97 0%, #4A4E55 55%, #23262B 100%)",
      boxShadow: "0 1px 1px rgba(0,0,0,0.8), inset 0 0 0 0.5px #111",
      pointerEvents: "none",
      ...style,
    }}
  >
    <span style={{ position: "absolute", left: 1.2, right: 1.2, top: 3, height: 1, background: "#15171A", transform: "rotate(35deg)" }} />
  </span>
);

export const Screws: React.FC<{ inset?: number }> = ({ inset = 5 }) => (
  <>
    <Screw style={{ top: inset, left: inset }} />
    <Screw style={{ top: inset, right: inset }} />
    <Screw style={{ bottom: inset, left: inset }} />
    <Screw style={{ bottom: inset, right: inset }} />
  </>
);

export const panelStyle: React.CSSProperties = {
  position: "relative",
  background: PANEL_BG,
  border: "1px solid #3A3D43",
  borderRadius: 10,
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), inset 0 -2px 0 rgba(0,0,0,0.5), 0 3px 8px rgba(0,0,0,0.45)",
};

export const cardStyle = (wild = false): React.CSSProperties => ({
  position: "relative",
  background: wild ? "radial-gradient(120% 90% at 50% 40%, #1C1428 0%, #110D18 70%, #0A0B0D 100%)" : CARD_BG,
  border: "1px solid " + (wild ? "#7C4DCC" : "#3A3D43"),
  borderRadius: 12,
  boxShadow: "inset 0 2px 10px rgba(0,0,0,0.75), inset 0 0 0 1px rgba(255,255,255,0.03), 0 2px 0 rgba(255,255,255,0.04)",
});

/** Slim decorative VU meter for card edges. */
export const VuMeter: React.FC<{ level?: number; flip?: boolean }> = ({ level = 0.62, flip = false }) => {
  const ticks = ["+3", "0", "-3", "-7", "-10", "-20"];
  // needle angle: -50deg (low) .. +50deg (high)
  const ang = -52 + level * 100;
  return (
    <div
      aria-hidden="true"
      style={{
        ...panelStyle,
        width: 30,
        alignSelf: "stretch",
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "10px 2px 6px",
        overflow: "hidden",
      }}
    >
      <Screws inset={3} />
      <div style={{ fontSize: 9, fontWeight: 800, color: "#C9CDD3", letterSpacing: "0.08em", marginTop: 2 }}>VU</div>
      <div style={{ position: "relative", width: 24, height: 24, marginTop: 4 }}>
        <svg viewBox="0 0 40 30" width="24" height="20" style={{ display: "block" }}>
          <path d="M4 26 A18 18 0 0 1 36 26" fill="none" stroke="#D9DDE2" strokeWidth="1.6" />
          <path d="M29 11.5 A18 18 0 0 1 36 26" fill="none" stroke="#FF4D4D" strokeWidth="2.2" />
          <g transform={`rotate(${flip ? -ang : ang} 20 26)`}>
            <line x1="20" y1="26" x2="20" y2="8" stroke="#FF5A4A" strokeWidth="1.6" />
          </g>
          <circle cx="20" cy="26" r="2" fill="#D9DDE2" />
        </svg>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center", padding: "4px 0 2px", minHeight: 0 }}>
        {ticks.map((t, i) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 8, fontWeight: 700, color: i < 2 ? "#FF6B6B" : "#B8BDC5", lineHeight: 1 }}>
            <span style={{ width: 5, height: 1, background: i < 2 ? "#FF6B6B" : "#8A9099" }} />
            {t}
          </div>
        ))}
      </div>
    </div>
  );
};

/** Big round glowing red record-style OK button with OK label underneath. */
export const RedOk: React.FC<{ onClick: () => void; label?: string; ariaLabel?: string; tint?: "red" | "violet" | "green" }> = ({
  onClick,
  label = "OK",
  ariaLabel,
  tint = "red",
}) => {
  const core =
    tint === "green"
      ? "radial-gradient(circle at 38% 32%, #A7F3D0 0%, #34D399 22%, #059669 55%, #064E3B 100%)"
      : tint === "violet"
      ? "radial-gradient(circle at 38% 32%, #E9D5FF 0%, #B47CFF 22%, #8B3FE0 55%, #4C1D95 100%)"
      : "radial-gradient(circle at 38% 32%, #FFB3A8 0%, #FF4A3D 22%, #E01212 55%, #7A0606 100%)";
  const glow = tint === "green" ? "rgba(16,185,129,0.65)" : tint === "violet" ? "rgba(168,85,247,0.55)" : "rgba(255,40,30,0.55)";
  const ring = tint === "green" ? "#047857" : tint === "violet" ? "#5B2A9E" : "#8E1410";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel || label}
      style={{
        flex: 1,
        minWidth: 0,
        height: "100%",
        border: "none",
        background: "transparent",
        padding: 0,
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
      }}
    >
      <span
        style={{
          width: 70,
          height: 70,
          borderRadius: "50%",
          background: "radial-gradient(circle at 50% 40%, #3A3D43 0%, #1B1D21 70%, #0E0F11 100%)",
          border: "1px solid #4A4E55",
          boxShadow: "0 4px 10px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: core,
            border: "2px solid " + ring,
            boxShadow: "0 0 18px " + glow + ", 0 0 36px " + glow + ", inset 0 -4px 8px rgba(0,0,0,0.45), inset 0 3px 6px rgba(255,255,255,0.25)",
            display: "block",
          }}
        />
      </span>
      <span style={{ fontSize: label.length > 4 ? 14 : 17, fontWeight: 800, color: "#F1F3F5", letterSpacing: "0.06em", lineHeight: 1.1, whiteSpace: "nowrap" }}>
        {label}
      </span>
    </button>
  );
};

/** Large square metal arrow button. */
export const ArrowButton: React.FC<{ dir: "left" | "right"; onClick: () => void; label?: string }> = ({ dir, onClick, label }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label || (dir === "left" ? "Previous option" : "Next option")}
    style={{
      width: 84,
      height: 76,
      flexShrink: 0,
      alignSelf: "center",
      borderRadius: 14,
      border: "1px solid #4A4E55",
      background: "linear-gradient(180deg, #34373D 0%, #232529 55%, #1A1C1F 100%)",
      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -3px 0 rgba(0,0,0,0.5), 0 4px 8px rgba(0,0,0,0.55)",
      color: "#C9CDD3",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 0,
    }}
  >
    <svg viewBox="0 0 48 32" width="46" height="30" aria-hidden="true">
      {dir === "left" ? (
        <path d="M20 3 L5 16 L20 29 L20 21 L44 21 L44 11 L20 11 Z" fill="#B9BEC6" stroke="#6B7079" strokeWidth="1" strokeLinejoin="round" />
      ) : (
        <path d="M28 3 L43 16 L28 29 L28 21 L4 21 L4 11 L28 11 Z" fill="#B9BEC6" stroke="#6B7079" strokeWidth="1" strokeLinejoin="round" />
      )}
    </svg>
  </button>
);

/** Bottom control row: square arrow, red OK, square arrow. Arrows optional. */
export const ControlRow: React.FC<{
  onLeft?: () => void;
  onRight?: () => void;
  onOk: () => void;
  okLabel?: string;
  tint?: "red" | "violet" | "green" | "green";
  rightSlot?: React.ReactNode;
}> = ({ onLeft, onRight, onOk, okLabel = "OK", tint = "red", rightSlot }) => (
  <div style={{ display: "flex", gap: 12, alignItems: "stretch", height: 98, flexShrink: 0, padding: "0 2px" }}>
    {onLeft ? <ArrowButton dir="left" onClick={onLeft} /> : <span style={{ width: 84, flexShrink: 0 }} />}
    <RedOk onClick={onOk} label={okLabel} tint={tint} />
    {rightSlot ? rightSlot : onRight ? <ArrowButton dir="right" onClick={onRight} /> : <span style={{ width: 84, flexShrink: 0 }} />}
  </div>
);

/** "EIGHT TRACK" brushed header plate. */
export const HeaderPlate: React.FC<{ version?: string }> = ({ version }) => (
  <div
    style={{
      ...panelStyle,
      margin: "8px 10px 0",
      height: 50,
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 12,
      background:
        "repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 3px), linear-gradient(180deg, #3A3D42 0%, #2A2C31 40%, #1E2024 100%)",
    }}
  >
    <Screws inset={7} />
    <span style={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {[0, 1, 2].map((i) => <span key={i} style={{ width: 18, height: 2, background: "#0F1012", boxShadow: "0 1px 0 rgba(255,255,255,0.08)" }} />)}
    </span>
    <span
      style={{
        fontSize: 28,
        fontWeight: 900,
        letterSpacing: "0.08em",
        color: "#E6E8EB",
        textShadow: "0 1px 0 #000, 0 -1px 0 rgba(255,255,255,0.15)",
      }}
    >
      EIGHT TRACK
    </span>
    <span style={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {[0, 1, 2].map((i) => <span key={i} style={{ width: 18, height: 2, background: "#0F1012", boxShadow: "0 1px 0 rgba(255,255,255,0.08)" }} />)}
    </span>
    {version && (
      <span style={{ position: "absolute", right: 20, bottom: 4, fontSize: 10, fontWeight: 800, color: "#9AA0A8", letterSpacing: "0.06em" }}>{version}</span>
    )}
  </div>
);
