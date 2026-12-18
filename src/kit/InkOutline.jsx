"use client";
import React from "react";

export default function InkOutline({ text = "Outline" } = {}) {
  return (
    <div className="f-ink-outline">
      <style>{`
.f-ink-outline { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-ink-outline * { box-sizing:border-box}
 .f-ink-outline :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-ink-outline button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-ink-outline button:active { scale:.96}
 .f-ink-outline { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-ink-outline :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-ink-outline button:disabled { opacity:.48; cursor:default}
.f-ink-outline { --acc:#ff793e}
.f-ink-outline { max-width:95%; line-height:1.08; text-align:center}
.f-ink-outline strong { font:520 clamp(30px,6vw,51px)/1.12 "Inter Variable",system-ui; letter-spacing:-.068em; overflow-wrap:anywhere; max-width:100%}
.f-ink-outline strong { font-weight:680; color:transparent; -webkit-text-stroke:1px var(--acc); background:repeating-linear-gradient(115deg,#ff793ed0 0 1px,transparent 1px 3px); background-clip:text; animation:ink-outline-motion 2s linear infinite}
@keyframes ink-outline-motion { to { background-position:22px}
}
 @media(prefers-reduced-motion:reduce) { .f-ink-outline,.f-ink-outline * { animation:none!important; transition:none!important}
}

`}</style>
      <strong>{text}</strong>
    </div>
  );
}
