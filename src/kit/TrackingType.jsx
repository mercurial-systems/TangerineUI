"use client";
import React from "react";

export default function TrackingType({ text = "Expand" } = {}) {
  return (
    <div className="f-tracking-type">
      <style>{`
.f-tracking-type { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-tracking-type * { box-sizing:border-box}
 .f-tracking-type :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-tracking-type button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-tracking-type button:active { scale:.96}
 .f-tracking-type { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-tracking-type :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-tracking-type button:disabled { opacity:.48; cursor:default}
.f-tracking-type { --acc:#91dafa}
.f-tracking-type { max-width:95%; line-height:1.08; text-align:center}
.f-tracking-type strong { font:520 clamp(30px,6vw,51px)/1.12 "Inter Variable",system-ui; letter-spacing:-.068em; overflow-wrap:anywhere; max-width:100%}
.f-tracking-type strong { font:500 30px var(--mono); color:var(--ice); text-transform:uppercase; animation:tracking-type-motion 3s alternate infinite}
@keyframes tracking-type-motion { to { letter-spacing:.36em}
}
 @media(prefers-reduced-motion:reduce) { .f-tracking-type,.f-tracking-type * { animation:none!important; transition:none!important}
}

`}</style>
      <strong>{text}</strong>
    </div>
  );
}
