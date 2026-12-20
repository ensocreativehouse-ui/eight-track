import React from "react";

/* v4 skin: 80s/90s hip hop, DAY (cream paper) and NIGHT (near-black) modes.
   Thick sticker outlines with hard offset shadows, blocky Bungee logo, boombox stripes top-right. */

export type ModePref = "auto" | "day" | "night";
export type Mode = "day" | "night";

export const SKIN_CSS = [
":root, [data-mode=day]{",
"  --bg:#F4E7C8; --tex:url('./img/tex-paper.webp'); --texSize:192px;",
"  --sticker:#FFF8E8; --line:#1B1714; --shadow:#1B1714;",
"  --text:#1B1714; --muted:#3E342B; --faint:#5A4E42;",
"  --stickerText:#1B1714; --stickerMuted:#3E342B;",
"  --yellow:#F0BE3C; --orange:#E07B2A; --red:#C8402F; --now:#A83326;",
"  --stepShadow:#1B1714; --nowRing:#1B1714; --okLine:#1B1714; --okShadow:#1B1714;",
"  --logo:#1B1714; --ham:#1B1714;",
"}",
"[data-mode=night]{",
"  --bg:#161413; --tex:url('./img/tex-vinyl.webp'); --texSize:256px;",
"  --sticker:#FFF8E8; --line:#F6EFE3; --shadow:#F0BE3C;",
"  --text:#F6EFE3; --muted:#DDD1C1; --faint:#C9BCA9;",
"  --stepShadow:#8E8477; --nowRing:#F0BE3C; --okLine:#F6EFE3; --okShadow:#F6EFE3;",
"  --logo:#F6EFE3; --ham:#F6EFE3;",
"}",
"html,body{background:var(--bg,#F4E7C8)}",
"button,input,textarea{font-family:inherit}",
"button:focus-visible{outline:3px solid var(--orange);outline-offset:2px}",
"textarea::placeholder,input::placeholder{color:#7A6C5C;opacity:1}",
".et-root{background-color:var(--bg)!important;background-image:var(--tex)!important;background-size:var(--texSize) var(--texSize)!important;color:var(--text)!important;",
"  font-family:'Atkinson Hyperlegible','Lexend',system-ui,sans-serif!important;padding:12px 16px 8px!important;gap:0!important;max-width:460px}",
".et-stripes{position:absolute;top:0;right:0;width:120px;height:64px;pointer-events:none;z-index:0;",
"  background:",
"  linear-gradient(125deg, transparent 0 calc(100% - 60px), #F0BE3C calc(100% - 60px) calc(100% - 47px), transparent calc(100% - 47px)),",
"  linear-gradient(125deg, transparent 0 calc(100% - 44px), #E07B2A calc(100% - 44px) calc(100% - 31px), transparent calc(100% - 31px)),",
"  linear-gradient(125deg, transparent 0 calc(100% - 28px), #C8402F calc(100% - 28px) calc(100% - 15px), transparent calc(100% - 28px)),",
"  linear-gradient(125deg, transparent 0 calc(100% - 12px), #6B3324 calc(100% - 12px) 100%)}",
".et-root>*{position:relative;z-index:1}",
".et-root>.et-stripes{position:absolute;z-index:0}",
".et-brand{display:flex;align-items:center;justify-content:center;position:relative;height:40px}",
".et-ham{position:absolute;left:4px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:5px}",
".et-ham i{display:block;width:22px;height:3.5px;border-radius:2px;background:var(--ham)}",
".et-logo{font-family:'Bungee','Atkinson Hyperlegible',sans-serif;font-weight:400;font-size:26px;letter-spacing:0.06em;padding-left:0.06em;color:var(--logo);",
"  text-shadow:2.5px 2.5px 0 #F0BE3C, 4.5px 4.5px 0 #C8402F;white-space:nowrap}",
".et-mode{position:absolute;right:0;top:50%;transform:translateY(-50%);width:40px;height:36px;border-radius:10px;border:2.5px solid var(--line);",
"  background:var(--sticker);box-shadow:3px 3px 0 var(--shadow);color:var(--stickerText);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}",
".et-mode svg{width:21px;height:21px;display:block}",
".et-tools{display:grid;grid-template-columns:1fr 1fr 1fr 1fr 44px 44px;gap:7px;margin-top:12px}",
".et-tool{height:40px;border-radius:10px;border:2.5px solid var(--line);background:var(--sticker);color:var(--stickerText);box-shadow:3px 3px 0 var(--shadow);",
"  font-size:16px;font-weight:700;cursor:pointer;padding:0 2px;display:flex;align-items:center;justify-content:center;white-space:nowrap}",
".et-tool.on{background:var(--yellow)}",
".et-tool.alert{background:var(--red);color:#FFF8E8}",
".et-steps{display:grid;grid-template-columns:repeat(8,1fr);gap:6px;margin-top:16px;padding:3px}",
".et-step{height:42px;border-radius:8px;border:2.5px solid var(--line);background:var(--sticker);color:var(--stickerText);font-size:19px;font-weight:700;",
"  box-shadow:2.5px 2.5px 0 var(--stepShadow);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}",
".et-step.done{background:var(--yellow)}",
".et-step.now{background:var(--now);color:#FFF8E8;box-shadow:2.5px 2.5px 0 var(--stepShadow), 0 0 0 3px var(--bg), 0 0 0 5.5px var(--nowRing)}",
".et-trackname{display:flex;justify-content:center;align-items:baseline;gap:8px;margin-top:9px;font-size:16px;font-weight:700;color:var(--muted);letter-spacing:0.02em}",
".et-trackname small{font-size:12px;font-weight:700;color:var(--faint)}",
".et-main{flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden;padding:8px 2px 4px;position:relative}",
".et-qrow{display:grid;grid-template-columns:72px 1fr 66px;align-items:center;gap:6px;min-height:52px}",
".et-back{font-size:16px;color:var(--muted);font-weight:700;background:none;border:none;padding:6px 0;text-align:left;cursor:pointer}",
".et-q{font-size:24px;font-weight:700;text-align:center;color:var(--text);line-height:1.12}",
".et-wild{justify-self:end;font-size:15px;font-weight:700;border:2.5px solid #1B1714;color:#1B1714;background:var(--yellow);border-radius:8px;",
"  box-shadow:2px 2px 0 var(--shadow);transform:rotate(-3deg);padding:4px 11px;cursor:pointer}",
".et-wildspacer{width:58px}",
".et-pic{border:3px solid var(--line);border-radius:16px;box-shadow:6px 6px 0 var(--shadow);background:#F3EBDD;overflow:hidden;position:relative;",
"  width:calc(100% - 8px);margin:6px 8px 0 0;flex:1 1 auto;min-height:90px;max-height:300px}",
".et-pic img{width:100%;height:100%;object-fit:cover;display:block}",
".et-title{margin-top:12px;text-align:center;font-size:29px;font-weight:700;line-height:1.12;color:var(--text)}",
".et-desc{margin-top:5px;text-align:center;font-size:19px;line-height:1.35;color:var(--muted)}",
".et-count{margin-top:6px;text-align:center;font-size:15px;color:var(--muted);letter-spacing:0.02em}",
".et-tags{display:flex;gap:7px;flex-wrap:wrap;justify-content:center;margin-top:4px}",
".et-tag{display:flex;align-items:center;gap:7px;font-size:15px;font-weight:700;padding:4px 10px 4px 5px;border-radius:999px;white-space:nowrap;",
"  background:var(--sticker);border:2.5px solid var(--line);color:var(--stickerText);box-shadow:2px 2px 0 var(--shadow);cursor:pointer}",
".et-tag b{display:inline-flex;width:24px;height:24px;border-radius:50%;align-items:center;justify-content:center;font-size:14px;background:var(--yellow);color:#1B1714;border:2px solid #1B1714}",
".et-place{background:var(--sticker);border:2.5px solid var(--line);border-radius:10px;box-shadow:2px 2px 0 var(--shadow);padding:4px 10px;text-align:center;",
"  font-size:16px;font-weight:700;color:var(--stickerText);margin-top:4px}",
".et-tabs{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:5px;margin-top:4px}",
".et-tab{height:38px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:700;color:var(--stickerText);",
"  background:var(--sticker);border:2px solid var(--line);cursor:pointer;padding:0}",
".et-tab.on{background:var(--red);color:#FFF8E8}",
".et-box{flex:1;min-height:0;margin-top:10px;margin-right:6px;border-radius:14px;background:var(--sticker);border:3px solid var(--line);box-shadow:5px 5px 0 var(--shadow);",
"  padding:10px 14px;display:flex;flex-direction:column;overflow:hidden;color:var(--stickerText)}",
".et-boxlabel{display:flex;justify-content:space-between;align-items:baseline;font-size:16px;font-weight:700;color:var(--stickerText);margin-bottom:6px}",
".et-boxlabel span{font-weight:400;color:var(--stickerMuted)}",
".et-boxtext{flex:1;min-height:0;font-size:16.5px;line-height:1.45;color:var(--stickerText);white-space:pre-wrap;overflow-y:auto;overflow-x:hidden}",
".et-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px;margin-right:6px}",
".et-act{height:48px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:700;background:var(--sticker);",
"  border:2.5px solid var(--line);color:var(--stickerText);box-shadow:3px 3px 0 var(--shadow);cursor:pointer;padding:0 4px;white-space:nowrap}",
".et-act.primary{background:var(--orange);color:#1B1714}",
".et-mini{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:9px;margin-right:6px}",
".et-mini>button,.et-mini-btn{height:36px;border-radius:9px;background:var(--sticker);border:2px solid var(--line);color:var(--stickerText);font-size:15px;font-weight:700;cursor:pointer;padding:0 2px;white-space:nowrap}",
".et-mini>button.on{background:var(--yellow)}",
".et-btn{background:var(--sticker);color:var(--stickerText);border:2.5px solid var(--line);border-radius:10px;box-shadow:2.5px 2.5px 0 var(--shadow);",
"  padding:6px 11px;font-size:15px;font-weight:700;cursor:pointer;white-space:nowrap}",
".et-btn.on{background:var(--yellow);color:#1B1714}",
".et-btn.alert{background:var(--red);color:#FFF8E8}",
".et-field{background:#FFFDF6;color:#1B1714;border:2.5px solid #1B1714;border-radius:10px;padding:9px 11px;font-size:16px;outline:none;width:100%;box-sizing:border-box;resize:none}",
".et-panel{background:var(--sticker);color:var(--stickerText);border:3px solid var(--line);border-radius:14px;box-shadow:5px 5px 0 var(--shadow)}",
".et-text{color:var(--text)}",
".et-muted{color:var(--muted)}",
".et-h{color:var(--text);font-weight:700}",
".et-toast{position:absolute;left:50%;bottom:100px;transform:translateX(-50%);background:var(--yellow);border:2.5px solid #1B1714;color:#1B1714;",
"  padding:7px 14px;border-radius:999px;font-size:15px;font-weight:700;white-space:nowrap;box-shadow:3px 3px 0 var(--shadow);z-index:50;pointer-events:none;max-width:92%;overflow:hidden;text-overflow:ellipsis}",
".et-nav{display:grid;grid-template-columns:1fr 1.3fr 1fr;align-items:center;justify-items:center;height:92px;flex-shrink:0;padding:4px 4px 4px}",
".et-arrow{width:90px;height:66px;border-radius:14px;background:var(--sticker);border:3px solid var(--line);box-shadow:4px 4px 0 var(--shadow);",
"  display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}",
".et-arrow svg{width:34px;height:34px;fill:none;stroke:#1B1714;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}",
".et-arrow.off{visibility:hidden}",
".et-ok{width:132px;height:72px;border-radius:14px;background:var(--yellow);color:#1B1714;border:3px solid var(--okLine);box-shadow:5px 5px 0 var(--okShadow);",
"  display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:700;letter-spacing:0.12em;padding-left:0.12em;cursor:pointer}",
".et-ok.violet{background:#E07B2A}",
".et-ok.green{background:#7DB35A}",
".et-ok.small{font-size:22px}",
".et-pic-sm{flex:0 1 190px;width:78%;max-width:290px;min-height:80px;margin:0 auto}",
".et-pic-img{width:100%;height:100%;object-fit:cover;display:block}",
".et-box .et-btn{box-shadow:2px 2px 0 #1B1714}",
".et-done{color:#2F6B2A}",
"[data-mode=night] .et-done{color:#9BD48A}",
".et-mini-btn.on{background:var(--yellow)!important}",
].join("\n");

