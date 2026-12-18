"use client";
import React from "react";

export default function SoftMesh({ children, height = 300 } = {}) {
  return (
    <div className="f-soft-mesh">
      <style>{`
.f-soft-mesh { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-soft-mesh * { box-sizing:border-box}
 .f-soft-mesh :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-soft-mesh button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-soft-mesh button:active { scale:.96}
 .f-soft-mesh { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-soft-mesh :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-soft-mesh button:disabled { opacity:.48; cursor:default}
.f-soft-mesh { --acc:#dabdff}
.f-soft-mesh { width:100%; height:100%; overflow:hidden}
.f-soft-mesh section { display:grid; place-items:center; isolation:isolate; width:100%; height:100%; position:relative; overflow:hidden; color:white}
.f-soft-mesh section>svg[aria-hidden=true] { position:absolute; pointer-events:none; width:100%; height:100%; z-index:-1}
.f-soft-mesh section canvas { position:absolute; width:170%; left:-35%; bottom:0; z-index:-1; pointer-events:none}
.f-soft-mesh section { background:radial-gradient(ellipse at 82% 6%,#f2a9f595,transparent 51%),radial-gradient(ellipse at 24% 82%,#9ef3e2aa,transparent 53%),radial-gradient(circle at 96% 95%,#676edcaa,transparent 48%),#110e19}
.f-soft-mesh section:after { content:""; position:absolute; inset:0; background:radial-gradient(#ffffff23 .8px,transparent 1px) 0 0/4px 4px; z-index:-1}
 @media(prefers-reduced-motion:reduce) { .f-soft-mesh,.f-soft-mesh * { animation:none!important; transition:none!important}
}

`}</style>
      <section style={{ minHeight: height }}>{children}</section>
    </div>
  );
}
