"use client";
import React from "react";

export default function Spotlight({ children = "Spotlight" } = {}) {
  return (
    <div className="f-spotlight">
      <style>{`
.f-spotlight { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-spotlight * { box-sizing:border-box}
 .f-spotlight :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-spotlight button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-spotlight button:active { scale:.96}
 .f-spotlight { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-spotlight :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-spotlight button:disabled { opacity:.48; cursor:default}
.f-spotlight { --acc:#2fe6a7}
.f-spotlight section { padding:65px; border-radius:14px; color:white; border:1px solid #ffffff40; background:radial-gradient(circle,#6244e8,transparent)}
.f-spotlight section { width:237px; height:162px; display:grid; place-items:center; padding:0; font-size:29px; font-weight:600; letter-spacing:-.055em; border-color:#ffffff24; position:relative}
.f-spotlight section:after { content:""; position:absolute; inset:0; background:radial-gradient(#fff2 .8px,transparent 1px) center/9px 9px; pointer-events:none}
.f-spotlight section { background:radial-gradient(circle,#10593f,transparent 70%); letter-spacing:-.04em; font-weight:480}
.f-spotlight section:after { background:radial-gradient(#87efb948 .7px,transparent 1px) center/6px 6px}
 @media(prefers-reduced-motion:reduce) { .f-spotlight,.f-spotlight * { animation:none!important; transition:none!important}
}

`}</style>
      <section
        onPointerMove={(e) => {
          let b = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.background =
            "radial-gradient(circle at " +
            (e.clientX - b.x) +
            "px " +
            (e.clientY - b.y) +
            "px,#10593f,transparent 70%)";
        }}
      >
        {children}
      </section>
    </div>
  );
}
