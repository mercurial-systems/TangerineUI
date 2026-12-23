"use client";
import React, { useState } from "react";

// Bridle icons, MIT, (c) 2026 Verity. https://bridle.verity.dev
const BridleIcon = ({
  size = 24,
  color = "currentColor",
  children,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);
function Gauge(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}1`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M10 16.5h4a1.5 1.5 0 0 1 1.5 1.5v1a1.5 1.5 0 0 1 -1.5 1.5h-4a1.5 1.5 0 0 1 -1.5 -1.5v-1a1.5 1.5 0 0 1 1.5 -1.5Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <path d="M5.99 18.01A8.5 8.5 0 1 1 18.01 18.01" />
      <g mask={`url(#${id}1)`}>
        <path d="M5.99 18.01A8.5 8.5 0 1 1 18.51 6.54" />
      </g>
      <path d="M10 16.5h4a1.5 1.5 0 0 1 1.5 1.5v1a1.5 1.5 0 0 1 -1.5 1.5h-4a1.5 1.5 0 0 1 -1.5 -1.5v-1a1.5 1.5 0 0 1 1.5 -1.5ZM10.5 18.5h3M12 12l3.5-4" />
      <path d="M12 12h.01" strokeWidth="3" />
    </BridleIcon>
  );
}

export default function RadarChart({
  color = "#b7a3ff",
  label = "Skill profile",
  data = [70, 96, 56, 82, 65, 71],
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
  const coord = (r, i) => [
      125 + 0.63 * r * Math.sin((i * 2 * Math.PI) / series.length),
      68 - 0.63 * r * Math.cos((i * 2 * Math.PI) / series.length),
    ],
    polygon = (values) => values.map((n, i) => coord(n, i).join(",")).join(" ");
  return (
    <div className="f-radar-chart">
      <style>{`
.f-radar-chart { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-radar-chart * { box-sizing:border-box}
 .f-radar-chart :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-radar-chart button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-radar-chart button:active { scale:.96}
 .f-radar-chart { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-radar-chart :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-radar-chart button:disabled { opacity:.48; cursor:default}
.f-radar-chart { --acc:#b7a3ff}
.f-radar-chart { display:flex; flex-direction:column; align-items:stretch; width:min(300px,92%); padding:21px; gap:13px; border-radius:13px; color:#fafafb; background:linear-gradient(130deg,#0d0e0f,#161618); border:1px solid #ffffff19; box-shadow:0 14px 35px #0004,inset 0 1px #ffffff08; font-size:13px; letter-spacing:-.015em}
.f-radar-chart section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-radar-chart strong { font-size:23px; letter-spacing:-.045em; font-weight:550}
.f-radar-chart small { font-size:12px; color:#aaaab3}
.f-radar-chart { gap:2px; padding:18px 21px}
.f-radar-chart section b { font-size:14px; font-weight:540}
.f-radar-chart strong { font-size:25px; font-variant-numeric:tabular-nums}
.f-radar-chart>svg { width:100%; height:auto; overflow:visible}
.f-radar-chart text { text-anchor:middle; fill:white; font-size:23px; font-weight:570; letter-spacing:-1px}
.f-radar-chart i { width:11px; height:11px; border-radius:3px}
.f-radar-chart rect,circle { transition:opacity .24s,r .17s}
.f-radar-chart small { font:11px monospace}
.f-radar-chart { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-radar-chart :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-radar-chart { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-radar-chart small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-radar-chart strong { letter-spacing:-.045em; font-weight:520}
.f-radar-chart b { font-weight:550}
.f-radar-chart input { accent-color:var(--acc)}
.f-radar-chart>section:first-of-type b,.f-radar-chart>small:first-of-type { font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-radar-chart>section strong { font-size:29px}
.f-radar-chart>section:first-of-type { border-bottom:1px solid var(--ln); padding-bottom:10px}
.f-radar-chart>svg { overflow:visible}
.f-radar-chart polygon { stroke-width:1px}
.f-radar-chart svg polygon:last-of-type { fill-opacity:.21}
.f-radar-chart svg circle { stroke:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-radar-chart,.f-radar-chart * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <b>{label}</b>
        <Gauge size={17} color={color} />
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
        <circle
          cx="125"
          cy="68"
          r="64"
          stroke="#ffffff40"
          fill="none"
          strokeDasharray="1 5"
        />
        {[25, 50, 75, 100].map((r) => (
          <polygon
            key={r}
            fill="none"
            stroke="#ffffff29"
            points={polygon(series.map(() => r))}
          />
        ))}
        <polygon
          points={polygon(series)}
          stroke={color}
          fill={color}
          fillOpacity=".28"
          strokeWidth="2"
        />
        {series.map((n, i) => (
          <circle
            key={i}
            cx={coord(n, i)[0]}
            cy={coord(n, i)[1]}
            r="3"
            fill={color}
          />
        ))}
      </svg>
    </div>
  );
}
