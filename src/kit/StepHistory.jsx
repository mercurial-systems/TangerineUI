"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

function stepPath(arr, w, h, pad) {
  if (arr.length < 2) return "M0 0";
  const mn = Math.min(...arr),
    mx = Math.max(...arr),
    rg = mx - mn || 1;
  let d = "";
  arr.forEach((v, i) => {
    const x = ((i / (arr.length - 1)) * w).toFixed(1);
    const y = (pad + (1 - (v - mn) / rg) * (h - pad * 2)).toFixed(1);
    d += i === 0 ? "M" + x + " " + y : " H" + x + " V" + y;
  });
  return d;
}
const dPath = (p) => ({
  d: `path('${p}')`,
  transition: "d .5s cubic-bezier(.2,0,0,1)",
  strokeDasharray: 1400,
  strokeDashoffset: 0,
  animation: "drawIn .9s linear both",
});
function StepChart({ pts, stroke, h, view, gridY, style }) {
  const d = useMemo(() => stepPath(pts, 344, view, 6), [pts, view]);
  return (
    <svg
      viewBox={`0 0 344 ${view}`}
      preserveAspectRatio="none"
      style={{ width: "100%", height: h, display: "block", ...style }}
    >
      {gridY.map((y) => (
        <line
          key={y}
          x1="0"
          y1={y}
          x2="344"
          y2={y}
          stroke="#1C1C1C"
          strokeWidth="1"
          strokeDasharray="2 5"
        />
      ))}
      <path
        fill="none"
        stroke={stroke}
        strokeWidth="1.5"
        d={d}
        style={dPath(d)}
      />
    </svg>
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

export default function StepHistory({
  data = [
    22, 26, 23, 27, 32, 29, 34, 43, 42, 36, 39, 38, 46, 41, 42, 50, 55, 52, 63,
    64, 60, 67, 61, 60, 65, 70, 76, 73, 83, 78, 80, 86,
  ],
} = {}) {
  const [i, pick] = useState(0);
  const values =
    i === 0
      ? data
      : data.map((n, j) =>
          Math.round(n * (1 + 0.31 * Math.sin((i + 1) * j * 0.28))),
        );
  return (
    <div className="f-step-history">
      <style>{`
.f-step-history { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-step-history * { box-sizing:border-box}
 .f-step-history :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-step-history button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-step-history button:active { scale:.96}

.f-step-history { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-step-history * { min-width:0}

.f-step-history button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-step-history button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-step-history :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-step-history :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-step-history input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-step-history .vr,.f-step-history .vc,.f-step-history .seg,.f-step-history .periods { display:flex; align-items:center; gap:9px}

.f-step-history .vr { justify-content:space-between}

.f-step-history .vc { flex:1}

.f-step-history .vb { display:grid; gap:5px}

.f-step-history .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-step-history small,.f-step-history .axis,.f-step-history .vlabel,.f-step-history dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-step-history .vlabel,.f-step-history dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-step-history b { font-weight:560; letter-spacing:-.02em}

.f-step-history .mono,.f-step-history dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-step-history .vline { height:1px; background:var(--ln)}

.f-step-history button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-step-history .vmain:hover { filter:brightness(1.1)}

.f-step-history .seg,.f-step-history .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-step-history .seg button,.f-step-history .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-step-history .seg button:is([aria-selected=true],:hover),.f-step-history .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-step-history .up,.f-step-history .acc { color:var(--acc)}

.f-step-history .down { color:var(--dn)}

.f-step-history .spark { width:100%; overflow:visible; display:block}

.f-step-history .spark polygon { fill:currentColor; opacity:.09}

.f-step-history .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-step-history .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-step-history .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-step-history .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-step-history .dot.off { background:var(--td)}

.f-step-history .dot.pulse { animation:step-history-motion 2.1s infinite}

.f-step-history .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-step-history .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-step-history .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-step-history .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-step-history .vt { width:100%; display:block}

@keyframes step-history-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-step-history svg path { animation-name:step-history-motion-draw!important}
@keyframes step-history-motion-draw { from { stroke-dashoffset:1400}
to { stroke-dashoffset:0}
}
 @media(prefers-reduced-motion:reduce) { .f-step-history,.f-step-history * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <small>NET VALUE</small>
        <Tabs
          items={["1D", "1W", "1M"].map((x, j) => [j, x])}
          value={i}
          onChange={pick}
        />
      </div>
      <span className="vnum">$ {(values.at(-1) * 127.42).toFixed(2)}</span>
      <StepChart
        pts={values}
        stroke="#beabff"
        view={78}
        h={72}
        gridY={[6, 38, 68]}
      />
    </div>
  );
}
