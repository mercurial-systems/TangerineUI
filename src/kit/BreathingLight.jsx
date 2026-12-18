"use client";
import React from "react";

export default function BreathingLight({
  color = "#2fe6a7",
  label = "Loading",
} = {}) {
  return (
    <div className="f-breathing-light">
      <style>{`
.f-breathing-light { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-breathing-light * { box-sizing:border-box}
 .f-breathing-light :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-breathing-light button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-breathing-light button:active { scale:.96}
 .f-breathing-light { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-breathing-light :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-breathing-light button:disabled { opacity:.48; cursor:default}
.f-breathing-light { --acc:#2fe6a7}
.f-breathing-light section { display:flex; align-items:center; justify-content:center; gap:5px; position:relative}
.f-breathing-light i { display:block; background:currentColor; animation:breathing-light-motion 1s ease-in-out infinite}
.f-breathing-light i { width:12px; height:12px; border-radius:50%; animation-duration:2s}
@keyframes breathing-light-motion { 0% { box-shadow:0 0 0 0 currentColor}
100% { box-shadow:0 0 0 25px transparent}
}
.f-breathing-light section:after { position:absolute; content:""; width:38px; height:38px; border-radius:50%; border:1px solid #2fe6a733}
 @media(prefers-reduced-motion:reduce) { .f-breathing-light,.f-breathing-light * { animation:none!important; transition:none!important}
}

`}</style>
      <section role="status" aria-label={label} style={{ color }}>
        {Array.from({ length: 1 }, (_, i) => (
          <i key={i} style={{ animationDelay: i * -0.15 + "s" }} />
        ))}
      </section>
    </div>
  );
}
