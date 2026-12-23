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
const Cpu = (props) => (
  <BridleIcon {...props}>
    <path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3M8.5 6h7a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1 -2.5 2.5h-7a2.5 2.5 0 0 1 -2.5 -2.5v-7a2.5 2.5 0 0 1 2.5 -2.5ZM12 8.6Q12.95 11.05 15.4 12Q12.95 12.95 12 15.4Q11.05 12.95 8.6 12Q11.05 11.05 12 8.6Z" />
  </BridleIcon>
);
const Check = (props) => (
  <BridleIcon {...props}>
    <path d="M4.4 12.3l5.3 5.3L19.6 6.7" />
  </BridleIcon>
);
function Identicon({ address, size = 40 }) {
  let h = 2166136261;
  const bits = [];
  for (let r = 0; r < 4; r++)
    for (const ch of address) {
      h ^= ch.charCodeAt(0) + r;
      h = Math.imul(h, 16777619) >>> 0;
      bits.push(h);
    }
  const cells = [];
  for (let y = 0; y < 5; y++)
    for (let x = 0; x < 3; x++) {
      const v = bits[((y * 3 + x) * 7) % bits.length];
      if (v % 5 < 2) continue;
      const o = 0.45 + (v % 7) / 12;
      cells.push(
        <rect
          key={y * 7 + x}
          x={x + 1}
          y={y + 1}
          width="1"
          height="1"
          fill="#fff"
          opacity={o}
        />,
      );
      if (x < 2)
        cells.push(
          <rect
            key={y * 7 + 5 - x}
            x={5 - x}
            y={y + 1}
            width="1"
            height="1"
            fill="#fff"
            opacity={o}
          />,
        );
    }
  return (
    <svg
      className="identicon"
      width={size}
      height={size}
      viewBox="0 0 7 7"
      shapeRendering="crispEdges"
    >
      <rect width="7" height="7" fill="#141414" />
      {cells}
    </svg>
  );
}

export default function ModelPicker({
  models = ["Fast", "Balanced", "Deep analysis"],
  onSelect,
} = {}) {
  const [v, set] = useState(models[1]);
  return (
    <div className="f-model-picker">
      <style>{`
.f-model-picker { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-model-picker * { box-sizing:border-box}
 .f-model-picker :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-model-picker button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-model-picker button:active { scale:.96}
 .f-model-picker { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-model-picker :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-model-picker button:disabled { opacity:.48; cursor:default}
.f-model-picker svg.identicon { border-radius:7px; border:1px solid var(--ln2); width:auto; height:auto; flex-shrink:0; stroke:none}
.f-model-picker .identicon rect:not(:first-child) { fill:var(--acc)}
.f-model-picker { --acc:#b7a3ff}
.f-model-picker { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-model-picker section,.f-model-picker header,.f-model-picker form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-model-picker section b { margin-right:auto; font-weight:550}

.f-model-picker small { color:#aaaab5; font-size:12px}

.f-model-picker svg { width:17px; height:17px; color:var(--acc)}

.f-model-picker button,.f-model-picker a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-model-picker button:hover,.f-model-picker a:hover { background:#ffffff20}

.f-model-picker button:disabled { opacity:.5}

.f-model-picker button[aria-pressed=true],.f-model-picker button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-model-picker input,.f-model-picker textarea,.f-model-picker select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-model-picker p,.f-model-picker pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-model-picker summary { cursor:pointer}

.f-model-picker progress { width:100%; accent-color:#ff7941; height:9px}

.f-model-picker article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-model-picker input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-model-picker { letter-spacing:-.015em}
.f-model-picker section b { font-weight:560}
.f-model-picker small { font-size:11.5px}
.f-model-picker section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-model-picker { gap:6px}
.f-model-picker section { margin-bottom:8px}
.f-model-picker button { justify-content:start; padding:12px 13px; border-radius:11px; background:transparent; border-color:transparent; gap:11px}
.f-model-picker button[aria-pressed=true] { color:#ded1ff; background:#302b41; border-color:#ad91f533}
.f-model-picker button svg+svg { margin-left:auto}
.f-model-picker { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-model-picker :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-model-picker { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-model-picker small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-model-picker strong { letter-spacing:-.045em; font-weight:520}
.f-model-picker b { font-weight:550}
.f-model-picker input { accent-color:var(--acc)}
.f-model-picker :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-model-picker :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-model-picker :is(input,textarea)::placeholder { color:#898f8c}
.f-model-picker :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-model-picker button { border-radius:8px; box-shadow:none}
.f-model-picker button:hover { filter:brightness(1.16)}
.f-model-picker input[type=checkbox] { accent-color:var(--acc)}
.f-model-picker section svg { color:var(--acc)}
.f-model-picker>section>small { font:10.5px var(--mono)}
.f-model-picker>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-model-picker>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-model-picker>section:first-of-type>svg { color:var(--acc)}
.f-model-picker>button { border:1px solid var(--ln); background:#101111; border-radius:8px}
.f-model-picker>button[aria-pressed=true] { background:#0d1915; border-color:var(--acc); color:var(--acc)}
.f-model-picker>button:hover { border-color:var(--ln3)}
.f-model-picker button[aria-pressed=true] { background:#191621}
.f-model-picker button svg:last-child { color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-model-picker,.f-model-picker * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <Cpu />
        <b>Model</b>
      </section>
      {models.map((m, i) => (
        <button
          key={m}
          aria-pressed={m === v}
          onClick={() => {
            set(m);
            onSelect?.(m);
          }}
        >
          <Identicon address={m} size={24} />
          {m}
          {v === m && <Check />}
        </button>
      ))}
    </div>
  );
}
