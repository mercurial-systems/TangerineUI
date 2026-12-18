"use client";
import React from "react";
import { Headphones } from "lucide-react";

export default function GlassPill({ label = "Listen", onClick } = {}) {
  return (
    <div className="f-glass-pill">
      <style>{`
.f-glass-pill { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-glass-pill * { box-sizing:border-box}
 .f-glass-pill :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-glass-pill button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-glass-pill button:active { scale:.96}
 .f-glass-pill { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-glass-pill :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-glass-pill button:disabled { opacity:.48; cursor:default}
.f-glass-pill { --acc:#b6a5ff}
.f-glass-pill button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-glass-pill button:hover { border-color:#ffffff60; background:#181919}
.f-glass-pill button svg { width:17px; height:17px; transition:.3s}
.f-glass-pill button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-glass-pill button { border-radius:28px; background:#ffffff10; backdrop-filter:blur(12px); color:white}
.f-glass-pill button svg { color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-glass-pill,.f-glass-pill * { animation:none!important; transition:none!important}
}

`}</style>
      <button onClick={onClick}>
        {label}
        <Headphones size={18} />
      </button>
    </div>
  );
}
