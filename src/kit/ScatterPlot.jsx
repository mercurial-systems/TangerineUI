"use client";
import React, { useState } from "react";

export default function ScatterPlot({
  color = "#91dafa",
  label = "Observations",
  data = [
    18, 40, 33, 21, 54, 42, 59, 20, 66, 74, 59, 37, 88, 64, 92, 77, 89, 72,
  ],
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
    <div className="f-scatter-plot">
      <style>{`
.f-scatter-plot { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-scatter-plot * { box-sizing:border-box}
 .f-scatter-plot :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-scatter-plot button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-scatter-plot button:active { scale:.96}
 .f-scatter-plot { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-scatter-plot :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-scatter-plot button:disabled { opacity:.48; cursor:default}
.f-scatter-plot { --acc:#91dafa}
.f-scatter-plot { display:flex; flex-direction:column; align-items:stretch; width:min(300px,92%); padding:21px; gap:13px; border-radius:13px; color:#fafafb; background:linear-gradient(130deg,#0d0e0f,#161618); border:1px solid #ffffff19; box-shadow:0 14px 35px #0004,inset 0 1px #ffffff08; font-size:13px; letter-spacing:-.015em}
.f-scatter-plot section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-scatter-plot strong { font-size:23px; letter-spacing:-.045em; font-weight:550}
.f-scatter-plot small { font-size:12px; color:#aaaab3}
.f-scatter-plot { gap:2px; padding:18px 21px}
.f-scatter-plot section b { font-size:14px; font-weight:540}
.f-scatter-plot strong { font-size:25px; font-variant-numeric:tabular-nums}
.f-scatter-plot>svg { width:100%; height:auto; overflow:visible}
.f-scatter-plot text { text-anchor:middle; fill:white; font-size:23px; font-weight:570; letter-spacing:-1px}
.f-scatter-plot i { width:11px; height:11px; border-radius:3px}
.f-scatter-plot rect,circle { transition:opacity .24s,r .17s}
.f-scatter-plot small { font:11px monospace}
.f-scatter-plot { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-scatter-plot :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-scatter-plot { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-scatter-plot small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-scatter-plot strong { letter-spacing:-.045em; font-weight:520}
.f-scatter-plot b { font-weight:550}
.f-scatter-plot input { accent-color:var(--acc)}
.f-scatter-plot>section:first-of-type b,.f-scatter-plot>small:first-of-type { font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-scatter-plot>section strong { font-size:29px}
.f-scatter-plot>section:first-of-type { border-bottom:1px solid var(--ln); padding-bottom:10px}
.f-scatter-plot>svg { overflow:visible}
.f-scatter-plot circle { stroke:var(--ice); stroke-width:.75px; fill-opacity:.35}
.f-scatter-plot circle:hover { fill-opacity:1}
 @media(prefers-reduced-motion:reduce) { .f-scatter-plot,.f-scatter-plot * { animation:none!important; transition:none!important}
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
        onPointerMove={(e) => {
          const b = e.currentTarget.getBoundingClientRect();
          focus(
            Math.min(
              last,
              Math.max(0, Math.round(((e.clientX - b.left) * last) / b.width)),
            ),
          );
        }}
        onPointerLeave={() => focus(null)}
      >
        <defs>
          <linearGradient id={uid} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor={color} stopOpacity=".58" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <g stroke="#ffffff19" strokeDasharray="2 5">
          {[20, 68, 116].map((y) => (
            <path key={y} d={"M2 " + y + "H248"} />
          ))}
        </g>
        <path
          d={
            "M0 " +
            (114 -
              series.reduce((s, x) => s + x, 0) / Math.max(series.length, 1)) +
            "H250"
          }
          stroke={color}
          strokeDasharray="3 3"
          opacity=".6"
        />
        <g stroke="#ffffff15" strokeDasharray="3 5">
          {[14, 39, 64, 89, 114].map((y) => (
            <path key={y} d={"M0 " + y + " H250"} />
          ))}
        </g>
        {xy.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === at ? 7 : 4} fill={color} />
        ))}
      </svg>
      <section>
        <small>01</small>
        <small>{at === null ? "" : "Point " + (at + 1)}</small>
        <small>{series.length}</small>
      </section>
    </div>
  );
}
