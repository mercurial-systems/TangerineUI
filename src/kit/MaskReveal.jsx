"use client";
import React from "react";

export default function MaskReveal({ text = "Uncover" } = {}) {
  return (
    <div className="f-mask-reveal">
      <style>{`
.f-mask-reveal { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-mask-reveal * { box-sizing:border-box}
 .f-mask-reveal :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-mask-reveal button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-mask-reveal button:active { scale:.96}
 .f-mask-reveal { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-mask-reveal :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-mask-reveal button:disabled { opacity:.48; cursor:default}
.f-mask-reveal { --acc:#ff995b}
.f-mask-reveal { max-width:95%; line-height:1.08; text-align:center}
.f-mask-reveal strong { font:520 clamp(30px,6vw,51px)/1.12 "Inter Variable",system-ui; letter-spacing:-.068em; overflow-wrap:anywhere; max-width:100%}
.f-mask-reveal strong { font:italic 50px Georgia; color:var(--acc); animation:mask-reveal-motion 4s -.9s infinite}
@keyframes mask-reveal-motion { 0%,100% { clip-path:inset(0 100% 0 0)}
30%,74% { clip-path:inset(0)}
95% { clip-path:inset(0 0 0 100%)}
}
 @media(prefers-reduced-motion:reduce) { .f-mask-reveal,.f-mask-reveal * { animation:none!important; transition:none!important}
}

`}</style>
      <strong>{text}</strong>
    </div>
  );
}
