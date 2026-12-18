"use client";
import React from "react";

export default function FoldedNote({
  title = "To remember",
  children = "Keep a little room for play.",
} = {}) {
  return (
    <div className="f-folded-note">
      <style>{`
.f-folded-note { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-folded-note * { box-sizing:border-box}
 .f-folded-note :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-folded-note button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-folded-note button:active { scale:.96}
 .f-folded-note { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-folded-note :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-folded-note button:disabled { opacity:.48; cursor:default}
.f-folded-note { --acc:#e6c77b}
.f-folded-note { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-folded-note small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-folded-note strong { letter-spacing:-.045em; font-weight:520}
.f-folded-note b { font-weight:550}
.f-folded-note input { accent-color:var(--acc)}
.f-folded-note { width:min(304px,92%); display:flex; flex-direction:column; align-items:stretch; gap:14px; overflow:hidden}
.f-folded-note section { display:flex; justify-content:space-between; gap:9px; align-items:center}
.f-folded-note a { color:var(--tx); text-decoration:none}
.f-folded-note a:hover { color:var(--acc)}
.f-folded-note strong { font-size:24px}
.f-folded-note img { object-fit:cover; width:100%; border-radius:7px}
.f-folded-note { clip-path:polygon(0 0,100% 0,100% calc(100% - 28px),calc(100% - 28px) 100%,0 100%); border-radius:5px; background:#201e17; width:238px; height:180px; padding:23px; justify-content:flex-start}
.f-folded-note:after { content:""; position:absolute; bottom:0; right:0; border:14px solid #78673c}
.f-folded-note strong { color:var(--acc); font-size:19px}
.f-folded-note p { margin:0; line-height:26px; background:repeating-linear-gradient(transparent 0 25px,#ffffff19 25px 26px)}
 @media(prefers-reduced-motion:reduce) { .f-folded-note,.f-folded-note * { animation:none!important; transition:none!important}
}

`}</style>
      <strong>{title}</strong>
      <p>{children}</p>
    </div>
  );
}
