"use client";
import React from "react";

export default function DiagonalHatch({ children, height = 300 } = {}) {
  return (
    <div className="f-diagonal-hatch">
      <style>{`
.f-diagonal-hatch { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-diagonal-hatch * { box-sizing:border-box}
 .f-diagonal-hatch :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-diagonal-hatch button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-diagonal-hatch button:active { scale:.96}
 .f-diagonal-hatch { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-diagonal-hatch :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-diagonal-hatch button:disabled { opacity:.48; cursor:default}
.f-diagonal-hatch { --acc:#ff793e}
.f-diagonal-hatch { width:100%; height:100%; overflow:hidden}
.f-diagonal-hatch section { display:grid; place-items:center; isolation:isolate; width:100%; height:100%; position:relative; overflow:hidden; color:white}
.f-diagonal-hatch section>svg[aria-hidden=true] { position:absolute; pointer-events:none; width:100%; height:100%; z-index:-1}
.f-diagonal-hatch section canvas { position:absolute; width:170%; left:-35%; bottom:0; z-index:-1; pointer-events:none}
.f-diagonal-hatch section { background:radial-gradient(ellipse at top right,transparent,#090a09 77%),repeating-linear-gradient(-55deg,#ff793eaa 0 1px,#16130e 1px 6px)}
 @media(prefers-reduced-motion:reduce) { .f-diagonal-hatch,.f-diagonal-hatch * { animation:none!important; transition:none!important}
}

`}</style>
      <section style={{ minHeight: height }}>{children}</section>
    </div>
  );
}
