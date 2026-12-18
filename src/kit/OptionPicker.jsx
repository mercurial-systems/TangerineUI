"use client";
import React from "react";
import { MapPin, ChevronsUpDown } from "lucide-react";

export default function OptionPicker({
  options = ["San Francisco", "Tokyo", "Seoul"],
  onChange,
} = {}) {
  return (
    <div className="f-option-picker">
      <style>{`
.f-option-picker { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-option-picker * { box-sizing:border-box}
 .f-option-picker :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-option-picker button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-option-picker button:active { scale:.96}
 .f-option-picker { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-option-picker :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-option-picker button:disabled { opacity:.48; cursor:default}
.f-option-picker { --acc:#b6a5ff}
.f-option-picker { width:min(260px,90%); border-radius:13px; color:#eee; background:linear-gradient(#2a2a2f,#0d0e0f); border:1px solid #ffffff20; box-shadow:0 4px 15px #0003}
.f-option-picker select { color-scheme:dark; appearance:none; width:100%; padding:15px 42px; background:none; border:none; cursor:pointer}
.f-option-picker svg { position:absolute; left:14px; pointer-events:none; color:#bfabff}
.f-option-picker svg:last-child { right:14px; left:auto; color:#aaa}
.f-option-picker { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-option-picker :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-option-picker { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-option-picker small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-option-picker strong { letter-spacing:-.045em; font-weight:520}
.f-option-picker b { font-weight:550}
.f-option-picker input { accent-color:var(--acc)}
.f-option-picker { padding:10px 14px; gap:9px}
.f-option-picker:focus-within { border-color:var(--acc)}
.f-option-picker>svg:first-child { color:var(--acc)}
.f-option-picker select { font:13px var(--mono); background:transparent}
 @media(prefers-reduced-motion:reduce) { .f-option-picker,.f-option-picker * { animation:none!important; transition:none!important}
}

`}</style>
      <MapPin size={17} />
      <select
        aria-label="Choose option"
        onChange={(e) => onChange?.(e.target.value)}
      >
        {options.map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
      <ChevronsUpDown size={15} />
    </div>
  );
}
