"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

const IRI = ["#9ef3e2", "#a9b8ff", "#f2a9f5", "#ffd6a0"];
function IriDefs({ id }) {
  return (
    <defs>
      <linearGradient id={id + "iri"} x1="0" x2="1" y1="0" y2="0">
        {IRI.map((c, i) => (
          <stop key={c} offset={i / (IRI.length - 1)} stopColor={c} />
        ))}
      </linearGradient>
      <linearGradient id={id + "fade"} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".07" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <pattern
        id={id + "hatch"}
        width="6"
        height="6"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="6"
          stroke="#fff"
          strokeOpacity=".13"
          strokeWidth="1"
        />
      </pattern>
    </defs>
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

export default function OracleFeed({
  symbol = "ETH / USD",
  price = 3421.8,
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
  const uid = useId();
  const [at, hover] = useState(null);
  const points = values.map((n, j) => [
    (j * 300) / (values.length - 1),
    90 -
      ((n - Math.min(...values)) * 75) /
        (Math.max(...values) - Math.min(...values) || 1),
  ]);
  const path = "M" + points.map((x) => x.join(",")).join("L");
  return (
    <div className="f-oracle-feed">
      <style>{`
.f-oracle-feed { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-oracle-feed * { box-sizing:border-box}
 .f-oracle-feed :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-oracle-feed button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-oracle-feed button:active { scale:.96}

.f-oracle-feed { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-oracle-feed * { min-width:0}

.f-oracle-feed button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-oracle-feed button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-oracle-feed :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-oracle-feed :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-oracle-feed input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-oracle-feed .vr,.f-oracle-feed .vc,.f-oracle-feed .seg,.f-oracle-feed .periods { display:flex; align-items:center; gap:9px}

.f-oracle-feed .vr { justify-content:space-between}

.f-oracle-feed .vc { flex:1}

.f-oracle-feed .vb { display:grid; gap:5px}

.f-oracle-feed .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-oracle-feed small,.f-oracle-feed .axis,.f-oracle-feed .vlabel,.f-oracle-feed dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-oracle-feed .vlabel,.f-oracle-feed dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-oracle-feed b { font-weight:560; letter-spacing:-.02em}

.f-oracle-feed .mono,.f-oracle-feed dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-oracle-feed .vline { height:1px; background:var(--ln)}

.f-oracle-feed button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-oracle-feed .vmain:hover { filter:brightness(1.1)}

.f-oracle-feed .seg,.f-oracle-feed .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-oracle-feed .seg button,.f-oracle-feed .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-oracle-feed .seg button:is([aria-selected=true],:hover),.f-oracle-feed .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-oracle-feed .up,.f-oracle-feed .acc { color:var(--acc)}

.f-oracle-feed .down { color:var(--dn)}

.f-oracle-feed .spark { width:100%; overflow:visible; display:block}

.f-oracle-feed .spark polygon { fill:currentColor; opacity:.09}

.f-oracle-feed .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-oracle-feed .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-oracle-feed .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-oracle-feed .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-oracle-feed .dot.off { background:var(--td)}

.f-oracle-feed .dot.pulse { animation:oracle-feed-motion 2.1s infinite}

.f-oracle-feed .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-oracle-feed .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-oracle-feed .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-oracle-feed .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-oracle-feed .vt { width:100%; display:block}

@keyframes oracle-feed-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-oracle-feed { background:#0a0b0e}
.f-oracle-feed svg.vt { cursor:crosshair}
 @media(prefers-reduced-motion:reduce) { .f-oracle-feed,.f-oracle-feed * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <b>{symbol}</b>
        <Tabs
          items={["1D", "1W", "1M"].map((x, j) => [j, x])}
          value={i}
          onChange={pick}
        />
      </div>
      <div className="vr">
        <span className="vnum">
          ${" "}
          {(
            price +
            (values[at ?? values.length - 1] - values.at(-1)) * 2.1
          ).toFixed(2)}
        </span>
        <small>{at === null ? "Latest" : "Tick " + (at + 1)}</small>
      </div>
      <svg
        className="vt"
        viewBox="-4 0 308 106"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          hover(
            Math.max(
              0,
              Math.min(
                values.length - 1,
                Math.round(
                  ((e.clientX - r.left) / r.width) * (values.length - 1),
                ),
              ),
            ),
          );
        }}
        onPointerLeave={() => hover(null)}
      >
        <IriDefs id={uid} />
        <path d={path + "L300 105H0Z"} fill={"url(#" + uid + "fade)"} />
        <path
          d={path}
          stroke={"url(#" + uid + "hatch)"}
          strokeWidth="17"
          fill="none"
        />
        <path
          d={path}
          stroke={"url(#" + uid + "iri)"}
          strokeWidth="2"
          fill="none"
        />
        <circle
          cx={points[at ?? points.length - 1][0]}
          cy={points[at ?? points.length - 1][1]}
          r="3.4"
          fill="#fff"
        />
      </svg>
    </div>
  );
}
