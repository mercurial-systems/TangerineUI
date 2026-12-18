"use client";
import React from "react";

export default function VaporHorizon({ children, height = 300 } = {}) {
  return (
    <div className="f-vapor-horizon">
      <style>{`
.f-vapor-horizon { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-vapor-horizon * { box-sizing:border-box}
 .f-vapor-horizon :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-vapor-horizon button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-vapor-horizon button:active { scale:.96}
 .f-vapor-horizon { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-vapor-horizon :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-vapor-horizon button:disabled { opacity:.48; cursor:default}
.f-vapor-horizon { --acc:#b6a5ff}
.f-vapor-horizon { width:100%; height:100%; overflow:hidden}
.f-vapor-horizon section { display:grid; place-items:center; isolation:isolate; width:100%; height:100%; position:relative; overflow:hidden; color:white}
.f-vapor-horizon section>svg[aria-hidden=true] { position:absolute; pointer-events:none; width:100%; height:100%; z-index:-1}
.f-vapor-horizon section canvas { position:absolute; width:170%; left:-35%; bottom:0; z-index:-1; pointer-events:none}
.f-vapor-horizon section { background:radial-gradient(circle at 50% 53%,#ebd8ff 0 11%,transparent 11.5%),linear-gradient(#0a0814,#443173 39%,#b6a5ff 56%,#100d19 57%)}
.f-vapor-horizon section:before { content:""; position:absolute; inset:57% -10% -50%; transform-origin:top; transform:perspective(120px) rotateX(52deg); background:repeating-linear-gradient(#b6a5ff50 0 1px,transparent 1px 20px),repeating-linear-gradient(90deg,#b6a5ff50 0 1px,transparent 1px 25px),#100d19; z-index:-1}
 @media(prefers-reduced-motion:reduce) { .f-vapor-horizon,.f-vapor-horizon * { animation:none!important; transition:none!important}
}

`}</style>
      <section style={{ minHeight: height }}>{children}</section>
    </div>
  );
}
