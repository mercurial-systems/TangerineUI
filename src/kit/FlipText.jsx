"use client";
import React from "react";

export default function FlipText({ text = "Rotate" } = {}) {
  return (
    <div className="f-flip-text">
      <style>{`
.f-flip-text { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-flip-text * { box-sizing:border-box}
 .f-flip-text :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-flip-text button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-flip-text button:active { scale:.96}
 .f-flip-text { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-flip-text :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-flip-text button:disabled { opacity:.48; cursor:default}
.f-flip-text { --acc:#91dafa}
.f-flip-text { max-width:95%; line-height:1.08; text-align:center}
.f-flip-text strong { font:520 clamp(30px,6vw,51px)/1.12 "Inter Variable",system-ui; letter-spacing:-.068em; overflow-wrap:anywhere; max-width:100%}
.f-flip-text strong { color:var(--ice); perspective:450px}
.f-flip-text span { display:inline-block; animation:flip-text-motion 3.8s infinite}
@keyframes flip-text-motion { 0%,66% { transform:none}
100% { transform:rotateX(360deg)}
}
 @media(prefers-reduced-motion:reduce) { .f-flip-text,.f-flip-text * { animation:none!important; transition:none!important}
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
