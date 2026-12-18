"use client";
import React, { useState } from "react";
import { Unlock, Lock } from "lucide-react";

export default function LockControl({ onChange } = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-lock-control">
      <style>{`
.f-lock-control { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-lock-control * { box-sizing:border-box}
 .f-lock-control :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-lock-control button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-lock-control button:active { scale:.96}
 .f-lock-control { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-lock-control :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-lock-control button:disabled { opacity:.48; cursor:default}
.f-lock-control { --acc:#2fe6a7}
.f-lock-control button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-lock-control button:hover { border-color:#ffffff60; background:#181919}
.f-lock-control button svg { width:17px; height:17px; transition:.3s}
.f-lock-control button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-lock-control button svg { box-sizing:content-box; padding-right:11px; border-right:1px solid var(--ln3)}
.f-lock-control button:after { content:""; width:6px; height:6px; background:var(--acc); border-radius:6px; margin-left:12px}
.f-lock-control button[aria-pressed=true]:after { background:#005532}
 @media(prefers-reduced-motion:reduce) { .f-lock-control,.f-lock-control * { animation:none!important; transition:none!important}
}

`}</style>
      <button
        aria-pressed={!!v}
        onClick={() => {
          set(!v);
          onChange?.(!v);
        }}
      >
        {v ? <Unlock size={19} fill="currentColor" /> : <Lock size={19} />}
        {v ? "Unlock" : "Lock"}
      </button>
    </div>
  );
}
