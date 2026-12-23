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
const Plus = (props) => (
  <BridleIcon {...props}>
    <path d="M12 5v14M5 12h14" />
  </BridleIcon>
);

export default function MultiSelect({
  items = ["React", "Vue", "Svelte", "Solid"],
  onChange,
} = {}) {
  const [v, set] = useState([]);
  return (
    <div className="f-multi-select">
      <style>{`
.f-multi-select { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-multi-select * { box-sizing:border-box}
 .f-multi-select :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-multi-select button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-multi-select button:active { scale:.96}
 .f-multi-select { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-multi-select :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-multi-select button:disabled { opacity:.48; cursor:default}
.f-multi-select { --acc:#b7a3ff}
.f-multi-select { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-multi-select button { background:#17181b; color:white; border-radius:12px; padding:12px 20px; display:flex; align-items:center; gap:9px; box-shadow:0 3px 6px #0002}
.f-multi-select { flex-wrap:wrap}
.f-multi-select button { background:#eee; color:black; padding:9px 12px}
.f-multi-select button[aria-pressed=true] { background:#235bfa; color:white}
.f-multi-select { letter-spacing:-.018em; font-size:13px}
.f-multi-select input,.f-multi-select select,.f-multi-select textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-multi-select :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-multi-select button:disabled { opacity:.55; cursor:default}
.f-multi-select { padding:0; box-shadow:none; background:none; border:0}
.f-multi-select button { background:#222227; color:#e1e1ea; border-radius:30px; border:1px solid #ffffff15; padding:10px 18px; min-width:105px}
.f-multi-select button[aria-pressed=true] { background:#332850; color:#d4c1ff; border-color:#7b61b8}
.f-multi-select { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-multi-select :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-multi-select button { font:13px var(--mono); border-radius:8px; background:#090909; border-color:var(--ln2)}
.f-multi-select button[aria-pressed=true] { background:#221f30; color:var(--acc); border-color:#b7a3ff77}
 @media(prefers-reduced-motion:reduce) { .f-multi-select,.f-multi-select * { animation:none!important; transition:none!important}
}

`}</style>
      {items.map((x) => (
        <button
          key={x}
          aria-pressed={v.includes(x)}
          onClick={() => {
            const next = v.includes(x) ? v.filter((y) => y !== x) : [...v, x];
            set(next);
            onChange?.(next);
          }}
        >
          {v.includes(x) ? <Check size={16} /> : <Plus size={16} />}
          {x}
        </button>
      ))}
    </div>
  );
}
