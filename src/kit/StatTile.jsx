"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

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

export default function StatTile({
  label = "Visitors",
  value = "24,820",
  change = "+18%",
  history = [
    22, 26, 23, 27, 32, 29, 34, 43, 42, 36, 39, 38, 46, 41, 42, 50, 55, 52, 63,
    64, 60, 67, 61, 60, 65, 70, 76, 73, 83, 78, 80, 86,
  ],
} = {}) {
  return (
    <div className="f-stat-tile">
      <style>{`
.f-stat-tile { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-stat-tile * { box-sizing:border-box}
 .f-stat-tile :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-stat-tile button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-stat-tile button:active { scale:.96}

.f-stat-tile { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-stat-tile * { min-width:0}

.f-stat-tile button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-stat-tile button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-stat-tile :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-stat-tile :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-stat-tile input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-stat-tile .vr,.f-stat-tile .vc,.f-stat-tile .seg,.f-stat-tile .periods { display:flex; align-items:center; gap:9px}

.f-stat-tile .vr { justify-content:space-between}

.f-stat-tile .vc { flex:1}

.f-stat-tile .vb { display:grid; gap:5px}

.f-stat-tile .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-stat-tile small,.f-stat-tile .axis,.f-stat-tile .vlabel,.f-stat-tile dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-stat-tile .vlabel,.f-stat-tile dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-stat-tile b { font-weight:560; letter-spacing:-.02em}

.f-stat-tile .mono,.f-stat-tile dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-stat-tile .vline { height:1px; background:var(--ln)}

.f-stat-tile button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-stat-tile .vmain:hover { filter:brightness(1.1)}

.f-stat-tile .seg,.f-stat-tile .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-stat-tile .seg button,.f-stat-tile .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-stat-tile .seg button:is([aria-selected=true],:hover),.f-stat-tile .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-stat-tile .up,.f-stat-tile .acc { color:var(--acc)}

.f-stat-tile .down { color:var(--dn)}

.f-stat-tile .spark { width:100%; overflow:visible; display:block}

.f-stat-tile .spark polygon { fill:currentColor; opacity:.09}

.f-stat-tile .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-stat-tile .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-stat-tile .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-stat-tile .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-stat-tile .dot.off { background:var(--td)}

.f-stat-tile .dot.pulse { animation:stat-tile-motion 2.1s infinite}

.f-stat-tile .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-stat-tile .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-stat-tile .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-stat-tile .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-stat-tile .vt { width:100%; display:block}

@keyframes stat-tile-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

 @media(prefers-reduced-motion:reduce) { .f-stat-tile,.f-stat-tile * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <small>{label}</small>
        <span className={"vtag " + (change.startsWith("-") ? "down" : "up")}>
          {change}
        </span>
      </div>
      <b className="vnum">{value}</b>
      <Sparkline data={history} h={55} />
    </div>
  );
}
