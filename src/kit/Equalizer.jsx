"use client";
import React from "react";

export default function Equalizer({
  color = "#91dafa",
  label = "Loading",
} = {}) {
  return (
    <div className="f-equalizer">
      <style>{`
.f-equalizer { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-equalizer * { box-sizing:border-box}
 .f-equalizer :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-equalizer button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-equalizer button:active { scale:.96}
 .f-equalizer { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-equalizer :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-equalizer button:disabled { opacity:.48; cursor:default}
.f-equalizer { --acc:#91dafa}
.f-equalizer section { display:flex; align-items:center; justify-content:center; gap:5px; position:relative}
.f-equalizer i { display:block; background:currentColor; animation:equalizer-motion 1s ease-in-out infinite}
.f-equalizer section { gap:3px}
.f-equalizer i { width:3px; height:34px; animation-duration:.85s}
@keyframes equalizer-motion { 0%,100% { scale:1 .16}
50% { scale:1 1}
}
 @media(prefers-reduced-motion:reduce) { .f-equalizer,.f-equalizer * { animation:none!important; transition:none!important}
}

`}</style>
      <section role="status" aria-label={label} style={{ color }}>
        {Array.from({ length: 13 }, (_, i) => (
          <i key={i} style={{ animationDelay: i * -0.15 + "s" }} />
        ))}
      </section>
    </div>
  );
}
