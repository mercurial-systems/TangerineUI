"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

const cn = (...tokens) => tokens.filter(Boolean).join(" ");
function Meter({ value, max = 100, className, hot }) {
  const p = Math.max(0, Math.min(1, value / max));
  return (
    <div
      className={cn(
        "relative h-2 overflow-hidden rounded-[1px] bg-[#141413]",
        className,
      )}
    >
      <div
        className={cn(
          "h-full transition-[width] duration-700",
          hot ? "bg-[var(--heat)]" : "bg-[#cfccc3]",
        )}
        style={{ width: `${p * 100}%` }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "repeating-linear-gradient(90deg, transparent 0 9px, #030303 9px 10px)",
        }}
      />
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

export default function CapacityStrip({ used = [76, 43, 94] } = {}) {
  const [i, pick] = useState(0);
  return (
    <div className="f-capacity-strip">
      <style>{`
.f-capacity-strip { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-capacity-strip * { box-sizing:border-box}
 .f-capacity-strip :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-capacity-strip button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-capacity-strip button:active { scale:.96}

.f-capacity-strip { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-capacity-strip * { min-width:0}

.f-capacity-strip button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-capacity-strip button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-capacity-strip :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-capacity-strip :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-capacity-strip input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-capacity-strip .vr,.f-capacity-strip .vc,.f-capacity-strip .seg,.f-capacity-strip .periods { display:flex; align-items:center; gap:9px}

.f-capacity-strip .vr { justify-content:space-between}

.f-capacity-strip .vc { flex:1}

.f-capacity-strip .vb { display:grid; gap:5px}

.f-capacity-strip .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-capacity-strip small,.f-capacity-strip .axis,.f-capacity-strip .vlabel,.f-capacity-strip dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-capacity-strip .vlabel,.f-capacity-strip dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-capacity-strip b { font-weight:560; letter-spacing:-.02em}

.f-capacity-strip .mono,.f-capacity-strip dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-capacity-strip .vline { height:1px; background:var(--ln)}

.f-capacity-strip button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-capacity-strip .vmain:hover { filter:brightness(1.1)}

.f-capacity-strip .seg,.f-capacity-strip .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-capacity-strip .seg button,.f-capacity-strip .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-capacity-strip .seg button:is([aria-selected=true],:hover),.f-capacity-strip .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-capacity-strip .up,.f-capacity-strip .acc { color:var(--acc)}

.f-capacity-strip .down { color:var(--dn)}

.f-capacity-strip .spark { width:100%; overflow:visible; display:block}

.f-capacity-strip .spark polygon { fill:currentColor; opacity:.09}

.f-capacity-strip .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-capacity-strip .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-capacity-strip .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-capacity-strip .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-capacity-strip .dot.off { background:var(--td)}

.f-capacity-strip .dot.pulse { animation:capacity-strip-motion 2.1s infinite}

.f-capacity-strip .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-capacity-strip .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-capacity-strip .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-capacity-strip .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-capacity-strip .vt { width:100%; display:block}

@keyframes capacity-strip-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-capacity-strip .track { position:relative; height:8px; background:var(--p3)}
.f-capacity-strip .track>div { height:100%; background:var(--heat)}
.f-capacity-strip .track>div+div { position:absolute; inset:0; background-color:transparent}
 @media(prefers-reduced-motion:reduce) { .f-capacity-strip,.f-capacity-strip * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <span className="vlabel">Slot usage</span>
        <Tabs
          items={["1D", "1W", "1M"].map((x, j) => [j, x])}
          value={i}
          onChange={pick}
        />
      </div>
      <div className="vr">
        <span className="vnum">{used[i]}%</span>
        <small>{100 - used[i]}% available</small>
      </div>
      <Meter value={used[i]} className="track" hot />
    </div>
  );
}
