"use client";
import React from "react";

export default function NeonType({ text = "Midnight" } = {}) {
  return (
    <div className="f-neon-type">
      <style>{`
.f-neon-type { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-neon-type * { box-sizing:border-box}
 .f-neon-type :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-neon-type button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-neon-type button:active { scale:.96}
 .f-neon-type { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-neon-type :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-neon-type button:disabled { opacity:.48; cursor:default}
.f-neon-type { --acc:#2fe6a7}
.f-neon-type { max-width:95%; line-height:1.08; text-align:center}
.f-neon-type strong { font:520 clamp(30px,6vw,51px)/1.12 "Inter Variable",system-ui; letter-spacing:-.068em; overflow-wrap:anywhere; max-width:100%}
.f-neon-type strong { font-weight:420; color:#c2ffe9; animation:neon-type-motion 3s infinite alternate}
@keyframes neon-type-motion { 50%,100% { text-shadow:0 0 18px #2fe6a7aa,0 0 55px #2fe6a777}
}
 @media(prefers-reduced-motion:reduce) { .f-neon-type,.f-neon-type * { animation:none!important; transition:none!important}
}

`}</style>
      <strong>{text}</strong>
    </div>
  );
}
