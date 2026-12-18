"use client";
import React from "react";

export default function ItalicShift({ text = "Tangerine" } = {}) {
  return (
    <div className="f-italic-shift">
      <style>{`
.f-italic-shift { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-italic-shift * { box-sizing:border-box}
 .f-italic-shift :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-italic-shift button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-italic-shift button:active { scale:.96}
 .f-italic-shift { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-italic-shift :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-italic-shift button:disabled { opacity:.48; cursor:default}
.f-italic-shift { --acc:#ff995b}
.f-italic-shift { max-width:95%; line-height:1.08; text-align:center}
.f-italic-shift strong { font:520 clamp(30px,6vw,51px)/1.12 "Inter Variable",system-ui; letter-spacing:-.068em; overflow-wrap:anywhere; max-width:100%}
.f-italic-shift strong { font:47px Georgia; color:#ffe7d7}
.f-italic-shift span { display:inline-block; animation:italic-shift-motion 2.5s infinite alternate; transform-origin:bottom}
@keyframes italic-shift-motion { 60%,100% { transform:skew(-17deg); color:var(--acc)}
}
 @media(prefers-reduced-motion:reduce) { .f-italic-shift,.f-italic-shift * { animation:none!important; transition:none!important}
}

`}</style>
      <strong aria-label={text}>
        {Array.from(text, (x, i) => (
          <span
            key={i}
            aria-hidden="true"
            style={{ animationDelay: i * 0.075 - 0.8 + "s" }}
          >
            {x === " " ? " " : x}
          </span>
        ))}
      </strong>
    </div>
  );
}
