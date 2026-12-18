"use client";
import React from "react";

export default function Sunset({ children, height = 300 } = {}) {
  return (
    <div className="f-sunset">
      <style>{`
.f-sunset { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-sunset * { box-sizing:border-box}
 .f-sunset :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-sunset button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-sunset button:active { scale:.96}
 .f-sunset { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-sunset :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-sunset button:disabled { opacity:.48; cursor:default}
.f-sunset { --acc:#ff793e}
.f-sunset { width:100%; height:100%; overflow:hidden}
.f-sunset section { display:grid; place-items:center; isolation:isolate; width:100%; height:100%; position:relative; overflow:hidden; color:white}
.f-sunset section>svg[aria-hidden=true] { position:absolute; pointer-events:none; width:100%; height:100%; z-index:-1}
.f-sunset section canvas { position:absolute; width:170%; left:-35%; bottom:0; z-index:-1; pointer-events:none}
.f-sunset section { background:radial-gradient(circle at 60% 58%,#ffe7ac 0 9%,transparent 9.5%),linear-gradient(#100f17,#912e17 40%,#ff793e 68%,#180d0a)}
.f-sunset section:before { content:""; position:absolute; inset:52% 0 0; z-index:-1; background:linear-gradient(#481a10,#0a0908); clip-path:polygon(0 10%,18% 41%,36% 24%,62% 49%,83% 29%,100% 4%,100% 100%,0 100%)}
 @media(prefers-reduced-motion:reduce) { .f-sunset,.f-sunset * { animation:none!important; transition:none!important}
}

`}</style>
      <section style={{ minHeight: height }}>{children}</section>
    </div>
  );
}
