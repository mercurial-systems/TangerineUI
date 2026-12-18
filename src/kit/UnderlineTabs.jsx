"use client";
import React, { useState } from "react";

export default function UnderlineTabs({
  items = ["Overview", "Activity", "Files"],
  onChange,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-underline-tabs">
      <style>{`
.f-underline-tabs { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-underline-tabs * { box-sizing:border-box}
 .f-underline-tabs :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-underline-tabs button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-underline-tabs button:active { scale:.96}
 .f-underline-tabs { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-underline-tabs :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-underline-tabs button:disabled { opacity:.48; cursor:default}
.f-underline-tabs { --acc:#2fe6a7}
.f-underline-tabs { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-underline-tabs { padding:6px; width:auto; gap:3px}
.f-underline-tabs button { padding:10px 12px}
.f-underline-tabs button[aria-selected=true] { box-shadow:0 2px #315aff; color:#315aff}
.f-underline-tabs { letter-spacing:-.018em; font-size:13px}
.f-underline-tabs input,.f-underline-tabs select,.f-underline-tabs textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-underline-tabs :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-underline-tabs button:disabled { opacity:.55; cursor:default}
.f-underline-tabs { background:none; border:0; border-bottom:1px solid #38383e; box-shadow:none; border-radius:0; gap:15px; padding:0}
.f-underline-tabs button { font-size:14px; color:#a1a1ac; padding:13px 6px; position:relative}
.f-underline-tabs button[aria-selected=true] { color:#ded1ff; box-shadow:none}
.f-underline-tabs button[aria-selected=true]:after { content:""; position:absolute; bottom:-1px; left:0; width:100%; height:2px; background:#b99aff; box-shadow:0 -4px 18px #af87ff; animation:underline-tabs-motion .32s}
@keyframes underline-tabs-motion { from { scale:0 1}
}
.f-underline-tabs { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-underline-tabs :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-underline-tabs { border-color:var(--ln2)}
.f-underline-tabs button { font-size:13px}
.f-underline-tabs button[aria-selected=true] { border-color:var(--acc); color:var(--acc)}
.f-underline-tabs button[aria-selected=true]:after { background:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-underline-tabs,.f-underline-tabs * { animation:none!important; transition:none!important}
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
