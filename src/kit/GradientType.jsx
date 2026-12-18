"use client";
import React from "react";

export default function GradientType({ text = "Spectrum" } = {}) {
  return (
    <div className="f-gradient-type">
      <style>{`
.f-gradient-type { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-gradient-type * { box-sizing:border-box}
 .f-gradient-type :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-gradient-type button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-gradient-type button:active { scale:.96}
 .f-gradient-type { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-gradient-type :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-gradient-type button:disabled { opacity:.48; cursor:default}
.f-gradient-type { --acc:#dabdff}
.f-gradient-type { max-width:95%; line-height:1.08; text-align:center}
.f-gradient-type strong { font:520 clamp(30px,6vw,51px)/1.12 "Inter Variable",system-ui; letter-spacing:-.068em; overflow-wrap:anywhere; max-width:100%}
.f-gradient-type strong { background:linear-gradient(100deg,#9ef3e2,#a9b8ff,#f2a9f5,#ffd6a0,#9ef3e2) 0/200%; background-clip:text; color:transparent; animation:gradient-type-motion 5s alternate infinite}
@keyframes gradient-type-motion { to { background-position:100%}
}
 @media(prefers-reduced-motion:reduce) { .f-gradient-type,.f-gradient-type * { animation:none!important; transition:none!important}
}

`}</style>
      <strong>{text}</strong>
    </div>
  );
}
