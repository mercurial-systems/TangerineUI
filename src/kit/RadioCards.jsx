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
const Building2 = (props) => (
  <BridleIcon {...props}>
    <path d="M6.5 3h11a1.5 1.5 0 0 1 1.5 1.5v15a1.5 1.5 0 0 1 -1.5 1.5h-11a1.5 1.5 0 0 1 -1.5 -1.5v-15a1.5 1.5 0 0 1 1.5 -1.5ZM9 7h1M14 7h1M9 10.5h1M14 10.5h1M9 14h1M14 14h1M10.5 17h3a0.5 0.5 0 0 1 0.5 0.5v3a0.5 0.5 0 0 1 -0.5 0.5h-3a0.5 0.5 0 0 1 -0.5 -0.5v-3a0.5 0.5 0 0 1 0.5 -0.5Z" />
  </BridleIcon>
);
const User = (props) => (
  <BridleIcon {...props}>
    <path d="M7.8 8a4.2 4.2 0 1 0 8.4 0a4.2 4.2 0 1 0 -8.4 0ZM4 20.5a8 8 0 0 1 16 0Z" />
  </BridleIcon>
);

export default function RadioCards({
  items = ["Personal", "Business"],
  onChange,
} = {}) {
  const id = React.useId();
  return (
    <div className="f-radio-cards">
      <style>{`
.f-radio-cards { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-radio-cards * { box-sizing:border-box}
 .f-radio-cards :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-radio-cards button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-radio-cards button:active { scale:.96}
 .f-radio-cards { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-radio-cards :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-radio-cards button:disabled { opacity:.48; cursor:default}
.f-radio-cards { --acc:#9ee1c8}
.f-radio-cards { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-radio-cards { flex-direction:column; align-items:stretch}
.f-radio-cards label { padding:9px; border:1px solid #49494f; border-radius:9px}
.f-radio-cards label:has(:checked) { border-color:#315aff; background:#28344a}
.f-radio-cards { letter-spacing:-.018em; font-size:13px}
.f-radio-cards input,.f-radio-cards select,.f-radio-cards textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-radio-cards :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-radio-cards button:disabled { opacity:.55; cursor:default}
.f-radio-cards { background:none; border:none; box-shadow:none; padding:0}
.f-radio-cards label { display:flex; align-items:center; gap:11px; font-size:14px; width:100%; padding:16px; background:#0d0e0f; border:1px solid #ffffff15; cursor:pointer; border-radius:14px; transition:.2s}
.f-radio-cards label:has(:checked) { background:#2b2540; border-color:#ae93ff; color:#dfd1ff}
.f-radio-cards input { order:3; margin-left:auto; accent-color:#b599ff}
.f-radio-cards { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-radio-cards :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-radio-cards label { border:1px solid var(--ln2); background:#090a09; border-radius:9px}
.f-radio-cards label:has(:checked) { border-color:var(--acc); background:#0f201a}
.f-radio-cards label svg { color:var(--acc)}
.f-radio-cards input { accent-color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-radio-cards,.f-radio-cards * { animation:none!important; transition:none!important}
}

`}</style>
      {items.map((x, i) => (
        <label key={x}>
          {i ? <Building2 size={17} /> : <User size={17} />}
          <input
            type="radio"
            name={id}
            value={x}
            onChange={() => onChange?.(x)}
          />
          {x}
        </label>
      ))}
    </div>
  );
}
