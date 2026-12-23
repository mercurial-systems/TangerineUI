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
const AlarmClock = (props) => (
  <BridleIcon {...props}>
    <path d="M3.2 8.2a4 4 0 0 1 5-5ZM20.8 8.2a4 4 0 0 0-5-5ZM4.5 13a7.5 7.5 0 1 0 15 0a7.5 7.5 0 1 0 -15 0ZM12 9.5V13l2.5 1.5M7 20l-1.5 1.5M17 20l1.5 1.5" />
  </BridleIcon>
);

export default function TimePicker({
  label = "Alarm",
  onChange,
  inputProps,
} = {}) {
  return (
    <div className="f-time-picker">
      <style>{`
.f-time-picker { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-time-picker * { box-sizing:border-box}
 .f-time-picker :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-time-picker button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-time-picker button:active { scale:.96}
 .f-time-picker { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-time-picker :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-time-picker button:disabled { opacity:.48; cursor:default}
.f-time-picker { --acc:#e6c77b}
.f-time-picker { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-time-picker small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-time-picker strong { letter-spacing:-.045em; font-weight:520}
.f-time-picker b { font-weight:550}
.f-time-picker input { accent-color:var(--acc)}
.f-time-picker :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-time-picker :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-time-picker :is(input,textarea)::placeholder { color:#898f8c}
.f-time-picker :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-time-picker { width:min(300px,92%); display:grid; grid-template-columns:1fr; align-items:center}
.f-time-picker label { display:grid; gap:13px; min-width:0}
.f-time-picker label span { display:flex; align-items:center; gap:9px; font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-time-picker input { width:100%; padding:11px; font-size:14px}
.f-time-picker svg { color:var(--acc)}
.f-time-picker input { font:22px var(--mono); letter-spacing:.03em; text-align:center}
.f-time-picker label { grid-template-columns:1fr 1.5fr}
 @media(prefers-reduced-motion:reduce) { .f-time-picker,.f-time-picker * { animation:none!important; transition:none!important}
}

`}</style>
      <label>
        <span>
          <AlarmClock size={16} />
          {label}
        </span>
        <input type="time" onChange={onChange} {...inputProps} />
      </label>
    </div>
  );
}
