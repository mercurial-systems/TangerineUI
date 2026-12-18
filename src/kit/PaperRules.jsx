"use client";
import React from "react";

export default function PaperRules({ children, height = 300 } = {}) {
  return (
    <div className="f-paper-rules">
      <style>{`
.f-paper-rules { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-paper-rules * { box-sizing:border-box}
 .f-paper-rules :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-paper-rules button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-paper-rules button:active { scale:.96}
 .f-paper-rules { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-paper-rules :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-paper-rules button:disabled { opacity:.48; cursor:default}
.f-paper-rules { --acc:#bdd4ff}
.f-paper-rules { width:100%; height:100%; overflow:hidden}
.f-paper-rules section { display:grid; place-items:center; isolation:isolate; width:100%; height:100%; position:relative; overflow:hidden; color:white}
.f-paper-rules section>svg[aria-hidden=true] { position:absolute; pointer-events:none; width:100%; height:100%; z-index:-1}
.f-paper-rules section canvas { position:absolute; width:170%; left:-35%; bottom:0; z-index:-1; pointer-events:none}
.f-paper-rules section { background:linear-gradient(90deg,transparent 14%,#e997785c 14% calc(14% + 1px),transparent 0),repeating-linear-gradient(#111315 0 23px,#293135 23px 24px)}
 @media(prefers-reduced-motion:reduce) { .f-paper-rules,.f-paper-rules * { animation:none!important; transition:none!important}
}

`}</style>
      <section style={{ minHeight: height }}>{children}</section>
    </div>
  );
}
