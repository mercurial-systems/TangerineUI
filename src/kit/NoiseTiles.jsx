"use client";
import React from "react";

export default function NoiseTiles({ children, height = 300 } = {}) {
  return (
    <div className="f-noise-tiles">
      <style>{`
.f-noise-tiles { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-noise-tiles * { box-sizing:border-box}
 .f-noise-tiles :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-noise-tiles button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-noise-tiles button:active { scale:.96}
 .f-noise-tiles { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-noise-tiles :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-noise-tiles button:disabled { opacity:.48; cursor:default}
.f-noise-tiles { --acc:#b7a3ff}
.f-noise-tiles { width:100%; height:100%; overflow:hidden}
.f-noise-tiles section { display:grid; place-items:center; isolation:isolate; width:100%; height:100%; position:relative; overflow:hidden; color:white}
.f-noise-tiles section>svg[aria-hidden=true] { position:absolute; pointer-events:none; width:100%; height:100%; z-index:-1}
.f-noise-tiles section canvas { position:absolute; width:170%; left:-35%; bottom:0; z-index:-1; pointer-events:none}
.f-noise-tiles section { background:linear-gradient(125deg,#16122190,transparent),repeating-conic-gradient(#2b243c 0deg 45deg,#15121e 45deg 90deg) 0 0/24px 24px}
.f-noise-tiles .mosaic { position:absolute; inset:0; display:grid; grid-template-columns:repeat(20,1fr); gap:1px; z-index:-1}
.f-noise-tiles .mosaic i { background:var(--acc); clip-path:polygon(0 0,100% 100%,0 100%)}
 @media(prefers-reduced-motion:reduce) { .f-noise-tiles,.f-noise-tiles * { animation:none!important; transition:none!important}
}

`}</style>
      <section style={{ minHeight: height }}>
        <div className="mosaic" aria-hidden="true">
          {Array.from({ length: 240 }, (_, j) => (
            <i
              key={j}
              style={{
                opacity:
                  (Math.sin(72 * j + Math.cos(j * 4)) * 0.5 + 0.5) * 0.55,
              }}
            />
          ))}
        </div>
        {children}
      </section>
    </div>
  );
}
