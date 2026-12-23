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

function LiveDot({ on = true, label }) {
  return (
    <span className="livedot" title={label ?? (on ? "live" : "offline")}>
      <span className={`dot ${on ? "pulse" : "off"}`} />
      {label && <span className="l">{label}</span>}
    </span>
  );
}

export default function RunTimeline({
  steps = [
    "Index sources",
    "Extract claims",
    "Compare citations",
    "Compose brief",
  ],
  name = "Iris",
  onChange,
} = {}) {
  const [i, pick] = useState(0);
  return (
    <div className="f-run-timeline">
      <style>{`
.f-run-timeline { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-run-timeline * { box-sizing:border-box}
 .f-run-timeline :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-run-timeline button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-run-timeline button:active { scale:.96}

.f-run-timeline { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-run-timeline * { min-width:0}

.f-run-timeline button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-run-timeline button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-run-timeline :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-run-timeline :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-run-timeline input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-run-timeline .vr,.f-run-timeline .vc,.f-run-timeline .seg,.f-run-timeline .periods { display:flex; align-items:center; gap:9px}

.f-run-timeline .vr { justify-content:space-between}

.f-run-timeline .vc { flex:1}

.f-run-timeline .vb { display:grid; gap:5px}

.f-run-timeline .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-run-timeline small,.f-run-timeline .axis,.f-run-timeline .vlabel,.f-run-timeline dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-run-timeline .vlabel,.f-run-timeline dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-run-timeline b { font-weight:560; letter-spacing:-.02em}

.f-run-timeline .mono,.f-run-timeline dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-run-timeline .vline { height:1px; background:var(--ln)}

.f-run-timeline button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-run-timeline .vmain:hover { filter:brightness(1.1)}

.f-run-timeline .seg,.f-run-timeline .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-run-timeline .seg button,.f-run-timeline .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-run-timeline .seg button:is([aria-selected=true],:hover),.f-run-timeline .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-run-timeline .up,.f-run-timeline .acc { color:var(--acc)}

.f-run-timeline .down { color:var(--dn)}

.f-run-timeline .spark { width:100%; overflow:visible; display:block}

.f-run-timeline .spark polygon { fill:currentColor; opacity:.09}

.f-run-timeline .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-run-timeline .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-run-timeline .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-run-timeline .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-run-timeline .dot.off { background:var(--td)}

.f-run-timeline .dot.pulse { animation:run-timeline-motion 2.1s infinite}

.f-run-timeline .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-run-timeline .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-run-timeline .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-run-timeline .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-run-timeline .vt { width:100%; display:block}

@keyframes run-timeline-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-run-timeline { width:min(92%,490px); padding:20px; gap:14px}
.f-run-timeline .identicon rect:not(:first-child) { fill:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-run-timeline,.f-run-timeline * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <div className="vc">
          <Identicon address={name} size={32} />
          <b>{name}</b>
        </div>
        <LiveDot label={i === steps.length ? "Complete" : "In review"} />
      </div>
      <Meter v={i / steps.length} />
      {steps.map((x, j) => (
        <div className="vr" key={x}>
          <span>{x}</span>
          {j < i ? (
            <Check className="up" size={15} />
          ) : (
            <small>{j === i ? "CURRENT" : "QUEUED"}</small>
          )}
        </div>
      ))}
      <button
        onClick={() => {
          const next = (i + 1) % (steps.length + 1);
          pick(next);
          onChange?.(next);
        }}
      >
        {i === steps.length ? "Reset" : "Approve step"}
      </button>
    </div>
  );
}
