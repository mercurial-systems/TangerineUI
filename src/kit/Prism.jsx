"use client";
import React from "react";

export default function Prism({ children, height = 300 } = {}) {
  return (
    <div className="f-prism">
      <style>{`
.f-prism { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-prism * { box-sizing:border-box}
 .f-prism :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-prism button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-prism button:active { scale:.96}
 .f-prism { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-prism :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-prism button:disabled { opacity:.48; cursor:default}
.f-prism { --acc:#dabdff}
.f-prism { width:100%; height:100%; overflow:hidden}
.f-prism section { display:grid; place-items:center; isolation:isolate; width:100%; height:100%; position:relative; overflow:hidden; color:white}
.f-prism section>svg[aria-hidden=true] { position:absolute; pointer-events:none; width:100%; height:100%; z-index:-1}
.f-prism section canvas { position:absolute; width:170%; left:-35%; bottom:0; z-index:-1; pointer-events:none}
.f-prism section { background:repeating-conic-gradient(from 23deg at 32% 65%,#ffffff0d 0deg,transparent 3deg),conic-gradient(at 32% 65%,#101115,#354d4b,#9ef3e2,#a9b8ff,#181921,#f2a9f5,#ffd6a0,#101115)}
.f-prism section .etch { opacity:.35; color:white; transform:scale(1.8) rotate(-22deg)}
 @media(prefers-reduced-motion:reduce) { .f-prism,.f-prism * { animation:none!important; transition:none!important}
}

`}</style>
      <section style={{ minHeight: height }}>
        <svg className="etch" aria-hidden="true" viewBox="0 0 300 130">
          {Array.from({ length: 46 }, (_, n) => (
            <ellipse
              key={n}
              cx={95 + n * 4}
              cy={76 + 25 * Math.cos(n * 0.13)}
              rx={76}
              ry={40}
              transform={"rotate(" + n * 3 + " " + (95 + n * 4) + " 76)"}
              stroke="currentColor"
              strokeWidth=".6"
              fill="none"
            />
          ))}
        </svg>
        {children}
      </section>
    </div>
  );
}
