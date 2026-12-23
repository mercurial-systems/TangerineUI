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
const ChevronLeft = (props) => (
  <BridleIcon {...props}>
    <path d="M15 6l-6 6 6 6" />
  </BridleIcon>
);
const ChevronRight = (props) => (
  <BridleIcon {...props}>
    <path d="M9 6l6 6-6 6" />
  </BridleIcon>
);

export default function Pagination({
  items = ["1", "2", "3", "4", "5"],
  onChange,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-pagination">
      <style>{`
.f-pagination { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-pagination * { box-sizing:border-box}
 .f-pagination :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-pagination button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-pagination button:active { scale:.96}
 .f-pagination { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-pagination :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-pagination button:disabled { opacity:.48; cursor:default}
.f-pagination { --acc:#ff793e}
.f-pagination { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-pagination { padding:6px; width:auto; gap:3px}
.f-pagination button { padding:10px 12px}
.f-pagination button[aria-selected=true] { background:#2c60fa; color:white; border-radius:50%}
.f-pagination { letter-spacing:-.018em; font-size:13px}
.f-pagination input,.f-pagination select,.f-pagination textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-pagination :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-pagination button:disabled { opacity:.55; cursor:default}
.f-pagination { gap:3px; padding:6px; border-radius:30px; background:#18181c}
.f-pagination button { border-radius:50%; height:34px; width:34px; padding:0; display:grid; place-items:center; color:#aaa}
.f-pagination button:hover { background:#ffffff1a}
.f-pagination button[aria-selected=true] { background:#f4f3fa; color:#19191b}
.f-pagination { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-pagination :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-pagination { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-pagination small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-pagination strong { letter-spacing:-.045em; font-weight:520}
.f-pagination b { font-weight:550}
.f-pagination input { accent-color:var(--acc)}
.f-pagination { padding:5px; border-radius:9px; gap:3px}
.f-pagination button { font:12px var(--mono); border-radius:5px}
.f-pagination button[aria-selected=true] { background:var(--heat); color:#101010}
 @media(prefers-reduced-motion:reduce) { .f-pagination,.f-pagination * { animation:none!important; transition:none!important}
}

`}</style>
      <button
        disabled={!v}
        aria-label="Previous"
        onClick={() => {
          set(v - 1);
          onChange?.(v - 1);
        }}
      >
        <ChevronLeft size={15} />
      </button>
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
          {item}
        </button>
      ))}
      <button
        disabled={v >= items.length - 1}
        aria-label="Next"
        onClick={() => {
          set(v + 1);
          onChange?.(v + 1);
        }}
      >
        <ChevronRight size={15} />
      </button>
    </div>
  );
}
