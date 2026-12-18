"use client";
import React, { useState } from "react";
import { LayoutGrid, ChartColumn, Settings } from "lucide-react";

export default function SideMenu({
  items = ["Dashboard", "Analytics", "Settings"],
  onChange,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-side-menu">
      <style>{`
.f-side-menu { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-side-menu * { box-sizing:border-box}
 .f-side-menu :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-side-menu button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-side-menu button:active { scale:.96}
 .f-side-menu { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-side-menu :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-side-menu button:disabled { opacity:.48; cursor:default}
.f-side-menu { --acc:#91dafa}
.f-side-menu { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-side-menu { padding:6px; width:auto; gap:3px}
.f-side-menu button { padding:10px 12px}
.f-side-menu { flex-direction:column; align-items:stretch; width:205px}
.f-side-menu button { text-align:left}
.f-side-menu button[aria-selected=true] { background:#38383b; border-radius:8px}
.f-side-menu { letter-spacing:-.018em; font-size:13px}
.f-side-menu input,.f-side-menu select,.f-side-menu textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-side-menu :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-side-menu button:disabled { opacity:.55; cursor:default}
.f-side-menu { padding:9px; width:210px}
.f-side-menu button { display:flex; align-items:center; gap:12px; padding:12px 14px; color:#aaa}
.f-side-menu button[aria-selected=true] { background:#ffffff0d; color:white}
.f-side-menu button[aria-selected=true] svg { color:#c7adff}
.f-side-menu button[aria-selected=true]:after { content:""; margin-left:auto; border-radius:50%; width:6px; height:6px; background:#bda5ff}
.f-side-menu { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-side-menu :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-side-menu { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-side-menu small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-side-menu strong { letter-spacing:-.045em; font-weight:520}
.f-side-menu b { font-weight:550}
.f-side-menu input { accent-color:var(--acc)}
.f-side-menu { padding:8px; width:238px}
.f-side-menu button { font-size:13px; border-radius:6px}
.f-side-menu button svg { color:var(--ice)}
.f-side-menu button[aria-selected=true] { color:var(--acc); background:#181a19}
.f-side-menu button[aria-selected=true] { box-shadow:inset 2px 0 var(--ice)}
 @media(prefers-reduced-motion:reduce) { .f-side-menu,.f-side-menu * { animation:none!important; transition:none!important}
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
          {
            [
              <LayoutGrid size={16} />,
              <ChartColumn size={16} />,
              <Settings size={16} />,
            ][i]
          }
          {item}
        </button>
      ))}
    </div>
  );
}
