"use client";
import React, { useState } from "react";
import { Pause, Play } from "lucide-react";

export default function PlayToggle({ onChange } = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-play-toggle">
      <style>{`
.f-play-toggle { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-play-toggle * { box-sizing:border-box}
 .f-play-toggle :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-play-toggle button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-play-toggle button:active { scale:.96}
 .f-play-toggle { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-play-toggle :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-play-toggle button:disabled { opacity:.48; cursor:default}
.f-play-toggle { --acc:#2fe6a7}
.f-play-toggle button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-play-toggle button:hover { border-color:#ffffff60; background:#181919}
.f-play-toggle button svg { width:17px; height:17px; transition:.3s}
.f-play-toggle button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-play-toggle button { min-width:120px; border-radius:30px; background:var(--acc); color:var(--ink)}
.f-play-toggle button[aria-pressed=true] { color:var(--acc); background:#061611}
.f-play-toggle button svg { fill:currentColor}
 @media(prefers-reduced-motion:reduce) { .f-play-toggle,.f-play-toggle * { animation:none!important; transition:none!important}
}

`}</style>
      <button
        aria-pressed={!!v}
        onClick={() => {
          set(!v);
          onChange?.(!v);
        }}
      >
        {v ? <Pause size={19} fill="currentColor" /> : <Play size={19} />}
        {v ? "Pause" : "Play"}
      </button>
    </div>
  );
}
