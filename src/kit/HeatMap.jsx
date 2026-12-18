"use client";
import React, { useState } from "react";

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

export default function HeatMap({
  color = "#f0d79d",
  label = "Contribution activity",
  data = Array.from({ length: 70 }, (_, i) => (i * i * 17 + 23) % 101),
} = {}) {
  const uid = React.useId(),
    [at, focus] = useState(null);
  const series = data.map((n) => Math.min(100, Math.max(0, n))),
    last = series.length - 1;
  const xy = series.map((x, i) => [8 + (234 * i) / Math.max(1, last), 114 - x]);
  const line = xy
    .map(([x, y], i) => {
      if (!i) return "M" + x + " " + y;
      const [px, py] = xy[i - 1],
        m = (px + x) / 2;
      return "C" + m + " " + py + " " + m + " " + y + " " + x + " " + y;
    })
    .join(" ");

  return (
    <div className="f-heat-map">
      <style>{`
.f-heat-map { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-heat-map * { box-sizing:border-box}
 .f-heat-map :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-heat-map button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-heat-map button:active { scale:.96}
 .f-heat-map { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-heat-map :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-heat-map button:disabled { opacity:.48; cursor:default}
.f-heat-map { --acc:#2fe6a7}
.f-heat-map { display:flex; flex-direction:column; align-items:stretch; width:min(300px,92%); padding:21px; gap:13px; border-radius:13px; color:#fafafb; background:linear-gradient(130deg,#0d0e0f,#161618); border:1px solid #ffffff19; box-shadow:0 14px 35px #0004,inset 0 1px #ffffff08; font-size:13px; letter-spacing:-.015em}
.f-heat-map section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-heat-map strong { font-size:23px; letter-spacing:-.045em; font-weight:550}
.f-heat-map small { font-size:12px; color:#aaaab3}
.f-heat-map { gap:2px; padding:18px 21px}
.f-heat-map section b { font-size:14px; font-weight:540}
.f-heat-map strong { font-size:25px; font-variant-numeric:tabular-nums}
.f-heat-map>svg { width:100%; height:auto; overflow:visible}
.f-heat-map text { text-anchor:middle; fill:white; font-size:23px; font-weight:570; letter-spacing:-1px}
.f-heat-map i { width:11px; height:11px; border-radius:3px}
.f-heat-map rect,circle { transition:opacity .24s,r .17s}
.f-heat-map small { font:11px monospace}
.f-heat-map { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-heat-map :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-heat-map { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-heat-map small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-heat-map strong { letter-spacing:-.045em; font-weight:520}
.f-heat-map b { font-weight:550}
.f-heat-map input { accent-color:var(--acc)}
.f-heat-map>section:first-of-type b,.f-heat-map>small:first-of-type { font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-heat-map>section strong { font-size:29px}
.f-heat-map>section:first-of-type { border-bottom:1px solid var(--ln); padding-bottom:10px}
.f-heat-map>svg { overflow:visible}
.f-heat-map rect:hover { stroke:white}
.f-heat-map section i { border-radius:1px}
 @media(prefers-reduced-motion:reduce) { .f-heat-map,.f-heat-map * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <b>{label}</b>
        <strong>{series[at ?? last] ?? 0}</strong>
      </section>
      <svg
        role="img"
        aria-label={label + ": " + series.join(", ")}
        viewBox="0 0 250 136"
        onPointerLeave={() => focus(null)}
      >
        <defs>
          <linearGradient id={uid} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor={color} stopOpacity=".58" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {series.slice(0, 70).map((n, i) => (
          <rect
            key={i}
            x={7 + ((17 * i) % 238)}
            y={23 + 17 * Math.floor(i / 14)}
            width="14"
            height="14"
            rx="1"
            fill={n > 93 ? color : seq(n / 100)}
            onPointerEnter={() => focus(i)}
          />
        ))}
      </svg>
      <section>
        <small>Less</small>
        {[0.1, 0.3, 0.5, 0.7, 1].map((n) => (
          <i key={n} style={{ background: n === 1 ? color : seq(n) }} />
        ))}
        <small>More</small>
      </section>
    </div>
  );
}
