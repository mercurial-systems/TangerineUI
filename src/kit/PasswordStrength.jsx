"use client";
import React, { useState } from "react";

export default function PasswordStrength({ onChange } = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-password-strength">
      <style>{`
.f-password-strength { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-password-strength * { box-sizing:border-box}
 .f-password-strength :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-password-strength button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-password-strength button:active { scale:.96}
 .f-password-strength { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-password-strength :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-password-strength button:disabled { opacity:.48; cursor:default}
.f-password-strength { --acc:#2fe6a7}
.f-password-strength { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-password-strength { flex-direction:column; align-items:stretch}
.f-password-strength input,.f-password-strength select,.f-password-strength textarea { width:100%; border:1px solid #49494f; border-radius:9px; background:#131316; padding:10px; accent-color:#85b1ff}
.f-password-strength label { display:grid; gap:8px; width:100%}
.f-password-strength meter { width:100%}
.f-password-strength { letter-spacing:-.018em; font-size:13px}
.f-password-strength input,.f-password-strength select,.f-password-strength textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-password-strength :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-password-strength button:disabled { opacity:.55; cursor:default}
.f-password-strength div { display:flex; gap:5px}
.f-password-strength i { height:4px; flex:1; border-radius:6px; background:#414146; transition:.2s}
.f-password-strength small { color:#aaa; font-size:12px}
.f-password-strength { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-password-strength :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-password-strength { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-password-strength small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-password-strength strong { letter-spacing:-.045em; font-weight:520}
.f-password-strength b { font-weight:550}
.f-password-strength input { accent-color:var(--acc)}
.f-password-strength :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-password-strength :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-password-strength :is(input,textarea)::placeholder { color:#898f8c}
.f-password-strength :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-password-strength input { padding:11px}
.f-password-strength i { border-radius:1px; height:6px}
.f-password-strength small { font-size:10px}
 @media(prefers-reduced-motion:reduce) { .f-password-strength,.f-password-strength * { animation:none!important; transition:none!important}
}

`}</style>
      <input
        type="password"
        placeholder="New password"
        onChange={(e) => {
          let x = e.target.value;
          set(
            [
              x.length >= 10,
              /[A-Z]/.test(x),
              /[0-9]/.test(x),
              /[^a-z0-9]/i.test(x),
            ].filter(Boolean).length,
          );
          onChange?.(e);
        }}
      />
      <div>
        {[1, 2, 3, 4].map((n) => (
          <i
            key={n}
            style={{
              background:
                n <= v
                  ? ["", "#fb7668", "#ffc27b", "#c6b0ff", "#6bdeb0"][v]
                  : undefined,
            }}
          />
        ))}
      </div>
      <small>
        {v
          ? v + " of 4 checks met"
          : "10+ characters, uppercase, digit & symbol"}
      </small>
    </div>
  );
}
