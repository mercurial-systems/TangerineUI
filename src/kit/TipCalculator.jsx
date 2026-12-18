"use client";
import React, { useState, useEffect } from "react";

export default function TipCalculator({ percent = 20 } = {}) {
  const [v, set] = useState(40);
  const [rate, pick] = useState(percent);
  useEffect(() => pick(percent), [percent]);
  return (
    <div className="f-tip-calculator">
      <style>{`
.f-tip-calculator { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-tip-calculator * { box-sizing:border-box}
 .f-tip-calculator :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-tip-calculator button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-tip-calculator button:active { scale:.96}
 .f-tip-calculator { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-tip-calculator :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-tip-calculator button:disabled { opacity:.48; cursor:default}
.f-tip-calculator { --acc:#2fe6a7}
.f-tip-calculator { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-tip-calculator { flex-direction:column; align-items:stretch}
.f-tip-calculator strong { font-size:23px; letter-spacing:-.04em}
.f-tip-calculator small { color:#b0b1bc}
.f-tip-calculator section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-tip-calculator p { margin:0}
.f-tip-calculator a { color:#8ab3ff}
.f-tip-calculator img { width:100%; object-fit:cover; border-radius:10px}
.f-tip-calculator input,.f-tip-calculator select,.f-tip-calculator textarea { width:100%; border:1px solid #49494f; border-radius:9px; background:#131316; padding:10px; accent-color:#85b1ff}
.f-tip-calculator label { display:grid; gap:8px; width:100%}
.f-tip-calculator { letter-spacing:-.018em; font-size:13px}
.f-tip-calculator input,.f-tip-calculator select,.f-tip-calculator textarea { outline-offset:2px; accent-color:var(--acc)}
.f-tip-calculator :is(input,textarea,select):focus-visible { outline:1px solid var(--acc)}
.f-tip-calculator button:disabled { opacity:.55; cursor:default}
.f-tip-calculator { width:min(360px,89%); padding:23px; gap:15px; border-radius:21px}
.f-tip-calculator strong { font-size:24px; font-weight:550; letter-spacing:-.045em}
.f-tip-calculator button { justify-content:center; line-height:1.35; box-shadow:none; border:1px solid #ffffff15}
.f-tip-calculator button:hover { filter:brightness(1.15); translate:0 -1px}
.f-tip-calculator :is(input,textarea,select):not([type=checkbox],[type=range]) { background:#101012; border:1px solid #ffffff16; padding:12px; border-radius:10px}
.f-tip-calculator input[type=checkbox] { appearance:none; display:inline-grid; place-items:center; width:17px; height:17px; border:1px solid #55555b; border-radius:5px; cursor:pointer}
.f-tip-calculator input[type=checkbox]:checked { background:var(--acc); border-color:var(--acc)}
.f-tip-calculator input[type=checkbox]:checked:after { content:"✓"; color:#16131f; font-size:12px}
.f-tip-calculator small { color:#b0b0bc}
.f-tip-calculator section { gap:7px}
.f-tip-calculator button { background:#fff1; color:white; flex:1; padding:9px 0; border-radius:10px}
.f-tip-calculator button[aria-pressed=true] { background:#b3efcf; color:#112c22}
.f-tip-calculator b { font-weight:450; color:#b6c3bd}
.f-tip-calculator strong { padding-top:14px; border-top:1px solid #ffffff16; font-size:26px; color:#aeebc7}
.f-tip-calculator { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-tip-calculator :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-tip-calculator { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-tip-calculator small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-tip-calculator strong { letter-spacing:-.045em; font-weight:520}
.f-tip-calculator b { font-weight:550}
.f-tip-calculator input { accent-color:var(--acc)}
.f-tip-calculator :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-tip-calculator :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-tip-calculator :is(input,textarea)::placeholder { color:#898f8c}
.f-tip-calculator :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-tip-calculator button { border-radius:8px; box-shadow:none}
.f-tip-calculator button:hover { filter:brightness(1.16)}
.f-tip-calculator input[type=checkbox] { accent-color:var(--acc)}
.f-tip-calculator section svg { color:var(--acc)}
.f-tip-calculator>section>small { font:10.5px var(--mono)}
.f-tip-calculator label { font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-tip-calculator label input { font:20px var(--mono)}
.f-tip-calculator section button { border:1px solid var(--ln2); background:#111}
.f-tip-calculator section button[aria-pressed=true] { background:var(--acc); color:var(--ink); border-color:transparent; font-weight:600}
.f-tip-calculator strong { color:var(--acc); font-size:25px}
 @media(prefers-reduced-motion:reduce) { .f-tip-calculator,.f-tip-calculator * { animation:none!important; transition:none!important}
}

`}</style>
      <label>
        Bill
        <input
          type="number"
          value={v}
          min="0"
          onChange={(e) => set(e.target.value)}
        />
      </label>
      <section>
        {[...new Set([10, 15, percent, 25])].map((n) => (
          <button key={n} aria-pressed={rate === n} onClick={() => pick(n)}>
            {n}%
          </button>
        ))}
      </section>
      <b>
        Tip ({rate}%) · ${((v * rate) / 100).toFixed(2)}
      </b>
      <strong>Total ${(v * (1 + rate / 100)).toFixed(2)}</strong>
    </div>
  );
}
