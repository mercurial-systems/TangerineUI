"use client";
import React, { useState } from "react";
import { Palette } from "lucide-react";

export default function HuePicker({
  label = "Accent color",
  onChange,
  inputProps,
} = {}) {
  const [v, set] = useState(inputProps?.defaultValue || "#385fff");
  return (
    <div className="f-hue-picker">
      <style>{`
.f-hue-picker { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-hue-picker * { box-sizing:border-box}
 .f-hue-picker :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-hue-picker button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-hue-picker button:active { scale:.96}
 .f-hue-picker { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-hue-picker :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-hue-picker button:disabled { opacity:.48; cursor:default}
.f-hue-picker { --acc:#ff995b}
.f-hue-picker { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-hue-picker small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-hue-picker strong { letter-spacing:-.045em; font-weight:520}
.f-hue-picker b { font-weight:550}
.f-hue-picker input { accent-color:var(--acc)}
.f-hue-picker :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-hue-picker :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-hue-picker :is(input,textarea)::placeholder { color:#898f8c}
.f-hue-picker :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-hue-picker { width:min(300px,92%); display:grid; grid-template-columns:1fr; align-items:center}
.f-hue-picker label { display:grid; gap:13px; min-width:0}
.f-hue-picker label span { display:flex; align-items:center; gap:9px; font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-hue-picker input { width:100%; padding:11px; font-size:14px}
.f-hue-picker svg { color:var(--acc)}
.f-hue-picker input { padding:0; border:none; cursor:pointer}
.f-hue-picker input::-webkit-color-swatch { border:none; border-radius:6px}
.f-hue-picker b { font:12px var(--mono); position:absolute; top:18px; right:18px}
 @media(prefers-reduced-motion:reduce) { .f-hue-picker,.f-hue-picker * { animation:none!important; transition:none!important}
}

`}</style>
      <label>
        <span>
          <Palette size={16} />
          {label}
        </span>
        <input
          type="color"
          defaultValue="#385fff"
          style={{ height: 60 }}
          onChange={(e) => {
            set(e.target.value);
            onChange?.(e);
          }}
          {...inputProps}
        />
      </label>
      <code>{inputProps?.value ?? v}</code>
    </div>
  );
}
