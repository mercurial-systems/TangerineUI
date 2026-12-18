"use client";
import React from "react";

export default function BlurReveal({ text = "Focus" } = {}) {
  return (
    <div className="f-blur-reveal">
      <style>{`
.f-blur-reveal { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-blur-reveal * { box-sizing:border-box}
 .f-blur-reveal :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-blur-reveal button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-blur-reveal button:active { scale:.96}
 .f-blur-reveal { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-blur-reveal :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-blur-reveal button:disabled { opacity:.48; cursor:default}
.f-blur-reveal { --acc:#e6c77b}
.f-blur-reveal { max-width:95%; line-height:1.08; text-align:center}
.f-blur-reveal strong { font:520 clamp(30px,6vw,51px)/1.12 "Inter Variable",system-ui; letter-spacing:-.068em; overflow-wrap:anywhere; max-width:100%}
.f-blur-reveal strong { font:italic 55px Georgia; color:#f5e9c5}
.f-blur-reveal span { display:inline-block; animation:blur-reveal-motion 4s both infinite}
@keyframes blur-reveal-motion { 0%,95%,100% { opacity:0; filter:blur(9px); transform:translateY(7px)}
22%,78% { opacity:1; filter:none; transform:none}
}
 @media(prefers-reduced-motion:reduce) { .f-blur-reveal,.f-blur-reveal * { animation:none!important; transition:none!important}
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
