"use client";
import React from "react";
import { CalendarRange } from "lucide-react";

export default function WeekPicker({
  label = "Reporting week",
  onChange,
  inputProps,
} = {}) {
  return (
    <div className="f-week-picker">
      <style>{`
.f-week-picker { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-week-picker * { box-sizing:border-box}
 .f-week-picker :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-week-picker button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-week-picker button:active { scale:.96}
 .f-week-picker { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-week-picker :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-week-picker button:disabled { opacity:.48; cursor:default}
.f-week-picker { --acc:#9ee1c8}
.f-week-picker { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-week-picker small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-week-picker strong { letter-spacing:-.045em; font-weight:520}
.f-week-picker b { font-weight:550}
.f-week-picker input { accent-color:var(--acc)}
.f-week-picker :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-week-picker :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-week-picker :is(input,textarea)::placeholder { color:#898f8c}
.f-week-picker :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-week-picker { width:min(300px,92%); display:grid; grid-template-columns:1fr; align-items:center}
.f-week-picker label { display:grid; gap:13px; min-width:0}
.f-week-picker label span { display:flex; align-items:center; gap:9px; font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-week-picker input { width:100%; padding:11px; font-size:14px}
.f-week-picker svg { color:var(--acc)}
.f-week-picker input { font:14px var(--mono)}
.f-week-picker label:after { content:""; height:4px; background:repeating-linear-gradient(90deg,var(--acc) 0 calc(14.285% - 3px),transparent calc(14.285% - 3px) 14.285%)}
 @media(prefers-reduced-motion:reduce) { .f-week-picker,.f-week-picker * { animation:none!important; transition:none!important}
}

`}</style>
      <label>
        <span>
          <CalendarRange size={16} />
          {label}
        </span>
        <input type="week" onChange={onChange} {...inputProps} />
      </label>
    </div>
  );
}
