"use client";
import React, { useState } from "react";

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
const Check = (props) => (
  <BridleIcon {...props}>
    <path d="M4.4 12.3l5.3 5.3L19.6 6.7" />
  </BridleIcon>
);
const Pin = (props) => (
  <BridleIcon {...props}>
    <path d="M8.9 2.8h6.2a1.4 1.4 0 0 1 1.4 1.4v0a1.4 1.4 0 0 1 -1.4 1.4h-6.2a1.4 1.4 0 0 1 -1.4 -1.4v0a1.4 1.4 0 0 1 1.4 -1.4ZM9.8 5.6h4.4l.9 4.8 3.4 3.4v1.7H5.5v-1.7l3.4-3.4ZM12 15.5v6" />
  </BridleIcon>
);

export default function PinToggle({ onChange } = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-pin-toggle">
      <style>{`
.f-pin-toggle { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-pin-toggle * { box-sizing:border-box}
 .f-pin-toggle :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-pin-toggle button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-pin-toggle button:active { scale:.96}
 .f-pin-toggle { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-pin-toggle :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-pin-toggle button:disabled { opacity:.48; cursor:default}
.f-pin-toggle { --acc:#e6c77b}
.f-pin-toggle button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-pin-toggle button:hover { border-color:#ffffff60; background:#181919}
.f-pin-toggle button svg { width:17px; height:17px; transition:.3s}
.f-pin-toggle button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-pin-toggle button { border:1px dashed #d8b95c77; color:var(--acc); border-radius:8px}
.f-pin-toggle button:hover svg { rotate:-32deg}
 @media(prefers-reduced-motion:reduce) { .f-pin-toggle,.f-pin-toggle * { animation:none!important; transition:none!important}
}

`}</style>
      <button
        aria-pressed={!!v}
        onClick={() => {
          set(!v);
          onChange?.(!v);
        }}
      >
        {v ? <Check size={19} /> : <Pin size={19} />}
        {v ? "Unpin" : "Pin"}
      </button>
    </div>
  );
}
