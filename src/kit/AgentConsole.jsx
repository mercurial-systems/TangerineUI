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
const Pause = (props) => (
  <BridleIcon {...props}>
    <path d="M7.5 5h1A1.5 1.5 0 0 1 10 6.5v11A1.5 1.5 0 0 1 8.5 19h-1A1.5 1.5 0 0 1 6 17.5v-11A1.5 1.5 0 0 1 7.5 5ZM15.5 5h1A1.5 1.5 0 0 1 18 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-1a1.5 1.5 0 0 1-1.5-1.5v-11A1.5 1.5 0 0 1 15.5 5Z" />
  </BridleIcon>
);
const Play = (props) => (
  <BridleIcon {...props}>
    <path d="M7 5.7v12.6a1 1 0 0 0 1.5.85l9.8-6.3a1 1 0 0 0 0-1.7L8.5 4.85A1 1 0 0 0 7 5.7Z" />
  </BridleIcon>
);
const ArrowUpRight = (props) => (
  <BridleIcon {...props}>
    <path d="M6 18 17.5 6.5M9 6h9v9" />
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

function Sparkline({ data, h = 32, tone, fill = true }) {
  const xs = data.filter((x) => Number.isFinite(x));
  if (xs.length < 2)
    return <div className="spark empty" style={{ height: h }} />;
  const min = Math.min(...xs),
    max = Math.max(...xs),
    span = max - min || 1,
    W = 100;
  const pts = xs.map(
    (v, i) =>
      `${((i / (xs.length - 1)) * W).toFixed(2)},${(h - 2 - ((v - min) / span) * (h - 4)).toFixed(2)}`,
  );
  const c = tone ?? (xs[xs.length - 1] >= xs[0] ? "up" : "down");
  return (
    <svg
      className={`spark ${c}`}
      viewBox={`0 0 ${W} ${h}`}
      preserveAspectRatio="none"
      style={{ height: h }}
      aria-hidden="true"
    >
      {fill && <polygon points={`0,${h} ${pts.join(" ")} ${W},${h}`} />}
      <polyline points={pts.join(" ")} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function LiveDot({ on = true, label }) {
  return (
    <span className="livedot" title={label ?? (on ? "live" : "offline")}>
      <span className={`dot ${on ? "pulse" : "off"}`} />
      {label && <span className="l">{label}</span>}
    </span>
  );
}

export default function AgentConsole({
  name = "Iris",
  task = "Watching the markets",
  data = [
    22, 26, 23, 27, 32, 29, 34, 43, 42, 36, 39, 38, 46, 41, 42, 50, 55, 52, 63,
    64, 60, 67, 61, 60, 65, 70, 76, 73, 83, 78, 80, 86,
  ],
  onChange,
} = {}) {
  const [active, set] = useState(true);
  const [details, show] = useState(false);
  return (
    <div className="f-agent-console">
      <style>{`
.f-agent-console { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-agent-console * { box-sizing:border-box}
 .f-agent-console :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-agent-console button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-agent-console button:active { scale:.96}

.f-agent-console { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-agent-console * { min-width:0}

.f-agent-console button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-agent-console button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-agent-console :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-agent-console :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-agent-console input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-agent-console .vr,.f-agent-console .vc,.f-agent-console .seg,.f-agent-console .periods { display:flex; align-items:center; gap:9px}

.f-agent-console .vr { justify-content:space-between}

.f-agent-console .vc { flex:1}

.f-agent-console .vb { display:grid; gap:5px}

.f-agent-console .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-agent-console small,.f-agent-console .axis,.f-agent-console .vlabel,.f-agent-console dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-agent-console .vlabel,.f-agent-console dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-agent-console b { font-weight:560; letter-spacing:-.02em}

.f-agent-console .mono,.f-agent-console dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-agent-console .vline { height:1px; background:var(--ln)}

.f-agent-console button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-agent-console .vmain:hover { filter:brightness(1.1)}

.f-agent-console .seg,.f-agent-console .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-agent-console .seg button,.f-agent-console .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-agent-console .seg button:is([aria-selected=true],:hover),.f-agent-console .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-agent-console .up,.f-agent-console .acc { color:var(--acc)}

.f-agent-console .down { color:var(--dn)}

.f-agent-console .spark { width:100%; overflow:visible; display:block}

.f-agent-console .spark polygon { fill:currentColor; opacity:.09}

.f-agent-console .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-agent-console .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-agent-console .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-agent-console .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-agent-console .dot.off { background:var(--td)}

.f-agent-console .dot.pulse { animation:agent-console-motion 2.1s infinite}

.f-agent-console .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-agent-console .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-agent-console .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-agent-console .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-agent-console .vt { width:100%; display:block}

@keyframes agent-console-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-agent-console { background:radial-gradient(ellipse at 100% 0%,#14312b,transparent 58%),#090c0c; gap:12px}
.f-agent-console .identicon rect:not(:first-child) { fill:#ff9362}
.f-agent-console b { font-size:16px}
 @media(prefers-reduced-motion:reduce) { .f-agent-console,.f-agent-console * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <div className="vc">
          <Identicon address={name || "iris"} size={38} />
          <div className="vb">
            <b>{name}</b>
            <small>agent / 01</small>
          </div>
        </div>
        <LiveDot on={active} label={active ? "Running" : "Paused"} />
      </div>
      <span>{details ? data.length + " events recorded" : task}</span>
      <div className="vr">
        <div className="vb">
          <small>Net change</small>
          <span className="vnum up">+{data.at(-1) - data[0]}</span>
        </div>
        <div style={{ width: "51%" }}>
          <Sparkline data={data} h={42} />
        </div>
      </div>
      <div className="vline" />
      <div className="vr">
        <button
          onClick={() => {
            set(!active);
            onChange?.(!active);
          }}
        >
          {active ? <Pause size={14} /> : <Play size={14} />}
          {active ? "Pause" : "Resume"}
        </button>
        <button onClick={() => show(!details)}>
          {details ? "Overview" : "Activity"}
          <ArrowUpRight size={14} />
        </button>
      </div>
    </div>
  );
}
