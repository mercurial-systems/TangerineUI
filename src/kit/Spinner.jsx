"use client";
import React from "react";

export default function Spinner({ color = "#91dafa", label = "Loading" } = {}) {
  return (
    <div className="f-spinner">
      <style>{`
.f-spinner { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-spinner * { box-sizing:border-box}
 .f-spinner :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-spinner button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-spinner button:active { scale:.96}
 .f-spinner { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-spinner :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-spinner button:disabled { opacity:.48; cursor:default}
.f-spinner { --acc:#91dafa}
.f-spinner section { display:flex; align-items:center; justify-content:center; gap:5px; position:relative}
.f-spinner i { display:block; background:currentColor; animation:spinner-motion 1s ease-in-out infinite}
.f-spinner i { width:42px; height:42px; background:conic-gradient(transparent,currentColor); mask:radial-gradient(transparent 55%,black 56%); border-radius:50%; animation-timing-function:linear}
.f-spinner section:before { content:""; position:absolute; width:28px; height:28px; border:1px dashed currentColor; border-radius:50%}
@keyframes spinner-motion { to { rotate:360deg}
}
 @media(prefers-reduced-motion:reduce) { .f-spinner,.f-spinner * { animation:none!important; transition:none!important}
}

`}</style>
      <section role="status" aria-label={label} style={{ color }}>
        {Array.from({ length: 1 }, (_, i) => (
          <i key={i} style={{ animationDelay: i * -0.15 + "s" }} />
        ))}
      </section>
    </div>
  );
}
