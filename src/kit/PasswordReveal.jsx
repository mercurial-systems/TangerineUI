"use client";
import React, { useState } from "react";
import { LockKeyhole, EyeOff, Eye } from "lucide-react";

export default function PasswordReveal({ onChange } = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-password-reveal">
      <style>{`
.f-password-reveal { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-password-reveal * { box-sizing:border-box}
 .f-password-reveal :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-password-reveal button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-password-reveal button:active { scale:.96}
 .f-password-reveal { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-password-reveal :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-password-reveal button:disabled { opacity:.48; cursor:default}
.f-password-reveal { --acc:#2fe6a7}
.f-password-reveal { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-password-reveal input,.f-password-reveal select,.f-password-reveal textarea { width:100%; border:1px solid #49494f; border-radius:9px; background:#131316; padding:10px; accent-color:#85b1ff}
.f-password-reveal label { display:grid; gap:8px; width:100%}
.f-password-reveal { letter-spacing:-.018em; font-size:13px}
.f-password-reveal input,.f-password-reveal select,.f-password-reveal textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-password-reveal :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-password-reveal button:disabled { opacity:.55; cursor:default}
.f-password-reveal { padding:12px 16px; border-radius:13px}
.f-password-reveal input { background:none; border:none; padding:5px}
.f-password-reveal svg { width:17px; color:#c9c8d2}
.f-password-reveal:focus-within { border-color:#aca4fc}
.f-password-reveal { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-password-reveal :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-password-reveal { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-password-reveal small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-password-reveal strong { letter-spacing:-.045em; font-weight:520}
.f-password-reveal b { font-weight:550}
.f-password-reveal input { accent-color:var(--acc)}
.f-password-reveal { padding:10px 14px; gap:9px}
.f-password-reveal:focus-within { border-color:var(--acc)}
.f-password-reveal>svg { color:var(--acc)}
.f-password-reveal input { color:var(--tx); background:transparent}
.f-password-reveal button { border-left:1px solid var(--ln2); padding-left:10px}
 @media(prefers-reduced-motion:reduce) { .f-password-reveal,.f-password-reveal * { animation:none!important; transition:none!important}
}

`}</style>
      <LockKeyhole size={18} />
      <input
        aria-label="Password"
        placeholder="Password"
        type={v ? "text" : "password"}
        onChange={onChange}
      />
      <button aria-label="Toggle visibility" onClick={() => set(!v)}>
        {v ? <EyeOff /> : <Eye />}
      </button>
    </div>
  );
}
