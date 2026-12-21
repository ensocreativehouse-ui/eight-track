import React from "react";

/* v5 skin: "Studio Black" (option A).
   NIGHT (hero): near-black background, soft charcoal raised panels, brushed champagne-gold accents.
   DAY: light Studio Black, warm off-white panels, same gold accents, dark text.
   Outfit for the logo and titles (wide letter-spaced caps for the logo), Atkinson Hyperlegible for body text. */

export type ModePref = "auto" | "day" | "night";
export type Mode = "day" | "night";

const GOLD_FILL =
  "radial-gradient(circle at 50% 36%, #F6E7C0 0%, #EAD3A0 26%, #D9BA7C 52%, #C29E5E 76%, #A9854A 100%)";
const GOLD_TEXT = "linear-gradient(180deg, #F1DDA9 0%, #D9BB7C 45%, #B8955A 100%)";

export const SKIN_CSS = [
":root, [data-mode=night]{",
"  --bg:#141312; --bgGlow:#1E1C19;",
"  --panel:#1F1E1C; --panel2:#262523; --panelHi:#2C2B28;",
"  --edge:rgba(255,255,255,0.07); --edgeStrong:rgba(255,255,255,0.11);",
"  --text:#F1ECE3; --muted:#A8A39B; --faint:#8C877F;",
"  --gold:#D8B978; --goldLine:rgba(216,185,120,0.75); --goldSoft:rgba(216,185,120,0.35);",
"  --onGold:#1A1712; --logo1:#EBD49E; --logo2:#C9A766;",
"  --shadow:0 6px 16px rgba(0,0,0,0.45); --shadowSm:0 3px 8px rgba(0,0,0,0.4);",
"  --insetHi:inset 0 1px 0 rgba(255,255,255,0.06);",
"  --field:#171614; --fieldText:#F1ECE3;",
"  --done:#D8B978;",
"  --sticker:var(--panel); --stickerText:var(--text); --stickerMuted:var(--muted); --line:var(--edgeStrong); --yellow:#D8B978;",
"}",
"[data-mode=day]{",
"  --bg:#EFEBE3; --bgGlow:#F7F4EE;",
"  --panel:#F8F6F1; --panel2:#FFFFFF; --panelHi:#FFFFFF;",
"  --edge:rgba(40,34,26,0.10); --edgeStrong:rgba(40,34,26,0.16);",
"  --text:#1E1B17; --muted:#5E584F; --faint:#756E64;",
"  --gold:#A9843F; --goldLine:rgba(169,132,63,0.85); --goldSoft:rgba(169,132,63,0.35);",
"  --onGold:#1A1712; --logo1:#B08A45; --logo2:#8C6A2F;",
"  --shadow:0 6px 16px rgba(60,50,35,0.13); --shadowSm:0 3px 8px rgba(60,50,35,0.11);",
"  --insetHi:inset 0 1px 0 rgba(255,255,255,0.9);",
"  --field:#FFFFFF; --fieldText:#1E1B17;",
"  --done:#9A7636;",
"}",
"html,body{background:var(--bg,#141312)}",
"button,input,textarea{font-family:inherit}",
".et-root button:not([class]){background:linear-gradient(180deg,var(--panelHi),var(--panel));color:var(--text);border:1px solid var(--edgeStrong);border-radius:12px;padding:7px 13px;font-size:15px;font-weight:700;cursor:pointer;box-shadow:var(--shadowSm)}",
"button:focus-visible{outline:3px solid var(--gold);outline-offset:2px}",
"textarea::placeholder,input::placeholder{color:var(--faint);opacity:1}",
".et-root{background-color:var(--bg)!important;background-image:radial-gradient(120% 60% at 50% 0%, var(--bgGlow) 0%, var(--bg) 70%)!important;color:var(--text)!important;",
"  font-family:'Atkinson Hyperlegible','Lexend',system-ui,sans-serif!important;padding:10px 16px 6px!important;gap:0!important;max-width:460px}",
".et-display{font-family:'Outfit','Atkinson Hyperlegible',system-ui,sans-serif}",

/* Header: hamburger (opens menu), gold letter-spaced logo, sun/moon toggle */
".et-brand{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;height:44px}",
".et-ham{justify-self:start;width:44px;height:44px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;",
"  background:none;border:none;padding:0;cursor:pointer;border-radius:12px}",
".et-ham i{display:block;width:24px;height:3px;border-radius:2px;background:var(--muted)}",
".et-ham.on i{background:var(--gold)}",
".et-logo{justify-self:center;font-family:'Outfit','Atkinson Hyperlegible',sans-serif;font-weight:600;font-size:25px;letter-spacing:0.26em;padding-left:0.26em;",
"  background:" + GOLD_TEXT + ";-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;white-space:nowrap;line-height:1.1}",
"[data-mode=day] .et-logo{background:linear-gradient(180deg,#B08A45 0%,#8C6A2F 100%);-webkit-background-clip:text;background-clip:text}",
".et-mode{justify-self:end;width:40px;height:40px;border-radius:50%;border:1px solid var(--edgeStrong);",
"  background:linear-gradient(180deg,var(--panelHi),var(--panel));box-shadow:var(--shadowSm),var(--insetHi);color:var(--gold);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}",
".et-mode svg{width:21px;height:21px;display:block}",

/* Menu (hamburger) */
".et-menu-back{position:absolute;inset:0;z-index:60;background:rgba(0,0,0,0.45)}",
".et-menu{position:absolute;left:12px;top:58px;z-index:61;min-width:250px;max-width:calc(100% - 24px);padding:10px;border-radius:18px;",
"  background:var(--panel2);border:1px solid var(--edgeStrong);box-shadow:0 14px 34px rgba(0,0,0,0.5);display:flex;flex-direction:column;gap:8px}",
".et-menu button{height:50px;border-radius:13px;border:1px solid var(--edge);background:var(--panel);color:var(--text);font-size:18px;font-weight:700;",
"  display:flex;align-items:center;gap:12px;padding:0 16px;cursor:pointer;text-align:left}",
".et-menu button.on{border-color:var(--goldLine);color:var(--gold)}",
".et-menu .et-menu-ver{font-size:13px;color:var(--faint);text-align:center;padding:2px 0}",

/* Top row: 5 pills */
".et-tools{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:8px}",
".et-tool{height:46px;border-radius:15px;border:1px solid var(--edge);background:linear-gradient(180deg,var(--panelHi),var(--panel));color:var(--text);",
"  box-shadow:var(--shadowSm),var(--insetHi);font-family:'Outfit','Atkinson Hyperlegible',sans-serif;font-size:18px;font-weight:600;cursor:pointer;padding:0 2px;",
"  display:flex;align-items:center;justify-content:center;white-space:nowrap}",
".et-tool.on{border-color:var(--goldLine);color:var(--gold);box-shadow:var(--shadowSm),inset 0 0 0 1px var(--goldSoft)}",
".et-tool.alert{background:" + GOLD_FILL + ";color:var(--onGold);border-color:transparent}",

/* Track row 1-8 inside one charcoal tray */
".et-steps{display:grid;grid-template-columns:repeat(8,1fr);gap:6px;margin-top:12px;padding:7px;border-radius:18px;",
"  background:linear-gradient(180deg,var(--panel),var(--bg));border:1px solid var(--edge);box-shadow:var(--insetHi)}",
".et-step{height:44px;border-radius:12px;border:1px solid var(--edge);background:linear-gradient(180deg,var(--panelHi),var(--panel));color:var(--muted);",
"  font-family:'Outfit','Atkinson Hyperlegible',sans-serif;font-size:19px;font-weight:600;box-shadow:var(--shadowSm);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}",
".et-step.done{color:var(--done);border-color:var(--goldSoft)}",
".et-step.now{background:" + GOLD_FILL + ";color:var(--onGold);border-color:rgba(255,240,205,0.55);font-weight:700;",
"  box-shadow:0 0 0 1px rgba(216,185,120,0.45),0 4px 14px rgba(216,185,120,0.28),inset 0 1px 0 rgba(255,255,255,0.55)}",
".et-trackname{display:flex;justify-content:center;align-items:baseline;gap:8px;margin-top:8px;font-size:15px;font-weight:400;color:var(--muted);letter-spacing:0.02em}",
".et-trackname small{font-size:12px;font-weight:400;color:var(--faint)}",
".et-main{flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden;padding:6px 0 2px;position:relative}",

/* Question row */
".et-qrow{display:grid;grid-template-columns:74px 1fr 74px;align-items:center;gap:6px;min-height:50px}",
".et-back{font-size:17px;color:var(--muted);font-weight:700;background:none;border:none;padding:8px 0;text-align:left;cursor:pointer}",
".et-q{font-family:'Outfit','Atkinson Hyperlegible',sans-serif;font-size:25px;font-weight:700;text-align:center;color:var(--text);line-height:1.12}",
".et-wild{justify-self:end;font-size:16px;font-weight:700;border:1.5px solid var(--goldLine);color:var(--gold);background:transparent;border-radius:999px;",
"  padding:6px 15px;cursor:pointer}",
".et-wildspacer{width:58px}",

/* Picture card */
".et-pic{border:1px solid var(--edgeStrong);border-radius:24px;box-shadow:var(--shadow),var(--insetHi);background:var(--panel);overflow:hidden;position:relative;",
"  width:100%;margin:6px 0 0 0;flex:1 1 auto;min-height:90px;max-height:300px}",
".et-pic img{width:100%;height:100%;object-fit:cover;display:block}",
"[data-mode=night] .et-pic{background:#1B1A18}",
".et-title{margin-top:12px;text-align:center;font-family:'Outfit','Atkinson Hyperlegible',sans-serif;font-size:30px;font-weight:700;line-height:1.12;color:var(--text)}",
".et-desc{margin-top:6px;text-align:center;font-size:19px;line-height:1.38;color:var(--muted)}",
".et-count{margin-top:6px;text-align:center;font-size:15px;color:var(--faint);letter-spacing:0.02em}",
".et-tags{display:flex;gap:7px;flex-wrap:wrap;justify-content:center;margin-top:4px}",
".et-tag{display:flex;align-items:center;gap:7px;font-size:15px;font-weight:700;padding:4px 11px 4px 5px;border-radius:999px;white-space:nowrap;",
"  background:var(--panel);border:1px solid var(--edgeStrong);color:var(--text);cursor:pointer}",
".et-tag b{display:inline-flex;width:24px;height:24px;border-radius:50%;align-items:center;justify-content:center;font-size:14px;background:" + GOLD_FILL + ";color:var(--onGold)}",
".et-place{background:var(--panel);border:1px solid var(--goldSoft);border-radius:12px;padding:5px 12px;text-align:center;",
"  font-size:16px;font-weight:700;color:var(--text);margin-top:4px}",
".et-tabs{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:5px;margin-top:4px}",
".et-tab{height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:700;color:var(--text);",
"  background:linear-gradient(180deg,var(--panelHi),var(--panel));border:1px solid var(--edge);cursor:pointer;padding:0}",
".et-tab.on{background:" + GOLD_FILL + ";color:var(--onGold);border-color:transparent}",
".et-box{flex:1;min-height:0;margin-top:10px;border-radius:20px;background:var(--panel);border:1px solid var(--edgeStrong);box-shadow:var(--shadow),var(--insetHi);",
"  padding:12px 14px;display:flex;flex-direction:column;overflow:hidden;color:var(--text)}",
".et-boxlabel{display:flex;justify-content:space-between;align-items:baseline;font-size:16px;font-weight:700;color:var(--text);margin-bottom:6px}",
".et-boxlabel span{font-weight:400;color:var(--muted)}",
".et-boxtext{flex:1;min-height:0;font-size:16.5px;line-height:1.45;color:var(--text);white-space:pre-wrap;overflow-y:auto;overflow-x:hidden}",
".et-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}",
".et-act{height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:700;background:linear-gradient(180deg,var(--panelHi),var(--panel));",
"  border:1px solid var(--edgeStrong);color:var(--text);box-shadow:var(--shadowSm),var(--insetHi);cursor:pointer;padding:0 4px;white-space:nowrap}",
".et-act.primary{background:" + GOLD_FILL + ";color:var(--onGold);border-color:rgba(255,240,205,0.45)}",
".et-mini{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:9px}",
".et-mini>button,.et-mini-btn{height:38px;border-radius:12px;background:var(--panel);border:1px solid var(--edgeStrong);color:var(--text);font-size:15px;font-weight:700;cursor:pointer;padding:0 2px;white-space:nowrap}",
".et-mini>button.on{background:transparent;border-color:var(--goldLine);color:var(--gold)}",
".et-btn{background:var(--panel);color:var(--text);border:1px solid var(--edgeStrong);border-radius:12px;box-shadow:var(--shadowSm);",
"  padding:7px 12px;font-size:15px;font-weight:700;cursor:pointer;white-space:nowrap}",
".et-btn.on{border-color:var(--goldLine);color:var(--gold)}",
".et-btn.alert{background:" + GOLD_FILL + ";color:var(--onGold)}",
".et-field{background:var(--field);color:var(--fieldText);border:1px solid var(--edgeStrong);border-radius:12px;padding:9px 11px;font-size:16px;outline:none;width:100%;box-sizing:border-box;resize:none}",
".et-root textarea,.et-root input[type=text],.et-root input[type=email],.et-root input[type=url],.et-root input[type=password]{background:var(--field)!important;color:var(--fieldText)!important;border:1px solid var(--edgeStrong)!important;border-radius:12px!important}",
".et-root textarea:focus,.et-root input:focus{border-color:var(--goldLine)!important}",
".et-panel{background:var(--panel);color:var(--text);border:1px solid var(--edgeStrong);border-radius:18px;box-shadow:var(--shadow)}",
".et-text{color:var(--text)}",
".et-muted{color:var(--muted)}",
".et-h{color:var(--text);font-weight:700}",
".et-toast{position:absolute;left:50%;top:150px;transform:translateX(-50%);background:var(--panel2);border:1px solid var(--goldLine);color:var(--text);",
"  padding:8px 16px;border-radius:999px;font-size:15px;font-weight:700;white-space:nowrap;box-shadow:0 8px 20px rgba(0,0,0,0.4);z-index:50;pointer-events:none;max-width:92%;overflow:hidden;text-overflow:ellipsis}",

/* Bottom controls: dark square arrows, round brushed-gold OK with label underneath */
".et-nav{display:grid;grid-template-columns:1fr 1.25fr 1fr;align-items:start;justify-items:center;height:108px;flex-shrink:0;padding:4px 4px 0}",
".et-arrow{width:76px;height:76px;margin-top:4px;border-radius:20px;background:linear-gradient(180deg,var(--panelHi),var(--panel));border:1px solid var(--edge);",
"  box-shadow:var(--shadow),var(--insetHi);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}",
".et-arrow svg{width:32px;height:32px;fill:none;stroke:var(--text);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}",
".et-arrow.off{visibility:hidden}",
".et-okwrap{display:flex;flex-direction:column;align-items:center;gap:3px}",
".et-ok{position:relative;width:84px;height:84px;border-radius:50%;border:none;padding:0;cursor:pointer;",
"  background:conic-gradient(from 210deg,#8C6E3A,#E9D3A0,#A8864B,#F3E2B6,#9C7B42,#E2C68C,#8C6E3A);",
"  box-shadow:0 8px 20px rgba(0,0,0,0.5),0 0 18px rgba(216,185,120,0.18);display:flex;align-items:center;justify-content:center}",
"[data-mode=day] .et-ok{box-shadow:0 8px 18px rgba(80,60,30,0.25),0 0 0 1px rgba(140,106,47,0.25)}",
".et-ok::before{content:'';position:absolute;inset:4px;border-radius:50%;background:#1A1712}",
"[data-mode=day] .et-ok::before{background:#2A251E}",
".et-ok::after{content:'';position:absolute;inset:8px;border-radius:50%;background:" + GOLD_FILL + ";",
"  box-shadow:inset 0 2px 3px rgba(255,255,255,0.55),inset 0 -4px 8px rgba(110,80,30,0.35)}",
".et-ok.violet::after{background:radial-gradient(circle at 50% 36%,#F3E2B6 0%,#DDBF80 50%,#B08A45 100%)}",
".et-ok.green::after{background:radial-gradient(circle at 50% 36%,#D9EBC4 0%,#A9CC86 55%,#7CA85C 100%)}",
".et-ok:active{transform:scale(0.97)}",
".et-oklabel{font-family:'Outfit','Atkinson Hyperlegible',sans-serif;font-size:15px;font-weight:700;letter-spacing:0.14em;padding-left:0.14em;color:var(--text);line-height:1.1;white-space:nowrap}",
".et-oklabel.small{font-size:13px;letter-spacing:0.08em}",
".et-pic-sm{flex:0 1 190px;width:78%;max-width:290px;min-height:80px;margin:0 auto}",
".et-pic-img{width:100%;height:100%;object-fit:cover;display:block}",
".et-done{color:#2F6B2A}",
"[data-mode=night] .et-done{color:#9BD48A}",
".et-mini-btn.on{border-color:var(--goldLine)!important;color:var(--gold)!important}",
"@media (max-height:760px){.et-nav{height:98px}.et-ok{width:76px;height:76px}.et-arrow{width:68px;height:68px}.et-steps{margin-top:8px}.et-step{height:40px}}",
".et-pic-layer{flex:0 1 150px;min-height:64px}",
".et-layerbody{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}",
"/* v6: info button + info panel */",
".et-trackname{align-items:center}",
".et-info-btn{width:30px;height:30px;border-radius:50%;border:1.5px solid var(--goldLine);background:var(--panel);color:var(--gold);",
"  font-family:'Outfit',sans-serif;font-weight:700;font-size:17px;line-height:1;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center}",
".et-info-btn.on{background:var(--gold);color:#1A1712}",
".et-info{position:absolute;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;padding:10px;background:rgba(10,9,8,0.86);cursor:pointer}",
"[data-mode=day] .et-info{background:rgba(239,235,227,0.9)}",
".et-info-card{width:100%;max-width:400px;max-height:100%;display:flex;flex-direction:column;gap:10px;padding:16px;border-radius:22px;",
"  border:1.5px solid var(--goldLine);background:var(--panel);box-shadow:0 14px 34px rgba(0,0,0,0.45);overflow:hidden}",
".et-info-title{font-family:'Outfit',sans-serif;font-weight:600;font-size:24px;text-align:center;color:var(--text);line-height:1.2}",
".et-info-box{border-left:5px solid var(--gold);border-radius:12px;background:var(--panel2);padding:10px 14px;display:flex;flex-direction:column;gap:4px}",
".et-info-box b{color:var(--gold);font-size:18px;font-weight:700}",
".et-info-box span{color:var(--text);font-size:18px;line-height:1.45}",
".et-info-hint{text-align:center;color:var(--muted);font-size:14px}",
"/* v6: level picker */",
".et-level-head{display:flex;flex-direction:column;gap:4px}",
".et-level-title{font-family:'Outfit',sans-serif;font-weight:600;color:var(--text);line-height:1.15}",
".et-level-sub{color:var(--muted)}",
".et-level-card{width:92%;max-width:380px;padding:26px 16px;border-radius:22px;border:1.5px solid var(--goldLine);background:var(--panel2);",
"  box-shadow:var(--shadow);display:flex;flex-direction:column;gap:8px}",
".et-level-name{font-family:'Outfit',sans-serif;font-weight:700;color:var(--text);line-height:1.1}",
".et-level-desc{color:var(--muted);line-height:1.4}",
".et-level-dots{display:flex;gap:8px;justify-content:center}",
".et-level-dots span{padding:6px 14px;border-radius:999px;font-size:16px;font-weight:700;color:var(--muted);border:1px solid transparent}",
".et-level-dots span.on{background:var(--gold);color:#1A1712}",
".et-level-speed{color:var(--text);padding:8px 14px;border-radius:12px;border-left:5px solid var(--gold);background:var(--panel)}",
".et-level-speed b{color:var(--gold)}",
].join("\n");

