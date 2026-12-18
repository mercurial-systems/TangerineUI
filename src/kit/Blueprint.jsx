"use client";
import React from "react";

export default function Blueprint({ children, height = 300 } = {}) {
  return (
    <div className="f-blueprint">
      <style>{`
.f-blueprint { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-blueprint * { box-sizing:border-box}
 .f-blueprint :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-blueprint button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-blueprint button:active { scale:.96}
 .f-blueprint { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-blueprint :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-blueprint button:disabled { opacity:.48; cursor:default}
.f-blueprint { --acc:#91dafa}
.f-blueprint { width:100%; height:100%; overflow:hidden}
.f-blueprint section { display:grid; place-items:center; isolation:isolate; width:100%; height:100%; position:relative; overflow:hidden; color:white}
.f-blueprint section>svg[aria-hidden=true] { position:absolute; pointer-events:none; width:100%; height:100%; z-index:-1}
.f-blueprint section canvas { position:absolute; width:170%; left:-35%; bottom:0; z-index:-1; pointer-events:none}
.f-blueprint section { background:linear-gradient(#91dafa24 1px,transparent 1px) 0 0/56px 56px,linear-gradient(90deg,#91dafa24 1px,transparent 1px) 0 0/56px 56px,repeating-linear-gradient(#8acfff11 0 1px,transparent 1px 14px),repeating-linear-gradient(90deg,#8acfff11 0 1px,transparent 1px 14px),#091826}
 @media(prefers-reduced-motion:reduce) { .f-blueprint,.f-blueprint * { animation:none!important; transition:none!important}
}

`}</style>
      <section style={{ minHeight: height }}>{children}</section>
    </div>
  );
}
