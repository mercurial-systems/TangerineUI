"use client";
import React, { useState } from "react";

export default function DotIndicator({
  items = ["1", "2", "3", "4"],
  onChange,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-dot-indicator">
      <style>{`
.f-dot-indicator { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-dot-indicator * { box-sizing:border-box}
 .f-dot-indicator :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-dot-indicator button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-dot-indicator button:active { scale:.96}
 .f-dot-indicator { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-dot-indicator :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-dot-indicator button:disabled { opacity:.48; cursor:default}
.f-dot-indicator { --acc:#ff995b}
.f-dot-indicator { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-dot-indicator { padding:6px; width:auto; gap:3px}
.f-dot-indicator button { padding:10px 12px}
.f-dot-indicator button { background:#49494f; font-size:0; padding:5px; border-radius:10px}
.f-dot-indicator button[aria-selected=true] { background:black; width:26px}
.f-dot-indicator { letter-spacing:-.018em; font-size:13px}
.f-dot-indicator input,.f-dot-indicator select,.f-dot-indicator textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-dot-indicator :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-dot-indicator button:disabled { opacity:.55; cursor:default}
.f-dot-indicator { gap:9px; padding:13px 20px; border-radius:26px; background:#101011}
.f-dot-indicator button { background:#4b4b53; width:9px; height:9px; transition:width .4s}
.f-dot-indicator button[aria-selected=true] { background:#d1bcff; box-shadow:0 0 12px #b891ff5c; width:30px}
.f-dot-indicator { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-dot-indicator :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-dot-indicator { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-dot-indicator small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-dot-indicator strong { letter-spacing:-.045em; font-weight:520}
.f-dot-indicator b { font-weight:550}
.f-dot-indicator input { accent-color:var(--acc)}
.f-dot-indicator { padding:12px}
.f-dot-indicator button { height:5px; border-radius:2px; width:14px}
.f-dot-indicator button[aria-selected=true] { background:var(--acc); width:36px}
 @media(prefers-reduced-motion:reduce) { .f-dot-indicator,.f-dot-indicator * { animation:none!important; transition:none!important}
}

`}</style>
      {items.map((item, i) => (
        <button
          key={i}
          role="tab"
          aria-label={item}
          aria-selected={v === i}
          onClick={() => {
            set(i);
            onChange?.(i);
          }}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
