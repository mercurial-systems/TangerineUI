"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

// Bridle icons, MIT, (c) 2026 Verity. https://bridle.verity.dev
const BridleIcon = ({
  size = 24,
  color = "currentColor",
  children,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);
const Play = (props) => (
  <BridleIcon {...props}>
    <path d="M7 5.7v12.6a1 1 0 0 0 1.5.85l9.8-6.3a1 1 0 0 0 0-1.7L8.5 4.85A1 1 0 0 0 7 5.7Z" />
  </BridleIcon>
);
const Pause = (props) => (
  <BridleIcon {...props}>
    <path d="M7.5 5h1A1.5 1.5 0 0 1 10 6.5v11A1.5 1.5 0 0 1 8.5 19h-1A1.5 1.5 0 0 1 6 17.5v-11A1.5 1.5 0 0 1 7.5 5ZM15.5 5h1A1.5 1.5 0 0 1 18 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-1a1.5 1.5 0 0 1-1.5-1.5v-11A1.5 1.5 0 0 1 15.5 5Z" />
  </BridleIcon>
);
const Check = (props) => (
  <BridleIcon {...props}>
    <path d="M4.4 12.3l5.3 5.3L19.6 6.7" />
  </BridleIcon>
);
function Identicon({ address, size = 40 }) {
  let h = 2166136261;
  const bits = [];
  for (let r = 0; r < 4; r++)
    for (const ch of address) {
      h ^= ch.charCodeAt(0) + r;
      h = Math.imul(h, 16777619) >>> 0;
      bits.push(h);
    }
  const cells = [];
  for (let y = 0; y < 5; y++)
    for (let x = 0; x < 3; x++) {
      const v = bits[((y * 3 + x) * 7) % bits.length];
      if (v % 5 < 2) continue;
      const o = 0.45 + (v % 7) / 12;
      cells.push(
        <rect
          key={y * 7 + x}
          x={x + 1}
          y={y + 1}
          width="1"
          height="1"
          fill="#fff"
          opacity={o}
        />,
      );
      if (x < 2)
        cells.push(
          <rect
            key={y * 7 + 5 - x}
            x={5 - x}
            y={y + 1}
            width="1"
            height="1"
            fill="#fff"
            opacity={o}
          />,
        );
    }
  return (
    <svg
      className="identicon"
      width={size}
      height={size}
      viewBox="0 0 7 7"
      shapeRendering="crispEdges"
    >
      <rect width="7" height="7" fill="#141414" />
      {cells}
    </svg>
  );
}

const cn = (...tokens) => tokens.filter(Boolean).join(" ");
function Meter({ v, className, color }) {
  return (
    <div className={cn("meter", className)}>
      <i
        style={{
          width: `${Math.max(0, Math.min(1, v)) * 100}%`,
          background: color,
        }}
      />
    </div>
  );
}

export default function AgentActivity({
  agent = "Research agent",
  steps = ["Collect sources", "Compare findings", "Write brief"],
} = {}) {
  const [v, set] = useState(1),
    [paused, pause] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(
      () => set((n) => (n + 1) % (steps.length + 1)),
      2300,
    );
    return () => clearInterval(id);
  }, [steps.length, paused]);
  return (
    <div className="f-agent-activity">
      <style>{`
.f-agent-activity { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-agent-activity * { box-sizing:border-box}
 .f-agent-activity :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-agent-activity button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-agent-activity button:active { scale:.96}

.f-agent-activity { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-agent-activity * { min-width:0}

.f-agent-activity button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-agent-activity button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-agent-activity :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-agent-activity :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-agent-activity input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-agent-activity .vr,.f-agent-activity .vc,.f-agent-activity .seg,.f-agent-activity .periods { display:flex; align-items:center; gap:9px}

.f-agent-activity .vr { justify-content:space-between}

.f-agent-activity .vc { flex:1}

.f-agent-activity .vb { display:grid; gap:5px}

.f-agent-activity .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-agent-activity small,.f-agent-activity .axis,.f-agent-activity .vlabel,.f-agent-activity dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-agent-activity .vlabel,.f-agent-activity dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-agent-activity b { font-weight:560; letter-spacing:-.02em}

.f-agent-activity .mono,.f-agent-activity dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-agent-activity .vline { height:1px; background:var(--ln)}

.f-agent-activity button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-agent-activity .vmain:hover { filter:brightness(1.1)}

.f-agent-activity .seg,.f-agent-activity .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-agent-activity .seg button,.f-agent-activity .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-agent-activity .seg button:is([aria-selected=true],:hover),.f-agent-activity .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-agent-activity .up,.f-agent-activity .acc { color:var(--acc)}

.f-agent-activity .down { color:var(--dn)}

.f-agent-activity .spark { width:100%; overflow:visible; display:block}

.f-agent-activity .spark polygon { fill:currentColor; opacity:.09}

.f-agent-activity .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-agent-activity .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-agent-activity .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-agent-activity .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-agent-activity .dot.off { background:var(--td)}

.f-agent-activity .dot.pulse { animation:agent-activity-motion 2.1s infinite}

.f-agent-activity .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-agent-activity .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-agent-activity .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-agent-activity .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-agent-activity .vt { width:100%; display:block}

@keyframes agent-activity-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-agent-activity .identicon rect:not(:first-child) { fill:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-agent-activity,.f-agent-activity * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <div className="vc">
          <Identicon address={agent || "A"} size={32} />
          <b>{agent}</b>
        </div>
        <button
          aria-label={paused ? "Resume" : "Pause"}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play size={13} /> : <Pause size={13} />}
        </button>
      </div>
      <Meter v={v / Math.max(steps.length, 1)} />
      {steps.map((x, i) => (
        <div className="vr" key={i}>
          <span>{x}</span>
          {i < v ? (
            <Check size={14} className="up" />
          ) : (
            <small>
              {i === v ? (paused ? "PAUSED" : "RUNNING") : "QUEUED"}
            </small>
          )}
        </div>
      ))}
    </div>
  );
}
