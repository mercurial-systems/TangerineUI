"use client";
import React from "react";

export default function TopographicRings({ children, height = 300 } = {}) {
  const id = React.useId();
  return (
    <div className="f-topographic-rings">
      <style>{`
.f-topographic-rings { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-topographic-rings * { box-sizing:border-box}
 .f-topographic-rings :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-topographic-rings button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-topographic-rings button:active { scale:.96}
 .f-topographic-rings { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-topographic-rings :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-topographic-rings button:disabled { opacity:.48; cursor:default}
.f-topographic-rings { --acc:#2fe6a7}
.f-topographic-rings { width:100%; height:100%; overflow:hidden}
.f-topographic-rings section { display:grid; place-items:center; isolation:isolate; width:100%; height:100%; position:relative; overflow:hidden; color:white}
.f-topographic-rings section>svg[aria-hidden=true] { position:absolute; pointer-events:none; width:100%; height:100%; z-index:-1}
.f-topographic-rings section canvas { position:absolute; width:170%; left:-35%; bottom:0; z-index:-1; pointer-events:none}
.f-topographic-rings section { background:#03110e}
.f-topographic-rings section i { position:absolute; inset:-22%; z-index:-1; background:repeating-radial-gradient(ellipse at 45% 46%,transparent 0 8px,#64dfae7a 8.5px 9px)}
 @media(prefers-reduced-motion:reduce) { .f-topographic-rings,.f-topographic-rings * { animation:none!important; transition:none!important}
}

`}</style>
      <section style={{ minHeight: height }}>
        <svg aria-hidden="true">
          <defs>
            <filter id={id}>
              <feTurbulence
                type="fractalNoise"
                baseFrequency=".009"
                numOctaves="2"
                result="texture"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="texture"
                scale="100"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
        <i style={{ filter: "url(#" + id + ")" }} />
        {children}
      </section>
    </div>
  );
}
