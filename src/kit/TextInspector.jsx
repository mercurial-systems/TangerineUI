"use client";
import React, { useState } from "react";

export default function TextInspector({ text = "Design for everyone." } = {}) {
  const [v, set] = useState(text);
  return (
    <div className="f-text-inspector">
      <style>{`
.f-text-inspector { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-text-inspector * { box-sizing:border-box}
 .f-text-inspector :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-text-inspector button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-text-inspector button:active { scale:.96}
 .f-text-inspector { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-text-inspector :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-text-inspector button:disabled { opacity:.48; cursor:default}
.f-text-inspector { --acc:#bdd4ff}
.f-text-inspector { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-text-inspector { flex-direction:column; align-items:stretch}
.f-text-inspector strong { font-size:23px; letter-spacing:-.04em}
.f-text-inspector small { color:#b0b1bc}
.f-text-inspector section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-text-inspector p { margin:0}
.f-text-inspector a { color:#8ab3ff}
.f-text-inspector img { width:100%; object-fit:cover; border-radius:10px}
.f-text-inspector input,.f-text-inspector select,.f-text-inspector textarea { width:100%; border:1px solid #49494f; border-radius:9px; background:#131316; padding:10px; accent-color:#85b1ff}
.f-text-inspector label { display:grid; gap:8px; width:100%}
.f-text-inspector { letter-spacing:-.018em; font-size:13px}
.f-text-inspector input,.f-text-inspector select,.f-text-inspector textarea { outline-offset:2px; accent-color:var(--acc)}
.f-text-inspector :is(input,textarea,select):focus-visible { outline:1px solid var(--acc)}
.f-text-inspector button:disabled { opacity:.55; cursor:default}
.f-text-inspector { width:min(360px,89%); padding:23px; gap:15px; border-radius:21px}
.f-text-inspector strong { font-size:24px; font-weight:550; letter-spacing:-.045em}
.f-text-inspector button { justify-content:center; line-height:1.35; box-shadow:none; border:1px solid #ffffff15}
.f-text-inspector button:hover { filter:brightness(1.15); translate:0 -1px}
.f-text-inspector :is(input,textarea,select):not([type=checkbox],[type=range]) { background:#101012; border:1px solid #ffffff16; padding:12px; border-radius:10px}
.f-text-inspector input[type=checkbox] { appearance:none; display:inline-grid; place-items:center; width:17px; height:17px; border:1px solid #55555b; border-radius:5px; cursor:pointer}
.f-text-inspector input[type=checkbox]:checked { background:var(--acc); border-color:var(--acc)}
.f-text-inspector input[type=checkbox]:checked:after { content:"✓"; color:#16131f; font-size:12px}
.f-text-inspector small { color:#b0b0bc}
.f-text-inspector textarea { font:19px/1.5 Georgia; min-height:95px; resize:vertical}
.f-text-inspector section { gap:16px; justify-content:start}
.f-text-inspector section b { display:flex; flex-direction:column; font-weight:420; font-size:21px; font-variant-numeric:tabular-nums}
.f-text-inspector small { font-size:11px}
.f-text-inspector { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-text-inspector :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-text-inspector { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-text-inspector small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-text-inspector strong { letter-spacing:-.045em; font-weight:520}
.f-text-inspector b { font-weight:550}
.f-text-inspector input { accent-color:var(--acc)}
.f-text-inspector :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-text-inspector :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-text-inspector :is(input,textarea)::placeholder { color:#898f8c}
.f-text-inspector :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-text-inspector button { border-radius:8px; box-shadow:none}
.f-text-inspector button:hover { filter:brightness(1.16)}
.f-text-inspector input[type=checkbox] { accent-color:var(--acc)}
.f-text-inspector section svg { color:var(--acc)}
.f-text-inspector>section>small { font:10.5px var(--mono)}
.f-text-inspector textarea { font:21px/1.4 Georgia; padding:12px}
.f-text-inspector section { padding-top:12px}
.f-text-inspector section b { font:17px var(--mono); color:var(--ice); display:grid; gap:3px}
 @media(prefers-reduced-motion:reduce) { .f-text-inspector,.f-text-inspector * { animation:none!important; transition:none!important}
}

`}</style>
      <textarea value={v} onChange={(e) => set(e.target.value)} />
      <section>
        <b>
          {v.split(/\s+/).filter(Boolean).length}
          <small>Words</small>
        </b>
        <b>
          {v.length}
          <small>Characters</small>
        </b>
        <b>
          {Math.ceil(v.split(/\s+/).filter(Boolean).length / 200)}m
          <small>Read time</small>
        </b>
      </section>
    </div>
  );
}
