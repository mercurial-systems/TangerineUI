"use client";
import React, { useState } from "react";

const cn = (...tokens) => tokens.filter(Boolean).join(" ");
function Seg({ value, onChange, opts, mono, className }) {
  return (
    <div className={cn("seg", mono && "mono", className)} role="tablist">
      {opts.map((o) => {
        const [v, l] = Array.isArray(o) ? o : [o, o];
        return (
          <button
            key={String(v)}
            type="button"
            role="tab"
            aria-selected={value === v}
            data-on={value === v}
            onClick={() => onChange(v)}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}

export default function PillNavigation({
  items = ["Home", "Work", "About"],
  onChange,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-pill-navigation">
      <style>{`
.f-pill-navigation { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-pill-navigation * { box-sizing:border-box}
 .f-pill-navigation :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-pill-navigation button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-pill-navigation button:active { scale:.96}
 .f-pill-navigation { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-pill-navigation :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-pill-navigation button:disabled { opacity:.48; cursor:default}
.f-pill-navigation { --acc:#9ee1c8}
.f-pill-navigation { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-pill-navigation { padding:6px; width:auto; gap:3px}
.f-pill-navigation button { padding:10px 12px}
.f-pill-navigation button[aria-selected=true] { background:#28344a; color:#85b1ff; border-radius:40px}
.f-pill-navigation { letter-spacing:-.018em; font-size:13px}
.f-pill-navigation input,.f-pill-navigation select,.f-pill-navigation textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-pill-navigation :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-pill-navigation button:disabled { opacity:.55; cursor:default}
.f-pill-navigation { border-radius:32px; padding:6px; background:#161619}
.f-pill-navigation button { padding:10px 16px; border-radius:40px; color:#aaa}
.f-pill-navigation button[aria-selected=true] { color:#1c1c21; background:#fff}
.f-pill-navigation { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-pill-navigation :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-pill-navigation { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-pill-navigation small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-pill-navigation strong { letter-spacing:-.045em; font-weight:520}
.f-pill-navigation b { font-weight:550}
.f-pill-navigation input { accent-color:var(--acc)}
.f-pill-navigation { padding:4px}
.f-pill-navigation .seg { display:flex; gap:4px}
.f-pill-navigation .seg button { padding:9px 14px; border-radius:9px}
.f-pill-navigation button[aria-selected=true] { color:var(--acc); background:#181a19}
 @media(prefers-reduced-motion:reduce) { .f-pill-navigation,.f-pill-navigation * { animation:none!important; transition:none!important}
}

`}</style>
      <Seg
        opts={items.map((x, j) => [j, x])}
        value={v}
        onChange={(i) => {
          set(i);
          onChange?.(i);
        }}
      />
    </div>
  );
}
