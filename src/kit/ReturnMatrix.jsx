"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

const NEG = [242, 90, 108],
  POS = [63, 207, 147],
  MID = [30, 32, 36];
const mix = (a, b, t) => a.map((x, i) => Math.round(x + (b[i] - x) * t));
function heatRgb(v, span = 0.08) {
  if (!Number.isFinite(v)) return MID;
  const t = Math.max(-1, Math.min(1, v / span));
  const k = Math.pow(Math.abs(t), 0.85) * 0.72;
  return mix(MID, t < 0 ? NEG : POS, k);
}
const heat = (v, span = 0.08) => `rgb(${heatRgb(v, span).join(",")})`;
const LEGEND = [-0.08, -0.05, -0.02, 0, 0.02, 0.05, 0.08];
const LO = [26, 27, 30],
  HI = [227, 197, 143];
const seqRgb = (t) =>
  !Number.isFinite(t)
    ? LO
    : mix(LO, HI, Math.pow(Math.max(0, Math.min(1, t)), 0.9));
const seq = (t) => `rgb(${seqRgb(t).join(",")})`;

function HeatLegend({ className, label = "1y change" }) {
  return (
    <div className={className}>
      <div className="legendLabel mb-1">{label}</div>
      <div className="flex">
        {LEGEND.map((v) => (
          <div key={v} className="w-[30px]">
            <div className="h-[6px]" style={{ background: heat(v) }} />
            <div className="num mt-1 text-center text-[9px] text-td">
              {v > 0 ? "+" : ""}
              {Math.round(v * 100)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ReturnMatrix({
  data = [
    0.01, 0.04, 0.062, -0.05, 0.02, -0.023, 0.007, 0.07, 0.04, -0.07, -0.03,
    0.01, 0.02, 0.07, -0.05, -0.06, 0.042, 0.025, -0.023, 0.01, 0.06, 0.04,
    0.08, 0.023, -0.04, 0.06, 0.07, -0.01,
  ],
} = {}) {
  const [i, pick] = useState(0);
  return (
    <div className="f-return-matrix">
      <style>{`
.f-return-matrix { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-return-matrix * { box-sizing:border-box}
 .f-return-matrix :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-return-matrix button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-return-matrix button:active { scale:.96}

.f-return-matrix { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-return-matrix * { min-width:0}

.f-return-matrix button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-return-matrix button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-return-matrix :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-return-matrix :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-return-matrix input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-return-matrix .vr,.f-return-matrix .vc,.f-return-matrix .seg,.f-return-matrix .periods { display:flex; align-items:center; gap:9px}

.f-return-matrix .vr { justify-content:space-between}

.f-return-matrix .vc { flex:1}

.f-return-matrix .vb { display:grid; gap:5px}

.f-return-matrix .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-return-matrix small,.f-return-matrix .axis,.f-return-matrix .vlabel,.f-return-matrix dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-return-matrix .vlabel,.f-return-matrix dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-return-matrix b { font-weight:560; letter-spacing:-.02em}

.f-return-matrix .mono,.f-return-matrix dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-return-matrix .vline { height:1px; background:var(--ln)}

.f-return-matrix button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-return-matrix .vmain:hover { filter:brightness(1.1)}

.f-return-matrix .seg,.f-return-matrix .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-return-matrix .seg button,.f-return-matrix .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-return-matrix .seg button:is([aria-selected=true],:hover),.f-return-matrix .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-return-matrix .up,.f-return-matrix .acc { color:var(--acc)}

.f-return-matrix .down { color:var(--dn)}

.f-return-matrix .spark { width:100%; overflow:visible; display:block}

.f-return-matrix .spark polygon { fill:currentColor; opacity:.09}

.f-return-matrix .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-return-matrix .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-return-matrix .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-return-matrix .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-return-matrix .dot.off { background:var(--td)}

.f-return-matrix .dot.pulse { animation:return-matrix-motion 2.1s infinite}

.f-return-matrix .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-return-matrix .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-return-matrix .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-return-matrix .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-return-matrix .vt { width:100%; display:block}

@keyframes return-matrix-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-return-matrix .tileset { display:grid; grid-template-columns:repeat(7,1fr); gap:4px}
.f-return-matrix .tileset button { height:21px; padding:0; border-radius:3px; border:none}
.f-return-matrix .tileset button:is(:hover,[aria-pressed=true]) { outline:1px solid white; outline-offset:1px}
.f-return-matrix .flex { display:flex}
.f-return-matrix .flex>div { flex:1; text-align:center; font:10px var(--font-mono); color:var(--td)}
.f-return-matrix .flex>div>:first-child { height:5px; margin-bottom:6px}
.f-return-matrix .legendLabel { font-size:11px; color:var(--td); margin-bottom:6px}
 @media(prefers-reduced-motion:reduce) { .f-return-matrix,.f-return-matrix * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <b>February · {i + 1}</b>
        <span className={data[i] > 0 ? "up" : "down"}>
          {(data[i] * 100).toFixed(2)}%
        </span>
      </div>
      <div className="tileset">
        {data.map((v, j) => (
          <button
            key={j}
            aria-label={"Day " + (j + 1) + ", " + (v * 100).toFixed(1) + "%"}
            style={{ background: heat(v) }}
            aria-pressed={i === j}
            onClick={() => pick(j)}
          />
        ))}
      </div>
      <HeatLegend label="Daily return" />
    </div>
  );
}