export const METAL_BG = "var(--bg)";
export const PANEL_BG = "var(--sticker)";
export const CARD_BG = "transparent";

export const Screw: React.FC<{ style?: React.CSSProperties }> = () => null;
export const Screws: React.FC<{ inset?: number }> = () => null;
export const VuMeter: React.FC<{ level?: number; flip?: boolean }> = () => null;
export const panelStyle: React.CSSProperties = {};
export const cardStyle = (_wild = false): React.CSSProperties => ({ position: "relative" });

const MODE_KEY = "eight-track-mode";

export function loadModePref(): ModePref {
  try {
    const v = localStorage.getItem(MODE_KEY);
    if (v === "day" || v === "night") return v;
  } catch {
    /* storage blocked */
  }
  return "auto";
}

export function saveModePref(p: ModePref) {
  try {
    if (p === "auto") localStorage.removeItem(MODE_KEY);
    else localStorage.setItem(MODE_KEY, p);
  } catch {
    /* storage blocked */
  }
}

export function systemMode(): Mode {
  try {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "night" : "day";
  } catch {
    return "day";
  }
}

/** Sun/moon toggle: shows the mode you will switch to. */
export const ModeToggle: React.FC<{ mode: Mode; onToggle: () => void }> = ({ mode, onToggle }) => (
  <button
    type="button"
    className="et-mode"
    onClick={onToggle}
    aria-label={mode === "day" ? "Switch to night mode" : "Switch to day mode"}
    title={mode === "day" ? "Night mode" : "Day mode"}
  >
    {mode === "day" ? (
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="#1B1714" /></svg>
    ) : (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4.5" fill="#E07B2A" stroke="#1B1714" strokeWidth="1.6" />
        <g stroke="#1B1714" strokeWidth="2" strokeLinecap="round">
          <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" />
        </g>
      </svg>
    )}
  </button>
);

