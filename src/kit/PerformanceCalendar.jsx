"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

const NEG = [242, 90, 108],
  POS = [63, 207, 147],
  MID = [30, 32, 36];
const mix = (a, b, t) => a.map((x, i) => Math.round(x + (b[i] - x) * t));
function heatRgb(v, span = 0.08) {
  if (!Number.isFinite(v)) return MID;
  const t = Math.max(-1, Math.min(1, v / span));
  const k = Math.pow(Math.abs(t), 0.85) * 0.72;
  return mix(MID, t < 0 ? NEG : POS, k);
}
const heat = (v, span = 0.08) => `rgb(${heatRgb(v, span).join(",")})`;
const LEGEND = [-0.08, -0.05, -0.02, 0, 0.02, 0.05, 0.08];
const LO = [26, 27, 30],
  HI = [227, 197, 143];
const seqRgb = (t) =>
  !Number.isFinite(t)
    ? LO
    : mix(LO, HI, Math.pow(Math.max(0, Math.min(1, t)), 0.9));
const seq = (t) => `rgb(${seqRgb(t).join(",")})`;

function HeatLegend({ className, label = "1y change" }) {
  return (
    <div className={className}>
      <div className="legendLabel mb-1">{label}</div>
      <div className="flex">
        {LEGEND.map((v) => (
          <div key={v} className="w-[30px]">
            <div className="h-[6px]" style={{ background: heat(v) }} />
            <div className="num mt-1 text-center text-[9px] text-td">
              {v > 0 ? "+" : ""}
              {Math.round(v * 100)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Tabs({ items, value, onChange }) {
  return (
    <div className="seg" role="tablist">
      {items.map(([k, l]) => (
        <button
          key={k}
          role="tab"
          aria-selected={value === k}
          className={value === k ? "on" : ""}
          onClick={() => onChange(k)}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export default function PerformanceCalendar({
  data = [
    0.01, 0.04, 0.062, -0.05, 0.02, -0.023, 0.007, 0.07, 0.04, -0.07, -0.03,
    0.01, 0.02, 0.07, -0.05, -0.06, 0.042, 0.025, -0.023, 0.01, 0.06, 0.04,
    0.08, 0.023, -0.04, 0.06, 0.07, -0.01,
  ],
} = {}) {
  const [i, pick] = useState(0);
  const [year, change] = useState(0);
  const scores = data.map((v, j) => (year ? v * Math.cos(j) : v));
  return (
    <div className="f-performance-calendar">
      <style>{`
.f-performance-calendar { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-performance-calendar * { box-sizing:border-box}
 .f-performance-calendar :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-performance-calendar button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-performance-calendar button:active { scale:.96}

.f-performance-calendar { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-performance-calendar * { min-width:0}

.f-performance-calendar button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-performance-calendar button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-performance-calendar :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-performance-calendar :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-performance-calendar input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-performance-calendar .vr,.f-performance-calendar .vc,.f-performance-calendar .seg,.f-performance-calendar .periods { display:flex; align-items:center; gap:9px}

.f-performance-calendar .vr { justify-content:space-between}

.f-performance-calendar .vc { flex:1}

.f-performance-calendar .vb { display:grid; gap:5px}

.f-performance-calendar .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-performance-calendar small,.f-performance-calendar .axis,.f-performance-calendar .vlabel,.f-performance-calendar dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-performance-calendar .vlabel,.f-performance-calendar dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-performance-calendar b { font-weight:560; letter-spacing:-.02em}

.f-performance-calendar .mono,.f-performance-calendar dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-performance-calendar .vline { height:1px; background:var(--ln)}

.f-performance-calendar button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-performance-calendar .vmain:hover { filter:brightness(1.1)}

.f-performance-calendar .seg,.f-performance-calendar .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-performance-calendar .seg button,.f-performance-calendar .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-performance-calendar .seg button:is([aria-selected=true],:hover),.f-performance-calendar .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-performance-calendar .up,.f-performance-calendar .acc { color:var(--acc)}

.f-performance-calendar .down { color:var(--dn)}

.f-performance-calendar .spark { width:100%; overflow:visible; display:block}

.f-performance-calendar .spark polygon { fill:currentColor; opacity:.09}

.f-performance-calendar .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-performance-calendar .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-performance-calendar .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-performance-calendar .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-performance-calendar .dot.off { background:var(--td)}

.f-performance-calendar .dot.pulse { animation:performance-calendar-motion 2.1s infinite}

.f-performance-calendar .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-performance-calendar .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-performance-calendar .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-performance-calendar .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-performance-calendar .vt { width:100%; display:block}

@keyframes performance-calendar-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-performance-calendar { width:min(92%,490px); padding:20px; gap:14px}
.f-performance-calendar .tileset { display:grid; grid-template-columns:repeat(7,1fr); gap:4px}
.f-performance-calendar .tileset button { height:21px; padding:0; border-radius:3px; border:none}
.f-performance-calendar .tileset button:is(:hover,[aria-pressed=true]) { outline:1px solid white; outline-offset:1px}
.f-performance-calendar .flex { display:flex}
.f-performance-calendar .flex>div { flex:1; text-align:center; font:10px var(--font-mono); color:var(--td)}
.f-performance-calendar .flex>div>:first-child { height:5px; margin-bottom:6px}
.f-performance-calendar .legendLabel { font-size:11px; color:var(--td); margin-bottom:6px}
 @media(prefers-reduced-motion:reduce) { .f-performance-calendar,.f-performance-calendar * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <b>February</b>
        <Tabs
          items={[
            [0, "2026"],
            [1, "2027"],
          ]}
          value={year}
          onChange={change}
        />
      </div>
      <div className="tileset">
        {scores.map((v, j) => (
          <button
            key={j}
            aria-label={"Day " + (j + 1) + ", " + (v * 100).toFixed(1) + "%"}
            style={{ background: heat(v) }}
            aria-pressed={i === j}
            onClick={() => pick(j)}
          />
        ))}
      </div>
      <div className="vr">
        <small>DAY {i + 1}</small>
        <b>{(scores[i] * 100).toFixed(2)}% return</b>
      </div>
      <HeatLegend label="Daily change" />
    </div>
  );
}
