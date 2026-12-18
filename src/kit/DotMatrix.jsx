"use client";
import React from "react";

export default function DotMatrix({ children, height = 300 } = {}) {
  return (
    <div className="f-dot-matrix">
      <style>{`
.f-dot-matrix { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-dot-matrix * { box-sizing:border-box}
 .f-dot-matrix :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-dot-matrix button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-dot-matrix button:active { scale:.96}
 .f-dot-matrix { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-dot-matrix :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-dot-matrix button:disabled { opacity:.48; cursor:default}
.f-dot-matrix { --acc:#2fe6a7}
.f-dot-matrix { width:100%; height:100%; overflow:hidden}
.f-dot-matrix section { display:grid; place-items:center; isolation:isolate; width:100%; height:100%; position:relative; overflow:hidden; color:white}
.f-dot-matrix section>svg[aria-hidden=true] { position:absolute; pointer-events:none; width:100%; height:100%; z-index:-1}
.f-dot-matrix section canvas { position:absolute; width:170%; left:-35%; bottom:0; z-index:-1; pointer-events:none}
.f-dot-matrix section { background:radial-gradient(ellipse at 65% 40%,transparent,#040a08 80%),radial-gradient(#56c69f 1px,transparent 1.2px) 0 0/14px 14px,#06100d}
 @media(prefers-reduced-motion:reduce) { .f-dot-matrix,.f-dot-matrix * { animation:none!important; transition:none!important}
}

`}</style>
      <section style={{ minHeight: height }}>{children}</section>
    </div>
  );
}
