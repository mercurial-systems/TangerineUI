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
const ArrowRight = (props) => (
  <BridleIcon {...props}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </BridleIcon>
);

export default function ArrowSlide({ label = "Continue", onClick } = {}) {
  return (
    <div className="f-arrow-slide">
      <style>{`
.f-arrow-slide { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-arrow-slide * { box-sizing:border-box}
 .f-arrow-slide :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-arrow-slide button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-arrow-slide button:active { scale:.96}
 .f-arrow-slide { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-arrow-slide :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-arrow-slide button:disabled { opacity:.48; cursor:default}
.f-arrow-slide { --acc:#2fe6a7}
.f-arrow-slide button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-arrow-slide button:hover { border-color:#ffffff60; background:#181919}
.f-arrow-slide button svg { width:17px; height:17px; transition:.3s}
.f-arrow-slide button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-arrow-slide button { border-radius:24px; padding-right:6px; gap:24px}
.f-arrow-slide button svg { width:30px; height:30px; border-radius:50%; padding:6px; color:black; background:var(--acc)}
.f-arrow-slide button:hover svg { transform:translateX(3px)}
 @media(prefers-reduced-motion:reduce) { .f-arrow-slide,.f-arrow-slide * { animation:none!important; transition:none!important}
}

`}</style>
      <button onClick={onClick}>
        {label}
        <ArrowRight size={18} />
      </button>
    </div>
  );
}
