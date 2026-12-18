"use client";
import React from "react";
import { Mail } from "lucide-react";

export default function EmailField({
  label = "Email",
  onChange,
  inputProps,
} = {}) {
  return (
    <div className="f-email-field">
      <style>{`
.f-email-field { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-email-field * { box-sizing:border-box}
 .f-email-field :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-email-field button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-email-field button:active { scale:.96}
 .f-email-field { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-email-field :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-email-field button:disabled { opacity:.48; cursor:default}
.f-email-field { --acc:#2fe6a7}
.f-email-field { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-email-field small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-email-field strong { letter-spacing:-.045em; font-weight:520}
.f-email-field b { font-weight:550}
.f-email-field input { accent-color:var(--acc)}
.f-email-field :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-email-field :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-email-field :is(input,textarea)::placeholder { color:#898f8c}
.f-email-field :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-email-field { width:min(300px,92%); display:grid; grid-template-columns:1fr; align-items:center}
.f-email-field label { display:grid; gap:13px; min-width:0}
.f-email-field label span { display:flex; align-items:center; gap:9px; font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-email-field input { width:100%; padding:11px; font-size:14px}
.f-email-field svg { color:var(--acc)}
.f-email-field input:valid { border-color:var(--acc)}
.f-email-field label:has(input:valid) span:after { content:"✓"; color:var(--acc); margin-left:auto}
 @media(prefers-reduced-motion:reduce) { .f-email-field,.f-email-field * { animation:none!important; transition:none!important}
}

`}</style>
      <label>
        <span>
          <Mail size={16} />
          {label}
        </span>
        <input
          type="email"
          placeholder="you@example.com"
          required
          onChange={onChange}
          {...inputProps}
        />
      </label>
    </div>
  );
}
