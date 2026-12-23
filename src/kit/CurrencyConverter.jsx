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
const ArrowDownUp = (props) => (
  <BridleIcon {...props}>
    <path d="M8 19.5V5M4 9l4-4 4 4M16 4.5V19M12 15l4 4 4-4" />
  </BridleIcon>
);

export default function CurrencyConverter({
  base = "USD",
  target = "EUR",
  rate = 0.9,
} = {}) {
  const [v, set] = useState(100);
  return (
    <div className="f-currency-converter">
      <style>{`
.f-currency-converter { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-currency-converter * { box-sizing:border-box}
 .f-currency-converter :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-currency-converter button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-currency-converter button:active { scale:.96}
 .f-currency-converter { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-currency-converter :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-currency-converter button:disabled { opacity:.48; cursor:default}
.f-currency-converter { --acc:#96bfff}
.f-currency-converter { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-currency-converter { flex-direction:column; align-items:stretch}
.f-currency-converter strong { font-size:23px; letter-spacing:-.04em}
.f-currency-converter small { color:#b0b1bc}
.f-currency-converter section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-currency-converter p { margin:0}
.f-currency-converter a { color:#8ab3ff}
.f-currency-converter img { width:100%; object-fit:cover; border-radius:10px}
.f-currency-converter input,.f-currency-converter select,.f-currency-converter textarea { width:100%; border:1px solid #49494f; border-radius:9px; background:#131316; padding:10px; accent-color:#85b1ff}
.f-currency-converter label { display:grid; gap:8px; width:100%}
.f-currency-converter { letter-spacing:-.018em; font-size:13px}
.f-currency-converter input,.f-currency-converter select,.f-currency-converter textarea { outline-offset:2px; accent-color:var(--acc)}
.f-currency-converter :is(input,textarea,select):focus-visible { outline:1px solid var(--acc)}
.f-currency-converter button:disabled { opacity:.55; cursor:default}
.f-currency-converter { width:min(360px,89%); padding:23px; gap:15px; border-radius:21px}
.f-currency-converter strong { font-size:24px; font-weight:550; letter-spacing:-.045em}
.f-currency-converter button { justify-content:center; line-height:1.35; box-shadow:none; border:1px solid #ffffff15}
.f-currency-converter button:hover { filter:brightness(1.15); translate:0 -1px}
.f-currency-converter :is(input,textarea,select):not([type=checkbox],[type=range]) { background:#101012; border:1px solid #ffffff16; padding:12px; border-radius:10px}
.f-currency-converter input[type=checkbox] { appearance:none; display:inline-grid; place-items:center; width:17px; height:17px; border:1px solid #55555b; border-radius:5px; cursor:pointer}
.f-currency-converter input[type=checkbox]:checked { background:var(--acc); border-color:var(--acc)}
.f-currency-converter input[type=checkbox]:checked:after { content:"✓"; color:#16131f; font-size:12px}
.f-currency-converter small { color:#b0b0bc}
.f-currency-converter { gap:11px}
.f-currency-converter label { font:12px monospace; letter-spacing:.07em; color:#a6a5af}
.f-currency-converter label input[type=number] { font:24px system-ui; color:#fff}
.f-currency-converter strong { display:flex; align-items:center; justify-content:space-between; font-variant-numeric:tabular-nums; color:#b7e8d3}
.f-currency-converter small { font-size:12px}
.f-currency-converter strong svg { padding:7px; border-radius:50%; background:#a9fbdc17; width:32px; height:32px}
.f-currency-converter { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-currency-converter :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-currency-converter { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-currency-converter small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-currency-converter strong { letter-spacing:-.045em; font-weight:520}
.f-currency-converter b { font-weight:550}
.f-currency-converter input { accent-color:var(--acc)}
.f-currency-converter :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-currency-converter :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-currency-converter :is(input,textarea)::placeholder { color:#898f8c}
.f-currency-converter :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-currency-converter button { border-radius:8px; box-shadow:none}
.f-currency-converter button:hover { filter:brightness(1.16)}
.f-currency-converter input[type=checkbox] { accent-color:var(--acc)}
.f-currency-converter section svg { color:var(--acc)}
.f-currency-converter>section>small { font:10.5px var(--mono)}
.f-currency-converter label { font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-currency-converter input { font:22px var(--mono)}
.f-currency-converter strong { border-bottom:1px solid var(--ln); padding:4px 0 12px; color:var(--acc)}
.f-currency-converter strong svg { border-radius:8px; background:#111f2b}
 @media(prefers-reduced-motion:reduce) { .f-currency-converter,.f-currency-converter * { animation:none!important; transition:none!important}
}

`}</style>
      <label>
        {base}
        <input type="number" value={v} onChange={(e) => set(e.target.value)} />
      </label>
      <strong>
        <ArrowDownUp />
        {(v * rate).toFixed(2)} {target}
      </strong>
      <small>Fixed rate · {rate}</small>
    </div>
  );
}
