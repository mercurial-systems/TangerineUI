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
const ChevronDown = (props) => (
  <BridleIcon {...props}>
    <path d="M6 9l6 6 6-6" />
  </BridleIcon>
);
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

export default function RevenueOverview({
  title = "Total revenue",
  series = [
    {
      period: "Last 30 days",
      values: [
        710, 820, 706, 925, 1365, 1220, 1410, 1060, 798, 1300, 1030, 1560, 1670,
        1310, 1330, 1870, 1690, 2190, 1450, 1320, 1980, 2270, 2010, 2170, 1690,
        2590, 2210, 2780, 2410, 2930,
      ],
    },
    {
      period: "Last 7 days",
      values: [1690, 2590, 2210, 2780, 2410, 2930, 2460],
    },
  ],
} = {}) {
  const [v, set] = useState(0);
  const id = React.useId(),
    [active, hover] = useState(null),
    values = series[v].values,
    sum = values.reduce((a, b) => a + b, 0),
    delta = Math.round((values.at(-1) / Math.max(1, values[0]) - 1) * 100),
    points = values.map((n, i) => [
      (i * 500) / Math.max(1, values.length - 1),
      143 - (126 * n) / Math.max(...values, 1),
    ]),
    point = points[active ?? Math.floor(values.length * 0.72)],
    path = points
      .map(([x, y], i) => {
        if (!i) return "M0 " + y;
        const [px, py] = points[i - 1],
          mid = (px + x) / 2;
        return "C" + mid + " " + py + " " + mid + " " + y + " " + x + " " + y;
      })
      .join(" ");
  return (
    <div className="f-revenue-overview">
      <style>{`
.f-revenue-overview { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-revenue-overview * { box-sizing:border-box}
 .f-revenue-overview :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-revenue-overview button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-revenue-overview button:active { scale:.96}
 .f-revenue-overview { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-revenue-overview :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-revenue-overview button:disabled { opacity:.48; cursor:default}
.f-revenue-overview { --acc:#dabdff}
.f-revenue-overview { background:#151517; color:#f6f6f8; width:min(94%,600px); border-radius:21px; box-shadow:0 16px 48px #0005,inset 0 0 0 1px #ffffff17; padding:23px; flex-direction:column; align-items:stretch; gap:18px; font-size:13px; letter-spacing:-.015em}
.f-revenue-overview section { display:flex; align-items:center; gap:10px}
.f-revenue-overview section b { margin-right:auto; font-weight:560}
.f-revenue-overview small { font-size:12px; color:#a09fa6}
.f-revenue-overview strong { font-size:31px; letter-spacing:-.046em; font-weight:540}
.f-revenue-overview button { color:#ccc; background:#ffffff08; display:flex; align-items:center; justify-content:center; gap:7px; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; font-size:12px}
.f-revenue-overview button:hover { background:#ffffff17; color:white}
.f-revenue-overview svg { width:16px; height:16px}
.f-revenue-overview button[aria-pressed=true] { background:#fafafa; color:#15151a}
.f-revenue-overview em { font:inherit; color:inherit}
.f-revenue-overview { gap:11px; background:radial-gradient(ellipse at top left,#23212d,#141417 65%)}
.f-revenue-overview span { background:#44d9a717; color:#7be9b6; padding:4px 7px; border-radius:6px; font-size:12px}
.f-revenue-overview .plot { width:100%; height:145px; overflow:visible; cursor:crosshair}
.f-revenue-overview { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-revenue-overview :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-revenue-overview { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-revenue-overview small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-revenue-overview strong { letter-spacing:-.045em; font-weight:520}
.f-revenue-overview b { font-weight:550}
.f-revenue-overview input { accent-color:var(--acc)}
.f-revenue-overview :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-revenue-overview :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-revenue-overview :is(input,textarea)::placeholder { color:#898f8c}
.f-revenue-overview :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-revenue-overview button { border-radius:8px; box-shadow:none}
.f-revenue-overview button:hover { filter:brightness(1.16)}
.f-revenue-overview input[type=checkbox] { accent-color:var(--acc)}
.f-revenue-overview section svg { color:var(--acc)}
.f-revenue-overview>section>small { font:10.5px var(--mono)}
.f-revenue-overview>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-revenue-overview>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-revenue-overview>section:first-of-type>svg { color:var(--acc)}
.f-revenue-overview .plot { height:114px}
.f-revenue-overview section strong { font-size:30px}
.f-revenue-overview section span { font:11px var(--mono)}
 @media(prefers-reduced-motion:reduce) { .f-revenue-overview,.f-revenue-overview * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <b>{title}</b>
        <button
          onClick={() => {
            set((v + 1) % series.length);
            hover(null);
          }}
        >
          {series[v].period}
          <ChevronDown />
        </button>
      </section>
      <section>
        <strong>
          {"$"}
          {(active == null ? sum : values[active]).toLocaleString()}
        </strong>
        <span>{active == null ? delta + "%" : "Day " + (active + 1)}</span>
      </section>
      <svg
        className="plot"
        viewBox="0 0 500 155"
        preserveAspectRatio="none"
        onPointerMove={(e) => {
          let box = e.currentTarget.getBoundingClientRect();
          hover(
            Math.max(
              0,
              Math.min(
                values.length - 1,
                Math.round(
                  ((e.clientX - box.left) / box.width) * (values.length - 1),
                ),
              ),
            ),
          );
        }}
        onPointerLeave={() => hover(null)}
      >
        <IriDefs id={id} />
        {[20, 60, 100, 140].map((y) => (
          <path
            key={y}
            d={"M0 " + y + "H500"}
            stroke="#ffffff16"
            strokeDasharray="4 4"
          />
        ))}
        <path d={path + " L500 155 H0Z"} fill={"url(#" + id + "fade)"} />
        <path
          d={path}
          stroke={"url(#" + id + "iri)"}
          strokeWidth="2"
          fill="none"
        />
        <path
          d={"M" + point[0] + " 0V155"}
          stroke="#c7c2ff88"
          strokeDasharray="4 3"
        />
        <circle
          cx={point[0]}
          cy={point[1]}
          r="6"
          fill="white"
          stroke="#9775ff"
          strokeWidth="4"
        />
      </svg>
      <section>
        <small>Day 1</small>
        <b />
        <small>Day {values.length}</small>
      </section>
    </div>
  );
}
