"use client";
import React from "react";

export default function RetroRays({ children, height = 300 } = {}) {
  return (
    <div className="f-retro-rays">
      <style>{`
.f-retro-rays { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-retro-rays * { box-sizing:border-box}
 .f-retro-rays :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-retro-rays button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-retro-rays button:active { scale:.96}
 .f-retro-rays { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-retro-rays :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-retro-rays button:disabled { opacity:.48; cursor:default}
.f-retro-rays { --acc:#ff995b}
.f-retro-rays { width:100%; height:100%; overflow:hidden}
.f-retro-rays section { display:grid; place-items:center; isolation:isolate; width:100%; height:100%; position:relative; overflow:hidden; color:white}
.f-retro-rays section>svg[aria-hidden=true] { position:absolute; pointer-events:none; width:100%; height:100%; z-index:-1}
.f-retro-rays section canvas { position:absolute; width:170%; left:-35%; bottom:0; z-index:-1; pointer-events:none}
.f-retro-rays section { background:radial-gradient(circle at 50% 70%,#ffc37f 0 9%,transparent 9.5%),radial-gradient(ellipse at 50% 70%,transparent,#170905 95%),repeating-conic-gradient(at 50% 70%,#c5521a 0 6deg,#35160c 6deg 12deg)}
 @media(prefers-reduced-motion:reduce) { .f-retro-rays,.f-retro-rays * { animation:none!important; transition:none!important}
}

`}</style>
      <section style={{ minHeight: height }}>{children}</section>
    </div>
  );
}
