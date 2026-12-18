"use client";
import React, { useState } from "react";

const cn = (...tokens) => tokens.filter(Boolean).join(" ");
function Meter({ v, className, color }) {
  return (
    <div className={cn("meter", className)}>
      <i
        style={{
          width: `${Math.max(0, Math.min(1, v)) * 100}%`,
          background: color,
        }}
      />
    </div>
  );
}

export default function CharacterCount({ limit = 140, onChange } = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-character-count">
      <style>{`
.f-character-count { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-character-count * { box-sizing:border-box}
 .f-character-count :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-character-count button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-character-count button:active { scale:.96}
 .f-character-count { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-character-count :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-character-count button:disabled { opacity:.48; cursor:default}
.f-character-count .meter { height:5px; border-radius:4px; background:#262828; overflow:hidden}
.f-character-count .meter i { display:block; height:100%; background:var(--acc); transition:width .35s}
.f-character-count { --acc:#9ee1c8}
.f-character-count { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-character-count { flex-direction:column; align-items:stretch}
.f-character-count input,.f-character-count select,.f-character-count textarea { width:100%; border:1px solid #49494f; border-radius:9px; background:#131316; padding:10px; accent-color:#85b1ff}
.f-character-count label { display:grid; gap:8px; width:100%}
.f-character-count { letter-spacing:-.018em; font-size:13px}
.f-character-count input,.f-character-count select,.f-character-count textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-character-count :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-character-count button:disabled { opacity:.55; cursor:default}
.f-character-count textarea { background:transparent; border:none; padding:2px; min-height:80px; resize:vertical}
.f-character-count small { display:flex; align-items:center; justify-content:end; gap:8px; color:#aaa; border-top:1px solid #ffffff12; padding-top:11px; font-variant-numeric:tabular-nums}
.f-character-count i { display:block; width:15px; aspect-ratio:1; border-radius:50%; mask:radial-gradient(circle,transparent 42%,black 44%)}
.f-character-count { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-character-count :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-character-count { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-character-count small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-character-count strong { letter-spacing:-.045em; font-weight:520}
.f-character-count b { font-weight:550}
.f-character-count input { accent-color:var(--acc)}
.f-character-count textarea { background:transparent; color:white}
.f-character-count small { margin-top:5px; text-align:right}
 @media(prefers-reduced-motion:reduce) { .f-character-count,.f-character-count * { animation:none!important; transition:none!important}
}

`}</style>
      <textarea
        placeholder="Write a note…"
        maxLength={limit}
        onChange={(e) => {
          set(e.target.value.length);
          onChange?.(e);
        }}
      />
      <Meter v={v / Math.max(1, limit)} />
      <small>
        {v} / {limit}
      </small>
    </div>
  );
}
