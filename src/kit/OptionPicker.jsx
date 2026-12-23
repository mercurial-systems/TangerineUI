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
const MapPin = (props) => (
  <BridleIcon {...props}>
    <path d="M12 21.52C8.75 16.64 5.5 14.05 5.5 9.5A6.5 6.5 0 0 1 18.5 9.5C18.5 14.05 15.25 16.64 12 21.52ZM9.6 9.5a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0Z" />
  </BridleIcon>
);
const ChevronsUpDown = (props) => (
  <BridleIcon {...props}>
    <path d="M8 9l4-4 4 4M8 15l4 4 4-4" />
  </BridleIcon>
);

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
