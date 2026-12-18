"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

const fmt = (v, dp = 2, opts = {}) =>
  typeof v === "number" && Number.isFinite(v)
    ? v.toLocaleString("en-US", {
        minimumFractionDigits: Math.min(dp, opts.maximumFractionDigits ?? dp),
        maximumFractionDigits: dp,
        ...opts,
      })
    : "—";
const reduced = () =>
  typeof matchMedia === "function" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;
function useCountUp(target, ms = 700) {
  const [v, setV] = useState(typeof target === "number" ? target : null);
  const from = useRef(v);
  useEffect(() => {
    if (typeof target !== "number" || !Number.isFinite(target)) {
      setV(null);
      from.current = null;
      return;
    }
    const a = from.current ?? 0;
    if (reduced() || a === target) {
      setV(target);
      from.current = target;
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms),
        e = 1 - Math.pow(1 - k, 3);
      const x = a + (target - a) * e;
      setV(x);
      from.current = x;
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

function Gauge({ value, label, sub, size = 120, tone = "acc" }) {
  const v =
    typeof value === "number" && Number.isFinite(value)
      ? Math.max(0, Math.min(1, value))
      : 0;
  const shown = useCountUp(v, 900) ?? 0;
  const r = 44,
    len = Math.PI * r;
  return (
    <div className="gauge" style={{ width: size }}>
      <svg viewBox="0 0 100 56" aria-hidden="true">
        <path d="M6 50 A44 44 0 0 1 94 50" className="g-track" />
        <path
          d="M6 50 A44 44 0 0 1 94 50"
          className={`g-val ${tone}`}
          strokeDasharray={`${len * shown} ${len}`}
        />
      </svg>
      <div className="g-v">
        {typeof value === "number" ? `${fmt(shown * 100, 0)}%` : "—"}
      </div>
      {label && <div className="g-l">{label}</div>}
      {sub && <div className="g-s">{sub}</div>}
    </div>
  );
}

export default function InferenceBudget({ limit = 5000, initial = 3200 } = {}) {
  const [v, set] = useState(initial);
  return (
    <div className="f-inference-budget">
      <style>{`
.f-inference-budget { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-inference-budget * { box-sizing:border-box}
 .f-inference-budget :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-inference-budget button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-inference-budget button:active { scale:.96}

.f-inference-budget { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-inference-budget * { min-width:0}

.f-inference-budget button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-inference-budget button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-inference-budget :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-inference-budget :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-inference-budget input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-inference-budget .vr,.f-inference-budget .vc,.f-inference-budget .seg,.f-inference-budget .periods { display:flex; align-items:center; gap:9px}

.f-inference-budget .vr { justify-content:space-between}

.f-inference-budget .vc { flex:1}

.f-inference-budget .vb { display:grid; gap:5px}

.f-inference-budget .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-inference-budget small,.f-inference-budget .axis,.f-inference-budget .vlabel,.f-inference-budget dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-inference-budget .vlabel,.f-inference-budget dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-inference-budget b { font-weight:560; letter-spacing:-.02em}

.f-inference-budget .mono,.f-inference-budget dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-inference-budget .vline { height:1px; background:var(--ln)}

.f-inference-budget button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-inference-budget .vmain:hover { filter:brightness(1.1)}

.f-inference-budget .seg,.f-inference-budget .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-inference-budget .seg button,.f-inference-budget .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-inference-budget .seg button:is([aria-selected=true],:hover),.f-inference-budget .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-inference-budget .up,.f-inference-budget .acc { color:var(--acc)}

.f-inference-budget .down { color:var(--dn)}

.f-inference-budget .spark { width:100%; overflow:visible; display:block}

.f-inference-budget .spark polygon { fill:currentColor; opacity:.09}

.f-inference-budget .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-inference-budget .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-inference-budget .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-inference-budget .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-inference-budget .dot.off { background:var(--td)}

.f-inference-budget .dot.pulse { animation:inference-budget-motion 2.1s infinite}

.f-inference-budget .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-inference-budget .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-inference-budget .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-inference-budget .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-inference-budget .vt { width:100%; display:block}

@keyframes inference-budget-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-inference-budget .gauge { position:relative}
.f-inference-budget .gauge svg { width:100%; fill:none; stroke-width:7; stroke-linecap:round}
.f-inference-budget .g-track { stroke:#202322}
.f-inference-budget .g-val { stroke:var(--acc)}
.f-inference-budget .g-v { position:absolute; bottom:4px; left:0; right:0; text-align:center; font-size:20px}
 @media(prefers-reduced-motion:reduce) { .f-inference-budget,.f-inference-budget * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <div className="vb">
          <small>MAX OUTPUT</small>
          <b className="vnum">{v.toLocaleString()}</b>
          <small>of {limit} tokens</small>
        </div>
        <Gauge value={v / limit} size={110} />
      </div>
      <input
        type="range"
        aria-label="Output tokens"
        min="0"
        max={limit}
        value={v}
        onChange={(e) => set(+e.target.value)}
      />
    </div>
  );
}
