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

const cn = (...tokens) => tokens.filter(Boolean).join(" ");
function Switch({ on, onChange, label, ariaLabel, disabled }) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={ariaLabel}
      aria-checked={on}
      disabled={disabled}
      onClick={() => onChange(!on)}
      className="flex items-center gap-2 text-[12.5px] text-tm"
    >
      <span
        className={cn(
          "relative h-[20px] w-[34px] rounded-full border transition-colors",
          on ? "border-blade bg-blade" : "border-ln3 bg-p0",
        )}
      >
        <span
          className={cn(
            "absolute top-[3px] h-[12px] w-[12px] rounded-[4px] transition-[left]",
            on ? "left-[17px] bg-black" : "left-[3px] bg-td",
          )}
        />
      </span>
      {label}
    </button>
  );
}

export default function RequestTrace({
  values = [
    22, 26, 23, 27, 32, 29, 34, 43, 42, 36, 39, 38, 46, 41, 42, 50, 55, 52, 63,
    64, 60, 67, 61, 60, 65, 70, 76, 73, 83, 78, 80, 86,
  ],
} = {}) {
  const [step, set] = useState(false);
  return (
    <div className="f-request-trace">
      <style>{`
.f-request-trace { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-request-trace * { box-sizing:border-box}
 .f-request-trace :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-request-trace button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-request-trace button:active { scale:.96}

.f-request-trace { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-request-trace * { min-width:0}

.f-request-trace button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-request-trace button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-request-trace :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-request-trace :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-request-trace input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-request-trace .vr,.f-request-trace .vc,.f-request-trace .seg,.f-request-trace .periods { display:flex; align-items:center; gap:9px}

.f-request-trace .vr { justify-content:space-between}

.f-request-trace .vc { flex:1}

.f-request-trace .vb { display:grid; gap:5px}

.f-request-trace .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-request-trace small,.f-request-trace .axis,.f-request-trace .vlabel,.f-request-trace dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-request-trace .vlabel,.f-request-trace dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-request-trace b { font-weight:560; letter-spacing:-.02em}

.f-request-trace .mono,.f-request-trace dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-request-trace .vline { height:1px; background:var(--ln)}

.f-request-trace button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-request-trace .vmain:hover { filter:brightness(1.1)}

.f-request-trace .seg,.f-request-trace .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-request-trace .seg button,.f-request-trace .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-request-trace .seg button:is([aria-selected=true],:hover),.f-request-trace .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-request-trace .up,.f-request-trace .acc { color:var(--acc)}

.f-request-trace .down { color:var(--dn)}

.f-request-trace .spark { width:100%; overflow:visible; display:block}

.f-request-trace .spark polygon { fill:currentColor; opacity:.09}

.f-request-trace .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-request-trace .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-request-trace .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-request-trace .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-request-trace .dot.off { background:var(--td)}

.f-request-trace .dot.pulse { animation:request-trace-motion 2.1s infinite}

.f-request-trace .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-request-trace .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-request-trace .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-request-trace .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-request-trace .vt { width:100%; display:block}

@keyframes request-trace-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-request-trace button[role=switch] { padding:0; background:none; border:none; gap:10px}
.f-request-trace button[role=switch]>span { width:34px; height:20px; background:#303436; position:relative; border-radius:30px}
.f-request-trace button[role=switch]>span span { position:absolute; top:4px; left:4px; width:12px; height:12px; background:#eee; border-radius:4px; transition:left .2s}
.f-request-trace button[aria-checked=true]>span { background:var(--acc)}
.f-request-trace button[aria-checked=true]>span span { background:#080808; left:18px}
 @media(prefers-reduced-motion:reduce) { .f-request-trace,.f-request-trace * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <small>LATENCY · MS</small>
        <Switch on={step} onChange={set} label="Steps" />
      </div>
      <Spark values={values} step={step} h={78} />
      <div className="vr">
        <small>−30 min</small>
        <b>{values.at(-1)} ms</b>
      </div>
    </div>
  );
}
