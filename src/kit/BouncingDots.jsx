"use client";
import React from "react";

export default function BouncingDots({
  color = "#2fe6a7",
  label = "Loading",
} = {}) {
  return (
    <div className="f-bouncing-dots">
      <style>{`
.f-bouncing-dots { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-bouncing-dots * { box-sizing:border-box}
 .f-bouncing-dots :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-bouncing-dots button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-bouncing-dots button:active { scale:.96}
 .f-bouncing-dots { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-bouncing-dots :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-bouncing-dots button:disabled { opacity:.48; cursor:default}
.f-bouncing-dots { --acc:#2fe6a7}
.f-bouncing-dots section { display:flex; align-items:center; justify-content:center; gap:5px; position:relative}
.f-bouncing-dots i { display:block; background:currentColor; animation:bouncing-dots-motion 1s ease-in-out infinite}
.f-bouncing-dots i { width:8px; height:8px; border-radius:50%; animation-duration:1.2s}
@keyframes bouncing-dots-motion { 0%,60%,100% { transform:translateY(0); opacity:.3}
32% { transform:translateY(-9px); opacity:1}
}
 @media(prefers-reduced-motion:reduce) { .f-bouncing-dots,.f-bouncing-dots * { animation:none!important; transition:none!important}
}

`}</style>
      <section role="status" aria-label={label} style={{ color }}>
        {Array.from({ length: 3 }, (_, i) => (
          <i key={i} style={{ animationDelay: i * -0.15 + "s" }} />
        ))}
      </section>
    </div>
  );
}
