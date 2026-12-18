"use client";
import React from "react";

export default function GlitchType({ text = "Signal" } = {}) {
  return (
    <div className="f-glitch-type">
      <style>{`
.f-glitch-type { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-glitch-type * { box-sizing:border-box}
 .f-glitch-type :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-glitch-type button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-glitch-type button:active { scale:.96}
 .f-glitch-type { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-glitch-type :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-glitch-type button:disabled { opacity:.48; cursor:default}
.f-glitch-type { --acc:#b7a3ff}
.f-glitch-type { max-width:95%; line-height:1.08; text-align:center}
.f-glitch-type strong { font:520 clamp(30px,6vw,51px)/1.12 "Inter Variable",system-ui; letter-spacing:-.068em; overflow-wrap:anywhere; max-width:100%}
.f-glitch-type strong { font:700 44px var(--mono); text-transform:uppercase; animation:glitch-type-motion 3s steps(1) infinite}
@keyframes glitch-type-motion { 0%,62%,69%,100% { text-shadow:1px 0 var(--acc)}
64%,68% { text-shadow:5px 0 #2fe6a7,-4px 0 var(--acc); translate:-2px}
66% { translate:3px; transform:skew(5deg)}
}
 @media(prefers-reduced-motion:reduce) { .f-glitch-type,.f-glitch-type * { animation:none!important; transition:none!important}
}

`}</style>
      <strong>{text}</strong>
    </div>
  );
}
