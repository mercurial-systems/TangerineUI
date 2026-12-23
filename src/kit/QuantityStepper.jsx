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
const Minus = (props) => (
  <BridleIcon {...props}>
    <path d="M5 12h14" />
  </BridleIcon>
);
const Plus = (props) => (
  <BridleIcon {...props}>
    <path d="M12 5v14M5 12h14" />
  </BridleIcon>
);

export default function QuantityStepper({ min = 1, max = 99, onChange } = {}) {
  const [v, set] = useState(min);
  function change(n) {
    set(n);
    onChange?.(n);
  }
  return (
    <div className="f-quantity-stepper">
      <style>{`
.f-quantity-stepper { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-quantity-stepper * { box-sizing:border-box}
 .f-quantity-stepper :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-quantity-stepper button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-quantity-stepper button:active { scale:.96}
 .f-quantity-stepper { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-quantity-stepper :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-quantity-stepper button:disabled { opacity:.48; cursor:default}
.f-quantity-stepper { --acc:#ff793e}
.f-quantity-stepper { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-quantity-stepper { width:160px; justify-content:space-between; font-size:20px}
.f-quantity-stepper { letter-spacing:-.018em; font-size:13px}
.f-quantity-stepper input,.f-quantity-stepper select,.f-quantity-stepper textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-quantity-stepper :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-quantity-stepper button:disabled { opacity:.55; cursor:default}
.f-quantity-stepper { background:#1a1a1d; border-radius:50px; padding:6px; width:161px; font-size:17px; font-variant-numeric:tabular-nums}
.f-quantity-stepper button { display:grid; place-items:center; width:39px; height:39px; border-radius:50%; background:linear-gradient(#3b3b40,#2a2a30); border:1px solid #ffffff16}
.f-quantity-stepper button:disabled { opacity:.35}
.f-quantity-stepper svg { width:17px}
.f-quantity-stepper { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-quantity-stepper :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-quantity-stepper { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-quantity-stepper small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-quantity-stepper strong { letter-spacing:-.045em; font-weight:520}
.f-quantity-stepper b { font-weight:550}
.f-quantity-stepper input { accent-color:var(--acc)}
.f-quantity-stepper { padding:10px 14px; gap:9px}
.f-quantity-stepper:focus-within { border-color:var(--acc)}
.f-quantity-stepper { font:18px var(--mono); gap:25px}
.f-quantity-stepper button { background:#161616; border:1px solid var(--ln); border-radius:7px; color:var(--heat)}
 @media(prefers-reduced-motion:reduce) { .f-quantity-stepper,.f-quantity-stepper * { animation:none!important; transition:none!important}
}

`}</style>
      <button
        aria-label="Remove"
        disabled={v <= min}
        onClick={() => change(v - 1)}
      >
        <Minus />
      </button>
      {v}
      <button
        aria-label="Add"
        disabled={v >= max}
        onClick={() => change(v + 1)}
      >
        <Plus />
      </button>
    </div>
  );
}
