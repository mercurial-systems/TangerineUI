"use client";
import React, { useState } from "react";
import { ChevronDown, Pencil, Copy, Archive } from "lucide-react";

export default function DropdownMenu({
  items = ["Edit", "Duplicate", "Archive"],
  onSelect,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-dropdown-menu">
      <style>{`
.f-dropdown-menu { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-dropdown-menu * { box-sizing:border-box}
 .f-dropdown-menu :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-dropdown-menu button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-dropdown-menu button:active { scale:.96}
 .f-dropdown-menu { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-dropdown-menu :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-dropdown-menu button:disabled { opacity:.48; cursor:default}
.f-dropdown-menu { --acc:#2fe6a7}
.f-dropdown-menu { flex-direction:column}
.f-dropdown-menu button { display:flex; gap:20px; background:#2a2a2d; color:white; padding:10px 16px; border-radius:8px; width:150px; justify-content:space-between}
.f-dropdown-menu section { box-shadow:0 5px 14px #0001}
.f-dropdown-menu button:hover { background:#42434a}
.f-dropdown-menu button { background:linear-gradient(#303036,#25252a); border:1px solid #ffffff14; width:176px; padding:12px 14px; border-radius:12px}
.f-dropdown-menu section { background:#19191d; border:1px solid #ffffff14; padding:5px; border-radius:14px}
.f-dropdown-menu section button { background:none; border:0; justify-content:flex-start; gap:10px}
.f-dropdown-menu section button:hover { background:#ffffff0f}
.f-dropdown-menu { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-dropdown-menu :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-dropdown-menu>button,.f-dropdown-menu section,.f-dropdown-menu dialog { background:#090a0a; color:var(--tx); box-shadow:none; border:1px solid var(--ln2); border-radius:10px}
.f-dropdown-menu button:hover { color:var(--acc)}
.f-dropdown-menu section button { font-size:13px}
.f-dropdown-menu section button+button { border-top:1px solid var(--ln)}
.f-dropdown-menu button[aria-expanded=true] svg { rotate:180deg}
 @media(prefers-reduced-motion:reduce) { .f-dropdown-menu,.f-dropdown-menu * { animation:none!important; transition:none!important}
}

`}</style>
      <button onClick={() => set(!v)} aria-expanded={!!v}>
        Actions <ChevronDown size={17} />
      </button>
      {!!v && (
        <section>
          {items.map((x, i) => (
            <button
              key={x}
              onClick={() => {
                onSelect?.(x);
                set(false);
              }}
            >
              {
                [
                  <Pencil size={15} />,
                  <Copy size={15} />,
                  <Archive size={15} />,
                ][i]
              }
              {x}
            </button>
          ))}
        </section>
      )}
    </div>
  );
}