export const METAL_BG = "var(--bg)";
export const PANEL_BG = "var(--panel)";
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
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="currentColor" /></svg>
    ) : (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4.5" fill="currentColor" />
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" />
        </g>
      </svg>
    )}
  </button>
);

/** Bottom control row: charcoal chevron square, round brushed-gold button, charcoal chevron square, label under the gold button. */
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
    <div className="et-okwrap">
      <button
        type="button"
        className={"et-ok" + (tint === "violet" ? " violet" : tint === "green" ? " green" : "")}
        onClick={onOk}
        aria-label={okLabel}
      />
      <span className={"et-oklabel" + (okLabel.length > 4 ? " small" : "")} aria-hidden="true">
        {okLabel}
      </span>
    </div>
    {rightSlot ? (
      rightSlot
    ) : (
      <button type="button" className={"et-arrow" + (onRight ? "" : " off")} onClick={onRight} aria-label="Next option" tabIndex={onRight ? 0 : -1}>
        <svg viewBox="0 0 24 24"><path d="M9 5 L16 12 L9 19" /></svg>
      </button>
    )}
  </div>
);

/** Top brand row: menu button, gold EIGHT TRACK logo, sun/moon toggle. */
export const HeaderPlate: React.FC<{
  version?: string;
  mode?: Mode;
  onToggleMode?: () => void;
  onMenu?: () => void;
  menuOpen?: boolean;
}> = ({ mode = "night", onToggleMode, onMenu, menuOpen = false }) => (
  <div className="et-brand">
    {onMenu ? (
      <button type="button" className={"et-ham" + (menuOpen ? " on" : "")} onClick={onMenu} aria-label="Menu" aria-expanded={menuOpen} aria-haspopup="menu">
        <i /><i /><i />
      </button>
    ) : (
      <span className="et-ham" aria-hidden="true"><i /><i /><i /></span>
    )}
    <span className="et-logo">EIGHT TRACK</span>
    {onToggleMode && <ModeToggle mode={mode} onToggle={onToggleMode} />}
  </div>
);
