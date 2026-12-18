"use client";
import React, { useState } from "react";
import { Check, Pin } from "lucide-react";

export default function PinToggle({ onChange } = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-pin-toggle">
      <style>{`
.f-pin-toggle { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-pin-toggle * { box-sizing:border-box}
 .f-pin-toggle :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-pin-toggle button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-pin-toggle button:active { scale:.96}
 .f-pin-toggle { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-pin-toggle :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-pin-toggle button:disabled { opacity:.48; cursor:default}
.f-pin-toggle { --acc:#e6c77b}
.f-pin-toggle button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-pin-toggle button:hover { border-color:#ffffff60; background:#181919}
.f-pin-toggle button svg { width:17px; height:17px; transition:.3s}
.f-pin-toggle button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-pin-toggle button { border:1px dashed #d8b95c77; color:var(--acc); border-radius:8px}
.f-pin-toggle button:hover svg { rotate:-32deg}
 @media(prefers-reduced-motion:reduce) { .f-pin-toggle,.f-pin-toggle * { animation:none!important; transition:none!important}
}

`}</style>
      <button
        aria-pressed={!!v}
        onClick={() => {
          set(!v);
          onChange?.(!v);
        }}
      >
        {v ? <Check size={19} fill="currentColor" /> : <Pin size={19} />}
        {v ? "Unpin" : "Pin"}
      </button>
    </div>
  );
}
