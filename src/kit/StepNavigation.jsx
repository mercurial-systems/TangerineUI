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

export default function StepNavigation({
  items = ["Details", "Plan", "Review"],
  onChange,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-step-navigation">
      <style>{`
.f-step-navigation { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-step-navigation * { box-sizing:border-box}
 .f-step-navigation :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-step-navigation button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-step-navigation button:active { scale:.96}
 .f-step-navigation { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-step-navigation :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-step-navigation button:disabled { opacity:.48; cursor:default}
.f-step-navigation { --acc:#2fe6a7}
.f-step-navigation { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-step-navigation { padding:6px; width:auto; gap:3px}
.f-step-navigation button { padding:10px 12px}
.f-step-navigation button { border-top:4px solid #49494f}
.f-step-navigation button[aria-selected=true] { border-color:#287bff}
.f-step-navigation { letter-spacing:-.018em; font-size:13px}
.f-step-navigation input,.f-step-navigation select,.f-step-navigation textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-step-navigation :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-step-navigation button:disabled { opacity:.55; cursor:default}
.f-step-navigation { padding:0; border:none; box-shadow:none; background:transparent; gap:0}
.f-step-navigation button { border:none; display:grid; justify-items:center; position:relative; width:90px; color:#adadb3; gap:9px}
.f-step-navigation button:not(:last-child):after { content:""; position:absolute; width:50px; height:1px; background:#fff3; left:calc(50% + 20px); top:26px}
.f-step-navigation span { border-radius:50%; display:grid; place-items:center; background:#28282d; width:32px; height:32px; border:1px solid #ffffff18}
.f-step-navigation button[aria-selected=true] span { background:#bcafff; color:#201637; box-shadow:0 0 0 5px #bbadff17}
.f-step-navigation { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-step-navigation :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-step-navigation button { font:11px var(--mono)}
.f-step-navigation button span { background:#101211; border:1px solid var(--ln2)}
.f-step-navigation button[aria-selected=true] span { background:var(--acc); color:var(--ink); border-color:transparent; font-weight:600; box-shadow:none}
.f-step-navigation button svg { color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-step-navigation,.f-step-navigation * { animation:none!important; transition:none!important}
}

`}</style>
      {items.map((item, i) => (
        <button
          key={i}
          role="tab"
          aria-label={item}
          aria-selected={v === i}
          onClick={() => {
            set(i);
            onChange?.(i);
          }}
        >
          <span>{i < v ? <Check size={14} /> : i + 1}</span>
          {item}
        </button>
      ))}
    </div>
  );
}
