"use client";
import React, { useState } from "react";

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

export default function AreaChart({
  color = "#dabdff",
  label = "Sessions",
  data = [21, 38, 33, 61, 45, 29, 51, 72, 64, 84, 70, 77],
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
    <div className="f-area-chart">
      <style>{`
.f-area-chart { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-area-chart * { box-sizing:border-box}
 .f-area-chart :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-area-chart button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-area-chart button:active { scale:.96}
 .f-area-chart { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-area-chart :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-area-chart button:disabled { opacity:.48; cursor:default}
.f-area-chart { --acc:#dabdff}
.f-area-chart { display:flex; flex-direction:column; align-items:stretch; width:min(300px,92%); padding:21px; gap:13px; border-radius:13px; color:#fafafb; background:linear-gradient(130deg,#0d0e0f,#161618); border:1px solid #ffffff19; box-shadow:0 14px 35px #0004,inset 0 1px #ffffff08; font-size:13px; letter-spacing:-.015em}
.f-area-chart section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-area-chart strong { font-size:23px; letter-spacing:-.045em; font-weight:550}
.f-area-chart small { font-size:12px; color:#aaaab3}
.f-area-chart { gap:2px; padding:18px 21px}
.f-area-chart section b { font-size:14px; font-weight:540}
.f-area-chart strong { font-size:25px; font-variant-numeric:tabular-nums}
.f-area-chart>svg { width:100%; height:auto; overflow:visible}
.f-area-chart text { text-anchor:middle; fill:white; font-size:23px; font-weight:570; letter-spacing:-1px}
.f-area-chart i { width:11px; height:11px; border-radius:3px}
.f-area-chart rect,circle { transition:opacity .24s,r .17s}
.f-area-chart small { font:11px monospace}
.f-area-chart { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-area-chart :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-area-chart { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-area-chart small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-area-chart strong { letter-spacing:-.045em; font-weight:520}
.f-area-chart b { font-weight:550}
.f-area-chart input { accent-color:var(--acc)}
.f-area-chart>section:first-of-type b,.f-area-chart>small:first-of-type { font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-area-chart>section strong { font-size:29px}
.f-area-chart>section:first-of-type { border-bottom:1px solid var(--ln); padding-bottom:10px}
.f-area-chart>svg { overflow:visible}
.f-area-chart svg { cursor:crosshair}
 @media(prefers-reduced-motion:reduce) { .f-area-chart,.f-area-chart * { animation:none!important; transition:none!important}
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
        <IriDefs id={uid} />
        <g stroke="#ffffff15" strokeDasharray="3 5">
          {[14, 39, 64, 89, 114].map((y) => (
            <path key={y} d={"M0 " + y + " H250"} />
          ))}
        </g>
        <path d={line + " L242 118H8Z"} fill={"url(#" + uid + ")"} />
        <path
          d={line}
          stroke={"url(#" + uid + "hatch)"}
          strokeWidth="15"
          fill="none"
        />
        <path
          d={line}
          stroke={"url(#" + uid + "iri)"}
          fill="none"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {xy.map(
          ([x, y], i) =>
            i === (at ?? last) && (
              <g key={i}>
                <circle cx={x} cy={y} r="8" fill={color} opacity=".2" />
                <circle cx={x} cy={y} r="4" fill={color} stroke="#fff" />
              </g>
            ),
        )}
      </svg>
      <section>
        <small>01</small>
        <small>{at === null ? "" : "Point " + (at + 1)}</small>
        <small>{series.length}</small>
      </section>
    </div>
  );
}
