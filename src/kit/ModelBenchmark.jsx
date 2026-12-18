"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

function Spark({ values, color = "var(--ice)", h = 32, fill = true, step }) {
  const vs = values.filter((v) => Number.isFinite(v));
  if (vs.length < 2) return <svg className="spark" style={{ height: h }} />;
  const w = 240;
  const min = Math.min(...vs),
    max = Math.max(...vs);
  const span = max - min || 1;
  const pts = vs.map((v, i) => [
    (i / (vs.length - 1)) * w,
    h - 2 - ((v - min) / span) * (h - 5),
  ]);
  const d = linePath(pts, step);
  const [lx, ly] = pts[pts.length - 1];
  return (
    <svg
      className="spark"
      style={{ height: h }}
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
    >
      {fill && (
        <path d={`${d} L${w},${h} L0,${h} Z`} fill={color} fillOpacity={0.07} />
      )}
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
      />
      <circle
        cx={lx}
        cy={ly}
        r="2"
        fill={color}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
function linePath(pts, step) {
  if (!step)
    return pts
      .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`)
      .join(" ");
  return pts
    .map(([x, y], i) =>
      i
        ? `H${x.toFixed(1)} V${y.toFixed(1)}`
        : `M${x.toFixed(1)},${y.toFixed(1)}`,
    )
    .join(" ");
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

export default function ModelBenchmark({
  models = ["Small", "Medium", "Large"],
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
    <div className="f-model-benchmark">
      <style>{`
.f-model-benchmark { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-model-benchmark * { box-sizing:border-box}
 .f-model-benchmark :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-model-benchmark button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-model-benchmark button:active { scale:.96}

.f-model-benchmark { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-model-benchmark * { min-width:0}

.f-model-benchmark button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-model-benchmark button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-model-benchmark :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-model-benchmark :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-model-benchmark input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-model-benchmark .vr,.f-model-benchmark .vc,.f-model-benchmark .seg,.f-model-benchmark .periods { display:flex; align-items:center; gap:9px}

.f-model-benchmark .vr { justify-content:space-between}

.f-model-benchmark .vc { flex:1}

.f-model-benchmark .vb { display:grid; gap:5px}

.f-model-benchmark .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-model-benchmark small,.f-model-benchmark .axis,.f-model-benchmark .vlabel,.f-model-benchmark dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-model-benchmark .vlabel,.f-model-benchmark dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-model-benchmark b { font-weight:560; letter-spacing:-.02em}

.f-model-benchmark .mono,.f-model-benchmark dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-model-benchmark .vline { height:1px; background:var(--ln)}

.f-model-benchmark button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-model-benchmark .vmain:hover { filter:brightness(1.1)}

.f-model-benchmark .seg,.f-model-benchmark .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-model-benchmark .seg button,.f-model-benchmark .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-model-benchmark .seg button:is([aria-selected=true],:hover),.f-model-benchmark .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-model-benchmark .up,.f-model-benchmark .acc { color:var(--acc)}

.f-model-benchmark .down { color:var(--dn)}

.f-model-benchmark .spark { width:100%; overflow:visible; display:block}

.f-model-benchmark .spark polygon { fill:currentColor; opacity:.09}

.f-model-benchmark .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-model-benchmark .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-model-benchmark .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-model-benchmark .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-model-benchmark .dot.off { background:var(--td)}

.f-model-benchmark .dot.pulse { animation:model-benchmark-motion 2.1s infinite}

.f-model-benchmark .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-model-benchmark .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-model-benchmark .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-model-benchmark .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-model-benchmark .vt { width:100%; display:block}

@keyframes model-benchmark-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

 @media(prefers-reduced-motion:reduce) { .f-model-benchmark,.f-model-benchmark * { animation:none!important; transition:none!important}
}

`}</style>
      <Tabs items={models.map((x, j) => [j, x])} value={i} onChange={pick} />
      <div className="vr">
        <b className="vnum">{(values.at(-1) / (i + 1)) | 0} t/s</b>
        <small>THROUGHPUT</small>
      </div>
      <Spark values={values} h={70} color="#eac190" />
    </div>
  );
}
