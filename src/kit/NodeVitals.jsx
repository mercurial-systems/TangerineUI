"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

function Gauge({ pct, label, sub, warn = 80, bad = 90 }) {
  const p = pct == null ? 0 : Math.min(100, Math.max(0, pct));
  const color =
    pct == null
      ? "var(--fg-3)"
      : p >= bad
        ? "var(--nogo)"
        : p >= warn
          ? "var(--caution)"
          : "var(--ice)";
  const a = Math.PI * (1 - p / 100);
  const x = 32 + 26 * Math.cos(a),
    y = 34 - 26 * Math.sin(a);
  return (
    <div className="gauge">
      <svg viewBox="0 0 64 40">
        <path
          d="M6,34 A26,26 0 0 1 58,34"
          fill="none"
          stroke="var(--ink-4)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {p > 0 && (
          <path
            d={`M6,34 A26,26 0 0 1 ${x.toFixed(2)},${y.toFixed(2)}`}
            fill="none"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
          />
        )}
      </svg>
      <div className="readout">
        <div className="v" style={{ color }}>
          {pct == null ? "—" : `${pct.toFixed(pct >= 10 ? 0 : 1)}%`}
        </div>
        <div className="l">{label}</div>
        {sub != null && <div className="s">{sub}</div>}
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

export default function NodeVitals({
  loads = [
    [33, 84, 57],
    [72, 42, 94],
  ],
} = {}) {
  const [i, pick] = useState(0);
  return (
    <div className="f-node-vitals">
      <style>{`
.f-node-vitals { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-node-vitals * { box-sizing:border-box}
 .f-node-vitals :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-node-vitals button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-node-vitals button:active { scale:.96}

.f-node-vitals { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-node-vitals * { min-width:0}

.f-node-vitals button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-node-vitals button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-node-vitals :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-node-vitals :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-node-vitals input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-node-vitals .vr,.f-node-vitals .vc,.f-node-vitals .seg,.f-node-vitals .periods { display:flex; align-items:center; gap:9px}

.f-node-vitals .vr { justify-content:space-between}

.f-node-vitals .vc { flex:1}

.f-node-vitals .vb { display:grid; gap:5px}

.f-node-vitals .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-node-vitals small,.f-node-vitals .axis,.f-node-vitals .vlabel,.f-node-vitals dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-node-vitals .vlabel,.f-node-vitals dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-node-vitals b { font-weight:560; letter-spacing:-.02em}

.f-node-vitals .mono,.f-node-vitals dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-node-vitals .vline { height:1px; background:var(--ln)}

.f-node-vitals button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-node-vitals .vmain:hover { filter:brightness(1.1)}

.f-node-vitals .seg,.f-node-vitals .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-node-vitals .seg button,.f-node-vitals .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-node-vitals .seg button:is([aria-selected=true],:hover),.f-node-vitals .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-node-vitals .up,.f-node-vitals .acc { color:var(--acc)}

.f-node-vitals .down { color:var(--dn)}

.f-node-vitals .spark { width:100%; overflow:visible; display:block}

.f-node-vitals .spark polygon { fill:currentColor; opacity:.09}

.f-node-vitals .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-node-vitals .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-node-vitals .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-node-vitals .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-node-vitals .dot.off { background:var(--td)}

.f-node-vitals .dot.pulse { animation:node-vitals-motion 2.1s infinite}

.f-node-vitals .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-node-vitals .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-node-vitals .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-node-vitals .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-node-vitals .vt { width:100%; display:block}

@keyframes node-vitals-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-node-vitals .gauge { text-align:center; position:relative; flex:1}
.f-node-vitals .gauge svg { display:block; width:100%}
.f-node-vitals .readout { margin-top:-34%; padding-bottom:5px}
.f-node-vitals .readout .v { font:500 clamp(14px,1.6vw,21px) var(--font-mono)}
.f-node-vitals .readout .l { font:11px var(--font-mono); color:var(--td); margin-top:6px}
 @media(prefers-reduced-motion:reduce) { .f-node-vitals,.f-node-vitals * { animation:none!important; transition:none!important}
}

`}</style>
      <Tabs
        items={[
          [0, "Primary"],
          [1, "Replica"],
        ]}
        value={i}
        onChange={pick}
      />
      <div className="vr">
        {["CPU", "Memory", "Disk"].map((label, j) => (
          <Gauge key={label} label={label} pct={loads[i][j]} />
        ))}
      </div>
    </div>
  );
}
