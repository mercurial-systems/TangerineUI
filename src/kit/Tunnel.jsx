"use client";
import React from "react";

export default function Tunnel({ color = "#ff793e" } = {}) {
  return (
    <div className="f-tunnel">
      <style>{`
.f-tunnel { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-tunnel * { box-sizing:border-box}
 .f-tunnel :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-tunnel button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-tunnel button:active { scale:.96}
 .f-tunnel { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-tunnel :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-tunnel button:disabled { opacity:.48; cursor:default}
.f-tunnel { --acc:#ff793e}
.f-tunnel { height:200px; gap:5px; }
.f-tunnel i { position:absolute; animation:tunnel-motion 2.6s ease-in-out infinite alternate; animation-delay:calc(var(--i)*-.18s); height:156px; width:156px; border:2px solid; border-radius:20px}
@keyframes tunnel-motion { to { rotate:115deg; scale:.1; opacity:.2}
}
.f-tunnel i { width:177px; height:177px; border-width:1px; filter:hue-rotate(calc(var(--i)*-5deg)); animation-direction:normal; animation-delay:calc(var(--i)*-.21s); box-shadow:0 0 14px #8667ff33,inset 0 0 11px #7666ff33}
.f-tunnel i { border-radius:3px; box-shadow:none; filter:none; border-width:1px}
.f-tunnel i:nth-child(3n) { border-style:dashed}
 @media(prefers-reduced-motion:reduce) { .f-tunnel,.f-tunnel * { animation:none!important; transition:none!important}
}

`}</style>
      {Array.from({ length: 12 }, (_, i) => (
        <i key={i} style={{ "--i": i, color }} />
      ))}
    </div>
  );
}