/** Bottom control row: sticker chevron, yellow OK block, sticker chevron. */
export const ControlRow: React.FC<{
  onLeft?: () => void;
  onRight?: () => void;
  onOk: () => void;
  okLabel?: string;
  tint?: "red" | "violet" | "green";
  rightSlot?: React.ReactNode;
}> = ({ onLeft, onRight, onOk, okLabel = "OK", tint = "red", rightSlot }) => (
  <div className="et-nav">
    <button type="button" className={"et-arrow" + (onLeft ? "" : " off")} onClick={onLeft} aria-label="Previous option" tabIndex={onLeft ? 0 : -1}>
      <svg viewBox="0 0 24 24"><path d="M15 5 L8 12 L15 19" /></svg>
    </button>
    <button
      type="button"
      className={"et-ok" + (tint === "violet" ? " violet" : tint === "green" ? " green" : "") + (okLabel.length > 4 ? " small" : "")}
      onClick={onOk}
      aria-label={okLabel}
    >
      {okLabel}
    </button>
    {rightSlot ? (
      rightSlot
    ) : (
      <button type="button" className={"et-arrow" + (onRight ? "" : " off")} onClick={onRight} aria-label="Next option" tabIndex={onRight ? 0 : -1}>
        <svg viewBox="0 0 24 24"><path d="M9 5 L16 12 L9 19" /></svg>
      </button>
    )}
  </div>
);

/** Top brand row: menu lines, Bungee EIGHT TRACK logo, sun/moon toggle. */
export const HeaderPlate: React.FC<{ version?: string; mode?: Mode; onToggleMode?: () => void }> = ({ mode = "day", onToggleMode }) => (
  <div className="et-brand">
    <span className="et-ham" aria-hidden="true"><i /><i /><i /></span>
    <span className="et-logo">EIGHT TRACK</span>
    {onToggleMode && <ModeToggle mode={mode} onToggle={onToggleMode} />}
  </div>
);
