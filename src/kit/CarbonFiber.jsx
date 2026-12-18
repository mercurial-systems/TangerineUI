"use client";
import React from "react";

export default function CarbonFiber({ children, height = 300 } = {}) {
  return (
    <div className="f-carbon-fiber">
      <style>{`
.f-carbon-fiber { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-carbon-fiber * { box-sizing:border-box}
 .f-carbon-fiber :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-carbon-fiber button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-carbon-fiber button:active { scale:.96}
 .f-carbon-fiber { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-carbon-fiber :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-carbon-fiber button:disabled { opacity:.48; cursor:default}
.f-carbon-fiber { --acc:#2fe6a7}
.f-carbon-fiber { width:100%; height:100%; overflow:hidden}
.f-carbon-fiber section { display:grid; place-items:center; isolation:isolate; width:100%; height:100%; position:relative; overflow:hidden; color:white}
.f-carbon-fiber section>svg[aria-hidden=true] { position:absolute; pointer-events:none; width:100%; height:100%; z-index:-1}
.f-carbon-fiber section canvas { position:absolute; width:170%; left:-35%; bottom:0; z-index:-1; pointer-events:none}
.f-carbon-fiber section { background:linear-gradient(135deg,#000a,transparent,#000b),repeating-linear-gradient(45deg,#ffffff0a 0 1px,transparent 1px 3px),conic-gradient(#171818 25%,#0a0b0b 0 50%,#242625 0 75%,#0b0b0b 0) 0 0/14px 14px}
 @media(prefers-reduced-motion:reduce) { .f-carbon-fiber,.f-carbon-fiber * { animation:none!important; transition:none!important}
}

`}</style>
      <section style={{ minHeight: height }}>{children}</section>
    </div>
  );
}
