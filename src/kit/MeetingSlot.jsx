"use client";
import React from "react";
import { CalendarClock } from "lucide-react";

export default function MeetingSlot({
  label = "Schedule meeting",
  onChange,
  inputProps,
} = {}) {
  return (
    <div className="f-meeting-slot">
      <style>{`
.f-meeting-slot { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-meeting-slot * { box-sizing:border-box}
 .f-meeting-slot :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-meeting-slot button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-meeting-slot button:active { scale:.96}
 .f-meeting-slot { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-meeting-slot :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-meeting-slot button:disabled { opacity:.48; cursor:default}
.f-meeting-slot { --acc:#91dafa}
.f-meeting-slot { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-meeting-slot small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-meeting-slot strong { letter-spacing:-.045em; font-weight:520}
.f-meeting-slot b { font-weight:550}
.f-meeting-slot input { accent-color:var(--acc)}
.f-meeting-slot :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-meeting-slot :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-meeting-slot :is(input,textarea)::placeholder { color:#898f8c}
.f-meeting-slot :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-meeting-slot { width:min(300px,92%); display:grid; grid-template-columns:1fr; align-items:center}
.f-meeting-slot label { display:grid; gap:13px; min-width:0}
.f-meeting-slot label span { display:flex; align-items:center; gap:9px; font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-meeting-slot input { width:100%; padding:11px; font-size:14px}
.f-meeting-slot svg { color:var(--acc)}
.f-meeting-slot label span { border-bottom:1px solid var(--ln2); padding-bottom:12px}
.f-meeting-slot input { font:13px var(--mono); padding:9px}
 @media(prefers-reduced-motion:reduce) { .f-meeting-slot,.f-meeting-slot * { animation:none!important; transition:none!important}
}

`}</style>
      <label>
        <span>
          <CalendarClock size={16} />
          {label}
        </span>
        <input type="datetime-local" onChange={onChange} {...inputProps} />
      </label>
    </div>
  );
}
