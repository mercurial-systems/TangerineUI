"use client";
import React from "react";

export default function FadingSquares({
  color = "#2fe6a7",
  label = "Loading",
} = {}) {
  return (
    <div className="f-fading-squares">
      <style>{`
.f-fading-squares { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-fading-squares * { box-sizing:border-box}
 .f-fading-squares :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-fading-squares button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-fading-squares button:active { scale:.96}
 .f-fading-squares { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-fading-squares :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-fading-squares button:disabled { opacity:.48; cursor:default}
.f-fading-squares { --acc:#2fe6a7}
.f-fading-squares section { display:flex; align-items:center; justify-content:center; gap:5px; position:relative}
.f-fading-squares i { display:block; background:currentColor; animation:fading-squares-motion 1s ease-in-out infinite}
.f-fading-squares section { display:grid; grid-template-columns:repeat(3,10px); gap:3px}
.f-fading-squares i { height:10px; border-radius:2px; animation-duration:1.8s}
@keyframes fading-squares-motion { 0%,100% { opacity:.1}
50% { opacity:1}
}
 @media(prefers-reduced-motion:reduce) { .f-fading-squares,.f-fading-squares * { animation:none!important; transition:none!important}
}

`}</style>
      <section role="status" aria-label={label} style={{ color }}>
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} style={{ animationDelay: i * -0.15 + "s" }} />
        ))}
      </section>
    </div>
  );
}
