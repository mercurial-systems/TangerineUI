"use client";
import React from "react";

export default function KineticShadow({ text = "Offset" } = {}) {
  return (
    <div className="f-kinetic-shadow">
      <style>{`
.f-kinetic-shadow { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-kinetic-shadow * { box-sizing:border-box}
 .f-kinetic-shadow :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-kinetic-shadow button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-kinetic-shadow button:active { scale:.96}
 .f-kinetic-shadow { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-kinetic-shadow :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-kinetic-shadow button:disabled { opacity:.48; cursor:default}
.f-kinetic-shadow { --acc:#ff793e}
.f-kinetic-shadow { max-width:95%; line-height:1.08; text-align:center}
.f-kinetic-shadow strong { font:520 clamp(30px,6vw,51px)/1.12 "Inter Variable",system-ui; letter-spacing:-.068em; overflow-wrap:anywhere; max-width:100%}
.f-kinetic-shadow strong { font-weight:690; animation:kinetic-shadow-motion 2s infinite alternate}
@keyframes kinetic-shadow-motion { 0% { text-shadow:1px 2px #ff793e}
100% { text-shadow:3px 4px #ff793e,6px 8px #863819,9px 12px #472211}
}
 @media(prefers-reduced-motion:reduce) { .f-kinetic-shadow,.f-kinetic-shadow * { animation:none!important; transition:none!important}
}

`}</style>
      <strong>{text}</strong>
    </div>
  );
}
