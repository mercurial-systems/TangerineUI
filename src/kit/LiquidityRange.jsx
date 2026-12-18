"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

const MAX_SPAN = 69;
function fitRange(l, u, active, keep = "both") {
  const minLower = active - MAX_SPAN;
  if (u < l) [l, u] = [u, l];
  if (u - l > MAX_SPAN) {
    if (keep === "lower") u = l + MAX_SPAN;
    else if (keep === "upper") l = u - MAX_SPAN;
    else {
      const c = Math.round((l + u) / 2);
      l = c - 34;
      u = c + 35;
    }
  }
  if (l < minLower) {
    const w = u - l;
    l = minLower;
    if (keep !== "lower") u = Math.max(u, l);
    else u = l + w;
  }
  return { lower: l, upper: Math.min(u, l + MAX_SPAN) };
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

export default function LiquidityRange({ price = 184.12 } = {}) {
  const [i, pick] = useState(0);
  const [width, set] = useState(21);
  const { lower, upper } = fitRange(-width, width, 0);
  return (
    <div className="f-liquidity-range">
      <style>{`
.f-liquidity-range { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-liquidity-range * { box-sizing:border-box}
 .f-liquidity-range :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-liquidity-range button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-liquidity-range button:active { scale:.96}

.f-liquidity-range { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-liquidity-range * { min-width:0}

.f-liquidity-range button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-liquidity-range button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-liquidity-range :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-liquidity-range :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-liquidity-range input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-liquidity-range .vr,.f-liquidity-range .vc,.f-liquidity-range .seg,.f-liquidity-range .periods { display:flex; align-items:center; gap:9px}

.f-liquidity-range .vr { justify-content:space-between}

.f-liquidity-range .vc { flex:1}

.f-liquidity-range .vb { display:grid; gap:5px}

.f-liquidity-range .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-liquidity-range small,.f-liquidity-range .axis,.f-liquidity-range .vlabel,.f-liquidity-range dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-liquidity-range .vlabel,.f-liquidity-range dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-liquidity-range b { font-weight:560; letter-spacing:-.02em}

.f-liquidity-range .mono,.f-liquidity-range dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-liquidity-range .vline { height:1px; background:var(--ln)}

.f-liquidity-range button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-liquidity-range .vmain:hover { filter:brightness(1.1)}

.f-liquidity-range .seg,.f-liquidity-range .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-liquidity-range .seg button,.f-liquidity-range .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-liquidity-range .seg button:is([aria-selected=true],:hover),.f-liquidity-range .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-liquidity-range .up,.f-liquidity-range .acc { color:var(--acc)}

.f-liquidity-range .down { color:var(--dn)}

.f-liquidity-range .spark { width:100%; overflow:visible; display:block}

.f-liquidity-range .spark polygon { fill:currentColor; opacity:.09}

.f-liquidity-range .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-liquidity-range .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-liquidity-range .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-liquidity-range .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-liquidity-range .dot.off { background:var(--td)}

.f-liquidity-range .dot.pulse { animation:liquidity-range-motion 2.1s infinite}

.f-liquidity-range .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-liquidity-range .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-liquidity-range .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-liquidity-range .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-liquidity-range .vt { width:100%; display:block}

@keyframes liquidity-range-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-liquidity-range { width:min(92%,490px); padding:20px; gap:14px}
 @media(prefers-reduced-motion:reduce) { .f-liquidity-range,.f-liquidity-range * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <b>Liquidity</b>
        <Tabs
          items={[
            [0, "Spot"],
            [1, "Curve"],
          ]}
          value={i}
          onChange={pick}
        />
      </div>
      <div style={{ display: "flex", height: 92, alignItems: "end", gap: 2 }}>
        {Array.from({ length: 69 }, (_, j) => j - 34).map((n) => (
          <i
            key={n}
            style={{
              flex: 1,
              background:
                n < lower || n > upper
                  ? "#262629"
                  : n === 0
                    ? "white"
                    : n < 0
                      ? "#938bfc"
                      : "#46e8ba",
              height:
                (i
                  ? 93 * Math.exp(-(n * n) / 300)
                  : 54 + 26 * Math.cos(n * 2.8) + 16 * Math.sin(n)) + "%",
              transition: "all .35s",
            }}
          />
        ))}
      </div>
      <input
        type="range"
        min="1"
        max="34"
        aria-label="Range width"
        value={width}
        onChange={(e) => set(+e.target.value)}
      />
      <div className="vr">
        <b>$ {(price + lower).toFixed(2)}</b>
        <small>{upper - lower + 1} BINS</small>
        <b>$ {(price + upper).toFixed(2)}</b>
      </div>
    </div>
  );
}
