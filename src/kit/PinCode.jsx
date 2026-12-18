"use client";
import React, { useState } from "react";

export default function PinCode({ onComplete } = {}) {
  const [v, set] = useState("");
  return (
    <div className="f-pin-code">
      <style>{`
.f-pin-code { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-pin-code * { box-sizing:border-box}
 .f-pin-code :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-pin-code button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-pin-code button:active { scale:.96}
 .f-pin-code { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-pin-code :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-pin-code button:disabled { opacity:.48; cursor:default}
.f-pin-code { --acc:#e6c77b}
.f-pin-code { color:#eee; width:min(300px,94%)}
.f-pin-code div { display:flex; gap:6px; width:100%}
.f-pin-code span { flex:1; display:grid; place-items:center; height:58px; border-radius:11px; border:1px solid #ffffff21; background:linear-gradient(#25252b,#1b1b20); font:22px monospace}
.f-pin-code span:nth-child(3) { margin-right:9px}
.f-pin-code input { position:absolute; inset:0; width:100%; opacity:0; cursor:text}
.f-pin-code:focus-within span[data-current=true] { border-color:#c7b1ff; box-shadow:0 0 0 3px #b596ff20}
.f-pin-code { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-pin-code :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-pin-code span { background:#0a0a09; border:1px solid var(--ln2); border-radius:7px; color:var(--tx); font:20px var(--mono)}
.f-pin-code span:nth-child(3) { margin-right:7px}
.f-pin-code span[data-current=true] { border-color:var(--acc); box-shadow:inset 0 -2px var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-pin-code,.f-pin-code * { animation:none!important; transition:none!important}
}

`}</style>
      <div>
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} data-current={v.length === i}>
            {v[i] || "·"}
          </span>
        ))}
      </div>
      <input
        aria-label="Verification code"
        autoComplete="one-time-code"
        inputMode="numeric"
        maxLength={6}
        placeholder="000000"
        value={v}
        onChange={(e) => {
          let x = e.target.value.replace(/[^0-9]/g, "");
          set(x);
          if (x.length === 6) onComplete?.(x);
        }}
      />
    </div>
  );
}
