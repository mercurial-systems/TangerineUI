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
const Check = (props) => (
  <BridleIcon {...props}>
    <path d="M4.4 12.3l5.3 5.3L19.6 6.7" />
  </BridleIcon>
);

export default function ColorPalette({
  colors = ["#315aff", "#aa7bef", "#ff8076", "#14ba87", "#141414"],
  onChange,
} = {}) {
  const [v, set] = useState(colors[0]);
  return (
    <div className="f-color-palette">
      <style>{`
.f-color-palette { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-color-palette * { box-sizing:border-box}
 .f-color-palette :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-color-palette button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-color-palette button:active { scale:.96}
 .f-color-palette { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-color-palette :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-color-palette button:disabled { opacity:.48; cursor:default}
.f-color-palette { --acc:#ff995b}
.f-color-palette button { width:36px; height:36px; color:white; border-radius:50%; display:grid; place-items:center}
.f-color-palette { padding:13px 14px; gap:11px; background:#1a1a1d; border:1px solid #fff2; border-radius:40px}
.f-color-palette button { box-shadow:inset 0 2px 2px #fff5,0 3px 6px #0004; width:34px; height:34px}
.f-color-palette button:hover { translate:0 -4px}
.f-color-palette button:has(svg) { outline:1px solid #fff; outline-offset:3px}
.f-color-palette svg { width:17px}
.f-color-palette { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-color-palette :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-color-palette { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-color-palette small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-color-palette strong { letter-spacing:-.045em; font-weight:520}
.f-color-palette b { font-weight:550}
.f-color-palette input { accent-color:var(--acc)}
.f-color-palette { padding:10px 14px; gap:9px}
.f-color-palette:focus-within { border-color:var(--acc)}
.f-color-palette { flex-wrap:wrap; gap:4px}
.f-color-palette button { border-radius:5px; width:32px; height:37px}
.f-color-palette output { font:11px var(--mono); padding-left:6px}
 @media(prefers-reduced-motion:reduce) { .f-color-palette,.f-color-palette * { animation:none!important; transition:none!important}
}

`}</style>
      {colors.map((c) => (
        <button
          key={c}
          style={{ background: c }}
          aria-label={c}
          onClick={() => {
            set(c);
            onChange?.(c);
          }}
        >
          {v === c && <Check />}
        </button>
      ))}
      <output>{v}</output>
    </div>
  );
}
