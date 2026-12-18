"use client";
import React from "react";

export default function WireGlobe({ color = "#91dafa" } = {}) {
  return (
    <div className="f-wire-globe">
      <style>{`
.f-wire-globe { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-wire-globe * { box-sizing:border-box}
 .f-wire-globe :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-wire-globe button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-wire-globe button:active { scale:.96}
 .f-wire-globe { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-wire-globe :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-wire-globe button:disabled { opacity:.48; cursor:default}
.f-wire-globe { --acc:#91dafa}
.f-wire-globe svg { rotate:-22deg}
.f-wire-globe ellipse { animation:wire-globe-motion 4s linear infinite}
@keyframes wire-globe-motion { to { transform:rotateY(180deg)}
}
.f-wire-globe svg { filter:drop-shadow(0 0 7px #32bfff80); background:radial-gradient(ellipse at 35% 30%,#8de2ff38,#0b345838 64%,#54c6ff6b); border-radius:50%}
.f-wire-globe:before { content:""; position:absolute; inset:0; pointer-events:none; border:1px solid var(--ln); border-radius:50%}
.f-wire-globe svg { filter:none; stroke-width:.75px}
.f-wire-globe svg path { stroke-dasharray:2 3}
.f-wire-globe svg circle { stroke-width:1.5px}
 @media(prefers-reduced-motion:reduce) { .f-wire-globe,.f-wire-globe * { animation:none!important; transition:none!important}
}

`}</style>
      <svg width="180" viewBox="-101 -101 202 202" fill="none" stroke={color}>
        <circle r="100" />
        {Array.from({ length: 12 }, (_, i) => (
          <ellipse
            key={i}
            rx="100"
            ry="100"
            style={{ animationDelay: -i / 3 + "s" }}
          />
        ))}
        {[-80, -60, -40, -20, 0, 20, 40, 60, 80].map((y) => (
          <path
            key={y}
            d={
              "M" +
              -Math.sqrt(10000 - y * y) +
              " " +
              y +
              " H" +
              Math.sqrt(10000 - y * y)
            }
          />
        ))}
        <circle cx="41" cy="-40" r="4" fill={color} />
        <circle cx="-72" cy="20" r="3" fill={color} />
        <path d="M-72 20 Q-55 -92 41 -40" stroke="white" strokeWidth="1.7" />
      </svg>
    </div>
  );
}
