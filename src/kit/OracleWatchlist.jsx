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
function Spark({ data, w = 96, h = 28, className, live }) {
  const uid = useId().replace(/:/g, "");
  if (!data || data.length < 2)
    return (
      <div style={{ width: w, height: h }} className={cn("skel", className)} />
    );
  const mn = Math.min(...data),
    mx = Math.max(...data),
    rg = mx - mn || mx * 0.001 || 1;
  const pts = data.map((v, i) => [
    (i / (data.length - 1)) * (w - 4) + 2,
    h - 3 - ((v - mn) / rg) * (h - 6),
  ]);
  const d =
    "M" + pts.map((p) => p.map((x) => x.toFixed(1)).join(",")).join("L");
  const up = data[data.length - 1] >= data[0];
  const last = pts[pts.length - 1];
  return (
    <svg width={w} height={h} className={className} aria-hidden>
      <defs>
        <linearGradient id={uid} x1="0" x2="1">
          <stop offset="0" stopColor="#ededea" stopOpacity=".15" />
          <stop offset="1" stopColor={up ? "#ededea" : "#8c8c88"} />
        </linearGradient>
      </defs>
      <path
        d={d}
        fill="none"
        stroke={`url(#${uid})`}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {live && (
        <circle
          cx={last[0]}
          cy={last[1]}
          r="1.8"
          fill={up ? "#fff" : "#9a9a96"}
        />
      )}
    </svg>
  );
}

export default function OracleWatchlist({
  pairs = ["SOL", "ETH", "BTC", "AVAX"],
  prices = [152.12, 2908, 85721, 23.29],
  data = [
    22, 26, 23, 27, 32, 29, 34, 43, 42, 36, 39, 38, 46, 41, 42, 50, 55, 52, 63,
    64, 60, 67, 61, 60, 65, 70, 76, 73, 83, 78, 80, 86,
  ],
} = {}) {
  const [i, pick] = useState(0);
  return (
    <div className="f-oracle-watchlist">
      <style>{`
.f-oracle-watchlist { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-oracle-watchlist * { box-sizing:border-box}
 .f-oracle-watchlist :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-oracle-watchlist button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-oracle-watchlist button:active { scale:.96}

.f-oracle-watchlist { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-oracle-watchlist * { min-width:0}

.f-oracle-watchlist button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-oracle-watchlist button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-oracle-watchlist :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-oracle-watchlist :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-oracle-watchlist input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-oracle-watchlist .vr,.f-oracle-watchlist .vc,.f-oracle-watchlist .seg,.f-oracle-watchlist .periods { display:flex; align-items:center; gap:9px}

.f-oracle-watchlist .vr { justify-content:space-between}

.f-oracle-watchlist .vc { flex:1}

.f-oracle-watchlist .vb { display:grid; gap:5px}

.f-oracle-watchlist .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-oracle-watchlist small,.f-oracle-watchlist .axis,.f-oracle-watchlist .vlabel,.f-oracle-watchlist dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-oracle-watchlist .vlabel,.f-oracle-watchlist dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-oracle-watchlist b { font-weight:560; letter-spacing:-.02em}

.f-oracle-watchlist .mono,.f-oracle-watchlist dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-oracle-watchlist .vline { height:1px; background:var(--ln)}

.f-oracle-watchlist button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-oracle-watchlist .vmain:hover { filter:brightness(1.1)}

.f-oracle-watchlist .seg,.f-oracle-watchlist .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-oracle-watchlist .seg button,.f-oracle-watchlist .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-oracle-watchlist .seg button:is([aria-selected=true],:hover),.f-oracle-watchlist .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-oracle-watchlist .up,.f-oracle-watchlist .acc { color:var(--acc)}

.f-oracle-watchlist .down { color:var(--dn)}

.f-oracle-watchlist .spark { width:100%; overflow:visible; display:block}

.f-oracle-watchlist .spark polygon { fill:currentColor; opacity:.09}

.f-oracle-watchlist .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-oracle-watchlist .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-oracle-watchlist .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-oracle-watchlist .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-oracle-watchlist .dot.off { background:var(--td)}

.f-oracle-watchlist .dot.pulse { animation:oracle-watchlist-motion 2.1s infinite}

.f-oracle-watchlist .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-oracle-watchlist .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-oracle-watchlist .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-oracle-watchlist .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-oracle-watchlist .vt { width:100%; display:block}

@keyframes oracle-watchlist-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-oracle-watchlist { width:min(92%,490px); padding:20px; gap:14px}
.f-oracle-watchlist { gap:7px}
.f-oracle-watchlist button.vr { border-color:transparent; background:none; padding:8px}
.f-oracle-watchlist button[aria-pressed=true] { border-color:var(--ln2); background:var(--p2)}
 @media(prefers-reduced-motion:reduce) { .f-oracle-watchlist,.f-oracle-watchlist * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <b>Watchlist</b>
        <span className="vtag">{pairs[i]} · USD</span>
      </div>
      {pairs.map((x, j) => (
        <button
          key={x}
          className="vr"
          onClick={() => pick(j)}
          aria-pressed={i === j}
        >
          <b>{x}</b>
          <Spark
            data={data.map((n, k) => n * Math.sin(k * 0.18 + j))}
            w={84}
            live
          />
          <span className="mono">$ {prices[j].toLocaleString()}</span>
        </button>
      ))}
    </div>
  );
}
