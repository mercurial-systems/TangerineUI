"use client";
import React from "react";

// Bridle icons, MIT, (c) 2026 Verity. https://bridle.verity.dev
const BridleIcon = ({
  size = 24,
  color = "currentColor",
  children,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);
const CalendarDays = (props) => (
  <BridleIcon {...props}>
    <path d="M5.5 4.5h13a2.5 2.5 0 0 1 2.5 2.5v11a2.5 2.5 0 0 1 -2.5 2.5h-13a2.5 2.5 0 0 1 -2.5 -2.5v-11a2.5 2.5 0 0 1 2.5 -2.5ZM3 9.5h18M8 3v3M16 3v3" />
    <path d="M7.5 13.5h.01" strokeWidth="1.8" />
    <path d="M10.5 13.5h.01" strokeWidth="1.8" />
    <path d="M7.5 17h.01" strokeWidth="1.8" />
    <path d="M10.5 17h.01" strokeWidth="1.8" />
    <path d="M14.5 12.5h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1Z" />
  </BridleIcon>
);

export default function DatePicker({
  label = "Select date",
  onChange,
  inputProps,
} = {}) {
  return (
    <div className="f-date-picker">
      <style>{`
.f-date-picker { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-date-picker * { box-sizing:border-box}
 .f-date-picker :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-date-picker button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-date-picker button:active { scale:.96}
 .f-date-picker { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-date-picker :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-date-picker button:disabled { opacity:.48; cursor:default}
.f-date-picker { --acc:#2fe6a7}
.f-date-picker { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-date-picker small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-date-picker strong { letter-spacing:-.045em; font-weight:520}
.f-date-picker b { font-weight:550}
.f-date-picker input { accent-color:var(--acc)}
.f-date-picker :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-date-picker :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-date-picker :is(input,textarea)::placeholder { color:#898f8c}
.f-date-picker :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-date-picker { width:min(300px,92%); display:grid; grid-template-columns:1fr; align-items:center}
.f-date-picker label { display:grid; gap:13px; min-width:0}
.f-date-picker label span { display:flex; align-items:center; gap:9px; font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-date-picker input { width:100%; padding:11px; font-size:14px}
.f-date-picker svg { color:var(--acc)}
.f-date-picker input { font:16px var(--mono)}
.f-date-picker label span:after { content:""; flex:1; height:1px; background:var(--ln2)}
 @media(prefers-reduced-motion:reduce) { .f-date-picker,.f-date-picker * { animation:none!important; transition:none!important}
}

`}</style>
      <label>
        <span>
          <CalendarDays size={16} />
          {label}
        </span>
        <input type="date" onChange={onChange} {...inputProps} />
      </label>
    </div>
  );
}
