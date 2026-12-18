"use client";
import React from "react";

export default function Bloom({ color = "#ff995b" } = {}) {
  return (
    <div className="f-bloom">
      <style>{`
.f-bloom { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-bloom * { box-sizing:border-box}
 .f-bloom :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-bloom button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-bloom button:active { scale:.96}
 .f-bloom { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-bloom :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-bloom button:disabled { opacity:.48; cursor:default}
.f-bloom { --acc:#ff995b}
.f-bloom { height:200px; gap:5px; }
.f-bloom i { position:absolute; animation:bloom-motion 2.6s ease-in-out infinite alternate; animation-delay:calc(var(--i)*-.18s); height:120px; width:55px; border-radius:100%; border:1px solid; rotate:calc(var(--i)*15deg)}
@keyframes bloom-motion { to { scale:.6 1.5}
}
.f-bloom i { background:linear-gradient(180deg,#ff79b81f,#fca97012,#ffcc792e); filter:hue-rotate(calc(var(--i)*6deg)); mix-blend-mode:screen; opacity:.86}
.f-bloom i { border-width:1px; filter:none; box-shadow:none; background:transparent; border-color:currentColor; mix-blend-mode:screen}
.f-bloom i:nth-child(3n) { border-color:#fddd98}
 @media(prefers-reduced-motion:reduce) { .f-bloom,.f-bloom * { animation:none!important; transition:none!important}
}

`}</style>
      {Array.from({ length: 12 }, (_, i) => (
        <i key={i} style={{ "--i": i, color }} />
      ))}
    </div>
  );
}
