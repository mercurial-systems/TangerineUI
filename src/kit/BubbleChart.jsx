"use client";
import React, { useState } from "react";

export default function BubbleChart({
  color = "#ffc674",
  label = "Audience size",
  data = [65, 41, 33, 74, 60, 24, 39, 91, 67],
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
    <div className="f-bubble-chart">
      <style>{`
.f-bubble-chart { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-bubble-chart * { box-sizing:border-box}
 .f-bubble-chart :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-bubble-chart button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-bubble-chart button:active { scale:.96}
 .f-bubble-chart { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-bubble-chart :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-bubble-chart button:disabled { opacity:.48; cursor:default}
.f-bubble-chart { --acc:#ffc674}
.f-bubble-chart { display:flex; flex-direction:column; align-items:stretch; width:min(300px,92%); padding:21px; gap:13px; border-radius:13px; color:#fafafb; background:linear-gradient(130deg,#0d0e0f,#161618); border:1px solid #ffffff19; box-shadow:0 14px 35px #0004,inset 0 1px #ffffff08; font-size:13px; letter-spacing:-.015em}
.f-bubble-chart section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-bubble-chart strong { font-size:23px; letter-spacing:-.045em; font-weight:550}
.f-bubble-chart small { font-size:12px; color:#aaaab3}
.f-bubble-chart { gap:2px; padding:18px 21px}
.f-bubble-chart section b { font-size:14px; font-weight:540}
.f-bubble-chart strong { font-size:25px; font-variant-numeric:tabular-nums}
.f-bubble-chart>svg { width:100%; height:auto; overflow:visible}
.f-bubble-chart text { text-anchor:middle; fill:white; font-size:23px; font-weight:570; letter-spacing:-1px}
.f-bubble-chart i { width:11px; height:11px; border-radius:3px}
.f-bubble-chart rect,circle { transition:opacity .24s,r .17s}
.f-bubble-chart small { font:11px monospace}
.f-bubble-chart { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-bubble-chart :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-bubble-chart { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-bubble-chart small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-bubble-chart strong { letter-spacing:-.045em; font-weight:520}
.f-bubble-chart b { font-weight:550}
.f-bubble-chart input { accent-color:var(--acc)}
.f-bubble-chart>section:first-of-type b,.f-bubble-chart>small:first-of-type { font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-bubble-chart>section strong { font-size:29px}
.f-bubble-chart>section:first-of-type { border-bottom:1px solid var(--ln); padding-bottom:10px}
.f-bubble-chart>svg { overflow:visible}
.f-bubble-chart circle { mix-blend-mode:screen; stroke-width:1.4px}
.f-bubble-chart circle:hover { fill-opacity:.9}
 @media(prefers-reduced-motion:reduce) { .f-bubble-chart,.f-bubble-chart * { animation:none!important; transition:none!important}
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
        <g stroke="#ffffff15" strokeDasharray="3 5">
          {[14, 39, 64, 89, 114].map((y) => (
            <path key={y} d={"M0 " + y + " H250"} />
          ))}
        </g>
        {series.map((n, i) => (
          <circle
            key={i}
            cx={24 + (202 * i) / Math.max(1, last)}
            cy={105 - n * 0.74}
            r={n * 0.22 + 2}
            stroke={color}
            fill={color}
            fillOpacity={i === at ? 0.9 : 0.3}
          />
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
