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
const RefreshCw = (props) => (
  <BridleIcon {...props}>
    <path d="M16 5.07A8 8 0 0 1 14.74 19.52M18.32 21.19L14.74 19.52L16.41 15.93M8 18.93A8 8 0 0 1 9.26 4.48M5.68 2.81L9.26 4.48L7.59 8.07" />
  </BridleIcon>
);

export default function SpinButton({ label = "Refresh", onClick } = {}) {
  return (
    <div className="f-spin-button">
      <style>{`
.f-spin-button { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-spin-button * { box-sizing:border-box}
 .f-spin-button :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-spin-button button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-spin-button button:active { scale:.96}
 .f-spin-button { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-spin-button :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-spin-button button:disabled { opacity:.48; cursor:default}
.f-spin-button { --acc:#91dafa}
.f-spin-button button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-spin-button button:hover { border-color:#ffffff60; background:#181919}
.f-spin-button button svg { width:17px; height:17px; transition:.3s}
.f-spin-button button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-spin-button button { color:var(--ice); font:13px var(--mono); border-radius:9px}
.f-spin-button button svg { order:-1; transition:.6s}
.f-spin-button button:hover svg { rotate:360deg}
 @media(prefers-reduced-motion:reduce) { .f-spin-button,.f-spin-button * { animation:none!important; transition:none!important}
}

`}</style>
      <button onClick={onClick}>
        {label}
        <RefreshCw size={18} />
      </button>
    </div>
  );
}
